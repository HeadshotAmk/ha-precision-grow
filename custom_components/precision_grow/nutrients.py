"""Nutrient calculator (Ironhead / GH Micro + Bloom + CalMag), feed EC and flush: pure functions.

Sources (see plans/precision-grow-ironhead-spec.md):

* [HtG] hackingthegrow.com "best coco coir nutrients", Ironhead method:
  doses per US gallon (veg Micro 6 / Bloom 9 / CalMag 1.5, flower 4 / 10 / 1.5),
  no EC or pH values given.
* [TA] Terra Aquatica application chart 2022: mixing order Micro before Bloom,
  pH 5.5-6.5, coco EC bands (reference only).
* [CCI] crop steering flush rule: 20-30 % runoff of the substrate volume with a
  solution about 0.5 mS below the current feed EC (not plain water: coco
  binds Ca/Mg).
* Athena: final flush feed EC 0-1 mS.

Everything marked ``own`` is an own decision where the sources are silent.
The feed EC is derived from the doses plus tap water, never from Athena's
product-specific 3.0 feed. No Home Assistant imports: loaded and tested
standalone (tests/test_nutrients.py).
"""
from __future__ import annotations

from dataclasses import dataclass
from datetime import datetime, timedelta
from statistics import median
from typing import Any

# --------------------------------------------------------------------------- #
# Phases (same strings as const.PHASE_*)
# --------------------------------------------------------------------------- #
PHASE_SEEDLING = "seedling"
PHASE_CLONE = "clone"
PHASE_VEG = "veg"
PHASE_STRETCH = "stretch"
PHASE_BULK = "bulk"
PHASE_RIPEN = "ripen"
FLOWER_PHASES = (PHASE_STRETCH, PHASE_BULK, PHASE_RIPEN)

STAGE_VEG = "veg"
STAGE_BLOOM = "bloom"
STAGE_FINAL_FLUSH = "final_flush"
STAGE_SEEDLING = "seedling"  # CalMag only, no Micro/Bloom (decided 2026-12-08)
STAGES = (STAGE_VEG, STAGE_BLOOM, STAGE_FINAL_FLUSH, STAGE_SEEDLING)
CALMAG_ONLY_STAGES = (STAGE_FINAL_FLUSH, STAGE_SEEDLING)

# --------------------------------------------------------------------------- #
# Recipes [HtG] in mL per US gallon, converted to mL/L at use (spec 1b)
# --------------------------------------------------------------------------- #
US_GALLON_L = 3.785
RECIPES_ML_PER_GAL: dict[str, dict[str, float]] = {
    STAGE_VEG: {"micro": 6.0, "bloom": 9.0, "calmag": 1.5},
    STAGE_BLOOM: {"micro": 4.0, "bloom": 10.0, "calmag": 1.5},
}
CLONE_DOSE_PCT = 0.5            # task decision: clones get the veg recipe at 50 %
DEFAULT_FINAL_FLUSH_DAYS = 7    # own default: last 7 days of flower
FINAL_FLUSH_TARGET_EC = (0.0, 1.0)  # Athena: final flush feed EC 0-1 mS

# --------------------------------------------------------------------------- #
# EC model (spec 2.3, own estimate, calibrated by the tank logs)
# --------------------------------------------------------------------------- #
DEFAULT_EC_PER_MLPL = 0.40      # spec: 0.35-0.45 mS per mL/L product sum
EC_SAMPLE_BOUNDS = (0.15, 0.8)  # own: implausible learning samples are ignored
EC_LEARN_WINDOW = 5             # own: median of the last 5 samples
TAP_EC_HIGH = 0.8               # spec: tap EC above ~0.8 leaves little room
DOSE_MIN = 0.5                  # target mode clamp (task decision)
DOSE_MAX = 1.2
PH_MIX_BAND = (5.8, 6.2)        # spec: coco practice 5.8-6.2 (own), TA 5.5-6.5

# CalMag factor by tap hardness (spec, own estimate: Cali-Magic is meant for soft water)
HARDNESS_SOFT_DH = 5.0
HARDNESS_HARD_DH = 10.0
CA_MG_PER_DH = 7.14             # 1 °dH ~ 7.14 mg/L Ca (own conversion)
HARD_WATER_CA_MG_L = 70.0       # TA (dealer info): Micro Hard Water above ~70 mg/L Ca

