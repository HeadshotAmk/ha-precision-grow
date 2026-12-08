"""Phase automation for Precision Grow: pure functions, no Home Assistant imports.

* start phase of a new grow (seed -> seedling, clone -> clone)
* automatic transitions: clone -> veg after the phase days (seedling -> veg is
  manual with a push), autoflower
  veg -> flower after the veg days (regular plants: never on time alone, the
  user confirms the 12/12 switch)
* 12/12 detection from the configured or measured photoperiod
* daily light-on meter (brightness entity samples -> hours per calendar day)
* push texts (de/en) for phase changes, the 12/12 switch and harvest

Loaded and tested standalone (tests/test_phase_flow.py).
"""
from __future__ import annotations

from typing import Any

# Phase keys (same strings as const.PHASE_*; a test keeps them equal)
PHASE_SEEDLING = "seedling"
PHASE_CLONE = "clone"
PHASE_VEG = "veg"
PHASE_STRETCH = "stretch"
PHASE_BULK = "bulk"
PHASE_RIPEN = "ripen"
PHASE_DRYING = "drying"
START_PHASES = (PHASE_SEEDLING, PHASE_CLONE)

SHORT_DAY_MAX_H = 13.0        # task decision: photoperiod <= 13 h in veg = 12/12 detected
LIGHT_METER_MIN_COVERAGE_MIN = 20 * 60  # own: a day counts with >= 20 h of samples
LIGHT_METER_MAX_GAP_MIN = 5.0  # own: longer gaps between samples (restart) are not counted


# =========================================================================== #
# Start phase and transitions
# =========================================================================== #
def start_phase(propagation: str | None) -> str:
    """Start phase of a new grow: clone for clones, seedling otherwise."""
    return PHASE_CLONE if propagation == "clone" else PHASE_SEEDLING


def initial_phase(propagation: str | None, day_total: int, start_days: int) -> str:
    """Phase of a new grow: the start phase, or veg if the plant is already older.

    ``day_total`` is the plant age at setup (grow day), ``start_days`` the
    duration of the start phase. A plant entered at day 30 with a 14-day
    seedling phase starts directly in veg (no transition push).
    """
    first = start_phase(propagation)
    if start_days > 0 and day_total >= start_days:
        return PHASE_VEG
    return first


def next_phase(phase: str, phases: list[str] | tuple[str, ...]) -> str:
    """Next phase for the 'advance' button/service: seedling and clone go to veg."""
    if phase in START_PHASES:
        return PHASE_VEG
    if phase not in phases:
        return phases[0]
    idx = list(phases).index(phase)
    return phases[min(idx + 1, len(phases) - 1)]


def auto_transition(
    phase: str,
    day_in_phase: int,
    phase_days: int,
    autoflower: bool,
    day_total: int,
    veg_days: int,
) -> str | None:
    """Automatic phase change due now, or None.

    clone -> veg once ``day_in_phase`` reaches ``phase_days`` (seedling -> veg
    stays manual, only a push from day 14);
    autoflower veg -> stretch once the grow day reaches ``veg_days``. Regular
    plants never switch veg -> flower automatically (12/12 is the user's call).
    """
    if phase == PHASE_CLONE and phase_days > 0 and day_in_phase >= phase_days:
        return PHASE_VEG
    if phase == PHASE_VEG and autoflower and veg_days > 0 and day_total >= veg_days:
        return PHASE_STRETCH
    return None


def first_dryback_after(old: str | None, new: str) -> bool:
    """Seedling/clone -> veg = potted up: first P3 dryback 50 % (R25, Athena S. 35).

    Seedlings are transplanted like clones, so the same rule applies (task decision).
    """
    return new == PHASE_VEG and old in START_PHASES


def short_day_detected(
    phase: str,
    autoflower: bool,
    configured_h: float | None,
    measured_h: float | None,
) -> bool:
    """12/12 detected while in veg: configured or measured photoperiod <= 13 h."""
    if phase != PHASE_VEG or autoflower:
        return False
    for hours in (configured_h, measured_h):
        if hours is not None and 0 < float(hours) <= SHORT_DAY_MAX_H:
            return True
    return False


