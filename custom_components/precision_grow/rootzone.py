"""Root zone estimation from periodic runoff and tank logs: pure functions.

The grower empties the runoff saucers every few days and logs per pot the
runoff volume, EC and pH; on every tank refill he logs tank volume, EC and pH.
From these logs (plus the daily runoff measured by the load cells) this module
derives (Athena spec 5.2-5.4, rules R13, R18-R22, R26; CCI 2.5):

* substrate EC estimate per pot = runoff EC of the last log (lower bound,
  flagged ``aged`` when the runoff was not collected right after P2)
* trend between logs from the daily runoff % (below band = stacking/rising,
  above band = falling)
* runoff EC against the feed EC: with an Athena feed the phase ratio of the Pro
  line, with every other line a fixed distance (0.2-1.0 mS/cm above the feed);
  the Athena absolute substrate EC bands are reference only
* pH delta runoff - feed (< 0 = root zone too wet)
* days without runoff (CCI: at most 1-2 days)
* a steering bias (water levers first, one step per day) and recommendations
  (the feed EC itself is never changed automatically)

No Home Assistant imports: loaded and tested standalone (tests/test_rootzone.py).
Units: EC in mS/cm, volumes in mL, runoff in % of the substrate volume per day.
"""
from __future__ import annotations

from dataclasses import dataclass
from datetime import datetime, timedelta
from statistics import median
from typing import Any

# Phase keys (same strings as const.PHASE_*; a test asserts they stay equal)
PHASE_VEG = "veg"
PHASE_STRETCH = "stretch"
PHASE_BULK = "bulk"
PHASE_RIPEN = "ripen"
FLOWER_PHASES = (PHASE_STRETCH, PHASE_BULK, PHASE_RIPEN)

# --------------------------------------------------------------------------- #
# Reference bands
# --------------------------------------------------------------------------- #
# Runoff/feed EC ratio per week, Athena Pro line hand-watering table
# (S. 42/P10: runoff EC / feed 3.0), spec 5.3. Plan decision: these ratios are
# the root zone EC target; GH/Ironhead feed EC comes from the calculator.
RATIO_VEG = (1.33, 1.67)
RATIO_FLOWER = (  # (last flower week, band)
    (3, (2.0, 2.33)),
    (6, (1.67, 2.0)),
    (7, (1.33, 1.67)),
)
RATIO_FLOWER_LATE = (1.0, 1.17)  # flower W8 and later (Pro W8 3.0-3.5 / 3.0)
# Without a flower week the band follows the steering phase
RATIO_BY_PHASE = {
    PHASE_STRETCH: (2.0, 2.33),
    PHASE_BULK: (1.67, 2.0),
    PHASE_RIPEN: RATIO_FLOWER_LATE,
}
# Other lines (Ironhead/GH, tap water): the Athena ratio would ask for 4.4-5.1 at
# a feed of 2.2. Coco guides (cocoforcannabis.com, uaorganic.com, FloraFlex) want
# the runoff a little above the feed and a flush once it is far above.
EC_OFFSET = (0.2, 1.0)       # runoff EC - feed EC in target (mS/cm)
EC_OFFSET_FLUSH = 1.5        # flush from here on (mS/cm above the feed)
# Athena S. 40/P8 substrate EC (pwEC) per phase: reference attributes only
# (plan decision: not reachable with a ~1.8-2.2 GH feed)
SUBSTRATE_EC_REF = {
    PHASE_VEG: (3.0, 5.0),
    PHASE_STRETCH: (4.0, 10.0),
    PHASE_BULK: (3.5, 6.0),
    PHASE_RIPEN: (3.0, 4.0),
}
# Athena S. 42/P10, S. 60/P15: feed pH = runoff pH target (veg 5.8-6.2, flower 5.9-6.3)
RUNOFF_PH_VEG = (5.8, 6.2)
RUNOFF_PH_FLOWER = (5.9, 6.3)

