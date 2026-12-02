"""WebSocket API and persistence tests (M1 'done when' check)."""

from __future__ import annotations

from homeassistant.core import HomeAssistant

from custom_components.timelines.const import DOMAIN, STORAGE_KEY


async def test_create_list_get_delete(hass: HomeAssistant, setup_integration, hass_ws_client) -> None:
    client = await hass_ws_client(hass)

    await client.send_json_auto_id({"type": "timelines/create", "name": "The Lab"})
    created = (await client.receive_json())["result"]
    assert created["id"] == "the_lab"
    assert created["lanes"][0]["name"] == "Lane 1"

    await client.send_json_auto_id({"type": "timelines/list"})
    listing = (await client.receive_json())["result"]
    assert [t["name"] for t in listing] == ["The Lab"]

    await client.send_json_auto_id({"type": "timelines/get", "timeline_id": "the_lab"})
    assert (await client.receive_json())["result"]["name"] == "The Lab"

    await client.send_json_auto_id({"type": "timelines/delete", "timeline_id": "the_lab"})
    assert (await client.receive_json())["success"]

    await client.send_json_auto_id({"type": "timelines/get", "timeline_id": "the_lab"})
    response = await client.receive_json()
    assert not response["success"]
    assert response["error"]["code"] == "not_found"


async def test_save_rejects_off_grid_time(hass: HomeAssistant, setup_integration, hass_ws_client) -> None:
    client = await hass_ws_client(hass)
    await client.send_json_auto_id(
        {
            "type": "timelines/save",
            "timeline": {
                "id": "bad",
                "name": "Bad",
                "gates": [{"id": "g1", "name": "Gate", "at_ms": 1_234}],
            },
        }
    )
    response = await client.receive_json()
    assert not response["success"]
    assert "multiple of 100" in response["error"]["message"]


async def test_saved_timeline_survives_restart(
    hass: HomeAssistant, setup_integration, hass_ws_client, hass_storage
) -> None:
    """M1 done-when: a timeline saved over the WebSocket API survives an HA restart."""
    client = await hass_ws_client(hass)
    timeline = {
        "id": "the_lab",
        "name": "The Lab",
        "duration_ms": 60_000,
        "lanes": [
            {
                "id": "lights",
                "name": "Lights",
                "cues": [{"id": "c1", "name": "Dim to blue", "start_ms": 0, "action": []}],
            }
        ],
        "gates": [{"id": "g1", "name": "Keypad solved", "at_ms": 20_000}],
    }
    await client.send_json_auto_id({"type": "timelines/save", "timeline": timeline})
    assert (await client.receive_json())["success"]

    # Written to .storage/timelines ...
    stored = hass_storage[STORAGE_KEY]["data"]["timelines"]
    assert stored[0]["name"] == "The Lab"

    # ... and read back after the integration starts again from storage.
    entry = setup_integration
    assert await hass.config_entries.async_unload(entry.entry_id)
    await hass.async_block_till_done()
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()

    store = hass.data[DOMAIN]["store"]
    reloaded = store.async_get("the_lab")
    assert reloaded["lanes"][0]["cues"][0]["name"] == "Dim to blue"
    assert reloaded["gates"][0]["at_ms"] == 20_000


async def test_panel_registered(hass: HomeAssistant, setup_integration) -> None:
    panels = hass.data["frontend_panels"]
    assert "timelines" in panels
    assert panels["timelines"].sidebar_title == "Timelines"


async def test_non_admin_cannot_save(
    hass: HomeAssistant, setup_integration, hass_ws_client, hass_read_only_access_token
) -> None:
    client = await hass_ws_client(hass, hass_read_only_access_token)
    await client.send_json_auto_id({"type": "timelines/create", "name": "Nope"})
    response = await client.receive_json()
    assert not response["success"]
    assert response["error"]["code"] == "unauthorized"


async def test_test_actions(hass: HomeAssistant, setup_integration, hass_ws_client) -> None:
    from pytest_homeassistant_custom_component.common import async_capture_events

    events = async_capture_events(hass, "tested")
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "timelines/test_actions", "actions": {"event": "tested"}})
    assert (await client.receive_json())["success"]
    await hass.async_block_till_done()
    assert len(events) == 1

    await client.send_json_auto_id({"type": "timelines/test_actions", "actions": {"nonsense": 1}})
    assert not (await client.receive_json())["success"]
