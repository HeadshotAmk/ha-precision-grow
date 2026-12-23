"""Climate automation core for Precision Grow: pure functions, no Home Assistant imports.

One call of :func:`decide` per coordinator update (30 s) returns the wanted
on/off state of every mapped climate device plus a reason, the status of the
automation and the new memory (persisted by the coordinator).

Rules (plan decisions, 2026-12):

* Control target = band centre, the band is the dead band: a device switches
  on when the value leaves the band and off again at the centre (hysteresis),
  so nothing flaps inside the band.
* Temperature before humidity. Too warm -> cooler, else exhaust, else only an
  alert (``too_warm_no_cooling``). Too cold -> heater. Never heat above the
  band, never humidify while it is too warm (mould risk).
* Too humid -> dehumidifier, else exhaust. Too dry -> humidifier (not while
  too warm if something can cool, not with an empty tank, not right after the dehumidifier).
* VPD (air VPD, Athena) is the outer check during the day: with temperature
  and RH in band but VPD out of band, RH is nudged inside its band.
* Low VPD (CCI): if RH cannot be lowered (no dehumidifier/exhaust, or they
  already ran for a while) the heater target rises by up to +2 °C inside the
  band; with the temperature at the top of the band (or no heater / boost at
  its cap) the automation flags ``water_less`` for the steering core.
* Night: temperature band shifted by the per-phase night drop (CCI pattern,
  const.PHASE_TARGETS ``temp_night_offset``), RH by ``rh_night``. The user
  can only heat: the drop happens passively, so the heater keeps the lower
  bound and a warm night is the soft status ``night_cooling`` (no alert).
* Exhaust/carbon filter: minimum air exchange (on X min every Y min).
* Protections: minimum on/off times per device (dehumidifier compressor),
  humidifier lock after the dehumidifier stopped, tank-empty lock, humidifier
  fan run-on, sensor unavailable or stale -> safe state (heater, cooler and
  humidifier off, exhaust keeps its minimum duty). Unavailable devices are
  never switched.
"""
from __future__ import annotations

from dataclasses import dataclass, field
from datetime import datetime
from typing import Any

# --------------------------------------------------------------------------- #
# Devices and statuses
# --------------------------------------------------------------------------- #
HEATER = "heater"
COOLER = "cooler"
HUMIDIFIER = "humidifier"
DEHUMIDIFIER = "dehumidifier"
EXHAUST = "exhaust"
HUMIDIFIER_FAN = "humidifier_fan"
DEVICES = (HEATER, COOLER, HUMIDIFIER, DEHUMIDIFIER, EXHAUST, HUMIDIFIER_FAN)

ST_OFF = "off"                       # automation switched off (set by the coordinator)
ST_OK = "ok"
ST_HEATING = "heating"
ST_COOLING = "cooling"
ST_VENTING = "venting"
ST_DEHUMIDIFYING = "dehumidifying"
ST_HUMIDIFYING = "humidifying"
ST_NIGHT_COOLING = "night_cooling"   # warm at night, passive cooling (soft, no alert)
ST_TOO_WARM = "too_warm_no_cooling"
ST_TOO_COLD = "too_cold_no_heater"
ST_TOO_HUMID = "too_humid_no_device"
ST_TOO_DRY = "too_dry_no_device"
ST_TANK_EMPTY = "humidifier_tank_empty"
ST_WATER_LESS = "water_less"         # low VPD, nothing left to fix it with climate
ST_SENSOR_ERROR = "sensor_error"

STATUSES = (
    ST_OFF, ST_OK, ST_HEATING, ST_COOLING, ST_VENTING, ST_DEHUMIDIFYING,
    ST_HUMIDIFYING, ST_NIGHT_COOLING, ST_TOO_WARM, ST_TOO_COLD, ST_TOO_HUMID,
    ST_TOO_DRY, ST_TANK_EMPTY, ST_WATER_LESS, ST_SENSOR_ERROR,
)
# Problems the automation cannot fix itself (alert + to-do in the panel)
PROBLEMS = (
    ST_SENSOR_ERROR, ST_TOO_WARM, ST_TOO_COLD, ST_TOO_HUMID, ST_TANK_EMPTY,
    ST_TOO_DRY, ST_WATER_LESS,
)

