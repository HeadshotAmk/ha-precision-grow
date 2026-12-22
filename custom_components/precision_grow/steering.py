"""Steering core for Precision Grow: pure functions, no Home Assistant imports.

Implements the precision irrigation strategy (Athena guide, see the project
plan "precision-grow-steering-plan.md" and the rule set R1-R31):

* growth phase and flower week, steering mode per phase
* targets per phase (P3 dryback, runoff, P1/P2 parameters)
* relative dryback ``(W_peak - W) / (W_peak - W_dry)``
* the daily state machine P0 -> P1 -> P2 -> P3 and the shot decision
* last-shot planning from measured dryback rates
* safety (wilting point, substrate still wet, anti-drown at saturation)
* multi-pot aggregation (control on the median pot, safety on the driest)
* shot volume -> pump seconds via a learned flow rate

Everything here works on plain numbers and ``datetime`` objects so it can be
loaded and tested without Home Assistant (``tests/test_steering.py``).

Units: weights in g (1 g water ~ 1 mL), volumes in mL, dryback and runoff in
percent, rates in percent per hour, times in minutes unless named otherwise.
"""
from __future__ import annotations

from dataclasses import asdict, dataclass, fields, replace
from datetime import date, datetime, timedelta
import math
from statistics import median
from typing import Any

# --------------------------------------------------------------------------- #
# Phase keys (same strings as const.PHASE_*; duplicated so this module loads
# standalone, a test asserts they stay equal)
# --------------------------------------------------------------------------- #
PHASE_SEEDLING = "seedling"
PHASE_CLONE = "clone"
PHASE_VEG = "veg"
PHASE_STRETCH = "stretch"
PHASE_BULK = "bulk"
PHASE_RIPEN = "ripen"  # = "finish" in the plan
PHASE_DRYING = "drying"
FLOWER_PHASES = (PHASE_STRETCH, PHASE_BULK, PHASE_RIPEN)
# Phases in which the automatic irrigation runs. Seedling/clone (dome/cube,
# re-water on day 5/7/9/11, Athena S. 84) and drying have no shot strategy here.
STEERED_PHASES = (PHASE_VEG, PHASE_STRETCH, PHASE_BULK, PHASE_RIPEN)

MODE_VEGETATIVE = "vegetative"
MODE_GENERATIVE = "generative"

DAY_PHASES = ("P0", "P1", "P2", "P3")

# --------------------------------------------------------------------------- #
# Growth phase / weeks
# --------------------------------------------------------------------------- #
STRETCH_LAST_WEEK = 4          # plan decision: stretch = flower W1-4 (Athena S. 40 table)
CLIMATE_BULK_FROM_WEEK = 4     # plan decision: climate already bulk in W4 (Athena S. 117)
FINISH_DAYS = 14               # plan decision: finish = last 2 weeks before flower_days (S. 40 W8-9)

# --------------------------------------------------------------------------- #
# Dryback / runoff targets
# --------------------------------------------------------------------------- #
VEG_FIRST_DRYBACK_PCT = 50.0   # Athena S. 35/S. 40: first P3 after transplant 50 %
DRYBACK_TOLERANCE_PCT = 10.0   # Athena S. 42 (+-10 %), used for R21/R23/R24
RUNOFF_VEG_PCT = (8.0, 16.0)   # Athena S. 40: vegetative 8-16 % of substrate volume per day
RUNOFF_GEN_PCT = (1.0, 7.0)    # Athena S. 40: generative 1-7 % of substrate volume per day

# --------------------------------------------------------------------------- #
# Day phases P0-P3
# --------------------------------------------------------------------------- #
FIRST_SHOT_DELAY_MIN = 60      # R5, Athena S. 36/S. 39: first shot lights-on + 1 h (30 min-2 h)
# CCI (overwatering page): generative stretch weeks 1-3 first irrigation 2 h
# after lights-on; still inside Athena's 30 min-2 h range (R5). The P0 early
# start (R6) and the wilting emergency shot stay unchanged.
STRETCH_FIRST_SHOT_DELAY_MIN = 120
P0_EARLY_START_PCT = 5.0       # R6, Athena S. 39: P0 extra dryback 1-5 %; above 5 % start P1 early
P1_SHOT_PCT = 3.0              # plan decision (Athena S. 36: 2-6 % of substrate), small for Air-Pots
P1_SHOT_RANGE_PCT = (2.0, 6.0) # Athena S. 36
P1_INTERVAL_MIN = 20           # plan decision (Athena S. 36: 15-30 min)
P1_RUNOFF_MIN_PCT = 2.0        # Athena S. 36 veg step 3: P1 until 2-7 % runoff (lower bound)
P1_MAX_SHOTS = 15              # own safety cap (15 x 3 % = 45 % of the substrate volume)
P1_RISE_PCT = 2.0             # own: a P1 shot gives 2 % more than the plant drinks meanwhile
P1_TARGET_SHOTS = 10           # own: larger P1 shots when 3 % would need more than 10 of them
P1_WATER_FACTOR = 1.7          # own: P1 water limit = 1.7 x the missing water ...
P1_WATER_EXTRA_PCT = 15.0      # own: ... + 15 % of the substrate (plant drinks, runoff)
P1_WATER_FIRST_PCT = 30.0      # own: + 30 % while the plant weight is still unknown
FLOW_LEARN_BELOW_FC_PCT = 10.0  # own: learn the flow only well below FC, later shots partly drain
FULL_GUARD_PCT = 10.0          # own: 10 % above FC without runoff -> runoff stays on the scale
FULL_GUARD_AFTER_FAIL_PCT = 3.0  # own: tighter after such a day, + 1 % per day
FC_START_PCT = 60.0            # own: first guess for FC above the dry weight until measured
P1_GEN_MIN_HEADROOM_PCT = 1.0  # own: generative P1 ends when less than 1 % is left to FC
P2_TRIGGER_PCT = 3.0           # plan decision (R10, Athena silent): 3 % relative below W_peak_target
VEG_P2_TRIGGER_PCT = 20.0      # plan decision (R11, Athena S. 36): veg no P2 until dryback > 20 %
P2_SHOT_MIN_PCT = 1.0          # plan decision (CCI S. 27 shot = intershot dryback, min 1 %)
MAX_SHOT_PCT = 6.0             # R9, Athena S. 36: no single shot above 6 % (channeling)
MIN_SHOT_GAP_MIN = 20          # own: minimum gap between any two automatic shots (= P1 interval)
BUCKET_FULL_DRYBACK_PCT = 45.0  # own: with a full runoff bucket the emergency shot comes here at the latest
EMERGENCY_SHOT_PCT = 2.0       # R23, plan decision: emergency shot 2 %
WET_DELAY_MAX_MIN = 240        # R24, plan decision: delay P1 at most until lights-on + 4 h

