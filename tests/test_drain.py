"""Drain calculation (const.calculate_drain) without a Home Assistant install."""
from __future__ import annotations

import importlib.util
from pathlib import Path

_CONST = Path(__file__).parents[1] / "custom_components" / "precision_grow" / "const.py"
_spec = importlib.util.spec_from_file_location("pg_const", _CONST)
const = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(const)
calculate_drain = const.calculate_drain


def test_normal_drain():
    r = calculate_drain(100.0, 5000.0, 5070.0)
    assert r == {"shot_ml": 100.0, "retained_ml": 70.0, "drain_ml": 30.0, "drain_pct": 30.0}


def test_full_retention_no_drain():
    r = calculate_drain(100.0, 5000.0, 5100.0)
    assert r["drain_ml"] == 0.0 and r["drain_pct"] == 0.0


def test_weight_gain_above_shot_clamped():
    r = calculate_drain(100.0, 5000.0, 5130.0)
    assert r["drain_ml"] == 0.0 and r["retained_ml"] == 100.0


def test_weight_loss_clamped_to_shot():
    r = calculate_drain(100.0, 5000.0, 4950.0)
    assert r["drain_ml"] == 100.0 and r["retained_ml"] == 0.0 and r["drain_pct"] == 100.0


def test_zero_shot_or_missing_input_is_none():
    assert calculate_drain(0, 5000.0, 5000.0) is None
    assert calculate_drain(None, 5000.0, 5000.0) is None
    assert calculate_drain(100.0, None, 5000.0) is None
    assert calculate_drain(100.0, 5000.0, None) is None


def test_default_flow_constants():
    assert const.DEFAULT_DRIPPER_FLOW == 67
    assert const.NUM_DRIPPER_FLOW == "dripper_flow_ml_min"