# --------------------------------------------------------------------------- #
# Feed EC recommendation and flush (own thresholds where sources are silent)
# --------------------------------------------------------------------------- #
FEED_EC_STEP = 0.2              # same as rootzone.FEED_EC_STEP (test keeps them equal)
CONFIRM_LOGS = 2                # plan: feed EC change only over 2 consecutive runoff logs
TANK_STRONG_EC = 0.4            # own: tank this far above its target explains a high runoff
FULL_FILL_SHARE = 0.9           # own: a smaller refill mixes with the old solution
FLUSH_CHECK_DAYS = 3            # own: stop asking for the runoff after a flush
FLUSH_EC_DROP = 0.5             # CCI: flush solution = feed EC - 0.5
FLUSH_PH_BAND = (6.0, 6.5)      # own: slightly higher flush pH (coco), within TA 5.5-6.5
FLUSH_RUNOFF_PCT = 25.0         # CCI: 20-30 % runoff of the substrate volume
FLUSH_RUNOFF_RANGE = (20.0, 30.0)
FLUSH_RATIO_MARGIN = 0.5        # own: "well above" = ratio > band max + 0.5
PH_LOCKOUT_LOW = 5.3            # own: runoff pH below = lockout risk
PH_LOCKOUT_HIGH = 6.8           # own: runoff pH above = lockout risk
FLUSH_SHOT_INTERVAL_MIN = 10    # task: one flush shot about every 10 min
FLUSH_MAX_SHOTS = 30            # own: hard stop for a runaway flush


def _f(value: Any) -> float | None:
    try:
        return None if value is None or value == "" else float(value)
    except (TypeError, ValueError):
        return None


def _ts(value: Any) -> datetime | None:
    if isinstance(value, datetime):
        return value
    try:
        return datetime.fromisoformat(str(value)) if value else None
    except (TypeError, ValueError):
        return None


def _item(key: str, text: str, **params: Any) -> dict[str, Any]:
    """Translatable message: key (panel/translations), params, English text."""
    return {"key": key, "params": params, "text": text}


# =========================================================================== #
# Recipes and stage
# =========================================================================== #
def recipe_ml_per_l(stage: str) -> dict[str, float]:
    """Unrounded mL/L of the stage (final flush and seedling: CalMag only)."""
    if stage in CALMAG_ONLY_STAGES:
        calmag = RECIPES_ML_PER_GAL[STAGE_BLOOM]["calmag"] / US_GALLON_L
        return {"micro": 0.0, "bloom": 0.0, "calmag": calmag}
    gal = RECIPES_ML_PER_GAL[stage]
    return {k: v / US_GALLON_L for k, v in gal.items()}


@dataclass(frozen=True)
class StageInfo:
    """Nutrient stage of the grow: recipe and default dose."""

    stage: str | None      # veg / bloom / final_flush / seedling, None = no feed (drying)
    dose_pct: float        # default dose (clone 50 %)
    days_to_final_flush: int | None = None


def nutrient_stage(
    phase: str | None,
    flower_day: int | None,
    flower_days_total: int | None,
    final_flush_days: int = DEFAULT_FINAL_FLUSH_DAYS,
) -> StageInfo:
    """Stage from phase and flower day.

    seedling -> CalMag only (no Micro/Bloom); clone -> veg at 50 %; veg -> veg; stretch/bulk/ripen -> bloom; the last
    ``final_flush_days`` of flower (0 = off) -> final_flush; drying -> None.
    """
    if phase == PHASE_SEEDLING:
        return StageInfo(STAGE_SEEDLING, 0.0)
    if phase == PHASE_CLONE:
        return StageInfo(STAGE_VEG, CLONE_DOSE_PCT)
    if phase == PHASE_VEG:
        return StageInfo(STAGE_VEG, 1.0)
    if phase in FLOWER_PHASES:
        days_left = None
        if flower_day is not None and flower_days_total:
            flush_from = int(flower_days_total) - int(final_flush_days or 0) + 1
            days_left = flush_from - int(flower_day)
            if final_flush_days and final_flush_days > 0 and days_left <= 0:
                return StageInfo(STAGE_FINAL_FLUSH, 0.0, 0)
        return StageInfo(
            STAGE_BLOOM, 1.0,
            days_left if final_flush_days and final_flush_days > 0 else None,
        )
    return StageInfo(None, 0.0)


