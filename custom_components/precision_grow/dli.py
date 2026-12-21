"""Daily light integral from PPFD samples: pure functions.

The DLI is the sum of the light a plant really got since lights-on. One PPFD
reading times the photoperiod is only a guess: it is wrong during a sunrise or
sunset ramp and drops to zero as soon as the lights are off. So the coordinator
integrates the PPFD samples of the light period here and judges the target on
the average pace of the measured hours.

No Home Assistant imports: loaded and tested standalone (tests/test_dli.py).
"""
from __future__ import annotations

from typing import Any

MAX_GAP_MIN = 10.0     # own: a longer gap between two samples (restart) is not integrated
JUDGE_FRACTION = 0.25  # own: judge the pace once a quarter of the light period is measured


def dli_step(
    meter: dict[str, Any] | None,
    key: str,
    ppfd: float | None,
    minutes: float | None,
    light_on: bool,
) -> dict[str, Any]:
    """Add one sample. ``key`` = date of the last lights-on, a new key starts at 0.

    Returns ``{key, mol, hours}``: mol/m² so far and the measured light hours.
    """
    if meter and meter.get("key") == key:
        out = {"key": key, "mol": float(meter.get("mol") or 0.0),
               "hours": float(meter.get("hours") or 0.0)}
    else:
        out = {"key": key, "mol": 0.0, "hours": 0.0}
    if light_on and ppfd is not None and minutes is not None and 0 < minutes <= MAX_GAP_MIN:
        hours = minutes / 60.0
        out["mol"] = round(out["mol"] + max(0.0, float(ppfd)) * 3600.0 * hours / 1_000_000, 6)
        out["hours"] = round(out["hours"] + hours, 6)
    return out


def dli_projected(meter: dict[str, Any] | None, photoperiod: float) -> float | None:
    """DLI of the whole day at the average pace so far (None = too early to judge)."""
    if not meter or photoperiod <= 0:
        return None
    hours = float(meter.get("hours") or 0.0)
    if hours < photoperiod * JUDGE_FRACTION:
        return None
    return float(meter.get("mol") or 0.0) / hours * photoperiod
