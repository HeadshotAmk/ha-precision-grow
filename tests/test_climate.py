"""Climate automation core (climate.py) without a Home Assistant install."""
from __future__ import annotations

from datetime import datetime, timedelta
import importlib.util
import sys
from pathlib import Path

import pytest

_PKG = Path(__file__).parents[1] / "custom_components" / "precision_grow"


def _load(name: str, file: str):
    spec = importlib.util.spec_from_file_location(name, _PKG / file)
    mod = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = mod  # dataclasses look the module up
    spec.loader.exec_module(mod)
    return mod


cl = _load("pg_climate", "climate.py")
const = _load("pg_const_climate", "const.py")
st = _load("pg_steering_climate", "steering.py")

NOW = datetime(2026, 12, 8, 12, 0)
LONG_AGO = NOW - timedelta(hours=2)
BULK = const.PHASE_TARGETS["bulk"]      # temp 23.8-26.6, rh 60-70, vpd 1.0-1.2
STRETCH = const.PHASE_TARGETS["stretch"]


def dev(on=False, since=LONG_AGO, available=True):
    return cl.Device(available=available, on=on, since=since)


def run(temp, rh, vpd=None, devices=None, memory=None, night=False, phase=BULK,
        now=NOW, sensor_at=None, cfg=None, tank_empty=False):
    if vpd is None and temp is not None and rh is not None:
        vpd = vpd_of(temp, rh)
    return cl.decide(
        now, phase, night, temp, rh, vpd, sensor_at or now,
        devices if devices is not None else {}, memory, cfg or cl.ClimateConfig(), tank_empty,
    )


def vpd_of(temp, rh):
    return const.calculate_vpd(temp, rh)


def on(d, name):
    return d.commands[name].on


# --------------------------------------------------------------------------- #
# Targets / night drop
# --------------------------------------------------------------------------- #
@pytest.mark.parametrize("phase,drop", [
    ("seedling", 0.0), ("clone", 0.0), ("veg", 0.0), ("stretch", 0.0),
    ("bulk", 6.0), ("ripen", 6.0), ("drying", 0.0),
])
def test_night_drop_per_phase(phase, drop):
    pt = const.PHASE_TARGETS[phase]
    assert cl.night_drop(pt) == drop
    tg = cl.active_targets(pt, night=True)
    assert tg.temp == (round(pt["temp_day"][0] - drop, 1), round(pt["temp_day"][1] - drop, 1))
    assert tg.rh == tuple(pt["rh_night"])


def test_night_drop_override_and_default():
    assert cl.night_drop(BULK, 3.0) == 3.0
    assert cl.night_drop(BULK, -1) == 6.0      # -1 = phase default
    assert cl.night_drop(BULK, None) == 6.0
    assert cl.night_drop(STRETCH, 2.0) == 2.0


def test_night_rh_bands_drier_from_bulk():
    for phase in ("bulk", "ripen"):
        pt = const.PHASE_TARGETS[phase]
        assert pt["rh_night"][1] < pt["rh"][1]
    assert const.PHASE_TARGETS["veg"]["rh_night"] == const.PHASE_TARGETS["veg"]["rh"]


def test_day_targets_and_heater_target_centre():
    tg = cl.active_targets(BULK, night=False)
    assert tg.temp == (23.8, 26.6) and tg.rh == (60.0, 70.0)
    assert tg.heater_target == pytest.approx(25.2)


# --------------------------------------------------------------------------- #
# Dead band / hysteresis
# --------------------------------------------------------------------------- #
def test_heater_hysteresis_on_at_edge_off_at_centre():
    devices = {"heater": dev()}
    d = run(23.5, 65, devices=devices)
    assert on(d, "heater") is True and d.status == "heating"
    # still below the centre: keeps heating (latched), no flapping inside the band
    d2 = run(24.5, 65, devices={"heater": dev(on=True)}, memory=d.memory)
    assert on(d2, "heater") is True
    # at the centre: off
    d3 = run(25.3, 65, devices={"heater": dev(on=True)}, memory=d2.memory)
    assert on(d3, "heater") is False and d3.status == "ok"
    # inside the band without demand: stays off
    d4 = run(24.0, 65, devices={"heater": dev()}, memory=d3.memory)
    assert on(d4, "heater") is False


def test_never_heat_above_band():
    mem = {"demand": {"heat": True}}
    d = run(26.8, 65, devices={"heater": dev(on=True)}, memory=mem)
    assert on(d, "heater") is False
    assert d.commands["heater"].reason == "too_warm"