# =========================================================================== #
# Tap water
# =========================================================================== #
def calmag_factor(hardness_dh: float | None) -> float:
    """CalMag factor from tap hardness: < 5 °dH 1.0, 5-10 0.5, > 10 0.0; unknown (None/0) 1.0."""
    if hardness_dh is None or hardness_dh <= 0:
        return 1.0
    if hardness_dh < HARDNESS_SOFT_DH:
        return 1.0
    if hardness_dh <= HARDNESS_HARD_DH:
        return 0.5
    return 0.0


def hardness_notes(hardness_dh: float | None) -> list[dict[str, Any]]:
    """Notes on hard tap water (Ca:Mg, Micro variant): shown, never applied automatically."""
    if hardness_dh is None or hardness_dh <= 0:
        return [_item("hardness_unknown", "Tap hardness unknown: CalMag at full dose; "
                      "enter the hardness (°dH) from your water supplier")]
    ca = round(hardness_dh * CA_MG_PER_DH)
    out: list[dict[str, Any]] = []
    if hardness_dh > HARDNESS_HARD_DH:
        out.append(_item(
            "hard_water_ca_mg",
            f"Very hard water (~{ca} mg/L Ca): no CalMag; tap water is Ca-heavy, "
            "watch for Mg deficiency (Ca:Mg) and add Mg only on symptoms",
            ca_mg_l=ca,
        ))
    if hardness_dh * CA_MG_PER_DH > HARD_WATER_CA_MG_L:
        out.append(_item(
            "micro_hard_water",
            "Above ~70 mg/L Ca the 'Micro Hard Water' variant is meant (dealer info, unverified)",
        ))
    return out


# =========================================================================== #
# EC per mL/L (learned from tank logs with doses)
# =========================================================================== #
def ec_sample(entry: dict[str, Any], tap_ec: float) -> float | None:
    """(measured EC - tap EC) / (product mL per L) of one tank fill, None if not usable."""
    vol = _f(entry.get("volume_l"))
    ec = _f(entry.get("ec"))
    doses = [_f(entry.get(k)) for k in ("micro_ml", "bloom_ml", "calmag_ml")]
    total = sum(d for d in doses if d)
    if not vol or vol <= 0 or ec is None or total <= 0:
        return None
    added = _f(entry.get("added_l"))
    if added is not None and added < FULL_FILL_SHARE * vol:
        return None  # topped up: the EC is a mixture with the old solution
    tap = _f(entry.get("tap_ec"))
    tap = tap_ec if tap is None else tap
    return (ec - tap) / (total / vol)


def learn_ec_per_mlpl(
    fills: list[dict[str, Any]], tap_ec: float, default: float = DEFAULT_EC_PER_MLPL
) -> tuple[float, int]:
    """Median of the last 5 plausible samples (0.15-0.8) and the sample count.

    A fill carries its own ``tap_ec`` when logged; older fills use ``tap_ec``.
    Without plausible samples the default is returned with count 0.
    """
    samples: list[float] = []
    for entry in fills or []:
        s = ec_sample(entry, tap_ec)
        if s is not None and EC_SAMPLE_BOUNDS[0] <= s <= EC_SAMPLE_BOUNDS[1]:
            samples.append(s)
    if not samples:
        return default, 0
    recent = samples[-EC_LEARN_WINDOW:]
    return round(median(recent), 3), len(samples)


