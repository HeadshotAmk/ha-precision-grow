"""Runtime tests of the Precision Grow integration inside a real Home Assistant."""
from __future__ import annotations

from datetime import datetime, timedelta
from pathlib import Path
from unittest.mock import patch

import pytest
from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import entity_registry as er
from homeassistant.setup import async_setup_component
from homeassistant.util import dt as dt_util
from pytest_homeassistant_custom_component.common import (
    MockConfigEntry,
    async_fire_time_changed,
)

from custom_components.precision_grow.const import DOMAIN

WEIGHT = "sensor.pot_weight"
WEIGHT2 = "sensor.pot2_weight"
PUMP = "input_boolean.pump"
TANK = "binary_sensor.tank_empty"


def _base_data(**extra):
    data = {
        "grow_name": "Test Grow",
        "propagation": "seed",
        "plant_age_days": 30,
        "plant_count": 1,
        "substrate": "coco",
        "container_type": "3L_pot",
        "container_size_ml": 3000,
        "lights_on": "06:00:00",
        "power_price": 0.3,
        "strain": "",
        "strain_type": "hybrid",
        "plant_type": "regular",
        "veg_days": 28,
        "flower_days": 63,
        "nutrient_preset": "lucas_coco",
        "sensor_weight": WEIGHT,
        "tank_volume_l": 20,
        "start_date": (dt_util.now().date() - timedelta(days=30)).isoformat(),
        "photo_target": "ha_media",
        "media_path": "/tmp/pg_test_media",
        "diary_enabled": False,
    }
    data.update(extra)
    return data


def _states(hass, weight=1500.0, weight2=None):
    hass.states.async_set(WEIGHT, str(weight))
    if weight2 is not None:
        hass.states.async_set(WEIGHT2, str(weight2))
    hass.states.async_set("sensor.temp", "24")
    hass.states.async_set("sensor.rh", "60")


async def _setup(hass, entry):
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()


async def test_v1_entry_migrates_and_sets_up(hass: HomeAssistant, tmp_path):
    _states(hass)
    data = _base_data(media_path=str(tmp_path), sensor_temp="sensor.temp", sensor_humidity="sensor.rh")
    entry = MockConfigEntry(domain=DOMAIN, version=1, title="Test Grow", data=data)
    await _setup(hass, entry)
    assert entry.version == 2
    assert entry.data["pots"] == [{"name": "Pot 1", "weight": WEIGHT}]
    assert entry.state is ConfigEntryState.LOADED
    reg = er.async_get(hass)
    uids = {e.unique_id for e in er.async_entries_for_config_entry(reg, entry.entry_id)}
    for key in ("dryback_pct", "phase", "weight", "p_phase", "reservoir_pct"):
        assert f"{entry.entry_id}_{key}" in uids, key
    # per-pot sensors exist only with more than one pot
    assert not any("_pot1_" in u for u in uids)
    assert hass.services.has_service(DOMAIN, "log_runoff")
    # entity without coordinator error
    assert entry.runtime_data.last_update_success


async def test_future_version_entry_not_migrated(hass: HomeAssistant, tmp_path):
    entry = MockConfigEntry(domain=DOMAIN, version=3, data=_base_data(media_path=str(tmp_path)))
    entry.add_to_hass(hass)
    assert not await hass.config_entries.async_setup(entry.entry_id)
    assert entry.state is ConfigEntryState.MIGRATION_ERROR


async def test_new_grow_config_flow(hass: HomeAssistant, tmp_path):
    _states(hass)
    hass.states.async_set("sensor.ec", "1.8")
    r = await hass.config_entries.flow.async_init(DOMAIN, context={"source": "user"})
    assert r["type"] == "menu"
    r = await hass.config_entries.flow.async_configure(r["flow_id"], {"next_step_id": "new"})
    assert r["step_id"] == "new"
    r = await hass.config_entries.flow.async_configure(
        r["flow_id"],
        {
            "grow_name": "Flow Grow", "propagation": "seed", "plant_age_days": 14,
            "plant_count": 2, "substrate": "coco", "container_type": "3L_pot",
            "container_size_ml": 3000, "lights_on": "06:00:00", "power_price": 0.3,
        },
    )
    assert r["step_id"] == "strain"
    r = await hass.config_entries.flow.async_configure(
        r["flow_id"], {"strain": "", "strain_custom": True}
    )
    assert r["step_id"] == "strain_confirm"
    r = await hass.config_entries.flow.async_configure(
        r["flow_id"],
        {"strain_type": "hybrid", "plant_type": "regular", "veg_days": 28, "flower_days": 63},
    )
    assert r["step_id"] == "nutrients"
    r = await hass.config_entries.flow.async_configure(r["flow_id"], {"nutrient_preset": "lucas_coco"})
    assert r["step_id"] == "sensors"
    r = await hass.config_entries.flow.async_configure(
        r["flow_id"], {"sensor_weight": WEIGHT, "sensor_ec": "sensor.ec", "tank_volume_l": 20}
    )
    assert r["step_id"] == "devices"
    r = await hass.config_entries.flow.async_configure(r["flow_id"], {})
    assert r["step_id"] == "power"
    r = await hass.config_entries.flow.async_configure(r["flow_id"], {})
    assert r["step_id"] == "storage"
    r = await hass.config_entries.flow.async_configure(
        r["flow_id"],
        {"photo_target": "ha_media", "media_path": str(tmp_path), "diary_enabled": False},
    )
    assert r["type"] == "create_entry", r
    await hass.async_block_till_done()
    entry = r["result"]
    assert entry.version == 2
    assert entry.data["pots"] == [{"name": "Pot 1", "weight": WEIGHT}]
    assert entry.state is ConfigEntryState.LOADED
    # duplicate name is rejected
    r = await hass.config_entries.flow.async_init(DOMAIN, context={"source": "user"})
    r = await hass.config_entries.flow.async_configure(r["flow_id"], {"next_step_id": "new"})
    r = await hass.config_entries.flow.async_configure(
        r["flow_id"],
        {
            "grow_name": "Flow Grow", "propagation": "seed", "plant_age_days": 1,
            "plant_count": 1, "substrate": "coco", "container_type": "3L_pot",
            "container_size_ml": 3000, "lights_on": "06:00:00", "power_price": 0.3,
        },
    )
    assert r["errors"] == {"grow_name": "name_exists"}


async def test_options_flow_pots_and_reload(hass: HomeAssistant, tmp_path):
    _states(hass, weight2=1400)
    entry = MockConfigEntry(domain=DOMAIN, version=2, title="Test Grow",
                            data=_base_data(media_path=str(tmp_path)))
    await _setup(hass, entry)
    r = await hass.config_entries.options.async_init(entry.entry_id)
    assert r["type"] == "menu"
    r = await hass.config_entries.options.async_configure(r["flow_id"], {"next_step_id": "pots"})
    assert r["step_id"] == "pots"
    # duplicate sensors rejected
    r2 = await hass.config_entries.options.async_configure(
        r["flow_id"],
        {"pot1_name": "A", "pot1_weight": WEIGHT, "pot2_name": "B", "pot2_weight": WEIGHT},
    )
    assert r2["errors"] == {"base": "duplicate_pot_sensor"}
    r = await hass.config_entries.options.async_configure(
        r2["flow_id"],
        {"pot1_name": "Left", "pot1_weight": WEIGHT, "pot2_name": "Right", "pot2_weight": WEIGHT2},
    )
    assert r["type"] == "create_entry", r
    await hass.async_block_till_done()
    assert entry.state is ConfigEntryState.LOADED  # reloaded by the update listener
    assert [p["name"] for p in entry.data["pots"]] == ["Left", "Right"]
    reg = er.async_get(hass)
    uids = {e.unique_id for e in er.async_entries_for_config_entry(reg, entry.entry_id)}
    assert any(u.startswith(f"{entry.entry_id}_pot2_") for u in uids)
    # general + explicit reload
    r = await hass.config_entries.options.async_init(entry.entry_id)
    r = await hass.config_entries.options.async_configure(r["flow_id"], {"next_step_id": "general"})
    r = await hass.config_entries.options.async_configure(
        r["flow_id"],
        {"photoperiod_hours": 18, "leaf_offset": 2, "power_price": 0.3, "notify_target": ""},
    )
    assert r["type"] == "create_entry"
    await hass.async_block_till_done()
    assert await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done()
    assert entry.state is ConfigEntryState.LOADED


async def test_log_services_update_rootzone(hass: HomeAssistant, tmp_path):
    _states(hass, weight2=1400)
    data = _base_data(media_path=str(tmp_path))
    data["pots"] = [{"name": "Left", "weight": WEIGHT}, {"name": "Right", "weight": WEIGHT2}]
    entry = MockConfigEntry(domain=DOMAIN, version=2, title="Test Grow", data=data)
    await _setup(hass, entry)
    c = entry.runtime_data
    await hass.services.async_call(
        DOMAIN, "log_tank_fill",
        {"volume_l": 20, "ec": 1.9, "ph": 5.9, "micro_ml": 40, "note": "fill"}, blocking=True,
    )
    assert c.state["tank_log"][-1]["ec"] == 1.9
    await hass.services.async_call(
        DOMAIN, "log_runoff", {"pot": 2, "ec": 2.6, "ph": 6.4, "volume_ml": 200}, blocking=True
    )
    await hass.services.async_call(
        DOMAIN, "log_runoff", {"pot": "left", "runoff_ec": 2.2, "runoff_ph": 6.0, "fresh": True},
        blocking=True,
    )
    await hass.async_block_till_done()
    log = c.state["runoff_log"]
    assert [e["pot"] for e in log] == [2, 1]
    assert log[0]["pot_name"] == "Right" and log[0]["feed_source"] == "tank_log"
    from homeassistant.exceptions import ServiceValidationError
    with pytest.raises(ServiceValidationError):
        await hass.services.async_call(
            DOMAIN, "log_runoff", {"pot": "nope", "ec": 2.0, "ph": 6.0}, blocking=True
        )
    # root-zone sensors present and not in an error state after the logs
    assert c.last_update_success
    reg = er.async_get(hass)
    rz = [e for e in er.async_entries_for_config_entry(reg, entry.entry_id)
          if "rootzone" in e.unique_id or "runoff" in e.unique_id or "feed" in e.unique_id]
    assert rz, "no root zone / runoff entities registered"
    for e in rz:
        st = hass.states.get(e.entity_id)
        assert st is not None, e.entity_id
    assert any(hass.states.get(e.entity_id).state not in ("unknown", "unavailable") for e in rz)


# ---------------------------------------------------------------- irrigation #

async def _irrigation_entry(hass, tmp_path, with_tank=False, pump_on=False):
    await hass.config.async_set_time_zone("Europe/Berlin")
    # the plain harness does not load homeassistant.turn_on/off (real HA always has it)
    assert await async_setup_component(hass, "homeassistant", {})
    assert await async_setup_component(hass, "input_boolean", {"input_boolean": {"pump": None}})
    if pump_on:
        await hass.services.async_call("input_boolean", "turn_on", {"entity_id": PUMP}, blocking=True)
    _states(hass, weight=2150.0)
    extra = {"device_pump": PUMP}
    if with_tank:
        extra["sensor_tank_empty"] = TANK
        hass.states.async_set(TANK, "off")
    entry = MockConfigEntry(domain=DOMAIN, version=2, title="Irr Grow",
                            data=_base_data(media_path=str(tmp_path), **extra))
    entry.add_to_hass(hass)
    return entry


async def _start(hass, entry):
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    c = entry.runtime_data
    # calibration: dry 1000 g, field capacity 2000 g, wet pot 3 L
    c.state["dry_weight"] = 1000.0
    c.state["field_capacity"] = 2000.0
    c.state["irrigation_enabled"] = True
    return c


async def _tick(hass, freezer, seconds):
    freezer.tick(timedelta(seconds=seconds))
    async_fire_time_changed(hass)
    await hass.async_block_till_done()


async def test_auto_irrigation_p1_shot_and_watchdog(hass, freezer, tmp_path):
    freezer.move_to(datetime(2026, 12, 8, 4, 50, tzinfo=dt_util.UTC))  # 05:50 Berlin
    entry = await _irrigation_entry(hass, tmp_path, with_tank=True)
    c = await _start(hass, entry)
    # via the real switch entity ("Automatic irrigation")
    await hass.services.async_call(
        "switch", "turn_on", {"entity_id": _entity(hass, entry, "auto_irrigation")}, blocking=True
    )
    assert c.state["auto_irrigation"] is True
    # dried-back pot: well below field capacity
    hass.states.async_set(WEIGHT, "1500")
    # lights on 06:00 Berlin = 05:00 UTC; run until 07:10 Berlin, in 30 s steps
    started_at = None
    for _ in range(0, 140 * 2):
        await _tick(hass, freezer, 30)
        st = hass.states.get(PUMP)
        if st.state == "on":
            started_at = dt_util.utcnow()
            on_since = st.last_changed
            break
    assert started_at is not None, (c.data.get("steering_status"), c.data.get("steering_reason"), c.data.get("p_phase"))
    shot = c._auto_shot
    assert shot is not None and shot["seconds"] <= c.max_shot_seconds() - 2
    # pump turns off after the planned seconds, before the watchdog
    on_for = 0
    while hass.states.get(PUMP).state == "on" and on_for < c.max_shot_seconds() + 30:
        await _tick(hass, freezer, 1)
        on_for += 1
    assert hass.states.get(PUMP).state == "off"
    # measured from the state change, not from the polling tick
    off_after = (hass.states.get(PUMP).last_changed - on_since).total_seconds()
    # Harness note: the frozen clock reads ~2 s later when the off timer is armed
    # (after the blocking turn_on call), so allow a small positive offset.
    assert shot["seconds"] - 1.5 <= off_after <= shot["seconds"] + 3.5, (off_after, shot)
    assert on_for <= c.max_shot_seconds()
    assert c.state["irrigation_forced_off"] == 0
    assert c.state["irrigation_shots"] == 1


async def test_tank_empty_blocks_auto_shot(hass, freezer, tmp_path):
    freezer.move_to(datetime(2026, 12, 8, 4, 50, tzinfo=dt_util.UTC))
    entry = await _irrigation_entry(hass, tmp_path, with_tank=True)
    c = await _start(hass, entry)
    await c.async_set_auto_irrigation(True)
    hass.states.async_set(WEIGHT, "1500")
    hass.states.async_set(TANK, "on")
    for _ in range(140 * 2):
        await _tick(hass, freezer, 30)
        assert hass.states.get(PUMP).state == "off"
    assert "reservoir_empty" in c.data["irrigation_lock_reasons"]
    assert c.data["irrigation_locked"]