# --------------------------------------------------------------------------- #
# Last shot planning (R16/R17)
# --------------------------------------------------------------------------- #
RATE_WINDOW_DAYS = 3           # plan decision: 3-day mean of the measured rates
LAST_SHOT_STEP_MIN = 15        # R17, plan decision: move the last shot at most 15 min per day
LAST_SHOT_FALLBACK_LEAD_MIN = 180  # old fixed P3_LEAD_H (3 h), used until rates are measured
PEAK_MISSED_MIN_PCT = 5.0      # own: P1 cap reached and still >= 5 % of the substrate below FC
CAL_WATER_MAX_PCT = 95.0       # own: no substrate holds more water than its own volume
CAL_WATER_MIN_PCT = 20.0       # own: less water between dry and FC is not a full pot
MIN_RATE_WINDOW_H = 0.25       # own: ignore rate samples over less than 15 min

# --------------------------------------------------------------------------- #
# Saturation / flow learning
# --------------------------------------------------------------------------- #
SAT_FALLBACK_ABOVE_FC_PCT = 3.0  # own assumption: W_sat ~ W_fc + 3 % of substrate until learned
SAT_LEARN_MIN_DRAIN_PCT = 1.0    # own: only shots with >= 1 % runoff show full saturation
EMA_ALPHA = 0.3                  # own: same smoothing as the transpiration EMA in the coordinator
FLOW_MIN_SAMPLES = 3             # own: learned flow is used after 3 accepted samples
FLOW_SAMPLE_BOUNDS = (5.0, 2000.0)  # own plausibility range (mL/min per pot)
FLOW_MIN_GAIN_PCT = 0.5          # own: weight gain must be >= 0.5 % of substrate for a sample
FLOW_MIN_RUNTIME_S = 5.0         # own: ignore very short pump runs
MAX_SHOT_SECONDS_MARGIN = 1.25   # own: watchdog default = 6 % shot time x 1.25
DAILY_WATER_CAP_PCT = 100.0      # own: default daily runtime cap = one substrate volume per day

# --------------------------------------------------------------------------- #
# Root zone feedback (rootzone.py decides the bias, applied here; R13/R17/R19)
# --------------------------------------------------------------------------- #
BIAS_P2_TRIGGER_STEP_PCT = 0.5   # own (R17 small steps): P2 buffer -0.5 % per vegetative step
BIAS_P2_SHOT_STEP = 0.10         # own: P2 shot +-10 % of the measured dryback per step
P2_TRIGGER_MIN_PCT = 1.0         # own: the P2 buffer never drops below 1 %


# =========================================================================== #
# Growth phase and steering mode
# =========================================================================== #
def flower_week(flower_day: int | None) -> int | None:
    """Flower week (1-based) from the flower day (day 1 = first 12/12 day)."""
    if flower_day is None or flower_day < 1:
        return None
    return (int(flower_day) - 1) // 7 + 1


@dataclass(frozen=True)
class GrowthPhase:
    """Steering phase, climate phase and flower week."""

    phase: str
    climate_phase: str
    flower_week: int | None


def growth_phase(
    base_phase: str,
    flower_day: int | None,
    flower_days: int | None,
    override: bool = False,
) -> GrowthPhase:
    """Derive the steering phase from the flower day (plan decision).

    ``base_phase`` is the stored (user/reminder driven) phase. Outside of
    flowering, or without a flower day, it is used as is. In flowering:
    stretch W1-4, bulk from W5, finish (ripen) for the last 14 days before
    ``flower_days``; the climate already uses bulk from W4. ``override``
    (user picked a flower phase by hand) keeps ``base_phase``.
    """
    week = flower_week(flower_day)
    if base_phase not in FLOWER_PHASES or week is None:
        return GrowthPhase(base_phase, base_phase, week)
    total = int(flower_days or 0)
    if override:
        phase = base_phase
    elif total > 0 and flower_day > total - FINISH_DAYS:
        phase = PHASE_RIPEN
    elif week <= STRETCH_LAST_WEEK:
        phase = PHASE_STRETCH
    else:
        phase = PHASE_BULK
    climate = phase
    if phase == PHASE_STRETCH and week >= CLIMATE_BULK_FROM_WEEK:
        climate = PHASE_BULK
    return GrowthPhase(phase, climate, week)


def follow_phase(
    stored: str, derived: str, override_anchor: str | None
) -> tuple[str, str | None]:
    """Automatic phase: the stored phase follows the derived one (plan decision).

    ``override_anchor`` is the derived phase at the moment the user picked a
    phase by hand. The override holds while the derived phase is unchanged
    and ends at the next phase boundary. Only flower phases are automated
    (veg -> flower is the flower switch, ripen -> drying the harvest).
    Returns ``(phase to store, override anchor to keep)``.
    """
    if stored not in FLOWER_PHASES or derived not in FLOWER_PHASES:
        return stored, None
    if override_anchor is not None and derived == override_anchor:
        return stored, override_anchor
    return derived, None


@dataclass(frozen=True)
class SteeringMode:
    """Steering mode for EC/runoff (``ec``) and for the night dryback."""

    ec: str
    dryback: str

    @property
    def label(self) -> str:
        """Single label: the mode, or ``mixed`` when EC and dryback differ."""
        return self.ec if self.ec == self.dryback else "mixed"