# =========================================================================== #
# Mix
# =========================================================================== #
def mixing_order(stage: str, calmag: bool = True) -> list[dict[str, Any]]:
    """CalMag -> Micro -> Bloom -> stir -> measure EC -> pH last -> EC check (spec 2)."""
    steps: list[dict[str, Any]] = []
    if calmag:
        steps.append(_item("calmag", "CalMag into the water first (Ca/Mg before phosphate)"))
    if stage != STAGE_FINAL_FLUSH:
        steps.append(_item("micro", "Micro, stir"))
        steps.append(_item("bloom", "Bloom, stir (never mix concentrates directly)"))
    steps.append(_item("stir", "Stir the whole tank"))
    steps.append(_item("measure_ec", "Measure EC"))
    steps.append(_item("adjust_ph", f"Adjust pH last to {PH_MIX_BAND[0]}-{PH_MIX_BAND[1]}",
                       low=PH_MIX_BAND[0], high=PH_MIX_BAND[1]))
    steps.append(_item("check_ec", "Check EC again after the pH adjustment"))
    return steps


def calculate_mix(
    volume_l: float,
    stage: str,
    tap_ec: float,
    hardness_dh: float | None = None,
    dose_pct: float = 1.0,
    target_ec: float | None = None,
    ec_per_mlpl: float = DEFAULT_EC_PER_MLPL,
    dose_min: float = DOSE_MIN,
    dose_max: float = DOSE_MAX,
) -> dict[str, Any]:
    """Doses (mL, 1 decimal), expected EC, mixing order and warnings for a refill.

    Target mode (``target_ec``): CalMag stays at its hardness-scaled full dose,
    Micro + Bloom are dosed to ``target - tap - CalMag share`` relative to their
    EC at 100 %, clamped to ``dose_min``-``dose_max`` (final_flush ignores it).
    """
    if stage not in STAGES:
        raise ValueError(f"Unknown stage: {stage}")
    volume_l = max(0.0, float(volume_l or 0.0))
    tap_ec = max(0.0, float(tap_ec or 0.0))
    ec_per = float(ec_per_mlpl or DEFAULT_EC_PER_MLPL)
    factor = calmag_factor(hardness_dh)
    rec = recipe_ml_per_l(stage)
    warnings: list[dict[str, Any]] = []
    notes: list[dict[str, Any]] = list(hardness_notes(hardness_dh))
    if tap_ec > TAP_EC_HIGH:
        warnings.append(_item("tap_ec_high", f"Tap EC {tap_ec:.2f} is high (> {TAP_EC_HIGH}): "
                              "little room for nutrients, consider mixing in RO water",
                              tap_ec=round(tap_ec, 2)))
    target_band = None
    if stage == STAGE_FINAL_FLUSH:
        dose = 0.0
        calmag_pct = 1.0
        target_band = FINAL_FLUSH_TARGET_EC
        notes.append(_item("final_flush", "Final flush: no Micro/Bloom, CalMag by tap hardness "
                           "only; feed EC 0-1 mS (Athena)"))
    elif stage == STAGE_SEEDLING:
        dose = 0.0
        calmag_pct = 1.0
        notes.append(_item("seedling", "Seedling: no Micro/Bloom yet, CalMag by tap hardness only"))
    elif target_ec is not None:
        calmag_pct = 1.0
        calmag_ec = rec["calmag"] * factor * ec_per
        npk_ec_100 = (rec["micro"] + rec["bloom"]) * ec_per
        raw = (float(target_ec) - tap_ec - calmag_ec) / npk_ec_100 if npk_ec_100 > 0 else 0.0
        dose = min(dose_max, max(dose_min, raw))
        if raw > dose_max:
            warnings.append(_item(
                "target_unreachable",
                f"Target EC {target_ec:.2f} needs {raw * 100:.0f} % dose: clamped to "
                f"{dose_max * 100:.0f} %", raw_pct=round(raw * 100), dose_pct=round(dose * 100),
            ))
        elif raw < dose_min:
            warnings.append(_item(
                "dose_clamped",
                f"Target EC {target_ec:.2f} needs only {max(0.0, raw) * 100:.0f} % dose: "
                f"clamped to {dose_min * 100:.0f} %",
                raw_pct=round(max(0.0, raw) * 100), dose_pct=round(dose * 100),
            ))
    else:
        dose = max(0.0, float(dose_pct))
        calmag_pct = dose
    micro_ml = round(volume_l * rec["micro"] * dose, 1)
    bloom_ml = round(volume_l * rec["bloom"] * dose, 1)
    calmag_ml = round(volume_l * rec["calmag"] * calmag_pct * factor, 1)
    add_ec = (rec["micro"] * dose + rec["bloom"] * dose
              + rec["calmag"] * calmag_pct * factor) * ec_per
    expected = round(tap_ec + add_ec, 2)
    if stage == STAGE_FINAL_FLUSH and expected > FINAL_FLUSH_TARGET_EC[1]:
        warnings.append(_item("final_flush_ec_high",
                              f"Expected EC {expected:.2f} above the final flush band 0-1 mS",
                              expected_ec=expected))
    if target_ec is None or stage in CALMAG_ONLY_STAGES:
        target = expected
    else:
        target = round(float(target_ec), 2)
    return {
        "stage": stage,
        "volume_l": round(volume_l, 1),
        "tap_ec": round(tap_ec, 2),
        "hardness_dh": hardness_dh if hardness_dh else None,
        "calmag_factor": factor,
        "dose_pct": round(dose * 100),
        "target_ec": target,
        "target_band": list(target_band) if target_band else None,
        "expected_ec": expected,
        "expected_add_ec": round(add_ec, 2),
        "ec_per_mlpl": round(ec_per, 3),
        "micro_ml": micro_ml,
        "bloom_ml": bloom_ml,
        "calmag_ml": calmag_ml,
        "recipe_ml_per_l": {k: round(v, 2) for k, v in rec.items()},
        "ph_band": list(PH_MIX_BAND),
        "order": mixing_order(stage, calmag_ml > 0),
        "warnings": warnings,
        "notes": notes,
    }


