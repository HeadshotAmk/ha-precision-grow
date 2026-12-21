"""Panel history payload (panel_data.py) and the day-phase times (steering.mark_phase)."""
from __future__ import annotations

from datetime import datetime, timedelta, timezone
import importlib.util
import sys
from pathlib import Path

_PKG = Path(__file__).parents[1] / "custom_components" / "precision_grow"


def _load(name: str, file: str):
    spec = importlib.util.spec_from_file_location(name, _PKG / file)
    mod = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = mod  # dataclasses look the module up
    spec.loader.exec_module(mod)
    return mod


pd = _load("pg_panel_data", "panel_data.py")
st = _load("pg_steering_pd", "steering.py")

NOW = datetime(2026, 12, 8, 12, 0)


def _shot(hours_ago: float, **extra):
    return {"ts": (NOW - timedelta(hours=hours_ago)).isoformat(), "ml": 90.0, "pot": 1,
            "kind": "p2", "phase": "P2", "drain_ml": None, "retained_ml": 90.0, **extra}


def test_recent_shots_window_and_fields():
    log = [_shot(60), _shot(47.5), _shot(1, drain_ml=12.0), {"ts": "broken"}, {}]
    out = pd.recent_shots(log, NOW)
    assert [s["drain_ml"] for s in out] == [None, 12.0]
    assert set(out[0]) == {"ts", "ml", "kind", "phase", "drain_ml"}


def test_recent_shots_mixed_timezones():
    now = NOW.replace(tzinfo=timezone.utc)
    log = [_shot(2), {**_shot(1), "ts": now.isoformat()}]
    assert len(pd.recent_shots(log, now)) == 2


def test_history_payload_empty_state():
    out = pd.history_payload({}, NOW)
    assert out["shots"] == [] and out["nights"] == [] and out["runoff_days"] == []
    assert out["runoff_log"] == [] and out["tank_log"] == []
    assert out["rates"] == {"day": [], "night": [], "p0": []}
    assert out["day"]["lights_on"] is None and out["day"]["phase"] is None
    assert out["pot_targets"] == []


def test_history_payload_trims_and_picks():
    state = {
        "shot_log": [_shot(3)],
        "p3_history": [{"date": f"2026-10-{d:02d}", "dryback": 40.0 + d / 10} for d in range(1, 31)] * 5,
        "runoff_history": [{"date": "2026-12-07", "pct": 12.5, "pots": [12.5, None]}],
        "runoff_log": [{"ts": "2026-12-07T09:00:00", "pot": 1, "runoff_ec": 2.4, "runoff_ph": 6.1,
                        "input_ec": 1.8, "note": "secret-ish", "recommendation": "keep_ec"}] * 70,
        "tank_log": [{"ts": "2026-12-06T08:00:00", "volume_l": 10, "ec": 1.8, "ph": 5.9,
                      "micro_ml": 20}],
        "rates": {"day": [1.2, 1.4], "night": [0.6]},
        "steer_day": {"key": "2026-12-08", "phase": "P2", "first_shot_at": "2026-12-08T07:00:00",
                      "phase_times": {"P1": "2026-12-08T07:00:00"}, "p1_shots": 4},
        "pot_state": [{"w_peak": 2100.0, "w_peak_target": 2080.0, "w_sat": 2200.0}],
    }
    on = NOW.replace(hour=6)
    out = pd.history_payload(state, NOW, on, on + timedelta(hours=12))
    assert len(out["nights"]) == pd.NIGHTS_MAX
    assert len(out["runoff_log"]) == pd.RUNOFF_LOG_MAX
    assert "note" not in out["runoff_log"][0] and out["runoff_log"][0]["input_ec"] == 1.8
    assert out["tank_log"][0] == {"ts": "2026-12-06T08:00:00", "volume_l": 10, "ec": 1.8, "ph": 5.9}
    assert out["rates"] == {"day": [1.2, 1.4], "night": [0.6], "p0": []}
    assert out["day"]["phase_times"] == {"P1": "2026-12-08T07:00:00"}
    assert "p1_shots" not in out["day"]
    assert out["day"]["lights_on"] == "2026-12-08T06:00:00"
    assert out["day"]["lights_off"] == "2026-12-08T18:00:00"
    assert out["pot_targets"] == [{"w_peak": 2100.0, "w_peak_target": 2080.0}]
    assert out["runoff_days"][0]["pots"] == [12.5, None]


def test_mark_phase_keeps_first_entry_time():
    day = st.DayState(key="2026-12-08", phase="P0")
    t1 = NOW.replace(hour=7)
    day = st.mark_phase(day, "P1", t1)
    day = st.mark_phase(day, "P1", t1 + timedelta(minutes=20))   # same phase: no new time
    day = st.mark_phase(day, "P2", t1 + timedelta(hours=2))
    day = st.mark_phase(day, "P1", t1 + timedelta(hours=3))      # back to P1: first time kept
    assert day.phase == "P1"
    assert day.phase_times == {"P1": t1.isoformat(), "P2": (t1 + timedelta(hours=2)).isoformat()}
    # round trip through the state store and a new day resets the times
    again = st.DayState.from_dict(day.to_dict())
    assert again.phase_times == day.phase_times
    assert again.new_day("2026-12-09").phase_times is None


def test_mark_phase_unchanged_phase_records_nothing():
    day = st.mark_phase(st.DayState(phase="P3"), "P3", NOW)
    assert day.phase_times is None
