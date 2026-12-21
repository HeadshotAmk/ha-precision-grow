"""Phase automation (phase_flow.py) and the seedling phase tables, without Home Assistant."""
from __future__ import annotations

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


pf = _load("pg_phase_flow", "phase_flow.py")
st = _load("pg_steering_pf", "steering.py")
nu = _load("pg_nutrients_pf", "nutrients.py")
const = _load("pg_const_pf", "const.py")


# ------------------------------------------------------------ consistency #
def test_phase_keys_match_const():
    assert (pf.PHASE_SEEDLING, pf.PHASE_CLONE, pf.PHASE_VEG, pf.PHASE_STRETCH,
            pf.PHASE_BULK, pf.PHASE_RIPEN, pf.PHASE_DRYING) == tuple(const.PHASES)
    assert nu.PHASE_SEEDLING == const.PHASE_SEEDLING


@pytest.mark.parametrize("lang", ["de", "en"])
def test_every_phase_has_a_label(lang):
    assert set(pf.PHASE_LABELS[lang]) == set(const.PHASES)


def test_seedling_in_all_phase_tables():
    for table in (const.PHASE_TARGETS, const.PHASE_BRIGHTNESS, const.PHASE_DEFAULT_DAYS):
        assert const.PHASE_SEEDLING in table
    for profile in const.NUTRIENT_PROFILES.values():
        assert const.PHASE_SEEDLING in profile["ph_by_phase"]


# ------------------------------------------------------- seedling targets #
def test_seedling_targets_like_clone():
    seed, clone = const.PHASE_TARGETS["seedling"], const.PHASE_TARGETS["clone"]
    assert seed["vpd"] == (0.8, 1.0)
    assert seed["dryback_p3"] == clone["dryback_p3"] == (30.0, 35.0)
    assert seed["co2"] is None
    assert const.PHASE_DEFAULT_DAYS["seedling"] == 14


def test_seedling_steering_mode_vegetative_not_steered():
    mode = st.steering_mode("seedling")
    assert (mode.ec, mode.dryback, mode.label) == ("vegetative", "vegetative", "vegetative")
    assert st.targets_for("seedling", (30.0, 35.0)) is None  # no automatic shots


def test_seedling_nutrient_stage_calmag_only():
    info = nu.nutrient_stage("seedling", None, 63)
    assert info.stage == nu.STAGE_SEEDLING and info.dose_pct == 0.0
    rec = nu.recipe_ml_per_l(nu.STAGE_SEEDLING)
    assert rec["micro"] == 0.0 and rec["bloom"] == 0.0 and rec["calmag"] > 0
    mix = nu.calculate_mix(10.0, nu.STAGE_SEEDLING, 0.5, target_ec=1.5)
    assert mix["micro_ml"] == 0.0 and mix["bloom_ml"] == 0.0 and mix["calmag_ml"] > 0
    assert any(n["key"] == "seedling" for n in mix["notes"])


def test_seedling_ready_message():
    title, msg = pf.seedling_ready_message("de", "Zelt", 14, 14)
    assert "Sämling durchgewurzelt" in title and "14/14" in msg


# ------------------------------------------------------------ start phase #
@pytest.mark.parametrize("prop,day,days,expected", [
    ("seed", 1, 14, "seedling"),
    ("seed", 13, 14, "seedling"),
    ("seed", 14, 14, "veg"),          # already old enough: no transition push
    ("seed", 30, 14, "veg"),
    ("clone", 1, 14, "clone"),
    ("clone", 20, 14, "veg"),
    (None, 1, 14, "seedling"),
    ("seed", 30, 0, "seedling"),      # start phase without a duration stays
])
def test_initial_phase(prop, day, days, expected):
    assert pf.initial_phase(prop, day, days) == expected


@pytest.mark.parametrize("phase,expected", [
    ("seedling", "veg"), ("clone", "veg"), ("veg", "stretch"), ("ripen", "drying"),
    ("drying", "drying"), ("unknown", "seedling"),
])
def test_next_phase(phase, expected):
    assert pf.next_phase(phase, const.PHASES) == expected


# ------------------------------------------------------------ transitions #
@pytest.mark.parametrize("phase,dip,pdays,auto,total,veg,expected", [
    ("seedling", 13, 14, False, 13, 28, None),
    ("seedling", 14, 14, False, 14, 28, None),    # seedling -> veg stays manual
    ("seedling", 30, 14, False, 30, 28, None),
    ("clone", 14, 14, False, 40, 28, "veg"),
    ("clone", 5, 0, False, 40, 28, None),          # no duration: never automatic
    ("veg", 40, 0, False, 40, 28, None),           # regular: never on time alone
    ("veg", 20, 0, True, 20, 21, None),
    ("veg", 21, 0, True, 21, 21, "stretch"),       # autoflower: flowering after veg days
    ("stretch", 40, 28, True, 80, 21, None),       # flower phases follow the flower day
    ("drying", 20, 14, False, 100, 28, None),
])
def test_auto_transition(phase, dip, pdays, auto, total, veg, expected):
    assert pf.auto_transition(phase, dip, pdays, auto, total, veg) == expected


@pytest.mark.parametrize("old,new,expected", [
    ("seedling", "veg", True), ("clone", "veg", True), ("veg", "veg", False),
    ("stretch", "veg", False), ("seedling", "clone", False),
])
def test_first_dryback_after(old, new, expected):
    assert pf.first_dryback_after(old, new) is expected


