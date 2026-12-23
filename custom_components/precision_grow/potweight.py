"""What the scale says about one pot: pure functions.

A load cell weighs pot, water and plant together. The steering needs the water.
This module keeps the plant out of it:

* ``full``: the runoff drips off the scale. Once a pot is full, a shot no longer
  makes it heavier. That weight is the field capacity of today; what it gained
  since the calibration is the plant (daily weight at pot capacity, Halperin et
  al. 2017, doi 10.1111/tpj.13425). Slow drift of the load cell drops out too.
* ``cut``: a plant never loses 40 g within minutes by itself. A sudden loss
  without a shot is a defoliation and is taken off the plant weight.
* ``off``: a pot lighter than its dry weight is not on the scale. It must not
  look like a dry pot.

"Net" weights are scale reading minus plant weight. All values are plain JSON.
No Home Assistant imports: loaded and tested standalone (tests/test_potweight.py).
"""
from __future__ import annotations

from statistics import median
from typing import Any

FULL_RATIO = 0.4          # own: the pot gains less than 40 % of what it should -> full
MIN_RISE_G = 25.0         # own: expected gain of a judged shot, clear of the noise
FULL_MAX_BELOW_PCT = 10.0  # a full pot is at most this far below the field capacity (% substrate)
ARRIVED_MIN_G = 15.0      # the scale rises at least this much while a shot runs in
ARRIVED_RATIO = 0.2       # ... and by this share of the shot
WORKS_RATIO = 0.5         # own: the first shots of the day must stay to at least 50 %
MIN_SHOT_ML = 40.0        # own: smaller shots drown in the noise of the load cell
REF_SHOTS = 3             # own: first shots of the day that show the normal gain
NEAR_FULL_PCT = 3.0       # own: within 3 % of the substrate below FC counts as full
FULL_LOG_DAYS = 3         # own: days kept to judge a new value
JUMP_G = 60.0             # own: a larger step than this has to show on a second day
REF_ALPHA = 0.3           # own: smoothing of the normal gain from day to day
GAIN_BOUNDS = (0.3, 2.0)  # own: plausible gain per mL of a working dripper

OFF_MARGIN_PCT = 5.0      # own: 5 % of the substrate below the dry weight = off the scale
STABLE_S = 180.0          # own: 3 min of quiet readings before a weight is trusted
STABLE_SPREAD_G = 25.0    # own: quiet = readings within 25 g
BUFFER_S = 900.0          # own: readings kept for the comparison
REF_AGE_S = 240.0         # own: compare with the weight about 4 min ago
CUT_MIN_G = 40.0          # own: smaller losses are left to the next full pot
UNQUIET_S = 900.0         # own: a pot that never stands still counts after 15 min anyway


# --------------------------------------------------------------------------- #
# On the scale, off the scale, cut
# --------------------------------------------------------------------------- #
def _quiet(buf: list[list[float]], now: float) -> float | None:
    """Median of the last 3 minutes, None while the readings still move."""
    recent = [w for t, w in buf if now - t <= STABLE_S]
    if len(recent) < 3 or now - buf[0][0] < STABLE_S:
        return None
    ordered = sorted(recent)
    trim = len(ordered) // 10
    if ordered[-1 - trim] - ordered[trim] > STABLE_SPREAD_G:
        return None
    return median(ordered)


def track(
    st: dict[str, Any],
    raw: float,
    now: float,
    dry: float | None,
    substrate_ml: float,
    loss_g_h: float,
    hold: bool,
) -> dict[str, Any]:
    """Follow one reading; ``st`` is the stored tracker state of the pot.

    ``hold``: a shot runs or still drains, a loss is runoff then. Returns
    ``on_scale`` (use the weight), ``cut`` (g taken off the plant) and
    ``moved`` (the pot was handled: trust the next full pot at once).
    """
    out = {"on_scale": True, "cut": 0.0, "moved": False}
    buf: list[list[float]] = st.setdefault("buf", [])
    if buf and now < buf[-1][0]:  # clock set back
        buf.clear()
        st["ref"] = None
    limit = dry - substrate_ml * OFF_MARGIN_PCT / 100.0 if dry is not None else None

    if limit is not None and raw < limit:
        st["active_at"] = now
        if st.get("off_since") is None:
            # Last quiet weight, not the readings while hands were on the pot
            before = [w for t, w in buf if 120 <= now - t <= 360]
            st["before"] = [now, median(before)] if before else st.get("ref")
            st["off_since"] = now
        buf.clear()
        st["ref"] = None
        out["on_scale"] = False
        return out

    if buf and abs(raw - buf[-1][1]) > STABLE_SPREAD_G:
        st["active_at"] = now
    buf.append([now, raw])
    while buf and now - buf[0][0] > BUFFER_S:
        buf.pop(0)
    quiet = _quiet(buf, now)

    if st.get("off_since") is not None:
        on_since = st.setdefault("on_since", now)
        if quiet is None and now - on_since >= UNQUIET_S:
            quiet = median(w for t, w in buf if now - t <= STABLE_S)  # never still: take the mean
        if quiet is None:
            out["on_scale"] = False  # just put back, still moving
            return out
        before = st.pop("before", None)
        st["off_since"] = None
        st.pop("on_since", None)
        st["back_at"] = now
        out["moved"] = True
        if before:
            hours = min(12.0, max(0.0, now - before[0]) / 3600.0)
            loss = before[1] - loss_g_h * hours - quiet
            if loss > CUT_MIN_G:
                out["cut"] = loss
        st["ref"] = [now, quiet]
        return out

    if hold:
        st["ref"] = None
        return out
    if quiet is None:
        return out
    ref = st.get("ref")
    if ref is None:
        st["ref"] = [now, quiet]
        return out
    age = now - ref[0]
    if age < REF_AGE_S:
        return out
    if age <= 3600.0:
        expected = loss_g_h * age / 3600.0
        loss = ref[1] - quiet
        if loss - expected > CUT_MIN_G + expected:
            out["cut"] = loss - expected
            out["moved"] = True
        elif loss < -CUT_MIN_G:
            out["moved"] = True  # watered by hand, support or net attached
    st["ref"] = [now, quiet]
    return out


