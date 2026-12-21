"""On/off delay for alerts: pure functions.

A controller swings around the edge of its target band, so a reading leaves the
band for a minute or two in every cycle. That is normal operation, not an
alert. An alert is raised only after the reading was off for ``HOLD_ON_S`` and
dropped only after it was fine for ``HOLD_OFF_S``.

No Home Assistant imports: loaded and tested standalone (tests/test_alert_hold.py).
"""
from __future__ import annotations

from typing import Any

HOLD_ON_S = 600.0   # own: 10 min off target before an alert
HOLD_OFF_S = 600.0  # own: 10 min back on target before it is cleared


def hold_step(
    holds: dict[str, Any],
    key: str,
    active: bool,
    now_ts: float,
    on_s: float = HOLD_ON_S,
    off_s: float = HOLD_OFF_S,
) -> bool:
    """Advance the hold of ``key`` and return whether its alert is shown.

    ``holds`` maps a key to ``{"shown": bool, "since": ts}``; ``since`` is the
    time the reading first disagreed with what is shown. Plain JSON values, so
    the holds survive a restart.
    """
    cur = holds.get(key) or {"shown": False, "since": None}
    shown, since = bool(cur["shown"]), cur["since"]
    if active == shown:
        since = None
    else:
        if since is None or since > now_ts:  # first time, or the clock was set back
            since = now_ts
        if now_ts - since >= (on_s if active else off_s):
            shown, since = active, None
    if shown or since is not None:
        holds[key] = {"shown": shown, "since": since}
    else:
        holds.pop(key, None)
    return shown
