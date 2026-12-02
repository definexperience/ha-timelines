"""The 'If HA restarts mid-show' setting: stay stopped, resume, or stay paused."""

from __future__ import annotations

import asyncio
from typing import Any

import pytest
from homeassistant.core import HomeAssistant, State
from homeassistant.setup import async_setup_component
from pytest_homeassistant_custom_component.common import (
    MockConfigEntry,
    async_capture_events,
    mock_restore_cache_with_extra_data,
)

from custom_components.timelines.const import DOMAIN, STORAGE_KEY
from custom_components.timelines.engine import EVENT_CUE_FIRED

ENTITY = "media_player.timeline_show"


@pytest.fixture
def setup_integration():
    """Override: these tests set up the integration themselves."""
    return


def _timeline(on_restart: str) -> dict[str, Any]:
    return {
        "id": "show",
        "name": "Show",
        "duration_ms": 2000,
        "settings": {"on_restart": on_restart, "game_clock_ms": 60_000},
        "lanes": [
            {
                "id": "l1",
                "name": "L",
                "cues": [
                    {"id": "early", "name": "Early", "start_ms": 100, "action": {"event": "test_cue"}},
                    {"id": "late", "name": "Late", "start_ms": 900, "action": {"event": "test_cue"}},
                ],
            }
        ],
        "gates": [{"id": "g1", "name": "Keypad", "at_ms": 600}],
    }


async def _start(hass: HomeAssistant, hass_storage, timeline: dict[str, Any], runtime: dict[str, Any]) -> None:
    hass_storage[STORAGE_KEY] = {"version": 1, "key": STORAGE_KEY, "data": {"timelines": [timeline]}}
    mock_restore_cache_with_extra_data(hass, [(State(ENTITY, "playing"), runtime)])
    await async_setup_component(hass, "http", {})
    entry = MockConfigEntry(domain=DOMAIN, data={})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()


RUNNING = {
    "state": "playing",
    "position_ms": 300,
    "iteration": 1,
    "waiting_gate": None,
    "game_left_ms": 45_000,
    "current_cue": "Early",
    "snapshot": [],
}


async def test_stay_paused(hass: HomeAssistant, hass_storage) -> None:
    await _start(hass, hass_storage, _timeline("paused"), RUNNING)
    state = hass.states.get(ENTITY)
    assert state.state == "paused"
    assert state.attributes["media_position"] == 0.3
    assert state.attributes["game_clock_remaining"] == 45
    assert state.attributes["current_cue"] == "Early"


async def test_resume_continues_without_refiring(hass: HomeAssistant, hass_storage) -> None:
    fired = async_capture_events(hass, EVENT_CUE_FIRED)
    timeline = _timeline("resume")
    timeline["gates"] = []
    await _start(hass, hass_storage, timeline, RUNNING)
    assert hass.states.get(ENTITY).state == "playing"
    async with asyncio.timeout(3):
        while not fired:
            await asyncio.sleep(0.02)
    # Only the cue after the saved position fires; "Early" already ran before the restart.
    assert [e.data["cue_name"] for e in fired] == ["Late"]


async def test_stay_stopped(hass: HomeAssistant, hass_storage) -> None:
    await _start(hass, hass_storage, _timeline("stopped"), RUNNING)
    assert hass.states.get(ENTITY).state == "idle"


async def test_restores_waiting_gate(hass: HomeAssistant, hass_storage) -> None:
    runtime = {**RUNNING, "position_ms": 600, "waiting_gate": "g1"}
    await _start(hass, hass_storage, _timeline("resume"), runtime)
    state = hass.states.get(ENTITY)
    # Resumed into the wait: shown as paused, engine playing, waiting at the gate.
    assert state.attributes["timeline_state"] == "playing"
    assert state.attributes["waiting_for"] == "Keypad"
    await hass.services.async_call(DOMAIN, "release_gate", {"entity_id": ENTITY}, blocking=True)
    await hass.async_block_till_done()
    assert hass.states.get(ENTITY).attributes["waiting"] is False


async def test_runtime_data_is_saved(hass: HomeAssistant, hass_storage) -> None:
    """The entity hands its runtime data to HA's restore-state store."""
    timeline = _timeline("paused")
    await _start(hass, hass_storage, timeline, {})
    await hass.services.async_call("media_player", "media_play", {"entity_id": ENTITY}, blocking=True)
    await asyncio.sleep(0.2)
    entity = hass.data["entity_components"]["media_player"].get_entity(ENTITY)
    data = entity.extra_restore_state_data.as_dict()
    assert data["state"] == "playing"
    assert 100 <= data["position_ms"] <= 600
    await hass.services.async_call("media_player", "media_stop", {"entity_id": ENTITY}, blocking=True)
