"""Nutrient calculator, feed EC recommendation and flush (nutrients.py).

nutrients.py has no Home Assistant imports and is loaded straight from its file.
"""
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


nu = _load("pg_nutrients", "nutrients.py")
rz = _load("pg_rootzone_nu", "rootzone.py")
const = _load("pg_const_nu", "const.py")

NOW = datetime(2026, 12, 8, 12, 0)


def test_constants_match_other_modules():
    assert nu.FEED_EC_STEP == rz.FEED_EC_STEP
    assert (nu.PHASE_CLONE, nu.PHASE_VEG, nu.PHASE_STRETCH, nu.PHASE_BULK, nu.PHASE_RIPEN) == (
        const.PHASE_CLONE, const.PHASE_VEG, const.PHASE_STRETCH, const.PHASE_BULK,
        const.PHASE_RIPEN,
    )


# ------------------------------------------------------------------ recipes #

@pytest.mark.parametrize("stage,expected", [
    ("veg", {"micro": 1.59, "bloom": 2.38, "calmag": 0.40}),
    ("bloom", {"micro": 1.06, "bloom": 2.64, "calmag": 0.40}),
    ("final_flush", {"micro": 0.0, "bloom": 0.0, "calmag": 0.40}),
])
def test_recipes_ml_per_l(stage, expected):
    rec = nu.recipe_ml_per_l(stage)
    assert {k: round(v, 2) for k, v in rec.items()} == expected


def test_spec_example_20l_bloom():
    mix = nu.calculate_mix(20, "bloom", 0.5)
    assert (mix["micro_ml"], mix["bloom_ml"], mix["calmag_ml"]) == (21.1, 52.8, 7.9)
    # spec: expected 0.5 + ~1.4-1.7
    assert 1.9 <= mix["expected_ec"] <= 2.2
    assert mix["dose_pct"] == 100 and mix["target_ec"] == mix["expected_ec"]
    assert [s["key"] for s in mix["order"]] == [
        "calmag", "micro", "bloom", "stir", "measure_ec", "adjust_ph", "check_ec"]
    assert mix["warnings"] == []
    hard = nu.calculate_mix(20, "bloom", 0.5, hardness_dh=10)
    assert hard["calmag_ml"] == 4.0 and hard["micro_ml"] == 21.1


@pytest.mark.parametrize("dh,factor", [
    (None, 1.0), (0, 1.0), (3, 1.0), (4.9, 1.0), (5, 0.5), (10, 0.5), (10.1, 0.0), (20, 0.0),
])
def test_calmag_factor(dh, factor):
    assert nu.calmag_factor(dh) == factor


def test_hardness_notes():
    assert [n["key"] for n in nu.hardness_notes(None)] == ["hardness_unknown"]
    assert nu.hardness_notes(4) == []
    keys = [n["key"] for n in nu.hardness_notes(15)]
    assert keys == ["hard_water_ca_mg", "micro_hard_water"]
    mix = nu.calculate_mix(10, "veg", 0.5, hardness_dh=15)
    assert mix["calmag_ml"] == 0.0
    assert "calmag" not in [s["key"] for s in mix["order"]]


def test_tap_ec_high_warning():
    mix = nu.calculate_mix(10, "veg", 0.9)
    assert [w["key"] for w in mix["warnings"]] == ["tap_ec_high"]


def test_clone_half_dose():
    st = nu.nutrient_stage("clone", None, 63)
    assert (st.stage, st.dose_pct) == ("veg", 0.5)
    mix = nu.calculate_mix(10, st.stage, 0.5, dose_pct=st.dose_pct)
    full = nu.calculate_mix(10, "veg", 0.5)
    assert mix["micro_ml"] == pytest.approx(full["micro_ml"] / 2, abs=0.1)
    assert mix["dose_pct"] == 50


# ------------------------------------------------------------------ stages #

