# Timelines for Home Assistant

Build small shows inside Home Assistant. Place actions on a visual timeline, let the show wait for a trigger, loop it, and run it from a dashboard. Made first for escape rooms and game cues, and just as useful for light shows, haunted porches and party scenes.

![The Timelines editor](docs/images/editor.png)

## Features

- **Visual editor** in the sidebar: lanes, cues, gates and markers on a time ruler. Drag to move (also to another lane), drag an edge to change a cue's length, mute a lane with one click, double-click to add cues and markers, select several cues and copy/paste them, snap to 0.1, 0.5 or 1 s, zoom, undo and redo.
- **Cues run any Home Assistant action**, edited with Home Assistant's own action editor (or YAML). A cue can have a length with an end action, for example "red alarm for 6 seconds, then back to blue".
- **Gates** hold the show until any Home Assistant trigger fires, someone presses **Go**, or an optional timeout runs out; then the show continues, stops, or jumps to a marker (for example back to a hint).
- **Loop** the whole timeline or just a region, a number of times or forever.
- **Seek and markers**: click the ruler or jump to a named marker; skipped cues either *chase* (each lane gets the state it would have there) or don't run.
- **Game clock**: a countdown that keeps running while gates wait, with its own cues ("10 minutes left").
- **Delay offset per lane**, to line up slow devices (Zigbee) with fast ones.
- **Timelines can play other timelines**; a timeline can never end up playing itself.
- **Reset**: run a list of reset actions, or put everything back the way it was before the show.
- **Each timeline is a `media_player` entity**, so automations, scripts, voice and media cards can play, pause and stop it.
- **Dashboard card** for the game master: progress, current cue, the gate it is waiting at with a big Go button, and the game time left.
- **Survives restarts**: a show running when Home Assistant restarts stays paused, resumes, or stops, as you choose per timeline.
- **Run log** with how late each cue fired (usually a few milliseconds).

| Timelines page | Dashboard card |
| --- | --- |
| ![Timelines page](docs/images/list.png) | ![Dashboard card](docs/images/card.png) |

## Install

Requires Home Assistant 2026.2 or newer.

### HACS (recommended)

1. In HACS, open the ⋮ menu → **Custom repositories**.
2. Add `https://github.com/definexperience/ha-timelines` with type **Integration**.
3. Find **Timelines** in HACS and download it. For a beta release, first turn on **Show beta versions** for Timelines.
4. Restart Home Assistant.
5. Go to **Settings → Devices & services → Add integration → Timelines**.

### Manually

Download `timelines.zip` from the latest [release](https://github.com/definexperience/ha-timelines/releases), unzip it into `config/custom_components/timelines/` (so `manifest.json` is directly in that folder), restart Home Assistant and add the integration as above.

## Getting started

Open **Timelines** in the sidebar (admins only), create a timeline and you land in the editor. The [getting-started guide](docs/getting-started.md) walks through a first escape-room scene step by step.

## Dashboard card

Add the **Timeline** card from the card picker (it loads automatically), or in YAML:

```yaml
type: custom:timelines-card
entity: media_player.timeline_the_lab
show_game_clock: true   # optional
show_stop: true         # optional
show_reset: true        # optional
```

When the gate the show waits at has a timeout, the card shows a countdown and what happens then, for example *0:44 then jumps to Hint 1*.

## Using a timeline in automations

Each timeline is `media_player.timeline_<id>`.

| What | How |
| --- | --- |
| Play / pause / stop | `media_player.media_play`, `media_pause`, `media_stop`. A second Play while playing is ignored. |
| Pass a gate by hand | `timelines.release_gate`, or Play while the timeline waits at a gate |
| Reset | `timelines.reset` (runs the reset actions, or restores the pre-show state) |
| Loop | `timelines.set_loop` or `media_player.repeat_set` |
| Jump | `timelines.seek` with `position` (seconds) or `marker` (name), and `chase: true/false`; or `media_player.media_seek` |

While a gate waits, the entity shows **paused** so media cards stop their progress bar; the `timeline_state` attribute still says `playing`.

**Attributes:** `timeline_state` (playing / paused / idle), `waiting`, `waiting_for`, `current_cue`, `loop_iteration`, `game_clock_remaining` (seconds), `markers`, `last_error`, and while a gate with a timeout waits: `gate_timeout` and `gate_timeout_remaining` (seconds), `gate_on_timeout` (continue / stop / jump) and `gate_timeout_marker`.

**Seek on a stopped timeline** makes it paused at that point, so Play continues from there. **Chase** brings each lane to the state it would have at the new position, looking at where the playhead came from: jumping forward, a lane runs only the last cue (or end action) in the stretch it skipped; jumping back, only lanes that changed in between go back to the cue that was active at the new position. Lanes with nothing to catch up do nothing. With chase off, skipped cues don't run.

**Playing another timeline:** a cue can call `media_player.media_play` (or any Timelines service) on another timeline's entity. Saving is refused when that would make a timeline play itself, directly or through others.

**Events:** `timelines_seek`, `timelines_cue_fired` (game-clock cues carry `game_clock_ms`), `timelines_cue_ended`, `timelines_gate_waiting`, `timelines_gate_released`, `timelines_loop_completed`, `timelines_finished`, `timelines_stopped`, `timelines_reset`, `timelines_game_clock_expired`. Each carries `timeline_id`; cue and gate events also carry their name.

Example: flash a hint light when a game runs out of time.

```yaml
triggers:
  - trigger: event
    event_type: timelines_game_clock_expired
    event_data:
      timeline_id: the_lab
actions:
  - action: light.turn_on
    target:
      entity_id: light.hint
    data:
      flash: long
```

## Timing

Cues are scheduled on Home Assistant's own clock and their actions run in the background, so a slow device never holds up the show. On the Home Assistant side cues usually fire within a few milliseconds; the run log shows the real numbers on your hardware. Devices add their own delay on top (Zigbee lights often 50–100 ms, cloud devices much more).

## Limits in this version

- Positions snap to 100 ms at the finest.
- Jump items placed on the timeline itself are planned for v0.3.
- The editor uses Home Assistant's own action and trigger editors. They are not an official API for custom integrations; if a Home Assistant update breaks them, the editor falls back to YAML until Timelines is updated.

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

The built frontend is committed, so HACS users need no build step; CI checks it is up to date. CI also runs the tests against the oldest supported and the newest Home Assistant, plus hassfest and the HACS check. Releases: run **Actions → Release → Run workflow**; it tags `v<manifest version>` and attaches `timelines.zip`.

```text
custom_components/timelines/
  schema.py        timeline schema (positions on a 100 ms grid)
  store.py         storage in .storage/timelines
  engine.py        playback: cues, gates, loop, reset, game clock, run log, restarts
  manager.py       one player per timeline
  media_player.py  the timeline entities and the reset / release_gate / set_loop services
  websocket.py     API for the panel
frontend/src/
  timelines-panel.ts   list of timelines, routing, YAML editor
  timeline-editor.ts   the visual editor
  tl-config-editor.ts  HA's action/trigger editors with a YAML fallback
  timelines-card.ts    the dashboard card
tests/             pytest-homeassistant-custom-component tests
```

## License

MIT