def steering_mode(phase: str) -> SteeringMode | None:
    """R1, Athena S. 40: veg/bulk vegetative, stretch generative, finish mixed."""
    if phase in (PHASE_VEG, PHASE_BULK, PHASE_CLONE, PHASE_SEEDLING):
        return SteeringMode(MODE_VEGETATIVE, MODE_VEGETATIVE)
    if phase == PHASE_STRETCH:
        return SteeringMode(MODE_GENERATIVE, MODE_GENERATIVE)
    if phase == PHASE_RIPEN:
        return SteeringMode(MODE_VEGETATIVE, MODE_GENERATIVE)
    return None


# =========================================================================== #
# Targets
# =========================================================================== #
@dataclass(frozen=True)
class Targets:
    """Irrigation targets for one growth phase."""

    phase: str
    ec_mode: str
    dryback_mode: str
    dryback_min: float
    dryback_max: float
    runoff_min_pct: float
    runoff_max_pct: float
    p1_shot_pct: float = P1_SHOT_PCT
    p1_interval_min: int = P1_INTERVAL_MIN
    first_shot_delay_min: int = FIRST_SHOT_DELAY_MIN
    p2_trigger_pct: float = P2_TRIGGER_PCT
    first_dryback: bool = False  # veg: waiting for the first 50 % after transplant
    p2_shot_factor: float = 1.0  # root zone bias: P2 shot = dryback x factor
    bias: int = 0                # root zone bias (+ vegetative, - generative)
    dryback_raised: bool = False # R19: dryback target at the upper bound (runoff pH < feed pH)
    emergency_only: bool = False # runoff bucket full: no P1/P2 shots, so water earlier

    @property
    def peak_above_fc(self) -> bool:
        """Vegetative peak between FC and saturation, generative <= FC (R8/R27)."""
        return self.ec_mode == MODE_VEGETATIVE

    @property
    def dryback_target(self) -> float:
        """Single P3 setpoint used for the last-shot planning (band midpoint)."""
        return (self.dryback_min + self.dryback_max) / 2.0

    @property
    def wilting_dryback(self) -> float:
        """R23: dryback above this gets an emergency shot.

        Normally a safety net 10 % beyond the target. When only emergency shots run,
        the middle of the night target, at most 45 % (the wanted first dryback after a
        transplant stays): the pot never gets drier than a normal night.
        """
        if self.emergency_only:
            return self.dryback_target if self.first_dryback else min(
                self.dryback_target, BUCKET_FULL_DRYBACK_PCT
            )
        return self.dryback_max + DRYBACK_TOLERANCE_PCT

    @property
    def wet_dryback(self) -> float:
        """R24: dryback below this at lights-on means 'substrate still wet'."""
        return self.dryback_min - DRYBACK_TOLERANCE_PCT


def targets_for(
    phase: str,
    dryback_range: tuple[float, float] | list[float] | None = None,
    first_dryback_pending: bool = False,
) -> Targets | None:
    """Targets for a steered phase, or None (clone, drying, unknown).

    ``dryback_range`` is the P3 band from the phase table (const.PHASE_TARGETS,
    user overrides included). Veg uses 50 % until the first dryback after the
    transplant has been reached (R3/R25).
    """
    mode = steering_mode(phase)
    if mode is None or phase not in STEERED_PHASES:
        return None
    if dryback_range is None:
        return None
    lo, hi = float(dryback_range[0]), float(dryback_range[1])
    first = phase == PHASE_VEG and first_dryback_pending
    if first:
        lo = hi = VEG_FIRST_DRYBACK_PCT
    runoff = RUNOFF_VEG_PCT if mode.ec == MODE_VEGETATIVE else RUNOFF_GEN_PCT
    return Targets(
        phase=phase,
        ec_mode=mode.ec,
        dryback_mode=mode.dryback,
        dryback_min=lo,
        dryback_max=hi,
        runoff_min_pct=runoff[0],
        runoff_max_pct=runoff[1],
        p2_trigger_pct=VEG_P2_TRIGGER_PCT if phase == PHASE_VEG else P2_TRIGGER_PCT,
        first_shot_delay_min=first_shot_delay(phase),
        first_dryback=first,
    )


def first_shot_delay(phase: str) -> int:
    """Minutes from lights-on to the first shot (R5; stretch +2 h, CCI)."""
    return STRETCH_FIRST_SHOT_DELAY_MIN if phase == PHASE_STRETCH else FIRST_SHOT_DELAY_MIN


def apply_rootzone(
    targets: Targets,
    bias: int,
    raise_dryback: bool = False,
    runoff_band: tuple[float, float] | None = None,
) -> Targets:
    """Apply the root zone feedback to the phase targets (R13/R19).

    ``bias`` > 0 (vegetative, EC too high): smaller P2 buffer (more frequent
    P2), larger P2 shots; < 0 (generative): larger buffer, smaller shots.
    ``runoff_band`` is the biased runoff target (rootzone.biased_runoff_band).
    ``raise_dryback`` (runoff pH below feed pH) moves the P3 target to the
    upper bound. Nothing changes while veg waits for the first dryback.
    """
    if targets.first_dryback:
        return targets
    bias = int(bias or 0)
    changes: dict[str, Any] = {"bias": bias}
    if bias:
        changes["p2_trigger_pct"] = max(
            P2_TRIGGER_MIN_PCT, targets.p2_trigger_pct - bias * BIAS_P2_TRIGGER_STEP_PCT
        )
        changes["p2_shot_factor"] = round(max(0.5, 1.0 + bias * BIAS_P2_SHOT_STEP), 2)
    if runoff_band is not None:
        changes["runoff_min_pct"], changes["runoff_max_pct"] = runoff_band
    if raise_dryback:
        changes["dryback_min"] = targets.dryback_max
        changes["dryback_raised"] = True
    return replace(targets, **changes)


# Climate feedback (climate.py, CCI low-VPD rule): air stays too humid and
# the climate devices cannot fix it -> water a little less. Bounded and only
# applied while the climate automation reports the condition.
CLIMATE_WATER_LESS_P2_TRIGGER_PCT = 1.0  # own: P2 buffer +1 % (later P2 shots)
CLIMATE_WATER_LESS_SHOT_FACTOR = 0.9     # own: P2 shots -10 %