@pytest.mark.parametrize("phase,fd,stage", [
    ("veg", None, "veg"),
    ("stretch", 10, "bloom"),
    ("bulk", 40, "bloom"),
    ("ripen", 56, "bloom"),
    ("ripen", 57, "final_flush"),
    ("ripen", 63, "final_flush"),
    ("ripen", 70, "final_flush"),
    ("drying", None, None),
])
def test_nutrient_stage(phase, fd, stage):
    assert nu.nutrient_stage(phase, fd, 63, 7).stage == stage


def test_final_flush_off_and_days_left():
    assert nu.nutrient_stage("ripen", 62, 63, 0).stage == "bloom"
    assert nu.nutrient_stage("bulk", 50, 63, 7).days_to_final_flush == 7


def test_final_flush_mix():
    mix = nu.calculate_mix(20, "final_flush", 0.5, target_ec=2.0)
    assert mix["micro_ml"] == 0 and mix["bloom_ml"] == 0 and mix["calmag_ml"] == 7.9
    assert mix["target_band"] == [0.0, 1.0]
    assert mix["expected_ec"] <= 1.0
    assert "final_flush" in [n["key"] for n in mix["notes"]]
    assert [s["key"] for s in mix["order"]][:2] == ["calmag", "stir"]
    hard = nu.calculate_mix(20, "final_flush", 0.9, hardness_dh=12)
    assert hard["calmag_ml"] == 0.0
    assert nu.calculate_mix(20, "final_flush", 1.1)["warnings"][-1]["key"] == "final_flush_ec_high"


# ------------------------------------------------------------------ learning #

def _fill(ec, vol=10.0, micro=10.6, bloom=26.4, calmag=4.0, tap=None, **extra):
    e = {"ts": NOW.isoformat(), "volume_l": vol, "ec": ec, "micro_ml": micro,
         "bloom_ml": bloom, "calmag_ml": calmag, **extra}
    if tap is not None:
        e["tap_ec"] = tap
    return e


def test_learn_ec_per_mlpl():
    assert nu.learn_ec_per_mlpl([], 0.5) == (0.40, 0)
    # 4.1 mL/L total; (2.14 - 0.5) / 4.1 = 0.4
    fills = [_fill(2.14), _fill(2.55)]
    value, n = nu.learn_ec_per_mlpl(fills, 0.5)
    assert n == 2 and value == pytest.approx((0.4 + 0.5) / 2, abs=0.001)
    # fills without doses and implausible samples are ignored
    junk = [_fill(9.0), _fill(0.55), {"volume_l": 10, "ec": 2.0}, _fill(2.0, vol=0)]
    assert nu.learn_ec_per_mlpl(junk, 0.5) == (0.40, 0)
    # fill carries its own tap EC
    assert nu.learn_ec_per_mlpl([_fill(2.15, tap=0.1)], 0.5)[0] == pytest.approx(0.5, abs=0.001)


def test_learn_median_of_last_five():
    fills = [_fill(0.5 + 4.1 * s) for s in (0.7, 0.3, 0.3, 0.3, 0.3, 0.3)]
    value, n = nu.learn_ec_per_mlpl(fills, 0.5)
    assert n == 6 and value == pytest.approx(0.3, abs=0.001)


def test_learned_value_changes_expected_ec():
    a = nu.calculate_mix(10, "bloom", 0.5, ec_per_mlpl=0.3)
    b = nu.calculate_mix(10, "bloom", 0.5, ec_per_mlpl=0.5)
    assert a["expected_ec"] < b["expected_ec"] and a["micro_ml"] == b["micro_ml"]


# ------------------------------------------------------------------ target mode #

def test_target_mode_solves_dose():
    full = nu.calculate_mix(10, "bloom", 0.5)
    mix = nu.calculate_mix(10, "bloom", 0.5, target_ec=round(full["expected_ec"] - 0.3, 2))
    assert 50 < mix["dose_pct"] < 100
    assert mix["expected_ec"] == pytest.approx(mix["target_ec"], abs=0.02)
    assert mix["calmag_ml"] == full["calmag_ml"]  # CalMag stays at full dose
    assert mix["warnings"] == []


