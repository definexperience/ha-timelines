"""Playback engine: one player per timeline.

The player walks a sorted list of events (cue starts, cue ends, gates) against
the event loop's monotonic clock. Cue actions run through HA's script helper as
background tasks, so a slow device never holds up the clock. Gates attach HA
triggers and hold the playhead until one fires, the gate is released by hand,
or its timeout runs out. The game clock is separate and keeps running while a
gate waits.
"""

from __future__ import annotations

import asyncio
import logging
from collections import deque
from collections.abc import Callable
from dataclasses import dataclass, field
from typing import Any

import voluptuous as vol
from homeassistant.core import CALLBACK_TYPE, Context, HomeAssistant, State, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.script import Script, async_validate_actions_config
from homeassistant.helpers.state import async_reproduce_state
from homeassistant.helpers.trigger import (
    async_initialize_triggers,
    async_validate_trigger_config,
)

from .const import DOMAIN

_LOGGER = logging.getLogger(__name__)

STATE_IDLE = "idle"
STATE_PLAYING = "playing"
STATE_PAUSED = "paused"

EVENT_CUE_FIRED = "timelines_cue_fired"
EVENT_CUE_ENDED = "timelines_cue_ended"
EVENT_GATE_WAITING = "timelines_gate_waiting"
EVENT_GATE_RELEASED = "timelines_gate_released"
EVENT_LOOP_COMPLETED = "timelines_loop_completed"
EVENT_FINISHED = "timelines_finished"
EVENT_STOPPED = "timelines_stopped"
EVENT_RESET = "timelines_reset"
EVENT_GAME_CLOCK_EXPIRED = "timelines_game_clock_expired"
EVENT_SEEK = "timelines_seek"

# Events at the same moment: a cue that ends there ends first, then a gate
# holds, then cues that start there fire (after the gate is passed).
_ORDER_CUE_END = 0
_ORDER_GATE = 1
_ORDER_CUE_START = 2

RUN_LOG_SIZE = 200


class TimelineCompileError(HomeAssistantError):
    """A timeline has an action or trigger HA cannot use."""


@dataclass(order=True)
class _Event:
    at_ms: int
    order: int
    kind: str = field(compare=False)
    item: dict[str, Any] = field(compare=False)
    script: Script | None = field(compare=False, default=None)
    lane: str | None = field(compare=False, default=None)


@dataclass
class _ClockCue:
    item: dict[str, Any]
    script: Script | None


