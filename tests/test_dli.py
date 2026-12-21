"""Daily light integral (dli.py) without a Home Assistant install."""
from __future__ import annotations

import importlib.util
import sys
from pathlib import Path

import pytest

_PKG = Path(__file__).parents[1] / "custom_components" / "precision_grow"
_spec = importlib.util.spec_from_file_location("pg_dli", _PKG / "dli.py")
dli = importlib.util.module_from_spec(_spec)
sys.modules[_spec.name] = dli
_spec.loader.exec_module(dli)


def run(samples, meter=None, key="2026-12-21"):
    for ppfd, minutes, light_on in samples:
        meter = dli.dli_step(meter, key, ppfd, minutes, light_on)
    return meter


def test_full_day_matches_the_formula():
    # 12 h at 760 umol = 760 * 3600 * 12 / 1e6 = 32.83 mol
    m = run([(760, 0.5, True)] * (12 * 120))
    assert m["mol"] == pytest.approx(32.83, abs=0.01)
    assert m["hours"] == pytest.approx(12.0, abs=0.001)
    assert dli.dli_projected(m, 12) == pytest.approx(32.83, abs=0.01)


def test_night_keeps_the_total():
    day = run([(760, 0.5, True)] * (12 * 120))
    night = run([(0, 0.5, False)] * 600, day)
    assert night["mol"] == day["mol"] and night["hours"] == day["hours"]
    assert dli.dli_projected(night, 12) == dli.dli_projected(day, 12)


def test_new_light_period_starts_at_zero():
    day = run([(760, 0.5, True)] * 120)
    assert run([(100, None, True)], day, key="2026-12-22") == {
        "key": "2026-12-22", "mol": 0.0, "hours": 0.0,
    }


def test_sunrise_is_not_judged_and_barely_changes_the_pace():
    # 1 h ramp from 0 to 800, then constant light
    ramp = run([(800 * i / 120, 0.5, True) for i in range(120)])
    assert dli.dli_projected(ramp, 12) is None  # 1 h of 12 h: too early
    later = run([(800, 0.5, True)] * (5 * 120), ramp)
    full = 800 * 3600 * 12 / 1e6
    assert dli.dli_projected(later, 12) == pytest.approx(full, rel=0.1)


@pytest.mark.parametrize("minutes", [None, 0, -5, 11, 600])
def test_gaps_are_not_integrated(minutes):
    assert dli.dli_step(None, "k", 800, minutes, True)["mol"] == 0.0


def test_no_light_value():
    assert dli.dli_step(None, "k", None, 0.5, True) == {"key": "k", "mol": 0.0, "hours": 0.0}
    assert dli.dli_projected(None, 12) is None
    assert dli.dli_projected({"key": "k", "mol": 1.0, "hours": 5.0}, 0) is None