def recipe_ec(
    stage: str | None, tap_ec: float, hardness_dh: float | None = None,
    dose_pct: float = 1.0, ec_per_mlpl: float = DEFAULT_EC_PER_MLPL,
) -> float | None:
    """Expected feed EC of the recipe (tap + products), None without a stage."""
    if stage not in STAGES:
        return None
    return calculate_mix(1.0, stage, tap_ec, hardness_dh, dose_pct,
                         ec_per_mlpl=ec_per_mlpl)["expected_ec"]


# =========================================================================== #
# Runoff log sessions (median per log day)
# =========================================================================== #
def _entry_ratio(entry: dict[str, Any]) -> float | None:
    ratio = _f(entry.get("ec_ratio"))
    if ratio is not None:
        return ratio
    ec = _f(entry.get("ec"))
    ec = ec if ec is not None else _f(entry.get("runoff_ec"))
    feed = _f(entry.get("input_ec"))
    if ec is None or not feed:
        return None
    return round(ec / feed, 2)


def _entry_feed(entry: dict[str, Any]) -> float | None:
    return _f(entry.get("input_ec")) or None


def _band_at(band: Any, feed_ec: float | None) -> tuple[float, float] | None:
    """Fixed ratio band or the band for this feed EC (rootzone.band_at)."""
    return band(feed_ec) if callable(band) else band


def _entry_ph(entry: dict[str, Any]) -> float | None:
    ph = _f(entry.get("ph"))
    return ph if ph is not None else _f(entry.get("runoff_ph"))


def log_sessions(logs: list[dict[str, Any]], count: int = CONFIRM_LOGS) -> list[dict[str, Any]]:
    """Last ``count`` runoff log sessions (one per calendar day, all pots), oldest first.

    Each session: ``{"date", "ratio", "feed", "ph" (medians), "pots"}``.
    """
    by_day: dict[str, list[dict[str, Any]]] = {}
    for entry in logs or []:
        key = str(entry.get("ts") or "")[:10]
        if key:
            by_day.setdefault(key, []).append(entry)
    out: list[dict[str, Any]] = []
    for day in sorted(by_day)[-count:]:
        entries = by_day[day]
        ratios = [r for r in (_entry_ratio(e) for e in entries) if r is not None]
        feeds = [f for f in (_entry_feed(e) for e in entries) if f is not None]
        phs = [p for p in (_entry_ph(e) for e in entries) if p is not None]
        out.append({
            "date": day,
            "ratio": round(median(ratios), 2) if ratios else None,
            "feed": round(median(feeds), 2) if feeds else None,
            "ph": round(median(phs), 2) if phs else None,
            "pots": len(entries),
        })
    return out


