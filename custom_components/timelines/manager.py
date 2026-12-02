"""Keeps one player per stored timeline and tells the entity platform about changes."""

from __future__ import annotations

from typing import Any

import voluptuous as vol
from homeassistant.core import HomeAssistant
from homeassistant.helpers.dispatcher import async_dispatcher_send

from .engine import TimelinePlayer
from .store import TimelineStore

SIGNAL_TIMELINE_ADDED = "timelines_added"
SIGNAL_TIMELINE_REMOVED = "timelines_removed_{}"


class TimelineManager:
    """Owns the store and the players; all writes go through here."""

    def __init__(self, hass: HomeAssistant, store: TimelineStore) -> None:
        self.hass = hass
        self.store = store
        self.players: dict[str, TimelinePlayer] = {}

    async def async_setup(self) -> None:
        for summary in self.store.async_list():
            timeline_id = summary["id"]
            self.players[timeline_id] = TimelinePlayer(self.hass, self.store.async_get(timeline_id))

    async def async_create(self, name: str) -> dict[str, Any]:
        timeline = await self.store.async_create(name)
        self._add(timeline)
        return timeline

    def _plays(self, timeline: dict[str, Any], others: dict[str, dict[str, Any]]) -> set[str]:
        """Ids of other timelines this timeline's actions mention (by entity id)."""
        entity_ids = {f"media_player.timeline_{tid}": tid for tid in others}
        found: set[str] = set()

        def walk(value: Any) -> None:
            if isinstance(value, str):
                if value in entity_ids:
                    found.add(entity_ids[value])
            elif isinstance(value, dict):
                for v in value.values():
                    walk(v)
            elif isinstance(value, list):
                for v in value:
                    walk(v)

        walk([lane.get("cues") for lane in timeline.get("lanes", [])])
        walk(timeline.get("clock_cues"))
        walk(timeline.get("settings", {}).get("reset"))
        return found

    def _check_no_cycle(self, timeline: dict[str, Any]) -> None:
        """Refuse a save that would make a timeline play itself, directly or via others."""
        all_tl = {s["id"]: self.store.async_get(s["id"]) for s in self.store.async_list()}
        all_tl[timeline["id"]] = timeline
        graph = {tid: self._plays(t, all_tl) for tid, t in all_tl.items()}
        start = timeline["id"]
        stack: list[tuple[str, list[str]]] = [(start, [start])]
        seen: set[str] = set()
        while stack:
            node, path = stack.pop()
            for nxt in graph.get(node, ()):
                if nxt == start:
                    names = " → ".join(all_tl[t]["name"] for t in [*path, start])
                    raise vol.Invalid(f"A timeline cannot play itself: {names}")
                if nxt not in seen:
                    seen.add(nxt)
                    stack.append((nxt, [*path, nxt]))

    async def async_save(self, timeline: dict[str, Any]) -> dict[str, Any]:
        self._check_no_cycle(timeline)
        saved = await self.store.async_save(timeline)
        if (player := self.players.get(saved["id"])) is not None:
            # A playing show keeps its current version until it is next played.
            player.async_set_timeline(self.store.async_get(saved["id"]))
        else:
            self._add(saved)
        return saved

    async def async_delete(self, timeline_id: str) -> None:
        await self.store.async_delete(timeline_id)
        if (player := self.players.pop(timeline_id, None)) is not None:
            await player.async_shutdown()
            async_dispatcher_send(self.hass, SIGNAL_TIMELINE_REMOVED.format(timeline_id))

    def _add(self, timeline: dict[str, Any]) -> None:
        player = TimelinePlayer(self.hass, self.store.async_get(timeline["id"]))
        self.players[timeline["id"]] = player
        async_dispatcher_send(self.hass, SIGNAL_TIMELINE_ADDED, player)

    async def async_shutdown(self) -> None:
        for player in self.players.values():
            await player.async_shutdown()
