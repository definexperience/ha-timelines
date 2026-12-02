"""One media_player entity per timeline."""

from __future__ import annotations

from typing import Any

import voluptuous as vol
from homeassistant.components.media_player import (
    MediaPlayerEntity,
    MediaPlayerEntityFeature,
    MediaPlayerState,
    RepeatMode,
)
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers import entity_platform
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.dispatcher import async_dispatcher_connect
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback
from homeassistant.helpers.restore_state import ExtraStoredData, RestoredExtraData, RestoreEntity
from homeassistant.util import dt as dt_util

from .const import DOMAIN
from .engine import STATE_PAUSED, STATE_PLAYING, TimelineCompileError, TimelinePlayer
from .manager import SIGNAL_TIMELINE_ADDED, SIGNAL_TIMELINE_REMOVED, TimelineManager

SERVICE_RESET = "reset"
SERVICE_RELEASE_GATE = "release_gate"
SERVICE_SET_LOOP = "set_loop"
SERVICE_SEEK = "seek"


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    """Add an entity for every timeline, now and when one is created."""
    manager: TimelineManager = hass.data[DOMAIN]["manager"]
    async_add_entities(TimelineEntity(p) for p in manager.players.values())

    @callback
    def added(player: TimelinePlayer) -> None:
        async_add_entities([TimelineEntity(player)])

    entry.async_on_unload(async_dispatcher_connect(hass, SIGNAL_TIMELINE_ADDED, added))

    platform = entity_platform.async_get_current_platform()
    platform.async_register_entity_service(SERVICE_RESET, None, "async_reset")
    platform.async_register_entity_service(SERVICE_RELEASE_GATE, None, "async_release_gate")
    platform.async_register_entity_service(
        SERVICE_SET_LOOP,
        {
            vol.Required("enabled"): cv.boolean,
            vol.Optional("count"): vol.Any(None, vol.All(vol.Coerce(int), vol.Range(min=1))),
        },
        "async_set_loop",
    )
    platform.async_register_entity_service(
        SERVICE_SEEK,
        vol.All(
            cv.make_entity_service_schema(
                {
                    vol.Exclusive("position", "where"): vol.All(vol.Coerce(float), vol.Range(min=0)),
                    vol.Exclusive("marker", "where"): cv.string,
                    vol.Optional("chase"): cv.boolean,
                }
            ),
            cv.has_at_least_one_key("position", "marker"),
        ),
        "async_seek",
    )


