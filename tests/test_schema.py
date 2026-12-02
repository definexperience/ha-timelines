"""Schema tests: the 100 ms grid and items inside the timeline."""

from __future__ import annotations

import pytest
import voluptuous as vol

from custom_components.timelines.schema import TIMELINE_SCHEMA


def _timeline(**overrides):
    base = {
        "id": "the_lab",
        "name": "The Lab",
        "duration_ms": 60_000,
        "lanes": [
            {
                "id": "lights",
                "name": "Lights",
                "cues": [
                    {
                        "id": "c1",
                        "name": "Red alarm",
                        "start_ms": 24_000,
                        "duration_ms": 6_000,
                        "action": {"action": "scene.turn_on", "target": {"entity_id": "scene.lab_alarm"}},
                    }
                ],
            }
        ],
        "gates": [
            {
                "id": "g1",
                "name": "Keypad solved",
                "at_ms": 20_000,
                "triggers": [{"trigger": "state", "entity_id": "binary_sensor.keypad", "to": "on"}],
            }
        ],
    }
    base.update(overrides)
    return base


def test_valid_timeline_gets_defaults() -> None:
    result = TIMELINE_SCHEMA(_timeline())
    assert result["settings"]["on_restart"] == "paused"
    assert result["settings"]["reset"]["mode"] == "lane"
    assert result["settings"]["loop"] == {"enabled": False, "count": None}
    assert result["settings"]["game_clock_ms"] is None
    assert "timeout_ms" not in result["gates"][0]  # waits forever


def test_position_must_be_on_100ms_grid() -> None:
    timeline = _timeline()
    timeline["lanes"][0]["cues"][0]["start_ms"] = 24_050
    with pytest.raises(vol.Invalid, match="multiple of 100"):
        TIMELINE_SCHEMA(timeline)


def test_cue_cannot_run_past_the_end() -> None:
    timeline = _timeline()
    timeline["lanes"][0]["cues"][0]["start_ms"] = 58_000
    with pytest.raises(vol.Invalid, match="past the end"):
        TIMELINE_SCHEMA(timeline)


def test_ids_must_be_unique() -> None:
    timeline = _timeline()
    timeline["gates"][0]["id"] = "c1"
    with pytest.raises(vol.Invalid, match="duplicate id"):
        TIMELINE_SCHEMA(timeline)
