"""WebSocket API used by the Timelines panel."""

from __future__ import annotations

from typing import Any

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback

from .const import DOMAIN
from .store import TimelineNotFound, TimelineStore


def _store(hass: HomeAssistant) -> TimelineStore:
    return hass.data[DOMAIN]["store"]


@callback
def async_register(hass: HomeAssistant) -> None:
    """Register the WebSocket commands (safe to call more than once)."""
    for handler in (ws_list, ws_get, ws_create, ws_save, ws_delete):
        websocket_api.async_register_command(hass, handler)


@websocket_api.websocket_command({vol.Required("type"): "timelines/list"})
@callback
def ws_list(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """List all timelines (summaries)."""
    connection.send_result(msg["id"], _store(hass).async_list())


@websocket_api.websocket_command(
    {vol.Required("type"): "timelines/get", vol.Required("timeline_id"): str}
)
@callback
def ws_get(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Return one full timeline."""
    try:
        connection.send_result(msg["id"], _store(hass).async_get(msg["timeline_id"]))
    except TimelineNotFound:
        connection.send_error(msg["id"], websocket_api.ERR_NOT_FOUND, "Timeline not found")


@websocket_api.require_admin
@websocket_api.websocket_command(
    {
        vol.Required("type"): "timelines/create",
        vol.Required("name"): vol.All(str, vol.Length(min=1, max=100)),
    }
)
@websocket_api.async_response
async def ws_create(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Create an empty timeline."""
    connection.send_result(msg["id"], await _store(hass).async_create(msg["name"]))


@websocket_api.require_admin
@websocket_api.websocket_command(
    {vol.Required("type"): "timelines/save", vol.Required("timeline"): dict}
)
@websocket_api.async_response
async def ws_save(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Validate and save a whole timeline."""
    try:
        saved = await _store(hass).async_save(msg["timeline"])
    except vol.Invalid as err:
        connection.send_error(msg["id"], websocket_api.ERR_INVALID_FORMAT, str(err))
        return
    connection.send_result(msg["id"], saved)


@websocket_api.require_admin
@websocket_api.websocket_command(
    {vol.Required("type"): "timelines/delete", vol.Required("timeline_id"): str}
)
@websocket_api.async_response
async def ws_delete(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Delete a timeline."""
    try:
        await _store(hass).async_delete(msg["timeline_id"])
    except TimelineNotFound:
        connection.send_error(msg["id"], websocket_api.ERR_NOT_FOUND, "Timeline not found")
        return
    connection.send_result(msg["id"])