class TimelineEntity(MediaPlayerEntity, RestoreEntity):
    """A timeline you can play, pause, stop and loop like media."""

    _attr_should_poll = False
    _attr_icon = "mdi:timeline-clock-outline"
    _attr_supported_features = (
        MediaPlayerEntityFeature.PLAY
        | MediaPlayerEntityFeature.PAUSE
        | MediaPlayerEntityFeature.STOP
        | MediaPlayerEntityFeature.REPEAT_SET
        | MediaPlayerEntityFeature.SEEK
    )

    def __init__(self, player: TimelinePlayer) -> None:
        self._player = player
        self._attr_unique_id = player.timeline_id
        self.entity_id = f"media_player.timeline_{player.timeline_id}"
        self._position_updated_at = dt_util.utcnow()

    async def async_added_to_hass(self) -> None:
        await super().async_added_to_hass()
        if (last := await self.async_get_last_extra_data()) is not None:
            data = last.as_dict()
            if data.get("state"):
                await self._player.async_restore(data)
        self.async_on_remove(self._player.async_add_listener(self._changed))
        self.async_on_remove(
            async_dispatcher_connect(
                self.hass, SIGNAL_TIMELINE_REMOVED.format(self._player.timeline_id), self._removed
            )
        )

    @property
    def extra_restore_state_data(self) -> ExtraStoredData:
        """Saved by HA when it stops, so a running show can continue after a restart."""
        return RestoredExtraData(self._player.runtime_data() or {})

    @callback
    def _changed(self) -> None:
        self._position_updated_at = dt_util.utcnow()
        self.async_write_ha_state()

    async def _removed(self) -> None:
        registry = er.async_get(self.hass)
        if registry.async_get(self.entity_id):
            registry.async_remove(self.entity_id)
        else:
            await self.async_remove(force_remove=True)

    # ----------------------------------------------------------------- state

    @property
    def name(self) -> str:
        return f"Timeline {self._player.timeline['name']}"

    @property
    def _at_gate(self) -> bool:
        """Running, but held at a gate."""
        return self._player.state == STATE_PLAYING and self._player.waiting_gate is not None

    @property
    def state(self) -> MediaPlayerState:
        # Waiting at a gate shows as paused, so media cards stop the progress bar.
        # Play then releases the gate (same as Go).
        if self._at_gate:
            return MediaPlayerState.PAUSED
        if self._player.state == STATE_PLAYING:
            return MediaPlayerState.PLAYING
        if self._player.state == STATE_PAUSED:
            return MediaPlayerState.PAUSED
        return MediaPlayerState.IDLE

    @property
    def media_title(self) -> str | None:
        return self._player.current_cue or self._player.timeline["name"]

    @property
    def media_duration(self) -> float:
        return self._player.duration_ms / 1000

    @property
    def media_position(self) -> float:
        return self._player.position_ms / 1000

    @property
    def media_position_updated_at(self):
        return self._position_updated_at

    @property
    def repeat(self) -> RepeatMode:
        return RepeatMode.ALL if self._player.loop_enabled else RepeatMode.OFF

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        gate = self._player.waiting_gate
        game = self._player.game_clock_ms
        return {
            "timeline_id": self._player.timeline_id,
            # The engine's own state: still "playing" while waiting at a gate.
            "timeline_state": self._player.state,
            "waiting": gate is not None,
            "waiting_for": gate["name"] if gate else None,
            "current_cue": self._player.current_cue,
            "loop_iteration": self._player.iteration,
            "loop_count": self._player.loop_count,
            "game_clock_remaining": None if game is None else round(game / 1000),
            "markers": [m["name"] for m in self._player.markers],
            # Gate timeout while waiting: seconds left, total, and what happens then.
            "gate_timeout": gate["timeout_ms"] / 1000 if gate and gate.get("timeout_ms") else None,
            "gate_timeout_remaining": None if (left := self._player.gate_timeout_left_ms) is None else round(left / 1000, 1),
            "gate_on_timeout": gate["on_timeout"] if gate and gate.get("timeout_ms") else None,
            "gate_timeout_marker": next(
                (m["name"] for m in self._player.markers if gate and m["id"] == gate.get("timeout_marker")), None
            ),
            "last_error": self._player.last_error,
        }

    # -------------------------------------------------------------- controls

    async def async_media_play(self) -> None:
        if self._at_gate:
            self._player.async_release_gate("Play")
            return
        try:
            await self._player.async_play()
        except TimelineCompileError as err:
            raise HomeAssistantError(f"Timeline cannot play: {err}") from err

    async def async_media_pause(self) -> None:
        await self._player.async_pause()

    async def async_media_stop(self) -> None:
        await self._player.async_stop()

    async def async_set_repeat(self, repeat: RepeatMode) -> None:
        self._player.async_set_loop(repeat != RepeatMode.OFF, None)

    async def async_reset(self) -> None:
        await self._player.async_reset()

    async def async_release_gate(self) -> None:
        if not self._player.async_release_gate("Go"):
            raise HomeAssistantError("This timeline is not waiting at a gate")

    async def async_set_loop(self, enabled: bool, count: int | None = None) -> None:
        self._player.async_set_loop(enabled, count)

    async def async_media_seek(self, position: float) -> None:
        await self._seek(int(position * 1000), None)

    async def async_seek(
        self, position: float | None = None, marker: str | None = None, chase: bool | None = None
    ) -> None:
        if marker is not None:
            at = self._player.marker_position(marker)
            if at is None:
                raise HomeAssistantError(f"No marker called {marker}")
            await self._seek(at, chase)
        else:
            await self._seek(int((position or 0) * 1000), chase)

    async def _seek(self, position_ms: int, chase: bool | None) -> None:
        try:
            await self._player.async_seek(position_ms, chase=chase)
        except TimelineCompileError as err:
            raise HomeAssistantError(f"Timeline cannot play: {err}") from err