async def test_max_shot_watchdog_forces_pump_off(hass, freezer, tmp_path):
    freezer.move_to(datetime(2026, 12, 8, 12, 0, tzinfo=dt_util.UTC))
    entry = await _irrigation_entry(hass, tmp_path)
    c = await _start(hass, entry)
    max_s = c.max_shot_seconds()
    await hass.services.async_call("input_boolean", "turn_on", {"entity_id": PUMP}, blocking=True)
    await hass.async_block_till_done()
    assert c._pump_watchdog_cancel is not None
    await _tick(hass, freezer, max_s + 1)
    assert hass.states.get(PUMP).state == "off"
    assert c.state["irrigation_forced_off"] == 1


async def test_pump_already_on_at_setup_is_switched_off(hass, freezer, tmp_path):
    freezer.move_to(datetime(2026, 12, 8, 12, 0, tzinfo=dt_util.UTC))
    entry = await _irrigation_entry(hass, tmp_path, pump_on=True)
    assert hass.states.get(PUMP).state == "on"
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    c = entry.runtime_data
    assert c._guard_ready
    assert hass.states.get(PUMP).state == "off"  # at once, not after the max shot duration
    assert c._pump_watchdog_cancel is None and c.state["irrigation_forced_off"] == 0
    # the next start is a normal one
    await _tick(hass, freezer, 30)
    await hass.services.async_call("input_boolean", "turn_on", {"entity_id": PUMP}, blocking=True)
    await hass.async_block_till_done()
    assert hass.states.get(PUMP).state == "on"
    assert await hass.config_entries.async_unload(entry.entry_id)
    await hass.async_block_till_done()


def _entity(hass, entry, key):
    reg = er.async_get(hass)
    return reg.async_get_entity_id("switch", DOMAIN, f"{entry.entry_id}_{key}")


# ---------------------------------------------------------- nutrients/flush #

def _uid_entity(hass, entry, platform, key):
    reg = er.async_get(hass)
    return reg.async_get_entity_id(platform, DOMAIN, f"{entry.entry_id}_{key}")


async def test_nutrient_entities_and_calculate_mix(hass: HomeAssistant, tmp_path):
    _states(hass)
    entry = MockConfigEntry(domain=DOMAIN, version=2, title="Mix Grow",
                            data=_base_data(media_path=str(tmp_path),
                                            nutrient_preset="ironhead_gh_coco"))
    await _setup(hass, entry)
    c = entry.runtime_data
    for platform, key in (
        ("sensor", "mix_micro_ml"), ("sensor", "mix_bloom_ml"), ("sensor", "mix_calmag_ml"),
        ("sensor", "mix_expected_ec"), ("sensor", "mix_target_ec"), ("sensor", "nutrient_stage"),
        ("sensor", "ec_per_ml_learned"), ("sensor", "flush_status"),
        ("binary_sensor", "flush_recommended"),
        ("number", "tap_water_ec"), ("number", "tap_hardness_dh"),
        ("number", "final_flush_days"), ("number", "flush_volume_ml"),
        ("button", "start_flush"), ("button", "confirm_flush"), ("button", "stop_flush"),
    ):
        eid = _uid_entity(hass, entry, platform, key)
        assert eid is not None, key
        assert hass.states.get(eid) is not None, eid
    # veg grow (day 30), no reservoir sensor: mix for the full 20 L tank
    assert hass.states.get(_uid_entity(hass, entry, "sensor", "nutrient_stage")).state == "veg"
    micro = hass.states.get(_uid_entity(hass, entry, "sensor", "mix_micro_ml"))
    assert float(micro.state) == pytest.approx(20 * 6 / 3.785, abs=0.1)
    assert micro.attributes["volume_l"] == 20 and micro.attributes["volume_source"] == "tank"
    # Ironhead: target EC of the runoff analysis comes from the calculator
    assert c.nutrient_target_ec() == pytest.approx(c.recipe_target_ec())
    # set the tap EC via the number entity
    await hass.services.async_call(
        "number", "set_value",
        {"entity_id": _uid_entity(hass, entry, "number", "tap_water_ec"), "value": 0.3},
        blocking=True,
    )
    resp = await hass.services.async_call(
        DOMAIN, "calculate_mix", {"volume_l": 20, "stage": "bloom"},
        blocking=True, return_response=True,
    )
    assert (resp["micro_ml"], resp["bloom_ml"], resp["calmag_ml"]) == (21.1, 52.8, 7.9)
    assert resp["tap_ec"] == 0.3 and resp["order"][0]["key"] == "calmag"
    resp = await hass.services.async_call(
        DOMAIN, "calculate_mix", {"volume_l": 10, "target_ec": 1.5},
        blocking=True, return_response=True,
    )
    assert resp["target_ec"] == 1.5 and resp["target_reason"] == "input"
    # tank fill stores the calculator context (EC learning)
    await hass.services.async_call(
        DOMAIN, "log_tank_fill",
        {"volume_l": 10, "ec": 2.0, "ph": 5.9, "micro_ml": 15.9, "bloom_ml": 23.8,
         "calmag_ml": 4.0}, blocking=True,
    )
    fill = c.state["tank_log"][-1]
    assert fill["tap_ec"] == 0.3 and fill["stage"] == "veg"
    await c.async_refresh()
    assert c.data["ec_per_mlpl_samples"] == 1


async def test_flush_start_stop(hass, freezer, tmp_path):
    freezer.move_to(datetime(2026, 12, 8, 9, 0, tzinfo=dt_util.UTC))  # 10:00 Berlin, lights on
    entry = await _irrigation_entry(hass, tmp_path, with_tank=True)
    c = await _start(hass, entry)
    hass.states.async_set(WEIGHT, "2000")
    await c.async_refresh()
    assert not c.data["irrigation_locked"]
    await hass.services.async_call(
        "button", "press", {"entity_id": _uid_entity(hass, entry, "button", "start_flush")},
        blocking=True,
    )
    # step 1: nothing runs until the pump stands in the flush solution
    assert c.flush_waiting() == "wait_pump" and not c.flush_active()
    await _tick(hass, freezer, 30)
    assert "flush_pump" in c.data["irrigation_lock_reasons"] and c.data["irrigation_locked"]
    assert c.data["steering_status"] == "flush_pump" and hass.states.get(PUMP).state == "off"
    await hass.services.async_call(
        "button", "press", {"entity_id": _uid_entity(hass, entry, "button", "confirm_flush")},
        blocking=True,
    )
    assert c.flush_active() and c.state["flush"]["target_ml"] == 1000
    status = _uid_entity(hass, entry, "sensor", "flush_status")
    # next update queues a flush shot even with automatic irrigation off
    assert not c.state["auto_irrigation"]
    # saturated pot (above W_sat = FC + 3 %): anti-drown would lock, a flush ignores it
    await c.async_set_auto_full(False)
    hass.states.async_set(WEIGHT, "2100")
    await _tick(hass, freezer, 30)
    assert "pot_saturated" in c.data["irrigation_lock_reasons"]
    assert not c.data["irrigation_locked"]
    assert hass.states.get(PUMP).state == "on"
    assert c._auto_shot["kind"] == "flush"
    assert c._auto_shot["seconds"] <= c.max_shot_seconds() - 2
    assert hass.states.get(status).state == "running"
    # shot ends by its own timer; the saturated pot does not block a flush
    for _ in range(int(c.max_shot_seconds()) + 5):
        await _tick(hass, freezer, 1)
        if hass.states.get(PUMP).state == "off":
            break
    assert hass.states.get(PUMP).state == "off"
    assert c.state["irrigation_forced_off"] == 0
    # drain settles: weight unchanged -> whole shot counted as runoff
    await _tick(hass, freezer, 181)
    fl = c.state["flush"]
    assert fl["shots"] == 1 and fl["runoff_ml"][0] > 0
    # stop via service
    await hass.services.async_call(DOMAIN, "stop_flush", {}, blocking=True)
    assert not c.flush_active() and c.flush_waiting() == "wait_tank"
    await _tick(hass, freezer, 30)
    assert c.data["irrigation_locked"] and hass.states.get(status).state == "wait_tank"
    await hass.services.async_call(DOMAIN, "confirm_flush", {}, blocking=True)
    assert c.flush_waiting() is None and c.state["flush"]["status"] == "stopped"
    await c.async_refresh()
    await hass.async_block_till_done()
    assert "flush_pump" not in c.data["irrigation_lock_reasons"]
    assert hass.states.get(status).state == "stopped"
    # flush logged in the grow log
    today = dt_util.now().date().isoformat()
    assert any(e["type"] == "flush" for e in c.state["diary"][today]["events"])


async def test_flush_gives_the_set_volume(hass, freezer, tmp_path):
    """The flush ends after the set volume, the last shot is only the rest."""
    freezer.move_to(datetime(2026, 12, 8, 9, 0, tzinfo=dt_util.UTC))  # 10:00 Berlin
    entry = await _irrigation_entry(hass, tmp_path, with_tank=True)
    reg = er.async_get(hass)
    reg.async_get_or_create("number", DOMAIN, f"{entry.entry_id}_saucer_volume_ml")
    c = await _start(hass, entry)
    assert _uid_entity(hass, entry, "number", "saucer_volume_ml") is None  # replaced
    hass.states.async_set(WEIGHT, "2000")
    await hass.services.async_call("number", "set_value", {
        "entity_id": _uid_entity(hass, entry, "number", "flush_volume_ml"), "value": 250}, blocking=True)
    await hass.services.async_call(DOMAIN, "start_flush", {}, blocking=True)
    await hass.services.async_call(DOMAIN, "confirm_flush", {}, blocking=True)
    for _ in range(600):
        await _tick(hass, freezer, 5)
        if not c.flush_active():
            break
    fl = c.state["flush"]
    assert fl["status"] == "wait_tank" and fl["result"] == "complete"
    assert fl["applied_ml"] == pytest.approx(250, abs=5)
    assert fl["shots"] >= 2
    assert hass.states.get(PUMP).state == "off"


async def _flush_ready(hass, freezer, tmp_path):
    freezer.move_to(datetime(2026, 12, 8, 9, 0, tzinfo=dt_util.UTC))  # 10:00 Berlin
    entry = await _irrigation_entry(hass, tmp_path, with_tank=True)
    c = await _start(hass, entry)
    hass.states.async_set(WEIGHT, "2000")
    await c.async_refresh()
    return entry, c


async def test_flush_cancel_before_the_first_shot(hass, freezer, tmp_path):
    from homeassistant.exceptions import ServiceValidationError
    _entry, c = await _flush_ready(hass, freezer, tmp_path)
    await hass.services.async_call(DOMAIN, "start_flush", {}, blocking=True)
    with pytest.raises(ServiceValidationError):  # no second flush on top
        await hass.services.async_call(DOMAIN, "start_flush", {}, blocking=True)
    await hass.services.async_call(DOMAIN, "stop_flush", {}, blocking=True)
    await _tick(hass, freezer, 30)
    assert c.state["flush"]["status"] == "cancelled" and c.flush_waiting() is None
    assert not c.data["irrigation_locked"]


async def test_flush_wait_blocks_every_pump_start(hass, freezer, tmp_path):
    _entry, c = await _flush_ready(hass, freezer, tmp_path)
    await hass.services.async_call(DOMAIN, "start_flush", {}, blocking=True)
    hass.states.async_set(PUMP, "on")  # switched on by hand, before the next update
    await hass.async_block_till_done()
    assert hass.states.get(PUMP).state == "off"


async def test_flush_ignores_an_empty_tank(hass, freezer, tmp_path):
    _entry, c = await _flush_ready(hass, freezer, tmp_path)
    c._irrigation_lock_reasons = lambda data: ["reservoir_empty"]
    await c.async_refresh()
    assert c.data["irrigation_locked"]
    await hass.services.async_call(DOMAIN, "start_flush", {}, blocking=True)
    await hass.services.async_call(DOMAIN, "confirm_flush", {}, blocking=True)
    await _tick(hass, freezer, 30)
    assert c.flush_active() and not c.data["irrigation_locked"]
    assert c._auto_shot["kind"] == "flush"
    # a full bucket still ends it
    c._irrigation_lock_reasons = lambda data: ["bucket_full"]
    for _ in range(int(c.max_shot_seconds()) + 200):
        await _tick(hass, freezer, 5)
        if not c.flush_active():
            break
    assert c.state["flush"]["result"] == "locked" and c.flush_waiting() == "wait_tank"


async def test_flush_reminds_every_30_minutes(hass, freezer, tmp_path):
    _entry, c = await _flush_ready(hass, freezer, tmp_path)
    sent = []
    c._notify = lambda message, title, notification_id, push_cooldown_s=0, push=True: sent.append(title)
    await hass.services.async_call(DOMAIN, "start_flush", {}, blocking=True)
    await hass.services.async_call(DOMAIN, "confirm_flush", {}, blocking=True)
    await hass.services.async_call(DOMAIN, "stop_flush", {}, blocking=True)
    assert len([t for t in sent if "back into the tank" in t]) == 1
    for _ in range(61):
        await _tick(hass, freezer, 60)
    assert len([t for t in sent if "back into the tank" in t]) == 3


async def test_flush_wait_survives_a_restart(hass, freezer, tmp_path):
    entry, c = await _flush_ready(hass, freezer, tmp_path)
    await hass.services.async_call(DOMAIN, "start_flush", {}, blocking=True)
    await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done()
    c = entry.runtime_data
    await c.async_refresh()
    assert c.flush_waiting() == "wait_pump" and c.data["irrigation_locked"]


async def test_flush_refills_a_pot_that_p1_left_too_dry(hass, freezer, tmp_path):
    """After the flush P2 holds the refilled weight (up to FC), not the low one of P1."""
    _entry, c = await _flush_ready(hass, freezer, tmp_path)
    fc = c._pot_cal(0)[0]
    for after, target in ((fc + 60, fc), (fc - 50, fc - 50)):
        c._pot_state(0).update(w_peak_target=fc - 300, w_peak=after)
        c.state["flush"] = {"active": False, "status": "wait_tank", "result": "complete", "shots": 3}
        day = c._day_state()
        day.peak_missed_ml, day.p1_shots = 300.0, 9
        c._set_day_state(day)
        hass.states.async_set(WEIGHT, str(after))
        await c.async_confirm_flush()
        assert c._pot_state(0)["w_peak_target"] == target
        assert c._day_state().peak_missed_ml is None
    # cancelled before the first shot: nothing changes
    c._pot_state(0).update(w_peak_target=fc - 300, w_peak=fc)
    c.state["flush"] = {"active": False, "status": "wait_pump", "shots": 0}
    await c.async_stop_flush()
    assert c._pot_state(0)["w_peak_target"] == fc - 300


