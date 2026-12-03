"""v0.2 features: seek and markers, loop region, game-clock cues, lane offset, nesting check."""

from __future__ import annotations

import asyncio
from typing import Any

import pytest
import voluptuous as vol
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError
from pytest_homeassistant_custom_component.common import async_capture_events

from custom_components.timelines.const import DOMAIN
from custom_components.timelines.engine import EVENT_CUE_FIRED, EVENT_FINISHED, EVENT_LOOP_COMPLETED
from custom_components.timelines.schema import TIMELINE_SCHEMA

ENTITY = "media_player.timeline_show"


def _cue(cue_id: str, start_ms: int, **extra: Any) -> dict[str, Any]:
    return {
        "id": cue_id,
        "name": cue_id,
        "start_ms": start_ms,
        "action": {"event": "test_cue", "event_data": {"cue": cue_id}},
        **extra,
    }


def _end(cue_id: str) -> dict[str, Any]:
    return {"event": "test_cue", "event_data": {"cue": f"{cue_id}_end"}}


async def _make(hass: HomeAssistant, **timeline: Any) -> None:
    await hass.data[DOMAIN]["manager"].async_save({"id": "show", "name": "Show", **timeline})
    await hass.async_block_till_done()


async def _call(hass: HomeAssistant, domain: str, service: str, **data: Any) -> None:
    await hass.services.async_call(domain, service, {"entity_id": ENTITY, **data}, blocking=True)


async def _wait_for(predicate, timeout: float = 4.0) -> None:
    async with asyncio.timeout(timeout):
        while not predicate():
            await asyncio.sleep(0.01)


def _names(events) -> list[str]:
    return [e.data["cue"] for e in events]


LANES = [
    {"id": "lights", "name": "Lights", "cues": [_cue("blue", 0), _cue("alarm", 200, duration_ms=100, end_action=_end("alarm"))]},
    {"id": "doors", "name": "Doors", "cues": [_cue("lock", 100), _cue("unlock", 700)]},
]


async def test_seek_while_playing_with_chase(hass: HomeAssistant, setup_integration) -> None:
    cues = async_capture_events(hass, "test_cue")
    finished = async_capture_events(hass, EVENT_FINISHED)
    await _make(hass, duration_ms=1000, lanes=LANES, markers=[{"id": "m", "name": "Act 2", "at_ms": 500}])
    await _call(hass, "media_player", "media_play")
    await asyncio.sleep(0.05)
    cues.clear()
    await _call(hass, DOMAIN, "seek", marker="Act 2", chase=True)
    await hass.async_block_till_done()
    # Chase: per lane, the state at 0.5 s: the alarm has ended (its end action), the door is locked.
    assert sorted(_names(cues)) == ["alarm_end", "lock"]
    await _wait_for(lambda: finished)
    assert _names(cues)[-1] == "unlock"
    assert "alarm" not in _names(cues)


async def test_seek_fire_nothing_and_from_stopped(hass: HomeAssistant, setup_integration) -> None:
    cues = async_capture_events(hass, "test_cue")
    finished = async_capture_events(hass, EVENT_FINISHED)
    await _make(hass, duration_ms=1000, lanes=LANES)
    # Seek on a stopped timeline: it becomes paused there.
    await _call(hass, DOMAIN, "seek", position=0.6, chase=False)
    await hass.async_block_till_done()
    state = hass.states.get(ENTITY)
    assert state.state == "paused"
    assert state.attributes["media_position"] == 0.6
    assert cues == []
    await _call(hass, "media_player", "media_play")
    await _wait_for(lambda: finished)
    assert _names(cues) == ["unlock"]


async def test_media_seek_uses_the_timeline_setting(hass: HomeAssistant, setup_integration) -> None:
    cues = async_capture_events(hass, "test_cue")
    await _make(hass, duration_ms=1000, lanes=LANES, settings={"seek_chase": False})
    await _call(hass, "media_player", "media_seek", seek_position=0.5)
    await hass.async_block_till_done()
    assert cues == []
    assert hass.states.get(ENTITY).attributes["media_position"] == 0.5


async def test_seek_unknown_marker(hass: HomeAssistant, setup_integration) -> None:
    await _make(hass, duration_ms=1000)
    with pytest.raises(HomeAssistantError, match="No marker"):
        await _call(hass, DOMAIN, "seek", marker="Nope")


async def test_loop_region(hass: HomeAssistant, setup_integration) -> None:
    cues = async_capture_events(hass, "test_cue")
    loops = async_capture_events(hass, EVENT_LOOP_COMPLETED)
    finished = async_capture_events(hass, EVENT_FINISHED)
    await _make(
        hass,
        duration_ms=600,
        settings={"loop": {"enabled": True, "count": 3, "start_ms": 200, "end_ms": 400}},
        lanes=[{"id": "l", "name": "L", "cues": [_cue("intro", 100), _cue("inside", 300), _cue("outro", 500)]}],
    )
    await _call(hass, "media_player", "media_play")
    await _wait_for(lambda: finished)
    assert _names(cues) == ["intro", "inside", "inside", "inside", "outro"]
    assert len(loops) == 2