def apply_climate_water_less(targets: Targets, active: bool) -> Targets:
    """Bias the P2 shots toward "water less" while the climate flag is set.

    Caps: the P2 buffer grows by at most 1 %, the P2 shot shrinks by at most
    10 % (never below the bias floor 0.5). Veg waiting for the first dryback
    is left alone; P1, P3 and the wilting emergency shot are not touched.
    """
    if not active or targets.first_dryback:
        return targets
    return replace(
        targets,
        p2_trigger_pct=round(targets.p2_trigger_pct + CLIMATE_WATER_LESS_P2_TRIGGER_PCT, 2),
        p2_shot_factor=round(max(0.5, targets.p2_shot_factor * CLIMATE_WATER_LESS_SHOT_FACTOR), 2),
    )


# =========================================================================== #
# Dryback and pots
# =========================================================================== #
def relative_dryback(
    w_peak: float | None, w_now: float | None, w_dry: float | None
) -> float | None:
    """Relative dryback in % (Athena S. 39): (W_peak - W) / (W_peak - W_dry)."""
    if w_peak is None or w_now is None or w_dry is None:
        return None
    span = w_peak - w_dry
    if span <= 0:
        return None
    return max(0.0, min(100.0, (w_peak - w_now) / span * 100.0))


def pct_to_ml(pct: float, substrate_ml: float) -> float:
    """Percent of the substrate volume in mL (Athena S. 40: 1 % of 4 L = 40 mL)."""
    return substrate_ml * pct / 100.0


def saturation_weight(
    w_fc: float | None, w_sat_learned: float | None, substrate_ml: float
) -> float | None:
    """Full saturation weight: learned value, else FC + 3 % of the substrate."""
    if w_sat_learned is not None and w_fc is not None and w_sat_learned > w_fc:
        return w_sat_learned
    if w_fc is None:
        return None
    return w_fc + pct_to_ml(SAT_FALLBACK_ABOVE_FC_PCT, substrate_ml)


@dataclass(frozen=True)
class Pot:
    """One pot on a load cell. ``w_peak`` = weight after the last shot."""

    weight: float
    w_dry: float
    w_fc: float
    w_sat: float | None = None
    w_wilt: float | None = None
    w_peak: float | None = None
    w_peak_target: float | None = None
    w_peak_day: float | None = None  # peak before an emergency shot (night dryback reference)
    # Full-pot detection (potweight.py): None = not used, the fixed FC decides
    full: bool | None = None         # this pot reached its real field capacity today
    skip: bool = False               # no water arrives or no runoff leaves: do not wait for it
    known: bool = True               # its plant weight was measured before

    @property
    def calibrated(self) -> bool:
        return self.w_fc > self.w_dry

    def ref_peak(self) -> float:
        """Reference peak: weight after the last shot, else field capacity."""
        return self.w_peak if self.w_peak is not None else self.w_fc

    def day_peak(self) -> float:
        """Peak of the regular shots: an emergency shot does not restart the night."""
        return self.w_peak_day if self.w_peak_day is not None else self.ref_peak()


@dataclass(frozen=True)
class PotSummary:
    """Aggregated pot readings: control on the median, safety on the driest."""

    control_dryback: float        # median relative dryback vs W_peak (%)
    safety_dryback: float         # max relative dryback vs W_peak (driest pot, %)
    hold_dryback: float           # median relative dryback vs W_peak_target (%)
    since_shot_ml: float          # median weight lost since the last shot (mL)
    to_fc_ml: float               # median W_fc - W (mL, negative = above FC)
    above_fc: bool                # median pot at or above FC
    at_saturation: bool           # median pot at or above full saturation
    wettest_at_saturation: bool   # any pot at or above full saturation
    below_wilt: bool              # any pot below its wilting weight
    pots: int
    day_dryback: float            # median relative dryback vs the peak of the regular shots (%)
    fc_dryback: float             # max relative dryback vs field capacity (driest pot, %)
    all_full: bool | None = None  # every pot is full (None = no full-pot detection)
    fill_ml: float = 0.0          # water missing in the driest pot that is not full yet (mL)
    first_fill: bool = False      # a pot is filled to runoff for the first time


def summarize_pots(pots: list[Pot], substrate_ml: float) -> PotSummary | None:
    """R28: steer on the median pot, protect the driest pot.

    Uncalibrated pots (W_fc <= W_dry) are ignored; None when none is left.
    """
    pots = [p for p in pots if p.calibrated]
    if not pots:
        return None
    drybacks = [relative_dryback(p.ref_peak(), p.weight, p.w_dry) or 0.0 for p in pots]
    holds = [
        relative_dryback(p.w_peak_target or p.ref_peak(), p.weight, p.w_dry) or 0.0
        for p in pots
    ]
    sats = [saturation_weight(p.w_fc, p.w_sat, substrate_ml) for p in pots]
    detect = all(p.full is not None for p in pots)
    filling = [p for p in pots if not p.full and not p.skip]
    at_sat = [s is not None and p.weight >= s for p, s in zip(pots, sats)]
    return PotSummary(
        control_dryback=round(median(drybacks), 2),
        safety_dryback=round(max(drybacks), 2),
        hold_dryback=round(median(holds), 2),
        since_shot_ml=round(median(max(0.0, p.ref_peak() - p.weight) for p in pots), 1),
        to_fc_ml=round(median(p.w_fc - p.weight for p in pots), 1),
        above_fc=median(p.weight - p.w_fc for p in pots) >= 0,
        at_saturation=median(1.0 if s else 0.0 for s in at_sat) >= 0.5,
        wettest_at_saturation=any(at_sat),
        below_wilt=any(p.w_wilt is not None and p.w_wilt > 0 and p.weight < p.w_wilt for p in pots),
        pots=len(pots),
        day_dryback=round(
            median(relative_dryback(p.day_peak(), p.weight, p.w_dry) or 0.0 for p in pots), 2
        ),
        fc_dryback=round(max(relative_dryback(p.w_fc, p.weight, p.w_dry) or 0.0 for p in pots), 2),
        all_full=not filling if detect else None,
        fill_ml=round(max((p.w_fc - p.weight for p in filling), default=0.0), 1),
        first_fill=any(not p.known for p in filling),
    )


