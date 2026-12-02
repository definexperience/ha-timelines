"""Playback tests. They use real time on short timelines (hundreds of ms)."""

from __future__ import annotations

import asyncio
from typing import Any

import pytest
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError
from homeassistant.setup import async_setup_component
from pytest_homeassistant_custom_component.common import async_capture_events

from custom_components.timelines.const import DOMAIN
from custom_components.timelines.engine import (
    EVENT_CUE_FIRED,
    EVENT_FINISHED,
    EVENT_GATE_RELEASED,
    EVENT_GATE_WAITING,
    EVENT_LOOP_COMPLETED,
)

ENTITY = "media_player.timeline_show"


def _cue(cue_id: str, start_ms: int, **extra: Any) -> dict[str, Any]:
    return {
        "id": cue_id,
        "name": cue_id,
        "start_ms": start_ms,
        "action": {"event": "test_cue", "event_data": {"cue": cue_id}},
        **extra,
    }


async def _make(hass: HomeAssistant, **timeline: Any) -> None:
    manager = hass.data[DOMAIN]["manager"]
    await manager.async_save({"id": "show", "name": "Show", **timeline})
    await hass.async_block_till_done()
    assert hass.states.get(ENTITY) is not None


async def _call(hass: HomeAssistant, domain: str, service: str, **data: Any) -> None:
    await hass.services.async_call(domain, service, {"entity_id": ENTITY, **data}, blocking=True)


async def _wait_for(predicate, timeout: float = 3.0) -> None:
    async with asyncio.timeout(timeout):
        while not predicate():
            await asyncio.sleep(0.01)


async def test_cues_fire_in_order_on_time(hass: HomeAssistant, setup_integration) -> None:
    cues = async_capture_events(hass, "test_cue")
    fired = async_capture_events(hass, EVENT_CUE_FIRED)
    finished = async_capture_events(hass, EVENT_FINISHED)
    await _make(
        hass,
        duration_ms=600,
        lanes=[
            {
                "id": "l1",
                "name": "Lights",
                "cues": [
                    _cue("a", 0),
                    _cue(
                        "b",
                        200,
                        duration_ms=200,
                        end_action={"event": "test_cue", "event_data": {"cue": "b_end"}},
                    ),
                ],
            },
            {"id": "l2", "name": "Sound", "cues": [_cue("c", 300)]},
        ],
    )
    await _call(hass, "media_player", "media_play")
    assert hass.states.get(ENTITY).state == "playing"
    await _wait_for(lambda: finished)
    await hass.async_block_till_done()

    assert [e.data["cue"] for e in cues] == ["a", "b", "c", "b_end"]
    assert [e.data["scheduled_ms"] for e in fired] == [0, 200, 300]
    # Timing on the HA side: every cue within 50 ms of its place (target is ~20 ms).
    assert max(e.data["drift_ms"] for e in fired) < 50
    assert hass.states.get(ENTITY).state == "idle"


async def test_gate_waits_for_trigger(hass: HomeAssistant, setup_integration) -> None:
    cues = async_capture_events(hass, "test_cue")
    waiting = async_capture_events(hass, EVENT_GATE_WAITING)
    released = async_capture_events(hass, EVENT_GATE_RELEASED)
    await _make(
        hass,
        duration_ms=500,
        settings={"game_clock_ms": 60_000},
        lanes=[{"id": "l1", "name": "L", "cues": [_cue("before", 0), _cue("after", 200)]}],
        gates=[
            {
                "id": "g1",
                "name": "Keypad solved",
                "at_ms": 100,
                "triggers": [{"trigger": "event", "event_type": "keypad_solved"}],
            }
        ],
    )
    await _call(hass, "media_player", "media_play")
    await _wait_for(lambda: waiting)
    await asyncio.sleep(0.4)  # longer than the rest of the timeline
    state = hass.states.get(ENTITY)
    assert state.attributes["waiting_for"] == "Keypad solved"
    assert state.attributes["media_position"] == 0.1
    assert [e.data["cue"] for e in cues] == ["before"]

    hass.bus.async_fire("keypad_solved")
    await _wait_for(lambda: released)
    assert released[0].data["how"] == "trigger"
    await _wait_for(lambda: len(cues) == 2)
    assert cues[1].data["cue"] == "after"
    # The game clock kept running while the gate waited.
    assert hass.states.get(ENTITY).attributes["game_clock_remaining"] <= 60