@pytest.mark.parametrize("phase,auto,conf,meas,expected", [
    ("veg", False, 18.0, None, False),
    ("veg", False, 12.0, None, True),
    ("veg", False, 13.0, None, True),
    ("veg", False, 18.0, 12.1, True),
    ("veg", False, 18.0, 17.9, False),
    ("veg", True, 12.0, 12.0, False),     # autoflower: no 12/12
    ("stretch", False, 12.0, 12.0, False),
    ("veg", False, 18.0, 0.0, False),     # lamp off all day = not a photoperiod
])
def test_short_day_detected(phase, auto, conf, meas, expected):
    assert pf.short_day_detected(phase, auto, conf, meas) is expected


# ------------------------------------------------------------ light meter #
def _run_day(meter, day, on_hours, step_min=0.5):
    finished = None
    first = True
    for i in range(int(24 * 60 / step_min)):
        meter, f = pf.light_meter_step(
            meter, day, None if first else step_min, i * step_min < on_hours * 60)
        first = False
        finished = f if f is not None else finished
    return meter, finished


def test_light_meter_measures_previous_day():
    meter, finished = _run_day(None, "2026-12-01", 12)
    assert finished is None
    meter, finished = pf.light_meter_step(meter, "2026-12-02", 0.5, True)
    assert finished == pytest.approx(12.0, abs=0.05)
    assert meter["day"] == "2026-12-02" and meter["on_min"] == 0


def test_light_meter_ignores_sparse_day_and_gaps():
    meter, _ = pf.light_meter_step(None, "2026-12-01", None, True)
    meter, _ = pf.light_meter_step(meter, "2026-12-01", 60.0, True)  # gap: not counted
    assert meter["covered_min"] == 0
    meter, finished = pf.light_meter_step(meter, "2026-12-02", 0.5, True)
    assert finished is None


# ---------------------------------------------------------- dedupe keys #
def test_phase_key_dedupe():
    assert pf.phase_key("veg", "veg") == pf.phase_key("veg", None)
    assert pf.phase_key("stretch", "stretch") != pf.phase_key("stretch", "bulk")
    assert pf.phase_key("seedling", "seedling") != pf.phase_key("veg", "veg")


def test_flower_switch_key_rearms_after_postpone():
    assert pf.flower_switch_key(28) == pf.flower_switch_key(28)
    assert pf.flower_switch_key(28) != pf.flower_switch_key(35)


# ----------------------------------------------------------------- texts #
def _new(**kw):
    base = {
        "phase": "veg", "climate": "veg", "mode": "vegetative", "dryback": (25.0, 40.0),
        "first_dryback": 50.0,
        "climate_targets": {"vpd": (0.8, 1.0), "temp_day": (22.2, 27.7), "rh": (58.0, 75.0)},
        "stage": "veg", "dose": 1.0,
        "mix": {"micro_ml": 1.6, "bloom_ml": 2.4, "calmag_ml": 0.4, "expected_ec": 1.42},
    }
    base.update(kw)
    return base


def test_phase_change_message_de_auto():
    title, msg = pf.phase_change_message(
        "de", "Zelt", {"phase": "seedling", "climate": "seedling"}, _new(), True, True)
    assert title == "Zelt: Phase Sämling → Wachstum"
    assert "Automatisch umgestellt." in msg
    assert "Steuerung: vegetativ" in msg
    assert "P3-Dryback-Ziel: 25–40 %" in msg
    assert "Erster Dryback nach dem Umtopfen: 50 %" in msg
    assert "VPD 0.8–1 kPa" in msg
    assert "Dünger: Wachstumsrezept mit 100 %" in msg
    assert "Micro 1.6 / Bloom 2.4 / CalMag 0.4 mL, EC ~1.42" in msg
    assert "precision_grow.set_phase mit phase: seedling" in msg


def test_phase_change_message_en_manual_no_nutrients():
    title, msg = pf.phase_change_message(
        "en", "Tent", {"phase": "veg", "climate": "veg"},
        _new(phase="stretch", climate="stretch", mode="generative", dryback=(40.0, 50.0),
             first_dryback=None), False, False)
    assert title == "Tent: phase Veg → Stretch"
    assert "Steering: generative" in msg
    assert "Undo" not in msg and "automatically" not in msg
    assert "Nutrients" not in msg


def test_climate_only_change_message():
    title, msg = pf.phase_change_message(
        "en", "Tent", {"phase": "stretch", "climate": "stretch"},
        _new(phase="stretch", climate="bulk", first_dryback=None), True, False)
    assert title == "Tent: climate targets Stretch → Bulk"
    assert "Climate phase: Stretch → Bulk" in msg
    assert "Undo" not in msg


def test_flower_and_harvest_messages():
    title, msg = pf.flower_switch_message("de", "Zelt", 28, 28)
    assert title == "Zelt: Wechsel auf 12/12 möglich"
    assert "18 h" in msg
    title, _ = pf.flower_switch_message("en", "Tent", 28, 28)
    assert title == "Tent: switch to 12/12 possible"
    title, msg = pf.short_day_message("en", "Tent", 12.0)
    assert title == "Tent: 12/12 detected – flowering started?" and "12 h" in msg
    title, msg = pf.harvest_message("de", "Zelt", 63, 63)
    assert title == "Zelt: Ernte fällig" and "63/63" in msg


@pytest.mark.parametrize("language,expected", [("de", "de"), ("de-CH", "de"), ("en", "en"),
                                               ("fr", "en"), (None, "en")])
def test_lang_of(language, expected):
    assert pf.lang_of(language) == expected
