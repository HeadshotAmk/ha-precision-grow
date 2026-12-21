"""Alert on/off delay (alert_hold.py) without a Home Assistant install."""
from __future__ import annotations

import importlib.util
import json
import sys
from pathlib import Path

_PKG = Path(__file__).parents[1] / "custom_components" / "precision_grow"
_spec = importlib.util.spec_from_file_location("pg_alert_hold", _PKG / "alert_hold.py")
ah = importlib.util.module_from_spec(_spec)
sys.modules[_spec.name] = ah
_spec.loader.exec_module(ah)


def run(pattern, holds=None, t=0.0):
    """``pattern``: (active, minutes) blocks in 30 s steps; returns shown flags."""
    holds = {} if holds is None else holds
    out = []
    for active, minutes in pattern:
        for _ in range(int(minutes * 2)):
            t += 30
            out.append(ah.hold_step(holds, "vpd_high", active, t))
    return out, holds, t


def test_swinging_around_the_edge_is_no_alert():
    shown, holds, _ = run([(True, 3), (False, 12)] * 50)
    assert not any(shown) and holds == {}


def test_long_deviation_is_raised_once_after_ten_minutes():
    shown, _, _ = run([(True, 30)])
    assert shown.index(True) == 20  # 20 steps of 30 s after the first sample
    assert all(shown[20:])


def test_short_recovery_does_not_clear_it():
    shown, holds, t = run([(True, 30), (False, 5), (True, 5)])
    assert all(shown[20:])
    shown, holds, _ = run([(False, 15)], holds, t)
    assert shown[0] is True and shown[-1] is False and holds == {}


def test_hold_survives_a_restart():
    _, holds, t = run([(True, 8)])
    shown, _, _ = run([(True, 3)], json.loads(json.dumps(holds)), t)
    assert shown[-1] is True


def test_clock_set_back_restarts_the_wait():
    _, holds, t = run([(True, 5)])
    assert ah.hold_step(holds, "vpd_high", True, t - 7200) is False
    assert ah.hold_step(holds, "vpd_high", True, t - 7200 + 600) is True