# --------------------------------------------------------------------------- #
# Full pot
# --------------------------------------------------------------------------- #
def add_shot(ps: dict[str, Any], day: str, shot: dict[str, float]) -> None:
    """Log a settled shot: ml, t0/w0 at pump start, t1/w1 after settling (net g)."""
    log = ps.get("shots")
    if not log or log.get("day") != day:
        log = ps["shots"] = {"day": day, "items": []}
    log["items"].append(shot)
    del log["items"][:-40]


def arrived(shot: dict[str, float]) -> bool:
    """Did the scale get heavier while or right after the pump ran?

    A full pot lets the water run through, but some of it is still on the scale
    when the pump stops. Without a reading at that moment: assume yes.
    """
    if shot.get("off") is None:
        return True
    rise = max(shot["off"], shot["w1"]) - shot["w0"]
    return rise >= max(ARRIVED_MIN_G, ARRIVED_RATIO * shot["ml"])


def _loss_g_min(items: list[dict[str, float]], fallback_g_h: float) -> float:
    """Water drunk per minute, from the pauses between today's first shots."""
    vals = []
    for s in items[: REF_SHOTS + 2]:
        if s.get("w2") is None or s.get("full"):
            continue
        minutes = (s["t2"] - s["t1"]) / 60.0
        if minutes >= 10:
            vals.append((s["w1"] - s["w2"]) / minutes)
    val = median(vals) if vals else fallback_g_h / 60.0
    return max(0.0, min(10.0, val))


def check_full(
    ps: dict[str, Any],
    day: str,
    net: float,
    now: float,
    fc: float | None,
    substrate_ml: float,
    loss_g_h: float,
) -> str | None:
    """Judge the last shot once the next one could follow.

    Compared over the whole pause, so slow dripping does not matter. Returns
    ``full`` (field capacity reached), ``missing`` (the shot never arrived) or
    None (still filling, or nothing to judge).
    """
    log = ps.get("shots")
    if not log or log.get("day") != day or not log["items"]:
        return None
    items = log["items"]
    last = items[-1]
    if last.get("w2") is not None or last["ml"] < MIN_SHOT_ML:
        return None
    last["w2"], last["t2"] = net, now
    loss = _loss_g_min(items, loss_g_h)

    def gain(s: dict[str, float], w: str, t: str) -> float:
        return (s[w] - s["w0"] + loss * (s[t] - s["t0"]) / 60.0) / s["ml"]

    first = [gain(s, "w1", "t1") for s in items if s["ml"] >= MIN_SHOT_ML][:REF_SHOTS]
    ref = ps.get("gain_ref")
    if ref is None:
        if len(first) < REF_SHOTS:
            return None
        ref = median(first)
        if not GAIN_BOUNDS[0] <= ref <= GAIN_BOUNDS[1]:
            return None
        ps["gain_ref"] = round(ref, 3)
    works = median(first) > WORKS_RATIO * ref
    # Expected gain over the whole pause, what the plant drinks already taken off
    expected = ref * last["ml"] - loss * (now - last["t0"]) / 60.0
    if expected < MIN_RISE_G or net - last["w0"] >= FULL_RATIO * expected:
        return None
    near = fc is not None and net >= fc - substrate_ml * NEAR_FULL_PCT / 100.0
    if not near and not ps.get("recheck") and not arrived(last):
        # Dry and no water on the scale: the hose is off or the tank is empty. Never
        # a full pot, else the missing water would count as a lighter plant. After
        # work on the plant it may really be lighter, within the limit below.
        return "missing"
    if not works and not near:
        return "missing" if len(first) >= 2 else None
    if fc is not None and net < fc - substrate_ml * FULL_MAX_BELOW_PCT / 100.0:
        # No plant gets that much lighter: it drinks faster than the shots fill, or
        # the calibration is wrong. P1 goes on and reports a missed peak.
        return None
    last["full"] = True
    last["w_full"] = net + loss * (now - last["t1"]) / 60.0
    if works and len(first) == REF_SHOTS and log.get("learned") is None:
        val = median(first)
        if GAIN_BOUNDS[0] <= val <= GAIN_BOUNDS[1]:
            ps["gain_ref"] = round(REF_ALPHA * val + (1 - REF_ALPHA) * ref, 3)
        log["learned"] = True
    return "full"