# =========================================================================== #
# Light meter (hours of light per calendar day from brightness samples)
# =========================================================================== #
def light_meter_step(
    meter: dict[str, Any] | None,
    today: str,
    minutes: float | None,
    is_on: bool | None,
) -> tuple[dict[str, Any], float | None]:
    """Add one sample to the daily light meter.

    ``minutes`` is the time since the previous sample (None/too long = gap, not
    counted). Returns ``(meter, finished)``: ``finished`` is the light-on time
    (h) of the day that just ended, or None when that day had too few samples.
    """
    meter = dict(meter or {})
    finished: float | None = None
    if meter.get("day") != today:
        if meter.get("day") is not None:
            covered = float(meter.get("covered_min", 0) or 0)
            if covered >= LIGHT_METER_MIN_COVERAGE_MIN:
                # Scale to 24 h so short gaps do not shrink the photoperiod
                on = float(meter.get("on_min", 0) or 0)
                finished = round(on / covered * 24.0, 2)
        meter = {"day": today, "on_min": 0.0, "covered_min": 0.0}
        minutes = None  # the first sample of a day only opens it
    if is_on is not None and minutes is not None and 0 < minutes <= LIGHT_METER_MAX_GAP_MIN:
        meter["covered_min"] = round(float(meter["covered_min"]) + minutes, 3)
        if is_on:
            meter["on_min"] = round(float(meter["on_min"]) + minutes, 3)
    return meter, finished


# =========================================================================== #
# Notification keys (dedupe across restarts: stored in the state)
# =========================================================================== #
def phase_key(phase: str, climate_phase: str | None) -> str:
    """Key of the phase state a push was sent for (phase + climate phase)."""
    return f"{phase}|{climate_phase or phase}"


def flower_switch_key(veg_days: int) -> str:
    """One 12/12 push per due date: a postpone moves the date and re-arms it."""
    return f"veg_days:{int(veg_days)}"


# =========================================================================== #
# Texts (push messages in the HA language, de or en)
# =========================================================================== #
def lang_of(language: str | None) -> str:
    return "de" if str(language or "").lower().startswith("de") else "en"


PHASE_LABELS: dict[str, dict[str, str]] = {
    "en": {
        PHASE_SEEDLING: "Seedling", PHASE_CLONE: "Clone", PHASE_VEG: "Veg",
        PHASE_STRETCH: "Stretch", PHASE_BULK: "Bulk", PHASE_RIPEN: "Ripen",
        PHASE_DRYING: "Drying",
    },
    "de": {
        PHASE_SEEDLING: "Sämling", PHASE_CLONE: "Steckling", PHASE_VEG: "Wachstum",
        PHASE_STRETCH: "Stretch", PHASE_BULK: "Blüte", PHASE_RIPEN: "Reife",
        PHASE_DRYING: "Trocknung",
    },
}
MODE_LABELS = {
    "en": {"vegetative": "vegetative", "generative": "generative", "mixed": "mixed"},
    "de": {"vegetative": "vegetativ", "generative": "generativ", "mixed": "gemischt"},
}
STAGE_LABELS = {
    "en": {"veg": "veg recipe", "bloom": "bloom recipe", "final_flush": "final flush", "seedling": "CalMag only"},
    "de": {"veg": "Wachstumsrezept", "bloom": "Blüterezept", "final_flush": "Endspülung", "seedling": "nur CalMag"},
}