def confirmed_ratio_status(
    logs: list[dict[str, Any]], band: Any, count: int = CONFIRM_LOGS
) -> str | None:
    """``high``/``low`` when the last ``count`` sessions agree against the band, else None."""
    if band is None:
        return None
    sessions = log_sessions(logs, count)
    if len(sessions) < count:
        return None
    states = set()
    for s in sessions:
        r, b = s["ratio"], _band_at(band, s["feed"])
        if r is None or b is None:
            return None
        states.add("high" if r > b[1] else "low" if r < b[0] else "optimal")
    if len(states) == 1:
        state = states.pop()
        return state if state in ("high", "low") else None
    return None


# =========================================================================== #
# Feed EC recommendation
# =========================================================================== #
def recommend_feed_ec(
    rec_keys: list[str],
    logs: list[dict[str, Any]],
    band: Any,
    last_fill: dict[str, Any] | None,
    stage: StageInfo,
    recipe_target: float | None,
) -> dict[str, Any]:
    """Target EC for the next refill and its reason key.

    rootzone.recommendations() already gates ``feed_ec_higher``/``feed_ec_lower``
    (bias at its limit, climate, aged logs). It does not require 2 logs (the
    bias steps once per day, also on a single log), so the direction must also
    show on the last 2 runoff log sessions here (plan: "über 2 Logs").

    * confirmed higher/lower -> last feed EC +- FEED_EC_STEP
    * otherwise hold: last feed EC of the same stage, else the recipe EC
    * final flush -> recipe (CalMag only), reason ``final_flush``
    """
    if stage.stage is None:
        return {"target_ec": None, "reason": "no_feed", "base_ec": None, "step": 0.0}
    if stage.stage in CALMAG_ONLY_STAGES:
        return {"target_ec": recipe_target, "reason": stage.stage, "base_ec": None, "step": 0.0}
    last_ec = _f((last_fill or {}).get("ec"))
    same_stage = bool(
        last_fill
        and last_fill.get("stage") == stage.stage
        and _f(last_fill.get("dose_default")) in (None, stage.dose_pct)
    )
    # Fills logged before v0.7.0 carry no stage: accepted as the same stage
    if last_fill and last_fill.get("stage") is None:
        same_stage = True
    confirmed = confirmed_ratio_status(logs, band)
    base = last_ec if (last_ec is not None and same_stage) else None
    if "feed_ec_higher" in rec_keys:
        if confirmed == "low" and base is not None:
            return {"target_ec": round(base + FEED_EC_STEP, 2), "reason": "raise",
                    "base_ec": base, "step": FEED_EC_STEP}
        reason = "wait_second_log"
    elif "feed_ec_lower" in rec_keys:
        if confirmed == "high" and base is not None:
            return {"target_ec": round(max(0.0, base - FEED_EC_STEP), 2), "reason": "lower",
                    "base_ec": base, "step": -FEED_EC_STEP}
        reason = "wait_second_log"
    else:
        reason = "hold"
    if base is not None:
        return {"target_ec": round(base, 2), "reason": reason, "base_ec": base, "step": 0.0}
    return {"target_ec": recipe_target, "reason": "recipe", "base_ec": None, "step": 0.0}