def test_dehumidifier_hysteresis():
    d = run(25, 72, devices={"dehumidifier": dev()})
    assert on(d, "dehumidifier") is True and d.status == "dehumidifying"
    d2 = run(25, 67, devices={"dehumidifier": dev(on=True)}, memory=d.memory)
    assert on(d2, "dehumidifier") is True       # above the centre (65)
    d3 = run(25, 64.5, devices={"dehumidifier": dev(on=True)}, memory=d2.memory)
    assert on(d3, "dehumidifier") is False


# --------------------------------------------------------------------------- #
# Priority: temperature before humidity
# --------------------------------------------------------------------------- #
def test_no_humidify_when_too_warm():
    devices = {"humidifier": dev(), "heater": dev(), "cooler": dev()}
    d = run(27.5, 50, devices=devices)
    assert on(d, "humidifier") is False
    assert d.commands["humidifier"].reason == "too_warm"
    assert on(d, "heater") is False


def test_too_warm_without_cooling_alerts_by_day():
    d = run(28, 65, devices={"heater": dev()})
    assert d.status == "too_warm_no_cooling"
    assert "too_warm_no_cooling" in d.alerts


def test_too_warm_clears_in_the_band_without_cooling():
    # bulk day band 23.8-26.6: after a hot spell the tent settles at 26.2
    devices = {"humidifier": dev(), "heater": dev()}
    hot = run(27.5, 65, devices=devices)
    assert "too_warm_no_cooling" in hot.alerts
    d = run(26.2, 65, devices=devices, memory=hot.memory)
    assert "too_warm_no_cooling" not in d.alerts


def test_humidifier_holds_the_vpd_in_the_heat_without_cooling():
    devices = {"humidifier": dev(), "heater": dev()}
    d = run(30, 50, vpd=2.1, devices=devices)
    assert on(d, "humidifier") is True and on(d, "heater") is False
    assert "too_warm_no_cooling" in d.alerts
    # RH limit of the phase (bulk 70 %): no further, whatever the VPD says
    wet = {"humidifier": dev(on=True), "heater": dev()}
    assert on(run(30, 69.5, vpd=1.3, devices=wet, memory=d.memory), "humidifier") is False


def test_cooling_still_runs_down_to_the_centre():
    devices = {"cooler": dev()}
    d = run(26.2, 65, devices=devices, memory=run(27.5, 65, devices=devices).memory)
    assert on(d, "cooler") is True


def test_too_warm_uses_exhaust_when_present():
    d = run(28, 65, devices={"heater": dev(), "exhaust": dev()})
    assert on(d, "exhaust") is True and d.commands["exhaust"].reason == "too_warm"
    assert d.status == "venting" and not d.alerts


def test_too_warm_uses_cooler_before_exhaust():
    d = run(28, 65, devices={"cooler": dev(), "exhaust": dev()},
            cfg=cl.ClimateConfig(exhaust_period_min=0))
    assert on(d, "cooler") is True and on(d, "exhaust") is False
    assert d.status == "cooling"


def test_too_humid_without_dehumidifier_uses_exhaust():
    d = run(25, 75, devices={"exhaust": dev()})
    assert on(d, "exhaust") is True and d.commands["exhaust"].reason == "too_humid"
    assert d.status == "venting"


def test_too_humid_without_any_device_is_a_problem():
    d = run(25, 75, devices={"heater": dev()})
    assert d.status == "too_humid_no_device" and "too_humid_no_device" in d.alerts


def test_too_dry_humidifies():
    d = run(25, 55, devices={"humidifier": dev()})
    assert on(d, "humidifier") is True and d.status == "humidifying"


def test_too_cold_and_too_dry_heats_and_humidifies():
    d = run(23, 55, devices={"heater": dev(), "humidifier": dev()})
    assert on(d, "heater") is True and on(d, "humidifier") is True
    assert d.status == "heating"


# --------------------------------------------------------------------------- #
# Heater-only setup at night (no cooling): passive drop, no false alert
# --------------------------------------------------------------------------- #
def test_heater_only_night_warm_is_soft_status():
    # bulk night band 17.8-20.6; lights just went off, still 25 °C
    d = run(25.0, 58, devices={"heater": dev()}, night=True)
    assert d.status == "night_cooling"
    assert d.alerts == []
    assert on(d, "heater") is False


def test_heater_keeps_night_lower_bound():
    d = run(17.0, 58, devices={"heater": dev()}, night=True)
    assert on(d, "heater") is True and d.status == "heating"
    assert d.targets.temp == (17.8, 20.6)


def test_night_drop_override_moves_heater_band():
    cfg = cl.ClimateConfig(night_temp_drop=2.0)
    d = run(21.0, 58, devices={"heater": dev()}, night=True, cfg=cfg)
    assert d.targets.temp == (21.8, 24.6) and on(d, "heater") is True