# --------------------------------------------------------------------------- #
# Thresholds (own decisions where the sources are silent)
# --------------------------------------------------------------------------- #
NO_RUNOFF_PCT = 0.5          # own: a day below 0.5 % of the substrate (15 mL at 3 L) has no runoff
NO_RUNOFF_ALERT_DAYS = 2     # CCI S. 26/27: at most 1-2 days without runoff
STALE_LOG_DAYS = 14          # own: runoff logs older than 14 days no longer steer
FEED_MIN_AGE_H = 1.0         # own: the feed of a runoff is the tank fill >= 1 h before the log
BIAS_MAX = 2                 # own: at most two steps in either direction
FEED_EC_STEP = 0.2           # own: feed EC recommendation step (mS/cm)
FEED_PH_STEP = 0.2           # own: feed pH recommendation step
PH_TOLERANCE = 0.05          # own: pH meters are not more accurate than this
CLIMATE_OK_FRACTION = 0.7    # own: climate "in range" when >= 70 % of the light samples are

BIAS_VEGETATIVE = "vegetative"
BIAS_GENERATIVE = "generative"
BIAS_NEUTRAL = "neutral"


# =========================================================================== #
# Bands
# =========================================================================== #
def ratio_band(phase: str | None, flower_week: int | None) -> tuple[float, float] | None:
    """Runoff/feed EC ratio band for the phase/flower week (spec 5.3, Pro line)."""
    if phase == PHASE_VEG:
        return RATIO_VEG
    if phase not in FLOWER_PHASES:
        return None
    if flower_week is None or flower_week < 1:
        return RATIO_BY_PHASE[phase]
    for last_week, band in RATIO_FLOWER:
        if flower_week <= last_week:
            return band
    return RATIO_FLOWER_LATE


def offset_band(
    phase: str | None, feed_ec: float | None
) -> tuple[float, float] | None:
    """Runoff/feed ratio band for feeds other than Athena: feed EC + EC_OFFSET."""
    if phase != PHASE_VEG and phase not in FLOWER_PHASES:
        return None
    if feed_ec is None or feed_ec <= 0:
        return None
    # two decimals like the ratio itself: a value on the bound counts as in band
    return tuple(round(1.0 + d / feed_ec, 2) for d in EC_OFFSET)


def band_at(band: Any, feed_ec: float | None) -> tuple[float, float] | None:
    """Ratio band for one feed EC; ``band`` is fixed (Athena) or a function of the feed."""
    return band(feed_ec) if callable(band) else band


def substrate_ec_reference(phase: str | None) -> tuple[float, float] | None:
    """Athena absolute substrate EC band (reference only, never steered on)."""
    return SUBSTRATE_EC_REF.get(phase or "")


def runoff_ph_band(phase: str | None) -> tuple[float, float] | None:
    """Runoff pH target band (= feed pH band of the hand-watering table)."""
    if phase == PHASE_VEG:
        return RUNOFF_PH_VEG
    if phase in FLOWER_PHASES:
        return RUNOFF_PH_FLOWER
    return None


def band_status(value: float | None, band: tuple[float, float] | None) -> str | None:
    """low / optimal / high against a band (None without value or band)."""
    if value is None or band is None:
        return None
    if value < band[0]:
        return "low"
    if value > band[1]:
        return "high"
    return "optimal"


def biased_runoff_band(lo: float, hi: float, bias: int) -> tuple[float, float]:
    """Runoff target within the phase band: upper half when vegetative, lower when generative."""
    mid = round((lo + hi) / 2.0, 1)
    if bias > 0:
        return mid, hi
    if bias < 0:
        return lo, mid
    return lo, hi


# =========================================================================== #
# Log entries (new and legacy formats)
# =========================================================================== #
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


def log_ec(entry: dict[str, Any]) -> float | None:
    """Runoff EC of a log entry (new key ``ec``, legacy ``runoff_ec``)."""
    val = _f(entry.get("ec"))
    return val if val is not None else _f(entry.get("runoff_ec"))


def log_ph(entry: dict[str, Any]) -> float | None:
    """Runoff pH of a log entry (new key ``ph``, legacy ``runoff_ph``)."""
    val = _f(entry.get("ph"))
    return val if val is not None else _f(entry.get("runoff_ph"))


def log_pot(entry: dict[str, Any]) -> int:
    """1-based pot index; legacy entries without a pot belong to pot 1."""
    try:
        return max(1, int(entry.get("pot") or 1))
    except (TypeError, ValueError):
        return 1


