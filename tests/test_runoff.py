"""Runoff analysis (const.analyze_runoff) without a Home Assistant install.

const.py has no Home Assistant imports, so it is loaded straight from its file.
Run: python3 -m pytest tests/  (or python3 tests/test_runoff.py)
"""
from __future__ import annotations

import importlib.util
from pathlib import Path

_CONST = Path(__file__).parents[1] / "custom_components" / "precision_grow" / "const.py"
_spec = importlib.util.spec_from_file_location("pg_const", _CONST)
const = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(const)
analyze_runoff = const.analyze_runoff


def test_high_against_the_target_reduces_the_feed():
    r = analyze_runoff(3.4, 2.2, "high", 6.1, 5.9)
    assert (r["ec_trend"], r["recommendation"]) == ("ec_stacking", "reduce_ec")


def test_above_the_feed_but_in_target_is_no_stacking():
    r = analyze_runoff(2.9, 2.2, "optimal", 6.1, 5.9)
    assert (r["ec_trend"], r["recommendation"]) == ("balanced", "keep_ec")


def test_low_never_raises_the_feed_on_its_own():
    # The root zone uses the water levers first and then asks for more EC
    r = analyze_runoff(1.5, 1.9, "low", 6.1, 5.9)
    assert (r["ec_trend"], r["recommendation"]) == ("substrate_ec_falling", "keep_ec")


def test_flush_wins():
    assert analyze_runoff(4.6, 2.0, "high", 5.0, 5.9, flush=True)["recommendation"] == "flush"


def test_ph_drop_checks_roots():
    assert analyze_runoff(2.0, 1.9, None, 5.5, 5.9)["recommendation"] == "check_roots"


def test_ph_difference_within_meter_accuracy_is_no_alarm():
    r = analyze_runoff(2.5, 2.2, "optimal", 5.96, 5.98)
    assert (r["ph_trend"], r["recommendation"]) == ("stable", "keep_ec")


def test_sensor_follows_the_root_zone():
    rec = const.nutrient_recommendation
    assert rec([{"key": "no_runoff"}, {"key": "feed_ec_higher"}]) == "increase_ec"
    assert rec([{"key": "flush"}, {"key": "feed_ec_lower"}]) == "flush"
    assert rec([{"key": "log_runoff"}]) == rec([]) == "keep_ec"


if __name__ == "__main__":
    for name, fn in list(globals().items()):
        if name.startswith("test_"):
            fn()
            print("ok", name)