def test_stretch_night_has_no_drop():
    d = run(25.0, 65, devices={"heater": dev()}, night=True, phase=STRETCH)
    assert d.targets.temp == (25.5, 27.7) and on(d, "heater") is True


def test_vpd_not_judged_at_night():
    # bulk night RH 55-62: 60 % in band; VPD would be low by day standards
    d = run(19.0, 60, devices={"dehumidifier": dev(), "humidifier": dev()}, night=True)
    assert on(d, "dehumidifier") is False and on(d, "humidifier") is False
    assert d.status == "ok"


# --------------------------------------------------------------------------- #
# VPD nudge (temp and RH in band, VPD out of band)
# --------------------------------------------------------------------------- #
def test_vpd_high_in_band_humidifies():
    # 26.4 °C / 61 % RH: both in band, VPD ~1.34 > 1.2
    d = run(26.4, 61, devices={"humidifier": dev()})
    assert vpd_of(26.4, 61) > 1.2
    assert on(d, "humidifier") is True and d.commands["humidifier"].reason == "vpd_high"


def test_vpd_low_in_band_dehumidifies():
    # 24 °C / 69 % RH: in band, VPD ~0.92 < 1.0
    d = run(24.0, 69, devices={"dehumidifier": dev()})
    assert on(d, "dehumidifier") is True and d.commands["dehumidifier"].reason == "vpd_low"


# --------------------------------------------------------------------------- #
# Low-VPD rule: heater +2 °C cap, then "water less"
# --------------------------------------------------------------------------- #
def _low_vpd_steps(devices, temp=24.0, rh=69.0, minutes=180, step=15):
    mem = None
    d = None
    for i in range(0, minutes + 1, step):
        d = run(temp, rh, devices=devices, memory=mem, now=NOW + timedelta(minutes=i))
        mem = d.memory
    return d


def test_low_vpd_boosts_heater_up_to_cap():
    d = _low_vpd_steps({"heater": dev()})
    assert d.targets.heater_boost == 2.0
    assert d.targets.heater_target <= 26.6 - cl.BOOST_TOP_GAP
    assert d.targets.heater_target == pytest.approx(min(25.2 + 2.0, 26.4))
    assert on(d, "heater") is True
    assert d.water_less is True and d.status == "water_less"


def test_low_vpd_no_boost_before_persist():
    d = _low_vpd_steps({"heater": dev()}, minutes=15)
    assert d.targets.heater_boost == 0.0 and d.water_less is False


def test_low_vpd_with_running_dehumidifier_waits_first():
    # dehumidifier just started: RH can still be lowered -> no boost yet
    now_dev = {"heater": dev(), "dehumidifier": dev(on=True, since=NOW)}
    d = run(24.0, 69, devices=now_dev, memory={"low_vpd_since": (NOW - timedelta(hours=1)).isoformat()})
    assert d.targets.heater_boost == 0.0
    # running for long without effect -> boost
    old = {"heater": dev(), "dehumidifier": dev(on=True, since=NOW - timedelta(hours=1))}
    d2 = run(24.0, 69, devices=old, memory={"low_vpd_since": (NOW - timedelta(hours=1)).isoformat()})
    assert d2.targets.heater_boost == 0.5


def test_low_vpd_top_of_band_flags_water_less_without_heater():
    mem = {"low_vpd_since": (NOW - timedelta(hours=1)).isoformat()}
    d = run(26.3, 69, vpd=0.9, devices={}, memory=mem)
    assert d.water_less is True and "water_less" in d.alerts


def test_boost_decays_when_vpd_recovers():
    mem = {"boost": 2.0, "boost_at": (NOW - timedelta(hours=1)).isoformat()}
    d = run(25.0, 63, devices={"heater": dev()}, memory=mem)
    assert d.targets.heater_boost == 1.5 and d.water_less is False


def test_water_less_bias_is_bounded():
    t = st.targets_for("bulk", (30, 40))
    b = st.apply_climate_water_less(t, True)
    assert b.p2_trigger_pct == t.p2_trigger_pct + 1.0
    assert b.p2_shot_factor == pytest.approx(0.9)
    assert st.apply_climate_water_less(t, False) == t
    first = st.targets_for("veg", (25, 40), True)
    assert st.apply_climate_water_less(first, True) == first


# --------------------------------------------------------------------------- #
# Protections
# --------------------------------------------------------------------------- #
def test_dehumidifier_min_pause():
    d = run(25, 75, devices={"dehumidifier": dev(since=NOW - timedelta(minutes=3))})
    assert on(d, "dehumidifier") is False and d.commands["dehumidifier"].reason == "min_off"
    d2 = run(25, 75, devices={"dehumidifier": dev(since=NOW - timedelta(minutes=6))})
    assert on(d2, "dehumidifier") is True