def last_runoff_for_pot(logs: list[dict[str, Any]], pot: int) -> dict[str, Any] | None:
    """Newest runoff log of a pot that carries an EC value."""
    for entry in reversed(logs or []):
        if log_pot(entry) == pot and log_ec(entry) is not None:
            return entry
    return None


def feed_for_runoff(
    fills: list[dict[str, Any]], runoff_ts: datetime | None
) -> dict[str, Any] | None:
    """Tank fill that fed a runoff: the newest fill at least 1 h before the log.

    Runoff and refill are logged in the same session, so a fill logged right
    before the runoff did not produce it. Without an older fill the newest
    fill is used; None without fills.
    """
    fills = [f for f in fills or [] if _f(f.get("ec")) is not None]
    if not fills:
        return None
    if runoff_ts is not None:
        limit = runoff_ts - timedelta(hours=FEED_MIN_AGE_H)
        older = [f for f in fills if (_ts(f.get("ts")) or limit) <= limit]
        if older:
            return older[-1]
    return fills[-1]


# =========================================================================== #
# Single values
# =========================================================================== #
def ec_ratio(runoff_ec: float | None, feed_ec: float | None) -> float | None:
    """Runoff EC / feed EC (None for a missing or zero feed EC)."""
    if runoff_ec is None or feed_ec is None or feed_ec <= 0:
        return None
    return round(runoff_ec / feed_ec, 2)


def ph_delta(runoff_ph: float | None, feed_ph: float | None) -> float | None:
    """Runoff pH - feed pH (Athena S. 41/P9: > 0 healthy, < 0 root zone too wet)."""
    if runoff_ph is None or feed_ph is None:
        return None
    return round(runoff_ph - feed_ph, 2)


def ph_delta_status(delta: float | None) -> str | None:
    """``too_wet`` for a pH delta below the meter tolerance (R19), else ``ok``."""
    if delta is None:
        return None
    return "too_wet" if delta < -PH_TOLERANCE else "ok"


def runoff_trend(
    daily_pcts: list[float | None], lo: float, hi: float
) -> str | None:
    """Substrate EC direction between logs from the daily runoff % (spec 5.2.3).

    Mean daily runoff below the band -> ``rising`` (stacking), above ->
    ``falling``, inside -> ``stable``. Direction only, no value.
    """
    vals = [float(v) for v in daily_pcts or [] if v is not None]
    if not vals:
        return None
    mean = sum(vals) / len(vals)
    if mean < lo:
        return "rising"
    if mean > hi:
        return "falling"
    return "stable"


def days_without_runoff(history: list[float | None], today_pct: float | None) -> int:
    """Completed days without runoff in a row (CCI 2.5), 0 once today has runoff.

    ``history`` holds the daily runoff % of the completed days, oldest first;
    a day without a measurement (None) ends the count.
    """
    if today_pct is not None and today_pct >= NO_RUNOFF_PCT:
        return 0
    count = 0
    for pct in reversed(history or []):
        if pct is None or pct >= NO_RUNOFF_PCT:
            break
        count += 1
    return count


def climate_in_range(ok_samples: int, total_samples: int) -> bool | None:
    """R26: climate in range on most light samples (None without samples)."""
    if total_samples <= 0:
        return None
    return ok_samples / total_samples >= CLIMATE_OK_FRACTION


# =========================================================================== #
# Per pot and summary
# =========================================================================== #
@dataclass(frozen=True)
class PotRootZone:
    """Root zone estimate of one pot from its last runoff log."""

    pot: int
    ts: str | None
    substrate_ec: float | None   # = runoff EC, lower bound (Athena S. 41)
    runoff_ph: float | None
    volume_ml: float | None
    aged: bool                   # not collected right after P2 (evaporation)
    stale: bool                  # older than STALE_LOG_DAYS
    age_days: float | None
    feed_ec: float | None
    feed_ph: float | None
    ratio: float | None
    ratio_status: str | None
    ph_delta: float | None
    ph_status: str | None