def test_target_mode_clamps():
    high = nu.calculate_mix(10, "bloom", 0.5, target_ec=4.0)
    assert high["dose_pct"] == 120
    assert [w["key"] for w in high["warnings"]] == ["target_unreachable"]
    low = nu.calculate_mix(10, "bloom", 0.5, target_ec=0.8)
    assert low["dose_pct"] == 50
    assert [w["key"] for w in low["warnings"]] == ["dose_clamped"]
    with pytest.raises(ValueError):
        nu.calculate_mix(10, "nope", 0.5)


# ------------------------------------------------------------------ feed EC #

BAND = (1.33, 1.67)


def _log(days_ago, ratio, ph=6.0, pot=1):
    return {"ts": (NOW - timedelta(days=days_ago)).isoformat(), "pot": pot,
            "ec": round(ratio * 2.0, 2), "ph": ph, "input_ec": 2.0, "ec_ratio": ratio}


def test_log_sessions_median_per_day():
    logs = [_log(5, 1.0), _log(3, 1.2, pot=1), _log(3, 1.4, pot=2), _log(1, 1.5)]
    s = nu.log_sessions(logs)
    assert [x["ratio"] for x in s] == [1.3, 1.5] and s[0]["pots"] == 2


def test_confirmed_ratio_status():
    assert nu.confirmed_ratio_status([_log(3, 1.0)], BAND) is None
    assert nu.confirmed_ratio_status([_log(3, 1.0), _log(1, 1.1)], BAND) == "low"
    assert nu.confirmed_ratio_status([_log(3, 1.9), _log(1, 2.0)], BAND) == "high"
    assert nu.confirmed_ratio_status([_log(3, 1.0), _log(1, 1.5)], BAND) is None
    assert nu.confirmed_ratio_status([_log(3, 1.5), _log(1, 1.5)], BAND) is None


BLOOM = nu.StageInfo("bloom", 1.0)
FILL = {"ec": 2.0, "stage": "bloom", "dose_default": 1.0}


def test_recommend_feed_ec_hold_and_recipe():
    r = nu.recommend_feed_ec([], [], BAND, FILL, BLOOM, 2.1)
    assert (r["target_ec"], r["reason"]) == (2.0, "hold")
    r = nu.recommend_feed_ec([], [], BAND, None, BLOOM, 2.1)
    assert (r["target_ec"], r["reason"]) == (2.1, "recipe")
    veg_fill = {**FILL, "stage": "veg"}
    assert nu.recommend_feed_ec([], [], BAND, veg_fill, BLOOM, 2.1)["reason"] == "recipe"
    legacy = {"ec": 1.8}
    assert nu.recommend_feed_ec([], [], BAND, legacy, BLOOM, 2.1)["target_ec"] == 1.8


def test_recommend_feed_ec_higher_needs_two_logs():
    one = [_log(1, 1.0)]
    r = nu.recommend_feed_ec(["feed_ec_higher"], one, BAND, FILL, BLOOM, 2.1)
    assert (r["target_ec"], r["reason"]) == (2.0, "wait_second_log")
    two = [_log(3, 1.0), _log(1, 1.1)]
    r = nu.recommend_feed_ec(["feed_ec_higher"], two, BAND, FILL, BLOOM, 2.1)
    assert (r["target_ec"], r["reason"]) == (2.2, "raise")


def test_recommend_feed_ec_lower():
    two = [_log(3, 1.9), _log(1, 2.0)]
    r = nu.recommend_feed_ec(["feed_ec_lower"], two, BAND, FILL, BLOOM, 2.1)
    assert (r["target_ec"], r["reason"]) == (1.8, "lower")
    # direction of the logs disagrees with the rootzone key -> wait
    r = nu.recommend_feed_ec(["feed_ec_lower"], [_log(3, 1.0), _log(1, 1.0)], BAND, FILL, BLOOM, 2.1)
    assert r["reason"] == "wait_second_log"