# Hysteresis/margins (own decisions)
HEAT_ON_GAP = 0.3       # °C: with a boosted target the heater starts this far below it
WARM_CLEAR_GAP = 0.3      # °C below the band edge: no longer too warm (without a cooling device)
BOOST_TOP_GAP = 0.2     # °C: the boosted heater target stays this far below the band top
TOP_OF_BAND = 0.5       # °C: "temperature at the top of the band" for water_less
RH_EDGE = 1.0           # % RH: VPD nudges stop this far inside the RH band


@dataclass(frozen=True)
class ClimateConfig:
    """Tunable protections; defaults follow the blueprint (vpd_climate_control)."""

    min_on_min: float = 2.0             # heater, cooler, humidifier, exhaust
    min_off_min: float = 2.0
    dehum_min_run_min: float = 5.0      # compressor protection
    dehum_min_pause_min: float = 5.0
    hum_lockout_min: float = 15.0       # humidifier lock after the dehumidifier stopped
    fan_run_on_min: float = 5.0         # humidifier fan keeps running after the humidifier
    exhaust_on_min: float = 5.0         # minimum air exchange: on X min ...
    exhaust_period_min: float = 30.0    # ... every Y min (0 = no minimum duty)
    stale_after_min: float = 10.0       # sensor value older than this = sensor error
    heater_boost_max: float = 2.0       # CCI low-VPD rule: heater target up to +2 °C
    heater_boost_step: float = 0.5
    boost_step_min: float = 15.0        # one boost step per 15 min of persisting low VPD
    low_vpd_persist_min: float = 30.0   # low VPD must last this long before boost/water_less
    night_temp_drop: float | None = None  # °C override; None/negative = phase default


@dataclass(frozen=True)
class Device:
    """Current state of one mapped device."""

    available: bool = True
    on: bool = False
    since: datetime | None = None   # last on/off change


@dataclass(frozen=True)
class ActiveTargets:
    """Targets in force now (day or night) plus both sets for display."""

    night: bool
    temp: tuple[float, float]
    rh: tuple[float, float]
    vpd: tuple[float, float]
    temp_day: tuple[float, float]
    temp_night: tuple[float, float]
    rh_day: tuple[float, float]
    rh_night: tuple[float, float]
    night_drop: float
    heater_target: float
    heater_boost: float = 0.0

    def as_dict(self) -> dict[str, Any]:
        return {
            "night": self.night,
            "temp": list(self.temp), "rh": list(self.rh), "vpd": list(self.vpd),
            "temp_day": list(self.temp_day), "temp_night": list(self.temp_night),
            "rh_day": list(self.rh_day), "rh_night": list(self.rh_night),
            "night_drop": self.night_drop,
            "heater_target": round(self.heater_target, 1),
            "heater_boost": self.heater_boost,
        }


@dataclass(frozen=True)
class Command:
    """Wanted state of one device. ``on`` None = do not touch (unavailable)."""

    on: bool | None
    reason: str


@dataclass
class Decision:
    status: str
    mode: str
    targets: ActiveTargets
    commands: dict[str, Command]
    water_less: bool
    memory: dict[str, Any]
    alerts: list[str] = field(default_factory=list)


# --------------------------------------------------------------------------- #
# Targets
# --------------------------------------------------------------------------- #
def _band(value: Any, default: tuple[float, float]) -> tuple[float, float]:
    if isinstance(value, (list, tuple)) and len(value) == 2:
        return float(value[0]), float(value[1])
    return default


def night_drop(phase_targets: dict[str, Any], override: float | None = None) -> float:
    """Night temperature drop in °C (positive). Override < 0 or None = phase default."""
    if override is not None and override >= 0:
        return float(override)
    return max(0.0, -float(phase_targets.get("temp_night_offset", 0.0) or 0.0))