def estimate_pot(
    pot: int,
    logs: list[dict[str, Any]],
    fills: list[dict[str, Any]],
    now: datetime,
    band: Any,
    live_feed: tuple[float | None, float | None] = (None, None),
) -> PotRootZone | None:
    """Estimate of one pot (None without a runoff log with EC).

    The feed comes from the tank fill that fed the runoff; without tank logs
    ``live_feed`` (tank EC/pH sensors) is used. ``band``: see ``band_at``.
    """
    entry = last_runoff_for_pot(logs, pot)
    if entry is None:
        return None
    ts = _ts(entry.get("ts"))
    age = None
    if ts is not None:
        try:
            age = round(max(0.0, (now - ts).total_seconds() / 86400.0), 1)
        except TypeError:  # naive vs aware
            age = None
    fill = feed_for_runoff(fills, ts)
    feed_ec = _f(fill.get("ec")) if fill else live_feed[0]
    feed_ph = _f(fill.get("ph")) if fill else live_feed[1]
    ec = log_ec(entry)
    ratio = ec_ratio(ec, feed_ec)
    delta = ph_delta(log_ph(entry), feed_ph)
    return PotRootZone(
        pot=pot,
        ts=entry.get("ts"),
        substrate_ec=ec,
        runoff_ph=log_ph(entry),
        volume_ml=_f(entry.get("volume_ml")),
        aged=not bool(entry.get("fresh")),
        stale=age is not None and age > STALE_LOG_DAYS,
        age_days=age,
        feed_ec=feed_ec,
        feed_ph=feed_ph,
        ratio=ratio,
        ratio_status=band_status(ratio, band_at(band, feed_ec)),
        ph_delta=delta,
        ph_status=ph_delta_status(delta),
    )


@dataclass(frozen=True)
class RootZoneSummary:
    """Grow-level root zone: control on the median pot, warnings on the worst."""

    substrate_ec: float | None   # median pot estimate (lower bound)
    ratio: float | None          # median ratio
    ratio_status: str | None     # status of the median ratio
    ph_delta: float | None       # median pH delta (drives the dryback raise)
    ph_delta_worst: float | None # lowest pH delta (drives the warning)
    runoff_ph: float | None      # median runoff pH
    aged: bool                   # any contributing log not fresh
    stale: bool                  # every log older than STALE_LOG_DAYS
    trend: str | None            # rising / falling / stable since the last log
    pots: int
    feed_ec: float | None = None # median feed EC behind these logs

    @property
    def ph_wet(self) -> bool:
        """R19 control: median pot runoff pH below feed pH."""
        return self.ph_delta is not None and self.ph_delta < -PH_TOLERANCE

    @property
    def ph_wet_warning(self) -> bool:
        """R19 warning: any pot runoff pH below feed pH."""
        return self.ph_delta_worst is not None and self.ph_delta_worst < -PH_TOLERANCE


def _med(values: list[float | None]) -> float | None:
    vals = [v for v in values if v is not None]
    return round(median(vals), 2) if vals else None


def summarize_rootzone(
    pots: list[PotRootZone],
    band: Any,
    trend: str | None = None,
) -> RootZoneSummary | None:
    """Median pot for control, worst pot for warnings (spec 5.2.5)."""
    pots = [p for p in pots if p is not None]
    if not pots:
        return None
    ratio = _med([p.ratio for p in pots])
    feed = _med([p.feed_ec for p in pots])
    deltas = [p.ph_delta for p in pots if p.ph_delta is not None]
    return RootZoneSummary(
        substrate_ec=_med([p.substrate_ec for p in pots]),
        ratio=ratio,
        ratio_status=band_status(ratio, band_at(band, feed)),
        ph_delta=_med(deltas),
        ph_delta_worst=min(deltas) if deltas else None,
        runoff_ph=_med([p.runoff_ph for p in pots]),
        aged=any(p.aged for p in pots),
        stale=all(p.stale for p in pots),
        trend=trend,
        pots=len(pots),
        feed_ec=feed,
    )


