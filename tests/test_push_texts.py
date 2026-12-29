"""Warning push texts (push_texts.py) and German alert texts, without Home Assistant."""
from __future__ import annotations

import ast
import importlib.util
import json
from pathlib import Path
import string
import sys

import pytest

_PKG = Path(__file__).parents[1] / "custom_components" / "precision_grow"


def _load(name: str, file: str):
    spec = importlib.util.spec_from_file_location(name, _PKG / file)
    mod = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = mod  # dataclasses look the module up
    spec.loader.exec_module(mod)
    return mod


pt = _load("pg_push_texts", "push_texts.py")
climate = _load("pg_climate_pt", "climate.py")


def _placeholders(template: str) -> set[str]:
    return {name for _, name, _, _ in string.Formatter().parse(template) if name}


def test_languages_have_the_same_keys_and_placeholders():
    assert set(pt._T["en"]) == set(pt._T["de"])
    for key, template in pt._T["en"].items():
        assert _placeholders(template) == _placeholders(pt._T["de"][key]), key


@pytest.mark.parametrize("key,params,expected", [
    ("pump_blocked_title", {"grow": "G"}, "G: irrigation locked"),
    ("pump_blocked", {"reasons": "repot"},
     "Pump start blocked (repot). Check the irrigation safety settings."),
    ("pump_blocked_reason", {}, "irrigation locked"),
    ("pump_forced_off_title", {"grow": "G"}, "G: pump forced off"),
    ("pump_forced_off", {},
     "Pump exceeded the max shot duration and was forced off (irrigation safety watchdog)."),
    ("alert_critical", {}, "CRITICAL"),
    ("alert_warning", {}, "WARNING"),
    ("alert_info", {}, "INFO"),
    ("alerts_critical_title", {"grow": "G", "n": 2}, "G: critical alerts (2)"),
    ("alerts_warning_title", {"grow": "G", "n": 1}, "G: warning alerts (1)"),
    ("all_clear_title", {"grow": "G"}, "G: alerts resolved"),
    ("all_clear", {}, "All clear — no active alerts."),
    ("flush_check_title", {"grow": "G"}, "G: measure the runoff after the flush"),
    ("flush_check", {},
     "Yesterday the pots were flushed. Measure the runoff of today and log it: "
     "this value counts for the steering."),
    ("flush_wait_tank_title", {"grow": "G"}, "G: put the pump back into the tank"),
    ("flush_wait_tank", {},
     "The flush is over. Put the pump back into the tank and confirm it in the panel. "
     "Measure the last runoff and log it, too. The plants get no water until then."),
    ("flush_wait_pump_title", {"grow": "G"}, "G: flush waits for the pump"),
    ("flush_wait_pump", {},
     "Put the pump into the flush solution and confirm it in the panel, or cancel the flush. "
     "The plants get no water until then."),
    ("repot_title", {"grow": "G"}, "G: finish the repotting"),
    ("repot", {},
     "Repotting is still open. The plants get no water until you finish it in the panel."),
    ("bucket_title", {"grow": "G", "pct": "75"}, "G: runoff bucket 75 %"),
    ("bucket_full_title", {"grow": "G"}, "G: runoff bucket full"),
    ("bucket_high", {"pct": "75"},
     'The runoff bucket is about 75 % full. Empty it soon. Then press "Bucket emptied".'),
    ("bucket_critical", {"pct": "85", "full": "95"},
     "The runoff bucket is about 85 % full. Empty it now: from 95 % on only emergency shots "
     'run. Then press "Bucket emptied".'),
    ("bucket_full", {},
     "The runoff bucket is full: only emergency shots run until it is emptied. "
     'Then press "Bucket emptied".'),
    ("work_ended_title", {"grow": "G"}, "G: irrigation goes on"),
    ("work_ended", {},
     "Plant work was not ended: irrigation goes on by itself after 2 hours without movement "
     "on the scales."),
])
def test_english_texts_are_unchanged(key, params, expected):
    assert pt.text(key, "en", **params) == expected


def test_every_english_key_is_pinned():
    mark = test_english_texts_are_unchanged.pytestmark[0]
    assert {case[0] for case in mark.args[1]} == set(pt._T["en"])


def test_unknown_language_falls_back_to_english():
    assert pt.text("all_clear_title", "fr", grow="G") == "G: alerts resolved"


# Values of the f-string alert keys in coordinator._collect_alerts
_DYNAMIC_KEYS = {
    "{}_{}": [f"{n}_{s}" for n in ("vpd", "dli", "co2", "dryback") for s in ("high", "low")],
    "climate_{}": [f"climate_{key}" for key in climate.PROBLEMS],
    "calibration_{}": [f"calibration_{k}" for k in ("low", "high", "reversed")],
    "pots_apart_{}": ["pots_apart_dripper", "pots_apart_thirst"],
    "flush_{}": ["flush_wait_pump", "flush_wait_tank"],
}


def _alert_keys() -> set[str]:
    tree = ast.parse((_PKG / "coordinator.py").read_text("utf-8"))
    collect = next(
        n for n in ast.walk(tree)
        if isinstance(n, ast.FunctionDef) and n.name == "_collect_alerts"
    )
    keys: set[str] = set()
    for call in ast.walk(collect):
        if not (isinstance(call, ast.Call) and getattr(call.func, "id", None) == "add"):
            continue
        key = call.args[3]
        if isinstance(key, ast.Constant):
            keys.add(key.value)
            continue
        assert isinstance(key, ast.JoinedStr), ast.dump(key)
        pattern = "".join(
            part.value if isinstance(part, ast.Constant) else "{}" for part in key.values
        )
        assert pattern in _DYNAMIC_KEYS, f"unknown alert key pattern: {pattern}"
        keys.update(_DYNAMIC_KEYS[pattern])
    return keys


def test_every_alert_key_has_a_german_text():
    texts = json.loads((_PKG / "frontend" / "texts.json").read_text("utf-8"))
    keys = _alert_keys()
    assert "light_not_on" in keys and "climate_sensor_error" in keys
    assert sorted(keys - set(texts["de"]["alert_text"])) == []