def active_targets(
    phase_targets: dict[str, Any],
    night: bool,
    drop_override: float | None = None,
    boost: float = 0.0,
) -> ActiveTargets:
    """Day/night bands from the phase table; heater target = band centre (+ boost)."""
    t_day = _band(phase_targets.get("temp_day"), (22.0, 27.0))
    rh_day = _band(phase_targets.get("rh"), (55.0, 70.0))
    vpd = _band(phase_targets.get("vpd"), (0.8, 1.2))
    drop = night_drop(phase_targets, drop_override)
    t_night = (round(t_day[0] - drop, 1), round(t_day[1] - drop, 1))
    rh_night = _band(phase_targets.get("rh_night"), rh_day)
    temp = t_night if night else t_day
    boost = 0.0 if night else max(0.0, float(boost))
    mid = (temp[0] + temp[1]) / 2.0
    heater_target = min(mid + boost, temp[1] - BOOST_TOP_GAP) if boost else mid
    return ActiveTargets(
        night=night, temp=temp, rh=rh_night if night else rh_day, vpd=vpd,
        temp_day=t_day, temp_night=t_night, rh_day=rh_day, rh_night=rh_night,
        night_drop=drop, heater_target=heater_target, heater_boost=boost,
    )


# --------------------------------------------------------------------------- #
# Helpers
# --------------------------------------------------------------------------- #
def _ts(value: Any) -> datetime | None:
    if isinstance(value, datetime):
        return value
    if not value:
        return None
    try:
        return datetime.fromisoformat(str(value))
    except (TypeError, ValueError):
        return None


def _minutes(now: datetime, since: datetime | None) -> float:
    """Minutes since ``since`` (infinite without a timestamp)."""
    if since is None:
        return float("inf")
    return (now - since).total_seconds() / 60.0


def _latch(active: bool, start: bool, stop: bool) -> bool:
    """Hysteresis: switch on at ``start``, keep until ``stop``."""
    if start:
        return True
    if stop:
        return False
    return active


def _guard(
    name: str,
    dev: Device | None,
    want: bool,
    reason: str,
    now: datetime,
    cfg: ClimateConfig,
    safety: bool = False,
) -> Command | None:
    """Apply availability and minimum on/off times to a wanted state."""
    if dev is None:
        return None
    if not dev.available:
        return Command(None, "unavailable")
    if want == dev.on:
        return Command(want, reason)
    age = _minutes(now, dev.since)
    if want:
        pause = cfg.dehum_min_pause_min if name == DEHUMIDIFIER else cfg.min_off_min
        if age < pause:
            return Command(False, "min_off")
    else:
        run = cfg.dehum_min_run_min if name == DEHUMIDIFIER else cfg.min_on_min
        if age < run and not safety:
            return Command(True, "min_on")
    return Command(want, reason)


def _exhaust_duty(now: datetime, memory: dict[str, Any], cfg: ClimateConfig) -> bool:
    """Minimum air exchange: on for ``exhaust_on_min`` every ``exhaust_period_min``."""
    if cfg.exhaust_period_min <= 0 or cfg.exhaust_on_min <= 0:
        memory["duty_start"] = None
        return False
    start = _ts(memory.get("duty_start"))
    if start is None or _minutes(now, start) >= cfg.exhaust_period_min or start > now:
        start = now
        memory["duty_start"] = now.isoformat()
    return _minutes(now, start) < cfg.exhaust_on_min


def _fan_command(
    devices: dict[str, Device], hum_cmd: Command | None, now: datetime, cfg: ClimateConfig
) -> Command | None:
    """Humidifier fan: with the humidifier, then the run-on time, then off."""
    fan = devices.get(HUMIDIFIER_FAN)
    if fan is None:
        return None
    if not fan.available:
        return Command(None, "unavailable")
    hum = devices.get(HUMIDIFIER)
    hum_on = bool(hum and hum.on)
    if (hum_cmd is not None and hum_cmd.on) or hum_on:
        return Command(True, "humidifier_on")
    since_off = _minutes(now, hum.since) if hum is not None else float("inf")
    if fan.on and since_off < cfg.fan_run_on_min:
        return Command(True, "run_on")
    return Command(False, "idle")


def _present(devices: dict[str, Device], name: str) -> bool:
    dev = devices.get(name)
    return dev is not None and dev.available