_T = {
    "en": {
        "phase_title": "{grow}: phase {old} → {new}",
        "climate_title": "{grow}: climate targets {old} → {new}",
        "phase": "Phase: {old} → {new}",
        "climate": "Climate phase: {old} → {new}",
        "auto": "Changed automatically.",
        "mode": "Steering: {mode}",
        "dryback": "P3 dryback target: {lo}–{hi} %",
        "first_dryback": "First dryback after transplant: {pct} %",
        "vpd": "Climate: VPD {vpd_lo}–{vpd_hi} kPa, temp {t_lo}–{t_hi} °C, RH {rh_lo}–{rh_hi} %",
        "nutrients": "Nutrients: {stage} at {dose} %",
        "mix": "Mix per litre: Micro {micro} / Bloom {bloom} / CalMag {calmag} mL, EC ~{ec}",
        "no_feed": "Nutrients: no feed",
        "undo": "Undo: action precision_grow.set_phase with phase: {old}",
        "flower_title": "{grow}: switch to 12/12 possible",
        "flower": "Veg day {day}/{veg_days} reached: switching to 12/12 is possible. "
                  "A few more days at 18 h are fine. Confirm with \"Switch to 12/12\" "
                  "or postpone.",
        "short_title": "{grow}: 12/12 detected – flowering started?",
        "short": "Photoperiod {hours} h while in veg. If flowering started, confirm "
                 "with \"Switch to 12/12\" (the phase does not change on its own).",
        "seedling_title": "{grow}: seedling rooted? Switch to veg possible",
        "seedling": "Seedling day {day}/{days}: after 14-21 days the seedling is usually rooted "
                    "through. Switch to veg by hand (\"Advance phase\") when it is ready.",
        "harvest_title": "{grow}: harvest due",
        "harvest": "Flower day {day}/{total}: harvest due. Set the phase to drying after the harvest.",
    },
    "de": {
        "phase_title": "{grow}: Phase {old} → {new}",
        "climate_title": "{grow}: Klimaziele {old} → {new}",
        "phase": "Phase: {old} → {new}",
        "climate": "Klimaphase: {old} → {new}",
        "auto": "Automatisch umgestellt.",
        "mode": "Steuerung: {mode}",
        "dryback": "P3-Dryback-Ziel: {lo}–{hi} %",
        "first_dryback": "Erster Dryback nach dem Umtopfen: {pct} %",
        "vpd": "Klima: VPD {vpd_lo}–{vpd_hi} kPa, Temp. {t_lo}–{t_hi} °C, RLF {rh_lo}–{rh_hi} %",
        "nutrients": "Dünger: {stage} mit {dose} %",
        "mix": "Mischung pro Liter: Micro {micro} / Bloom {bloom} / CalMag {calmag} mL, EC ~{ec}",
        "no_feed": "Dünger: keine Düngung",
        "undo": "Rückgängig: Aktion precision_grow.set_phase mit phase: {old}",
        "flower_title": "{grow}: Wechsel auf 12/12 möglich",
        "flower": "Wachstumstag {day}/{veg_days} erreicht: Wechsel auf 12/12 möglich. "
                  "Ein paar Tage länger mit 18 h sind kein Problem. Bestätigen mit "
                  "„Auf 12/12 umstellen“ oder verschieben.",
        "short_title": "{grow}: 12/12 erkannt – Blüte gestartet?",
        "short": "Lichtdauer {hours} h in der Wachstumsphase. Wenn die Blüte gestartet ist, "
                 "mit „Auf 12/12 umstellen“ bestätigen (die Phase wechselt nicht von selbst).",
        "seedling_title": "{grow}: Sämling durchgewurzelt? Wechsel auf Wachstum möglich",
        "seedling": "Sämlingstag {day}/{days}: nach 14–21 Tagen ist der Sämling meist "
                    "durchgewurzelt. Von Hand auf Wachstum umstellen (Schalter „Advance phase“), "
                    "wenn er so weit ist.",
        "harvest_title": "{grow}: Ernte fällig",
        "harvest": "Blütetag {day}/{total}: Ernte fällig. Nach der Ernte die Phase auf Trocknung stellen.",
    },
}


def _fmt(value: Any) -> str:
    """Number without trailing .0 (1.0 -> 1, 0.85 -> 0.85)."""
    try:
        num = float(value)
    except (TypeError, ValueError):
        return str(value)
    return f"{num:g}"


def phase_label(phase: str | None, lang: str) -> str:
    return PHASE_LABELS[lang].get(phase or "", phase or "–")