async def test_night_light_keeps_the_day_together(hass, freezer, tmp_path):
    """Lights on 20:00-08:00: midnight must not reset the counters, lights-on does."""
    freezer.move_to(datetime(2026, 12, 8, 21, 0, tzinfo=dt_util.UTC))  # 22:00 Berlin
    entry = await _irrigation_entry(hass, tmp_path, with_tank=True)
    c = await _start(hass, entry)
    c.lights_on = lambda: "20:00"
    c._reset_irrigation_day()
    assert c.state["irrigation_day"] == "2026-12-08"
    c.state.update(irrigation_shots=7, drain_day_ml=150.0, drain_shot_day_ml=900.0)
    freezer.move_to(datetime(2026, 12, 9, 1, 0, tzinfo=dt_util.UTC))  # 02:00, same plant day
    c._reset_irrigation_day()
    assert c.state["irrigation_shots"] == 7
    freezer.move_to(datetime(2026, 12, 9, 19, 5, tzinfo=dt_util.UTC))  # 20:05, lights on again
    c._reset_irrigation_day()
    assert c.state["irrigation_shots"] == 0
    assert c.state["irrigation_day"] == "2026-12-09"
    assert c.state["runoff_history"][-1]["date"] == "2026-12-08"
    assert c.state["runoff_history"][-1]["pct"] == pytest.approx(5.0)
    # lights-on moved to later the same evening: the limits do not start over
    c.state["irrigation_shots"] = 3
    c.lights_on = lambda: "23:00"
    c._reset_irrigation_day()
    assert c.state["irrigation_shots"] == 3


async def test_flush_refused_lights_off(hass, freezer, tmp_path):
    freezer.move_to(datetime(2026, 12, 8, 2, 0, tzinfo=dt_util.UTC))  # 03:00 Berlin, dark
    entry = await _irrigation_entry(hass, tmp_path)
    await _start(hass, entry)
    from homeassistant.exceptions import ServiceValidationError
    with pytest.raises(ServiceValidationError):
        await hass.services.async_call(DOMAIN, "start_flush", {}, blocking=True)
    assert not entry.runtime_data.flush_active()


# ---------------------------------------------------------- phase automation #

NOTIFY = "notify.pg_test"


def _phase_entry(tmp_path, age_days, **extra):
    data = _base_data(media_path=str(tmp_path), **extra)
    data["start_date"] = (dt_util.now().date() - timedelta(days=age_days - 1)).isoformat()
    return MockConfigEntry(domain=DOMAIN, version=2, title="Phase Grow", data=data,
                           options={"notify_target": NOTIFY})


async def _phase_setup(hass, entry):
    from pytest_homeassistant_custom_component.common import async_mock_service

    raw = async_mock_service(hass, "notify", "pg_test")
    _states(hass)
    await _setup(hass, entry)
    return entry.runtime_data, _PhasePushes(raw)


class _PhasePushes:
    """Pushes of the phase automation only (alert escalations and daily reports filtered out)."""

    def __init__(self, raw):
        self._raw = raw

    def _items(self):
        return [
            c for c in self._raw
            if not any(w in c.data.get("title", "") for w in (" alerts", "Tagesbericht", "Daily report"))
        ]

    def __len__(self):
        return len(self._items())

    def __getitem__(self, idx):
        return self._items()[idx]

    def __eq__(self, other):
        return self._items() == other


@pytest.mark.parametrize("propagation,age,expected", [
    ("seed", 5, "seedling"), ("clone", 5, "clone"), ("seed", 30, "veg"),
])
async def test_new_grow_start_phase(hass, tmp_path, propagation, age, expected):
    entry = _phase_entry(tmp_path, age, propagation=propagation, veg_days=60)
    c, calls = await _phase_setup(hass, entry)
    assert c.phase == expected
    assert c.data["phase"] == expected
    assert calls == []  # the start phase is not a change


async def test_seedling_ready_push_then_manual_switch(hass, freezer, tmp_path):
    freezer.move_to(datetime(2026, 12, 8, 11, 0, tzinfo=dt_util.UTC))
    hass.config.language = "de"
    entry = _phase_entry(tmp_path, 13, propagation="seed", veg_days=60)
    c, calls = await _phase_setup(hass, entry)
    assert c.phase == "seedling" and calls == []
    await _tick(hass, freezer, 24 * 3600)
    await _tick(hass, freezer, 30)
    assert c.phase == "seedling"  # never switches on its own
    stage = [x for x in hass.states.async_all("sensor")
             if "final_flush" in (x.attributes.get("options") or [])]
    assert stage and stage[0].state == "seedling"  # enum option must exist
    assert len(calls) == 1, [x.data for x in calls._items()]
    assert "Sämling durchgewurzelt" in calls[0].data["title"]
    for _ in range(4):
        await _tick(hass, freezer, 30)
    assert len(calls) == 1
    await hass.services.async_call(DOMAIN, "advance_phase", {}, blocking=True)
    await hass.async_block_till_done()
    await _tick(hass, freezer, 30)
    assert c.phase == "veg"
    assert c.state["veg_first_dryback_pending"] is True
    assert len(calls) == 2 and "Sämling → Wachstum" in calls[1].data["title"]
    assert "set_phase" not in calls[1].data["message"]  # manual change: no undo hint


async def test_flower_switch_possible_push_and_postpone(hass, freezer, tmp_path):
    freezer.move_to(datetime(2026, 12, 8, 11, 0, tzinfo=dt_util.UTC))
    entry = _phase_entry(tmp_path, 28, propagation="seed", veg_days=28)
    c, calls = await _phase_setup(hass, entry)
    assert c.phase == "veg" and c.data["flower_switch_due"] is True
    assert len(calls) == 1 and "12/12 possible" in calls[0].data["title"]
    assert any(a["key"] == "flower_switch_due" for a in c.data["alerts"])
    await _tick(hass, freezer, 30)
    assert len(calls) == 1
    await hass.services.async_call(DOMAIN, "postpone_flower_switch", {}, blocking=True)
    await hass.async_block_till_done()
    assert c.data["flower_switch_due"] is False
    await _tick(hass, freezer, 6 * 24 * 3600)
    assert len(calls) == 1  # day 34 of 35
    await _tick(hass, freezer, 24 * 3600)
    assert c.phase == "veg"  # never switches on time alone
    assert len(calls) == 2 and "12/12 possible" in calls[1].data["title"]


async def test_short_day_detected_push(hass, freezer, tmp_path):
    freezer.move_to(datetime(2026, 12, 8, 11, 0, tzinfo=dt_util.UTC))
    entry = _phase_entry(tmp_path, 20, propagation="seed", veg_days=60)
    c, calls = await _phase_setup(hass, entry)
    assert calls == []
    await c.async_set_number("photoperiod_hours", 12.0)
    await hass.async_block_till_done()
    assert c.data["short_day_detected"] is True
    assert len(calls) == 1 and "12/12 detected" in calls[0].data["title"]
    await _tick(hass, freezer, 30)
    assert len(calls) == 1 and c.phase == "veg"
    await hass.services.async_call(DOMAIN, "confirm_flower_switch", {}, blocking=True)
    await hass.async_block_till_done()
    assert c.phase == "stretch"
    assert len(calls) == 2 and "Veg → Stretch" in calls[1].data["title"]


async def test_phase_push_not_repeated_after_reload(hass, freezer, tmp_path):
    freezer.move_to(datetime(2026, 12, 8, 11, 0, tzinfo=dt_util.UTC))
    entry = _phase_entry(tmp_path, 20, propagation="seed", veg_days=60)
    c, calls = await _phase_setup(hass, entry)
    await hass.services.async_call(DOMAIN, "set_phase", {"phase": "stretch"}, blocking=True)
    await hass.async_block_till_done()
    assert len(calls) == 1
    msg = calls[0].data["message"]
    assert "Steering: generative" in msg and "VPD" in msg and "Undo" not in msg
    assert await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done()
    await _tick(hass, freezer, 30)
    assert entry.runtime_data.phase == "stretch"
    assert len(calls) == 1


async def test_panel_payload_has_history(hass, freezer, tmp_path):
    """The grows payload carries the stored logs the panel charts use (JSON-safe)."""
    import json

    from custom_components.precision_grow.panel import _grow_payload

    freezer.move_to(datetime(2026, 12, 8, 4, 50, tzinfo=dt_util.UTC))
    entry = await _irrigation_entry(hass, tmp_path)
    c = await _start(hass, entry)
    c.state["shot_log"] = [{"ts": dt_util.now().isoformat(), "ml": 90.0, "kind": "p1",
                            "phase": "P1", "drain_ml": None}]
    c.state["p3_history"] = [{"date": "2026-12-07", "dryback": 42.0}]
    payload = _grow_payload(hass, entry)
    json.dumps(payload)
    hist = payload["history"]
    assert hist["shots"][0]["kind"] == "p1"
    assert hist["nights"] == [{"date": "2026-12-07", "dryback": 42.0}]
    assert hist["day"]["lights_on"] and hist["day"]["lights_off"]
    assert set(payload["dryback_rates"]) <= {"day", "night", "p0"}


# ------------------------------------------------------------ climate (0.10) #

HEATER = "input_boolean.heater"
HUMIDIFIER = "input_boolean.humidifier"


async def _climate_entry(hass, tmp_path):
    await hass.config.async_set_time_zone("Europe/Berlin")
    assert await async_setup_component(hass, "homeassistant", {})
    assert await async_setup_component(
        hass, "input_boolean", {"input_boolean": {"heater": None, "humidifier": None}}
    )
    _states(hass)
    entry = MockConfigEntry(
        domain=DOMAIN, version=2, title="Clima Grow",
        data=_base_data(
            media_path=str(tmp_path), sensor_temp="sensor.temp", sensor_humidity="sensor.rh",
            device_heater=HEATER, device_humidifier=HUMIDIFIER,
        ),
    )
    await _setup(hass, entry)
    return entry, entry.runtime_data


def _climate(hass, temp, rh):
    hass.states.async_set("sensor.temp", str(temp))
    hass.states.async_set("sensor.rh", str(rh))


def _sensor(hass, entry, key):
    reg = er.async_get(hass)
    return hass.states.get(reg.async_get_entity_id("sensor", DOMAIN, f"{entry.entry_id}_{key}"))


async def test_climate_automation_switches_heater_and_humidifier(hass, freezer, tmp_path):
    freezer.move_to(datetime(2026, 12, 8, 11, 0, tzinfo=dt_util.UTC))  # 12:00 Berlin, lights on
    entry, c = await _climate_entry(hass, tmp_path)
    _climate(hass, 20.0, 45.0)  # too cold and too dry for veg (22.2-27.7 °C, 58-75 %)
    await _tick(hass, freezer, 30)
    # switch off: nothing is switched, status "off" with the advice in the attributes
    assert hass.states.get(HEATER).state == "off"
    assert hass.states.get(HUMIDIFIER).state == "off"
    st = _sensor(hass, entry, "climate_status")
    assert st.state == "off" and st.attributes["advice"] == "heating"
    await hass.services.async_call(
        "switch", "turn_on", {"entity_id": _entity(hass, entry, "climate_automation")},
        blocking=True,
    )
    await hass.async_block_till_done()
    assert c.state["climate_automation"] is True
    # devices were just created: their minimum off time (2 min) runs first
    for _ in range(5):
        _climate(hass, 20.0, 45.0)
        await _tick(hass, freezer, 30)
    assert hass.states.get(HEATER).state == "on"
    assert hass.states.get(HUMIDIFIER).state == "on"
    assert _sensor(hass, entry, "climate_status").state == "heating"
    devices = _sensor(hass, entry, "climate_status").attributes["devices"]
    assert devices["heater"]["reason"] == "too_cold"
    # warm again: heater off after its minimum run time, at the band centre
    for _ in range(6):
        _climate(hass, 25.5, 71.0)  # VPD ~0.94: in band
        await _tick(hass, freezer, 30)
    assert hass.states.get(HEATER).state == "off"
    assert hass.states.get(HUMIDIFIER).state == "off"
    # switch off again: the automation no longer touches the devices
    await c.async_set_climate_automation(False)
    for _ in range(4):
        _climate(hass, 20.0, 45.0)
        await _tick(hass, freezer, 30)
    assert hass.states.get(HEATER).state == "off"
    assert _sensor(hass, entry, "climate_status").state == "off"


async def test_climate_sensor_unavailable_safe_state(hass, freezer, tmp_path):
    freezer.move_to(datetime(2026, 12, 8, 11, 0, tzinfo=dt_util.UTC))
    entry, c = await _climate_entry(hass, tmp_path)
    await c.async_set_climate_automation(True)
    for _ in range(5):
        _climate(hass, 20.0, 45.0)
        await _tick(hass, freezer, 30)
    assert hass.states.get(HEATER).state == "on"
    hass.states.async_set("sensor.temp", "unavailable")
    await _tick(hass, freezer, 30)
    assert _sensor(hass, entry, "climate_status").state == "sensor_error"
    assert hass.states.get(HEATER).state == "off"
    assert hass.states.get(HUMIDIFIER).state == "off"
    assert any(a["key"] == "climate_sensor_error" for a in c.data["alerts"])


async def test_climate_unavailable_device_not_switched(hass, freezer, tmp_path):
    freezer.move_to(datetime(2026, 12, 8, 11, 0, tzinfo=dt_util.UTC))
    entry, c = await _climate_entry(hass, tmp_path)
    await c.async_set_climate_automation(True)
    hass.states.async_set(HEATER, "unavailable")
    calls = []
    hass.bus.async_listen("call_service", lambda e: calls.append(e.data))
    _climate(hass, 20.0, 60.0)
    await _tick(hass, freezer, 30)
    assert not [x for x in calls if HEATER in str(x.get("service_data"))]
    assert c.data["climate_devices"]["heater"]["reason"] == "unavailable"


async def test_options_flow_maps_climate_devices(hass, tmp_path):
    _states(hass)
    entry = MockConfigEntry(domain=DOMAIN, version=2, title="Test Grow",
                            data=_base_data(media_path=str(tmp_path)))
    await _setup(hass, entry)
    r = await hass.config_entries.options.async_init(entry.entry_id)
    r = await hass.config_entries.options.async_configure(r["flow_id"], {"next_step_id": "devices"})
    assert r["step_id"] == "devices"
    hass.states.async_set("binary_sensor.hum_tank", "off")
    r = await hass.config_entries.options.async_configure(
        r["flow_id"],
        {"device_heater": "switch.heater", "sensor_humidifier_tank_empty": "binary_sensor.hum_tank"},
    )
    assert r["type"] == "create_entry", r
    await hass.async_block_till_done()
    assert entry.data["device_heater"] == "switch.heater"
    assert entry.data["sensor_humidifier_tank_empty"] == "binary_sensor.hum_tank"
    assert entry.data["sensor_weight"] == WEIGHT  # other data kept