# =========================================================================== #
# Safety
# =========================================================================== #
def is_wilting(targets: Targets, summary: PotSummary) -> bool:
    """R23: driest pot beyond target_max + 10 % or below its wilting weight.

    Judged against the last peak and against field capacity: the peak sinks
    when a pot is not refilled, field capacity is a fixed reference.
    """
    return (
        max(summary.safety_dryback, summary.fc_dryback) > targets.wilting_dryback
        or summary.below_wilt
    )


def is_substrate_wet(targets: Targets, dryback: float) -> bool:
    """R24: control dryback still below target_min - 10 % (not during first dryback)."""
    return not targets.first_dryback and dryback < targets.wet_dryback


def anti_drown(summary: PotSummary) -> bool:
    """R27: block shots at full saturation (not at FC, vegetative peaks go above FC)."""
    return summary.wettest_at_saturation


# =========================================================================== #
# P1 / P2
# =========================================================================== #
def clamp_shot_ml(ml: float, substrate_ml: float) -> float:
    """R9: never more than 6 % of the substrate volume in one shot."""
    return max(0.0, min(ml, pct_to_ml(MAX_SHOT_PCT, substrate_ml)))


def p1_complete(
    targets: Targets,
    summary: PotSummary,
    p1_runoff_ml: float,
    p1_shots: int,
    substrate_ml: float,
) -> bool:
    """R8: end of the P1 ramp.

    Vegetative: median pot at/above FC and P1 runoff >= 2 % of the substrate,
    or full saturation reached. Generative: less than 1 % left up to FC (the
    peak target is FC). Always ends after ``P1_MAX_SHOTS`` shots.

    With full-pot detection the scale decides: every pot has to stop gaining.
    ``p1_water_limit_reached`` ends it then, not the number of shots.
    """
    if summary.all_full is not None:
        return summary.all_full
    if p1_shots >= P1_MAX_SHOTS:
        return True
    if targets.peak_above_fc:
        if summary.at_saturation:
            return True
        return summary.above_fc and p1_runoff_ml >= pct_to_ml(P1_RUNOFF_MIN_PCT, substrate_ml)
    return summary.to_fc_ml < pct_to_ml(P1_GEN_MIN_HEADROOM_PCT, substrate_ml)


def p1_water_limit_reached(
    summary: PotSummary, given_ml: float, need_ml: float, substrate_ml: float
) -> bool:
    """Far more water given in P1 than was missing, and still a pot is not full."""
    if summary.all_full is not False:
        return False
    extra = P1_WATER_FIRST_PCT if summary.first_fill else P1_WATER_EXTRA_PCT
    return given_ml > P1_WATER_FACTOR * max(0.0, need_ml) + pct_to_ml(extra, substrate_ml)


def full_guard_pct(blocked: bool, days_since_full: int | None) -> float:
    """Allowed overshoot above FC; small after a day with blocked runoff."""
    if not blocked:
        return FULL_GUARD_PCT
    return min(FULL_GUARD_PCT, FULL_GUARD_AFTER_FAIL_PCT + max(0, days_since_full or 0))


def peak_missed_ml(summary: PotSummary, p1_shots: int, substrate_ml: float) -> float | None:
    """Water missing up to FC when P1 ended at its shot cap, else None.

    Only reported, never watered on top: with a wrong field capacity more shots
    would drown the pot.
    """
    missing = summary.to_fc_ml if summary.all_full is None else summary.fill_ml
    if summary.all_full is None and p1_shots < P1_MAX_SHOTS:
        return None
    return missing if missing >= pct_to_ml(PEAK_MISSED_MIN_PCT, substrate_ml) else None


def calibration_issue(
    w_dry: float | None, w_fc: float | None, substrate_ml: float
) -> tuple[str, float] | None:
    """Implausible calibration: ``(reversed | high | low, water in mL)`` or None."""
    if w_dry is None or w_fc is None or substrate_ml <= 0:
        return None
    water = w_fc - w_dry
    if water <= 0:
        return "reversed", water
    if water > pct_to_ml(CAL_WATER_MAX_PCT, substrate_ml):
        return "high", water
    if water < pct_to_ml(CAL_WATER_MIN_PCT, substrate_ml):
        return "low", water
    return None


def p1_shot_ml(
    targets: Targets, summary: PotSummary, substrate_ml: float, uptake_ml_h: float = 0.0
) -> float:
    """P1 shot: 3 % of the substrate; generative never past FC (R8).

    With full-pot detection the shot is not cut at FC, the last one has to show
    that the pot is full. It grows up to 6 % when 3 % would take too long or the
    plant drinks most of it before the next one.
    """
    ml = pct_to_ml(targets.p1_shot_pct, substrate_ml)
    if summary.all_full is not None:
        drunk = max(0.0, uptake_ml_h) * targets.p1_interval_min / 60.0
        more = max(summary.fill_ml / P1_TARGET_SHOTS, pct_to_ml(P1_RISE_PCT, substrate_ml))
        return round(clamp_shot_ml(max(ml, more + drunk), substrate_ml), 1)
    if not targets.peak_above_fc:
        ml = min(ml, max(0.0, summary.to_fc_ml))
    return round(clamp_shot_ml(ml, substrate_ml), 1)


def p2_shot_due(targets: Targets, summary: PotSummary) -> bool:
    """R10/R11: median pot fell by the buffer below W_peak_target."""
    return summary.hold_dryback >= targets.p2_trigger_pct


def p2_shot_ml(since_shot_ml: float, substrate_ml: float, factor: float = 1.0) -> float:
    """P2 shot = measured dryback since the last shot (x root zone factor), 1-6 % (CCI S. 27)."""
    lo = pct_to_ml(P2_SHOT_MIN_PCT, substrate_ml)
    hi = pct_to_ml(MAX_SHOT_PCT, substrate_ml)
    return round(max(lo, min(hi, since_shot_ml * factor)), 1)


