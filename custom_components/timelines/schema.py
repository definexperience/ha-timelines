"""Validation schema for stored timelines.

Every position and length is in milliseconds and must sit on the 100 ms grid.
Cue actions and gate triggers are kept as plain HA action / trigger config here;
they are validated against HA's own script and trigger schemas when the engine
compiles a timeline (milestone M2).
"""

from __future__ import annotations

from typing import Any

import voluptuous as vol

from .const import (
    DEFAULT_DURATION_MS,
    GRID_MS,
    MAX_DURATION_MS,
    ON_TIMEOUT_OPTIONS,
    RESET_MODES,
    RESTART_MODES,
)


def _on_grid(value: Any) -> int:
    """Coerce to int and require a multiple of the 100 ms grid."""
    value = vol.Coerce(int)(value)
    if value % GRID_MS:
        raise vol.Invalid(f"must be a multiple of {GRID_MS} ms")
    return value


TIME_MS = vol.All(_on_grid, vol.Range(min=0, max=MAX_DURATION_MS))
LENGTH_MS = vol.All(_on_grid, vol.Range(min=GRID_MS, max=MAX_DURATION_MS))
ITEM_ID = vol.All(str, vol.Length(min=1, max=64), vol.Match(r"^[A-Za-z0-9_-]+$"))
NAME = vol.All(str, vol.Length(min=1, max=100))
ACTIONS = vol.Any(dict, [dict])

CUE_SCHEMA = vol.Schema(
    {
        vol.Required("id"): ITEM_ID,
        vol.Required("name"): NAME,
        vol.Required("start_ms"): TIME_MS,
        vol.Optional("duration_ms"): LENGTH_MS,
        vol.Optional("action", default=list): ACTIONS,
        vol.Optional("end_action"): ACTIONS,
        vol.Optional("enabled", default=True): bool,
    }
)

LANE_SCHEMA = vol.Schema(
    {
        vol.Required("id"): ITEM_ID,
        vol.Required("name"): NAME,
        vol.Optional("muted", default=False): bool,
        vol.Optional("cues", default=list): [CUE_SCHEMA],
    }
)

GATE_SCHEMA = vol.Schema(
    {
        vol.Required("id"): ITEM_ID,
        vol.Required("name"): NAME,
        vol.Required("at_ms"): TIME_MS,
        vol.Optional("triggers", default=list): [dict],
        # No timeout means the gate waits forever (team decision).
        vol.Optional("timeout_ms"): LENGTH_MS,
        vol.Optional("on_timeout", default="continue"): vol.In(ON_TIMEOUT_OPTIONS),
    }
)

SETTINGS_SCHEMA = vol.Schema(
    {
        vol.Optional("loop", default=dict): vol.Schema(
            {
                vol.Optional("enabled", default=False): bool,
                # None = loop forever.
                vol.Optional("count", default=None): vol.Any(
                    None, vol.All(vol.Coerce(int), vol.Range(min=1))
                ),
            }
        ),
        vol.Optional("reset", default=dict): vol.Schema(
            {
                vol.Optional("mode", default="lane"): vol.In(RESET_MODES),
                vol.Optional("actions", default=list): [dict],
            }
        ),
        vol.Optional("game_clock_ms", default=None): vol.Any(None, LENGTH_MS),
        vol.Optional("on_restart", default="paused"): vol.In(RESTART_MODES),
    }
)


def _check_inside(timeline: dict[str, Any]) -> dict[str, Any]:
    """Check that ids are unique and every item fits inside the timeline."""
    duration = timeline["duration_ms"]
    seen: set[str] = set()

    def claim(item_id: str) -> None:
        if item_id in seen:
            raise vol.Invalid(f"duplicate id: {item_id}")
        seen.add(item_id)

    for lane in timeline["lanes"]:
        claim(lane["id"])
        for cue in lane["cues"]:
            claim(cue["id"])
            end = cue["start_ms"] + cue.get("duration_ms", 0)
            if cue["start_ms"] >= duration or end > duration:
                raise vol.Invalid(f"cue {cue['id']} runs past the end of the timeline")
    for gate in timeline["gates"]:
        claim(gate["id"])
        if gate["at_ms"] >= duration:
            raise vol.Invalid(f"gate {gate['id']} is past the end of the timeline")
    return timeline


TIMELINE_SCHEMA = vol.All(
    vol.Schema(
        {
            vol.Required("id"): ITEM_ID,
            vol.Required("name"): NAME,
            vol.Optional("duration_ms", default=DEFAULT_DURATION_MS): LENGTH_MS,
            vol.Optional("lanes", default=list): [LANE_SCHEMA],
            vol.Optional("gates", default=list): [GATE_SCHEMA],
            vol.Optional("settings", default=dict): SETTINGS_SCHEMA,
        }
    ),
    _check_inside,
)