async def test_dryback_status_neutral_during_the_day(hass, freezer, tmp_path):
    freezer.move_to(datetime(2026, 12, 8, 11, 0, tzinfo=dt_util.UTC))  # 12:00 Berlin
    await hass.config.async_set_time_zone("Europe/Berlin")
    _states(hass, weight=1500.0)
    entry = MockConfigEntry(domain=DOMAIN, version=2, title="Dry Grow",
                            data=_base_data(media_path=str(tmp_path)))
    await _setup(hass, entry)
    c = entry.runtime_data
    for w in (2000.0, 1500.0):  # big daytime dryback, no night value yet
        hass.states.async_set(WEIGHT, str(w))
        await _tick(hass, freezer, 30)
    assert c.data["dryback_pct"] > 0
    assert _sensor(hass, entry, "dryback_status").state == "day"
    assert not any(a["source"] == "dryback_status" for a in c.data["alerts"])
    # a measured night value (P3 at the first shot) is judged
    c.state["p3_history"] = [{"date": "2026-12-08", "dryback": 5.0}]
    await _tick(hass, freezer, 30)
    assert _sensor(hass, entry, "dryback_status").state == "low"


async def test_runoff_per_plant_without_own_load_cell(hass: HomeAssistant, tmp_path):
    """3 plants on one load cell: runoff can be logged for each plant."""
    _states(hass)
    data = _base_data(media_path=str(tmp_path), plant_count=3,
                      pots=[{"name": "Pot 1", "weight": WEIGHT}])
    entry = MockConfigEntry(domain=DOMAIN, version=2, title="Test Grow", data=data)
    await _setup(hass, entry)
    c = entry.runtime_data
    await c.async_refresh()
    assert [s["index"] for s in c.data["runoff_slots"]] == [1, 2, 3]
    assert c.data["runoff_slots"][0]["name"] == "Plant 1"  # unnamed pot = plant
    before = len(c.state.get("pot_state") or [])
    await hass.services.async_call(
        DOMAIN, "log_runoff", {"pot": 3, "ec": 2.4, "ph": 6.1, "volume_ml": 150}, blocking=True
    )
    await hass.async_block_till_done()
    log = c.state["runoff_log"]
    assert log[-1]["pot"] == 3 and log[-1]["pot_name"] == "Plant 3"
    # the old default name keeps working in service calls
    await hass.services.async_call(
        DOMAIN, "log_runoff", {"pot": "Pot 1", "ec": 2.4, "ph": 6.1}, blocking=True
    )
    assert c.state["runoff_log"][-1]["pot"] == 1
    assert len(c.state.get("pot_state") or []) == before  # no phantom pot state
    from homeassistant.exceptions import ServiceValidationError
    with pytest.raises(ServiceValidationError):
        await hass.services.async_call(
            DOMAIN, "log_runoff", {"pot": 4, "ec": 2.0, "ph": 6.0}, blocking=True
        )


# ------------------------------------------------ persistence, light, costs #

def _stored(hass_storage, entry):
    return next(
        (v["data"] for k, v in hass_storage.items() if entry.entry_id in k and "data" in v), None
    )


async def test_cycle_changes_are_written_while_running(hass, freezer, hass_storage, tmp_path):
    """Every 30 s cycle asks for a delayed write: it must happen, not be pushed back forever."""
    freezer.move_to(datetime(2026, 12, 8, 12, 0, tzinfo=dt_util.UTC))
    entry = await _irrigation_entry(hass, tmp_path)
    c = await _start(hass, entry)
    await c.async_save_state()
    c.state["energy_kwh"] = {"sensor.lamp": 1.5}  # changed by a cycle, no explicit save
    for _ in range(24):  # 12 minutes
        await _tick(hass, freezer, 30)
    assert _stored(hass_storage, entry)["energy_kwh"] == {"sensor.lamp": 1.5}
    # and again after an explicit save, which drops the scheduled write
    await c.async_save_state()
    c.state["energy_kwh"] = {"sensor.lamp": 2.5}
    for _ in range(24):
        await _tick(hass, freezer, 30)
    assert _stored(hass_storage, entry)["energy_kwh"] == {"sensor.lamp": 2.5}


async def test_reload_keeps_diary_snapshots(hass, freezer, tmp_path):
    """Changing an option reloads the entry: days without a manual entry must survive."""
    freezer.move_to(datetime(2026, 12, 8, 12, 0, tzinfo=dt_util.UTC))
    entry = await _irrigation_entry(hass, tmp_path)
    c = await _start(hass, entry)
    await c.async_save_state()
    for day in ("2026-12-05", "2026-12-06", "2026-12-07"):
        c.state["diary"][day] = {"date": day, "comment": "", "image": "", "snapshot": {"vpd": 1.1}}
    await c.async_refresh()
    days = set(c.state["diary"])
    assert len(days) == 4
    assert await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done()
    assert entry.runtime_data is not c
    assert days <= set(entry.runtime_data.state["diary"])


async def test_dli_sums_up_and_is_not_low_at_night(hass, freezer, tmp_path):
    """DLI = light since lights-on; the total stays after lights-off."""
    freezer.move_to(datetime(2026, 12, 8, 4, 59, tzinfo=dt_util.UTC))  # 05:59 Berlin
    hass.states.async_set("sensor.par", "0")
    await hass.config.async_set_time_zone("Europe/Berlin")
    _states(hass)
    entry = MockConfigEntry(domain=DOMAIN, version=2, title="Light Grow",
                            data=_base_data(media_path=str(tmp_path), sensor_ppfd="sensor.par"))
    await _setup(hass, entry)
    c = entry.runtime_data
    await c.async_refresh()
    photoperiod = c.effective_photoperiod(c.phase)
    ppfd = 450.0
    hass.states.async_set("sensor.par", str(ppfd))
    await _tick(hass, freezer, 60)
    for _ in range(12 * 5):  # 5 h in 5 min steps
        freezer.tick(timedelta(minutes=5))
        await c.async_refresh()
    assert c.data["dli"] == pytest.approx(ppfd * 3600 * 5 / 1e6, rel=0.03)
    assert c.data["dli_projected"] == pytest.approx(ppfd * 3600 * photoperiod / 1e6, rel=0.03)
    assert c.data["dli_status"] == "optimal"
    for _ in range(int((photoperiod - 5) * 12) + 6):
        freezer.tick(timedelta(minutes=5))
        await c.async_refresh()
    hass.states.async_set("sensor.par", "0")
    total = c.data["dli"]
    for _ in range(12):  # 1 h dark
        freezer.tick(timedelta(minutes=5))
        await c.async_refresh()
    assert c.data["light_on"] is False
    assert c.data["dli"] == total > 0
    assert c.data["dli_status"] == "optimal"
    assert not any(a["key"].startswith("dli_") for a in c.data["alerts"])


@pytest.mark.parametrize(
    ("co2", "valve", "hour", "expected"),
    [
        (800, False, 12, None),    # no enrichment: a normal level is not a fault
        (800, True, 12, "low"),
        (800, True, 23, None),     # lights off
        (1300, False, 12, "optimal"),
        (1900, False, 23, "high"),
    ],
)
async def test_co2_low_only_with_enrichment(hass, freezer, tmp_path, co2, valve, hour, expected):
    freezer.move_to(datetime(2026, 12, 8, hour - 1, 0, tzinfo=dt_util.UTC))
    await hass.config.async_set_time_zone("Europe/Berlin")
    _states(hass)
    hass.states.async_set("sensor.co2", str(co2))
    extra = {"sensor_co2": "sensor.co2"}
    if valve:
        extra["device_co2_valve"] = "switch.co2"
    entry = MockConfigEntry(domain=DOMAIN, version=2, title="CO2 Grow",
                            data=_base_data(media_path=str(tmp_path), **extra))
    await _setup(hass, entry)
    c = entry.runtime_data
    await c.async_set_phase("stretch")
    await hass.async_block_till_done()
    assert c.data.get("co2_status") == expected
    assert c.data["co2_enriched"] is valve


async def _weigh(hass, freezer, c, weight, seconds=30):
    hass.states.async_set(WEIGHT, str(weight))
    freezer.tick(timedelta(seconds=seconds))
    await c.async_refresh()


async def test_transpiration_is_not_inflated_by_load_cell_noise(hass, freezer, tmp_path):
    """120 g/h with +-2 g noise has to read about 120 g/h."""
    freezer.move_to(datetime(2026, 12, 8, 12, 0, tzinfo=dt_util.UTC))
    entry = await _irrigation_entry(hass, tmp_path)
    c = await _start(hass, entry)
    c.state.update(last_weight=None, ema_transpiration=None)
    rates = []
    for i in range(240):  # 2 h in 30 s cycles, 1 g per cycle
        noise = (0, 2, -1, -2, 1)[i % 5]
        await _weigh(hass, freezer, c, 1900 - i + noise)
        rates.append(c.data.get("transpiration_rate"))
    assert rates[-1] == pytest.approx(120, abs=15)
    assert all(r == pytest.approx(120, abs=30) for r in rates if r is not None)


async def test_dripping_is_not_transpiration(hass, freezer, tmp_path):
    """Weight lost while a shot drains must not show up as transpiration."""
    freezer.move_to(datetime(2026, 12, 8, 12, 0, tzinfo=dt_util.UTC))
    entry = await _irrigation_entry(hass, tmp_path)
    c = await _start(hass, entry)
    c.state.update(last_weight=None, ema_transpiration=None)
    weight = 1900.0
    for _ in range(50):
        weight -= 1.0  # 1 g per 30 s = 120 g/h
        await _weigh(hass, freezer, c, weight)
    before = c.data["transpiration_rate"]
    assert before == pytest.approx(120, rel=0.05)
    c._drain_pending = {"runtime_s": 60.0}  # shot over, runoff still dripping
    for _ in range(6):
        weight -= 20.0
        await _weigh(hass, freezer, c, weight)
    assert c.data["transpiration_rate"] == before
    c._drain_pending = None
    for _ in range(25):  # the next window starts after the dripping
        weight -= 1.0
        await _weigh(hass, freezer, c, weight)
    assert c.data["transpiration_rate"] == pytest.approx(120, rel=0.05)


async def test_energy_today_restarts_at_midnight(hass, freezer, tmp_path):
    """Today counts from local midnight, the total keeps running."""
    freezer.move_to(datetime(2026, 12, 8, 21, 0, tzinfo=dt_util.UTC))  # 22:00 Berlin
    _states(hass)
    hass.states.async_set("sensor.lamp_power", "1000")
    entry = MockConfigEntry(domain=DOMAIN, version=2, title="Power Grow", data=_base_data(
        media_path=str(tmp_path), power_entities=["sensor.lamp_power"]))
    entry.add_to_hass(hass)
    await hass.config.async_set_time_zone("Europe/Berlin")
    c = await _start(hass, entry)
    await _ticks(hass, freezer, 60, 60)  # 23:00
    assert c.data["energy_today_kwh"] == pytest.approx(1.0, abs=0.05)
    assert c.data["energy_today_kwh"] == c.data["energy_total_kwh"]
    price = c.data["energy_cost_eur"] / c.data["energy_total_kwh"]
    assert c.data["energy_today_cost_eur"] == pytest.approx(price * c.data["energy_today_kwh"], abs=0.01)
    await _ticks(hass, freezer, 90, 60)  # 00:30 the next day
    assert c.data["energy_today_kwh"] == pytest.approx(0.5, abs=0.05)
    assert c.data["energy_total_kwh"] == pytest.approx(2.5, abs=0.05)


async def test_options_flow_maps_power_meters(hass, tmp_path):
    """Power sensors can be added and removed after the setup."""
    _states(hass)
    entry = MockConfigEntry(domain=DOMAIN, version=2, title="Power Grow",
                            data=_base_data(media_path=str(tmp_path)))
    await _setup(hass, entry)

    async def submit(user_input):
        r = await hass.config_entries.options.async_init(entry.entry_id)
        assert "power" in r["menu_options"]
        r = await hass.config_entries.options.async_configure(r["flow_id"], {"next_step_id": "power"})
        assert r["step_id"] == "power"
        r = await hass.config_entries.options.async_configure(r["flow_id"], user_input)
        assert r["type"] == "create_entry"
        await hass.async_block_till_done()
        assert entry.state is ConfigEntryState.LOADED

    await submit({"power_entities": ["sensor.lamp_power"]})
    assert entry.data["power_entities"] == ["sensor.lamp_power"]
    assert entry.data["sensor_weight"] == WEIGHT  # the rest stays
    await submit({})
    assert "power_entities" not in entry.data


async def test_log_events_carry_translation_keys(hass, tmp_path):
    _states(hass)
    entry = MockConfigEntry(domain=DOMAIN, version=2, title="Log Grow",
                            data=_base_data(media_path=str(tmp_path)))
    await _setup(hass, entry)
    c = entry.runtime_data
    await hass.services.async_call(
        DOMAIN, "log_tank_fill", {"volume_l": 20, "ec": 2.1, "ph": 5.9, "micro_ml": 21}, blocking=True
    )
    await c.async_set_climate_automation(True)
    events = c.state["diary"][dt_util.now().date().isoformat()]["events"]
    assert [e["key"] for e in events] == ["tank_fill", "climate_on"]
    assert events[0]["params"]["ec"] == 2.1 and events[0]["text"].startswith("Tank fill")


async def test_flush_recipe_volume_covers_all_plants(hass, freezer, tmp_path):
    freezer.move_to(datetime(2026, 12, 8, 12, 0, tzinfo=dt_util.UTC))
    entry = await _irrigation_entry(hass, tmp_path)
    hass.config_entries.async_update_entry(entry, data={**entry.data, "plant_count": 4})
    c = await _start(hass, entry)
    hass.states.async_set(WEIGHT, "1500")  # 500 g below field capacity
    await c.async_refresh()
    recipe = c.data["flush_recipe"]
    assert recipe["recommended_ml"] == 1250  # 750 mL runoff + 500 mL refill
    assert recipe["mix"]["volume_l"] == 5.0  # 4 plants x 1000 mL set by default + 1 L reserve
    c.state["numbers"]["flush_volume_ml"] = 1250
    await c.async_refresh()
    assert c.data["flush_recipe"]["mix"]["volume_l"] == 6.0


def _keys(c):
    return {a["key"] for a in c.data["alerts"]}


async def test_vpd_alert_waits_ten_minutes(hass, freezer, tmp_path):
    """Leaving the band for a few minutes is normal control, not an alert."""
    freezer.move_to(datetime(2026, 12, 8, 12, 0, tzinfo=dt_util.UTC))
    entry = (await _climate_entry(hass, tmp_path))[0]
    c = entry.runtime_data
    for temp, rh, ticks in ((30, 30, 8), (26, 65, 2), (30, 30, 8)):
        _climate(hass, temp, rh)
        for _ in range(ticks):
            freezer.tick(timedelta(seconds=30))
            await c.async_refresh()
            assert "vpd_high" not in _keys(c)
    assert c.data["vpd_status"] == "high"
    for _ in range(14):
        freezer.tick(timedelta(seconds=30))
        await c.async_refresh()
    assert "vpd_high" in _keys(c)