# =========================================================================== #
# Rates and last shot (R16/R17)
# =========================================================================== #
def rate_pct_h(d_from: float | None, d_to: float | None, hours: float) -> float | None:
    """Dryback rate (% per hour) between two relative dryback readings."""
    if d_from is None or d_to is None or hours < MIN_RATE_WINDOW_H:
        return None
    return max(0.0, (d_to - d_from) / hours)


def mean_rate(history: list[float | None] | None) -> float | None:
    """Mean of the last ``RATE_WINDOW_DAYS`` daily rates (None values skipped)."""
    vals = [float(v) for v in (history or [])[-RATE_WINDOW_DAYS:] if v is not None]
    return sum(vals) / len(vals) if vals else None


def push_rate(history: list[float] | None, value: float | None) -> list[float]:
    """Append a daily rate and keep the last ``RATE_WINDOW_DAYS`` values."""
    out = list(history or [])
    if value is not None:
        out.append(round(float(value), 3))
    return out[-RATE_WINDOW_DAYS:]


def replanned_last_shot(
    planned_iso: str | None, lead_min: int | None, lights_off_at: datetime
) -> str | None:
    """Planned last shot re-anchored to the current lights-off.

    The plan is made at lights-on. When the light window changes during the
    day (flower switch 18 h -> 12 h, new lights-on time), the stored time
    would point past the new lights-off and P3 would never start. Keep the
    lead, move the time. Returns the new ISO time, or None if unchanged.
    """
    if lead_min is None:
        return None
    want = (lights_off_at - timedelta(minutes=int(lead_min))).isoformat()
    return None if planned_iso == want else want


def plan_last_shot_lead(
    target_pct: float,
    day_rate: float | None,
    night_rate: float | None,
    p0_rate: float | None,
    night_h: float,
    p0_h: float,
    photoperiod_h: float,
    prev_lead_min: float | None = None,
    first_shot_delay_min: float = FIRST_SHOT_DELAY_MIN,
) -> int:
    """Minutes between the last shot and lights-off (R16, adjusted per R17).

    Solves ``day_rate * lead + night_rate * night_h + p0_rate * p0_h = target``
    for ``lead``. Without measured rates the old fixed 3 h lead is used. The
    result moves at most +-15 min against the previous day and stays within
    the light period (minus the P0 delay).
    """
    max_lead = max(0.0, photoperiod_h * 60.0 - first_shot_delay_min)
    if day_rate is None or day_rate <= 0 or night_rate is None:
        raw = float(LAST_SHOT_FALLBACK_LEAD_MIN)
    else:
        rest = target_pct - night_rate * night_h - (p0_rate or 0.0) * p0_h
        raw = rest / day_rate * 60.0
    raw = max(0.0, min(max_lead, raw))
    if prev_lead_min is not None:
        raw = max(prev_lead_min - LAST_SHOT_STEP_MIN, min(prev_lead_min + LAST_SHOT_STEP_MIN, raw))
        raw = max(0.0, min(max_lead, raw))
    return int(round(raw))


# =========================================================================== #
# Runoff
# =========================================================================== #
def runoff_pct_of_substrate(drain_ml: float | None, substrate_ml: float) -> float | None:
    """Runoff per day in % of the substrate volume (Athena S. 40)."""
    if drain_ml is None or substrate_ml <= 0:
        return None
    return round(drain_ml / substrate_ml * 100.0, 1)


def band_status(value: float | None, lo: float, hi: float) -> str | None:
    """low / optimal / high against a target band."""
    if value is None:
        return None
    if value < lo:
        return "low"
    if value > hi:
        return "high"
    return "optimal"


DRYBACK_STATUS_DAY = "day"          # lights on: the P3 band does not judge the live day dryback
DRYBACK_STATUS_WAITING = "waiting"  # no night value (P3) measured yet


def night_dryback_status(
    p3_value: float | None,
    p3_date: str | None,
    lights_on_key: str,
    light: bool,
    band: tuple[float, float] | list[float] | None,
) -> str:
    """Dryback status: the P3 band only judges the night dryback (R3).

    The P3 value is measured right before the first shot after lights-on.
    It counts while it belongs to the current light day or the one before
    (during P0 of the next day the last measurement is still yesterday's).
    Without such a value the status is neutral: ``day`` while the lights
    are on, ``waiting`` at night. The live day dryback (P0-P2) is never
    compared with the night target, so it never raises a dryback alert.
    Wilting (R23) is judged separately by the steering core.
    """
    fresh = False
    if p3_value is not None and p3_date:
        try:
            key = date.fromisoformat(lights_on_key)
            fresh = date.fromisoformat(str(p3_date)) in (key, key - timedelta(days=1))
        except ValueError:
            fresh = False
    if fresh and band is not None and float(band[1]) > 0:
        return band_status(p3_value, float(band[0]), float(band[1])) or DRYBACK_STATUS_WAITING
    return DRYBACK_STATUS_DAY if light else DRYBACK_STATUS_WAITING


# =========================================================================== #
# Pump: volume -> seconds, flow learning, derived caps
# =========================================================================== #
def shot_seconds(ml: float, flow_ml_min: float) -> float:
    """Pump runtime (s) for a shot volume per pot at the given flow per pot."""
    if flow_ml_min <= 0 or ml <= 0:
        return 0.0
    return ml / flow_ml_min * 60.0


def learn_flow(
    ema: float | None,
    samples: int,
    gain_g: float | None,
    runtime_s: float,
    w_after: float | None,
    w_fc: float | None,
    substrate_ml: float,
) -> tuple[float | None, int, bool]:
    """Learn the flow per pot (mL/min) from the weight rise of a shot (EMA).

    Only shots that end below FC count (no runoff, the whole shot stayed in
    the pot). Returns ``(ema, samples, accepted)``.
    """
    if (
        gain_g is None
        or w_after is None
        or w_fc is None
        or runtime_s < FLOW_MIN_RUNTIME_S
        or w_after >= w_fc
        or gain_g < pct_to_ml(FLOW_MIN_GAIN_PCT, substrate_ml)
    ):
        return ema, samples, False
    sample = gain_g / (runtime_s / 60.0)
    if not FLOW_SAMPLE_BOUNDS[0] <= sample <= FLOW_SAMPLE_BOUNDS[1]:
        return ema, samples, False
    new = sample if ema is None else EMA_ALPHA * sample + (1 - EMA_ALPHA) * ema
    return round(new, 2), samples + 1, True