async def test_game_clock_cues(hass: HomeAssistant, setup_integration) -> None:
    fired = async_capture_events(hass, EVENT_CUE_FIRED)
    cues = async_capture_events(hass, "test_cue")
    await _make(
        hass,
        duration_ms=60_000,
        settings={"game_clock_ms": 2000},
        clock_cues=[
            {"id": "warn", "name": "1.5 s left", "remaining_ms": 1500, "action": {"event": "test_cue", "event_data": {"cue": "warn"}}},
            {"id": "last", "name": "Last call", "remaining_ms": 1000, "action": {"event": "test_cue", "event_data": {"cue": "last"}}},
        ],
    )
    await _call(hass, "media_player", "media_play")
    await _wait_for(lambda: len(cues) == 1)
    assert _names(cues) == ["warn"]
    assert fired[0].data["game_clock_ms"] == 1500
    await _call(hass, "media_player", "media_pause")
    await asyncio.sleep(0.8)  # paused: the clock (and its cues) wait
    assert len(cues) == 1
    await _call(hass, "media_player", "media_play")
    await _wait_for(lambda: len(cues) == 2)
    assert _names(cues) == ["warn", "last"]
    await _call(hass, "media_player", "media_stop")


async def test_lane_offset_fires_early(hass: HomeAssistant, setup_integration) -> None:
    fired = async_capture_events(hass, EVENT_CUE_FIRED)
    finished = async_capture_events(hass, EVENT_FINISHED)
    await _make(
        hass,
        duration_ms=500,
        lanes=[
            {"id": "slow", "name": "Zigbee", "offset_ms": -150, "cues": [_cue("a", 300)]},
            {"id": "fast", "name": "Wi-Fi", "cues": [_cue("b", 300)]},
        ],
    )
    await _call(hass, "media_player", "media_play")
    await _wait_for(lambda: finished)
    assert {e.data["cue_name"]: e.data["scheduled_ms"] for e in fired} == {"a": 150, "b": 300}


async def test_timeline_cannot_play_itself(hass: HomeAssistant, setup_integration) -> None:
    manager = hass.data[DOMAIN]["manager"]

    def plays(target: str) -> dict[str, Any]:
        return {"action": "media_player.media_play", "target": {"entity_id": f"media_player.timeline_{target}"}}

    await manager.async_save({"id": "a", "name": "A"})
    await manager.async_save(
        {"id": "b", "name": "B", "lanes": [{"id": "l", "name": "L", "cues": [{"id": "c", "name": "Play A", "start_ms": 0, "action": plays("a")}]}]}
    )
    # A playing B is fine (B plays A → A plays B is a loop).
    with pytest.raises(vol.Invalid, match="cannot play itself: A → B → A"):
        await manager.async_save(
            {"id": "a", "name": "A", "lanes": [{"id": "l", "name": "L", "cues": [{"id": "c", "name": "Play B", "start_ms": 0, "action": plays("b")}]}]}
        )
    with pytest.raises(vol.Invalid, match="cannot play itself"):
        await manager.async_save(
            {"id": "c", "name": "C", "settings": {"reset": {"actions": [plays("c")]}}}
        )


def test_schema_checks() -> None:
    with pytest.raises(vol.Invalid, match="game clock"):
        TIMELINE_SCHEMA({"id": "x", "name": "X", "clock_cues": [{"id": "k", "name": "K", "remaining_ms": 1000}]})
    with pytest.raises(vol.Invalid, match="loop region"):
        TIMELINE_SCHEMA({"id": "x", "name": "X", "settings": {"loop": {"start_ms": 5000, "end_ms": 1000}}})
    with pytest.raises(vol.Invalid, match="marker"):
        TIMELINE_SCHEMA({"id": "x", "name": "X", "duration_ms": 1000, "markers": [{"id": "m", "name": "M", "at_ms": 2000}]})


async def test_gate_timeout_jumps_to_marker(hass: HomeAssistant, setup_integration) -> None:
    cues = async_capture_events(hass, "test_cue")
    finished = async_capture_events(hass, EVENT_FINISHED)
    await _make(
        hass,
        duration_ms=600,
        settings={"seek_chase": False},
        markers=[{"id": "hint", "name": "Hint 1", "at_ms": 100}],
        lanes=[{"id": "l", "name": "L", "cues": [_cue("hint_cue", 200), _cue("after", 400)]}],
        gates=[{"id": "g", "name": "Keypad", "at_ms": 300, "timeout_ms": 200, "on_timeout": "jump", "timeout_marker": "hint"}],
    )
    await _call(hass, "media_player", "media_play")
    # First pass, timeout, jump back to the hint: the hint cue plays a second time.
    await _wait_for(lambda: _names(cues).count("hint_cue") == 2)
    assert "after" not in _names(cues)
    # Players solve it now: Go releases the gate and the show goes on.
    await _wait_for(lambda: hass.states.get(ENTITY).attributes["waiting"])
    await _call(hass, DOMAIN, "release_gate")
    await _wait_for(lambda: finished)
    assert _names(cues)[-1] == "after"