class TimelinePlayer:
    """Plays one timeline."""

    def __init__(self, hass: HomeAssistant, timeline: dict[str, Any]) -> None:
        self.hass = hass
        self.timeline = timeline
        self.state = STATE_IDLE
        self.waiting_gate: dict[str, Any] | None = None
        self.current_cue: str | None = None
        self.iteration = 1
        self.last_error: str | None = None
        self.run_log: deque[dict[str, Any]] = deque(maxlen=RUN_LOG_SIZE)

        self._events: list[_Event] = []
        self._cue_scripts: dict[str, tuple[Script | None, Script | None]] = {}
        self._clock_cues: list[_ClockCue] = []
        self._clock_fired: set[str] = set()
        self._clock_handles: list[asyncio.TimerHandle] = []
        self._scripts: list[Script] = []
        self._reset_script: Script | None = None
        self._entities: set[str] = set()
        self._compiled_for: dict[str, Any] | None = None

        self._index = 0
        self._t0 = 0.0  # loop time at which position 0 would have been
        self._paused_pos_ms = 0
        # The timeline position the room reflects while the show is stopped
        # (where it stopped or finished). None: fresh, nothing applied yet.
        self._room_pos_ms: int | None = None
        self._runner: asyncio.Task[None] | None = None
        self._release = asyncio.Event()
        self._release_how = ""
        # Gate timeout: the deadline while waiting, or what is left while paused.
        self._gate_deadline: float | None = None
        self._gate_left_ms: int | None = None
        self._context: Context | None = None
        self._snapshot: list[State] = []

        self._game_left_ms: int | None = None
        self._game_started = 0.0
        self._game_handle: asyncio.TimerHandle | None = None

        self._listeners: list[Callable[[], None]] = []

    # ------------------------------------------------------------------ info

    @property
    def timeline_id(self) -> str:
        return self.timeline["id"]

    @property
    def _active(self) -> dict[str, Any]:
        """The version being played; the latest saved version when idle."""
        if self.state != STATE_IDLE and self._compiled_for is not None:
            return self._compiled_for
        return self.timeline

    @property
    def duration_ms(self) -> int:
        return self._active["duration_ms"]

    @property
    def loop_enabled(self) -> bool:
        return self.timeline["settings"]["loop"]["enabled"]

    @property
    def loop_count(self) -> int | None:
        return self.timeline["settings"]["loop"]["count"]

    @property
    def loop_region(self) -> tuple[int, int]:
        """The part that loops: a region when one is set, else the whole timeline."""
        loop = self._active["settings"]["loop"]
        start = loop.get("start_ms")
        end = loop.get("end_ms")
        if start is not None and end is not None:
            return start, end
        return 0, self.duration_ms

    def _loop_end(self) -> int | None:
        """Where the playhead jumps back, or None when not looping (any more)."""
        if not self.loop_enabled:
            return None
        count = self.loop_count
        if count is not None and self.iteration >= count:
            return None
        return self.loop_region[1]

    @property
    def gate_timeout_left_ms(self) -> int | None:
        """Time left before the waiting gate times out, or None."""
        if self.waiting_gate is None or not self.waiting_gate.get("timeout_ms"):
            return None
        if self._gate_deadline is not None:
            return max(0, int((self._gate_deadline - self.hass.loop.time()) * 1000))
        if self._gate_left_ms is not None:
            return self._gate_left_ms
        return self.waiting_gate["timeout_ms"]

    @property
    def markers(self) -> list[dict[str, Any]]:
        return self.timeline.get("markers", [])

    @property
    def position_ms(self) -> int:
        """Where the playhead is now."""
        if self.state == STATE_PLAYING and self.waiting_gate is None:
            pos = (self.hass.loop.time() - self._t0) * 1000
            return int(min(max(pos, 0), self.duration_ms))
        if self.waiting_gate is not None:
            return self.waiting_gate["at_ms"]
        return self._paused_pos_ms

    @property
    def game_clock_ms(self) -> int | None:
        """Game time left, or None when this timeline has no game clock."""
        if self._game_left_ms is None:
            return None
        left = self._game_left_ms
        if self._game_handle is not None:
            left -= int((self.hass.loop.time() - self._game_started) * 1000)
        return max(left, 0)

    @callback
    def async_add_listener(self, listener: Callable[[], None]) -> CALLBACK_TYPE:
        """Call listener whenever the player's state changes."""
        self._listeners.append(listener)

        @callback
        def remove() -> None:
            if listener in self._listeners:
                self._listeners.remove(listener)

        return remove

    @callback
    def _notify(self) -> None:
        for listener in list(self._listeners):
            listener()

    @callback
    def _log(self, kind: str, text: str, *, at_ms: int | None = None, **extra: Any) -> None:
        entry = {"t_ms": self.position_ms if at_ms is None else at_ms, "kind": kind, "text": text}
        entry.update({k: v for k, v in extra.items() if v is not None})
        self.run_log.appendleft(entry)

    @callback
    def _fire_event(self, event_type: str, **data: Any) -> None:
        self.hass.bus.async_fire(
            event_type, {"timeline_id": self.timeline_id, **data}, context=self._context
        )

    # --------------------------------------------------------------- compile

    @callback
    def async_set_timeline(self, timeline: dict[str, Any]) -> None:
        """Take a new version of the timeline; a running show keeps its version until next play."""
        self.timeline = timeline
        self._notify()

    async def _async_script(self, actions: Any, name: str) -> Script | None:
        if not actions:
            return None
        try:
            sequence = cv.SCRIPT_SCHEMA(actions)
            sequence = await async_validate_actions_config(self.hass, sequence)
        except (vol.Invalid, HomeAssistantError) as err:
            raise TimelineCompileError(f"{name}: {err}") from err
        script = Script(
            self.hass,
            sequence,
            f"{self.timeline['name']}: {name}",
            DOMAIN,
            script_mode="parallel",
            max_runs=100,
            logger=_LOGGER,
        )
        self._scripts.append(script)
        self._entities |= script.referenced_entities
        return script

    async def async_compile(self) -> None:
        """Turn the stored timeline into a sorted list of events."""
        if self._compiled_for is self.timeline:
            return
        await self._async_stop_scripts()
        self._scripts, self._entities = [], set()
        self._cue_scripts = {}
        events: list[_Event] = []
        duration = self.timeline["duration_ms"]
        for lane in self.timeline["lanes"]:
            if lane["muted"]:
                continue
            # A lane's offset moves all its cues; negative fires early for slow devices.
            offset = lane.get("offset_ms", 0)
            for cue in lane["cues"]:
                if not cue["enabled"]:
                    continue
                start = await self._async_script(cue.get("action"), cue["name"])
                end = None
                at = min(max(cue["start_ms"] + offset, 0), duration)
                events.append(_Event(at, _ORDER_CUE_START, "cue_start", cue, start, lane["id"]))
                if "duration_ms" in cue:
                    end = await self._async_script(cue.get("end_action"), f"{cue['name']} (end)")
                    end_at = min(max(cue["start_ms"] + cue["duration_ms"] + offset, 0), duration)
                    events.append(_Event(end_at, _ORDER_CUE_END, "cue_end", cue, end, lane["id"]))
                self._cue_scripts[cue["id"]] = (start, end)
        for gate in self.timeline["gates"]:
            triggers = gate["triggers"]
            if triggers:
                try:
                    triggers = await async_validate_trigger_config(
                        self.hass, cv.TRIGGER_SCHEMA(triggers)
                    )
                except (vol.Invalid, HomeAssistantError) as err:
                    raise TimelineCompileError(f"Gate {gate['name']}: {err}") from err
            events.append(_Event(gate["at_ms"], _ORDER_GATE, "gate", {**gate, "triggers": triggers}))
        events.sort()
        self._clock_cues = [
            _ClockCue(cue, await self._async_script(cue.get("action"), cue["name"]))
            for cue in self.timeline.get("clock_cues", [])
            if cue["enabled"]
        ]
        self._reset_script = await self._async_script(
            self.timeline["settings"]["reset"]["actions"], "Reset"
        )
        self._events = events
        self._compiled_for = self.timeline

    # -------------------------------------------------------------- controls

    async def async_play(self) -> None:
        """Play from the start, or resume when paused. Ignored while playing."""
        if self.state == STATE_PLAYING:
            self._log("info", "Play ignored: already playing")
            self._notify()
            return
        if self.state == STATE_PAUSED:
            self._start_runner(self._paused_pos_ms)
            self._start_game_clock()
            self._log("info", "Resumed")
            self._notify()
            return
        try:
            await self.async_compile()
        except TimelineCompileError as err:
            self.last_error = str(err)
            self._log("error", f"Cannot play: {err}")
            self._notify()
            raise
        self.last_error = None
        self._context = Context()
        self._snapshot = [s for e in sorted(self._entities) if (s := self.hass.states.get(e))]
        self._index = 0
        self.iteration = 1
        self.current_cue = None
        self.waiting_gate = None
        self._clock_fired = set()
        game_ms = self.timeline["settings"]["game_clock_ms"]
        self._game_left_ms = game_ms
        self._start_runner(0)
        self._start_game_clock()
        self._log("info", "Play")
        self._notify()

    async def async_pause(self) -> None:
        """Freeze the playhead and the game clock."""
        if self.state != STATE_PLAYING:
            return
        self._paused_pos_ms = self.position_ms
        await self._cancel_runner()
        self._pause_game_clock()
        self.state = STATE_PAUSED
        self._log("info", "Paused")
        self._notify()

    async def async_stop(self, *, reason: str = "Stopped") -> None:
        """Stop. Devices stay as they are until a reset."""
        was_running = self.state != STATE_IDLE
        if was_running:
            self._room_pos_ms = self.position_ms  # devices stay as they are at this point
        await self._cancel_runner()
        self._pause_game_clock()
        self.state = STATE_IDLE
        self.waiting_gate = None
        self._gate_left_ms = None
        self._paused_pos_ms = 0
        self._index = 0
        if was_running:
            self._log("info", reason, at_ms=0)
            self._fire_event(EVENT_STOPPED)
        self._notify()

    async def async_reset(self) -> None:
        """Stop and make the room ready: run the Reset lane or restore the snapshot."""
        await self.async_stop()
        self._game_left_ms = None
        self.current_cue = None
        self._room_pos_ms = None  # the room is back to its starting state
        mode = self.timeline["settings"]["reset"]["mode"]
        context = Context()
        if mode == "restore":
            if self._snapshot:
                await async_reproduce_state(self.hass, self._snapshot, context=context)
                self._log("info", f"Reset: restored {len(self._snapshot)} entities", at_ms=0)
            else:
                self._log("info", "Reset: nothing to restore (not played yet)", at_ms=0)
        else:
            await self.async_compile()
            if self._reset_script is not None:
                try:
                    await self._reset_script.async_run({"timeline": self.timeline_id}, context)
                    self._log("info", "Reset actions ran", at_ms=0)
                except Exception as err:  # noqa: BLE001 - report, never crash the player
                    self._log("error", f"Reset actions failed: {err}", at_ms=0)
            else:
                self._log("info", "Reset: no reset actions set", at_ms=0)
        self._fire_event(EVENT_RESET, mode=mode)
        self._notify()

    @callback
    def async_release_gate(self, how: str = "released by hand") -> bool:
        """Let a waiting gate pass. Returns False when nothing is waiting."""
        if self.waiting_gate is None:
            return False
        self._release_how = how
        self._release.set()
        if self.state == STATE_PAUSED:
            # Released while paused: pass the gate now, continue on resume.
            self._pass_gate(self.waiting_gate, how)
        return True

    @callback
    def async_set_loop(self, enabled: bool, count: int | None = None) -> None:
        """Change looping until the timeline is next saved (runtime only)."""
        self.timeline["settings"]["loop"].update(enabled=enabled, count=count)
        self._notify()

    def marker_position(self, marker: str) -> int | None:
        """Position of a marker given by id or name."""
        for item in self.markers:
            if marker in (item["id"], item["name"]):
                return item["at_ms"]
        return None

    async def async_seek(self, position_ms: int, *, chase: bool | None = None) -> None:
        """Move the playhead. Chase: per lane, apply the cue that would be active there.

        Playing shows keep playing from the new position; a stopped show becomes
        paused there, so Play continues from that point. The game clock is not changed.
        """
        if chase is None:
            chase = self.timeline["settings"].get("seek_chase", True)
        # Where the room is now: the playhead, or where a stopped show left it.
        from_ms = self.position_ms if self.state != STATE_IDLE else self._room_pos_ms
        if self.state == STATE_IDLE:
            await self.async_compile()
            self.last_error = None
            self._context = Context()
            self._snapshot = [s for e in sorted(self._entities) if (s := self.hass.states.get(e))]
            self.iteration = 1
            self._clock_fired = set()
            self._game_left_ms = self.timeline["settings"]["game_clock_ms"]
            self.state = STATE_PAUSED
        was_playing = self.state == STATE_PLAYING
        if was_playing:
            await self._cancel_runner()
        position = int(min(max(position_ms, 0), self.duration_ms - 1))
        self.waiting_gate = None
        self._gate_left_ms = None
        self._release.clear()
        self._index = self._index_at(position)
        before = [e for e in self._events[: self._index] if e.kind == "cue_start"]
        self.current_cue = before[-1].item["name"] if before else None
        if chase:
            self._chase(from_ms, position)
        self._paused_pos_ms = position
        self._log("seek", f"Seek to {position / 1000:.1f} s" + (" (chase)" if chase else ""), at_ms=position)
        self._fire_event(EVENT_SEEK, position_ms=position, chase=chase)
        if was_playing:
            self._start_runner(position)
        self._notify()

    def _chase(self, from_ms: int | None, to_ms: int) -> None:
        """Bring each lane to the state it would have at to_ms, given it is at from_ms now.

        Only lanes with something to catch up run a cue:
        - forward: per lane, the last change in the skipped stretch (from_ms, to_ms);
        - back: per lane that changed in [to_ms, from_ms], the last change before to_ms.
        A change is a cue start with an action, or a cue end with an end action.
        from_ms None means nothing has been applied yet (fresh start or after a reset).
        """
        changes = [
            e for e in self._events if e.lane is not None and e.script is not None and e.kind != "gate"
        ]
        target: dict[str, _Event] = {}
        if from_ms is None or to_ms > from_ms:
            low = -1 if from_ms is None else from_ms
            for event in changes:
                if low < event.at_ms < to_ms:
                    target[event.lane] = event  # events are sorted: the last one wins
        elif to_ms < from_ms:
            changed = {e.lane for e in changes if to_ms <= e.at_ms <= from_ms}
            for event in changes:
                if event.lane in changed and event.at_ms < to_ms:
                    target[event.lane] = event
        for event in target.values():
            self.hass.async_create_background_task(
                self._async_run_script(event), f"timelines chase {event.item['id']}"
            )

    # ------------------------------------------------------- HA restarts

    def runtime_data(self) -> dict[str, Any] | None:
        """What a running show needs to continue after an HA restart."""
        if self.state == STATE_IDLE:
            return None
        return {
            "state": self.state,
            "position_ms": self.position_ms,
            "iteration": self.iteration,
            "waiting_gate": self.waiting_gate["id"] if self.waiting_gate else None,
            "game_left_ms": self.game_clock_ms,
            "current_cue": self.current_cue,
            "clock_fired": sorted(self._clock_fired),
            "gate_left_ms": self.gate_timeout_left_ms,
            "snapshot": [s.as_dict() for s in self._snapshot],
        }

    async def async_restore(self, data: dict[str, Any]) -> None:
        """Pick up a show that was running when HA stopped, per the timeline's setting."""
        mode = self.timeline["settings"]["on_restart"]
        self._snapshot = [s for d in data.get("snapshot", []) if (s := State.from_dict(d))]
        position = int(data.get("position_ms", 0))
        if mode == "stopped":
            self._log("info", "HA restarted: the show stays stopped", at_ms=position)
            self._notify()
            return
        try:
            await self.async_compile()
        except TimelineCompileError as err:
            self.last_error = str(err)
            self._log("error", f"HA restarted: cannot continue: {err}", at_ms=position)
            self._notify()
            return
        gate_id = data.get("waiting_gate")
        gate_index = next(
            (i for i, e in enumerate(self._events) if e.kind == "gate" and e.item["id"] == gate_id),
            None,
        )
        if gate_index is not None:
            self.waiting_gate = self._events[gate_index].item
            position = self.waiting_gate["at_ms"]
            self._index = gate_index + 1
        else:
            self._index = next(
                (i for i, e in enumerate(self._events) if e.at_ms > position), len(self._events)
            )
        self._context = Context()
        self.iteration = int(data.get("iteration", 1))
        self.current_cue = data.get("current_cue")
        self._game_left_ms = data.get("game_left_ms")
        self._clock_fired = set(data.get("clock_fired", []))
        self._gate_left_ms = data.get("gate_left_ms") if gate_index is not None else None
        self._paused_pos_ms = min(position, self.duration_ms)
        self.state = STATE_PAUSED
        self._log("info", f"HA restarted: paused at {position / 1000:.1f} s", at_ms=position)
        if mode == "resume" and data.get("state") == STATE_PLAYING:
            await self.async_play()  # resumes from the paused position
        else:
            self._notify()

    async def async_shutdown(self) -> None:
        """Stop everything (integration unload)."""
        await self._cancel_runner()
        self._pause_game_clock()
        await self._async_stop_scripts()
        self._listeners.clear()

    # ---------------------------------------------------------------- runner

    def _start_runner(self, position_ms: int) -> None:
        self._t0 = self.hass.loop.time() - position_ms / 1000
        self.state = STATE_PLAYING
        self._runner = self.hass.async_create_background_task(
            self._async_run(), f"timelines player {self.timeline_id}"
        )

    async def _cancel_runner(self) -> None:
        runner, self._runner = self._runner, None
        if runner is not None and not runner.done() and runner is not asyncio.current_task():
            runner.cancel()
            try:
                await runner
            except asyncio.CancelledError:
                pass

    async def _sleep_until(self, at_ms: int) -> float:
        """Sleep until the playhead reaches at_ms; return how late we woke (ms)."""
        target = self._t0 + at_ms / 1000
        delay = target - self.hass.loop.time()
        if delay > 0:
            await asyncio.sleep(delay)
        return max(0.0, (self.hass.loop.time() - target) * 1000)

    async def _async_run(self) -> None:
        while True:
            if self.waiting_gate is not None:
                if not await self._async_wait_gate(self.waiting_gate):
                    return
                continue
            event = self._events[self._index] if self._index < len(self._events) else None
            loop_end = self._loop_end()
            # Events before the loop end run first; a cue that ends exactly there ends too.
            if loop_end is not None and (
                event is None
                or event.at_ms > loop_end
                or (event.at_ms == loop_end and event.kind != "cue_end")
            ):
                await self._sleep_until(loop_end)
                self._loop_back()
                continue
            if event is None:
                await self._sleep_until(self.duration_ms)
                self._finish()
                return
            drift = await self._sleep_until(event.at_ms)
            self._index += 1
            if event.kind == "gate":
                self.waiting_gate = event.item
                self._release.clear()
                self._log("gate", f"Waiting at gate: {event.item['name']}", at_ms=event.at_ms)
                self._fire_event(EVENT_GATE_WAITING, gate_id=event.item["id"], gate_name=event.item["name"])
                self._notify()
                continue
            self._fire(event, drift)

    @callback
    def _fire(self, event: _Event, drift_ms: float) -> None:
        cue = event.item
        starting = event.kind == "cue_start"
        if starting:
            self.current_cue = cue["name"]
        drift = round(drift_ms, 1)
        self._log(
            "cue" if starting else "cue_end",
            f"{'Cue fired' if starting else 'Cue ended'}: {cue['name']}",
            at_ms=event.at_ms,
            drift_ms=drift,
        )
        self._fire_event(
            EVENT_CUE_FIRED if starting else EVENT_CUE_ENDED,
            cue_id=cue["id"],
            cue_name=cue["name"],
            scheduled_ms=event.at_ms,
            drift_ms=drift,
            loop_iteration=self.iteration,
        )
        if event.script is not None:
            self.hass.async_create_background_task(
                self._async_run_script(event), f"timelines cue {cue['id']}"
            )
        if starting:
            self._notify()

    async def _async_run_script(self, event: _Event) -> None:
        assert event.script is not None
        try:
            await event.script.async_run(
                {"timeline": self.timeline_id, "cue": event.item["id"], "loop_iteration": self.iteration},
                self._context,
            )
        except asyncio.CancelledError:
            raise
        except Exception as err:  # noqa: BLE001 - a failing cue must not stop the show
            self._log("error", f"Cue failed: {event.item['name']}: {err}", at_ms=event.at_ms)
            self._notify()

    async def _async_wait_gate(self, gate: dict[str, Any]) -> bool:
        """Hold until released. Returns False when the show stopped here."""

        @callback
        def triggered(run_variables: dict[str, Any], context: Context | None = None) -> None:
            if not self._release.is_set():
                self._release_how = "trigger"
                self._release.set()

        remove: CALLBACK_TYPE | None = None
        if gate["triggers"]:
            remove = await async_initialize_triggers(
                self.hass,
                gate["triggers"],
                triggered,
                DOMAIN,
                f"{self.timeline['name']} gate {gate['name']}",
                lambda level, msg, **kw: _LOGGER.log(level, "%s %s", msg, gate["name"], **kw),
            )
        try:
            timeout = gate.get("timeout_ms")
            if timeout:
                # Continue the countdown where a pause left it.
                left = self._gate_left_ms if self._gate_left_ms is not None else timeout
                self._gate_deadline = self.hass.loop.time() + left / 1000
                self._gate_left_ms = None
                self._notify()
            try:
                async with asyncio.timeout(left / 1000 if timeout else None):
                    await self._release.wait()
            except TimeoutError:
                if gate["on_timeout"] == "jump":
                    if remove is not None:
                        remove()
                        remove = None
                    self._jump_from_gate(gate)
                    return True
                if gate["on_timeout"] == "stop":
                    self._log("gate", f"Gate timed out, stopping: {gate['name']}")
                    self._runner = None
                    await self.async_stop(reason="Stopped: gate timed out")
                    return False
                self._release_how = "timeout"
        except asyncio.CancelledError:
            # Paused while waiting: keep the time left on the gate's timeout.
            if self._gate_deadline is not None:
                self._gate_left_ms = max(0, int((self._gate_deadline - self.hass.loop.time()) * 1000))
            raise
        finally:
            self._gate_deadline = None
            if remove is not None:
                remove()
        if self.waiting_gate is gate:  # not already passed while paused
            self._pass_gate(gate, self._release_how)
        return True

    @callback
    def _jump_from_gate(self, gate: dict[str, Any]) -> None:
        """A gate timed out with "jump": continue playing from its marker."""
        marker = next((m for m in self.markers if m["id"] == gate.get("timeout_marker")), None)
        if marker is None:  # marker removed since: behave like "continue"
            self._pass_gate(gate, "timeout")
            return
        position = min(marker["at_ms"], self.duration_ms - 1)
        self.waiting_gate = None
        self._gate_left_ms = None
        self._fire_event(EVENT_GATE_RELEASED, gate_id=gate["id"], gate_name=gate["name"], how="timeout_jump")
        self._log("gate", f"Gate timed out: {gate['name']}, jumping to {marker['name']}", at_ms=gate["at_ms"])
        # Gates and cues after the marker run again, as on a seek; chase follows the timeline setting.
        self._index = self._index_at(position)
        before = [e for e in self._events[: self._index] if e.kind == "cue_start"]
        self.current_cue = before[-1].item["name"] if before else None
        if self.timeline["settings"].get("seek_chase", True):
            self._chase(gate["at_ms"], position)
        self._paused_pos_ms = position
        self._t0 = self.hass.loop.time() - position / 1000
        self._fire_event(EVENT_SEEK, position_ms=position, marker=marker["name"], reason="gate_timeout")
        self._notify()

    @callback
    def _pass_gate(self, gate: dict[str, Any], how: str) -> None:
        self.waiting_gate = None
        self._gate_left_ms = None
        self._paused_pos_ms = gate["at_ms"]
        self._t0 = self.hass.loop.time() - gate["at_ms"] / 1000
        self._log("gate", f"Gate passed ({how}): {gate['name']}", at_ms=gate["at_ms"])
        self._fire_event(EVENT_GATE_RELEASED, gate_id=gate["id"], gate_name=gate["name"], how=how)
        self._notify()

    def _index_at(self, position_ms: int) -> int:
        """Index of the first event at or after position_ms."""
        return next((i for i, e in enumerate(self._events) if e.at_ms >= position_ms), len(self._events))

    @callback
    def _loop_back(self) -> None:
        start, end = self.loop_region
        self.iteration += 1
        self._index = self._index_at(start)
        self._t0 += (end - start) / 1000  # keep loops exactly back to back
        self._log("loop", f"Loop {self.iteration} started", at_ms=start)
        self._fire_event(EVENT_LOOP_COMPLETED, loop_iteration=self.iteration - 1)
        self._notify()

    @callback
    def _finish(self) -> None:
        self._runner = None
        self._pause_game_clock()
        self.state = STATE_IDLE
        self._room_pos_ms = self.duration_ms
        self._paused_pos_ms = 0
        self._index = 0
        self._log("info", "Show finished", at_ms=self.duration_ms)
        self._fire_event(EVENT_FINISHED, loop_iteration=self.iteration)
        self._notify()

    # ------------------------------------------------------------ game clock

    def _start_game_clock(self) -> None:
        left = self.game_clock_ms
        if left is None or left <= 0 or self._game_handle is not None:
            return
        self._game_started = self.hass.loop.time()
        self._game_handle = self.hass.loop.call_later(left / 1000, self._game_clock_expired)
        for clock_cue in self._clock_cues:
            remaining = clock_cue.item["remaining_ms"]
            if clock_cue.item["id"] in self._clock_fired or remaining > left:
                continue
            self._clock_handles.append(
                self.hass.loop.call_later((left - remaining) / 1000, self._fire_clock_cue, clock_cue)
            )

    def _pause_game_clock(self) -> None:
        for handle in self._clock_handles:
            handle.cancel()
        self._clock_handles = []
        if self._game_handle is None:
            return
        self._game_left_ms = self.game_clock_ms
        self._game_handle.cancel()
        self._game_handle = None

    @callback
    def _fire_clock_cue(self, clock_cue: _ClockCue) -> None:
        cue = clock_cue.item
        if cue["id"] in self._clock_fired:
            return
        self._clock_fired.add(cue["id"])
        left = cue["remaining_ms"]
        self._log("cue", f"Game clock cue ({left // 60000}:{left // 1000 % 60:02d} left): {cue['name']}")
        self._fire_event(EVENT_CUE_FIRED, cue_id=cue["id"], cue_name=cue["name"], game_clock_ms=left)
        if clock_cue.script is not None:
            self.hass.async_create_background_task(
                self._async_run_script(_Event(self.position_ms, _ORDER_CUE_START, "cue_start", cue, clock_cue.script)),
                f"timelines clock cue {cue['id']}",
            )
        self._notify()

    @callback
    def _game_clock_expired(self) -> None:
        self._game_handle = None
        self._game_left_ms = 0
        self._log("info", "Game clock ran out")
        self._fire_event(EVENT_GAME_CLOCK_EXPIRED)
        self._notify()

    async def _async_stop_scripts(self) -> None:
        for script in self._scripts:
            await script.async_stop()