def effective_flow(ema: float | None, samples: int, configured: float) -> float:
    """Learned flow once it has enough samples, else the configured default."""
    if ema is not None and samples >= FLOW_MIN_SAMPLES and ema > 0:
        return float(ema)
    return float(configured)


def learn_saturation(
    prev: float | None,
    weight_at_pump_off: float | None,
    w_fc: float | None,
    drain_ml: float | None,
    substrate_ml: float,
) -> float | None:
    """Learn W_sat from the weight right after a shot that produced runoff."""
    if (
        weight_at_pump_off is None
        or w_fc is None
        or drain_ml is None
        or weight_at_pump_off <= w_fc
        or drain_ml < pct_to_ml(SAT_LEARN_MIN_DRAIN_PCT, substrate_ml)
    ):
        return prev
    if prev is None:
        return round(weight_at_pump_off, 1)
    return round(EMA_ALPHA * weight_at_pump_off + (1 - EMA_ALPHA) * prev, 1)


def derived_max_shot_seconds(substrate_ml: float, flow_ml_min: float, floor_s: float) -> int:
    """Watchdog default: time for a 6 % shot x 1.25, never below ``floor_s``."""
    t = shot_seconds(pct_to_ml(MAX_SHOT_PCT, substrate_ml), flow_ml_min) * MAX_SHOT_SECONDS_MARGIN
    return int(max(floor_s, math.ceil(t)))


def derived_daily_runtime_min(substrate_ml: float, flow_ml_min: float, floor_min: float) -> int:
    """Daily runtime cap default: one substrate volume per day, never below ``floor_min``."""
    t = shot_seconds(pct_to_ml(DAILY_WATER_CAP_PCT, substrate_ml), flow_ml_min) / 60.0
    return int(max(floor_min, math.ceil(t)))


# =========================================================================== #
# Light schedule
# =========================================================================== #
def light_window(
    now: datetime, lights_on_minutes: int, photoperiod_h: float
) -> tuple[datetime, datetime]:
    """Most recent lights-on (<= now) and the lights-off that follows it."""
    on_today = now.replace(
        hour=(lights_on_minutes // 60) % 24,
        minute=lights_on_minutes % 60,
        second=0,
        microsecond=0,
    )
    lights_on = on_today if on_today <= now else on_today - timedelta(days=1)
    return lights_on, lights_on + timedelta(hours=photoperiod_h)


# =========================================================================== #
# Day state machine
# =========================================================================== #
@dataclass
class DayState:
    """Per-day steering state (one 'day' starts at lights-on)."""

    key: str | None = None                 # ISO date of the lights-on of this day
    phase: str = "P3"
    lights_on_dryback: float | None = None  # control dryback at lights-on
    lights_off_dryback: float | None = None
    first_shot_at: str | None = None        # ISO timestamps
    last_shot_at: str | None = None         # carried over from the previous day
    p1_shots: int = 0
    p1_runoff_ml: float = 0.0
    planned_last_shot_at: str | None = None
    lead_min: int | None = None
    p3_dryback: float | None = None         # night dryback measured at the first shot
    day_rate_samples: list[float] | None = None
    phase_times: dict[str, str] | None = None  # first entry per day phase (panel bands)
    emergency_at: str | None = None         # last emergency shot (its rates are not measured)
    peak_missed_ml: float | None = None     # last P1 ended this far below FC
    p1_need_ml: float = 0.0                 # water missing at the first P1 shot (driest pot)
    p1_given_ml: float = 0.0                # water given in P1 per pot
    catch_up: bool = False                  # after a pause: refill once before the night

    def emergency_since(self, start: datetime) -> bool:
        """True when an emergency shot fell after ``start``."""
        at = _ts(self.emergency_at)
        return at is not None and at >= start

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)

    @classmethod
    def from_dict(cls, data: dict[str, Any] | None) -> DayState:
        if not data:
            return cls()
        known = {f.name for f in fields(cls)}
        return cls(**{k: v for k, v in data.items() if k in known})

    def new_day(self, key: str) -> DayState:
        """Start a new day at lights-on: keep the last shot, reset the rest."""
        return DayState(
            key=key, phase="P0", last_shot_at=self.last_shot_at, lead_min=self.lead_min,
            emergency_at=self.emergency_at, peak_missed_ml=self.peak_missed_ml,
        )


@dataclass(frozen=True)
class Decision:
    """Result of one control step."""

    phase: str
    shot_ml: float = 0.0          # per pot; 0 = no shot now
    kind: str | None = None       # p1 | p2 | emergency
    reason: str = ""
    wilting: bool = False
    wet: bool = False
    p1_done: bool = False         # P1 just ended: set W_peak_target = current weights
    first_dryback_done: bool = False
    next_shot_at: datetime | None = None


def _ts(value: str | None) -> datetime | None:
    if not value:
        return None
    try:
        return datetime.fromisoformat(value)
    except (TypeError, ValueError):
        return None


