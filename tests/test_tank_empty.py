"""Tank float switch lock reason (const.tank_empty_lock_reason) without Home Assistant."""
from __future__ import annotations

import importlib.util
from pathlib import Path

_CONST = Path(__file__).parents[1] / "custom_components" / "precision_grow" / "const.py"
_spec = importlib.util.spec_from_file_location("pg_const", _CONST)
const = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(const)
reason = const.tank_empty_lock_reason


def test_not_configured_never_blocks():
    assert reason(None) is None


def test_empty_blocks():
    assert reason("on") == "reservoir_empty"


def test_filled_does_not_block():
    assert reason("off") is None


def test_offline_switch_blocks_fail_safe():
    for st in ("unavailable", "unknown", ""):
        assert reason(st) == "reservoir_sensor_unavailable"