# =========================================================================== #
# Flush
# =========================================================================== #
def flush_recipe(
    feed_ec: float | None,
    tap_ec: float,
    hardness_dh: float | None = None,
    stage: str = STAGE_BLOOM,
    volume_l: float = 10.0,
    ec_per_mlpl: float = DEFAULT_EC_PER_MLPL,
    substrate_ml: float = 3000.0,
) -> dict[str, Any]:
    """Flush solution: current feed EC - 0.5, at least tap + CalMag, pH 6.0-6.5.

    CCI flush rule: 20-30 % runoff of the substrate volume with EC about 0.5
    below the feed. Not plain water: coco binds Ca/Mg, so CalMag stays in.
    """
    mix_stage = stage if stage in (STAGE_VEG, STAGE_BLOOM) else STAGE_BLOOM
    floor = calculate_mix(1.0, STAGE_FINAL_FLUSH, tap_ec, hardness_dh,
                          ec_per_mlpl=ec_per_mlpl)["expected_ec"]
    if feed_ec is None:
        feed_ec = recipe_ec(mix_stage, tap_ec, hardness_dh, ec_per_mlpl=ec_per_mlpl)
    target = round(max(floor, float(feed_ec or 0.0) - FLUSH_EC_DROP), 2)
    if target <= floor + 0.01:
        mix = calculate_mix(volume_l, STAGE_FINAL_FLUSH, tap_ec, hardness_dh,
                            ec_per_mlpl=ec_per_mlpl)
    else:
        mix = calculate_mix(volume_l, mix_stage, tap_ec, hardness_dh, target_ec=target,
                            ec_per_mlpl=ec_per_mlpl, dose_min=0.0)
    runoff_ml = round(substrate_ml * FLUSH_RUNOFF_PCT / 100.0)
    return {
        "target_ec": target,
        "feed_ec": round(float(feed_ec), 2) if feed_ec is not None else None,
        "ph_band": list(FLUSH_PH_BAND),
        "runoff_target_pct": FLUSH_RUNOFF_PCT,
        "runoff_range_pct": list(FLUSH_RUNOFF_RANGE),
        "runoff_target_ml": runoff_ml,
        "mix": mix,
        "notes": [
            _item("flush_rule", "Flush (CCI): 20-30 % runoff of the substrate volume with "
                  "a solution about 0.5 mS below the feed EC"),
            _item("flush_not_water", "Not plain water: coco binds Ca/Mg, so CalMag stays in"),
            _item("flush_ph", f"pH {FLUSH_PH_BAND[0]}-{FLUSH_PH_BAND[1]}",
                  low=FLUSH_PH_BAND[0], high=FLUSH_PH_BAND[1]),
        ],
    }


def ec_far_high(session: dict[str, Any], band: Any, offset_flush: float | None) -> bool:
    """Runoff EC of one log session so high that a flush is due."""
    ratio, feed = session["ratio"], session.get("feed")
    if ratio is None:
        return False
    if offset_flush is not None:
        # the ratio carries two decimals: 3.7 at a feed of 2.2 is 1.68
        return feed is not None and ratio >= round(1.0 + offset_flush / feed, 2)
    limits = _band_at(band, feed)
    return limits is not None and ratio > limits[1] + FLUSH_RATIO_MARGIN


def logs_after_flush(
    logs: list[dict[str, Any]], check: dict[str, Any] | None
) -> list[dict[str, Any]]:
    """Runoff logs that count for the steering.

    After a flush the old logs describe a root zone that no longer exists, and the
    runoff of the same day is still flush solution: start at the next lights-on.
    """
    start = _ts((check or {}).get("next_from"))
    if start is None:
        return logs
    return [e for e in logs if (ts := _ts(e.get("ts"))) is not None and ts >= start]


def flush_check(
    check: dict[str, Any] | None,
    logs: list[dict[str, Any]],
    now: datetime,
    tank_ec: float | None,
    target_ec: float | None,
    limit: float = 1.0,
) -> dict[str, Any] | None:
    """Follow-up of a flush: measure twice, then what to do. None = nothing open.

    ``step``: ``measure_direct`` -> ``direct_ok`` / ``direct_high`` (until the next
    lights-on) -> ``measure_next`` -> ``next_ok`` / ``high_tank`` / ``high_pot``
    (for a day). Too high = more than ``limit`` (mS/cm) above the
    solution that was given.
    """
    ended, start = _ts((check or {}).get("ended_at")), _ts((check or {}).get("next_from"))
    if check is None or ended is None or start is None:
        return None
    stamped = [(ts, e) for e in logs if (ts := _ts(e.get("ts"))) is not None and ts >= ended]
    out: dict[str, Any] = {
        "step": None, "runoff_ec": None, "given_ec": check.get("flush_ec"),
        "tank_ec": None, "target_ec": None,
    }

    def runoff(entries: list[dict[str, Any]]) -> float | None:
        values = [v for v in (_f(e.get("ec")) for e in entries) if v is not None]
        return round(median(values), 2) if values else None

    if now < start:
        out["runoff_ec"] = ec = runoff([e for _, e in stamped])
        given = _f(check.get("flush_ec"))
        if ec is None:
            out["step"] = "measure_direct"
        else:
            high = given is not None and ec > round(given + limit, 2)
            out["step"] = "direct_high" if high else "direct_ok"
        return out
    later = sorted(((ts, e) for ts, e in stamped if ts >= start), key=lambda x: x[0])
    if not later:
        if now >= start + timedelta(days=FLUSH_CHECK_DAYS):
            return None
        out["step"] = "measure_next"
        return out
    first = later[0][0]
    if now >= first + timedelta(days=1):
        return None
    # all pots of the first measuring round, not a later one
    entries = [e for ts, e in later if ts < first + timedelta(hours=12)]
    feeds = [f for f in (_entry_feed(e) for e in entries) if f is not None]
    feed = round(median(feeds), 2) if feeds else None
    ec = runoff(entries)
    out.update(runoff_ec=ec, given_ec=feed, tank_ec=tank_ec, target_ec=target_ec)
    if ec is None or feed is None or ec <= round(feed + limit, 2):
        out["step"] = "next_ok"
    elif (
        tank_ec is not None and target_ec is not None
        and tank_ec >= round(target_ec + TANK_STRONG_EC, 2)
    ):
        out["step"] = "high_tank"
    else:
        out["step"] = "high_pot"
    return out