def decide(
    now: datetime,
    lights_on_at: datetime,
    lights_off_at: datetime,
    targets: Targets,
    summary: PotSummary,
    day: DayState,
    substrate_ml: float,
    day_rate: float | None = None,
    uptake_ml_h: float = 0.0,
) -> Decision:
    """One control step of the P0 -> P1 -> P2 -> P3 state machine.

    Must only be called with settled weights (pump off, drain measurement
    done). ``day`` must already be rolled over to the current lights-on.
    """
    light = lights_on_at <= now < lights_off_at
    last_shot = _ts(day.last_shot_at)
    since_last = (now - last_shot).total_seconds() / 60.0 if last_shot else math.inf
    gap_end = last_shot + timedelta(minutes=MIN_SHOT_GAP_MIN) if last_shot else now
    phase = day.phase if (light and day.phase in DAY_PHASES) else "P3"
    next_morning = lights_on_at + timedelta(days=1, minutes=targets.first_shot_delay_min)

    # --- Safety first: wilting point (R23), also at night --------------- #
    if is_wilting(targets, summary):
        if since_last >= MIN_SHOT_GAP_MIN:
            return Decision(
                phase,
                round(clamp_shot_ml(pct_to_ml(EMERGENCY_SHOT_PCT, substrate_ml), substrate_ml), 1),
                kind="emergency",
                reason="wilting",
                wilting=True,
                next_shot_at=now,
            )
        return Decision(phase, reason="wilting", wilting=True, next_shot_at=gap_end)

    if not light:
        return Decision("P3", reason="lights_off", next_shot_at=next_morning)

    # --- P0: lights-on until the first shot ------------------------------ #
    first_dryback_done = False
    if phase == "P0":
        dry = summary.day_dryback
        earliest = lights_on_at + timedelta(minutes=targets.first_shot_delay_min)
        if targets.first_dryback:
            # R25: after transplant wait for the first 50 % dryback (3-7 days)
            if dry < targets.dryback_min:
                return Decision("P0", reason="first_dryback")
            first_dryback_done = True
        else:
            extra = dry - day.lights_on_dryback if day.lights_on_dryback is not None else 0.0
            wet_until = lights_on_at + timedelta(minutes=WET_DELAY_MAX_MIN)
            if is_substrate_wet(targets, dry) and now < wet_until:
                return Decision(
                    "P0",
                    reason="substrate_wet" if now >= earliest else "p0",
                    wet=now >= earliest,
                    next_shot_at=max(earliest, now) if now < earliest else None,
                )
            if now < earliest and extra <= P0_EARLY_START_PCT:
                return Decision("P0", reason="p0", next_shot_at=earliest)
        phase = "P1"

    # --- P1: ramp up to the peak ---------------------------------------- #
    if phase == "P1":
        if p1_complete(targets, summary, day.p1_runoff_ml, day.p1_shots, substrate_ml):
            return Decision("P2", reason="p1_complete", p1_done=True,
                            first_dryback_done=first_dryback_done)
        if day.p1_shots and p1_water_limit_reached(
            summary, day.p1_given_ml, day.p1_need_ml, substrate_ml
        ):
            return Decision("P2", reason="p1_water_limit", p1_done=True,
                            first_dryback_done=first_dryback_done)
        if summary.all_full is None and anti_drown(summary):
            return Decision("P1", reason="saturated", first_dryback_done=first_dryback_done)
        if since_last < targets.p1_interval_min:
            return Decision(
                "P1", reason="p1_interval",
                next_shot_at=last_shot + timedelta(minutes=targets.p1_interval_min),
                first_dryback_done=first_dryback_done,
            )
        ml = p1_shot_ml(targets, summary, substrate_ml, uptake_ml_h)
        if ml <= 0:
            return Decision("P2", reason="p1_complete", p1_done=True,
                            first_dryback_done=first_dryback_done)
        return Decision("P1", ml, kind="p1", reason="p1", next_shot_at=now,
                        first_dryback_done=first_dryback_done)

    # --- After a pause past the planned last shot: refill once ---------- #
    if phase == "P3" and day.catch_up:
        return decide_catch_up(now, lights_off_at, targets, summary, day, substrate_ml,
                               since_last, gap_end, next_morning)

    # --- P2: hold the peak until the planned last shot ------------------- #
    if phase == "P2":
        planned = _ts(day.planned_last_shot_at)
        if planned is not None and now >= planned and day.catch_up:
            return decide_catch_up(now, lights_off_at, targets, summary, day, substrate_ml,
                                   since_last, gap_end, next_morning)
        if planned is not None and now >= planned:
            return Decision("P3", reason="last_shot_reached", next_shot_at=next_morning)
        if not p2_shot_due(targets, summary):
            eta = None
            if day_rate and day_rate > 0:
                remaining = targets.p2_trigger_pct - summary.hold_dryback
                eta = now + timedelta(hours=max(0.0, remaining) / day_rate)
                if planned is not None and eta >= planned:
                    eta = None
            return Decision("P2", reason="p2_hold", next_shot_at=eta)
        if anti_drown(summary):
            return Decision("P2", reason="saturated")
        if since_last < MIN_SHOT_GAP_MIN:
            return Decision("P2", reason="p2_interval", next_shot_at=gap_end)
        return Decision("P2", p2_shot_ml(summary.since_shot_ml, substrate_ml,
                                         targets.p2_shot_factor), kind="p2",
                        reason="p2", next_shot_at=now)

    # --- P3 while the lights are still on: no shots ---------------------- #
    return Decision("P3", reason="p3", next_shot_at=next_morning)


def decide_catch_up(
    now: datetime, lights_off_at: datetime, targets: Targets, summary: PotSummary,
    day: DayState, substrate_ml: float, since_last: float, gap_end: datetime,
    next_morning: datetime,
) -> Decision:
    """P2 time is over but a pause kept the pot from its last shots."""
    if now < lights_off_at - timedelta(minutes=30) and p2_shot_due(targets, summary) and (
        not anti_drown(summary)
    ):
        if since_last < MIN_SHOT_GAP_MIN:
            return Decision("P3", reason="catch_up", next_shot_at=gap_end)
        return Decision("P3", p2_shot_ml(summary.since_shot_ml, substrate_ml,
                                         targets.p2_shot_factor), kind="p2",
                        reason="catch_up", next_shot_at=now)
    return Decision("P3", reason="catch_up_done", next_shot_at=next_morning)


def with_phase(day: DayState, phase: str) -> DayState:
    """Copy of ``day`` with a new day phase."""
    return replace(day, phase=phase)


def mark_phase(day: DayState, phase: str, now: datetime) -> DayState:
    """Copy of ``day`` in ``phase``; the first entry time of each phase is kept."""
    times = dict(day.phase_times or {})
    if phase != day.phase and phase not in times:
        times[phase] = now.isoformat()
    return replace(day, phase=phase, phase_times=times or None)
