# Timelines for Home Assistant

Build small shows inside Home Assistant: place actions on a visual timeline, wait for triggers, loop, and watch the playhead move. Made first for escape rooms and game cues.

> **Status: early development (M5).** Build timelines visually, play them with gates, loops, reset and a game clock, and run the game from a dashboard card. A show that is running when Home Assistant restarts stays paused, resumes, or stops, as you choose per timeline. Still to come before v0.1: polish, docs and a beta.

## What's planned for v0.1

- A Timelines page in the sidebar with lanes, cues and gates you drag around (100 ms snap grid)
- Cues run any Home Assistant action; gates wait for any Home Assistant trigger
- Loop, reset (a Reset lane or restore the pre-show state) and an optional game clock
- Each timeline is a `media_player` entity you can play, pause and stop from automations and dashboards
- A dashboard card with progress, current cue, time left and a Go button

## Install (development)

1. Download `timelines.zip` from the latest [release](https://github.com/definexperience/ha-timelines/releases) and unzip it into `config/custom_components/timelines/` (so `manifest.json` ends up in that folder). Once the repository is public you can instead add it in HACS as a custom repository of type **Integration**.
2. Restart Home Assistant.
3. Go to **Settings → Devices & services → Add integration → Timelines**.
4. Open **Timelines** in the sidebar (admins only).

Requires Home Assistant 2026.2 or newer.

## Development

```bash
# Backend tests
python -m venv venv && ./venv/bin/pip install -r requirements_test.txt
# the frontend package matching the installed HA (see .github/workflows/ci.yml)
./venv/bin/pip install home-assistant-frontend==<version from HA's frontend manifest>
./venv/bin/pytest

# Frontend (Lit + TypeScript + Vite); builds into custom_components/timelines/frontend/
cd frontend && npm install && npm run build
```

The built panel is committed, so HACS users get it without a build step. CI checks that it is up to date.

### Layout

```text
custom_components/timelines/   the integration
  schema.py      timeline schema (positions on a 100 ms grid)
  store.py       storage in .storage/timelines
  engine.py      playback: cues, gates, loop, reset, game clock, run log
  manager.py     one player per timeline
  media_player.py  the timeline entities and the reset / release_gate / set_loop services
  websocket.py   timelines/list, get, create, save, delete, run_log
frontend/src/    the sidebar panel source
  timelines-panel.ts   list of timelines, routing, YAML editor
  timelines-card.ts    the dashboard card
  timeline-editor.ts   the visual editor (lanes, cues, gates, inspector)
  tl-config-editor.ts  HA's action/trigger editors with a YAML fallback
tests/           pytest-homeassistant-custom-component tests
```

## Dashboard card

Add the **Timeline** card from the card picker (it is loaded automatically), or in YAML:

```yaml
type: custom:timelines-card
entity: media_player.timeline_the_lab
show_game_clock: true   # optional
show_stop: true         # optional
show_reset: true        # optional
```

It shows the progress, the current cue, the gate it is waiting at with a big **Go** button, the game time left, and Play / Pause, Stop and Reset room.

## Using a timeline

Each timeline is `media_player.timeline_<id>`:

| What | How |
| --- | --- |
| Play / pause / stop | `media_player.media_play`, `media_pause`, `media_stop` (a second Play while playing is ignored) |
| Pass a gate by hand | `timelines.release_gate`, or Play while the timeline waits at a gate |
| Make the room ready | `timelines.reset` (runs the Reset lane, or restores the pre-show state) |
| Loop | `timelines.set_loop` or `media_player.repeat_set` |

While a gate waits, the entity shows **paused** so media cards stop their progress bar; `timeline_state` still says `playing`.

Attributes: `timeline_state` (playing / paused / idle), `waiting`, `waiting_for`, `current_cue`, `loop_iteration`, `game_clock_remaining`, `last_error`.
Events for automations: `timelines_cue_fired`, `timelines_cue_ended`, `timelines_gate_waiting`, `timelines_gate_released`, `timelines_loop_completed`, `timelines_finished`, `timelines_stopped`, `timelines_reset`, `timelines_game_clock_expired`.

## License

MIT