async def test_gate_go_button_and_timeout(hass: HomeAssistant, setup_integration) -> None:
    released = async_capture_events(hass, EVENT_GATE_RELEASED)
    waiting = async_capture_events(hass, EVENT_GATE_WAITING)
    finished = async_capture_events(hass, EVENT_FINISHED)
    await _make(
        hass,
        duration_ms=500,
        gates=[
            {"id": "g1", "name": "Manual", "at_ms": 100},
            {"id": "g2", "name": "Times out", "at_ms": 200, "timeout_ms": 200},
        ],
    )
    await _call(hass, "media_player", "media_play")
    await _wait_for(lambda: waiting)
    await _call(hass, DOMAIN, "release_gate")
    await _wait_for(lambda: finished)
    assert [e.data["how"] for e in released] == ["Go", "timeout"]


async def test_gate_timeout_can_stop(hass: HomeAssistant, setup_integration) -> None:
    cues = async_capture_events(hass, "test_cue")
    await _make(
        hass,
        duration_ms=500,
        lanes=[{"id": "l1", "name": "L", "cues": [_cue("never", 300)]}],
        gates=[{"id": "g1", "name": "G", "at_ms": 100, "timeout_ms": 100, "on_timeout": "stop"}],
    )
    await _call(hass, "media_player", "media_play")
    await asyncio.sleep(0.5)
    assert hass.states.get(ENTITY).state == "idle"
    assert cues == []


async def test_release_gate_when_not_waiting_fails(hass: HomeAssistant, setup_integration) -> None:
    await _make(hass, duration_ms=500)
    with pytest.raises(HomeAssistantError):
        await _call(hass, DOMAIN, "release_gate")


async def test_loop_count(hass: HomeAssistant, setup_integration) -> None:
    cues = async_capture_events(hass, "test_cue")
    loops = async_capture_events(hass, EVENT_LOOP_COMPLETED)
    finished = async_capture_events(hass, EVENT_FINISHED)
    await _make(
        hass,
        duration_ms=200,
        settings={"loop": {"enabled": True, "count": 3}},
        lanes=[{"id": "l1", "name": "L", "cues": [_cue("a", 100)]}],
    )
    await _call(hass, "media_player", "media_play")
    await _wait_for(lambda: finished)
    assert len(cues) == 3
    assert len(loops) == 2
    assert finished[0].data["loop_iteration"] == 3


async def test_pause_resume_and_play_twice(hass: HomeAssistant, setup_integration) -> None:
    cues = async_capture_events(hass, "test_cue")
    finished = async_capture_events(hass, EVENT_FINISHED)
    await _make(
        hass,
        duration_ms=500,
        lanes=[{"id": "l1", "name": "L", "cues": [_cue("a", 300)]}],
    )
    await _call(hass, "media_player", "media_play")
    await _call(hass, "media_player", "media_play")  # ignored: already playing
    await asyncio.sleep(0.1)
    await _call(hass, "media_player", "media_pause")
    paused_at = hass.states.get(ENTITY).attributes["media_position"]
    await asyncio.sleep(0.4)
    assert hass.states.get(ENTITY).state == "paused"
    assert cues == []
    await _call(hass, "media_player", "media_play")
    await _wait_for(lambda: finished)
    assert len(cues) == 1
    assert 0.05 <= paused_at <= 0.2


async def test_reset_lane_and_restore(hass: HomeAssistant, setup_integration) -> None:
    assert await async_setup_component(hass, "input_boolean", {"input_boolean": {"door": {}}})
    await hass.async_block_till_done()
    turn_on = {"action": "input_boolean.turn_on", "target": {"entity_id": "input_boolean.door"}}
    finished = async_capture_events(hass, EVENT_FINISHED)

    # Restore mode: back to how it was before play.
    await _make(
        hass,
        duration_ms=200,
        settings={"reset": {"mode": "restore"}},
        lanes=[{"id": "l1", "name": "L", "cues": [{"id": "c", "name": "Open", "start_ms": 0, "action": turn_on}]}],
    )
    await _call(hass, "media_player", "media_play")
    await _wait_for(lambda: finished)
    await hass.async_block_till_done()
    assert hass.states.get("input_boolean.door").state == "on"
    await _call(hass, DOMAIN, "reset")
    await hass.async_block_till_done()
    assert hass.states.get("input_boolean.door").state == "off"

    # Lane mode: the Reset lane's actions run.
    await hass.services.async_call("input_boolean", "turn_on", {"entity_id": "input_boolean.door"}, blocking=True)
    await _make(
        hass,
        duration_ms=200,
        settings={
            "reset": {
                "mode": "lane",
                "actions": [{"action": "input_boolean.turn_off", "target": {"entity_id": "input_boolean.door"}}],
            }
        },
    )
    await _call(hass, DOMAIN, "reset")
    await hass.async_block_till_done()
    assert hass.states.get("input_boolean.door").state == "off"