async def test_emergency_shot_keeps_the_night_dryback(hass, freezer, tmp_path):
    freezer.move_to(datetime(2026, 12, 8, 12, 0, tzinfo=dt_util.UTC))
    entry = await _irrigation_entry(hass, tmp_path)
    c = await _start(hass, entry)
    c.state.update(field_capacity=2700.0, dry_weight=900.0)
    c._pot_state(0).update(w_peak=2700.0, w_peak_day=None)
    c._set_peak(0, 1660.0, "emergency")
    c._set_peak(0, 1700.0, "emergency")
    assert c._pot_state(0)["w_peak_day"] == 2700.0 and c._pot_state(0)["w_peak"] == 1700.0
    c._set_peak(0, 1800.0, "p1")
    assert c._pot_state(0)["w_peak_day"] is None


async def test_implausible_calibration_is_reported(hass, freezer, tmp_path):
    freezer.move_to(datetime(2026, 12, 8, 12, 0, tzinfo=dt_util.UTC))
    entry = await _irrigation_entry(hass, tmp_path)
    c = await _start(hass, entry)
    size = c.pot_ml()
    c.state.update(dry_weight=900.0, field_capacity=900.0 + size * 0.6)
    await c.async_refresh()
    assert not any(k.startswith("calibration_") for k in _keys(c))
    c.state["field_capacity"] = 900.0 + size
    await c.async_refresh()
    alert = next(a for a in c.data["alerts"] if a["key"] == "calibration_high")
    assert alert["params"]["ml"] == round(size)


async def test_missed_peak_is_reported_until_the_pot_is_full(hass, freezer, tmp_path):
    freezer.move_to(datetime(2026, 12, 8, 12, 0, tzinfo=dt_util.UTC))
    entry = await _irrigation_entry(hass, tmp_path)
    c = await _start(hass, entry)
    await c.async_set_phase("stretch")
    c.state["auto_irrigation"] = True
    day = c._day_state()
    day.peak_missed_ml = 700.0
    c._set_day_state(day)
    await c.async_refresh()
    assert c.data["steering_status"] == "peak_missed" and "peak_missed" in _keys(c)
    day = c._day_state()
    day.peak_missed_ml = None
    c._set_day_state(day)
    await c.async_refresh()
    assert "peak_missed" not in _keys(c)


async def test_new_field_capacity_drops_the_learned_saturation(hass, freezer, tmp_path):
    """A learned W_sat from a heavier pot must not disable the overwatering lock."""
    freezer.move_to(datetime(2026, 12, 8, 12, 0, tzinfo=dt_util.UTC))
    entry = await _irrigation_entry(hass, tmp_path)
    c = await _start(hass, entry)
    await c.async_set_auto_full(False)
    c.state.update(field_capacity=5400.0, dry_weight=900.0)
    c._pot_state(0)["w_sat"] = 5455.0
    hass.states.async_set(WEIGHT, "2700")
    await c.async_calibrate_field_capacity()
    assert c.saturation_weight(0) == pytest.approx(2700 + 0.03 * c.pot_ml())


# --------------------------------------------------------------------------- #
# Pots on the scale: pause, plant weight, full pot
# --------------------------------------------------------------------------- #
async def _two_pots(hass, tmp_path, freezer, hour=12):
    freezer.move_to(datetime(2026, 12, 8, hour, 0, tzinfo=dt_util.UTC))
    await hass.config.async_set_time_zone("Europe/Berlin")
    assert await async_setup_component(hass, "homeassistant", {})
    assert await async_setup_component(hass, "input_boolean", {"input_boolean": {"pump": None}})
    _states(hass, weight=1900.0, weight2=1900.0)
    entry = MockConfigEntry(domain=DOMAIN, version=2, title="Two Pots", data=_base_data(
        media_path=str(tmp_path), device_pump=PUMP, plant_count=2,
        pots=[{"name": "Left", "weight": WEIGHT}, {"name": "Right", "weight": WEIGHT2}],
    ))
    entry.add_to_hass(hass)
    c = await _start(hass, entry)
    c._pot_state(1).update(w_dry=1000.0, w_fc=2000.0)
    await c.async_set_phase("stretch")
    c.state["auto_irrigation"] = True
    for _ in range(10):
        await _tick(hass, freezer, 30)
    return entry, c


@pytest.mark.parametrize("lifted", [WEIGHT, WEIGHT2])
async def test_lifted_pot_pauses_irrigation(hass, freezer, tmp_path, lifted):
    """A pot taken off the scale is not a dry pot: no emergency shot, nothing at all."""
    _entry, c = await _two_pots(hass, tmp_path, freezer)
    shots = c.state["irrigation_shots"]
    hass.states.async_set(lifted, "180")
    for _ in range(100):  # 50 minutes
        await _tick(hass, freezer, 30)
        assert hass.states.get(PUMP).state == "off"
    assert c.state["irrigation_shots"] == shots
    assert c.data["steering_status"] == "pot_off"
    assert c.data["irrigation_lock_reasons"] == ["pot_off"]
    alert = next(a for a in c.data["alerts"] if a["key"] == "pot_off")
    assert alert["severity"] == "info" and "irrigation_locked" not in _keys(c)
    assert "wilting" not in _keys(c)
    for _ in range(30):  # forgotten for more than an hour
        await _tick(hass, freezer, 30)
    assert next(a for a in c.data["alerts"] if a["key"] == "pot_off")["severity"] == "warning"
    c.state["auto_irrigation"] = False  # only the pause is tested here
    hass.states.async_set(lifted, "1880")
    for _ in range(55):  # the next pot may still be outside: wait 30 min
        await _tick(hass, freezer, 30)
        assert c.data["steering_status"] == "pot_off"
    for _ in range(16):
        await _tick(hass, freezer, 30)
    assert c.data["steering_status"] != "pot_off" and not c.data["irrigation_locked"]


async def test_lifting_a_pot_stops_a_running_shot(hass, freezer, tmp_path):
    _entry, c = await _two_pots(hass, tmp_path, freezer)
    await hass.services.async_call("input_boolean", "turn_on", {"entity_id": PUMP}, blocking=True)
    await _tick(hass, freezer, 5)
    assert hass.states.get(PUMP).state == "on"
    hass.states.async_set(WEIGHT2, "180")
    await c.async_refresh()
    await hass.async_block_till_done()
    assert hass.states.get(PUMP).state == "off"


async def test_cut_outside_the_tent_lowers_the_plant_weight(hass, freezer, tmp_path):
    _entry, c = await _two_pots(hass, tmp_path, freezer, hour=20)  # lights off, no shots
    c._pot_state(0)["plant_g"] = 300.0
    hass.states.async_set(WEIGHT, "2200")
    for _ in range(12):
        await _tick(hass, freezer, 30)
    before = c.data["weight"]
    assert before == pytest.approx(1900)
    hass.states.async_set(WEIGHT, "180")
    for _ in range(20):
        await _tick(hass, freezer, 30)
    assert c.data.get("weight") is None
    hass.states.async_set(WEIGHT, "2020")  # 180 g of leaves gone
    for _ in range(10):
        await _tick(hass, freezer, 30)
    assert c.plant_weight(0) == pytest.approx(120, abs=15)
    assert c.data["weight"] == pytest.approx(before, abs=15)  # the water did not change


async def test_only_the_dry_weight_is_needed(hass, freezer, tmp_path):
    freezer.move_to(datetime(2026, 12, 8, 12, 0, tzinfo=dt_util.UTC))
    entry = await _irrigation_entry(hass, tmp_path)
    c = await _start(hass, entry)
    await c.async_set_phase("stretch")
    c.state["field_capacity"] = None
    await c.async_refresh()
    assert c.data["steering_status"] != "needs_calibration"
    assert c._pot_cal(0)[0] == 1000 + 0.6 * c.pot_ml() and not c._fc_measured(0)
    c._learn_full(0, "2026-12-08", 2950.0)
    assert c.state["field_capacity"] == 2950 and c.plant_weight(0) == 0
    await c.async_set_auto_full(False)
    c.state["field_capacity"] = None
    await c.async_refresh()
    assert c.data["steering_status"] == "needs_calibration"


async def test_too_high_field_capacity_corrects_itself(hass, freezer, tmp_path):
    freezer.move_to(datetime(2026, 12, 8, 12, 0, tzinfo=dt_util.UTC))
    entry = await _irrigation_entry(hass, tmp_path)
    c = await _start(hass, entry)
    c.state["field_capacity"] = 2700.0
    c._learn_full(0, "2026-12-08", 2300.0)
    assert c.state["field_capacity"] == 2300 and c.plant_weight(0) == 0


async def test_heavy_plant_is_not_a_blocked_drain(hass, freezer, tmp_path):
    """Installed in the middle of a grow: no limit before the plant was weighed once."""
    freezer.move_to(datetime(2026, 12, 8, 12, 0, tzinfo=dt_util.UTC))
    entry = await _irrigation_entry(hass, tmp_path)
    c = await _start(hass, entry)
    assert c._full_guard(0) is None and c.saturation_weight(0) is None
    hass.states.async_set(WEIGHT, "2600")
    await c.async_refresh()
    assert "pot_saturated" not in c.data["irrigation_lock_reasons"]
    c._pot_state(0)["full_log"] = [{"date": "2026-12-08", "g": 0.0}]
    await c.async_refresh()
    assert "pot_saturated" in c.data["irrigation_lock_reasons"]


async def test_dry_weight_of_another_pot_starts_over(hass, freezer, tmp_path):
    freezer.move_to(datetime(2026, 12, 8, 12, 0, tzinfo=dt_util.UTC))
    entry = await _irrigation_entry(hass, tmp_path)
    c = await _start(hass, entry)
    c.state["field_capacity"] = 5400.0
    c._pot_state(0).update(plant_g=250.0, full_log=[{"date": "2026-12-07", "g": 250.0}])
    hass.states.async_set(WEIGHT, "900")
    await c.async_calibrate_dry_weight()
    assert c.state["dry_weight"] == 900 and c.plant_weight(0) == 0
    assert c.state["field_capacity"] is None  # belonged to the old pot
    assert not c.pots_off_scale()


async def test_touching_the_pot_does_not_change_the_transpiration(hass, freezer, tmp_path):
    freezer.move_to(datetime(2026, 12, 8, 12, 0, tzinfo=dt_util.UTC))
    entry = await _irrigation_entry(hass, tmp_path)
    c = await _start(hass, entry)
    c.state.update(last_weight=None, ema_transpiration=None)
    for i in range(60):
        await _weigh(hass, freezer, c, 1900 - i)
    before = c.state["ema_transpiration"]
    for i in range(20):
        await _weigh(hass, freezer, c, 1840 - 400 - i)
    assert c.state["ema_transpiration"] == pytest.approx(before, rel=0.1)


# --------------------------------------------------------------------------- #
# Plant work, backup mode, runoff bucket, dry weight from the empty pot
# --------------------------------------------------------------------------- #
async def _ticks(hass, freezer, n, seconds=30):
    for _ in range(n):
        await _tick(hass, freezer, seconds)


async def test_plant_work_in_stages(hass, freezer, tmp_path):
    """Two pots out, back, the next two: paused all the time, the cut becomes plant weight."""
    entry, c = await _two_pots(hass, tmp_path, freezer, hour=7)  # 08:00 Berlin, lights on
    c._pot_state(0)["plant_g"] = 300.0
    c._pot_state(1)["plant_g"] = 300.0
    hass.states.async_set(WEIGHT, "2200")
    hass.states.async_set(WEIGHT2, "2200")
    await _ticks(hass, freezer, 10)
    await hass.services.async_call("button", "press", {
        "entity_id": _uid_entity(hass, entry, "button", "work_start")}, blocking=True)
    assert c.data["steering_status"] == "plant_work"
    hass.states.async_set(WEIGHT, "180")
    await _ticks(hass, freezer, 40)
    hass.states.async_set(WEIGHT, "2000")  # back, 200 g lighter, and pressed a bit
    hass.states.async_set(WEIGHT, "2100")
    await _ticks(hass, freezer, 2)
    hass.states.async_set(WEIGHT, "2000")
    await _ticks(hass, freezer, 40)        # pots without a scale are out now
    hass.states.async_set(WEIGHT2, "180")
    await _ticks(hass, freezer, 40)
    hass.states.async_set(WEIGHT2, "2100")
    await _ticks(hass, freezer, 20)
    assert c.data["steering_status"] == "plant_work" and hass.states.get(PUMP).state == "off"
    assert c.state["irrigation_shots"] == 0
    await hass.services.async_call("button", "press", {
        "entity_id": _uid_entity(hass, entry, "button", "work_done")}, blocking=True)
    await _ticks(hass, freezer, 3)
    assert c.data["steering_status"] != "plant_work"
    assert c.plant_weight(0) == pytest.approx(100, abs=20)
    assert c.plant_weight(1) == pytest.approx(200, abs=20)
    assert c.data["weight"] == pytest.approx(1900, abs=20)  # the water did not change
    assert c._pot_state(0)["recheck"] and c._day_state().catch_up


async def test_forgotten_plant_work_ends_by_itself(hass, freezer, tmp_path):
    entry, c = await _two_pots(hass, tmp_path, freezer, hour=7)
    await c.async_plant_work(True)
    c.state["auto_irrigation"] = False  # only the pause is tested here
    await _ticks(hass, freezer, 230)  # 1 h 55 min without movement
    assert c.data["steering_status"] == "plant_work"
    await _ticks(hass, freezer, 12)
    assert c.data["steering_status"] != "plant_work" and not c.state.get("work")


async def test_pot_that_never_stands_still_counts_after_15_minutes(hass, freezer, tmp_path):
    entry, c = await _two_pots(hass, tmp_path, freezer, hour=7)
    await c.async_plant_work(True)
    await c.async_plant_work(False)
    for i in range(40):  # a fan shakes the scale +-40 g
        hass.states.async_set(WEIGHT, str(1900 + (40 if i % 2 else -40)))
        await _tick(hass, freezer, 30)
    assert c.data["steering_status"] != "plant_work"