def flush_needed(
    logs: list[dict[str, Any]], band: Any, count: int = CONFIRM_LOGS,
    offset_flush: float | None = None,
) -> dict[str, Any]:
    """Flush when on the last 2 log sessions the runoff EC is far too high or the
    runoff pH is outside 5.3-6.8 (lockout risk).

    Far too high: ratio above the band + 0.5 (Athena), or with ``offset_flush``
    runoff EC at least that much above the feed EC (all other lines).
    """
    sessions = log_sessions(logs, count)
    out = {"needed": False, "reason": None, "sessions": sessions}
    if len(sessions) < count:
        return out
    if band is not None and all(ec_far_high(s, band, offset_flush) for s in sessions):
        out.update(needed=True, reason="ec_ratio_high")
        return out
    if all(
        s["ph"] is not None and (s["ph"] < PH_LOCKOUT_LOW or s["ph"] > PH_LOCKOUT_HIGH)
        for s in sessions
    ):
        out.update(needed=True, reason="ph_lockout")
    return out


def flush_target_ml(substrate_ml: float) -> float:
    """Runoff target per pot: 25 % of the substrate volume (CCI 20-30 %)."""
    return round(float(substrate_ml) * FLUSH_RUNOFF_PCT / 100.0, 1)


def default_flush_ml(substrate_ml: float) -> float:
    """Default flush volume per pot: a third of the substrate (runoff target plus refill)."""
    return max(50.0, round(float(substrate_ml) / 3.0 / 50.0) * 50.0)


@dataclass(frozen=True)
class FlushStep:
    """Decision of one flush control step."""

    action: str        # shot / wait / done
    reason: str        # status key


def flush_step(
    now: datetime,
    light: bool,
    locked: bool,
    busy: bool,
    applied_ml: float,
    target_ml: float,
    last_shot_at: str | datetime | None,
    shots: int,
    interval_min: float = FLUSH_SHOT_INTERVAL_MIN,
    max_shots: int = FLUSH_MAX_SHOTS,
    min_ml: float = 5.0,
) -> FlushStep:
    """One flush step: end conditions first, then the shot interval.

    * lights off -> done ``lights_off``; irrigation lock -> done ``locked``
    * the set volume is applied and the last shot has settled -> done ``complete``
    * too many shots -> done ``max_shots``
    * pump busy or drain still settling -> wait
    * otherwise a shot every ``interval_min`` minutes
    """
    if target_ml - applied_ml < min_ml:
        # applied_ml counts from the pump start: let the shot and its runoff finish
        return FlushStep("wait", "running") if busy else FlushStep("done", "complete")
    if not light:
        return FlushStep("done", "lights_off")
    if locked:
        return FlushStep("done", "locked")
    if shots >= max_shots:
        return FlushStep("done", "max_shots")
    if busy:
        return FlushStep("wait", "running")
    last = _ts(last_shot_at)
    if last is not None:
        try:
            if now - last < timedelta(minutes=interval_min):
                return FlushStep("wait", "running")
        except TypeError:  # naive vs aware
            pass
    return FlushStep("shot", "running")
