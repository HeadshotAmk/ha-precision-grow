"""Root zone (rootzone.py), steering feedback and pot config helpers.

rootzone.py, steering.py and const.py have no Home Assistant imports, so they
are loaded straight from their files. Table-driven, naive datetimes.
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


rz = _load("pg_rootzone", "rootzone.py")
st = _load("pg_steering_rz", "steering.py")
const = _load("pg_const_rz", "const.py")

NOW = datetime(2026, 12, 8, 12, 0)


def ts(days_ago: float = 0.0, hours: float = 0.0) -> str:
    return (NOW - timedelta(days=days_ago, hours=hours)).isoformat()


def test_phase_keys_match_const():
    assert (rz.PHASE_VEG, rz.PHASE_STRETCH, rz.PHASE_BULK, rz.PHASE_RIPEN) == (
        const.PHASE_VEG, const.PHASE_STRETCH, const.PHASE_BULK, const.PHASE_RIPEN
    )


# --------------------------------------------------------------------------- #
# Bands
# --------------------------------------------------------------------------- #
@pytest.mark.parametrize(
    ("phase", "week", "band"),
    [
        ("veg", None, (1.33, 1.67)),
        ("veg", 3, (1.33, 1.67)),
        ("stretch", 1, (2.0, 2.33)),
        ("stretch", 3, (2.0, 2.33)),
        ("stretch", 4, (1.67, 2.0)),
        ("bulk", 6, (1.67, 2.0)),
        ("bulk", 7, (1.33, 1.67)),
        ("ripen", 8, (1.0, 1.17)),
        ("ripen", 9, (1.0, 1.17)),
        ("stretch", None, (2.0, 2.33)),
        ("bulk", None, (1.67, 2.0)),
        ("ripen", None, (1.0, 1.17)),
        ("clone", None, None),
        ("drying", 10, None),
        (None, None, None),
    ],
)
def test_ratio_band(phase, week, band):
    assert rz.ratio_band(phase, week) == band


@pytest.mark.parametrize(
    ("phase", "ref", "ph"),
    [
        ("veg", (3.0, 5.0), (5.8, 6.2)),
        ("stretch", (4.0, 10.0), (5.9, 6.3)),
        ("bulk", (3.5, 6.0), (5.9, 6.3)),
        ("ripen", (3.0, 4.0), (5.9, 6.3)),
        ("clone", None, None),
    ],
)
def test_reference_bands(phase, ref, ph):
    assert rz.substrate_ec_reference(phase) == ref
    assert rz.runoff_ph_band(phase) == ph


@pytest.mark.parametrize(
    ("value", "band", "status"),
    [
        (1.5, (1.33, 1.67), "optimal"),
        (1.33, (1.33, 1.67), "optimal"),
        (1.2, (1.33, 1.67), "low"),
        (1.8, (1.33, 1.67), "high"),
        (None, (1.33, 1.67), None),
        (1.5, None, None),
    ],
)
def test_band_status(value, band, status):
    assert rz.band_status(value, band) == status


@pytest.mark.parametrize(
    ("bias", "band"),
    [(0, (8.0, 16.0)), (1, (12.0, 16.0)), (2, (12.0, 16.0)), (-1, (8.0, 12.0)), (-2, (8.0, 12.0))],
)
def test_biased_runoff_band(bias, band):
    assert rz.biased_runoff_band(8.0, 16.0, bias) == band


# --------------------------------------------------------------------------- #
# Log entries
# --------------------------------------------------------------------------- #
@pytest.mark.parametrize(
    ("entry", "ec", "ph", "pot"),
    [
        ({"ec": 2.5, "ph": 6.1, "pot": 2}, 2.5, 6.1, 2),
        ({"runoff_ec": 2.4, "runoff_ph": 6.0}, 2.4, 6.0, 1),   # legacy entry
        ({"ec": "2.2", "ph": None, "pot": "3"}, 2.2, None, 3),
        ({"ec": None, "runoff_ec": 1.9, "pot": 0}, 1.9, None, 1),
        ({"ec": "x", "pot": "abc"}, None, None, 1),
    ],
)
def test_log_normalizers(entry, ec, ph, pot):
    assert rz.log_ec(entry) == ec
    assert rz.log_ph(entry) == ph
    assert rz.log_pot(entry) == pot


def test_last_runoff_for_pot():
    logs = [
        {"ts": ts(5), "runoff_ec": 2.0, "runoff_ph": 6.0},          # legacy -> pot 1
        {"ts": ts(3), "pot": 2, "ec": 2.8, "ph": 6.1},
        {"ts": ts(2), "pot": 1, "ec": 3.1, "ph": 6.2},
        {"ts": ts(1), "pot": 2, "ec": None, "ph": 6.0},             # no EC -> skipped
    ]
    assert rz.last_runoff_for_pot(logs, 1)["ec"] == 3.1
    assert rz.last_runoff_for_pot(logs, 2)["ec"] == 2.8
    assert rz.last_runoff_for_pot(logs, 3) is None
    assert rz.last_runoff_for_pot([], 1) is None


@pytest.mark.parametrize(
    ("fills", "runoff_ts", "expected_ec"),
    [
        ([], NOW, None),
        ([{"ts": ts(4), "ec": 1.8}], NOW, 1.8),
        # fill logged 10 min before the runoff = new tank, the older one fed it
        ([{"ts": ts(4), "ec": 1.8}, {"ts": ts(0, 0.17), "ec": 2.0}], NOW, 1.8),
        ([{"ts": ts(4), "ec": 1.8}, {"ts": ts(0, 2), "ec": 2.0}], NOW, 2.0),
        # only a fill right before the runoff: use it
        ([{"ts": ts(0, 0.1), "ec": 2.0}], NOW, 2.0),
        ([{"ts": ts(4), "ec": 1.8}], None, 1.8),
        ([{"ts": ts(4), "ec": None}], NOW, None),
    ],
)
def test_feed_for_runoff(fills, runoff_ts, expected_ec):
    fill = rz.feed_for_runoff(fills, runoff_ts)
    assert (fill["ec"] if fill else None) == expected_ec


# --------------------------------------------------------------------------- #
# Single values
# --------------------------------------------------------------------------- #
@pytest.mark.parametrize(
    ("runoff", "feed", "ratio"),
    [(3.0, 2.0, 1.5), (2.0, 2.0, 1.0), (3.0, 0.0, None), (None, 2.0, None), (3.0, None, None)],
)
def test_ec_ratio(runoff, feed, ratio):
    assert rz.ec_ratio(runoff, feed) == ratio


@pytest.mark.parametrize(
    ("runoff", "feed", "delta", "status"),
    [
        (6.2, 5.9, 0.3, "ok"),
        (5.9, 5.9, 0.0, "ok"),
        (5.96, 5.98, -0.02, "ok"),  # below the accuracy of a pH meter
        (5.8, 5.9, -0.1, "too_wet"),
        (5.7, 5.9, -0.2, "too_wet"),
        (None, 5.9, None, None),
        (6.0, None, None, None),
    ],
)
def test_ph_delta(runoff, feed, delta, status):
    d = rz.ph_delta(runoff, feed)
    assert d == delta
    assert rz.ph_delta_status(d) == status


@pytest.mark.parametrize(
    ("pcts", "trend"),
    [
        ([], None),
        ([None, None], None),
        ([2.0, 3.0], "rising"),       # below 8-16 % -> stacking
        ([20.0, 18.0], "falling"),    # above -> EC falls
        ([10.0, 12.0], "stable"),
        ([None, 4.0, 10.0], "rising"),  # mean 7.0
    ],
)
def test_runoff_trend(pcts, trend):
    assert rz.runoff_trend(pcts, 8.0, 16.0) == trend


@pytest.mark.parametrize(
    ("history", "today", "days"),
    [
        ([], None, 0),
        ([0.0, 0.0], None, 2),
        ([5.0, 0.0, 0.2], None, 2),
        ([0.0, 0.0, 0.0], 3.0, 0),      # runoff today resets
        ([0.0, 0.0, 0.0], 0.1, 3),      # today below threshold does not reset
        ([0.0, None, 0.0], None, 1),    # unmeasured day ends the count
        ([0.0, 0.5], None, 0),          # 0.5 % counts as runoff
    ],
)
def test_days_without_runoff(history, today, days):
    assert rz.days_without_runoff(history, today) == days


@pytest.mark.parametrize(
    ("ok", "total", "result"),
    [(0, 0, None), (7, 10, True), (6, 10, False), (10, 10, True), (0, 5, False)],
)
def test_climate_in_range(ok, total, result):
    assert rz.climate_in_range(ok, total) is result


# --------------------------------------------------------------------------- #
# Per pot / summary
# --------------------------------------------------------------------------- #
FILLS = [{"ts": ts(5), "ec": 2.0, "ph": 5.9}]


def test_estimate_pot_from_tank_log():
    logs = [{"ts": ts(1), "pot": 1, "ec": 3.0, "ph": 6.2, "volume_ml": 150, "fresh": False}]
    p = rz.estimate_pot(1, logs, FILLS, NOW, (1.33, 1.67))
    assert p.substrate_ec == 3.0
    assert p.feed_ec == 2.0 and p.feed_ph == 5.9
    assert p.ratio == 1.5 and p.ratio_status == "optimal"
    assert p.ph_delta == 0.3 and p.ph_status == "ok"
    assert p.aged is True and p.stale is False and p.age_days == 1.0
    assert p.volume_ml == 150


@pytest.mark.parametrize(
    ("entry", "fills", "live", "ratio", "aged", "stale"),
    [
        ({"ts": ts(1), "ec": 4.0, "ph": 6.0, "fresh": True}, FILLS, (None, None), 2.0, False, False),
        ({"ts": ts(20), "ec": 3.0, "ph": 6.0}, FILLS, (None, None), 1.5, True, True),
        # no tank log: live tank sensor as feed
        ({"ts": ts(1), "ec": 3.0, "ph": 6.0}, [], (1.5, 5.8), 2.0, True, False),
        ({"ts": ts(1), "ec": 3.0, "ph": 6.0}, [], (None, None), None, True, False),
    ],
)
def test_estimate_pot_table(entry, fills, live, ratio, aged, stale):
    p = rz.estimate_pot(1, [entry], fills, NOW, (1.33, 1.67), live)
    assert p.ratio == ratio
    assert p.aged is aged
    assert p.stale is stale


def test_estimate_pot_without_log():
    assert rz.estimate_pot(2, [{"ts": ts(1), "pot": 1, "ec": 3.0}], FILLS, NOW, None) is None


def _pot(ec, ph, fresh=True, age=1):
    return rz.estimate_pot(
        1, [{"ts": ts(age), "ec": ec, "ph": ph, "fresh": fresh}], FILLS, NOW, (1.33, 1.67)
    )


def test_summarize_median_and_worst():
    pots = [_pot(2.6, 6.1), _pot(3.0, 6.0), _pot(4.0, 5.8)]
    s = rz.summarize_rootzone(pots, (1.33, 1.67), "stable")
    assert s.substrate_ec == 3.0
    assert s.ratio == 1.5 and s.ratio_status == "optimal"
    assert s.ph_delta == 0.1 and s.ph_wet is False      # median pot healthy
    assert s.ph_delta_worst == -0.1 and s.ph_wet_warning is True
    assert s.aged is False and s.stale is False
    assert s.trend == "stable" and s.pots == 3


@pytest.mark.parametrize(
    ("pots", "aged", "stale"),
    [
        ([("f", 1), ("a", 1)], True, False),
        ([("f", 20), ("f", 1)], False, False),
        ([("f", 20), ("a", 30)], True, True),
    ],
)
def test_summarize_flags(pots, aged, stale):
    items = [_pot(3.0, 6.1, fresh=f == "f", age=a) for f, a in pots]
    s = rz.summarize_rootzone(items, (1.33, 1.67))
    assert s.aged is aged and s.stale is stale


def test_summarize_empty():
    assert rz.summarize_rootzone([], (1.33, 1.67)) is None
    assert rz.summarize_rootzone([None], (1.33, 1.67)) is None


# --------------------------------------------------------------------------- #
# Bias (feedback) and recommendations
# --------------------------------------------------------------------------- #
def summary(status="optimal", ph_delta=0.2, worst=None, aged=False, stale=False, trend=None):
    ratio = {"high": 2.0, "low": 1.0, "optimal": 1.5, None: None}[status]
    return rz.RootZoneSummary(
        substrate_ec=3.0, ratio=ratio, ratio_status=status, ph_delta=ph_delta,
        ph_delta_worst=ph_delta if worst is None else worst, runoff_ph=6.0,
        aged=aged, stale=stale, trend=trend, pots=1,
    )


@pytest.mark.parametrize(
    ("current", "summ", "climate", "no_runoff", "expected"),
    [
        (0, summary("high"), True, 0, (1, "ec_high")),
        (1, summary("high"), True, 0, (2, "ec_high")),
        (2, summary("high"), True, 0, (2, "ec_high")),           # clamped
        (0, summary("high", ph_delta=-0.1), True, 0, (0, "ph_wet")),
        (0, summary("high", trend="falling"), True, 0, (0, "trend_falling")),
        (0, summary("high"), False, 0, (1, "ec_high")),          # lowering EC ok without climate
        (0, summary("low"), True, 0, (-1, "ec_low")),
        (-1, summary("low"), True, 0, (-2, "ec_low")),
        (-2, summary("low"), True, 0, (-2, "ec_low")),
        (0, summary("low", aged=True), True, 0, (0, "aged_log")),
        (0, summary("low"), False, 0, (0, "climate")),           # R26
        (0, summary("low"), None, 0, (0, "climate")),
        (-2, summary("low"), False, 0, (-1, "climate")),         # relax towards neutral
        (0, summary("low", trend="rising"), True, 0, (0, "trend_rising")),
        (1, summary("optimal"), True, 0, (1, "in_band")),
        (0, None, True, 0, (0, "no_data")),
        (0, summary("high", stale=True), True, 0, (0, "no_data")),
        (0, summary(None), True, 0, (0, "no_data")),
        (-1, summary("low"), True, 2, (0, "no_runoff")),         # CCI: max 2 days
        (2, None, True, 3, (2, "no_runoff")),
        (5, summary("optimal"), True, 0, (2, "in_band")),        # stored value clamped
    ],
)
def test_next_bias(current, summ, climate, no_runoff, expected):
    assert rz.next_bias(current, summ, climate, no_runoff) == expected


@pytest.mark.parametrize(("bias", "label"), [(2, "vegetative"), (0, "neutral"), (-1, "generative")])
def test_bias_label(bias, label):
    assert rz.bias_label(bias) == label


PH = (5.9, 6.3)


@pytest.mark.parametrize(
    ("summ", "bias", "climate", "no_runoff", "keys"),
    [
        (None, 0, True, 0, ["log_runoff"]),
        (None, 0, True, 3, ["no_runoff", "log_runoff"]),
        (summary(stale=True), 0, True, 0, ["log_runoff"]),
        (summary("optimal"), 0, True, 0, []),
        (summary("high"), 1, True, 0, []),                       # water levers first
        (summary("high"), 2, True, 0, ["feed_ec_lower"]),
        (summary("high", ph_delta=-0.1), 2, True, 0, ["root_zone_wet"]),
        (summary("low"), -2, True, 0, ["feed_ec_higher"]),
        (summary("low"), -2, False, 0, []),                      # R26
        (summary("low", aged=True), -2, True, 0, ["log_fresh_runoff"]),
        (summary("optimal", worst=-0.2), 0, True, 0, ["root_zone_wet"]),
    ],
)
def test_recommendations(summ, bias, climate, no_runoff, keys):
    recs = rz.recommendations(summ, bias, climate, no_runoff, PH)
    assert [r["key"] for r in recs] == keys
    assert all(r["text"] for r in recs)


@pytest.mark.parametrize(("runoff_ph", "key"), [(6.5, "feed_ph_lower"), (5.6, "feed_ph_higher")])
def test_recommendations_ph(runoff_ph, key):
    s = rz.RootZoneSummary(3.0, 1.5, "optimal", 0.2, 0.2, runoff_ph, False, False, None, 1)
    recs = rz.recommendations(s, 0, True, 0, PH)
    assert [r["key"] for r in recs] == [key]
    assert recs[0]["params"]["step"] == rz.FEED_PH_STEP


# --------------------------------------------------------------------------- #
# Steering: bias applied to the targets, phase automation
# --------------------------------------------------------------------------- #
def _targets(phase="bulk", first=False):
    return st.targets_for(phase, const.PHASE_TARGETS[phase]["dryback_p3"], first)


@pytest.mark.parametrize(
    ("bias", "trigger", "factor"),
    [(0, 3.0, 1.0), (1, 2.5, 1.1), (2, 2.0, 1.2), (-1, 3.5, 0.9), (-2, 4.0, 0.8)],
)
def test_apply_rootzone_bias(bias, trigger, factor):
    tg = st.apply_rootzone(_targets(), bias)
    assert tg.p2_trigger_pct == trigger
    assert tg.p2_shot_factor == factor
    assert tg.bias == bias


def test_apply_rootzone_runoff_band_and_dryback():
    tg = st.apply_rootzone(_targets("bulk"), 1, raise_dryback=True, runoff_band=(12.0, 16.0))
    assert (tg.runoff_min_pct, tg.runoff_max_pct) == (12.0, 16.0)
    assert tg.dryback_min == tg.dryback_max == 40.0
    assert tg.dryback_raised is True


def test_apply_rootzone_first_dryback_untouched():
    tg = _targets("veg", first=True)
    assert st.apply_rootzone(tg, 2, raise_dryback=True, runoff_band=(12.0, 16.0)) == tg


def test_apply_rootzone_trigger_floor():
    tg = st.replace(_targets(), p2_trigger_pct=1.5)
    assert st.apply_rootzone(tg, 2).p2_trigger_pct == st.P2_TRIGGER_MIN_PCT


@pytest.mark.parametrize(
    ("since", "factor", "expected"),
    [(60.0, 1.0, 60.0), (60.0, 1.2, 72.0), (60.0, 0.8, 48.0), (20.0, 0.8, 30.0), (170.0, 1.2, 180.0)],
)
def test_p2_shot_ml_factor(since, factor, expected):
    assert st.p2_shot_ml(since, 3000.0, factor) == expected


@pytest.mark.parametrize(
    ("stored", "derived", "anchor", "expected"),
    [
        ("stretch", "bulk", None, ("bulk", None)),          # follows the flower day
        ("bulk", "bulk", None, ("bulk", None)),
        ("ripen", "stretch", "stretch", ("ripen", "stretch")),  # override holds
        ("ripen", "bulk", "stretch", ("bulk", None)),        # next boundary ends it
        ("veg", "veg", None, ("veg", None)),                 # veg -> flower is manual
        ("drying", "drying", "ripen", ("drying", None)),     # harvest is manual
        ("bulk", "ripen", None, ("ripen", None)),
    ],
)
def test_follow_phase(stored, derived, anchor, expected):
    assert st.follow_phase(stored, derived, anchor) == expected


@pytest.mark.parametrize(
    ("base", "day", "override", "phase", "climate"),
    [
        ("stretch", 40, False, "bulk", "bulk"),
        ("stretch", 40, True, "stretch", "bulk"),   # override, climate bulk from W4
        ("ripen", 10, True, "ripen", "ripen"),
        ("veg", None, True, "veg", "veg"),
    ],
)
def test_growth_phase_override(base, day, override, phase, climate):
    g = st.growth_phase(base, day, 63, override=override)
    assert (g.phase, g.climate_phase) == (phase, climate)


# --------------------------------------------------------------------------- #
# Pot config (const.py): normalize, migration v1 -> v2, pot lookup
# --------------------------------------------------------------------------- #
@pytest.mark.parametrize(
    ("data", "pots"),
    [
        ({}, []),
        ({"sensor_weight": "sensor.w1"}, [{"name": "Pot 1", "weight": "sensor.w1"}]),
        ({"sensor_weight": "sensor.w1", "pots": []}, [{"name": "Pot 1", "weight": "sensor.w1"}]),
        (
            {"sensor_weight": "sensor.w1",
             "pots": [{"name": "Left", "weight": "sensor.w1"}, {"name": "", "weight": "sensor.w2"}]},
            [{"name": "Left", "weight": "sensor.w1"}, {"name": "Pot 2", "weight": "sensor.w2"}],
        ),
        ({"pots": [{"name": "A", "weight": None}, {"name": "B", "weight": "sensor.b"}]},
         [{"name": "B", "weight": "sensor.b"}]),
        ({"pots": [{"weight": f"sensor.w{i}"} for i in range(6)]},
         [{"name": f"Pot {i + 1}", "weight": f"sensor.w{i}"} for i in range(4)]),
    ],
)
def test_normalize_pots(data, pots):
    assert const.normalize_pots(data) == pots


def test_migrate_v1_keeps_data():
    old = {"grow_name": "G", "sensor_weight": "sensor.w1", "sensor_temp": "sensor.t"}
    new = const.migrate_entry_data_v1(old)
    assert new["pots"] == [{"name": "Pot 1", "weight": "sensor.w1"}]
    assert {k: v for k, v in new.items() if k != "pots"} == old
    assert "pots" not in old  # input unchanged
    assert const.migrate_entry_data_v1({"grow_name": "G"})["pots"] == []


@pytest.mark.parametrize(
    ("value", "index"),
    [
        (None, 1), ("", 1), (2, 2), (2.0, 2), ("3", 3), ("left", 1), ("Right ", 2),
        (5, None), (0, None), (1.5, None), ("Pot 9", None), (True, None),
    ],
)
def test_resolve_pot_index(value, index):
    assert const.resolve_pot_index(value, ["Left", "Right", "Back"]) == index


@pytest.mark.parametrize(("index", "key"), [(1, "wilt_weight_g"), (2, "wilt_weight_g_pot2")])
def test_wilt_weight_key(index, key):
    assert const.wilt_weight_key(index) == key


# --------------------------------------------------------------------------- #
# Feeds other than Athena: runoff EC = feed EC + 0.2 to 1.0
# --------------------------------------------------------------------------- #
def test_offset_band_follows_the_feed():
    assert rz.offset_band("stretch", 2.0) == (1.1, 1.5)
    assert rz.offset_band("veg", 1.0) == (1.2, 2.0)
    assert rz.offset_band("stretch", None) is None
    assert rz.offset_band("seedling", 2.0) is None


@pytest.mark.parametrize("runoff,status", [
    (2.2, "low"), (2.4, "optimal"), (3.2, "optimal"), (3.4, "high"), (4.8, "high"),
])
def test_offset_status_at_feed_2_2(runoff, status):
    band = lambda feed: rz.offset_band("stretch", feed)  # noqa: E731
    logs = [{"ts": ts(1), "pot": 1, "ec": runoff, "ph": 6.1, "fresh": True}]
    fills = [{"ts": ts(3), "ec": 2.2, "ph": 5.9}]
    p = rz.estimate_pot(1, logs, fills, NOW, band)
    s = rz.summarize_rootzone([p], band)
    assert p.ratio_status == s.ratio_status == status
    assert s.feed_ec == 2.2
