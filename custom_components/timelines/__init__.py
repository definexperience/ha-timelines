"""Timelines: build and play small shows on a visual timeline."""

from __future__ import annotations

from pathlib import Path

from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import Platform
from homeassistant.core import HomeAssistant

from . import websocket
from .const import (
    CARD_FILE,
    DOMAIN,
    PANEL_COMPONENT,
    PANEL_FILE,
    PANEL_ICON,
    PANEL_TITLE,
    PANEL_URL_PATH,
    STATIC_URL,
    VERSION,
)
from .manager import TimelineManager
from .store import TimelineStore

FRONTEND_DIR = Path(__file__).parent / "frontend"
PLATFORMS = [Platform.MEDIA_PLAYER]


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Set up Timelines from its config entry."""
    store = TimelineStore(hass)
    await store.async_load()
    domain_data = hass.data.setdefault(DOMAIN, {})
    manager = TimelineManager(hass, store)
    await manager.async_setup()
    domain_data["store"] = store
    domain_data["manager"] = manager

    if not domain_data.get("ws_registered"):
        websocket.async_register(hass)
        domain_data["ws_registered"] = True

    if not domain_data.get("static_registered"):
        await hass.http.async_register_static_paths(
            [StaticPathConfig(STATIC_URL, str(FRONTEND_DIR), cache_headers=False)]
        )
        domain_data["static_registered"] = True
        # The dashboard card loads on every page, so it is available in all dashboards.
        frontend.add_extra_js_url(hass, f"{STATIC_URL}/{CARD_FILE}?v={VERSION}")

    await panel_custom.async_register_panel(
        hass,
        webcomponent_name=PANEL_COMPONENT,
        frontend_url_path=PANEL_URL_PATH,
        module_url=f"{STATIC_URL}/{PANEL_FILE}?v={VERSION}",
        sidebar_title=PANEL_TITLE,
        sidebar_icon=PANEL_ICON,
        require_admin=True,
        config={},
    )
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Unload Timelines: stop every show, remove the panel, keep the stored timelines."""
    if not await hass.config_entries.async_unload_platforms(entry, PLATFORMS):
        return False
    manager: TimelineManager = hass.data[DOMAIN].pop("manager")
    await manager.async_shutdown()
    frontend.async_remove_panel(hass, PANEL_URL_PATH)
    hass.data[DOMAIN].pop("store", None)
    return True