async def test_backup_mode_without_any_scale(hass, freezer, tmp_path):
    entry, c = await _two_pots(hass, tmp_path, freezer, hour=5)  # 06:00 Berlin
    on_at = c._light_window(dt_util.now())[0]
    yesterday = on_at - timedelta(days=1)
    c.state["shot_log"] = [
        {"ts": (yesterday + timedelta(hours=h)).isoformat(), "ml": 100.0, "kind": "p1"}
        for h in (1, 2, 3)
    ]
    hass.states.async_set(WEIGHT, "unavailable")
    hass.states.async_set(WEIGHT2, "unavailable")
    await _ticks(hass, freezer, 30)
    assert "scale_missing" in _keys(c) and c.data["steering_status"] == "no_weight"
    await _ticks(hass, freezer, 100)
    assert c.data["steering_status"] == "backup" and "backup_mode" in _keys(c)
    asked = []
    for _ in range(200):  # until 2 h 45 min after lights-on: two shots due
        await _tick(hass, freezer, 30)
        if c._auto_shot and (not asked or asked[-1] is not c._auto_shot):
            asked.append(c._auto_shot)
    assert c.state["backup_done"]["n"] == 2
    # the first one ran before this loop; every shot is 70 % of yesterday's 100 mL
    assert asked and all(a["ml"] == 70.0 and a["kind"] == "backup" for a in asked)
    # logged without a weight, so tomorrow has a plan as well
    assert len([s for s in c.state["shot_log"] if s.get("kind") == "backup"]) == 2


async def test_one_scale_missing_keeps_steering(hass, freezer, tmp_path):
    entry, c = await _two_pots(hass, tmp_path, freezer, hour=7)
    hass.states.async_set(WEIGHT, "unavailable")
    await _ticks(hass, freezer, 30)
    assert c.data["steering_status"] not in ("no_weight", "backup")
    assert "scale_missing" in _keys(c)


async def test_runoff_bucket(hass, freezer, tmp_path):
    entry, c = await _two_pots(hass, tmp_path, freezer, hour=7)
    await c.async_set_number("runoff_bucket_l", 16)
    c.state["bucket_ml"] = 12500.0
    await c.async_refresh()
    assert c.data["bucket_pct"] == 78 and "bucket_high" in _keys(c)
    assert "bucket_full" not in c.data["irrigation_lock_reasons"]  # an estimate never stops
    await c.async_bucket_emptied()
    assert c.data["bucket_pct"] == 0


async def test_bucket_sensor_stops_the_pump(hass, freezer, tmp_path):
    freezer.move_to(datetime(2026, 12, 8, 12, 0, tzinfo=dt_util.UTC))
    hass.states.async_set("binary_sensor.bucket", "on")
    entry = await _irrigation_entry(hass, tmp_path)
    hass.config_entries.async_update_entry(
        entry, data={**entry.data, "sensor_bucket_full": "binary_sensor.bucket"})
    c = await _start(hass, entry)
    await c.async_refresh()
    assert "bucket_full" in c.data["irrigation_lock_reasons"] and "bucket_full" in _keys(c)


async def test_dry_weight_from_empty_pot_and_substrate(hass, freezer, tmp_path):
    freezer.move_to(datetime(2026, 12, 8, 12, 0, tzinfo=dt_util.UTC))
    entry = await _irrigation_entry(hass, tmp_path)
    c = await _start(hass, entry)
    c.state.update(dry_weight=None, field_capacity=None)
    hass.states.async_set(WEIGHT, "620")
    await c.async_calibrate_empty_pot()
    await c.async_refresh()
    assert c.data["steering_status"] == "needs_calibration"  # no estimate without the substrate
    await c.async_set_number("substrate_dry_g", 340)
    assert c._pot_cal(0)[1] == 960
    hass.states.async_set(WEIGHT, "2950")
    await c.async_calibrate_field_capacity()  # "pot is full"
    assert c.state["field_capacity"] == 2950


def _events(c, *keys):
    return [e for d in c.state["diary"].values() for e in d.get("events", []) if e.get("key") in keys]


async def test_full_pot_after_plant_work_is_logged_once(hass, freezer, tmp_path):
    _entry, c = await _two_pots(hass, tmp_path, freezer)
    ps = c._pot_state(0)

    def full(weight):
        ps["shots"] = {"day": c._day_state().key, "items": [{"w_full": weight}]}
        with patch("custom_components.precision_grow.potweight.check_full",
                   side_effect=lambda st, *_: "full" if st is ps else None):
            c._track_pots()

    c._set_pot_cal(0, "fc", 1900.0)
    # the shot state must not hold the check back
    with patch.object(type(c), "_shot_settling", return_value=False), \
         patch("custom_components.precision_grow.steering.P1_INTERVAL_MIN", 0):
        ps.update(before_cut=0.0, plant_g=-160.0, recheck=True)  # a net carries the plant
        full(1900.0)  # net weight; the field capacity drops by the 160 g
        full(1740.0)
        full(1740.0)
    assert len([e for e in _events(c, "plant_cut") if e["params"]["pot"] == "Left"]) == 1
    # field capacity took it over, the panel still shows the loss
    assert c.plant_weight(0) == 0 and c.plant_growth(0) == pytest.approx(-160, abs=5)


async def test_scale_outage_is_logged_once(hass, freezer, tmp_path):
    _entry, c = await _two_pots(hass, tmp_path, freezer)
    for _ in range(2):
        hass.states.async_set(WEIGHT, "unavailable")
        await _ticks(hass, freezer, 30)
        hass.states.async_set(WEIGHT, "1900")
        await _ticks(hass, freezer, 4)   # a short return does not count
    assert len(_events(c, "scale_lost")) == 1 and not _events(c, "scale_back")
    await _ticks(hass, freezer, 60)
    assert len(_events(c, "scale_back")) == 1


async def test_pots_are_calibrated_one_by_one(hass, freezer, tmp_path):
    entry, c = await _two_pots(hass, tmp_path, freezer)
    left = (c.state["field_capacity"], c.state["dry_weight"])

    async def call(service, **data):
        await hass.services.async_call(
            DOMAIN, service, {"entry_id": entry.entry_id, **data}, blocking=True)

    hass.states.async_set(WEIGHT2, "600")
    await call("calibrate_pot", pot=2, step="empty")
    await call("set_substrate", pot=2, coco_g=300, perlite_g=40)
    hass.states.async_set(WEIGHT2, "2800")
    await call("calibrate_pot", pot=2, step="full")
    assert c._pot_cal(1)[:2] == (2800, 940)
    assert (c.state["field_capacity"], c.state["dry_weight"]) == left
    # without own values the substrate of all pots counts
    await c.async_set_number("substrate_dry_g", 500)
    assert c.substrate_mass(0) == 500 and c.substrate_mass(1) == 340
    hass.states.async_set(WEIGHT2, "unavailable")
    with pytest.raises(ServiceValidationError):
        await call("calibrate_pot", pot=2, step="full")


async def test_safety_limits_go_back_to_automatic(hass, freezer, tmp_path):
    entry, c = await _two_pots(hass, tmp_path, freezer)
    auto = c.max_shot_seconds()
    assert c.safety_overrides() == []
    await c.async_set_number("max_shot_seconds", 25)
    assert c.max_shot_seconds() == 25 and c.safety_overrides() == ["max_shot_seconds"]
    await hass.services.async_call(DOMAIN, "reset_safety_limits", {}, blocking=True)
    assert c.max_shot_seconds() == auto and c.safety_overrides() == []


async def test_options_flow_names_plants_without_scale(hass, freezer, tmp_path):
    entry, _c = await _two_pots(hass, tmp_path, freezer)

    async def step():
        r = await hass.config_entries.options.async_init(entry.entry_id)
        return await hass.config_entries.options.async_configure(
            r["flow_id"], {"next_step_id": "plants"})

    r = await step()
    assert (r["type"], r["reason"]) == ("abort", "no_plants_without_scale")
    hass.config_entries.async_update_entry(entry, data={**entry.data, "plant_count": 4})
    await hass.async_block_till_done()
    r = await step()
    r = await hass.config_entries.options.async_configure(
        r["flow_id"], {"plant3_name": "left", "plant4_name": "Haze"})
    assert r["errors"] == {"base": "duplicate_pot_name"}
    r = await hass.config_entries.options.async_configure(r["flow_id"], {"plant4_name": "Haze"})
    assert r["type"] == "create_entry"
    await hass.async_block_till_done()
    assert entry.runtime_data.runoff_names() == ["Left", "Right", "Plant 3", "Haze"]


async def test_low_tank_lock_waits_for_the_refill(hass, freezer, tmp_path):
    entry = await _irrigation_entry(hass, tmp_path)
    hass.config_entries.async_update_entry(entry, data={**entry.data, "sensor_reservoir": "sensor.tank"})
    hass.states.async_set("sensor.tank", "9")
    c = await _start(hass, entry)
    seen = []
    for level in ("9", "11", "9.8", "14", "unavailable", "40", "11"):
        hass.states.async_set("sensor.tank", level)
        await c.async_refresh()
        seen.append("reservoir_critical" in c.data["irrigation_lock_reasons"])
    assert seen == [True, True, True, True, True, False, False]


async def _flush_given(hass, c, applied_ml):
    """Run a flush up to ``applied_ml`` of its target and end it."""
    await hass.services.async_call(DOMAIN, "start_flush", {}, blocking=True)
    await hass.services.async_call(DOMAIN, "confirm_flush", {}, blocking=True)
    c.state["flush"]["applied_ml"] = applied_ml
    await hass.services.async_call(DOMAIN, "stop_flush", {}, blocking=True)
    await hass.services.async_call(DOMAIN, "confirm_flush", {}, blocking=True)
    await c.async_refresh()
    await hass.async_block_till_done()


async def test_flush_follow_up_starts_with_fresh_logs(hass, freezer, tmp_path):
    entry, c = await _flush_ready(hass, freezer, tmp_path)
    await hass.services.async_call(
        DOMAIN, "log_tank_fill", {"volume_l": 20, "ec": 2.2, "ph": 5.9}, blocking=True
    )
    high = {"ec": 5.0, "ph": 6.0}
    await hass.services.async_call(DOMAIN, "log_runoff", high, blocking=True)
    freezer.move_to(datetime(2026, 12, 9, 9, 0, tzinfo=dt_util.UTC))
    await hass.services.async_call(DOMAIN, "log_runoff", high, blocking=True)
    await c.async_refresh()
    await hass.async_block_till_done()
    recommended = _uid_entity(hass, entry, "binary_sensor", "flush_recommended")
    assert hass.states.get(recommended).state == "on"
    await _tick(hass, freezer, 60)
    await _flush_given(hass, c, 500)  # exactly half of 1000 mL
    assert hass.states.get(recommended).state == "off"
    assert c.data["flush_check"]["step"] == "measure_direct"
    status = _uid_entity(hass, entry, "sensor", "flush_status")
    assert hass.states.get(status).attributes["check"]["step"] == "measure_direct"
    freezer.tick(timedelta(minutes=5))
    await hass.services.async_call(DOMAIN, "log_runoff", {"ec": 4.5, "ph": 6.0}, blocking=True)
    await c.async_refresh()
    await hass.async_block_till_done()
    assert c.data["flush_check"]["step"] == "direct_high"
    assert c._steering_logs() == []
    assert hass.states.get(recommended).state == "off"


async def test_short_flush_has_no_follow_up(hass, freezer, tmp_path):
    _entry, c = await _flush_ready(hass, freezer, tmp_path)
    await _flush_given(hass, c, 499)
    assert c.state.get("flush_check") is None and c.data["flush_check"] is None


async def test_flush_follow_up_reminds_once_next_day(hass, freezer, tmp_path):
    _entry, c = await _flush_ready(hass, freezer, tmp_path)
    await _flush_given(hass, c, 1000)
    sent = []
    c._notify = lambda message, title, notification_id, push_cooldown_s=0, push=True: sent.append(title)
    freezer.move_to(
        datetime.fromisoformat(c.state["flush_check"]["next_from"]) + timedelta(hours=3)
    )
    data = {"p_phase": "P1"}
    c._compute_flush_check(data)
    assert data["flush_check"]["step"] == "measure_next" and not sent
    c._compute_flush_check({"p_phase": "P2"})
    c._compute_flush_check({"p_phase": "P2"})
    assert len([t for t in sent if "after the flush" in t]) == 1


async def _bucket(c, ml):
    c.state.setdefault("numbers", {})["runoff_bucket_l"] = 16
    c.state["bucket_ml"] = float(ml)
    await c.async_refresh()
    await c.hass.async_block_till_done()


async def test_bucket_pushes_once_per_level(hass, freezer, tmp_path):
    _entry, c = await _flush_ready(hass, freezer, tmp_path)
    sent = []
    c._notify = lambda message, title, notification_id, push_cooldown_s=0, push=True: sent.append((title, message))

    def pushes():
        return [t for t, m in sent if "bucket" in (t + m).lower()]

    for ml, count, key in ((12000, 1, "bucket_high"), (13600, 2, "bucket_critical"),
                           (15200, 3, "bucket_full")):
        await _bucket(c, ml)
        await _bucket(c, ml + 50)
        assert len(pushes()) == count, sent
        assert key in [a.get("key") for a in c.data["alerts"]]
    await c.async_bucket_emptied()
    await hass.async_block_till_done()
    assert c.state["bucket_level"] == 0 and not c.data["bucket_full"]
    await _bucket(c, 12000)
    assert len(pushes()) == 4


async def test_full_bucket_only_lets_emergency_shots_run(hass, freezer, tmp_path):
    _entry, c = await _flush_ready(hass, freezer, tmp_path)
    await c.async_set_auto_irrigation(True)
    await _bucket(c, 15360)  # 96 %
    assert c.data["irrigation_lock_reasons"] == ["bucket_full"]
    for kind in ("p1", "p2"):
        c._pending_shot = {"ml": 60, "kind": kind}
        await c._async_auto_irrigate(c.data)
        await hass.async_block_till_done()
        assert hass.states.get(PUMP).state == "off"
    # a second lock stops the emergency shot as well
    c.state["irrigation_enabled"] = False
    await c.async_refresh()
    c._pending_shot = {"ml": 60, "kind": "emergency"}
    await c._async_auto_irrigate(c.data)
    await hass.async_block_till_done()
    assert hass.states.get(PUMP).state == "off"
    c.state["irrigation_enabled"] = True
    await c.async_refresh()
    await hass.async_block_till_done()
    c._pending_shot = {"ml": 60, "kind": "emergency"}
    await c._async_auto_irrigate(c.data)
    await hass.async_block_till_done()
    assert hass.states.get(PUMP).state == "on"  # the pump guard lets it run
    assert c.state.get("irrigation_forced_off", 0) == 0


async def test_flush_refused_with_a_full_bucket(hass, freezer, tmp_path):
    _entry, c = await _flush_ready(hass, freezer, tmp_path)
    await _bucket(c, 15360)
    with pytest.raises(ServiceValidationError):
        await hass.services.async_call(DOMAIN, "start_flush", {}, blocking=True)
    assert c.flush_waiting() is None


