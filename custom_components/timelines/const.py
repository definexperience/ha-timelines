"""Constants for the Timelines integration."""

from __future__ import annotations

DOMAIN = "timelines"
VERSION = "0.2.0-beta.3"  # keep in step with manifest.json

STORAGE_KEY = DOMAIN
STORAGE_VERSION = 1

# Finest position step on the timeline (the snap-grid limit), in milliseconds.
GRID_MS = 100
MAX_DURATION_MS = 24 * 60 * 60 * 1000
DEFAULT_DURATION_MS = 60_000

PANEL_URL_PATH = "timelines"
PANEL_COMPONENT = "timelines-panel"
PANEL_TITLE = "Timelines"
PANEL_ICON = "mdi:timeline-clock-outline"
STATIC_URL = "/timelines_static"
PANEL_FILE = "timelines-panel.js"
CARD_FILE = "timelines-card.js"

ON_TIMEOUT_OPTIONS = ("continue", "stop", "jump")
RESET_MODES = ("lane", "restore")
RESTART_MODES = ("stopped", "resume", "paused")