def test_recommend_feed_ec_final_flush_and_drying():
    r = nu.recommend_feed_ec(["feed_ec_higher"], [], BAND, FILL, nu.StageInfo("final_flush", 0.0), 0.66)
    assert (r["target_ec"], r["reason"]) == (0.66, "final_flush")
    assert nu.recommend_feed_ec([], [], BAND, FILL, nu.StageInfo(None, 0.0), None)["reason"] == "no_feed"


# ------------------------------------------------------------------ flush #

def test_flush_recipe():
    r = nu.flush_recipe(2.2, 0.5, volume_l=10)
    assert r["target_ec"] == 1.7
    assert r["ph_band"] == [6.0, 6.5]
    assert r["runoff_target_ml"] == 750
    assert r["mix"]["calmag_ml"] > 0  # not plain water
    assert r["mix"]["expected_ec"] == pytest.approx(1.7, abs=0.05)
    assert {n["key"] for n in r["notes"]} >= {"flush_rule", "flush_not_water"}


def test_flush_recipe_floor_tap_plus_calmag():
    r = nu.flush_recipe(0.9, 0.5, volume_l=10)
    floor = nu.calculate_mix(1, "final_flush", 0.5)["expected_ec"]
    assert r["target_ec"] == floor
    assert r["mix"]["micro_ml"] == 0 and r["mix"]["calmag_ml"] > 0
    # without a logged feed the recipe EC is used
    assert nu.flush_recipe(None, 0.5)["feed_ec"] == nu.recipe_ec("bloom", 0.5)


def test_flush_needed():
    assert not nu.flush_needed([_log(1, 2.5)], BAND)["needed"]
    r = nu.flush_needed([_log(3, 2.3), _log(1, 2.4)], BAND)
    assert r["needed"] and r["reason"] == "ec_ratio_high"
    # above the band but not "well above" (max + 0.5)
    assert not nu.flush_needed([_log(3, 2.0), _log(1, 2.1)], BAND)["needed"]
    r = nu.flush_needed([_log(3, 1.5, ph=5.1), _log(1, 1.5, ph=5.2)], BAND)
    assert r["needed"] and r["reason"] == "ph_lockout"
    assert nu.flush_needed([_log(3, 1.5, ph=7.0), _log(1, 1.5, ph=6.9)], BAND)["reason"] == "ph_lockout"
    assert not nu.flush_needed([_log(3, 1.5, ph=5.1), _log(1, 1.5, ph=6.0)], BAND)["needed"]


# ------------------------------------------------------------------ flush step #

def _step(**kw):
    args = dict(now=NOW, light=True, locked=False, busy=False, applied_ml=0.0,
                target_ml=1000.0, last_shot_at=None, shots=0)
    args.update(kw)
    return nu.flush_step(**args)


def test_flush_step():
    assert _step() == nu.FlushStep("shot", "running")
    last = (NOW - timedelta(minutes=5)).isoformat()
    assert _step(last_shot_at=last).action == "wait"
    assert _step(last_shot_at=(NOW - timedelta(minutes=10)).isoformat()).action == "shot"
    assert _step(busy=True).action == "wait"
    assert _step(applied_ml=1000) == nu.FlushStep("done", "complete")
    assert _step(applied_ml=1000, busy=True).action == "wait"  # last shot still running
    assert _step(applied_ml=900).action == "shot"
    assert _step(applied_ml=997).reason == "complete"  # less than the pump can give
    assert _step(light=False) == nu.FlushStep("done", "lights_off")
    assert _step(locked=True) == nu.FlushStep("done", "locked")
    assert _step(shots=nu.FLUSH_MAX_SHOTS) == nu.FlushStep("done", "max_shots")
    assert nu.default_flush_ml(3000) == 1000 and nu.default_flush_ml(100) == 50
    assert nu.flush_target_ml(3000) == 750


def _offset(feed):
    return (round(1 + 0.2 / feed, 2), round(1 + 1.0 / feed, 2)) if feed else None


def _two_logs(ec, feed=2.2):
    return [{"ts": f"2026-12-0{d}T17:00:00+01:00", "ec": ec, "ph": 6.0, "input_ec": feed}
            for d in (1, 4)]