async def test_tank_measured_and_topped_up(hass, freezer, tmp_path):
    _entry, c = await _flush_ready(hass, freezer, tmp_path)
    c.state["reservoir_lock"] = True
    await hass.services.async_call(
        DOMAIN, "log_tank_fill", {"added_l": 0, "ec": 2.35, "ph": 5.9}, blocking=True
    )
    await hass.async_block_till_done()
    assert c.state["reservoir_lock"] is True
    day = c.state["diary"][dt_util.now().date().isoformat()]
    assert day["events"][-1]["key"] == "tank_measured"
    assert c.state["tank_log"][-1]["volume_l"] > 0
    await c.async_refresh()
    assert c.data["feed_ec_target"]["target_ec"] == pytest.approx(2.35)
    await hass.services.async_call(
        DOMAIN, "log_tank_fill", {"added_l": 5, "ec": 2.4, "ph": 5.9}, blocking=True
    )
    await hass.async_block_till_done()
    assert c.state["reservoir_lock"] is False
    assert day["events"][-1]["key"] == "tank_fill"
    assert day["events"][-1]["params"]["added_l"] == 5


# --------------------------------------------------------------------------- #
# Guided repotting
# --------------------------------------------------------------------------- #
async def _service(hass, name, entry, **data):
    await hass.services.async_call(
        DOMAIN, name, {"entry_id": entry.entry_id, **data}, blocking=True)


async def _repot_ready(hass, freezer, tmp_path):
    """Two pots, 300 g and 200 g of plant, 100 g coco + 50 g perlite in the old substrate."""
    entry, c = await _two_pots(hass, tmp_path, freezer, hour=7)
    for i, plant in enumerate((300.0, 200.0)):
        c._pot_state(i).update(plant_g=plant, plant_base=0.0, coco_g=100.0, perlite_g=50.0)
    await _service(hass, "repot", entry, action="start")
    return entry, c


async def _new_substrate_and_empty(hass, freezer, entry, weight_entity, pot):
    hass.states.async_set(weight_entity, "400")  # new pot, saucer and feet
    await _ticks(hass, freezer, 2)
    await _service(hass, "calibrate_pot", entry, pot=pot, step="empty")
    await _service(hass, "set_substrate", entry, pot=pot, coco_g=600, perlite_g=200)


async def _full(hass, freezer, entry, weight_entity, pot, weight):
    hass.states.async_set(weight_entity, str(weight))
    await _ticks(hass, freezer, 2)
    await _service(hass, "calibrate_pot", entry, pot=pot, step="full")


async def test_repot_full_flow(hass, freezer, tmp_path):
    entry, c = await _repot_ready(hass, freezer, tmp_path)
    assert c.data["steering_status"] == "repot" and c.data["irrigation_lock_reasons"] == ["repot"]
    with pytest.raises(ServiceValidationError):
        await _service(hass, "repot", entry, action="start")
    with pytest.raises(ServiceValidationError):  # size is missing
        await _service(hass, "repot", entry, action="finish")
    await _service(hass, "repot", entry, action="size", container_size_ml=11000)
    assert c.pot_ml() == 11000 and c.state["repot"]["size"]
    with pytest.raises(ServiceValidationError):  # empty pot and substrate first
        await _service(hass, "calibrate_pot", entry, pot=1, step="full")
    for pot, scale in ((1, WEIGHT), (2, WEIGHT2)):
        assert c.repot_missing() == ["Left", "Right"][pot - 1:]
        with pytest.raises(ServiceValidationError):
            await _service(hass, "repot", entry, action="finish")
        await _new_substrate_and_empty(hass, freezer, entry, scale, pot)
        await _full(hass, freezer, entry, scale, pot, 4000)
    # old substrate (150 g) moves along, the plant is known from the old pot
    assert c._pot_state(0)["coco_g"] == 700 and c._pot_state(0)["perlite_g"] == 250
    assert c._base_dry(0) == pytest.approx(400 + 950)
    assert c.state["field_capacity"] == pytest.approx(3700)
    assert c._pot_state(1)["w_fc"] == pytest.approx(3800)
    await _service(hass, "repot", entry, action="finish")
    await _ticks(hass, freezer, 2)
    assert not c.state.get("repot") and c.data["steering_status"] != "repot"
    assert c.state["veg_first_dryback_pending"] is True
    events = c.state["diary"][dt_util.now().date().isoformat()]["events"]
    assert next(e for e in events if e.get("key") == "repotted")["params"] == {"l": 11.0}


async def test_repot_cancel_only_before_the_first_weighing(hass, freezer, tmp_path):
    entry, c = await _repot_ready(hass, freezer, tmp_path)
    old = c.pot_ml()
    await _service(hass, "repot", entry, action="size", container_size_ml=11000)
    await _service(hass, "repot", entry, action="cancel")
    await _ticks(hass, freezer, 2)
    assert not c.state.get("repot") and c.pot_ml() == old
    assert "repot" not in c.data["irrigation_lock_reasons"]
    await _service(hass, "repot", entry, action="start")
    hass.states.async_set(WEIGHT, "400")
    await _service(hass, "calibrate_pot", entry, pot=1, step="empty")
    with pytest.raises(ServiceValidationError):
        await _service(hass, "repot", entry, action="cancel")
    assert c.state["repot"]


async def test_repot_survives_a_restart(hass, freezer, tmp_path):
    entry, c = await _repot_ready(hass, freezer, tmp_path)
    await _service(hass, "repot", entry, action="size", container_size_ml=11000)
    await _new_substrate_and_empty(hass, freezer, entry, WEIGHT, 1)
    before = c.state["repot"]
    await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done()
    c = entry.runtime_data
    await c.async_refresh()
    assert c.state["repot"]["pots"] == before["pots"] and c.state["repot"]["size"]
    assert c.pot_ml() == 11000 and c.data["steering_status"] == "repot"
    assert hass.states.get(PUMP).state == "off"
    await _full(hass, freezer, entry, WEIGHT, 1, 4000)
    assert c.state["field_capacity"] == pytest.approx(3700)


async def test_repot_reminds_every_two_hours(hass, freezer, tmp_path):
    entry, c = await _repot_ready(hass, freezer, tmp_path)
    with patch.object(c, "_notify", wraps=c._notify) as notify:
        def reminders():
            return sum(k.kwargs.get("notification_id") == f"pg_repot_{entry.entry_id}"
                       for k in notify.call_args_list)

        for _ in range(23):  # 1 h 55 min
            await _tick(hass, freezer, 300)
            await c.async_refresh()
        assert reminders() == 0
        for _ in range(2):
            await _tick(hass, freezer, 300)
            await c.async_refresh()
        assert reminders() == 1
        for _ in range(24):
            await _tick(hass, freezer, 300)
            await c.async_refresh()
        assert reminders() == 2


async def test_repot_with_an_unavailable_scale(hass, freezer, tmp_path):
    entry, c = await _repot_ready(hass, freezer, tmp_path)
    await _service(hass, "repot", entry, action="size", container_size_ml=11000)
    hass.states.async_set(WEIGHT2, "unavailable")
    await c.async_refresh()
    assert c.repot_missing() == ["Left"]
    with pytest.raises(ServiceValidationError):
        await _service(hass, "calibrate_pot", entry, pot=2, step="empty")
    await _new_substrate_and_empty(hass, freezer, entry, WEIGHT, 1)
    await _full(hass, freezer, entry, WEIGHT, 1, 4000)
    await _service(hass, "repot", entry, action="finish")  # the silent scale does not block
    assert not c.state.get("repot")
    # but the old values are gone, otherwise the heavier new pot would look wet
    hass.states.async_set(WEIGHT2, "4200")
    await c.async_refresh()
    assert c._pot_cal(1) == (None, None)
    assert c._pot_cal(0)[0] is not None


async def test_repot_pot_is_full_twice(hass, freezer, tmp_path):
    entry, c = await _repot_ready(hass, freezer, tmp_path)
    await _new_substrate_and_empty(hass, freezer, entry, WEIGHT, 1)
    await _full(hass, freezer, entry, WEIGHT, 1, 4000)
    await _service(hass, "calibrate_pot", entry, pot=1, step="full")
    assert c.state["field_capacity"] == pytest.approx(3700)  # plant taken off once
    assert c.plant_weight(0) == pytest.approx(300)
    await _full(hass, freezer, entry, WEIGHT, 1, 4100)  # watered again
    assert c.state["field_capacity"] == pytest.approx(3800)


# --------------------------------------------------------------------------- #
# Light and circulation after a power cut
# --------------------------------------------------------------------------- #
LAMP, FILTER = "input_boolean.lamp", "input_boolean.filter"


async def _light_entry(hass, tmp_path):
    await hass.config.async_set_time_zone("Europe/Berlin")
    assert await async_setup_component(hass, "homeassistant", {})
    assert await async_setup_component(
        hass, "input_boolean", {"input_boolean": {"lamp": None, "filter": None}}
    )
    _states(hass)
    entry = MockConfigEntry(
        domain=DOMAIN, version=2, title="Light Grow",
        data=_base_data(
            media_path=str(tmp_path), device_light=LAMP, device_circulation=FILTER,
            **{"lights_on": "20:00:00", "photoperiod_hours": 12},
        ),
    )
    await _setup(hass, entry)
    return entry, entry.runtime_data


async def _half_minutes(hass, freezer, count):
    for _ in range(count):
        await _tick(hass, freezer, 30)


def _alert_keys(c):
    return {a["key"] for a in c._collect_alerts(c.data)[1]}


async def test_light_and_circulation_return_after_power_cut(hass, freezer, tmp_path):
    # 01:00 Berlin: inside a light period that runs over midnight (20:00-08:00)
    freezer.move_to(datetime(2026, 12, 8, 0, 0, tzinfo=dt_util.UTC))
    entry, c = await _light_entry(hass, tmp_path)
    await _half_minutes(hass, freezer, 3)
    assert hass.states.get(FILTER).state == "on"  # mapped = runs all the time
    assert hass.states.get(LAMP).state == "off"  # light automation is off by default
    await hass.services.async_call(
        "switch", "turn_on", {"entity_id": _entity(hass, entry, "light_automation")},
        blocking=True,
    )
    await _half_minutes(hass, freezer, 3)
    assert hass.states.get(LAMP).state == "on"
    # power cut: unreachable, then both plugs come back switched off
    for state in ("unavailable", "off"):
        hass.states.async_set(LAMP, state)
        hass.states.async_set(FILTER, state)
        if state == "unavailable":
            await _half_minutes(hass, freezer, 3)
            assert hass.states.get(LAMP).state == "unavailable"
    await hass.services.async_call("input_boolean", "turn_off", {"entity_id": [LAMP, FILTER]}, blocking=True)
    await _half_minutes(hass, freezer, 4)
    assert hass.states.get(LAMP).state == "on"
    assert hass.states.get(FILTER).state == "on"
    # end of the light period: off, the filter keeps running
    freezer.move_to(datetime(2026, 12, 8, 7, 5, tzinfo=dt_util.UTC))
    await _half_minutes(hass, freezer, 3)
    assert hass.states.get(LAMP).state == "off"
    assert hass.states.get(FILTER).state == "on"


async def test_light_alarm_only_inside_the_light_period(hass, freezer, tmp_path):
    freezer.move_to(datetime(2026, 12, 8, 0, 0, tzinfo=dt_util.UTC))
    _entry, c = await _light_entry(hass, tmp_path)
    await _half_minutes(hass, freezer, 4)
    assert "light_not_on" not in _alert_keys(c)  # held back for 10 minutes
    await _half_minutes(hass, freezer, 20)
    assert "light_not_on" in _alert_keys(c)
    assert "circulation_off" not in _alert_keys(c)
    freezer.move_to(datetime(2026, 12, 8, 9, 0, tzinfo=dt_util.UTC))  # 10:00, dark
    await _half_minutes(hass, freezer, 24)
    assert "light_not_on" not in _alert_keys(c)


async def test_drying_stays_dark(hass, freezer, tmp_path):
    freezer.move_to(datetime(2026, 12, 8, 0, 0, tzinfo=dt_util.UTC))
    _entry, c = await _light_entry(hass, tmp_path)
    await c.async_set_light_automation(True)
    await c.async_set_phase("drying")
    await _half_minutes(hass, freezer, 24)
    assert hass.states.get(LAMP).state == "off"
    assert hass.states.get(FILTER).state == "on"
    assert "light_not_on" not in _alert_keys(c)


async def test_pump_never_runs_longer_than_the_hard_limit(hass, freezer, tmp_path):
    _entry, c = await _two_pots(hass, tmp_path, freezer)
    for value, expected in ((600, 290), (0, 290), (120, 120)):
        c.state.setdefault("numbers", {})["max_shot_seconds"] = value
        assert c.max_shot_seconds() == expected


# ------------------------------------------------------------- daily report #

async def _report_entry(hass, tmp_path, **options):
    await hass.config.async_set_time_zone("Europe/Berlin")
    hass.config.language = "de"
    _states(hass, weight=2000.0)
    entry = MockConfigEntry(
        domain=DOMAIN, version=2, title="Rep Grow", options=options,
        data=_base_data(media_path=str(tmp_path), sensor_temp="sensor.temp",
                        sensor_humidity="sensor.rh"))
    hass.config.allowlist_external_dirs = {str(tmp_path)}
    await _setup(hass, entry)
    return entry


async def test_daily_report_at_lights_off(hass, freezer, tmp_path, monkeypatch):
    """Night + day become one report: stored, pushed with a link, written as HTML."""
    from custom_components.precision_grow.coordinator import PrecisionGrowCoordinator

    monkeypatch.setattr(PrecisionGrowCoordinator, "_safe_media_root", lambda self: str(tmp_path))
    calls = []
    hass.services.async_register("notify", "mobile_app_phone", lambda call: calls.append(call.data))
    app = MockConfigEntry(domain="mobile_app", title="Phone", data={"device_name": "Phone"})
    app.add_to_hass(hass)
    er.async_get(hass).async_get_or_create(
        "notify", "mobile_app", "abc", suggested_object_id="my_phone", config_entry=app)

    freezer.move_to(datetime(2026, 12, 8, 11, 0, tzinfo=dt_util.UTC))  # noon in Berlin
    entry = await _report_entry(hass, tmp_path, notify_target="notify.my_phone")
    c = entry.runtime_data
    _, off_at = c._light_window(dt_util.now())
    assert c.reports == [] and c.state["report"]["key"] == "2026-12-08"
    while dt_util.now() < off_at - timedelta(minutes=5):
        await _tick(hass, freezer, 300)
    assert c.reports == [] and not calls
    for _ in range(4):
        await _tick(hass, freezer, 150)
    await hass.async_block_till_done(wait_background_tasks=True)

    assert [r["date"] for r in c.reports] == ["2026-12-08"]
    report = c.reports[0]
    assert report["partial"]  # the grow was set up at noon
    assert report["climate"]["temp"]["day"]["avg"] == 24.0
    assert report["phase"] and report["saved"] is True
    assert c.state["report"]["key"] == "2026-12-09"
    page = Path(entry.runtime_data.storage.path) / "reports" / "2026-12-08.html"
    assert "Tagesbericht 08.12.2026" in page.read_text("utf-8")
    assert len(calls) == 1
    assert calls[0]["data"]["clickAction"] == f"/precision-grow?tab=reports&grow={entry.entry_id}"
    assert len(calls[0]["message"].splitlines()) == 3

    # a reload keeps the reports and does not send the same one again
    assert await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done()
    await _tick(hass, freezer, 60)
    assert len(entry.runtime_data.reports) == 1 and len(calls) == 1


