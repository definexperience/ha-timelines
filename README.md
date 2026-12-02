# Timelines for Home Assistant

Build small shows inside Home Assistant: place actions on a visual timeline, wait for triggers, loop, and watch the playhead move. Made first for escape rooms and game cues.

> **Status: early development (milestone M1).** The integration stores timelines and adds a Timelines page to the sidebar where you can create and delete them. The timeline editor and playback come in the next milestones.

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
  websocket.py   timelines/list, get, create, save, delete
frontend/src/    the sidebar panel source
tests/           pytest-homeassistant-custom-component tests
```

## License

MIT