def test_offset_flush_from_1_5_above_the_feed():
    need = lambda ec: nu.flush_needed(_two_logs(ec), _offset, offset_flush=1.5)  # noqa: E731
    assert not need(3.6)["needed"]
    assert need(3.7)["reason"] == "ec_ratio_high"
    assert not nu.flush_needed(_two_logs(4.5)[:1], _offset, offset_flush=1.5)["needed"]


def test_offset_confirms_direction_with_the_feed_of_the_log():
    assert nu.confirmed_ratio_status(_two_logs(3.4), _offset) == "high"
    assert nu.confirmed_ratio_status(_two_logs(2.2), _offset) == "low"
    assert nu.confirmed_ratio_status(_two_logs(2.9), _offset) is None


# ------------------------------------------------------- follow-up of a flush #

_ENDED = datetime(2026, 12, 8, 12, 0)
_NEXT = datetime(2026, 12, 9, 6, 0)
_CHECK = {"ended_at": _ENDED.isoformat(), "next_from": _NEXT.isoformat(), "flush_ec": 1.7}


def _runoff(ts, ec, feed=2.2):
    return {"ts": ts.isoformat(), "ec": ec, "ph": 6.0, "input_ec": feed}


def _fc(logs, now, tank=2.2, target=2.2):
    return nu.flush_check(_CHECK, logs, now, tank, target)


def test_logs_after_flush():
    logs = [_runoff(_ENDED - timedelta(days=1), 4.0), _runoff(_ENDED + timedelta(hours=1), 3.0),
            _runoff(_NEXT, 2.5)]
    assert nu.logs_after_flush(logs, None) == logs
    assert nu.logs_after_flush(logs, _CHECK) == logs[2:]


def test_flush_check_direct():
    assert nu.flush_check(None, [], NOW, 2.2, 2.2) is None
    now = _ENDED + timedelta(hours=1)
    old = [_runoff(_ENDED - timedelta(hours=1), 5.0)]  # before the flush ended
    assert _fc(old, now)["step"] == "measure_direct"
    r = _fc([_runoff(now, 2.7)], now)  # exactly +1.0
    assert (r["step"], r["runoff_ec"], r["given_ec"]) == ("direct_ok", 2.7, 1.7)
    assert _fc([_runoff(now, 2.71)], now)["step"] == "direct_high"


def test_flush_check_measure_next_ends_after_three_days():
    assert _fc([], _NEXT)["step"] == "measure_next"
    last = _NEXT + timedelta(days=nu.FLUSH_CHECK_DAYS)
    assert _fc([], last - timedelta(seconds=1))["step"] == "measure_next"
    assert _fc([], last) is None


def test_flush_check_next_day_result():
    now = _NEXT + timedelta(hours=4)
    r = _fc([_runoff(now, 3.2)], now)  # exactly +1.0 above the feed
    assert (r["step"], r["runoff_ec"], r["given_ec"]) == ("next_ok", 3.2, 2.2)
    high = [_runoff(now, 3.21)]
    r = _fc(high, now, tank=2.6, target=2.2)  # exactly target + 0.4
    assert (r["step"], r["tank_ec"], r["target_ec"]) == ("high_tank", 2.6, 2.2)
    assert _fc(high, now, tank=2.59)["step"] == "high_pot"
    assert _fc(high, now, tank=None)["step"] == "high_pot"
    assert _fc(high, now + timedelta(days=1) - timedelta(seconds=1))["step"] == "high_pot"
    assert _fc(high, now + timedelta(days=1)) is None


def test_ec_sample_ignores_a_topped_up_fill():
    full = {"volume_l": 20, "ec": 1.9, "micro_ml": 20, "bloom_ml": 40, "tap_ec": 0.5}
    sample = nu.ec_sample(full, 0.5)
    assert sample == pytest.approx(1.4 / 3)
    assert nu.ec_sample({**full, "added_l": 18}, 0.5) == sample  # 90 % is a full fill
    assert nu.ec_sample({**full, "added_l": 17.9}, 0.5) is None
    assert nu.ec_sample({**full, "added_l": None}, 0.5) == sample