def phase_change_message(
    lang: str,
    grow: str,
    old: dict[str, Any],
    new: dict[str, Any],
    auto: bool,
    nutrient_changed: bool,
) -> tuple[str, str]:
    """Title and text for a phase (or climate phase) change.

    ``old``/``new``: ``{phase, climate}``; ``new`` also carries ``mode``
    (vegetative/generative/mixed or None), ``dryback`` ((lo, hi) or None),
    ``first_dryback`` (pct or None), ``climate_targets`` ({vpd, temp_day, rh}
    as (lo, hi)), ``stage``/``dose`` (nutrient stage, dose 0-1) and ``mix``
    (calculator dict per litre or None).
    """
    t = _T[lang]
    o_ph, n_ph = old.get("phase"), new.get("phase")
    o_cl, n_cl = old.get("climate") or o_ph, new.get("climate") or n_ph
    lines: list[str] = []
    if o_ph != n_ph:
        title = t["phase_title"].format(
            grow=grow, old=phase_label(o_ph, lang), new=phase_label(n_ph, lang))
        lines.append(t["phase"].format(old=phase_label(o_ph, lang), new=phase_label(n_ph, lang)))
        if auto:
            lines.append(t["auto"])
    else:
        title = t["climate_title"].format(
            grow=grow, old=phase_label(o_cl, lang), new=phase_label(n_cl, lang))
    # Climate line only when it adds something (same phase, or climate != new phase)
    if o_cl != n_cl and (o_ph == n_ph or n_cl != n_ph):
        lines.append(t["climate"].format(old=phase_label(o_cl, lang), new=phase_label(n_cl, lang)))
    mode = new.get("mode")
    if mode:
        lines.append(t["mode"].format(mode=MODE_LABELS[lang].get(mode, mode)))
    if new.get("first_dryback"):
        lines.append(t["first_dryback"].format(pct=_fmt(new["first_dryback"])))
    dryback = new.get("dryback")
    if dryback and float(dryback[1] or 0) > 0:
        lines.append(t["dryback"].format(lo=_fmt(dryback[0]), hi=_fmt(dryback[1])))
    ct = new.get("climate_targets") or {}
    if ct.get("vpd"):
        temp = ct.get("temp_day") or ("–", "–")
        rh = ct.get("rh") or ("–", "–")
        lines.append(t["vpd"].format(
            vpd_lo=_fmt(ct["vpd"][0]), vpd_hi=_fmt(ct["vpd"][1]),
            t_lo=_fmt(temp[0]), t_hi=_fmt(temp[1]), rh_lo=_fmt(rh[0]), rh_hi=_fmt(rh[1]),
        ))
    if nutrient_changed:
        stage = new.get("stage")
        if stage is None:
            lines.append(t["no_feed"])
        else:
            lines.append(t["nutrients"].format(
                stage=STAGE_LABELS[lang].get(stage, stage),
                dose=round(float(new.get("dose") or 0) * 100),
            ))
            mix = new.get("mix")
            if mix:
                lines.append(t["mix"].format(
                    micro=_fmt(mix.get("micro_ml")), bloom=_fmt(mix.get("bloom_ml")),
                    calmag=_fmt(mix.get("calmag_ml")), ec=_fmt(mix.get("expected_ec")),
                ))
    if auto and o_ph != n_ph and o_ph:
        lines.append(t["undo"].format(old=o_ph))
    return title, "\n".join(lines)


def flower_switch_message(lang: str, grow: str, day: int, veg_days: int) -> tuple[str, str]:
    t = _T[lang]
    return (t["flower_title"].format(grow=grow),
            t["flower"].format(day=day, veg_days=veg_days))


def seedling_ready_message(lang: str, grow: str, day: int, days: int) -> tuple[str, str]:
    t = _T[lang]
    return (t["seedling_title"].format(grow=grow), t["seedling"].format(day=day, days=days))


def short_day_message(lang: str, grow: str, hours: float) -> tuple[str, str]:
    t = _T[lang]
    return t["short_title"].format(grow=grow), t["short"].format(hours=_fmt(round(hours, 1)))


def harvest_message(lang: str, grow: str, day: int, total: int) -> tuple[str, str]:
    t = _T[lang]
    return t["harvest_title"].format(grow=grow), t["harvest"].format(day=day, total=total)