async def test_invalid_action_refuses_to_play(hass: HomeAssistant, setup_integration) -> None:
    await _make(
        hass,
        duration_ms=200,
        lanes=[{"id": "l1", "name": "L", "cues": [{"id": "c", "name": "Bad", "start_ms": 0, "action": {"nonsense": 1}}]}],
    )
    with pytest.raises(HomeAssistantError, match="cannot play"):
        await _call(hass, "media_player", "media_play")
    assert hass.states.get(ENTITY).attributes["last_error"]


async def test_entity_follows_create_and_delete(hass: HomeAssistant, setup_integration, hass_ws_client) -> None:
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "timelines/create", "name": "Porch"})
    assert (await client.receive_json())["success"]
    await hass.async_block_till_done()
    assert hass.states.get("media_player.timeline_porch").state == "idle"

    await client.send_json_auto_id({"type": "timelines/list"})
    assert (await client.receive_json())["result"][0]["entity_id"] == "media_player.timeline_porch"

    await client.send_json_auto_id({"type": "timelines/delete", "timeline_id": "porch"})
    assert (await client.receive_json())["success"]
    await hass.async_block_till_done()
    assert hass.states.get("media_player.timeline_porch") is None


async def test_waiting_shows_paused_and_play_releases(hass: HomeAssistant, setup_integration) -> None:
    released = async_capture_events(hass, EVENT_GATE_RELEASED)
    waiting = async_capture_events(hass, EVENT_GATE_WAITING)
    await _make(
        hass,
        duration_ms=500,
        gates=[
            {"id": "g1", "name": "First", "at_ms": 100},
            {"id": "g2", "name": "Second", "at_ms": 200},
        ],
    )
    await _call(hass, "media_player", "media_play")
    await _wait_for(lambda: len(waiting) == 1)
    await hass.async_block_till_done()
    state = hass.states.get(ENTITY)
    assert state.state == "paused"  # media cards stop the progress bar
    assert state.attributes["timeline_state"] == "playing"
    assert state.attributes["waiting"] is True

    # Play at a gate = Go.
    await _call(hass, "media_player", "media_play")
    await _wait_for(lambda: len(released) == 1)
    assert released[0].data["how"] == "Play"

    # A real pause at the next gate: Play resumes (still waiting), it does not release.
    await _wait_for(lambda: len(waiting) == 2)
    await _call(hass, "media_player", "media_pause")
    assert hass.states.get(ENTITY).attributes["timeline_state"] == "paused"
    await _call(hass, "media_player", "media_play")
    await asyncio.sleep(0.1)
    await hass.async_block_till_done()
    assert len(released) == 1
    state = hass.states.get(ENTITY)
    assert state.state == "paused"
    assert state.attributes["timeline_state"] == "playing"
    assert state.attributes["waiting_for"] == "Second"


async def test_saved_changes_show_on_the_entity(hass: HomeAssistant, setup_integration) -> None:
    await _make(hass, duration_ms=60_000)
    assert hass.states.get(ENTITY).attributes["media_duration"] == 60
    await _make(hass, name="Shorter show", duration_ms=30_000)
    await hass.async_block_till_done()
    state = hass.states.get(ENTITY)
    assert state.attributes["media_duration"] == 30
    assert state.attributes["friendly_name"] == "Timeline Shorter show"


async def test_running_show_keeps_its_version(hass: HomeAssistant, setup_integration) -> None:
    finished = async_capture_events(hass, EVENT_FINISHED)
    await _make(hass, duration_ms=300)
    await _call(hass, "media_player", "media_play")
    await _make(hass, duration_ms=60_000)  # saved while playing
    assert hass.states.get(ENTITY).attributes["media_duration"] == 0.3
    await _wait_for(lambda: finished)
    await hass.async_block_till_done()
    assert hass.states.get(ENTITY).attributes["media_duration"] == 60