# --------------------------------------------------------------------------- #
# Decision
# --------------------------------------------------------------------------- #
def decide(
    now: datetime,
    phase_targets: dict[str, Any],
    night: bool,
    temp: float | None,
    rh: float | None,
    vpd: float | None,
    sensor_at: datetime | None,
    devices: dict[str, Device],
    memory: dict[str, Any] | None = None,
    cfg: ClimateConfig | None = None,
    tank_empty: bool = False,
) -> Decision:
    """One control step. ``devices`` holds only the mapped devices.

    ``sensor_at`` is the oldest last-update time of the temperature and RH
    sensors; ``memory`` is the dict returned by the previous call.
    """
    cfg = cfg or ClimateConfig()
    mem: dict[str, Any] = dict(memory or {})
    demand: dict[str, bool] = dict(mem.get("demand") or {})
    boost = 0.0 if night else float(mem.get("boost", 0.0) or 0.0)
    cmds: dict[str, Command] = {}

    def put(name: str, cmd: Command | None) -> None:
        if cmd is not None:
            cmds[name] = cmd

    # --- Sensor unavailable or stale: safe state ----------------------- #
    stale = sensor_at is None or _minutes(now, sensor_at) > cfg.stale_after_min
    if temp is None or rh is None or stale:
        tg = active_targets(phase_targets, night, cfg.night_temp_drop)
        put(HEATER, _guard(HEATER, devices.get(HEATER), False, "sensor_error", now, cfg, True))
        put(COOLER, _guard(COOLER, devices.get(COOLER), False, "sensor_error", now, cfg, True))
        put(HUMIDIFIER, _guard(HUMIDIFIER, devices.get(HUMIDIFIER), False, "sensor_error",
                               now, cfg, True))
        put(DEHUMIDIFIER, _guard(DEHUMIDIFIER, devices.get(DEHUMIDIFIER), False,
                                 "sensor_error", now, cfg))
        if EXHAUST in devices:
            duty = _exhaust_duty(now, mem, cfg)
            put(EXHAUST, _guard(EXHAUST, devices[EXHAUST], duty,
                                "min_duty" if duty else "sensor_error", now, cfg))
        put(HUMIDIFIER_FAN, _fan_command(devices, cmds.get(HUMIDIFIER), now, cfg))
        mem.update(demand={}, boost=0.0, boost_at=None, low_vpd_since=None,
                   water_less=False, mode=ST_SENSOR_ERROR)
        return Decision(ST_SENSOR_ERROR, ST_SENSOR_ERROR, tg, cmds, False, mem,
                        [ST_SENSOR_ERROR])

    # --- Low-VPD rule (day): heater boost, then "water less" ----------- #
    low_vpd_since = _ts(mem.get("low_vpd_since"))
    water_less = False
    tg0 = active_targets(phase_targets, night, cfg.night_temp_drop)
    vpd_lo, vpd_hi = tg0.vpd
    low_vpd = (not night) and vpd is not None and vpd < vpd_lo
    if low_vpd:
        if low_vpd_since is None:
            low_vpd_since = now
        persisted = _minutes(now, low_vpd_since) >= cfg.low_vpd_persist_min
        lowering = [devices[n] for n in (DEHUMIDIFIER, EXHAUST) if _present(devices, n)]
        rh_stuck = not lowering or any(
            d.on and _minutes(now, d.since) >= cfg.low_vpd_persist_min for d in lowering
        )
        if persisted and rh_stuck:
            has_heater = _present(devices, HEATER)
            boost_at = _ts(mem.get("boost_at"))
            if has_heater and boost < cfg.heater_boost_max and _minutes(
                now, boost_at
            ) >= cfg.boost_step_min:
                boost = min(cfg.heater_boost_max, boost + cfg.heater_boost_step)
                mem["boost_at"] = now.isoformat()
            water_less = (
                not has_heater
                or boost >= cfg.heater_boost_max
                or temp >= tg0.temp[1] - TOP_OF_BAND
            )
    else:
        low_vpd_since = None
        if boost > 0:
            boost_at = _ts(mem.get("boost_at"))
            if _minutes(now, boost_at) >= cfg.boost_step_min:
                boost = max(0.0, boost - cfg.heater_boost_step)
                mem["boost_at"] = now.isoformat()
    if night:
        boost = 0.0
    mem["low_vpd_since"] = low_vpd_since.isoformat() if low_vpd_since else None
    mem["boost"] = boost
    tg = active_targets(phase_targets, night, cfg.night_temp_drop, boost)
    t_lo, t_hi = tg.temp
    t_mid = (t_lo + t_hi) / 2.0
    rh_lo, rh_hi = tg.rh
    rh_mid = (rh_lo + rh_hi) / 2.0

    # --- Demands with hysteresis (on at the band edge, off at the centre) #
    heat_on = min(t_lo + boost, tg.heater_target - HEAT_ON_GAP) if boost else t_lo
    demand["heat"] = _latch(demand.get("heat", False), temp < heat_on,
                            temp >= tg.heater_target) and temp < t_hi
    # Nothing to cool with: the centre may never be reached, back in the band is enough.
    # Otherwise the humidifier stays locked although the temperature is fine again.
    can_cool = _present(devices, COOLER) or _present(devices, EXHAUST)
    cool_off = t_mid if can_cool else max(t_mid, t_hi - WARM_CLEAR_GAP)
    demand["cool"] = _latch(demand.get("cool", False), temp > t_hi, temp <= cool_off)
    demand["dry"] = _latch(demand.get("dry", False), rh > rh_hi, rh <= rh_mid)
    demand["wet"] = _latch(demand.get("wet", False), rh < rh_lo, rh >= rh_mid)
    in_band = t_lo <= temp <= t_hi and rh_lo <= rh <= rh_hi and not (
        demand["heat"] or demand["cool"] or demand["dry"] or demand["wet"]
    )
    if in_band and not night and vpd is not None:
        vpd_mid = (vpd_lo + vpd_hi) / 2.0
        # VPD too high (air too dry for the temperature): humidify inside the band
        demand["vpd_down"] = _latch(demand.get("vpd_down", False), vpd > vpd_hi,
                                    vpd <= vpd_mid or rh >= rh_hi - RH_EDGE)
        # VPD too low (too humid): dehumidify inside the band
        demand["vpd_up"] = _latch(demand.get("vpd_up", False), vpd < vpd_lo,
                                  vpd >= vpd_mid or rh <= rh_lo + RH_EDGE)
        if demand["vpd_down"] and rh >= rh_hi - RH_EDGE:
            demand["vpd_down"] = False
        if demand["vpd_up"] and rh <= rh_lo + RH_EDGE:
            demand["vpd_up"] = False
    else:
        demand["vpd_down"] = demand["vpd_up"] = False
    too_warm = demand["cool"] or temp > t_hi

    has = {n: _present(devices, n) for n in DEVICES}

    # --- Heater (never above the band) --------------------------------- #
    if demand["heat"]:
        h_reason = "heater_boost" if boost and temp >= t_lo else "too_cold"
    else:
        h_reason = "too_warm" if temp >= t_hi else "in_band"
    put(HEATER, _guard(HEATER, devices.get(HEATER), demand["heat"], h_reason, now, cfg,
                       safety=temp >= t_hi))

    # --- Cooler -------------------------------------------------------- #
    put(COOLER, _guard(COOLER, devices.get(COOLER), demand["cool"],
                       "too_warm" if demand["cool"] else "in_band", now, cfg))

    # --- Dehumidifier / humidifier (interlocked) ------------------------ #
    hum = devices.get(HUMIDIFIER)
    dehum = devices.get(DEHUMIDIFIER)
    want_dry = demand["dry"] or demand["vpd_up"]
    dry_reason = "too_humid" if demand["dry"] else "vpd_low" if demand["vpd_up"] else "in_band"
    want_wet = demand["wet"] or demand["vpd_down"]
    wet_reason = "too_dry" if demand["wet"] else "vpd_high" if demand["vpd_down"] else "in_band"
    hum_safety = False
    # With a cooling device the temperature comes first. Without one, more humidity is
    # the only way to hold the VPD in the heat (up to the RH limit of the phase).
    wait_for_cooling = too_warm and can_cool
    if want_wet and wait_for_cooling:
        want_wet, wet_reason, hum_safety = False, "too_warm", True
    if want_wet and tank_empty:
        want_wet, wet_reason, hum_safety = False, "tank_empty", True
    if tank_empty and hum is not None and hum.on:
        wet_reason, hum_safety = "tank_empty", True
    if want_dry and hum is not None and hum.on:
        # interlock: never both at once; the humidifier goes off first
        want_wet, wet_reason, hum_safety = False, "too_humid", True
    if dehum is not None and dehum.available:
        if dehum.on:
            if want_wet:
                want_wet, wet_reason = False, "dehumidifier_on"
        elif want_wet and _minutes(now, dehum.since) < cfg.hum_lockout_min:
            want_wet, wet_reason = False, "lockout"
    hum_running = hum is not None and hum.on
    if want_dry and hum_running:
        # wait one cycle until the humidifier is off
        put(DEHUMIDIFIER, _guard(DEHUMIDIFIER, dehum, False, "humidifier_on", now, cfg))
    else:
        put(DEHUMIDIFIER, _guard(DEHUMIDIFIER, dehum, want_dry, dry_reason, now, cfg))
    hum_cmd = _guard(HUMIDIFIER, hum, want_wet, wet_reason, now, cfg, safety=hum_safety)
    put(HUMIDIFIER, hum_cmd)
    put(HUMIDIFIER_FAN, _fan_command(devices, hum_cmd, now, cfg))

    # --- Exhaust / carbon filter --------------------------------------- #
    exhaust_reason = None
    if demand["cool"] and not has[COOLER]:
        exhaust_reason = "too_warm"
    elif want_dry and not has[DEHUMIDIFIER]:
        exhaust_reason = "too_humid" if demand["dry"] else "vpd_low"
    if EXHAUST in devices:
        duty = _exhaust_duty(now, mem, cfg)
        if exhaust_reason:
            put(EXHAUST, _guard(EXHAUST, devices[EXHAUST], True, exhaust_reason, now, cfg))
        else:
            put(EXHAUST, _guard(EXHAUST, devices[EXHAUST], duty,
                                "min_duty" if duty else "idle", now, cfg))

    # --- Status (problems first, then the leading action) -------------- #
    alerts: list[str] = []
    if too_warm:
        if has[COOLER]:
            temp_status = ST_COOLING
        elif has[EXHAUST]:
            temp_status = ST_VENTING
        elif night:
            temp_status = ST_NIGHT_COOLING  # passive drop after lights-off, no alert
        else:
            temp_status = ST_TOO_WARM
    elif demand["heat"]:
        temp_status = ST_HEATING if has[HEATER] else ST_TOO_COLD
    else:
        temp_status = None
    if want_dry:
        rh_status = (ST_DEHUMIDIFYING if has[DEHUMIDIFIER]
                     else ST_VENTING if has[EXHAUST]
                     else ST_TOO_HUMID if demand["dry"] else None)
    elif (demand["wet"] or demand["vpd_down"]) and not wait_for_cooling:
        if not has[HUMIDIFIER]:
            rh_status = ST_TOO_DRY if demand["wet"] else None
        elif tank_empty:
            rh_status = ST_TANK_EMPTY
        else:
            rh_status = ST_HUMIDIFYING
    else:
        rh_status = None
    candidates = [s for s in (temp_status, rh_status) if s]
    if water_less:
        candidates.append(ST_WATER_LESS)
    problems = [s for s in candidates if s in PROBLEMS]
    if problems:
        status = min(problems, key=PROBLEMS.index)
        alerts = sorted(set(problems), key=PROBLEMS.index)
    elif candidates:
        status = candidates[0]
    else:
        status = ST_OK
    mode = status if status in PROBLEMS else ("heater_boost" if boost else "auto")
    mem.update(demand=demand, water_less=water_less, mode=mode)
    return Decision(status, mode, tg, cmds, water_less, mem, alerts)