def learn_plant(ps: dict[str, Any], day: str, w_full: float, fc: float) -> float:
    """New plant weight from a full pot; returns the change (g).

    ``w_full`` is net, so its distance to ``fc`` is what the stored plant
    weight is wrong by. A growing plant changes little per day, so a normal step
    counts at once. A large one waits for the median of 3 days, unless the pot
    was handled before.
    """
    old = float(ps.get("plant_g") or 0.0)
    value = old + w_full - fc
    log = [] if ps.pop("recheck", None) else list(ps.get("full_log") or [])
    if log and log[-1]["date"] == day:
        log[-1] = {"date": day, "g": round((log[-1]["g"] + value) / 2, 1)}
    else:
        log.append({"date": day, "g": round(value, 1)})
    ps["full_log"] = log[-FULL_LOG_DAYS:]
    newest, usual = ps["full_log"][-1]["g"], median(e["g"] for e in ps["full_log"])
    ps["plant_g"] = round(newest if abs(newest - usual) <= JUMP_G else usual, 1)
    return ps["plant_g"] - old


def settled(st: dict[str, Any], now: float) -> float | None:
    """Quiet weight of a pot on the scale, or after 15 min of moving its mean."""
    buf = st.get("buf") or []
    if st.get("off_since") is not None or not buf:
        return None
    quiet = _quiet(buf, now)
    if quiet is not None:
        return quiet
    if now - buf[0][0] >= UNQUIET_S:
        return median(w for t, w in buf if now - t <= STABLE_S)
    return None


def apply_cut(ps: dict[str, Any], grams: float, floor: bool = True) -> float:
    """Take a cut off the plant weight; returns the change.

    ``floor``: never below an empty pot. Off for plant work, where a net or a
    clip pulling on the plant may make the pot lighter than the plant weighs.
    """
    old = float(ps.get("plant_g") or 0.0)
    new = max(old - grams, min(old, 0.0)) if floor else old - grams
    ps["plant_g"] = round(new, 1)
    ps["full_log"] = [
        {"date": e["date"], "g": round(e["g"] + new - old, 1)} for e in ps.get("full_log") or []
    ]
    return new - old


def shift_net(ps: dict[str, Any], delta: float) -> None:
    """The plant weight changed without a change on the scale: move stored net weights."""
    for key in ("w_peak", "w_peak_target", "w_peak_day", "w_sat"):
        if ps.get(key) is not None:
            ps[key] = round(ps[key] - delta, 1)
    for s in (ps.get("shots") or {}).get("items") or []:
        for key in ("w0", "w1", "w2", "w_full"):
            if s.get(key) is not None:
                s[key] = round(s[key] - delta, 1)


# --------------------------------------------------------------------------- #
# Two scales, one pump
# --------------------------------------------------------------------------- #
SPREAD_POINTS = 15.0      # own: night dryback of two pots further apart than this
DRIPPER_RATIO = 1.25      # own: gain per mL differs by 25 % -> the drippers differ


def pots_apart(pots: list[dict[str, Any]]) -> dict[str, Any] | None:
    """Night dryback far apart on the last two days, and why.

    ``pots``: name, ``p3_log`` [{date, v}] and ``gain_ref`` per pot.
    """
    logs = [{e["date"]: e["v"] for e in p.get("p3_log") or []} for p in pots]
    if len(logs) < 2 or not all(logs):
        return None
    days = sorted(set.intersection(*(set(log) for log in logs)))[-2:]
    if len(days) < 2:
        return None
    order = []
    for d in days:
        vals = [log[d] for log in logs]
        if max(vals) - min(vals) <= SPREAD_POINTS:
            return None
        order.append((vals.index(max(vals)), vals.index(min(vals)), max(vals) - min(vals)))
    if order[0][:2] != order[1][:2]:
        return None
    dry, wet, diff = order[1]
    a, b = pots[dry].get("gain_ref"), pots[wet].get("gain_ref")
    dripper = bool(a and b and b / a >= DRIPPER_RATIO)
    return {"dry": pots[dry]["name"], "wet": pots[wet]["name"], "points": round(diff),
            "cause": "dripper" if dripper else "thirst"}
