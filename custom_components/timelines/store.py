"""Persistent storage of timelines in .storage/timelines."""

from __future__ import annotations

import copy
import logging
import uuid
from typing import Any

import voluptuous as vol
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.storage import Store
from homeassistant.util import slugify

from .const import STORAGE_KEY, STORAGE_VERSION
from .schema import TIMELINE_SCHEMA

_LOGGER = logging.getLogger(__name__)


class TimelineNotFound(KeyError):
    """Raised when a timeline id does not exist."""


class TimelineStore:
    """Keeps all timelines in memory and writes them to HA's storage."""

    def __init__(self, hass: HomeAssistant) -> None:
        self._store: Store[dict[str, Any]] = Store(hass, STORAGE_VERSION, STORAGE_KEY)
        self._timelines: dict[str, dict[str, Any]] = {}
        self._invalid: list[dict[str, Any]] = []

    async def async_load(self) -> None:
        """Load stored timelines.

        A stored timeline that no longer validates is logged and kept aside
        untouched, so a bug or a hand edit never silently deletes someone's show.
        """
        data = await self._store.async_load() or {}
        self._timelines = {}
        self._invalid = []
        for raw in data.get("timelines", []):
            try:
                timeline = TIMELINE_SCHEMA(raw)
            except vol.Invalid as err:
                _LOGGER.error("Skipping invalid stored timeline %s: %s", raw.get("id"), err)
                self._invalid.append(raw)
                continue
            self._timelines[timeline["id"]] = timeline

    async def _async_save(self) -> None:
        await self._store.async_save(
            {"timelines": [*self._timelines.values(), *self._invalid]}
        )

    @callback
    def async_list(self) -> list[dict[str, Any]]:
        """Return a short summary of every timeline."""
        return [
            {
                "id": t["id"],
                "name": t["name"],
                "duration_ms": t["duration_ms"],
                "lanes": len(t["lanes"]),
                "cues": sum(len(lane["cues"]) for lane in t["lanes"]),
                "gates": len(t["gates"]),
            }
            for t in sorted(self._timelines.values(), key=lambda t: t["name"].lower())
        ]

    @callback
    def async_get(self, timeline_id: str) -> dict[str, Any]:
        """Return a copy of one timeline."""
        if timeline_id not in self._timelines:
            raise TimelineNotFound(timeline_id)
        return copy.deepcopy(self._timelines[timeline_id])

    def _new_id(self, name: str) -> str:
        base = slugify(name) or "timeline"
        candidate = base
        while candidate in self._timelines:
            candidate = f"{base}_{uuid.uuid4().hex[:6]}"
        return candidate

    async def async_create(self, name: str) -> dict[str, Any]:
        """Create an empty timeline with one lane and return it."""
        timeline = TIMELINE_SCHEMA(
            {
                "id": self._new_id(name),
                "name": name,
                "lanes": [{"id": "lane_1", "name": "Lane 1"}],
            }
        )
        self._timelines[timeline["id"]] = timeline
        await self._async_save()
        return copy.deepcopy(timeline)

    async def async_save(self, timeline: dict[str, Any]) -> dict[str, Any]:
        """Validate and store a whole timeline (create or replace)."""
        validated = TIMELINE_SCHEMA(timeline)
        self._timelines[validated["id"]] = validated
        await self._async_save()
        return copy.deepcopy(validated)

    async def async_delete(self, timeline_id: str) -> None:
        """Delete a timeline."""
        if timeline_id not in self._timelines:
            raise TimelineNotFound(timeline_id)
        del self._timelines[timeline_id]
        await self._async_save()