# =========================================================================== #
# Feedback into the steering (water levers first, one step per day)
# =========================================================================== #
def next_bias(
    current: int,
    summary: RootZoneSummary | None,
    climate_ok: bool | None,
    no_runoff_days: int,
) -> tuple[int, str]:
    """Daily steering bias step (+ = vegetative, - = generative) and its reason.

    * no runoff for 2 days (CCI) -> one step vegetative
    * climate not in range (R26) -> no EC-raising step; a generative bias
      relaxes one step towards neutral
    * ratio above the band (R13) -> vegetative step, unless the root zone is
      too wet (pH delta < 0) or the daily runoff already lowers the EC
    * ratio below the band -> generative step, only with a fresh log
      (spec 5.2.2), climate in range and no rising trend yet
    * in band, stale or no data -> hold
    """
    current = max(-BIAS_MAX, min(BIAS_MAX, int(current or 0)))

    def step(delta: int, reason: str) -> tuple[int, str]:
        return max(-BIAS_MAX, min(BIAS_MAX, current + delta)), reason

    if no_runoff_days >= NO_RUNOFF_ALERT_DAYS:
        return step(1, "no_runoff")
    if climate_ok is not True and current < 0:
        return step(1, "climate")
    if summary is None or summary.stale or summary.ratio_status is None:
        return current, "no_data"
    if summary.ratio_status == "high":
        if summary.ph_wet:
            return current, "ph_wet"
        if summary.trend == "falling":
            return current, "trend_falling"
        return step(1, "ec_high")
    if summary.ratio_status == "low":
        if summary.aged:
            return current, "aged_log"
        if climate_ok is not True:
            return current, "climate"
        if summary.trend == "rising":
            return current, "trend_rising"
        return step(-1, "ec_low")
    return current, "in_band"


def bias_label(bias: int) -> str:
    """vegetative / generative / neutral."""
    if bias > 0:
        return BIAS_VEGETATIVE
    if bias < 0:
        return BIAS_GENERATIVE
    return BIAS_NEUTRAL


def recommendations(
    summary: RootZoneSummary | None,
    bias: int,
    climate_ok: bool | None,
    no_runoff_days: int,
    ph_band: tuple[float, float] | None,
) -> list[dict[str, Any]]:
    """Recommendations for the next refill, most important first.

    The feed EC is only recommended once the water levers are exhausted
    (bias at its limit, Athena spec 5.4); nothing here changes the feed.
    Each item: ``{"key", "params", "text"}`` (English text, translated key).
    """
    out: list[dict[str, Any]] = []

    def add(key: str, text: str, **params: Any) -> None:
        out.append({"key": key, "params": params, "text": text})

    if no_runoff_days >= NO_RUNOFF_ALERT_DAYS:
        add("no_runoff", f"No runoff for {no_runoff_days} days: shots are raised "
            "until runoff returns", days=no_runoff_days)
    if summary is None:
        add("log_runoff", "Log runoff volume, EC and pH per pot at the next refill")
        return out
    if summary.stale:
        add("log_runoff", "Last runoff log is old: log runoff per pot at the next refill")
        return out
    if summary.ph_wet_warning:
        add("root_zone_wet", "Runoff pH below feed pH: root zone too wet, "
            "dryback target raised to the upper bound")
    if summary.ratio_status == "high" and bias >= BIAS_MAX and not summary.ph_wet:
        add("feed_ec_lower", f"Feed EC lower by {FEED_EC_STEP} at the next refill",
            step=FEED_EC_STEP)
    elif (
        summary.ratio_status == "low"
        and bias <= -BIAS_MAX
        and not summary.aged
        and climate_ok is True
    ):
        add("feed_ec_higher", f"Feed EC higher by {FEED_EC_STEP} at the next refill",
            step=FEED_EC_STEP)
    ph = summary.runoff_ph
    if ph is not None and ph_band is not None:
        if ph > ph_band[1]:
            add("feed_ph_lower", f"Feed pH lower by {FEED_PH_STEP} (runoff pH {ph})",
                step=FEED_PH_STEP, runoff_ph=ph)
        elif ph < ph_band[0]:
            add("feed_ph_higher", f"Feed pH higher by {FEED_PH_STEP} (runoff pH {ph})",
                step=FEED_PH_STEP, runoff_ph=ph)
    if summary.aged and summary.ratio_status == "low":
        add("log_fresh_runoff", "Runoff stood in the saucer: collect a fresh runoff "
            "right after P2 before raising the EC")
    return out
