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
        # Moves every cue on the lane; negative fires early to make up for slow devices.
        vol.Optional("offset_ms", default=0): vol.All(vol.Coerce(int), vol.Range(min=-5000, max=5000)),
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
        # With on_timeout "jump": the marker (id) to jump to.
        vol.Optional("timeout_marker"): ITEM_ID,
    }
)

MARKER_SCHEMA = vol.Schema(
    {vol.Required("id"): ITEM_ID, vol.Required("name"): NAME, vol.Required("at_ms"): TIME_MS}
)

# A cue on the game clock: fires when that much game time is left ("10 minutes left").
CLOCK_CUE_SCHEMA = vol.Schema(
    {
        vol.Required("id"): ITEM_ID,
        vol.Required("name"): NAME,
        vol.Required("remaining_ms"): TIME_MS,
        vol.Optional("action", default=list): ACTIONS,
        vol.Optional("enabled", default=True): bool,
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
                # Optional loop region; without it the whole timeline loops.
                vol.Optional("start_ms"): vol.Any(None, TIME_MS),
                vol.Optional("end_ms"): vol.Any(None, TIME_MS),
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
        # What a seek does with skipped cues by default: chase (true) or fire nothing.
        vol.Optional("seek_chase", default=True): bool,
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
    for marker in timeline["markers"]:
        claim(marker["id"])
        if marker["at_ms"] >= duration:
            raise vol.Invalid(f"marker {marker['id']} is past the end of the timeline")
    marker_ids = {m["id"] for m in timeline["markers"]}
    for gate in timeline["gates"]:
        if gate["on_timeout"] == "jump" and gate.get("timeout_marker") not in marker_ids:
            raise vol.Invalid(f"gate {gate['id']} jumps to a marker that does not exist")
    game = timeline["settings"]["game_clock_ms"]
    for cue in timeline["clock_cues"]:
        claim(cue["id"])
        if game is None or cue["remaining_ms"] >= game:
            raise vol.Invalid(f"game clock cue {cue['id']} needs a game clock longer than its time")
    loop = timeline["settings"]["loop"]
    start, end = loop.get("start_ms"), loop.get("end_ms")
    if (start is None) != (end is None):
        raise vol.Invalid("a loop region needs both a start and an end")
    if start is not None and not start < end <= duration:
        raise vol.Invalid("the loop region must start before it ends, inside the timeline")
    return timeline


TIMELINE_SCHEMA = vol.All(
    vol.Schema(
        {
            vol.Required("id"): ITEM_ID,
            vol.Required("name"): NAME,
            vol.Optional("duration_ms", default=DEFAULT_DURATION_MS): LENGTH_MS,
            vol.Optional("lanes", default=list): [LANE_SCHEMA],
            vol.Optional("gates", default=list): [GATE_SCHEMA],
            vol.Optional("markers", default=list): [MARKER_SCHEMA],
            vol.Optional("clock_cues", default=list): [CLOCK_CUE_SCHEMA],
            vol.Optional("settings", default=dict): SETTINGS_SCHEMA,
        }
    ),
    _check_inside,
)