def test_jump_needs_an_existing_marker() -> None:
    with pytest.raises(vol.Invalid, match="marker that does not exist"):
        TIMELINE_SCHEMA(
            {"id": "x", "name": "X", "gates": [{"id": "g", "name": "G", "at_ms": 0, "timeout_ms": 1000, "on_timeout": "jump", "timeout_marker": "nope"}]}
        )


async def test_gate_timeout_countdown_survives_pause(hass: HomeAssistant, setup_integration) -> None:
    from custom_components.timelines.engine import EVENT_GATE_RELEASED

    released = async_capture_events(hass, EVENT_GATE_RELEASED)
    await _make(
        hass,
        duration_ms=1000,
        markers=[{"id": "hint", "name": "Hint 1", "at_ms": 0}],
        gates=[{"id": "g", "name": "Keypad", "at_ms": 100, "timeout_ms": 800, "on_timeout": "jump", "timeout_marker": "hint"}],
    )
    await _call(hass, "media_player", "media_play")
    await _wait_for(lambda: hass.states.get(ENTITY).attributes["waiting"])
    await asyncio.sleep(0.3)
    await _call(hass, "media_player", "media_pause")
    attrs = hass.states.get(ENTITY).attributes
    assert attrs["gate_timeout"] == 0.8
    assert attrs["gate_on_timeout"] == "jump"
    assert attrs["gate_timeout_marker"] == "Hint 1"
    left = attrs["gate_timeout_remaining"]
    assert 0.3 <= left <= 0.55
    await asyncio.sleep(0.6)  # paused: the countdown does not run
    assert hass.states.get(ENTITY).attributes["gate_timeout_remaining"] == left
    await _call(hass, "media_player", "media_play")
    await _wait_for(lambda: released)
    assert released[0].data["how"] == "timeout_jump"
    await _call(hass, "media_player", "media_stop")


async def _paused_at(hass: HomeAssistant, position_s: float) -> None:
    await _call(hass, DOMAIN, "seek", position=position_s, chase=False)
    await hass.async_block_till_done()


async def test_chase_forward_only_runs_what_was_skipped(hass: HomeAssistant, setup_integration) -> None:
    """The reported bug: cues the playhead already passed must not run again."""
    cues = async_capture_events(hass, "test_cue")
    await _make(hass, duration_ms=1000, lanes=LANES)
    # Play the first 0.15 s for real: blue (0) and lock (0.1) run.
    await _call(hass, "media_player", "media_play")
    await _wait_for(lambda: "lock" in _names(cues))
    await _call(hass, "media_player", "media_pause")
    cues.clear()
    await _call(hass, DOMAIN, "seek", position=0.5, chase=True)
    await hass.async_block_till_done()
    # Lights skipped the alarm (0.2-0.3): its end state. Doors skipped nothing: no cue.
    assert _names(cues) == ["alarm_end"]


async def test_chase_back_only_resets_lanes_that_changed(hass: HomeAssistant, setup_integration) -> None:
    cues = async_capture_events(hass, "test_cue")
    await _make(hass, duration_ms=1000, lanes=LANES)
    await _paused_at(hass, 0.8)  # doors unlocked at 0.7, alarm over
    cues.clear()
    await _call(hass, DOMAIN, "seek", position=0.25, chase=True)
    await hass.async_block_till_done()
    # Lights: at 0.25 the alarm is on. Doors: changed (unlock at 0.7), at 0.25 it is locked.
    assert sorted(_names(cues)) == ["alarm", "lock"]

    cues.clear()
    await _call(hass, DOMAIN, "seek", position=0.15, chase=True)
    await hass.async_block_till_done()
    # Lights changed (alarm at 0.2): back to blue. Doors: nothing between 0.15 and 0.25.
    assert _names(cues) == ["blue"]


async def test_chase_after_stop_and_after_reset(hass: HomeAssistant, setup_integration) -> None:
    cues = async_capture_events(hass, "test_cue")
    await _make(hass, duration_ms=1000, lanes=LANES)
    await _paused_at(hass, 0.5)
    await _call(hass, "media_player", "media_stop")  # devices stay as they are at 0.5
    cues.clear()
    await _call(hass, DOMAIN, "seek", position=0.8, chase=True)
    await hass.async_block_till_done()
    assert _names(cues) == ["unlock"]  # only what lies between 0.5 and 0.8

    await _call(hass, DOMAIN, "reset")  # room back to the start: chase from scratch
    cues.clear()
    await _call(hass, DOMAIN, "seek", position=0.5, chase=True)
    await hass.async_block_till_done()
    assert sorted(_names(cues)) == ["alarm_end", "lock"]