async def test_daily_report_push_off_and_storage_away(hass, freezer, tmp_path, monkeypatch):
    from custom_components.precision_grow.coordinator import PrecisionGrowCoordinator

    blocked = tmp_path / "file"
    blocked.write_text("not a folder")
    root = {"path": str(blocked)}
    monkeypatch.setattr(PrecisionGrowCoordinator, "_safe_media_root", lambda self: root["path"])
    calls = []
    hass.services.async_register("notify", "plain", lambda call: calls.append(call.data))
    freezer.move_to(datetime(2026, 12, 8, 11, 0, tzinfo=dt_util.UTC))
    entry = await _report_entry(hass, tmp_path, notify_target="notify.plain", report_push=False)
    c = entry.runtime_data
    _, off_at = c._light_window(dt_util.now())
    # HA was away over lights-off: the report still comes and ends at lights-off
    freezer.move_to(off_at + timedelta(hours=2))
    await _tick(hass, freezer, 60)
    await hass.async_block_till_done(wait_background_tasks=True)
    assert len(c.reports) == 1 and c.reports[0]["saved"] is False
    assert not [call for call in calls if "Tagesbericht" in call["title"]]
    assert datetime.fromisoformat(c.reports[0]["end"]) == off_at
    # storage is back: the missing file follows
    root["path"] = str(tmp_path)
    entry.runtime_data._storage = None  # as after changing the option
    await c._async_store_reports()
    assert c.reports[0]["saved"] is True
    assert (Path(entry.runtime_data.storage.path) / "reports" / "2026-12-08.html").exists()


# ------------------------------------------------------- faults of the pump #

RELAY = "relay.pump"


async def _faulty_pump(hass, tmp_path, freezer, hour=11):
    """Pump behind a fake plug: ``plug`` says which commands get lost."""
    freezer.move_to(datetime(2026, 12, 8, hour, 0, tzinfo=dt_util.UTC))
    await hass.config.async_set_time_zone("Europe/Berlin")
    assert await async_setup_component(hass, "homeassistant", {})
    plug = {"lost": set(), "commands": [], "push": []}

    async def switch(call):
        plug["commands"].append(call.service)
        if call.service not in plug["lost"]:
            hass.states.async_set(RELAY, "on" if call.service == "turn_on" else "off")

    for name in ("turn_on", "turn_off"):
        hass.services.async_register("relay", name, switch)
    hass.services.async_register("notify", "phone", lambda call: plug["push"].append(call.data["message"]))
    hass.states.async_set(RELAY, "off")
    _states(hass, weight=1500.0)
    entry = MockConfigEntry(
        domain=DOMAIN, version=2, title="Fault Grow", options={"notify_target": "notify.phone"},
        data=_base_data(media_path=str(tmp_path), device_pump=RELAY))
    entry.add_to_hass(hass)
    c = await _start(hass, entry)
    return c, plug


async def test_lost_off_command_is_repeated(hass, freezer, tmp_path):
    c, plug = await _faulty_pump(hass, tmp_path, freezer)
    plug["lost"] = {"turn_off"}
    hass.states.async_set(RELAY, "on")
    await hass.async_block_till_done()
    for _ in range(int(c.max_shot_seconds() / 30) + 4):
        await _tick(hass, freezer, 30)
    assert plug["commands"].count("turn_off") >= 3
    assert "pump_stuck_on" in _keys(c)
    assert any("does not switch off" in m for m in plug["push"])
    plug["lost"] = set()
    for _ in range(2):
        await _tick(hass, freezer, 30)
    assert hass.states.get(RELAY).state == "off"
    await _tick(hass, freezer, 30)
    assert "pump_stuck_on" not in _keys(c)


async def test_pump_back_from_a_lost_connection_is_switched_off(hass, freezer, tmp_path):
    c, plug = await _faulty_pump(hass, tmp_path, freezer)
    for state in ("on", "unavailable", "on"):
        hass.states.async_set(RELAY, state)
        await hass.async_block_till_done()
    assert hass.states.get(RELAY).state == "off"


@pytest.mark.parametrize("first", ["on", "unavailable"])
async def test_pump_running_across_a_restart(hass, freezer, tmp_path, first):
    c, plug = await _faulty_pump(hass, tmp_path, freezer)
    entry = c.entry
    assert await hass.config_entries.async_unload(entry.entry_id)
    await hass.async_block_till_done()
    plug["commands"].clear()
    plug["lost"] = {"turn_off"}  # the first command gets lost
    hass.states.async_set(RELAY, first)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    c = entry.runtime_data
    hass.states.async_set(RELAY, "on")  # a late plug reports in
    await hass.async_block_till_done()
    assert plug["commands"] == ["turn_off"]
    plug["lost"] = set()
    await _tick(hass, freezer, 30)
    assert hass.states.get(RELAY).state == "off"
    # afterwards a start is not blocked
    await _tick(hass, freezer, 30)
    hass.states.async_set(RELAY, "on")
    await hass.async_block_till_done()
    assert hass.states.get(RELAY).state == "on"


async def test_start_that_never_happens_does_not_block_later_shots(hass, freezer, tmp_path):
    c, plug = await _faulty_pump(hass, tmp_path, freezer)
    plug["lost"] = {"turn_on"}
    await c.async_set_auto_irrigation(True)
    hass.states.async_set(WEIGHT, "1200")  # 80 % dryback: emergency
    for _ in range(40):
        await _tick(hass, freezer, 30)
    assert plug["commands"].count("turn_on") >= 2
    assert "pump_no_start" in _keys(c)
    plug["lost"] = set()
    for _ in range(40):
        await _tick(hass, freezer, 30)
        if c.state["irrigation_shots"]:
            break
    assert c.state["irrigation_shots"] >= 1
    await _tick(hass, freezer, 30)
    assert "pump_no_start" not in _keys(c)


async def test_every_critical_alert_is_pushed(hass, freezer, tmp_path):
    c, plug = await _faulty_pump(hass, tmp_path, freezer)
    one = {"severity": "critical", "key": "light_not_on", "message": "Light", "params": {}}
    two = {"severity": "critical", "key": "wilting", "message": "Wilting", "params": {}}
    plug["push"].clear()
    c.state["alerts_pushed"], c.state["last_alert_level"] = {}, "ok"
    c._maybe_escalate_alerts("critical", [one])
    c._maybe_escalate_alerts("critical", [one])
    c._maybe_escalate_alerts("critical", [one, two])
    await hass.async_block_till_done()
    assert len(plug["push"]) == 2 and plug["push"][1].startswith("[CRITICAL] Wilting")
    # a flapping alert does not push again at once
    c._maybe_escalate_alerts("critical", [one])
    c._maybe_escalate_alerts("critical", [one, two])
    await hass.async_block_till_done()
    assert len(plug["push"]) == 2


async def test_flapping_alerts_do_not_flood_the_phone(hass, freezer, tmp_path):
    c, plug = await _faulty_pump(hass, tmp_path, freezer)
    sensor = {"severity": "critical", "key": "climate_sensor_error", "message": "S", "params": {}}
    vpd = {"severity": "warning", "key": "vpd_high", "message": "VPD high", "params": {}}
    note = {"severity": "info", "key": "flower_switch_due", "message": "12/12", "params": {}}
    escalate = c._maybe_escalate_alerts
    c._maybe_escalate_alerts = lambda *_: None  # keep the coordinator's own refresh out

    async def step(minutes, level, *alerts):
        freezer.tick(timedelta(minutes=minutes))
        escalate(level, list(alerts))
        await hass.async_block_till_done()
        return len(plug["push"])

    def reset():
        plug["push"].clear()
        c.state["alerts_pushed"], c.state["last_alert_level"] = {}, "ok"

    def banner():
        return hass.data["persistent_notification"][f"pg_alerts_{c.entry.entry_id}"]["message"]

    # short critical alert every 40 min: one push in two hours, no "all clear"
    reset()
    assert await step(0, "critical", sensor) == 1
    assert await step(1, "ok") == 1 and banner().startswith("All clear")
    assert await step(39, "critical", sensor) == 1 and banner() == "[CRITICAL] S"
    assert await step(1, "ok") == 1 and banner().startswith("All clear")
    assert await step(80, "critical", sensor) == 2
    assert await step(1, "ok") == 2

    # a lasting one is cleared by a push, and then reported again sooner
    reset()
    assert await step(0, "critical", sensor) == 1
    assert await step(15, "info", note) == 2 and plug["push"][-1].startswith("All clear")
    assert await step(5, "critical", sensor) == 2
    assert await step(11, "critical", sensor) == 3

    # back after a short one and this time it stays: told after 10 min, not after two hours
    reset()
    assert await step(0, "critical", sensor) == 1
    assert await step(1, "ok") == 1
    assert await step(39, "critical", sensor) == 1
    assert await step(9, "critical", sensor) == 1
    assert await step(1, "critical", sensor) == 2
    assert await step(60, "critical", sensor) == 2  # stands on: no repeat
    assert await step(1, "ok") == 3 and plug["push"][-1].startswith("All clear")

    # on for 12 min, off for 1 min: never twice within 30 min
    reset()
    told, minute = [], 0
    for _ in range(10):
        for wait, level, alerts in ((1, "critical", [sensor]), (12, "critical", [sensor]), (1, "ok", [])):
            before = len(plug["push"])
            minute += wait
            if await step(wait, level, *alerts) > before and level == "critical":
                told.append(minute)
    assert len(told) >= 3 and all(b - a >= 30 for a, b in zip(told, told[1:]))

    # measured value off target: once in two hours, never an "all clear"
    reset()
    assert await step(0, "warning", vpd) == 1
    assert await step(20, "ok") == 1
    assert await step(30, "warning", vpd) == 1
    assert await step(20, "ok") == 1
    assert await step(60, "warning", vpd) == 2


async def test_emergency_shot_beyond_the_shots_per_day(hass, freezer, tmp_path):
    c, plug = await _faulty_pump(hass, tmp_path, freezer)
    hass.states.async_set(WEIGHT, "1200")
    c.state["irrigation_shots"] = 99
    await c.async_set_auto_irrigation(True)
    for _ in range(12):
        await _tick(hass, freezer, 30)
    assert "daily_shot_cap" in c.data["irrigation_lock_reasons"]
    assert plug["commands"].count("turn_on") == 1 and c.state["irrigation_forced_off"] == 0


@pytest.mark.parametrize("over_min,runs", [(1, True), (14.5, True), (15, False)])
async def test_emergency_reserve_beyond_the_pump_time(hass, freezer, tmp_path, over_min, runs):
    c, plug = await _faulty_pump(hass, tmp_path, freezer)
    hass.states.async_set(WEIGHT, "1200")
    start = (c.max_daily_runtime_min() + over_min) * 60
    c.state["irrigation_runtime_s"] = start
    await c.async_set_auto_irrigation(True)
    for _ in range(72):  # small steps: the off timer must not wait for the next tick
        await _tick(hass, freezer, 5)
    assert "daily_runtime_cap" in c.data["irrigation_lock_reasons"]
    assert ("turn_on" in plug["commands"]) is runs
    assert c.state["irrigation_runtime_s"] <= (c.max_daily_runtime_min() + 15) * 60 + 10
    if runs:
        keys = {"emergency_reserve", "emergency_reserve_empty"} & set(_keys(c))
        assert len(keys) == 1
        assert any("reserve" in m for m in plug["push"])


async def test_reserve_is_for_emergency_shots_only(hass, freezer, tmp_path):
    c, plug = await _faulty_pump(hass, tmp_path, freezer)
    hass.states.async_set(WEIGHT, "1500")  # 50 % dryback: P1, no emergency
    c.state["irrigation_runtime_s"] = (c.max_daily_runtime_min() + 1) * 60
    await c.async_set_auto_irrigation(True)
    for _ in range(12):
        await _tick(hass, freezer, 30)
    assert "turn_on" not in plug["commands"]


# --------------------------------------------------- German warning pushes #
def _record_pushes(c):
    sent = []
    c._notify = lambda message, title, notification_id, push_cooldown_s=0, push=True: sent.append(
        (title, message)
    )
    return sent


async def test_german_alerts_and_all_clear(hass, freezer, tmp_path):
    hass.config.language = "de"
    _entry, c = await _flush_ready(hass, freezer, tmp_path)
    escalate = c._maybe_escalate_alerts
    c._maybe_escalate_alerts = lambda *_: None  # keep the coordinator's own refresh out
    sent = _record_pushes(c)
    c.state["alerts_pushed"], c.state["last_alert_level"] = {}, "ok"
    locked = {
        "severity": "critical", "key": "irrigation_locked",
        "message": "Irrigation locked (reservoir_empty)",
        "params": {"reasons": ["reservoir_empty"]},
    }
    unknown = {"severity": "warning", "key": "not_translated", "message": "Raw", "params": {}}
    escalate("critical", [locked, unknown])
    escalate("ok", [])
    assert sent == [
        (
            "Irr Grow: kritische Warnungen (2)",
            "[KRITISCH] Bewässerung gesperrt (Tank leer (Schwimmer))\n[WARNUNG] Raw",
        ),
        ("Irr Grow: Entwarnung", "Entwarnung: keine aktiven Warnungen mehr."),
    ]


async def test_german_pump_locked_push_translates_reasons(hass, freezer, tmp_path):
    hass.config.language = "de"
    _entry, c = await _flush_ready(hass, freezer, tmp_path)
    sent = _record_pushes(c)
    c._irrigation_lock_reasons = lambda data: ["reservoir_empty", "kill_switch"]
    await c.async_refresh()
    hass.states.async_set(PUMP, "on")
    await hass.async_block_till_done()
    assert (
        "Irr Grow: Bewässerung gesperrt",
        "Pumpenstart blockiert (Tank leer (Schwimmer), ausgeschaltet). "
        "Prüf die Sicherheitseinstellungen der Bewässerung.",
    ) in sent


async def test_german_bucket_push(hass, freezer, tmp_path):
    hass.config.language = "de-DE"
    _entry, c = await _flush_ready(hass, freezer, tmp_path)
    sent = _record_pushes(c)
    await _bucket(c, 12000)
    assert (
        "Irr Grow: Abflusseimer 75 %",
        "Der Abflusseimer ist etwa 75 % voll. Leere ihn bald. Drück danach „Eimer geleert“.",
    ) in sent