def test_dehumidifier_min_run():
    d = run(25, 60, devices={"dehumidifier": dev(on=True, since=NOW - timedelta(minutes=2))})
    assert on(d, "dehumidifier") is True and d.commands["dehumidifier"].reason == "min_on"


def test_heater_min_off_time():
    d = run(23, 65, devices={"heater": dev(since=NOW - timedelta(minutes=1))})
    assert on(d, "heater") is False and d.commands["heater"].reason == "min_off"


def test_humidifier_lockout_after_dehumidifier():
    devices = {"humidifier": dev(), "dehumidifier": dev(since=NOW - timedelta(minutes=10))}
    d = run(25, 55, devices=devices)
    assert on(d, "humidifier") is False and d.commands["humidifier"].reason == "lockout"
    devices["dehumidifier"] = dev(since=NOW - timedelta(minutes=20))
    assert on(run(25, 55, devices=devices), "humidifier") is True


def test_humidifier_tank_empty_lock():
    d = run(25, 55, devices={"humidifier": dev(on=True, since=NOW)}, tank_empty=True)
    assert on(d, "humidifier") is False and d.commands["humidifier"].reason == "tank_empty"
    assert d.status == "humidifier_tank_empty"


def test_never_humidifier_and_dehumidifier_together():
    devices = {"humidifier": dev(on=True), "dehumidifier": dev()}
    d = run(25, 75, devices=devices)
    assert on(d, "humidifier") is False and on(d, "dehumidifier") is False
    assert d.commands["dehumidifier"].reason == "humidifier_on"


def test_humidifier_fan_run_on():
    hum_off = dev(on=False, since=NOW - timedelta(minutes=2))
    d = run(25, 65, devices={"humidifier": hum_off, "humidifier_fan": dev(on=True)})
    assert on(d, "humidifier_fan") is True and d.commands["humidifier_fan"].reason == "run_on"
    hum_off = dev(on=False, since=NOW - timedelta(minutes=6))
    d2 = run(25, 65, devices={"humidifier": hum_off, "humidifier_fan": dev(on=True)})
    assert on(d2, "humidifier_fan") is False
    d3 = run(25, 55, devices={"humidifier": dev(), "humidifier_fan": dev()})
    assert on(d3, "humidifier") is True and on(d3, "humidifier_fan") is True


def test_unavailable_device_is_never_switched():
    d = run(23, 65, devices={"heater": dev(available=False)})
    assert d.commands["heater"].on is None and d.commands["heater"].reason == "unavailable"
    assert d.status == "too_cold_no_heater"


@pytest.mark.parametrize("temp,rh,age_min", [(None, 60, 0), (25, None, 0), (25, 60, 11)])
def test_sensor_error_safe_state(temp, rh, age_min):
    devices = {"heater": dev(on=True), "humidifier": dev(on=True), "exhaust": dev(),
               "dehumidifier": dev(on=True)}
    d = run(temp, rh, vpd=1.0, devices=devices, sensor_at=NOW - timedelta(minutes=age_min))
    assert d.status == "sensor_error" and d.alerts == ["sensor_error"]
    assert on(d, "heater") is False and on(d, "humidifier") is False
    assert on(d, "dehumidifier") is False
    assert on(d, "exhaust") is True and d.commands["exhaust"].reason == "min_duty"


def test_exhaust_min_duty_cycle():
    devices = {"exhaust": dev()}
    d = run(25, 65, devices=devices)
    assert on(d, "exhaust") is True and d.commands["exhaust"].reason == "min_duty"
    mem = d.memory
    d2 = run(25, 65, devices={"exhaust": dev(on=True, since=NOW)}, memory=mem,
             now=NOW + timedelta(minutes=10))
    assert on(d2, "exhaust") is False
    d3 = run(25, 65, devices={"exhaust": dev(since=NOW + timedelta(minutes=10))}, memory=mem,
             now=NOW + timedelta(minutes=30))
    assert on(d3, "exhaust") is True


def test_exhaust_duty_off_when_disabled():
    d = run(25, 65, devices={"exhaust": dev()}, cfg=cl.ClimateConfig(exhaust_period_min=0))
    assert on(d, "exhaust") is False


def test_mode_only_changes_on_problem():
    d = run(23.5, 65, devices={"heater": dev()})
    assert d.mode == "auto"
    d2 = run(28, 65, devices={"heater": dev()})
    assert d2.mode == "too_warm_no_cooling"


def test_statuses_known():
    for s in cl.PROBLEMS:
        assert s in cl.STATUSES
