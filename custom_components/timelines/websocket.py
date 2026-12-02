"""WebSocket API used by the Timelines panel."""

from __future__ import annotations

from typing import Any

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.script import Script, async_validate_actions_config

from .const import DOMAIN
from .manager import TimelineManager
from .store import TimelineNotFound, TimelineStore


def _store(hass: HomeAssistant) -> TimelineStore:
    return hass.data[DOMAIN]["store"]


def _manager(hass: HomeAssistant) -> TimelineManager:
    return hass.data[DOMAIN]["manager"]


@callback
def async_register(hass: HomeAssistant) -> None:
    """Register the WebSocket commands (safe to call more than once)."""
    for handler in (ws_list, ws_get, ws_create, ws_save, ws_delete, ws_run_log, ws_test_actions):
        websocket_api.async_register_command(hass, handler)


@websocket_api.websocket_command({vol.Required("type"): "timelines/list"})
@callback
def ws_list(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """List all timelines (summaries) with their entity id."""
    registry = er.async_get(hass)
    result = []
    for summary in _store(hass).async_list():
        entity_id = registry.async_get_entity_id("media_player", DOMAIN, summary["id"])
        result.append({**summary, "entity_id": entity_id})
    connection.send_result(msg["id"], result)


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
    connection.send_result(msg["id"], await _manager(hass).async_create(msg["name"]))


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
        saved = await _manager(hass).async_save(msg["timeline"])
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
        await _manager(hass).async_delete(msg["timeline_id"])
    except TimelineNotFound:
        connection.send_error(msg["id"], websocket_api.ERR_NOT_FOUND, "Timeline not found")
        return
    connection.send_result(msg["id"])


@websocket_api.websocket_command(
    {
        vol.Required("type"): "timelines/run_log",
        vol.Required("timeline_id"): str,
        vol.Optional("limit", default=50): vol.All(int, vol.Range(min=1, max=200)),
    }
)
@callback
def ws_run_log(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Return the newest run-log entries of a timeline (newest first)."""
    player = _manager(hass).players.get(msg["timeline_id"])
    if player is None:
        connection.send_error(msg["id"], websocket_api.ERR_NOT_FOUND, "Timeline not found")
        return
    connection.send_result(msg["id"], list(player.run_log)[: msg["limit"]])


@websocket_api.require_admin
@websocket_api.websocket_command(
    {vol.Required("type"): "timelines/test_actions", vol.Required("actions"): vol.Any(dict, list)}
)
@websocket_api.async_response
async def ws_test_actions(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Run a cue's actions once, right now (the editor's Test button)."""
    try:
        sequence = await async_validate_actions_config(hass, cv.SCRIPT_SCHEMA(msg["actions"]))
    except (vol.Invalid, HomeAssistantError) as err:
        connection.send_error(msg["id"], websocket_api.ERR_INVALID_FORMAT, str(err))
        return
    script = Script(hass, sequence, "Timelines test", DOMAIN, script_mode="parallel")
    try:
        await script.async_run(context=connection.context(msg))
    except Exception as err:  # noqa: BLE001 - report to the editor
        connection.send_error(msg["id"], websocket_api.ERR_UNKNOWN_ERROR, str(err))
        return
    connection.send_result(msg["id"])
