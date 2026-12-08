"""Panel history payload: stored logs trimmed for the sidebar panel.

Pure functions (no Home Assistant imports) so they are tested without HA.
The coordinator keeps shots, night drybacks, daily runoff and the runoff and
tank logs in its state store; the panel draws them next to the recorder
history (shot markers, P-phase bands, dryback per night, runoff per day).
"""
from __future__ import annotations

from datetime import datetime, timedelta
from typing import Any

SHOT_HOURS = 48        # shots for the 24 h chart plus the previous day
NIGHTS_MAX = 120       # all stored night drybacks (P3_HISTORY_MAX)
RUNOFF_DAYS_MAX = 60   # all stored daily runoff values (RUNOFF_HISTORY_MAX)
RUNOFF_LOG_MAX = 60    # newest runoff log entries
TANK_LOG_MAX = 30      # newest tank fills

_RUNOFF_KEYS = (
    "ts", "pot", "pot_name", "runoff_ec", "runoff_ph", "input_ec", "input_ph",
    "ec_ratio", "ph_delta", "fresh", "volume_ml",
)
_TANK_KEYS = ("ts", "volume_l", "ec", "ph")
_SHOT_KEYS = ("ts", "ml", "kind", "phase", "drain_ml")
_DAY_KEYS = (
    "key", "phase", "first_shot_at", "last_shot_at", "planned_last_shot_at",
    "p3_dryback", "phase_times",
)


def _parse(value: Any) -> datetime | None:
    if not isinstance(value, str) or not value:
        return None
    try:
        return datetime.fromisoformat(value)
    except ValueError:
        return None


def _comparable(ts: datetime, ref: datetime) -> datetime:
    """Drop or keep the tz so ``ts`` compares with ``ref`` (old naive entries)."""
    if (ts.tzinfo is None) == (ref.tzinfo is None):
        return ts
    return ts.replace(tzinfo=ref.tzinfo) if ts.tzinfo is None else ts.replace(tzinfo=None)


def _pick(entry: dict[str, Any], keys: tuple[str, ...]) -> dict[str, Any]:
    return {k: entry.get(k) for k in keys}


def recent_shots(log: list[dict[str, Any]], now: datetime, hours: float = SHOT_HOURS) -> list[dict[str, Any]]:
    """Shots of the last ``hours`` (oldest first), only the fields the chart uses."""
    cutoff = now - timedelta(hours=hours)
    out = []
    for entry in log or []:
        ts = _parse(entry.get("ts"))
        if ts is None or _comparable(ts, now) < cutoff:
            continue
        out.append(_pick(entry, _SHOT_KEYS))
    return out


def history_payload(
    state: dict[str, Any],
    now: datetime,
    lights_on_at: datetime | None = None,
    lights_off_at: datetime | None = None,
) -> dict[str, Any]:
    """Everything the panel charts need from the state store, trimmed."""
    rates = state.get("rates") or {}
    day = state.get("steer_day") or {}
    pot_state = state.get("pot_state") or []
    return {
        "shots": recent_shots(state.get("shot_log") or [], now),
        "nights": [
            {"date": h.get("date"), "dryback": h.get("dryback")}
            for h in (state.get("p3_history") or [])[-NIGHTS_MAX:]
        ],
        "runoff_days": [
            {"date": h.get("date"), "pct": h.get("pct"), "pots": h.get("pots") or []}
            for h in (state.get("runoff_history") or [])[-RUNOFF_DAYS_MAX:]
        ],
        "runoff_log": [_pick(e, _RUNOFF_KEYS) for e in (state.get("runoff_log") or [])[-RUNOFF_LOG_MAX:]],
        "tank_log": [_pick(e, _TANK_KEYS) for e in (state.get("tank_log") or [])[-TANK_LOG_MAX:]],
        "rates": {k: list(rates.get(k) or []) for k in ("day", "night", "p0")},
        "day": {
            **_pick(day, _DAY_KEYS),
            "lights_on": lights_on_at.isoformat() if lights_on_at else None,
            "lights_off": lights_off_at.isoformat() if lights_off_at else None,
        },
        "pot_targets": [
            {"w_peak": p.get("w_peak"), "w_peak_target": p.get("w_peak_target")}
            for p in pot_state
        ],
    }
