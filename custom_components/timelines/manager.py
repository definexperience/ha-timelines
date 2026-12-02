"""Keeps one player per stored timeline and tells the entity platform about changes."""

from __future__ import annotations

from typing import Any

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

    async def async_save(self, timeline: dict[str, Any]) -> dict[str, Any]:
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
