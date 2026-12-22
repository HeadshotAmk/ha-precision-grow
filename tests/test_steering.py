"""Steering core (steering.py) without a Home Assistant install.

steering.py has no Home Assistant imports, so it is loaded straight from its file.
Every rule gets a table-driven test; times use naive datetimes.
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


st = _load("pg_steering", "steering.py")
const = _load("pg_const_steer", "const.py")

POT = 3000.0  # 3 L substrate
DRY, FC = 1000.0, 2500.0  # span 1500 g
ON = datetime(2026, 12, 8, 6, 0)
OFF = ON + timedelta(hours=12)


def pot(weight, w_peak=FC, **kw):
    return st.Pot(weight=weight, w_dry=DRY, w_fc=FC, w_peak=w_peak, **kw)


def weight_at(dryback_pct, peak=FC):
    """Weight for a relative dryback vs. ``peak``."""
    return peak - (peak - DRY) * dryback_pct / 100.0


def summary(*pots):
    return st.summarize_pots(list(pots), POT)


def targets(phase="stretch", first=False):
    return st.targets_for(phase, const.PHASE_TARGETS[phase]["dryback_p3"], first)


# --------------------------------------------------------------------------- #
# Consistency with const.py
# --------------------------------------------------------------------------- #
def test_phase_keys_match_const():
    assert (st.PHASE_SEEDLING, st.PHASE_CLONE, st.PHASE_VEG, st.PHASE_STRETCH, st.PHASE_BULK,
            st.PHASE_RIPEN, st.PHASE_DRYING) == tuple(const.PHASES)


def test_runoff_bands_match_const():
    assert st.RUNOFF_VEG_PCT == tuple(float(x) for x in const.RUNOFF_TARGET_VEG_PCT)
    assert st.RUNOFF_GEN_PCT == tuple(float(x) for x in const.RUNOFF_TARGET_GEN_PCT)


@pytest.mark.parametrize("phase,co2", [
    ("clone", None), ("veg", None), ("stretch", (1200, 1500)),
    ("bulk", (1200, 1500)), ("ripen", (500, 800)), ("drying", None),
])
def test_const_co2_targets(phase, co2):
    assert const.PHASE_TARGETS[phase]["co2"] == co2


def test_const_clone_vpd_and_stretch_days():
    assert const.PHASE_TARGETS["clone"]["vpd"][0] == 0.8
    assert const.PHASE_DEFAULT_DAYS["stretch"] == 28
    assert const.DEFAULT_MAX_SATURATION == 100


@pytest.mark.parametrize("minutes,expected", [
    (None, "P3"), (0, "P0"), (59, "P0"), (60, "P1"), (179, "P1"),
    (300, "P2"), (12 * 60 - 120, "P3"),
])
def test_fallback_day_phase(minutes, expected):
    assert const.determine_p_phase(minutes, 12.0) == expected


# --------------------------------------------------------------------------- #
# Growth phase, flower week, steering mode (R1)
# --------------------------------------------------------------------------- #
@pytest.mark.parametrize("day,week", [(None, None), (0, None), (1, 1), (7, 1), (8, 2), (28, 4), (29, 5)])
def test_flower_week(day, week):
    assert st.flower_week(day) == week


@pytest.mark.parametrize("base,day,total,phase,climate,week", [
    ("veg", None, 63, "veg", "veg", None),
    ("clone", None, 63, "clone", "clone", None),
    ("stretch", 1, 63, "stretch", "stretch", 1),
    ("stretch", 21, 63, "stretch", "stretch", 3),
    ("stretch", 22, 63, "stretch", "bulk", 4),     # W4: steering stretch, climate bulk
    ("stretch", 28, 63, "stretch", "bulk", 4),
    ("stretch", 29, 63, "bulk", "bulk", 5),        # stored phase lags: derived wins
    ("bulk", 49, 63, "bulk", "bulk", 7),
    ("bulk", 50, 63, "ripen", "ripen", 8),         # last 14 days = finish
    ("ripen", 63, 63, "ripen", "ripen", 9),
    ("bulk", 36, 49, "ripen", "ripen", 6),         # short flower: finish wins
    ("stretch", None, 63, "stretch", "stretch", None),
    ("drying", 70, 63, "drying", "drying", 10),
])
def test_growth_phase(base, day, total, phase, climate, week):
    g = st.growth_phase(base, day, total)
    assert (g.phase, g.climate_phase, g.flower_week) == (phase, climate, week)


@pytest.mark.parametrize("phase,ec,dry,label", [
    ("veg", "vegetative", "vegetative", "vegetative"),
    ("stretch", "generative", "generative", "generative"),
    ("bulk", "vegetative", "vegetative", "vegetative"),
    ("ripen", "vegetative", "generative", "mixed"),
])
def test_steering_mode(phase, ec, dry, label):
    m = st.steering_mode(phase)
    assert (m.ec, m.dryback, m.label) == (ec, dry, label)


def test_steering_mode_drying_none():
    assert st.steering_mode("drying") is None


# --------------------------------------------------------------------------- #
# Targets (R2, R3, R11)
# --------------------------------------------------------------------------- #
@pytest.mark.parametrize("phase,first,db,runoff,p2", [
    ("veg", False, (25.0, 40.0), (8.0, 16.0), 20.0),
    ("veg", True, (50.0, 50.0), (8.0, 16.0), 20.0),
    ("stretch", False, (40.0, 50.0), (1.0, 7.0), 3.0),
    ("stretch", True, (40.0, 50.0), (1.0, 7.0), 3.0),   # first dryback only in veg
    ("bulk", False, (30.0, 40.0), (8.0, 16.0), 3.0),
    ("ripen", False, (40.0, 50.0), (8.0, 16.0), 3.0),   # runoff follows the EC mode
])
def test_targets(phase, first, db, runoff, p2):
    t = targets(phase, first)
    assert (t.dryback_min, t.dryback_max) == db
    assert (t.runoff_min_pct, t.runoff_max_pct) == runoff
    assert t.p2_trigger_pct == p2
    assert t.p1_shot_pct == 3.0 and t.p1_interval_min == 20
    # R5: lights-on + 1 h; generative stretch + 2 h (CCI, inside Athena's 30 min-2 h)
    assert t.first_shot_delay_min == (120 if phase == "stretch" else 60)


@pytest.mark.parametrize("phase", ["clone", "drying", "unknown"])
def test_targets_inactive_phases(phase):
    assert st.targets_for(phase, (30, 35)) is None


def test_target_derived_limits():
    t = targets("stretch")
    assert t.wilting_dryback == 60.0 and t.wet_dryback == 30.0 and t.dryback_target == 45.0
    assert targets("stretch").peak_above_fc is False
    assert targets("bulk").peak_above_fc is True


# --------------------------------------------------------------------------- #
# Relative dryback and pots (R28)
# --------------------------------------------------------------------------- #
@pytest.mark.parametrize("peak,now,dry,expected", [
    (2500, 2500, 1000, 0.0),
    (2500, 1750, 1000, 50.0),
    (2500, 2125, 1000, 25.0),
    (2500, 2600, 1000, 0.0),    # above peak: clamped
    (2500, 900, 1000, 100.0),   # below dry: clamped
    (1000, 900, 1000, None),    # no span
    (None, 900, 1000, None),
])
def test_relative_dryback(peak, now, dry, expected):
    assert st.relative_dryback(peak, now, dry) == expected


def test_summary_median_control_driest_safety():
    s = summary(pot(weight_at(10)), pot(weight_at(20)), pot(weight_at(70)))
    assert s.control_dryback == 20.0
    assert s.safety_dryback == 70.0
    assert s.pots == 3


def test_summary_ignores_uncalibrated_pots():
    bad = st.Pot(weight=1000, w_dry=2000, w_fc=1500)
    assert st.summarize_pots([bad], POT) is None
    assert summary(bad, pot(weight_at(30))).pots == 1


def test_summary_peak_falls_back_to_fc():
    s = summary(pot(weight_at(40), w_peak=None))
    assert s.control_dryback == 40.0


def test_summary_hold_and_since_shot():
    p = pot(2400.0, w_peak=2450.0, w_peak_target=2500.0)
    s = summary(p)
    assert s.since_shot_ml == 50.0
    assert s.hold_dryback == pytest.approx(100 / 1500 * 100, abs=0.01)
    assert s.to_fc_ml == 100.0 and s.above_fc is False


# --------------------------------------------------------------------------- #
# Saturation / anti-drown (R27)
# --------------------------------------------------------------------------- #
@pytest.mark.parametrize("fc,learned,expected", [
    (2500, None, 2590.0),      # FC + 3 % of 3 L
    (2500, 2650, 2650),        # learned
    (2500, 2400, 2590.0),      # learned below FC is ignored
    (None, 2650, None),
])
def test_saturation_weight(fc, learned, expected):
    assert st.saturation_weight(fc, learned, POT) == expected


def test_anti_drown_at_saturation_not_fc():
    assert st.anti_drown(summary(pot(FC + 10))) is False      # above FC still allowed
    assert st.anti_drown(summary(pot(FC + 90))) is True       # at W_sat
    # wettest pot decides the lock
    assert st.anti_drown(summary(pot(2000), pot(2000), pot(FC + 100))) is True


# --------------------------------------------------------------------------- #
# Safety: wilting (R23) and substrate wet (R24)
# --------------------------------------------------------------------------- #
@pytest.mark.parametrize("dryback,wilt,expected", [
    (59.0, None, False),
    (61.0, None, True),       # stretch max 50 + 10
    (30.0, 2300.0, True),     # weight below W_wilt
    (30.0, 0.0, False),       # 0 = off
])
def test_wilting(dryback, wilt, expected):
    s = summary(pot(weight_at(dryback), w_wilt=wilt))
    assert st.is_wilting(targets("stretch"), s) is expected


def test_wilting_uses_driest_pot():
    s = summary(pot(weight_at(20)), pot(weight_at(20)), pot(weight_at(65)))
    assert st.is_wilting(targets("stretch"), s) is True


@pytest.mark.parametrize("phase,first,dryback,expected", [
    ("stretch", False, 29.0, True),
    ("stretch", False, 30.0, False),
    ("bulk", False, 15.0, True),
    ("veg", True, 5.0, False),   # first dryback mode never reports wet
])
def test_substrate_wet(phase, first, dryback, expected):
    assert st.is_substrate_wet(targets(phase, first), dryback) is expected


# --------------------------------------------------------------------------- #
# P1 end conditions (R8) and shot sizes (R7, R9)
# --------------------------------------------------------------------------- #
@pytest.mark.parametrize("phase,weight,runoff_ml,shots,expected", [
    ("bulk", FC - 50, 100, 3, False),     # vegetative: below FC
    ("bulk", FC + 10, 30, 5, False),      # at FC but runoff < 2 % (60 mL)
    ("bulk", FC + 10, 60, 5, True),       # at FC and runoff seen
    ("bulk", FC + 95, 0, 5, True),        # full saturation
    ("bulk", 1500, 0, 15, True),          # shot cap
    ("stretch", FC - 50, 0, 3, False),    # generative: 50 mL left > 30 mL (1 %)
    ("stretch", FC - 20, 0, 3, True),     # less than 1 % left to FC
    ("stretch", FC + 10, 0, 3, True),
])
def test_p1_complete(phase, weight, runoff_ml, shots, expected):
    s = summary(pot(weight, w_peak=weight))
    assert st.p1_complete(targets(phase), s, runoff_ml, shots, POT) is expected


@pytest.mark.parametrize("phase,weight,expected", [
    ("bulk", 2000, 90.0),      # 3 % of 3 L
    ("bulk", FC + 10, 90.0),   # vegetative may go above FC
    ("stretch", 2000, 90.0),
    ("stretch", FC - 40, 40.0),  # generative: never past FC
])
def test_p1_shot_ml(phase, weight, expected):
    assert st.p1_shot_ml(targets(phase), summary(pot(weight, w_peak=weight)), POT) == expected


@pytest.mark.parametrize("since_ml,expected", [(10, 30.0), (75, 75.0), (300, 180.0)])
def test_p2_shot_ml_clamped(since_ml, expected):
    assert st.p2_shot_ml(since_ml, POT) == expected


@pytest.mark.parametrize("ml,expected", [(100, 100), (500, 180.0), (-5, 0.0)])
def test_max_single_shot(ml, expected):
    assert st.clamp_shot_ml(ml, POT) == expected


@pytest.mark.parametrize("phase,hold,expected", [
    ("stretch", 2.9, False), ("stretch", 3.0, True),
    ("veg", 19.0, False), ("veg", 21.0, True),
])
def test_p2_due(phase, hold, expected):
    w = weight_at(hold, peak=FC)
    s = summary(pot(w, w_peak=w, w_peak_target=FC))
    assert st.p2_shot_due(targets(phase), s) is expected


# --------------------------------------------------------------------------- #
# Rates and last shot (R16, R17)
# --------------------------------------------------------------------------- #
@pytest.mark.parametrize("a,b,h,expected", [
    (10, 20, 2, 5.0), (20, 10, 2, 0.0), (10, 20, 0.1, None), (None, 20, 2, None),
])
def test_rate(a, b, h, expected):
    assert st.rate_pct_h(a, b, h) == expected


def test_mean_rate_window_and_push():
    assert st.mean_rate([1, 2, 3, 4]) == 3.0
    assert st.mean_rate([None, None]) is None
    assert st.push_rate([1, 2, 3], 4) == [2, 3, 4]
    assert st.push_rate([1], None) == [1]


@pytest.mark.parametrize("target,day,night,p0,prev,expected", [
    (45, None, None, None, None, 180),       # fallback 3 h
    (45, 6.0, 2.0, 2.0, None, 190),          # (45 - 2*12 - 2*1) / 6 %/h = 3.17 h
    (45, 6.0, 2.0, 2.0, 200, 190),           # within +-15 of the previous day
    (45, 6.0, 2.0, 2.0, 120, 135),           # clamped to prev + 15
    (20, 6.0, 2.0, 2.0, None, 0),            # night alone exceeds target -> water until lights-off
    (90, 1.0, 0.0, 0.0, None, 660),          # capped at photoperiod - 1 h
])
def test_plan_last_shot_lead(target, day, night, p0, prev, expected):
    assert st.plan_last_shot_lead(target, day, night, p0, 12.0, 1.0, 12.0, prev) == expected


# --------------------------------------------------------------------------- #
# Runoff (% of substrate, R2)
# --------------------------------------------------------------------------- #
@pytest.mark.parametrize("drain,expected", [(0, 0.0), (240, 8.0), (480, 16.0), (None, None)])
def test_runoff_pct(drain, expected):
    assert st.runoff_pct_of_substrate(drain, POT) == expected


@pytest.mark.parametrize("value,expected", [(None, None), (5, "low"), (10, "optimal"), (20, "high")])
def test_band_status(value, expected):
    assert st.band_status(value, 8, 16) == expected


# --------------------------------------------------------------------------- #
# Pump: seconds, flow learning, saturation learning, derived caps
# --------------------------------------------------------------------------- #
@pytest.mark.parametrize("ml,flow,expected", [(90, 67, 90 / 67 * 60), (90, 0, 0.0), (0, 67, 0.0)])
def test_shot_seconds(ml, flow, expected):
    assert st.shot_seconds(ml, flow) == pytest.approx(expected)


@pytest.mark.parametrize("gain,runtime,w_after,accepted,sample", [
    (60.0, 60.0, 2000.0, True, 60.0),     # 60 g in 60 s = 60 mL/min
    (60.0, 60.0, 2600.0, False, None),    # ended above FC: runoff possible
    (5.0, 60.0, 2000.0, False, None),     # gain below 0.5 % (15 g)
    (60.0, 2.0, 2000.0, False, None),     # too short
    (3000.0, 30.0, 2000.0, False, None),  # implausible 6000 mL/min
    (None, 60.0, 2000.0, False, None),
])
def test_learn_flow_sample(gain, runtime, w_after, accepted, sample):
    ema, n, ok = st.learn_flow(None, 0, gain, runtime, w_after, FC, POT)
    assert ok is accepted
    assert ema == sample and n == (1 if accepted else 0)


def test_learn_flow_ema_and_effective():
    ema, n, _ = st.learn_flow(60.0, 1, 40.0, 60.0, 2000.0, FC, POT)
    assert ema == pytest.approx(0.3 * 40 + 0.7 * 60) and n == 2
    assert st.effective_flow(ema, n, 67.0) == 67.0        # not enough samples yet
    assert st.effective_flow(ema, 3, 67.0) == ema
    assert st.effective_flow(None, 5, 67.0) == 67.0


@pytest.mark.parametrize("prev,w_off,drain,expected", [
    (None, 2650.0, 60.0, 2650.0),
    (2600.0, 2700.0, 60.0, 2630.0),
    (2600.0, 2700.0, 10.0, 2600.0),   # too little runoff
    (2600.0, 2400.0, 60.0, 2600.0),   # stale reading below FC
    (None, None, 60.0, None),
])
def test_learn_saturation(prev, w_off, drain, expected):
    assert st.learn_saturation(prev, w_off, FC, drain, POT) == expected


@pytest.mark.parametrize("flow,expected", [(67.0, 202), (20.0, 675), (1000.0, 60)])
def test_derived_max_shot_seconds(flow, expected):
    assert st.derived_max_shot_seconds(POT, flow, 60) == expected


@pytest.mark.parametrize("flow,expected", [(67.0, 45), (20.0, 150), (1000.0, 30)])
def test_derived_daily_runtime(flow, expected):
    assert st.derived_daily_runtime_min(POT, flow, 30) == expected


# --------------------------------------------------------------------------- #
# Light window
# --------------------------------------------------------------------------- #
@pytest.mark.parametrize("now,on,off", [
    (datetime(2026, 12, 8, 7, 0), datetime(2026, 12, 8, 6, 0), datetime(2026, 12, 8, 18, 0)),
    (datetime(2026, 12, 8, 5, 0), datetime(2026, 12, 7, 6, 0), datetime(2026, 12, 7, 18, 0)),
    (datetime(2026, 12, 8, 6, 0), datetime(2026, 12, 8, 6, 0), datetime(2026, 12, 8, 18, 0)),
])
def test_light_window(now, on, off):
    assert st.light_window(now, 6 * 60, 12.0) == (on, off)


# --------------------------------------------------------------------------- #
# Day state machine (decide)
# --------------------------------------------------------------------------- #
def day(phase="P0", **kw):
    base = dict(key="2026-12-08", phase=phase, last_shot_at=(ON - timedelta(hours=10)).isoformat())
    base.update(kw)
    return st.DayState(**base)


def run(now, t, s, d, rate=None):
    return st.decide(now, ON, OFF, t, s, d, POT, rate)


@pytest.mark.parametrize("minutes,dryback,lights_on_db,phase,shot,reason", [
    (30, 45, 44, "P0", 0.0, "p0"),            # before lights-on + 2 h (stretch)
    (61, 45, 44, "P0", 0.0, "p0"),            # stretch: no first shot at +1 h yet
    (121, 45, 44, "P1", 90.0, "p1"),          # stretch: first shot at +2 h (CCI)
    (30, 45, 39, "P1", 90.0, "p1"),           # R6: P0 dryback > 5 % -> early start
    (130, 25, 24, "P0", 0.0, "substrate_wet"),  # R24: wet -> delay (after the stretch +2 h)
    (30, 25, 24, "P0", 0.0, "p0"),
    (241, 25, 24, "P1", 90.0, "p1"),          # delay ends at +4 h
])
def test_p0(minutes, dryback, lights_on_db, phase, shot, reason):
    s = summary(pot(weight_at(dryback)))
    d = run(ON + timedelta(minutes=minutes), targets("stretch"), s, day(lights_on_dryback=lights_on_db))
    assert (d.phase, d.shot_ml, d.reason) == (phase, shot, reason)
    assert d.wet is (reason == "substrate_wet")


@pytest.mark.parametrize("phase,delay", [
    ("veg", 60), ("stretch", 120), ("bulk", 60), ("ripen", 60),
])
def test_p0_next_shot_time(phase, delay):
    s = summary(pot(weight_at(45)))
    d = run(ON + timedelta(minutes=10), targets(phase), s, day(lights_on_dryback=45))
    assert d.next_shot_at == ON + timedelta(minutes=delay)


@pytest.mark.parametrize("phase,minutes,lights_on_db,p1", [
    ("bulk", 61, 44, True),      # +1 h outside stretch
    ("stretch", 61, 44, False),  # stretch waits until +2 h
    ("stretch", 61, 39, True),   # R6 early start (P0 dryback > 5 %) still applies in stretch
    ("stretch", 30, 39, True),
])
def test_first_shot_delay_per_phase(phase, minutes, lights_on_db, p1):
    s = summary(pot(weight_at(45)))
    d = run(ON + timedelta(minutes=minutes), targets(phase), s, day(lights_on_dryback=lights_on_db))
    assert (d.phase == "P1") is p1


def test_stretch_wilting_shot_before_first_shot_delay():
    """The emergency shot is never held back by the later stretch start."""
    t = targets("stretch")
    s = summary(pot(weight_at(t.wilting_dryback + 1)))
    d = run(ON + timedelta(minutes=20), t, s, day(lights_on_dryback=40))
    assert d.wilting and d.kind == "emergency" and d.shot_ml > 0


def test_last_shot_lead_respects_first_shot_delay():
    # without rates the 3 h fallback stays; the cap follows the first-shot delay
    assert st.plan_last_shot_lead(90, 0.1, 1.0, 0.0, 12.0, 2.0, 3.0, None, 120) == 60
    assert st.plan_last_shot_lead(90, 0.1, 1.0, 0.0, 12.0, 1.0, 3.0, None) == 120


@pytest.mark.parametrize("dryback,phase,done", [(30, "P0", False), (50, "P1", True)])
def test_first_dryback_after_transplant(dryback, phase, done):
    s = summary(pot(weight_at(dryback)))
    d = run(ON + timedelta(hours=3), targets("veg", True), s, day(lights_on_dryback=dryback))
    assert d.phase == phase and d.first_dryback_done is done


def test_p1_interval_and_shot():
    t = targets("bulk")
    w = weight_at(20)
    s = summary(pot(w, w_peak=w))
    now = ON + timedelta(hours=2)
    recent = day("P1", last_shot_at=(now - timedelta(minutes=10)).isoformat(), p1_shots=2)
    d = run(now, t, s, recent)
    assert d.shot_ml == 0 and d.next_shot_at == now + timedelta(minutes=10)
    due = day("P1", last_shot_at=(now - timedelta(minutes=20)).isoformat(), p1_shots=2)
    assert run(now, t, s, due).shot_ml == 90.0


def test_p1_to_p2_vegetative_after_runoff():
    t = targets("bulk")
    s = summary(pot(FC + 20, w_peak=FC + 20))
    now = ON + timedelta(hours=3)
    d = run(now, t, s, day("P1", p1_shots=8, p1_runoff_ml=70))
    assert d.phase == "P2" and d.p1_done and d.shot_ml == 0


def test_p1_generative_last_shot_fills_to_fc():
    t = targets("stretch")
    s = summary(pot(FC - 50, w_peak=FC - 50))
    d = run(ON + timedelta(hours=3), t, s, day("P1", p1_shots=5))
    assert d.kind == "p1" and d.shot_ml == 50.0


def test_p2_hold_and_shot_size():
    t = targets("stretch")
    planned = (OFF - timedelta(hours=2)).isoformat()
    now = ON + timedelta(hours=5)
    last = (now - timedelta(minutes=45)).isoformat()
    # 2 % below the peak target: hold
    w = weight_at(2, peak=FC)
    s = summary(pot(w, w_peak=FC, w_peak_target=FC))
    d = run(now, t, s, day("P2", planned_last_shot_at=planned, last_shot_at=last), rate=4.0)
    assert d.phase == "P2" and d.shot_ml == 0
    assert d.next_shot_at == now + timedelta(hours=1 / 4.0)  # (3 - 2) % at 4 %/h
    # 4 % below: shot = measured dryback since the last shot (60 g)
    w = weight_at(4, peak=FC)
    s = summary(pot(w, w_peak=FC, w_peak_target=FC))
    d = run(now, t, s, day("P2", planned_last_shot_at=planned, last_shot_at=last))
    assert d.kind == "p2" and d.shot_ml == 60.0


def test_p2_respects_min_gap():
    t = targets("stretch")
    now = ON + timedelta(hours=5)
    w = weight_at(4, peak=FC)
    s = summary(pot(w, w_peak=FC, w_peak_target=FC))
    d = run(now, t, s, day("P2", last_shot_at=(now - timedelta(minutes=5)).isoformat()))
    assert d.shot_ml == 0 and d.reason == "p2_interval"


def test_veg_no_p2_until_20_pct():
    t = targets("veg")
    now = ON + timedelta(hours=5)
    w = weight_at(15, peak=FC)
    s = summary(pot(w, w_peak=FC, w_peak_target=FC))
    assert run(now, t, s, day("P2")).shot_ml == 0
    w = weight_at(21, peak=FC)
    s = summary(pot(w, w_peak=FC, w_peak_target=FC))
    assert run(now, t, s, day("P2")).kind == "p2"


def test_p2_to_p3_at_planned_last_shot():
    t = targets("stretch")
    now = OFF - timedelta(hours=1)
    w = weight_at(10, peak=FC)
    s = summary(pot(w, w_peak=FC, w_peak_target=FC))
    d = run(now, t, s, day("P2", planned_last_shot_at=(OFF - timedelta(hours=2)).isoformat()))
    assert d.phase == "P3" and d.shot_ml == 0


@pytest.mark.parametrize("hours_after_on", [13, 20])
def test_night_is_p3_without_shots(hours_after_on):
    s = summary(pot(weight_at(40)))
    d = run(ON + timedelta(hours=hours_after_on), targets("stretch"), s, day("P2"))
    assert d.phase == "P3" and d.shot_ml == 0


@pytest.mark.parametrize("hours_after_on,phase", [(3, "P2"), (20, "P3")])
def test_emergency_shot_day_and_night(hours_after_on, phase):
    s = summary(pot(weight_at(65)))
    now = ON + timedelta(hours=hours_after_on)
    d = run(now, targets("stretch"), s, day("P2", last_shot_at=(now - timedelta(hours=2)).isoformat()))
    assert d.kind == "emergency" and d.shot_ml == 60.0 and d.wilting and d.phase == phase


def test_emergency_waits_min_gap():
    s = summary(pot(weight_at(65)))
    now = ON + timedelta(hours=20)
    d = run(now, targets("stretch"), s, day("P3", last_shot_at=(now - timedelta(minutes=5)).isoformat()))
    assert d.shot_ml == 0 and d.wilting


def test_saturated_blocks_p1_shot():
    s = summary(pot(FC + 100, w_peak=FC + 100))
    # generative stops at FC anyway; use vegetative with saturation, no runoff measured
    d = run(ON + timedelta(hours=2), targets("bulk"), s, day("P1", p1_shots=2))
    assert d.phase == "P2" and d.p1_done  # saturation ends P1 (R8)


def test_day_state_roundtrip_and_new_day():
    d = day("P2", p1_shots=4, lead_min=120)
    again = st.DayState.from_dict({**d.to_dict(), "unknown": 1})
    assert again == d
    nd = d.new_day("2026-12-09")
    assert nd.phase == "P0" and nd.p1_shots == 0
    assert nd.last_shot_at == d.last_shot_at and nd.lead_min == 120
    assert st.DayState.from_dict(None) == st.DayState()


# --------------------------------------------------------------------------- #
# Dryback status: the P3 band judges only the night dryback (dmi-e5d.11)
# --------------------------------------------------------------------------- #
@pytest.mark.parametrize("p3,date,light,expected", [
    (None, None, True, "day"),              # P1/P2 without a night value: neutral, no alert
    (None, None, False, "waiting"),         # first night still running
    (22.0, "2026-12-08", True, "low"),      # measured at today's first shot: judged
    (45.0, "2026-12-08", True, "optimal"),
    (55.0, "2026-12-08", False, "high"),
    (22.0, "2026-12-07", True, "low"),      # P0 of the next day: yesterday's value counts
    (22.0, "2026-12-05", True, "day"),      # stale value is not judged
    (22.0, "bad", True, "day"),
])
def test_night_dryback_status(p3, date, light, expected):
    assert st.night_dryback_status(p3, date, "2026-12-08", light, (40.0, 50.0)) == expected


def test_night_dryback_status_without_band():
    assert st.night_dryback_status(22.0, "2026-12-08", "2026-12-08", True, None) == "day"
    assert st.night_dryback_status(22.0, "2026-12-08", "2026-12-08", False, (0.0, 0.0)) == "waiting"


def test_replanned_last_shot_follows_lights_off():
    off = datetime(2026, 12, 8, 19, 0)
    # plan made with an 18 h window (lights-off 02:00, lead 180 min -> 23:00)
    old = datetime(2026, 12, 8, 23, 0).isoformat()
    assert st.replanned_last_shot(old, 180, off) == datetime(2026, 12, 8, 16, 0).isoformat()
    assert st.replanned_last_shot(datetime(2026, 12, 8, 16, 0).isoformat(), 180, off) is None
    assert st.replanned_last_shot(old, None, off) is None


# --------------------------------------------------------------------------- #
# Emergency shot, missed peak, calibration check
# --------------------------------------------------------------------------- #
def test_emergency_shot_does_not_restart_the_night():
    w = weight_at(62)
    s = summary(pot(w, w_peak=w + 30, w_peak_day=FC))
    assert s.day_dryback == pytest.approx(62, abs=0.1)
    assert s.control_dryback < 6  # since the emergency shot


def test_no_wet_delay_after_an_emergency_shot():
    """A pot that nearly wilted must not wait as "still wet"."""
    t = targets("stretch")
    w = weight_at(58)
    now = ON + timedelta(minutes=t.first_shot_delay_min + 5)
    s = summary(pot(w, w_peak=w + 10, w_peak_day=FC))
    d = run(now, t, s, day("P0", lights_on_dryback=57.0,
                           last_shot_at=(now - timedelta(hours=1)).isoformat()))
    assert d.kind == "p1" and not d.wet


def test_new_day_keeps_emergency_and_missed_peak():
    d = day("P3", emergency_at=ON.isoformat(), peak_missed_ml=700.0).new_day("2026-12-09")
    assert d.emergency_since(ON) and not d.emergency_since(ON + timedelta(minutes=1))
    assert d.peak_missed_ml == 700.0


@pytest.mark.parametrize("shots,weight,expected", [
    (15, 1900.0, 600.0),   # cap reached, 20 % of the substrate missing
    (15, 2400.0, None),    # cap reached, nearly full
    (9, 1900.0, None),     # P1 still has shots left
])
def test_peak_missed(shots, weight, expected):
    assert st.peak_missed_ml(summary(pot(weight)), shots, POT) == expected


@pytest.mark.parametrize("dry,fc,issue", [
    (900, 2700, None), (DRY, FC, None), (2400, 5400, "high"),
    (1000, 1400, "low"), (2700, 900, "reversed"), (None, 2700, None), (900, None, None),
])
def test_calibration_issue(dry, fc, issue):
    r = st.calibration_issue(dry, fc, POT)
    assert (r[0] if r else None) == issue


def test_wilting_limit_does_not_sink_with_the_peak():
    """A pot that was only half refilled gets the emergency shot at the same weight."""
    t = targets("stretch")
    limit = weight_at(t.wilting_dryback)
    half = FC - 600
    assert st.is_wilting(t, summary(pot(limit - 10, w_peak=half))) is True
    assert st.is_wilting(t, summary(pot(limit + 10, w_peak=half))) is False


# --------------------------------------------------------------------------- #
# Full-pot detection in P1
# --------------------------------------------------------------------------- #
def _p1(*pots, **kw):
    now = ON + timedelta(hours=4)
    base = dict(p1_shots=3, p1_need_ml=600.0, p1_given_ml=270.0,
                last_shot_at=(now - timedelta(minutes=21)).isoformat())
    return run(now, targets("stretch"), summary(*pots), day("P1", **{**base, **kw}))


def test_p1_goes_on_past_fc_until_the_pot_is_full():
    assert _p1(pot(FC, full=False)).kind == "p1"
    assert _p1(pot(FC, full=True)).p1_done


def test_p1_waits_for_the_thirsty_pot():
    assert _p1(pot(FC, full=True), pot(FC - 400, full=False)).kind == "p1"
    assert _p1(pot(FC, full=True), pot(FC - 40, full=True)).p1_done


def test_p1_does_not_wait_for_a_pot_without_water():
    assert _p1(pot(FC, full=True), pot(FC - 600, full=False, skip=True)).p1_done


def test_p1_shot_count_no_longer_ends_an_unfilled_pot():
    assert _p1(pot(FC - 500, full=False), p1_shots=st.P1_MAX_SHOTS + 2).kind == "p1"


def test_p1_water_limit():
    d = _p1(pot(FC - 500, full=False), p1_given_ml=600 * st.P1_WATER_FACTOR + 0.15 * POT + 1)
    assert d.p1_done and d.reason == "p1_water_limit" and d.shot_ml == 0
    first = _p1(pot(FC - 500, full=False, known=False), p1_given_ml=600 * st.P1_WATER_FACTOR + 0.15 * POT + 1)
    assert first.kind == "p1"  # an unknown plant may be heavy, more room on the first day


@pytest.mark.parametrize("missing,uptake,expected", [
    (300, 0, 90.0), (900, 0, 90.0), (1200, 0, 120.0), (1200, 90, 150.0), (3000, 0, 180.0),
    (300, 200, 126.7),  # thirsty plant: 67 mL drunk between two shots
])
def test_p1_shot_grows_only_when_much_is_missing(missing, uptake, expected):
    s = st.summarize_pots([st.Pot(4000 - missing, 500, 4000, full=False)], POT)
    assert st.p1_shot_ml(targets("stretch"), s, POT, uptake) == expected


def test_catch_up_after_a_pause_past_the_last_shot():
    t = targets("stretch")
    now = OFF - timedelta(hours=2)
    s = summary(pot(weight_at(12), w_peak=FC, w_peak_target=FC))
    plan = (OFF - timedelta(hours=3)).isoformat()
    last = (now - timedelta(hours=2)).isoformat()
    assert run(now, t, s, day("P2", planned_last_shot_at=plan, last_shot_at=last)).shot_ml == 0
    d = run(now, t, s, day("P2", planned_last_shot_at=plan, last_shot_at=last, catch_up=True))
    assert d.kind == "p2" and d.reason == "catch_up"
    full = summary(pot(FC, w_peak=FC, w_peak_target=FC))
    assert run(now, t, full, day("P3", catch_up=True, last_shot_at=last)).reason == "catch_up_done"
    late = OFF - timedelta(minutes=20)
    assert run(late, t, s, day("P3", catch_up=True, last_shot_at=last)).shot_ml == 0


def test_full_bucket_waters_at_the_middle_of_the_night_target():
    """Only emergency shots run: never drier than a normal night, at most 45 %."""
    from dataclasses import replace

    def limit(lo, hi, **kw):
        t = st.targets_for("stretch", (lo, hi))
        assert t.wilting_dryback == hi + 10
        return replace(t, emergency_only=True, **kw).wilting_dryback

    assert limit(40, 50) == 45
    assert limit(30, 40) == 35
    assert limit(40, 50, dryback_min=50.0) == 45  # raised target
    assert limit(50, 50, first_dryback=True) == 50  # wanted after a transplant
