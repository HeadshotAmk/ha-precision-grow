"""DataUpdateCoordinator for Precision Grow.

Reads source sensors, computes derived values and holds the persistent
runtime state (phase, dryback peak/trough, runoff log, energy accumulation,
harvest data).
"""
from __future__ import annotations

import asyncio
import copy
import csv
from dataclasses import asdict, replace
from datetime import date, datetime, timedelta
import functools
import glob
import json
import logging
import math
import os
from pathlib import Path
import shutil
from statistics import median
from typing import Any

from homeassistant.components.persistent_notification import (
    async_create as pn_async_create,
    async_dismiss as pn_async_dismiss,
)
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, State, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.event import (
    async_call_later,
    async_track_state_change_event,
)
from homeassistant.helpers.storage import Store
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator, UpdateFailed
from homeassistant.util import dt as dt_util, slugify

from .const import (
    CONF_PLANT_COUNT,
    DEFAULT_PLANT_COUNT,
    MAX_RUNOFF_SLOTS,
    CONF_CONTAINER_SIZE_ML,
    CONF_DEVICE_CO2_VALVE,
    CONF_DEVICE_COOLER,
    CONF_DEVICE_DEHUMIDIFIER,
    CONF_DEVICE_CIRCULATION,
    CONF_DEVICE_EXHAUST,
    CONF_DEVICE_HEATER,
    CONF_DEVICE_HUMIDIFIER,
    CONF_DEVICE_HUMIDIFIER_FAN,
    CONF_DEVICE_LIGHT,
    CONF_SENSOR_HUMIDIFIER_TANK_EMPTY,
    DEFAULT_DEHUM_MIN_PAUSE,
    DEFAULT_DEHUM_MIN_RUN,
    DEFAULT_EXHAUST_ON_MIN,
    DEFAULT_EXHAUST_PERIOD_MIN,
    DEFAULT_FAN_RUN_ON,
    DEFAULT_HUM_LOCKOUT,
    DEFAULT_NIGHT_TEMP_DROP,
    NUM_DEHUM_MIN_PAUSE,
    NUM_DEHUM_MIN_RUN,
    NUM_EXHAUST_ON_MIN,
    NUM_EXHAUST_PERIOD_MIN,
    NUM_FAN_RUN_ON,
    NUM_HUM_LOCKOUT,
    NUM_NIGHT_TEMP_DROP,
    CONF_DEVICE_PUMP,
    CONF_FLOWER_DAYS,
    CONF_FLOWER_PHOTOPERIOD,
    INPUT_HARVEST_EXTRA,
    CONF_LEAF_OFFSET,
    CONF_LIGHTS_ON,
    CONF_MEDIA_PATH,
    CONF_NOTIFY_TARGET,
    CONF_REPORT_PUSH,
    CONF_NUTRIENT_PRESET,
    CONF_PHOTOPERIOD,
    CONF_PLANT_TYPE,
    CONF_PROPAGATION,
    CONF_POWER_ENTITIES,
    CONF_POWER_PRICE,
    CONF_SENSOR_BRIGHTNESS,
    CONF_SENSOR_CO2,
    CONF_SENSOR_EC,
    CONF_SENSOR_HUMIDITY,
    CONF_SENSOR_PH,
    CONF_SENSOR_PPFD,
    CONF_SENSOR_RESERVOIR,
    CONF_SENSOR_BUCKET_FULL,
    CONF_SENSOR_TANK_EMPTY,
    CONF_SENSOR_SUBSTRATE_EC,
    CONF_SENSOR_SUBSTRATE_TEMP,
    CONF_SENSOR_TEMP,
    CONF_SENSOR_VWC,
    CONF_SENSOR_WATER_TEMP,
    CONF_SENSOR_WEIGHT,
    CONF_START_DATE,
    CONF_STRAIN,
    CONF_TANK_VOLUME_L,
    CONF_VEG_DAYS,
    CALCULATOR_PRESETS,
    DEFAULT_FINAL_FLUSH_DAYS,
    DEFAULT_TAP_HARDNESS,
    DEFAULT_TAP_WATER_EC,
    NUM_FINAL_FLUSH_DAYS,
    NUM_BUCKET_L,
    NUM_FLUSH_VOLUME,
    NUM_SUBSTRATE_DRY_G,
    NUM_TAP_HARDNESS,
    NUM_TAP_WATER_EC,
    DEFAULT_FLOWER_PHOTOPERIOD,
    DEFAULT_FLOWER_POSTPONE,
    DEFAULT_VEG_DAYS,
    DEFAULT_LEAF_OFFSET,
    DEFAULT_LIGHTS_ON,
    DEFAULT_MEDIA_PATH,
    DEFAULT_PHOTOPERIOD,
    DEFAULT_POWER_PRICE,
    DEFAULT_TANK_VOLUME_L,
    DOMAIN,
    DEFAULT_MAX_DAILY_RUNTIME,
    DEFAULT_DRIPPER_FLOW,
    DEFAULT_MAX_SATURATION,
    DRAIN_SETTLE_SECONDS,
    DEFAULT_MAX_SHOT_SECONDS,
    PUMP_HARD_MAX_S,
    DEFAULT_MAX_SHOTS_PER_DAY,
    NUM_FLOWER_POSTPONE,
    NUM_LIGHT_DISTANCE,
    NUM_MAX_DAILY_RUNTIME,
    NUM_DRIPPER_FLOW,
    NUM_MAX_SATURATION,
    NUM_MAX_SHOT_SECONDS,
    NUM_MAX_SHOTS_PER_DAY,
    NUM_PPFD_AT_FULL,
    NUM_PPFD_MANUAL,
    NUM_PPFD_REF_DISTANCE,
    NUTRIENT_PROFILES,
    PHASE_BRIGHTNESS,
    PHASE_BULK,
    PHASE_DEFAULT_DAYS,
    PHASE_DRYING,
    PHASE_RIPEN,
    PHASE_SEEDLING,
    PHASE_STRETCH,
    PHASE_TARGETS,
    PHASE_VEG,
    ATHENA_PRESETS,
    CONF_PLANT_NAMES,
    RESERVOIR_LOW_PCT,
    TEXT_DIARY_COMMENT,
    TEXT_DIARY_IMAGE,
    RUNOFF_TARGET_GEN_PCT,
    RUNOFF_TARGET_VEG_PCT,
    analyze_runoff,
    calculate_drain,
    tank_empty_lock_reason,
    calculate_dli,
    calculate_dryback,
    default_pot_name,
    calculate_lvpd,
    calculate_pore_ec,
    calculate_vpd,
    determine_p_phase,
    next_training_event,
    reservoir_locked,
    reservoir_pct_from_distance,
    STATUS_LOW,
    status_in_range,
    normalize_pots,
    resolve_pot_index,
)
from .grow_storage import (
    MAX_PHOTO_BYTES, GrowStorage, NotAnImage, diary_markdown, folder_name,
)
from . import (
    alert_hold,
    climate,
    dli,
    nutrients,
    panel_data,
    phase_flow,
    potweight,
    push_texts,
    reports,
    rootzone,
    steering,
)

_LOGGER = logging.getLogger(__name__)

UPDATE_INTERVAL_SECONDS = 30
STORAGE_VERSION = 1
RATE_WINDOW_MIN = 10.0  # own: minutes between two transpiration/dryback rate samples
STATE_SAVE_DEBOUNCE = 300  # seconds; debounced disk write for per-cycle mutations
PUMP_START_WAIT_S = 60  # an accepted start has to show up as "on" within this time
PUMP_RETRY_MIN = 5  # pause before the next start after a failed one
PUMP_START_FAILS = 2  # failed starts in a row before the alert
ALERT_REPEAT_MIN = 120  # an alert that comes and goes is pushed again after this time
ALERT_REPEAT_CRITICAL_MIN = 30  # critical alert that lasts, or came back after "all clear"
ALERT_LASTS_MIN = 10  # a critical alert that stands this long is no flicker
# Warnings about something broken: pushed also while other warnings are active.
# Measured values off target (VPD, dryback, ...) only push the first time.
PUSH_WARNINGS = {
    "climate_too_warm_no_cooling", "climate_too_cold_no_heater", "climate_too_humid_no_device",
    "climate_too_dry_no_device", "climate_humidifier_tank_empty", "circulation_off",
    "irrigation_locked", "scale_missing", "backup_mode", "drain_blocked", "pot_off",
}
REPORT_WAIT_MIN = 30  # daily report: wait this long for the drain of the last shot

SHOT_LOG_MAX = 300        # own: keep the last 300 shots (~2 weeks) in the state store
P3_HISTORY_MAX = 120      # own: keep 120 nights of P3 dryback for later graphs
RUNOFF_HISTORY_MAX = 60   # own: keep 60 days of daily runoff % (trend, days without runoff)
TANK_LOG_MAX = 200        # own: keep the last 200 tank fills
GROW_LOG_EVENTS_MAX = 20  # own: at most 20 log events per diary day
FRESH_TRANSITION_MIN = 30  # own: rate samples only right after lights-on/-off (not after restarts)
MIN_REFILL_L = 1.0        # own: below 1 L missing the mix is shown for the full tank
# Lock reasons a running flush ignores: flushing saturates the pot on purpose;
# the set flush volume ends the flush instead.
HANDLED_G_H = 60.0       # own: loss above 3 x the usual + 60 g/h = the pot was touched
WILTING_CLEAR_S = 7200.0  # own: keep the wilting alert for 2 h after the last emergency
WORK_AUTO_END_MIN = 120.0  # own: plant work forgotten: go on 2 h after the scales last moved
BACK_WAIT_MIN = 30.0       # own: without plant work: wait 30 min after the last pot is back
SCALE_LOST_MIN = 60.0      # own: no weight for 1 h -> backup mode with yesterday's shots
# Hard limits with an automatic value; the user may override them
SAFETY_LIMITS = (
    NUM_MAX_SHOT_SECONDS, NUM_MAX_SHOTS_PER_DAY, NUM_MAX_DAILY_RUNTIME, NUM_MAX_SATURATION,
)
BACKUP_FACTOR = 0.7        # own: backup mode gives 70 % of yesterday's water
# Estimated runoff bucket: yellow, red, then emergency shots only
BUCKET_WARN_PCT = 75.0
BUCKET_CRITICAL_PCT = 85.0
BUCKET_FULL_PCT = 95.0
# A full bucket never dries out the coco: better a puddle than dead roots.
# Backup shots count too, without a scale nobody sees a dry pot.
BUCKET_FULL_KINDS = ("emergency", "backup")
EMERGENCY_EXEMPT_LOCKS = {"bucket_full", "daily_shot_cap"}
EMERGENCY_RESERVE_MIN = 15  # pump time per day on top of the limit, emergency shots only
POT_OFF_WARN_MIN = 60.0  # own: a pot off its scale for an hour was probably forgotten
# A flush saturates the pot on purpose, and the pump stands in the flush solution
# instead of the tank: neither the pot nor the tank locks apply.
FLUSH_EXEMPT_LOCKS = (
    "pot_saturated", "substrate_saturated",
    "reservoir_critical", "reservoir_empty", "reservoir_sensor_unavailable",
)
REPOT_REMIND_MIN = 120      # own: push again while repotting is open
FLUSH_WAITING = ("wait_pump", "wait_tank")  # paused until the user moved the pump
FLUSH_REMIND_MIN = 30        # own: push again while the pump has to be moved
FLUSH_RESERVE_L = 1.0        # own: stays in the container so the pump does not run dry
# Climate automation: device slot -> climate.py device name
CLIMATE_DEVICE_SLOTS = (
    (climate.HEATER, CONF_DEVICE_HEATER),
    (climate.COOLER, CONF_DEVICE_COOLER),
    (climate.HUMIDIFIER, CONF_DEVICE_HUMIDIFIER),
    (climate.DEHUMIDIFIER, CONF_DEVICE_DEHUMIDIFIER),
    (climate.EXHAUST, CONF_DEVICE_EXHAUST),
    (climate.HUMIDIFIER_FAN, CONF_DEVICE_HUMIDIFIER_FAN),
)
DIARY_RETRY = timedelta(hours=1)  # own: diary files after an outage of the storage
CLIMATE_SWITCH_GAP_S = 60  # own: at most one command per device and minute
FLUSH_STATUSES = (
    "idle", "running", "complete", "stopped", "saucer_full", "lights_off", "locked",
    "max_shots",
)


class PrecisionGrowCoordinator(DataUpdateCoordinator[dict[str, Any]]):
    """Central calculation and state logic."""

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry) -> None:
        super().__init__(
            hass,
            _LOGGER,
            name=f"{DOMAIN}_{entry.entry_id[:8]}",
            update_interval=timedelta(seconds=UPDATE_INTERVAL_SECONDS),
        )
        self.entry = entry
        self._store = Store(hass, STORAGE_VERSION, f"{DOMAIN}_{entry.entry_id}")
        self._reports_store = Store(
            hass, STORAGE_VERSION, f"{DOMAIN}_{entry.entry_id}_reports"
        )
        self.reports: list[dict[str, Any]] = []  # daily reports, oldest first (reports.py)
        self._report_texts: dict[str, Any] | None = None
        self._storage: GrowStorage | None = None
        self._diary_writing = False
        self._diary_again = False
        self._diary_retry_at = dt_util.utcnow()
        self._test_running = False
        self._drain_cancel = None
        self._drain_pending: dict[str, float] | None = None
        self._save_pending = False  # a delayed state write is scheduled
        self._pump_on_since: datetime | None = None  # set by the pump guard
        self._drain_weight_before: float | None = None
        self._drain_weights_before: list[float | None] = []
        self._rz_summary: rootzone.RootZoneSummary | None = None
        self._compare_sources: dict[str, Any] = {}
        # Automatic irrigation (steering.py drives the pump)
        self._guard_ready = False          # pump watchdog armed -> auto may start shots
        self._pending_shot: dict[str, Any] | None = None
        self._auto_shot: dict[str, Any] | None = None
        self._pump_off_since: datetime | None = None  # switched off, but not yet confirmed
        self._pump_retry_at: datetime | None = None  # no automatic start before this time
        self._auto_off_cancel = None
        self._shot_start: dict[str, Any] | None = None
        self._last_decision: steering.Decision | None = None
        self._climate_decision: climate.Decision | None = None
        self._climate_sent: dict[str, datetime] = {}  # entity_id -> last command

        # Runtime state (persisted)
        self.state: dict[str, Any] = {
            "phase": PHASE_VEG,
            "peak_weight": None,
            "trough_weight": None,
            "peak_day": None,            # ISO date of the current peak/trough day
            "runoff_log": [],            # list of runoff entries
            "energy_kwh": {},            # entity_id -> kWh
            "energy_today": None,        # {"date": local date, "kwh": kWh since midnight}
            "harvest": {},               # wet/dry/extra_cost (final)
            "extra_costs": [],           # running cost log [{date, amount, note}]
            # Irrigation safety layer
            "irrigation_enabled": True,  # kill switch (switch entity)
            "irrigation_day": None,      # ISO date of the daily counters below
            "irrigation_shots": 0,       # pump on/off cycles today
            "irrigation_runtime_s": 0.0, # pump runtime today (seconds)
            "irrigation_forced_off": 0,  # watchdog/lock interventions today
            # Drain measurement (shot volume - weight gain after settling)
            "last_drain": None,          # {shot_ml, retained_ml, drain_ml, drain_pct, ts}
            "drain_day_ml": 0.0,         # drain today (mL)
            "drain_shot_day_ml": 0.0,    # measured shot volume today (mL)
            # Alert aggregation
            "alerts_muted_until": None,  # ISO timestamp; mute escalation pushes
            "last_alert_level": "ok",
            "auto_full": True,           # the scale finds the full pot (potweight.py)
            "alert_holds": {},           # on/off delay per alert (alert_hold.py)
            "push_ts": {},               # push rate-limit timestamps per notification_id
            "last_energy_ts": None,      # ISO timestamp of last energy integration
            "numbers": {},               # values set via number entities
            "text_inputs": {},           # values set via text entities
            "diary": {},                 # diary: {date_iso: {snapshot, comment, image}}
            # Field-capacity hybrid / weight time series
            "field_capacity": None,      # calibrated saturated weight
            "dry_weight": None,          # calibrated dry weight
            "last_weight": None,         # previous weight (for rate)
            "last_weight_ts": None,
            "ema_transpiration": None,   # smoothed transpiration g/h
            # Substrate VWC (alternative dryback source)
            "vwc_day": None,             # ISO date of the VWC peak/trough below
            "vwc_peak": None,
            "vwc_trough": None,
            "last_vwc": None,
            "last_vwc_ts": None,
            "ema_vwc_rate": None,        # smoothed VWC dryback rate (pts/h)
            # Reservoir calibration (ultrasonic/ToF distance mm)
            "res_dist_empty": None,
            "res_dist_full": None,
            # Phase timestamps
            "phase_changed_date": None,
            "flower_start_date": None,
            # Flower switch (regular): accumulated postpone days
            "veg_extended_days": 0,
            # Lights-on time override set via the time entity (HH:MM:SS)
            "lights_on_override": None,
            # Automatic irrigation / steering (steering.py)
            "auto_irrigation": False,    # switch "Automatic irrigation", default OFF
            "climate_automation": False, # switch "Climate automation", default OFF
            "light_automation": False,   # switch "Light automation", default OFF
            "climate": {},               # climate.py memory (demands, heater boost, duty)
            "veg_first_dryback_pending": False,  # R25: wait for 50 % after transplant
            "steer_day": {},             # steering.DayState as dict
            "pot_state": [{}],           # per pot: w_peak, w_peak_target, w_sat
            "flow_learned": None,        # learned flow per pot (mL/min, EMA)
            "flow_samples": 0,
            "rates": {"day": [], "night": [], "p0": []},  # daily dryback rates (%/h)
            "p3_history": [],            # [{date, dryback}] night dryback per day
            "shot_log": [],              # [{ts, ml, pot, kind, phase, drain_ml, retained_ml}]
            # Logs and root zone (rootzone.py)
            "tank_log": [],              # [{ts, volume_l, ec, ph, micro_ml, bloom_ml, calmag_ml, note}]
            "runoff_history": [],        # [{date, pct, pots: [pct per pot]}] daily runoff % of the substrate
            "rootzone": {"bias": 0, "day": None, "reason": None, "phase": None, "climate_ok": None},
            "climate_day": {"key": None, "ok": 0, "total": 0},
            "phase_override": None,      # derived phase when the user overrode the flower phase
            # Flush programme (nutrients.flush_step): runoff per pot from shot - weight gain
            "flush": {"active": False, "status": "idle"},
            # Phase automation (phase_flow.py): push dedupe keys survive restarts
            "phase_change_auto": False,  # last phase change was automatic
            "phase_notify": None,        # {key, phase, climate, stage, dose} of the last phase push
            "flower_switch_notified": None,  # phase_flow.flower_switch_key of the last 12/12 push
            "short_day_notified": False, # 12/12 detected push sent (reset when it clears)
            "harvest_notified": None,    # flower_days of the last harvest push
            "dli_meter": None,           # {key, mol, hours, ts} light of the current day (dli.py)
            "report": None,              # running collector of the daily report (reports.py)
            "light_meter": None,         # phase_flow.light_meter_step state
            "light_meter_ts": None,      # ISO timestamp of the last light meter sample
            "light_hours_measured": None,  # light-on hours of the last fully sampled day
        }

    # ------------------------------------------------------------------ #
    # Persistence
    # ------------------------------------------------------------------ #
    async def async_load_state(self) -> None:
        # Cached before the first push: alert bodies are translated on the event loop
        await self.hass.async_add_executor_job(self._load_report_texts)
        saved = await self._reports_store.async_load()
        self.reports = list((saved or {}).get("reports") or [])
        stored = await self._store.async_load()
        if stored:
            self.state.update(stored)
            return
        # New grow: seed -> seedling, clone -> clone; plants older than the
        # start phase start in veg (phase_flow.initial_phase)
        propagation = self.entry.data.get(CONF_PROPAGATION)
        start = phase_flow.start_phase(propagation)
        self.state["phase"] = phase_flow.initial_phase(
            propagation, self._day_total(), self._phase_days(start)
        )
        if self.state["phase"] == PHASE_VEG:
            # New grow in veg = freshly potted: first dryback 50 % (R25)
            self.state["veg_first_dryback_pending"] = True

    async def async_save_state(self) -> None:
        """Persist the runtime state immediately (used on explicit mutations)."""
        self._save_pending = False  # an immediate write drops the delayed one
        await self._store.async_save(self.state)

    def _schedule_state_save(self) -> None:
        """Debounced persist for per-cycle mutations (energy, dryback, diary).

        Avoids writing the full state to disk every 30 s (SD-card wear). Every
        further ``async_delay_save`` call pushes the write back, and this runs
        in each 30 s cycle, so the store may only be asked once per write;
        otherwise nothing is written before a clean HA shutdown.
        """
        if self._save_pending:
            return
        self._save_pending = True
        self._store.async_delay_save(self._state_to_save, STATE_SAVE_DEBOUNCE)

    @callback
    def _state_to_save(self) -> dict[str, Any]:
        """Data of the delayed write (called when it happens)."""
        self._save_pending = False
        return self.state

    # ------------------------------------------------------------------ #
    # Helpers
    # ------------------------------------------------------------------ #
    def _opt(self, key: str, default: Any) -> Any:
        """Runtime number over option over data over default."""
        numbers = self.state.get("numbers", {})
        if key in numbers and numbers[key] is not None:
            return numbers[key]
        if key in self.entry.options:
            return self.entry.options[key]
        return self.entry.data.get(key, default)

    async def async_set_number(self, key: str, value: float) -> None:
        """Store a number entity value."""
        self.state.setdefault("numbers", {})[key] = value
        await self.async_save_state()
        await self.async_request_refresh()

    def _float_state(self, conf_key: str) -> float | None:
        """Get the numeric state of a mapped source entity."""
        return self._float_entity(self.entry.data.get(conf_key))

    @property
    def nutrient_profile(self) -> dict[str, Any]:
        preset = self.entry.data.get(CONF_NUTRIENT_PRESET, "lucas_coco")
        return NUTRIENT_PROFILES.get(preset, NUTRIENT_PROFILES["lucas_coco"])

    def nutrient_target_ec(self) -> float:
        """Target feed EC for the runoff analysis.

        Calculator presets (Ironhead): recipe EC = tap EC + expected product EC
        of the stage. Other presets: their ``ec_by_week`` table.
        """
        if self.uses_calculator():
            val = self.recipe_target_ec()
            if val is not None:
                return val
        week = min(12, max(1, (self._day_total() // 7) + 1))
        return self.nutrient_profile["ec_by_week"].get(week, 2.0)

    @property
    def phase(self) -> str:
        return self.state["phase"]

    def lights_on(self) -> str:
        """Configured lights-on time (HH:MM:SS), overridable via the time entity."""
        override = self.state.get("lights_on_override")
        if override:
            return override
        return self._opt(CONF_LIGHTS_ON, DEFAULT_LIGHTS_ON)

    async def async_set_lights_on(self, value: str) -> None:
        self.state["lights_on_override"] = value
        await self.async_save_state()
        await self.async_request_refresh()

    def effective_photoperiod(self, phase: str) -> float:
        """Photoperiod depending on plant type/phase.

        Autoflower: constant. Regular: flower photoperiod (12h) during flowering phases.
        """
        base = float(self._opt(CONF_PHOTOPERIOD, DEFAULT_PHOTOPERIOD))
        if self.entry.data.get(CONF_PLANT_TYPE) == "auto":
            return base
        if phase in (PHASE_STRETCH, PHASE_BULK, PHASE_RIPEN):
            return float(self._opt(CONF_FLOWER_PHOTOPERIOD, DEFAULT_FLOWER_PHOTOPERIOD))
        return base

    def effective_veg_days(self) -> int:
        """Configured veg days plus accumulated postpone days."""
        base = int(self._opt(CONF_VEG_DAYS, DEFAULT_VEG_DAYS) or 0)
        return base + int(self.state.get("veg_extended_days", 0) or 0)

    def _flower_switch_due(self) -> bool:
        """True when a regular plant has reached veg time and is still in veg."""
        if self.entry.data.get(CONF_PLANT_TYPE) == "auto":
            return False
        if self.phase != PHASE_VEG:
            return False
        veg_days = self.effective_veg_days()
        return veg_days > 0 and self._day_total() >= veg_days

    async def async_confirm_flower_switch(self) -> None:
        """Confirm the 12/12 switch: move to stretch (flowering)."""
        await self.async_set_phase(PHASE_STRETCH)

    async def async_postpone_flower_switch(self) -> None:
        """Postpone the flower switch by the configured number of days."""
        days = int(self._num(NUM_FLOWER_POSTPONE) or DEFAULT_FLOWER_POSTPONE)
        self.state["veg_extended_days"] = (
            int(self.state.get("veg_extended_days", 0) or 0) + days
        )
        await self.async_save_state()
        await self.async_request_refresh()

    def _safety_num(self, key: str, default: float) -> float:
        """Safety setting: user value if set, otherwise the const default."""
        val = self.state.get("numbers", {}).get(key)
        return float(default) if val is None else float(val)

    # ------------------------------------------------------------------ #
    # Steering helpers (pot, flow, derived safety caps)
    # ------------------------------------------------------------------ #
    def pot_ml(self) -> float:
        """Substrate volume per pot (mL)."""
        return float(self._opt(CONF_CONTAINER_SIZE_ML, 3000) or 3000)

    def flow_ml_min(self) -> float:
        """Flow per pot: learned (after enough samples) or the configured value."""
        return steering.effective_flow(
            self.state.get("flow_learned"),
            int(self.state.get("flow_samples", 0) or 0),
            self._safety_num(NUM_DRIPPER_FLOW, DEFAULT_DRIPPER_FLOW),
        )

    def max_shot_seconds(self) -> float:
        """Watchdog cap: user value, else derived from a 6 % shot at the flow."""
        val = self.state.get("numbers", {}).get(NUM_MAX_SHOT_SECONDS)
        if val is None:
            val = steering.derived_max_shot_seconds(
                self.pot_ml(), self.flow_ml_min(), DEFAULT_MAX_SHOT_SECONDS
            )
        # 0 = no own limit, the hard limit always applies
        return min(float(val) or PUMP_HARD_MAX_S, float(PUMP_HARD_MAX_S))

    def max_daily_runtime_min(self) -> float:
        """Daily runtime cap: user value, else one substrate volume per day."""
        val = self.state.get("numbers", {}).get(NUM_MAX_DAILY_RUNTIME)
        if val is not None:
            return float(val)
        return float(steering.derived_daily_runtime_min(
            self.pot_ml(), self.flow_ml_min(), DEFAULT_MAX_DAILY_RUNTIME
        ))

    def pot_configs(self) -> list[dict[str, Any]]:
        """Mapped pots [{name, weight}] (pot 1 = sensor_weight for old entries)."""
        return normalize_pots(dict(self.entry.data))

    def pot_count(self) -> int:
        """Number of pots (at least 1, also without a mapped load cell)."""
        return max(1, len(self.pot_configs()))

    def pot_names(self) -> list[str]:
        """Pot names; unnamed pots are shown as plants, like the runoff slots."""
        names = [p["name"] for p in self.pot_configs()] or [default_pot_name(1)]
        return [
            self.plant_name(i) if name == default_pot_name(i) else name
            for i, name in enumerate(names, start=1)
        ]

    def plant_name(self, index: int) -> str:
        """Name of plant ``index`` (1-based): own name, else a default in the server language."""
        own = (self.entry.data.get(CONF_PLANT_NAMES) or {}).get(str(index))
        if own:
            return str(own)
        lang = str(getattr(self.hass.config, "language", "") or "")
        return f"{'Pflanze' if lang.startswith('de') else 'Plant'} {index}"

    def runoff_names(self) -> list[str]:
        """Names for runoff logs: the pots, then one entry per further plant.

        Runoff is measured per plant, also when several plants share one load
        cell or have none (plant_count from the grow setup, capped).
        """
        names = self.pot_names()
        plants = int(self._opt(CONF_PLANT_COUNT, DEFAULT_PLANT_COUNT) or 1)
        total = min(MAX_RUNOFF_SLOTS, max(len(names), plants))
        return names + [self.plant_name(k) for k in range(len(names) + 1, total + 1)]

    def _pot_state(self, index: int = 0) -> dict[str, Any]:
        """Persisted per-pot steering values (0-based index, one per load cell)."""
        pots = self.state.setdefault("pot_state", [{}])
        while len(pots) <= index:
            pots.append({})
        return pots[index]

    def _pot_cal(self, index: int) -> tuple[float | None, float | None]:
        """(W_fc, W_dry) of a pot; pot 1 keeps the old state keys."""
        fc = self.state.get("field_capacity") if index == 0 else self._pot_state(index).get("w_fc")
        dryw = self._base_dry(index)
        if fc is None and dryw is not None and self.full_detection():
            # Only the dry weight is needed: first guess until the pot was full once
            fc = float(dryw) + steering.pct_to_ml(steering.FC_START_PCT, self.pot_ml())
        return fc, dryw

    def _fc_measured(self, index: int) -> bool:
        if index == 0:
            return self.state.get("field_capacity") is not None
        return self._pot_state(index).get("w_fc") is not None

    def full_detection(self) -> bool:
        """The scale finds the full pot and keeps the plant weight out (potweight.py).

        Needs shots that stand out from the noise of a load cell.
        """
        return bool(self.state.get("auto_full", True)) and (
            steering.pct_to_ml(steering.P1_SHOT_PCT, self.pot_ml()) >= potweight.MIN_SHOT_ML
        )

    async def async_set_auto_full(self, enabled: bool) -> None:
        """Switch 'full pot from the scale'; off = fixed field capacity, plant included."""
        self.state["auto_full"] = bool(enabled)
        if not enabled:
            for i in range(self.pot_count()):
                self._set_plant(i, 0.0)
                self._pot_state(i).update(full_log=[], recheck=None, plant_base=0.0)
        await self.async_save_state()
        await self.async_request_refresh()

    def plant_weight(self, index: int) -> float:
        """Estimated plant weight on this scale (g)."""
        return float(self._pot_state(index).get("plant_g") or 0.0)

    def plant_growth(self, index: int) -> float:
        """Change on the scale since the pot was calibrated as full (g, may be negative).

        Growth minus cuts; a net or a clip that carries part of the plant counts
        as a loss. ``plant_base`` is the part that went into the field capacity.
        """
        return self.plant_weight(index) + float(self._pot_state(index).get("plant_base") or 0.0)

    def _set_plant(self, index: int, grams: float) -> None:
        """Set the plant weight and move all stored net weights along."""
        ps = self._pot_state(index)
        self._shift_plant(index, grams - self.plant_weight(index))
        ps["plant_g"] = round(grams, 1)

    def _shift_plant(self, index: int, delta: float) -> None:
        if not delta:
            return
        potweight.shift_net(self._pot_state(index), delta)
        if index == 0:
            for key in ("last_weight", "peak_weight", "trough_weight"):
                if self.state.get(key) is not None:
                    self.state[key] = self.state[key] - delta

    def _off_scale(self, index: int, raw: float) -> bool:
        """The pot is not on its scale (or was just put back)."""
        if ((self._pot_state(index).get("track") or {}).get("off_since")) is not None:
            return True
        dry = self._base_dry(index)
        margin = steering.pct_to_ml(potweight.OFF_MARGIN_PCT, self.pot_ml())
        return dry is not None and raw < dry - margin

    def _base_dry(self, index: int) -> float | None:
        """Dry weight: empty pot + substrate as bought, else the weighed dry pot."""
        empty = self._pot_state(index).get("empty_g")
        mass = self.substrate_mass(index)
        if empty is not None and mass > 0:
            return float(empty) + mass
        dry = self.state.get("dry_weight") if index == 0 else self._pot_state(index).get("w_dry")
        return float(dry) if dry is not None else None

    def substrate_mass(self, index: int) -> float:
        """Substrate of this pot as bought (g): coco + perlite, else the value for all pots."""
        ps = self._pot_state(index)
        own = float(ps.get("coco_g") or 0.0) + float(ps.get("perlite_g") or 0.0)
        return own or self._safety_num(NUM_SUBSTRATE_DRY_G, 0.0)

    def pots_off_scale(self) -> list[str]:
        """Names of the pots that are not on their scale: irrigation pauses."""
        names = self.pot_names()
        return [
            names[i]
            for i, raw in enumerate(self._raw_weights())
            if raw is not None and self._off_scale(i, raw)
        ]

    def _set_pot_cal(self, index: int, key: str, value: float | None) -> None:
        """Store W_fc ('fc') or W_dry ('dry') of a pot."""
        if index == 0:
            self.state["field_capacity" if key == "fc" else "dry_weight"] = value
        else:
            self._pot_state(index)["w_fc" if key == "fc" else "w_dry"] = value

    def _float_entity(self, entity_id: str | None) -> float | None:
        if not entity_id:
            return None
        st: State | None = self.hass.states.get(entity_id)
        if st is None or st.state in ("unknown", "unavailable", "", None):
            return None
        try:
            return float(st.state)
        except (ValueError, TypeError):
            return None

    def _pot_weights(self) -> list[float | None]:
        """Weight per pot without the plant (None = unavailable or off the scale)."""
        return [
            None if raw is None or self._off_scale(i, raw) else round(raw - self.plant_weight(i), 1)
            for i, raw in enumerate(self._raw_weights())
        ]

    def _raw_weights(self) -> list[float | None]:
        """Reading of every scale (None = unavailable); [] without load cells."""
        pots = self.pot_configs()
        if not pots:
            return []
        return [self._float_entity(p.get("weight")) for p in pots]

    def saturation_weight(self, index: int = 0) -> float | None:
        """Full saturation weight W_sat of a pot (learned, else FC + 3 % substrate).

        With full-pot detection the runoff shows saturation; the lock is only the
        last barrier then, one shot above the limit of P1.
        """
        if self.full_detection():
            guard = self._full_guard(index)
            return None if guard is None else guard + steering.pct_to_ml(
                steering.P1_SHOT_PCT, self.pot_ml()
            )
        return steering.saturation_weight(
            self._pot_cal(index)[0],
            self._pot_state(index).get("w_sat"),
            self.pot_ml(),
        )

    def _pots(self, weight: float | None = None) -> list[steering.Pot]:
        """Calibrated pots with a reading for the steering core (R28).

        ``weight`` overrides the reading of pot 1 (e.g. the weight at pump start).
        """
        weights = self._pot_weights()
        if weight is not None:
            weights = [weight, *weights[1:]] if weights else [weight]
        out: list[steering.Pot] = []
        detect, key = self.full_detection(), self._day_state().key
        for i, w in enumerate(weights):
            fc, dryw = self._pot_cal(i)
            if w is None or fc is None or dryw is None:
                continue
            ps = self._pot_state(i)
            out.append(steering.Pot(
                weight=w, w_dry=float(dryw), w_fc=float(fc),
                w_sat=self.saturation_weight(i) if detect else ps.get("w_sat"),
                w_peak=ps.get("w_peak"), w_peak_target=ps.get("w_peak_target"),
                w_peak_day=ps.get("w_peak_day"),
                full=(key is not None and ps.get("full_day") == key) if detect else None,
                skip=detect and key is not None and key in (
                    ps.get("no_water_day"), ps.get("blocked_day")
                ),
                known=bool(ps.get("full_log")),
            ))
        return out

    def _pots_flagged(self, flag: str) -> list[str]:
        """Pots with a problem since the last full pot (no_water_day, blocked_day)."""
        if not self.full_detection():
            return []
        return [n for i, n in enumerate(self.pot_names()) if self._pot_state(i).get(flag)]

    def _full_guard(self, index: int) -> float | None:
        """Heaviest plausible pot (net) while P1 waits for runoff.

        None until the plant was measured once (or again after the pot was
        handled): a heavy plant must not look like a blocked drain hole.
        """
        ps = self._pot_state(index)
        if ps.get("recheck") or not ps.get("full_log"):
            return None
        fc, dryw = self._pot_cal(index)
        if fc is None or dryw is None:
            return None
        try:
            days = (dt_util.now().date() - date.fromisoformat(ps["full_log"][-1]["date"])).days
        except (KeyError, TypeError, ValueError):
            days = 0
        pct = steering.full_guard_pct(bool(ps.get("blocked_day")), days)
        return float(fc) + steering.pct_to_ml(pct, self.pot_ml())

    def _track_pots(self) -> None:
        """Follow every scale: pot taken off, plant cut, pot full (potweight.py)."""
        now = dt_util.now()
        ts = now.timestamp()
        day = self._day_state()
        last = steering._ts(day.last_shot_at)
        pause_min = (now - last).total_seconds() / 60.0 if last else math.inf
        settling = self._shot_settling() or self._auto_shot is not None
        loss = float(self.state.get("ema_transpiration") or 0.0)
        names = self.pot_names()
        for i, raw in enumerate(self._raw_weights()):
            if raw is None:
                continue
            ps = self._pot_state(i)
            working = bool(self.state.get("work") or self.state.get("repot"))
            res = potweight.track(
                ps.setdefault("track", {}), raw, ts, self._base_dry(i), self.pot_ml(), loss,
                hold=working or settling or pause_min < steering.P1_INTERVAL_MIN,
            )
            if working:
                continue  # settled when the work ends (_end_work)
            if not res["on_scale"]:
                if i == 0:
                    self.state["last_weight"] = None  # no transpiration across the gap
                continue
            if not self.full_detection():
                continue
            if res["moved"]:
                ps["recheck"] = True
                ps.setdefault("before_cut", self.plant_growth(i))
            if res["cut"]:
                # The scale dropped by the same amount: the net weights stay valid.
                # A first estimate, the next full pot settles it.
                potweight.apply_cut(ps, res["cut"])
                self._schedule_state_save()
            if settling or pause_min < steering.P1_INTERVAL_MIN or day.key is None:
                continue
            fc = self._pot_cal(i)[0]
            net = raw - self.plant_weight(i)
            found = potweight.check_full(
                ps, day.key, net, ts, fc if self._fc_measured(i) else None, self.pot_ml(), loss
            )
            if found == "missing":
                ps["no_water_day"] = day.key
            elif found == "full":
                self._learn_full(i, day.key, ps["shots"]["items"][-1]["w_full"])
                # One entry per handling: without "before_cut" nobody touched the pot
                before = ps.pop("before_cut", None)
                gone = before - self.plant_growth(i) if before is not None else 0.0
                if abs(gone) >= potweight.CUT_MIN_G:
                    grams = round(abs(gone), -1)
                    word, event = ("lighter", "plant_cut") if gone > 0 else ("heavier", "plant_added")
                    self._grow_log_event(
                        "training", f"{names[i]}: about {grams:.0f} g {word} on the scale",
                        event, {"pot": names[i], "g": grams},
                    )
                ps.update(full_day=day.key, no_water_day=None, blocked_day=None)
                self._schedule_state_save()
            elif day.phase == "P1" and ps.get("full_day") != day.key:
                guard = self._full_guard(i)
                if guard is not None and net > guard:
                    ps["blocked_day"] = day.key  # heavier than possible, runoff stays on the scale

    def _learn_full(self, index: int, key: str, w_full: float) -> None:
        """A full pot was weighed: first field capacity, later the plant weight."""
        ps = self._pot_state(index)
        if not self._fc_measured(index):
            self._set_pot_cal(index, "fc", round(w_full, 1))
            return
        fc = self._pot_cal(index)[0]
        old = self.plant_weight(index)
        potweight.learn_plant(ps, key, w_full, float(fc))
        new = self.plant_weight(index)
        if new < -steering.pct_to_ml(potweight.NEAR_FULL_PCT, self.pot_ml()):
            # No plant weighs less than nothing: the calibrated FC was too high
            self._set_pot_cal(index, "fc", round(float(fc) + new, 1))
            ps.update(plant_g=0.0, full_log=[],
                      plant_base=round(float(ps.get("plant_base") or 0.0) + new, 1))
            new = 0.0
        self._shift_plant(index, new - old)

    def _pot_drain_day_ml(self, index: int) -> float:
        if index == 0:
            return float(self.state.get("drain_day_ml", 0) or 0)
        return float(self._pot_state(index).get("drain_day_ml", 0) or 0)

    def _day_state(self) -> steering.DayState:
        return steering.DayState.from_dict(self.state.get("steer_day"))

    def _set_day_state(self, day: steering.DayState) -> None:
        self.state["steer_day"] = day.to_dict()

    def _plant_day(self, at: datetime) -> str:
        """Date of the lights-on that started the plant day of ``at``."""
        return self._light_window(at)[0].date().isoformat()

    def _reset_irrigation_day(self) -> None:
        """Reset the daily irrigation counters at lights-on.

        The day of the plants, not of the calendar: with the lights on
        overnight, midnight falls into the middle of the watering.
        """
        now = dt_util.now()
        today = self._plant_day(now)
        closed = self.state.get("irrigation_day")
        if closed and today < closed <= now.date().isoformat():
            return  # updated or lights-on moved during the day: no second reset
        if closed != today:
            if closed:
                self._push_runoff_history(closed)
            for i in range(1, self.pot_count()):
                self._pot_state(i)["drain_day_ml"] = 0.0
            self.state["irrigation_day"] = today
            self.state["irrigation_shots"] = 0
            self.state["irrigation_runtime_s"] = 0.0
            self.state["irrigation_forced_off"] = 0
            self.state["drain_day_ml"] = 0.0
            self.state["drain_shot_day_ml"] = 0.0

    def _pot_runoff_today_pcts(self) -> list[float | None]:
        """Runoff today per pot in % of the substrate (None before the first measured shot)."""
        if float(self.state.get("drain_shot_day_ml", 0) or 0) <= 0:
            return [None] * self.pot_count()
        return [
            steering.runoff_pct_of_substrate(self._pot_drain_day_ml(i), self.pot_ml())
            for i in range(self.pot_count())
        ]

    def _push_runoff_history(self, day: str) -> None:
        """Store the runoff % of a closed plant day (median pot, per pot)."""
        pcts = self._pot_runoff_today_pcts()
        vals = [p for p in pcts if p is not None]
        hist = self.state.setdefault("runoff_history", [])
        if hist and hist[-1].get("date") == day:
            return
        hist.append({
            "date": day,
            "pct": round(median(vals), 1) if vals else None,
            "pots": pcts,
        })
        del hist[:-RUNOFF_HISTORY_MAX]

    def _irrigation_lock_reasons(self, data: dict[str, Any]) -> list[str]:
        """Fail-safe gates: any entry blocks new pump starts."""
        reasons: list[str] = []
        if not self.state.get("irrigation_enabled", True):
            reasons.append("kill_switch")
        max_shots = self._safety_num(NUM_MAX_SHOTS_PER_DAY, DEFAULT_MAX_SHOTS_PER_DAY)
        if max_shots > 0 and int(self.state.get("irrigation_shots", 0)) >= max_shots:
            reasons.append("daily_shot_cap")
        max_runtime = self.max_daily_runtime_min()
        if (
            max_runtime > 0
            and float(self.state.get("irrigation_runtime_s", 0) or 0) >= max_runtime * 60
        ):
            reasons.append("daily_runtime_cap")
        # Anti-drown (R27): pot weight at full saturation W_sat, not at FC,
        # so vegetative peaks between FC and saturation stay possible.
        # Wettest pot counts (R28: safety on the extreme pot).
        max_sat = self._safety_num(NUM_MAX_SATURATION, DEFAULT_MAX_SATURATION)
        weights = self._pot_weights() or [data.get("weight")]
        saturated = [
            bool(w_sat and weight >= w_sat * max_sat / 100.0)
            for i, weight in enumerate(weights)
            if weight and ((w_sat := self.saturation_weight(i)) or True)
        ]
        # With full-pot detection one blocked saucer must not dry out the other pots
        wet = all(saturated) if self.full_detection() else any(saturated)
        if max_sat > 0 and saturated and wet:
            reasons.append("pot_saturated")
        # A pot was taken off its scale: nobody waters an empty spot
        if data.get("pause") == "plant_work":
            reasons.append("plant_work")
        elif data.get("pause") == "repot":
            reasons.append("repot")
        elif data.get("pause") == "pot_off":
            reasons.append("pot_off")
        # The pump is on its way between the tank and the flush solution
        if self.flush_waiting():
            reasons.append("flush_pump")
        if data.get("bucket_full"):
            reasons.append("bucket_full")
        # Anti-drown via substrate VWC (interpreted as absolute VWC %)
        vwc = data.get("vwc")
        if max_sat > 0 and vwc is not None and vwc >= max_sat:
            reasons.append("substrate_saturated")
        # Dry-run protection: reservoir critically low
        if self._reservoir_locked(data.get("reservoir_pct")):
            reasons.append("reservoir_critical")
        # Dry-run protection independent of the level sensor: float switch
        tank_entity = self.entry.data.get(CONF_SENSOR_TANK_EMPTY)
        if tank_entity:
            st = self.hass.states.get(tank_entity)
            reason = tank_empty_lock_reason(st.state if st is not None else "unavailable")
            if reason:
                reasons.append(reason)
        return reasons

    def _reservoir_locked(self, pct: float | None) -> bool:
        """Dry-run lock of the level sensor, held until the tank was refilled."""
        if not self.entry.data.get(CONF_SENSOR_RESERVOIR):
            return False
        locked = reservoir_locked(pct, bool(self.state.get("reservoir_lock")))
        self.state["reservoir_lock"] = locked
        return locked

    async def async_set_irrigation_enabled(self, enabled: bool) -> None:
        """Kill switch: OFF blocks all pump starts and stops a running pump."""
        self.state["irrigation_enabled"] = bool(enabled)
        if not enabled:
            pump = self.entry.data.get(CONF_DEVICE_PUMP)
            if pump:
                st = self.hass.states.get(pump)
                if st is not None and st.state == "on":
                    await self._pump_switch_off(pump)
        await self.async_save_state()
        await self.async_request_refresh()

    async def async_setup_pump_guard(self):
        """Watch the mapped pump entity and enforce the safety layer.

        Returns an unsubscribe callable (or None if no pump is mapped).
        """
        self._pump_on_since = None
        self._pump_watchdog_cancel = None
        pump = self.entry.data.get(CONF_DEVICE_PUMP)
        if not pump:
            return None
        # Restart gap: nobody knows how long a pump that is ON has been running
        # (e.g. HA restarted mid-shot), so it goes off at once. If the plug is not
        # there yet, it goes off as soon as it shows up as ON. The watchdog stays
        # armed in case the command is lost.
        st = self.hass.states.get(pump)
        running = st is not None and st.state == "on"
        if st is None or st.state != "off":
            self._pump_off_since = dt_util.utcnow()
        if running:
            max_s = self.max_shot_seconds()
            if max_s > 0:
                self._pump_on_since = dt_util.utcnow()
                self._pump_watchdog_cancel = async_call_later(
                    self.hass, max_s, functools.partial(self._pump_force_off, pump)
                )
        unsub = async_track_state_change_event(
            self.hass, [pump], self._on_pump_state_event
        )
        if running:
            _LOGGER.warning("Pump %s was on at startup and is switched off", pump)
            self.hass.async_create_task(self._pump_switch_off(pump))
        self._guard_ready = True  # watchdog armed: automatic shots may start
        return unsub

    def cancel_pump_watchdog(self) -> None:
        """Unload hook: cancel a pending max-shot watchdog timer."""
        if getattr(self, "_pump_watchdog_cancel", None) is not None:
            self._pump_watchdog_cancel()
            self._pump_watchdog_cancel = None
        if getattr(self, "_drain_cancel", None) is not None:
            self._drain_cancel()
            self._drain_cancel = None
        self._guard_ready = False
        if self._auto_off_cancel is not None:
            # An automatic shot is running: its off-timer dies with the unload,
            # so switch the pump off now (fail-safe).
            self._auto_off_cancel()
            self._auto_off_cancel = None
            pump = self.entry.data.get(CONF_DEVICE_PUMP)
            if pump:
                self.hass.async_create_task(self._set_device(pump, False))
        self._auto_shot = None

    async def _finalize_drain(self, _now: Any = None) -> None:
        """Read the weight after settling and store the drain of the last shot."""
        if self._drain_cancel is not None:
            self._drain_cancel()
            self._drain_cancel = None
        pending, self._drain_pending = self._drain_pending, None
        if pending is None:
            return
        weights_after = self._pot_weights()
        weight_after = weights_after[0] if weights_after else None
        res = calculate_drain(
            pending["shot_ml"], pending["weight_before"], weight_after
        )
        self._reset_irrigation_day()
        started = steering._ts(pending.get("ts"))
        if started is not None and pending.get("day_key"):
            starts = pending.get("weights_before") or []
            for i, w_after in enumerate(weights_after):
                w_start = starts[i] if i < len(starts) else None
                if w_after is not None and w_start is not None:
                    w_off = (pending.get("weights_off") or [])[i:i + 1]
                    shot = {
                        "ml": round(float(pending["shot_ml"]), 1),
                        "t0": started.timestamp(), "w0": w_start,
                        "t1": dt_util.now().timestamp(), "w1": w_after,
                        "off": w_off[0] if w_off else None,
                    }
                    potweight.add_shot(self._pot_state(i), pending["day_key"], shot)
                    if (
                        self._pot_state(i).get("no_water_day")
                        and shot["off"] is not None and shot["ml"] >= potweight.MIN_SHOT_ML
                        and potweight.arrived(shot)
                    ):
                        self._pot_state(i)["no_water_day"] = None
                        self._water_is_back()
        # Pots 2-4: own drain, W_peak and W_sat (same shot volume per pot)
        before = pending.get("weights_before") or []
        off = pending.get("weights_off") or []
        pot_drains: list[float | None] = [res["drain_ml"] if res else None]
        for i in range(1, len(weights_after)):
            w_b = before[i] if i < len(before) else None
            r_i = calculate_drain(pending["shot_ml"], w_b, weights_after[i])
            ps = self._pot_state(i)
            if weights_after[i] is not None:
                self._set_peak(i, weights_after[i], pending.get("kind"))
            if r_i is not None:
                ps["last_drain"] = {**r_i, "ts": dt_util.now().isoformat()}
                ps["drain_day_ml"] = round(
                    float(ps.get("drain_day_ml", 0) or 0) + r_i["drain_ml"], 1
                )
            ps["w_sat"] = steering.learn_saturation(
                ps.get("w_sat"), off[i] if i < len(off) else None,
                self._pot_cal(i)[0], r_i["drain_ml"] if r_i else None, self.pot_ml(),
            )
            pot_drains.append(r_i["drain_ml"] if r_i else None)
        pending["pot_drains"] = pot_drains
        drains = [d for d in pot_drains if d is not None]
        if drains:
            plants = max(len(drains), int(self._opt(CONF_PLANT_COUNT, DEFAULT_PLANT_COUNT) or 1))
            self.state["bucket_ml"] = round(
                float(self.state.get("bucket_ml") or 0.0) + sum(drains) / len(drains) * plants, 1
            )
        fl = self._flush_state()
        if pending.get("kind") == "flush" and fl.get("active"):
            # Runoff estimate per pot: applied volume - weight gain after settling
            acc = list(fl.get("runoff_ml") or [])
            while len(acc) < len(pot_drains):
                acc.append(0.0)
            for i, drain in enumerate(pot_drains):
                if drain is not None:
                    acc[i] = round(float(acc[i] or 0) + float(drain), 1)
            fl["runoff_ml"] = acc
        if res is not None:
            res["ts"] = dt_util.now().isoformat()
            self.state["last_drain"] = res
            self.state["drain_day_ml"] = (
                float(self.state.get("drain_day_ml", 0) or 0) + res["drain_ml"]
            )
            self.state["drain_shot_day_ml"] = (
                float(self.state.get("drain_shot_day_ml", 0) or 0) + res["shot_ml"]
            )
        self._after_shot(pending, weight_after, res)
        await self.async_save_state()
        await self.async_request_refresh()

    def _light_window(
        self, now: datetime, photoperiod: float | None = None
    ) -> tuple[datetime, datetime]:
        """Most recent lights-on and the following lights-off (aware datetimes)."""
        try:
            parts = [int(x) for x in str(self.lights_on()).split(":")]
            on_min = parts[0] * 60 + (parts[1] if len(parts) > 1 else 0)
        except (ValueError, TypeError):
            on_min = 6 * 60
        if photoperiod is None:
            photoperiod = self.effective_photoperiod(self.phase)
        return steering.light_window(now, on_min, photoperiod)

    def _scales_moving(self) -> bool:
        """A pot is being touched: no decision on a weight that is moving.

        A pot never dries back fast enough to need a shot within 3 minutes.
        """
        now = dt_util.now().timestamp()
        return any(
            now - ((self._pot_state(i).get("track") or {}).get("active_at") or 0)
            < potweight.STABLE_S
            for i in range(len(self._raw_weights()))
        )

    def _backup_mode(self, data: dict[str, Any], photoperiod: float) -> None:
        """No scale for an hour: repeat yesterday's shots at 70 %, only with the lights on."""
        now = dt_util.now()
        since = steering._ts(self.state.setdefault("no_weight_since", now.isoformat()))
        lost_min = (now - since).total_seconds() / 60.0 if since else 0.0
        data["no_weight_min"] = round(lost_min)
        if not self.state.get("auto_irrigation") or lost_min < SCALE_LOST_MIN:
            return
        on_at, off_at = self._light_window(now, photoperiod)
        if not on_at <= now < off_at:
            return
        data["steering_status"] = "backup"
        prev_on = on_at - timedelta(days=1)
        plan = []
        for shot in self.state.get("shot_log") or []:
            ts = steering._ts(shot.get("ts"))
            if ts is None or not prev_on <= ts < prev_on + timedelta(hours=photoperiod):
                continue
            if shot.get("kind") in ("p1", "p2", "emergency", "backup") and shot.get("ml"):
                # A shot of the backup mode is already reduced
                factor = 1.0 if shot["kind"] == "backup" else BACKUP_FACTOR
                plan.append((ts - prev_on, float(shot["ml"]) * factor))
        plan.sort()
        done = self.state.get("backup_done") or {}
        if done.get("day") != on_at.date().isoformat() or done.get("since") != since.isoformat():
            # What was due before the outage is watered already
            done = {
                "day": on_at.date().isoformat(), "since": since.isoformat(),
                "n": sum(on_at + p[0] <= since for p in plan),
            }
        due = [p for p in plan if on_at + p[0] <= now]
        busy = self._auto_shot is not None or self._drain_pending is not None
        last = steering._ts(((self.state.get("shot_log") or [{}])[-1]).get("ts"))
        if last is not None and now - last < timedelta(minutes=steering.MIN_SHOT_GAP_MIN):
            busy = True
        if len(due) > done["n"] and not busy:
            self._pending_shot = {"ml": round(due[done["n"]][1], 1), "kind": "backup"}
            done["n"] += 1
        self.state["backup_done"] = done
        data["backup_shots"] = {"done": done["n"], "planned": len(plan)}

    def _log_pot_drybacks(self, key: str) -> None:
        """Night dryback of every pot, to compare the scales (potweight.pots_apart)."""
        for i, w in enumerate(self._pot_weights()):
            fc, dryw = self._pot_cal(i)
            if w is None or fc is None or dryw is None:
                continue
            ps = self._pot_state(i)
            peak = next(
                (ps[k] for k in ("w_peak_day", "w_peak") if ps.get(k) is not None), fc
            )
            val = steering.relative_dryback(peak, w, float(dryw))
            if val is None:
                continue
            log = [e for e in ps.get("p3_log") or [] if e.get("date") != key]
            ps["p3_log"] = [*log, {"date": key, "v": round(val, 1)}][-3:]

    def _set_peak(self, index: int, weight: float, kind: str | None) -> None:
        """New W_peak after a shot; an emergency shot keeps the peak of the day."""
        ps = self._pot_state(index)
        if kind == "emergency":
            if ps.get("w_peak_day") is None:
                old = ps.get("w_peak")
                ps["w_peak_day"] = old if old is not None else self._pot_cal(index)[0]
        else:
            ps["w_peak_day"] = None
        ps["w_peak"] = weight

    def _on_shot_start(self, weight_before: float | None) -> None:
        """Shot bookkeeping at pump start: P3 value, P0/day rates, last shot."""
        now = dt_util.now()
        day = self._day_state()
        kind = (self._auto_shot or {}).get("kind", "manual")
        self._shot_start = {
            "ts": now.isoformat(), "kind": kind, "phase": day.phase, "day_key": day.key,
        }
        pots = self._pots(weight_before)
        summary = steering.summarize_pots(pots, self.pot_ml()) if pots else None
        lights_on_at, lights_off_at = self._light_window(now)
        light = lights_on_at <= now < lights_off_at
        if (
            summary is not None
            and light
            and day.key == lights_on_at.date().isoformat()
        ):
            rates = self.state.setdefault("rates", {"day": [], "night": [], "p0": []})
            last = steering._ts(day.last_shot_at)
            if day.first_shot_at is None:
                # P3 value = dryback right before the first shot (plan decision)
                day.p3_dryback = summary.day_dryback
                self._log_pot_drybacks(day.key)
                hist = self.state.setdefault("p3_history", [])
                hist.append({"date": day.key, "dryback": summary.day_dryback})
                del hist[:-P3_HISTORY_MAX]
                if not day.emergency_since(lights_on_at):
                    rates["p0"] = steering.push_rate(rates.get("p0"), steering.rate_pct_h(
                        day.lights_on_dryback, summary.day_dryback,
                        (now - lights_on_at).total_seconds() / 3600,
                    ))
                day.first_shot_at = now.isoformat()
            elif day.phase == "P2" and last is not None and last >= lights_on_at:
                # Day rate sample: dryback since the last shot (P2 intershot)
                sample = steering.rate_pct_h(
                    0.0, summary.control_dryback, (now - last).total_seconds() / 3600
                )
                if sample is not None:
                    day.day_rate_samples = [*(day.day_rate_samples or []), round(sample, 3)]
        if kind == "p1" and summary is not None and not day.p1_need_ml:
            day.p1_need_ml = summary.fill_ml or max(0.0, summary.to_fc_ml)
        day.last_shot_at = now.isoformat()
        if kind == "emergency":
            day.emergency_at = day.last_shot_at
        self._set_day_state(day)
        # VWC peak restarts at every shot (peak = after the last shot)
        self.state["vwc_peak"] = None

    def _after_shot(
        self,
        pending: dict[str, Any],
        weight_after: float | None,
        res: dict[str, Any] | None,
    ) -> None:
        """Settled weight after a shot: W_peak, P1 counters, flow/W_sat learning, log."""
        ps = self._pot_state()
        if weight_after is not None:
            self._set_peak(0, weight_after, pending.get("kind"))
        drain_ml = res["drain_ml"] if res else None
        day = self._day_state()
        if pending.get("phase") == "P1" and pending.get("day_key") == day.key:
            day.p1_shots += 1
            day.p1_runoff_ml = round(day.p1_runoff_ml + float(drain_ml or 0.0), 1)
            day.p1_given_ml = round(day.p1_given_ml + float(pending.get("shot_ml") or 0.0), 1)
            self._set_day_state(day)
        fc = self._pot_cal(0)[0]
        before = pending.get("weight_before")
        gain = weight_after - before if weight_after is not None and before is not None else None
        if fc is not None and self.full_detection():
            fc -= steering.pct_to_ml(steering.FLOW_LEARN_BELOW_FC_PCT, self.pot_ml())
        ema, samples, _ok = steering.learn_flow(
            self.state.get("flow_learned"), int(self.state.get("flow_samples", 0) or 0),
            gain, float(pending.get("runtime_s") or 0.0), weight_after, fc, self.pot_ml(),
        )
        self.state["flow_learned"], self.state["flow_samples"] = ema, samples
        ps["w_sat"] = steering.learn_saturation(
            ps.get("w_sat"), pending.get("weight_off"), fc, drain_ml, self.pot_ml()
        )
        log = self.state.setdefault("shot_log", [])
        log.append({
            "ts": pending.get("ts"),
            "ml": round(float(pending.get("shot_ml") or 0.0), 1),
            "pot": 1,
            "kind": pending.get("kind", "manual"),
            "phase": pending.get("phase"),
            "drain_ml": drain_ml,
            "retained_ml": res["retained_ml"] if res else None,
            "pot_drains": pending.get("pot_drains"),
        })
        del log[:-SHOT_LOG_MAX]

    async def _on_pump_state_event(self, event) -> None:
        """Pump state listener: lock enforcement, shot watchdog, counters."""
        new = event.data.get("new_state")
        old = event.data.get("old_state")
        if new is None:
            return
        turned_on = new.state == "on" and (old is None or old.state != "on")
        turned_off = new.state != "on" and old is not None and old.state == "on"
        if new.state == "off":
            self._pump_off_since = None
        elif turned_off and self._pump_off_since is None:
            # Connection lost while running: off as soon as it is back
            self._pump_off_since = dt_util.utcnow()
        if turned_on:
            if self._pump_off_since is not None:
                await self._pump_switch_off(new.entity_id)
                return
            self.state["pump_start_fails"] = 0
            own_shot = self._auto_shot is not None
            if own_shot:
                self._auto_shot["confirmed"] = True
            # An own shot passed the locks right before the start, with newer data
            if (self.data or {}).get("irrigation_locked") and not own_shot:
                self.state["irrigation_forced_off"] = (
                    int(self.state.get("irrigation_forced_off", 0)) + 1
                )
                await self._pump_switch_off(new.entity_id)
                lang = self._lang()
                reasons = self._lock_reason_text(
                    (self.data or {}).get("irrigation_lock_reasons") or [], lang
                )
                self._notify(
                    push_texts.text(
                        "pump_blocked", lang,
                        reasons=reasons or push_texts.text("pump_blocked_reason", lang),
                    ),
                    title=push_texts.text("pump_blocked_title", lang, grow=self.entry.title),
                    notification_id=f"pg_irrigation_lock_{self.entry.entry_id}",
                    push_cooldown_s=900,
                )
                await self.async_save_state()
                return
            if self._drain_pending is not None:
                await self._finalize_drain()
            self._drain_weights_before = self._pot_weights()
            self._drain_weight_before = (
                self._drain_weights_before[0] if self._drain_weights_before else None
            )
            self._on_shot_start(self._drain_weight_before)
            self._pump_on_since = dt_util.utcnow()
            max_s = self.max_shot_seconds()
            if max_s > 0:
                self._pump_watchdog_cancel = async_call_later(
                    self.hass, max_s, functools.partial(self._pump_force_off, new.entity_id)
                )
        elif turned_off:
            if self._pump_watchdog_cancel is not None:
                self._pump_watchdog_cancel()
                self._pump_watchdog_cancel = None
            if self._auto_off_cancel is not None:
                self._auto_off_cancel()
                self._auto_off_cancel = None
            self._auto_shot = None
            start, self._shot_start = self._shot_start or {}, None
            if self._pump_on_since is not None:
                runtime = (dt_util.utcnow() - self._pump_on_since).total_seconds()
                self._pump_on_since = None
                self._reset_irrigation_day()
                self.state["irrigation_shots"] = (
                    int(self.state.get("irrigation_shots", 0)) + 1
                )
                self.state["irrigation_runtime_s"] = (
                    float(self.state.get("irrigation_runtime_s", 0) or 0) + runtime
                )
                self._schedule_state_save()
                flow = self.flow_ml_min()
                shot_ml = runtime / 60.0 * flow
                if (
                    shot_ml > 0
                    and self._drain_weight_before is not None
                    and self.entry.data.get(CONF_SENSOR_WEIGHT)
                ):
                    self._drain_pending = {
                        **start,
                        "shot_ml": shot_ml,
                        "weight_before": self._drain_weight_before,
                        "weight_off": (self._pot_weights() or [None])[0],
                        "weights_before": list(self._drain_weights_before or []),
                        "weights_off": self._pot_weights(),
                        "runtime_s": runtime,
                    }
                    self._drain_cancel = async_call_later(
                        self.hass, DRAIN_SETTLE_SECONDS, self._finalize_drain
                    )
                elif shot_ml > 0:
                    # No weight (backup mode): log the shot all the same, tomorrow's
                    # backup plan is made from it
                    log = self.state.setdefault("shot_log", [])
                    log.append({"ts": start.get("ts"), "ml": round(shot_ml, 1),
                                "pot": 1, "kind": start.get("kind", "manual"),
                                "phase": start.get("phase"), "drain_ml": None})
                    del log[:-SHOT_LOG_MAX]
                self._drain_weight_before = None
                await self.async_request_refresh()

    async def _auto_shot_off(self, entity_id: str, _now: Any = None) -> None:
        """End of an automatic shot (planned runtime elapsed)."""
        self._auto_off_cancel = None
        await self._pump_switch_off(entity_id)

    async def _pump_switch_off(self, entity_id: str) -> None:
        """Switch the pump off; _async_check_pump repeats it until the pump is off."""
        if self._pump_off_since is None:
            self._pump_off_since = dt_util.utcnow()
        try:
            await self._set_device(entity_id, False)
        except Exception as err:  # noqa: BLE001 — the next cycle tries again
            _LOGGER.warning("Pump %s could not be switched off: %s", entity_id, err)

    async def _async_check_pump(self) -> None:
        """Every cycle: did the pump follow the last command?

        A lost "off" is repeated until the pump reports off. An accepted start
        that never shows up is dropped, otherwise it would block every later shot.
        """
        pump = self.entry.data.get(CONF_DEVICE_PUMP)
        st = self.hass.states.get(pump) if pump else None
        if st is None:
            return
        now = dt_util.utcnow()
        if self._pump_off_since is not None:
            if st.state == "off":
                self._pump_off_since = None
            elif st.state == "on":
                self.state["pump_stuck"] = True
                await self._pump_switch_off(pump)
        if self._pump_off_since is None and self.state.get("pump_stuck"):
            self.state["pump_stuck"] = False
            self._schedule_state_save()
        shot = self._auto_shot
        if (
            shot is None
            or st.state == "on"
            or shot.get("confirmed")
            or (now - shot["started_at"]).total_seconds() < PUMP_START_WAIT_S
        ):
            return
        self._auto_shot = None
        if self._auto_off_cancel is not None:
            self._auto_off_cancel()
            self._auto_off_cancel = None
        if shot.get("kind") == "flush":
            # No water came: the flush must not count this shot
            fl = self._flush_state()
            fl["shots"] = max(0, int(fl.get("shots", 0)) - 1)
            fl["applied_ml"] = round(max(
                0.0, float(fl.get("applied_ml", 0) or 0)
                - shot["seconds"] / 60.0 * self.flow_ml_min()), 1)
        self._pump_retry_at = now + timedelta(minutes=PUMP_RETRY_MIN)
        fails = int(self.state.get("pump_start_fails", 0) or 0) + 1
        self.state["pump_start_fails"] = fails
        if fails == PUMP_START_FAILS:
            self._grow_log_event("pump", "Pump does not start", key="pump_no_start")
        self._schedule_state_save()
        # A start that arrives late must not run on
        await self._set_device_quiet(pump)

    async def _set_device_quiet(self, entity_id: str) -> None:
        try:
            await self._set_device(entity_id, False)
        except Exception as err:  # noqa: BLE001
            _LOGGER.debug("Switching off %s failed: %s", entity_id, err)

    # ------------------------------------------------------------------ #
    # Climate automation (climate.py)
    # ------------------------------------------------------------------ #
    async def async_set_climate_automation(self, enabled: bool) -> None:
        """Switch 'Climate automation': the integration drives the climate devices."""
        enabled = bool(enabled)
        if enabled != bool(self.state.get("climate_automation")):
            word = "on" if enabled else "off"
            self._grow_log_event(
                "climate", f"Climate automation {word}", f"climate_{word}"
            )
        self.state["climate_automation"] = enabled
        mem = self.state.setdefault("climate", {})
        mem["mode"] = None  # log the first mode after switching
        await self.async_save_state()
        await self.async_request_refresh()

    def climate_water_less(self) -> bool:
        """CCI low-VPD rule: steering waters less while the automation flags it."""
        return bool(
            self.state.get("climate_automation")
            and (self.state.get("climate") or {}).get("water_less")
        )

    def _climate_config(self) -> climate.ClimateConfig:
        drop = self._safety_num(NUM_NIGHT_TEMP_DROP, DEFAULT_NIGHT_TEMP_DROP)
        return climate.ClimateConfig(
            dehum_min_run_min=self._safety_num(NUM_DEHUM_MIN_RUN, DEFAULT_DEHUM_MIN_RUN),
            dehum_min_pause_min=self._safety_num(NUM_DEHUM_MIN_PAUSE, DEFAULT_DEHUM_MIN_PAUSE),
            hum_lockout_min=self._safety_num(NUM_HUM_LOCKOUT, DEFAULT_HUM_LOCKOUT),
            fan_run_on_min=self._safety_num(NUM_FAN_RUN_ON, DEFAULT_FAN_RUN_ON),
            exhaust_on_min=self._safety_num(NUM_EXHAUST_ON_MIN, DEFAULT_EXHAUST_ON_MIN),
            exhaust_period_min=self._safety_num(NUM_EXHAUST_PERIOD_MIN, DEFAULT_EXHAUST_PERIOD_MIN),
            night_temp_drop=drop if drop >= 0 else None,
        )

    def _climate_devices(self) -> tuple[dict[str, climate.Device], dict[str, str]]:
        """Mapped climate devices: state for climate.py and name -> entity_id."""
        devices: dict[str, climate.Device] = {}
        ids: dict[str, str] = {}
        for name, conf in CLIMATE_DEVICE_SLOTS:
            entity_id = self.entry.data.get(conf)
            if not entity_id:
                continue
            ids[name] = entity_id
            st = self.hass.states.get(entity_id)
            if st is None or st.state in ("unavailable", "unknown"):
                devices[name] = climate.Device(available=False)
                continue
            since = st.last_changed
            devices[name] = climate.Device(
                available=True,
                # switch/fan/humidifier: on/off; climate: hvac mode ("off" = off)
                on=st.state != "off",
                since=dt_util.as_local(since) if since else None,
            )
        return devices, ids

    def _sensor_updated(self, conf_key: str) -> datetime | None:
        """Last report time of a mapped sensor (stale check)."""
        entity_id = self.entry.data.get(conf_key)
        st = self.hass.states.get(entity_id) if entity_id else None
        if st is None:
            return None
        ts = getattr(st, "last_reported", None) or st.last_updated
        return dt_util.as_local(ts) if ts else None

    def _compute_climate(
        self, data: dict[str, Any], growth: steering.GrowthPhase, photoperiod: float
    ) -> None:
        """Run climate.decide and expose status, targets and per-device plans."""
        now = dt_util.now()
        lights_on_at, lights_off_at = self._light_window(now, photoperiod)
        night = not (lights_on_at <= now < lights_off_at) or photoperiod <= 0
        devices, ids = self._climate_devices()
        stamps = [self._sensor_updated(CONF_SENSOR_TEMP), self._sensor_updated(CONF_SENSOR_HUMIDITY)]
        sensor_at = None if any(t is None for t in stamps) else min(stamps)
        tank = self.entry.data.get(CONF_SENSOR_HUMIDIFIER_TANK_EMPTY)
        tank_st = self.hass.states.get(tank) if tank else None
        tank_empty = tank_st is not None and tank_st.state == "on"
        enabled = bool(self.state.get("climate_automation"))
        decision = climate.decide(
            now,
            self.phase_targets(growth.climate_phase),
            night,
            data.get("temp"),
            data.get("humidity"),
            data.get("vpd"),
            sensor_at,
            devices,
            self.state.get("climate") or {},
            self._climate_config(),
            tank_empty,
        )
        prev_mode = (self.state.get("climate") or {}).get("mode")
        if enabled:
            self.state["climate"] = decision.memory
            if prev_mode is not None and decision.mode != prev_mode:
                self._grow_log_event(
                    "climate", f"Climate mode: {prev_mode} -> {decision.mode}",
                    "climate_mode", {"from": prev_mode, "to": decision.mode},
                )
            elif prev_mode is None:
                self.state["climate"]["mode"] = decision.mode
        else:
            # Off: show what the automation would do, keep no latches/boost
            self.state["climate"] = {"mode": None}
        self._climate_decision = decision if enabled else None
        tg = decision.targets
        data["climate_automation"] = enabled
        data["climate_status"] = decision.status if enabled else climate.ST_OFF
        data["climate_advice"] = decision.status
        data["climate_mode"] = decision.mode if enabled else None
        data["climate_alerts"] = decision.alerts if enabled else []
        data["climate_water_less"] = bool(enabled and decision.water_less)
        data["climate_targets"] = tg.as_dict()
        data["climate_temp_target"] = round(tg.heater_target, 1)
        data["climate_rh_target"] = round((tg.rh[0] + tg.rh[1]) / 2.0, 0)
        data["climate_humidifier_tank_empty"] = tank_empty if tank else None
        data["climate_devices"] = {
            name: {
                "entity_id": ids[name],
                "state": (
                    None if not devices[name].available
                    else "on" if devices[name].on else "off"
                ),
                "desired": (
                    None if decision.commands.get(name) is None
                    or decision.commands[name].on is None
                    else "on" if decision.commands[name].on else "off"
                ),
                "reason": decision.commands[name].reason if name in decision.commands else None,
            }
            for name in ids
        }

    async def _async_apply_climate(self, data: dict[str, Any]) -> None:
        """Switch the devices to the decided state (only on change, rate-limited)."""
        decision = self._climate_decision
        if decision is None or not self.state.get("climate_automation") or self._test_running:
            return
        _devices, ids = self._climate_devices()
        circulation = self._opt(CONF_DEVICE_CIRCULATION, None)
        for name, cmd in decision.commands.items():
            entity_id = ids.get(name)
            if not entity_id or cmd.on is None or entity_id == circulation:
                continue  # a circulation device runs all the time
            await self._async_drive(entity_id, cmd.on)

    async def _async_drive(self, entity_id: str, on: bool) -> None:
        """Bring a device to its target state (only on change, rate-limited)."""
        st = self.hass.states.get(entity_id)
        if st is None or st.state in ("unavailable", "unknown"):
            return  # never switch an unavailable device
        if (st.state != "off") == on:
            return
        now = dt_util.now()
        last = self._climate_sent.get(entity_id)
        if last is not None and (now - last).total_seconds() < CLIMATE_SWITCH_GAP_S:
            return
        self._climate_sent[entity_id] = now
        try:
            # non-blocking: a slow device must not hold up the 30 s update
            await self.hass.services.async_call(
                "homeassistant", "turn_on" if on else "turn_off",
                {"entity_id": entity_id}, blocking=False,
            )
        except Exception as err:  # noqa: BLE001 — never break the update loop
            _LOGGER.warning("Could not switch %s: %s", entity_id, err)

    # ------------------------------------------------------------------ #
    # Light and circulation: target state, also after a power cut
    # ------------------------------------------------------------------ #
    async def async_set_light_automation(self, enabled: bool) -> None:
        """Switch 'Light automation': the integration drives the mapped light."""
        enabled = bool(enabled)
        if enabled != bool(self.state.get("light_automation")):
            word = "on" if enabled else "off"
            self._grow_log_event("light", f"Light automation {word}", f"light_{word}")
        self.state["light_automation"] = enabled
        await self.async_save_state()
        await self.async_request_refresh()

    @staticmethod
    def _light_target(data: dict[str, Any]) -> bool:
        """Light window of the grow; drying happens in the dark."""
        return bool(data.get("light_on")) and data.get("phase") != PHASE_DRYING

    async def _async_apply_light(self, data: dict[str, Any]) -> None:
        """Checked every update, so a power cut or restart needs no own trigger."""
        if self._test_running:
            return
        light = self._opt(CONF_DEVICE_LIGHT, None)
        if light and self.state.get("light_automation"):
            await self._async_drive(light, self._light_target(data))
        circulation = self._opt(CONF_DEVICE_CIRCULATION, None)
        if circulation:
            await self._async_drive(circulation, True)

    def _device_not_running(self, conf_key: str) -> bool:
        """Mapped device is off or unreachable."""
        entity_id = self._opt(conf_key, None)
        if not entity_id:
            return False
        st = self.hass.states.get(entity_id)
        return st is None or st.state in ("off", "unavailable", "unknown")

    async def async_set_auto_irrigation(self, enabled: bool) -> None:
        """Switch 'Automatic irrigation': the integration drives the pump."""
        self.state["auto_irrigation"] = bool(enabled)
        await self.async_save_state()
        await self.async_request_refresh()

    async def _async_pause_off_scale(self, data: dict[str, Any]) -> None:
        """Stop a running shot when a pot is taken off its scale."""
        if not data.get("pause"):
            return
        self._pending_shot = None
        await self._async_pump_off()

    def _reserve_left_s(self) -> float:
        """Pump time left today for emergency shots beyond the limit per day."""
        limit = (self.max_daily_runtime_min() + EMERGENCY_RESERVE_MIN) * 60.0
        return max(0.0, limit - float(self.state.get("irrigation_runtime_s", 0) or 0))

    def _emergency_exempt(self, shot: dict[str, Any] | None, data: dict[str, Any]) -> bool:
        """Emergency shots also run with a full bucket and beyond the shots per day.

        Small emergency shots use up the shots per day quickly. Beyond the pump
        time per day they have a small reserve: a broken scale that always reads
        "too dry" can not water without end. Every other lock stops them as well.
        """
        kind = (shot or {}).get("kind")
        reasons = set(data.get("irrigation_lock_reasons") or [])
        if kind == "emergency" and self._reserve_left_s() > 0:
            reasons.discard("daily_runtime_cap")
            if not reasons and data.get("irrigation_lock_reasons"):
                return True
        return (
            kind in BUCKET_FULL_KINDS
            and bool(reasons) and reasons <= EMERGENCY_EXEMPT_LOCKS
        )

    async def _async_auto_irrigate(self, data: dict[str, Any]) -> None:
        """Start the shot decided by the steering core (if allowed)."""
        shot, self._pending_shot = self._pending_shot, None
        if not shot or not self._guard_ready:
            return
        flush = shot.get("kind") == "flush"
        if flush and not self.flush_active():
            return
        # A flush started by the user runs its shots also with the automatic
        # irrigation switch off; every other safety gate below still applies.
        if not flush and not self.state.get("auto_irrigation"):
            return
        if data.get("irrigation_locked") and not self._emergency_exempt(shot, data):
            return
        pump = self.entry.data.get(CONF_DEVICE_PUMP)
        if (
            not pump
            or self._test_running
            or self._auto_shot is not None
            or self._drain_pending is not None
        ):
            return
        st = self.hass.states.get(pump)
        if st is None or st.state != "off":  # on, unknown or unavailable: no start
            return
        if self._pump_retry_at is not None and dt_util.utcnow() < self._pump_retry_at:
            return
        secs = steering.shot_seconds(shot["ml"], self.flow_ml_min())
        max_s = self.max_shot_seconds()
        if max_s > 0:
            secs = min(secs, max(0.0, max_s - 2))  # stay below the watchdog
        if secs < 1:
            return
        if "daily_runtime_cap" in (data.get("irrigation_lock_reasons") or []):
            secs = min(secs, self._reserve_left_s())
            if secs < 1:
                return
            self.state["reserve_day"] = self.state.get("irrigation_day")
        self._auto_shot = {**shot, "seconds": round(secs, 1), "started_at": dt_util.utcnow()}
        try:
            await self._set_device(pump, True)
        except Exception as err:  # noqa: BLE001 — never break the update loop
            _LOGGER.warning("Automatic shot could not start %s: %s", pump, err)
            self._auto_shot = None
            return
        self._auto_off_cancel = async_call_later(
            self.hass, secs, functools.partial(self._auto_shot_off, pump)
        )
        if flush:
            fl = self._flush_state()
            fl["shots"] = int(fl.get("shots", 0)) + 1
            fl["last_shot_at"] = dt_util.now().isoformat()
            fl["applied_ml"] = round(
                float(fl.get("applied_ml", 0) or 0) + secs / 60.0 * self.flow_ml_min(), 1
            )

    async def _pump_force_off(self, entity_id: str, _now: Any = None) -> None:
        """Hard cap: max shot duration exceeded -> force the pump off."""
        self._pump_watchdog_cancel = None
        state = self.hass.states.get(entity_id)
        if state is None or state.state != "on":
            return
        self.state["irrigation_forced_off"] = (
            int(self.state.get("irrigation_forced_off", 0)) + 1
        )
        await self._pump_switch_off(entity_id)
        self._grow_log_event(
            "pump", "Pump ran too long and was switched off", key="pump_forced_off"
        )
        lang = self._lang()
        self._notify(
            push_texts.text("pump_forced_off", lang),
            title=push_texts.text("pump_forced_off_title", lang, grow=self.entry.title),
            notification_id=f"pg_pump_watchdog_{self.entry.entry_id}",
            push_cooldown_s=900,
        )
        await self.async_save_state()

    def _notify(
        self,
        message: str,
        title: str,
        notification_id: str,
        push_cooldown_s: int = 0,
        push: bool = True,
    ) -> None:
        """Persistent notification + optional push target (e.g. Telegram).

        The push target is configured in the options flow (notify_target):
        either a notify entity (e.g. notify.<botname>_<chat>, Telegram bot
        integration) or a <domain>.<service> action like
        telegram_bot.send_message or notify.<legacy_notifier>.
        push_cooldown_s > 0 rate-limits the PUSH per notification_id
        (the banner always updates). push=False updates the banner only.
        """
        pn_async_create(
            self.hass, message, title=title, notification_id=notification_id
        )
        target = (self.entry.options.get(CONF_NOTIFY_TARGET) or "").strip()
        if not target or not push:
            return
        if push_cooldown_s > 0:
            now = dt_util.utcnow()
            stamps = self.state.setdefault("push_ts", {})
            last = stamps.get(notification_id)
            if last:
                try:
                    if (now - datetime.fromisoformat(last)).total_seconds() < push_cooldown_s:
                        return
                except (ValueError, TypeError):
                    pass
            stamps[notification_id] = now.isoformat()
            self._schedule_state_save()
        self.hass.async_create_task(
            self._async_send_push(target, title, message)
        )

    def _companion_service(self, target: str) -> str | None:
        """notify.mobile_app_<device> behind ``target``, None if it is no companion app.

        Only this action takes a link; the notify entity of the app does not.
        """
        service = target.partition(".")[2]
        if target.startswith("notify.") and not service.startswith("mobile_app_"):
            entity = er.async_get(self.hass).async_get(target)
            if entity is None or entity.platform != "mobile_app" or not entity.config_entry_id:
                return None
            app = self.hass.config_entries.async_get_entry(entity.config_entry_id)
            if app is None:
                return None
            service = f"mobile_app_{slugify(app.data.get('device_name') or app.title)}"
        if service.startswith("mobile_app_") and self.hass.services.has_service("notify", service):
            return service
        return None

    async def _async_send_push(
        self, target: str, title: str, message: str, url: str | None = None
    ) -> None:
        """Best-effort push delivery; failures only log a warning."""
        try:
            app = self._companion_service(target) if url else None
            if app:
                await self.hass.services.async_call(
                    "notify",
                    app,
                    # url: iOS, clickAction: Android
                    {"title": title, "message": message,
                     "data": {"url": url, "clickAction": url}},
                    blocking=False,
                )
                return
            if target.startswith("notify.") and self.hass.states.get(target) is not None:
                # Modern notify entity (Telegram bot chat, mobile app, ...)
                await self.hass.services.async_call(
                    "notify",
                    "send_message",
                    {"entity_id": target, "message": f"{title}\n{message}"},
                    blocking=False,
                )
            elif "." in target:
                # Generic action, e.g. telegram_bot.send_message or a
                # legacy notify.<name> service.
                domain, service = target.split(".", 1)
                await self.hass.services.async_call(
                    domain,
                    service,
                    {"title": title, "message": message},
                    blocking=False,
                )
            else:
                _LOGGER.warning("Invalid notify target: %s", target)
        except Exception as err:  # noqa: BLE001 — alerts must never break updates
            _LOGGER.warning("Push notification via %s failed: %s", target, err)

    _ALERT_RANK = {"ok": 0, "info": 1, "warning": 2, "critical": 3}

    def _collect_alerts(self, data: dict[str, Any]) -> tuple[str, list[dict[str, Any]]]:
        """Aggregate all status/lock signals into one severity-ranked list.

        Each alert carries an English `message` (notifications, YAML dashboards)
        plus a stable `key` and `params` so frontends can translate it.
        """
        alerts: list[dict[str, Any]] = []

        def add(
            severity: str,
            source: str,
            message: str,
            key: str,
            params: dict[str, Any] | None = None,
        ) -> None:
            alerts.append(
                {
                    "severity": severity,
                    "source": source,
                    "message": message,
                    "key": key,
                    "params": params or {},
                }
            )

        holds = self.state.setdefault("alert_holds", {})
        now_ts = dt_util.utcnow().timestamp()

        def held(
            key: str, active: bool,
            on_s: float = alert_hold.HOLD_ON_S, off_s: float = alert_hold.HOLD_OFF_S,
        ) -> bool:
            return alert_hold.hold_step(holds, key, active, now_ts, on_s, off_s)

        for status_key, label, name in (
            ("vpd_status", "VPD", "vpd"),
            ("dli_status", "DLI", "dli"),
            ("co2_status", "CO2", "co2"),
            ("dryback_status", "Dryback", "dryback"),
        ):
            status = data.get(status_key)
            if name == "dryback":
                # only the measured night value (P3) is judged, never the day
                if status in ("high", "low"):
                    add("warning", status_key, f"Night dryback (P3) {status}", f"{name}_{status}")
                continue
            for side in ("high", "low"):
                if held(f"{name}_{side}", status == side):
                    add("warning", status_key, f"{label} {side}", f"{name}_{side}")
        for key in data.get("climate_alerts") or []:
            add(
                "critical" if key == climate.ST_SENSOR_ERROR else "warning",
                "climate",
                f"Climate automation: {key.replace('_', ' ')}",
                f"climate_{key}",
            )
        if held(
            "light_not_on",
            self._light_target(data) and self._device_not_running(CONF_DEVICE_LIGHT),
        ):
            add("critical", "light", "Light is off during the light period", "light_not_on")
        if held("circulation_off", self._device_not_running(CONF_DEVICE_CIRCULATION)):
            add("warning", "circulation", "Circulation / carbon filter is off", "circulation_off")
        reservoir = data.get("reservoir_status")
        low = held("reservoir_low", reservoir in ("low", "critical"))
        if low and reservoir != "critical":
            add("warning", "reservoir", "Reservoir low", "reservoir_low")
        elif reservoir == "critical":
            add("critical", "reservoir", "Reservoir critically low", "reservoir_critical")
        if data.get("irrigation_locked"):
            reason_list = list(data.get("irrigation_lock_reasons") or [])
            reasons = ", ".join(reason_list)
            severity = "info" if reason_list == ["kill_switch"] else "warning"
            if "reservoir_empty" in reason_list:
                severity = "critical"  # not even an emergency shot can run
            if not set(reason_list) <= {
                "pot_off", "plant_work", "repot", "flush_pump", "bucket_full"
            }:  # own alerts
                add(
                    severity,
                    "irrigation",
                    f"Irrigation locked ({reasons})",
                    "irrigation_locked",
                    {"reasons": reason_list},
                )
        if "daily_runtime_cap" in (data.get("irrigation_lock_reasons") or []) and (
            self.state.get("reserve_day") is not None
            and self.state.get("reserve_day") == self.state.get("irrigation_day")
        ):
            left = math.floor(self._reserve_left_s() / 60.0)
            if left > 0:
                add("critical", "irrigation",
                    "Pump time per day used up: emergency shots run on the reserve",
                    "emergency_reserve")
            else:
                add("critical", "irrigation",
                    "Emergency reserve used up: no more water until lights-on", "emergency_reserve_empty")
        if self.state.get("pump_stuck"):
            add("critical", "pump", "Pump does not switch off: pull the plug", "pump_stuck_on")
        if int(self.state.get("pump_start_fails", 0) or 0) >= PUMP_START_FAILS:
            add("critical", "pump", "Pump does not start: check plug and power", "pump_no_start")
        pump = self.entry.data.get(CONF_DEVICE_PUMP)
        pump_st = self.hass.states.get(pump) if pump else None
        if held("pump_unavailable", bool(pump) and bool(self.state.get("auto_irrigation")) and (
            pump_st is None or pump_st.state in ("unavailable", "unknown")
        )):
            add("critical", "pump", "Pump unreachable: no irrigation", "pump_unavailable")
        steer = data.get("steering_status")
        # At once, but cleared late: small emergency shots keep the pot at the limit
        if held("wilting", steer == "wilting", 0.0, WILTING_CLEAR_S):
            add(
                "critical", "steering",
                "Wilting risk: dryback beyond target + 10 %"
                + (" (emergency shot)" if data.get("auto_irrigation") else ""),
                "wilting",
            )
        if steer == "substrate_wet":
            add("info", "steering", "Substrate still wet at lights-on: P1 delayed",
                "substrate_wet")
        elif steer == "needs_calibration" and data.get("auto_irrigation"):
            add("warning", "steering",
                "Automatic irrigation needs field capacity and dry weight calibration",
                "steering_needs_calibration")
        elif steer == "peak_missed" and not data.get("bucket_full"):
            missing = round(self._day_state().peak_missed_ml or 0)
            add("warning", "steering",
                f"Pot not refilled: {missing} mL below field capacity at the end of P1",
                "peak_missed", {"ml": missing})
        # Independent of the status: a wilting pot without water needs both alerts
        dry = ", ".join(self._pots_flagged("no_water_day"))
        if dry and data.get("auto_irrigation"):
            add("critical", "steering",
                f"Shots do not arrive at {dry}: check dripper, hose and pump",
                "shot_missing", {"pot": dry})
        wet = ", ".join(self._pots_flagged("blocked_day"))
        if wet and data.get("auto_irrigation"):
            add("warning", "steering",
                f"{wet} heavier than possible: check the drain hole of the saucer",
                "drain_blocked", {"pot": wet})
        off = data.get("pots_off") or []
        since = steering._ts(self.state.get("pots_off_since"))
        minutes = (dt_util.utcnow() - since).total_seconds() / 60.0 if since else 0.0
        if data.get("pause") == "plant_work":
            add("warning" if minutes >= WORK_AUTO_END_MIN + POT_OFF_WARN_MIN else "info",
                "steering", "Plant work: irrigation paused", "plant_work",
                {"pot": ", ".join(off)})
        elif data.get("pause") == "repot":  # stays "info": the reminder pushes on its own
            add("info", "steering", "Repotting: irrigation paused", "repot")
        elif off:
            add("warning" if minutes >= POT_OFF_WARN_MIN else "info", "steering",
                f"Irrigation paused: {', '.join(off)} not on the scale", "pot_off",
                {"pot": ", ".join(off)})
        waiting = self.flush_waiting()
        if waiting:  # stays "info": the reminders push on their own
            add("info", "irrigation", "Irrigation paused: " + (
                "put the pump into the flush solution" if waiting == "wait_pump"
                else "put the pump back into the tank"), f"flush_{waiting}")
        lost = [
            n for i, (n, raw) in enumerate(zip(self.pot_names(), self._raw_weights()))
            if raw is None
        ] if self.pot_configs() else []
        lost_held = held("scale_missing", bool(lost))
        self._log_outage(lost_held, lost, steer == "backup")
        if lost_held and lost:
            add("warning", "steering",
                f"No reading from the scale of {', '.join(lost)}", "scale_missing",
                {"pot": ", ".join(lost)})
        if steer == "backup":
            add("warning", "steering",
                "No scale for an hour: backup mode with 70 % of yesterday's shots", "backup_mode")
        pct = data.get("bucket_pct")
        if data.get("bucket_full"):
            add("critical", "irrigation", "Runoff bucket full: emergency shots only", "bucket_full",
                {"pct": round(pct) if pct is not None else None})
        elif pct is not None and pct >= BUCKET_CRITICAL_PCT:
            add("critical", "irrigation", f"Runoff bucket about {pct:.0f} % full (estimate): "
                "empty it soon", "bucket_critical", {"pct": round(pct)})
        elif pct is not None and pct >= BUCKET_WARN_PCT:
            add("warning", "irrigation", f"Runoff bucket about {pct:.0f} % full (estimate)",
                "bucket_high", {"pct": round(pct)})
        names = self.pot_names()
        for i in range(max(1, self.pot_count())):
            fc, dryw = self._pot_cal(i)
            issue = steering.calibration_issue(dryw, fc, self.pot_ml())
            if issue is not None:
                pot = names[i] if i < len(names) else f"Pot {i + 1}"
                add("warning", "steering",
                    f"Check calibration of {pot}: {round(issue[1])} mL water between dry weight "
                    f"and field capacity in a {round(self.pot_ml())} mL pot",
                    f"calibration_{issue[0]}",
                    {"pot": pot, "ml": round(issue[1]), "size": round(self.pot_ml())})
        apart = potweight.pots_apart([
            {"name": n, **self._pot_state(i)} for i, n in enumerate(self.pot_names())
        ])
        if apart is not None:
            add("warning", "steering",
                f"{apart['dry']} dries back {apart['points']} points more than {apart['wet']} "
                f"({'different drippers' if apart['cause'] == 'dripper' else 'more thirst'})",
                f"pots_apart_{apart['cause']}",
                {"pot": apart["dry"], "other": apart["wet"], "points": apart["points"]})
        no_runoff = int(data.get("days_without_runoff") or 0)
        if no_runoff >= rootzone.NO_RUNOFF_ALERT_DAYS:
            add("warning", "rootzone", f"No runoff for {no_runoff} days", "no_runoff",
                {"days": no_runoff})
        if data.get("runoff_ph_status") == "too_wet":
            add("warning", "rootzone",
                "Runoff pH below feed pH: root zone too wet (dryback target raised)",
                "root_zone_wet")
        if data.get("flower_switch_due"):
            add("info", "flower_switch", "Switch to 12/12 possible", "flower_switch_due")
        if data.get("short_day_detected"):
            add("info", "flower_switch", "12/12 detected – flowering started? Confirm the switch",
                "short_day_detected", {"hours": data.get("short_day_hours")})
        if data.get("phase_switch_due"):
            add(
                "info",
                "phase_switch",
                data.get("phase_switch_reason") or "Phase switch due",
                "phase_switch_due",
                {"phase": data.get("phase"), "to": data.get("phase_switch_to")},
            )

        level = "ok"
        for alert in alerts:
            if self._ALERT_RANK[alert["severity"]] > self._ALERT_RANK[level]:
                level = alert["severity"]
        return level, alerts

    def _log_outage(self, active: bool, lost: list[str], backup: bool) -> None:
        """Grow log: scale without a reading, backup mode, scale back (once each)."""
        now = dt_util.utcnow()
        outage = self.state.get("outage")
        if active and lost and not outage:
            pots = ", ".join(lost)
            outage = self.state["outage"] = {"pot": pots, "since": now.isoformat()}
            self._grow_log_event(
                "scale", f"No reading from the scale of {pots}", "scale_lost", {"pot": pots})
        if outage and backup and not outage.get("backup"):
            outage["backup"] = True
            self._grow_log_event(
                "scale", "Backup mode started: 70 % of yesterday's shots", "backup_started")
        if outage and not active:
            since = steering._ts(outage.get("since")) or now
            minutes = round((now - since).total_seconds() / 60.0)
            self.state.pop("outage")
            self._grow_log_event(
                "scale", f"Scale of {outage['pot']} is back after {minutes} min", "scale_back",
                {"pot": outage["pot"], "min": minutes})

    def _alerts_muted(self) -> bool:
        until = self.state.get("alerts_muted_until")
        if not until:
            return False
        try:
            return dt_util.utcnow() < datetime.fromisoformat(until)
        except (ValueError, TypeError):
            return False

    async def async_mute_alerts(self, minutes: int = 60) -> None:
        """Suppress alert escalation pushes for the given duration."""
        self.state["alerts_muted_until"] = (
            dt_util.utcnow() + timedelta(minutes=minutes)
        ).isoformat()
        await self.async_save_state()
        await self.async_request_refresh()

    def _maybe_escalate_alerts(self, level: str, alerts: list[dict[str, Any]]) -> None:
        """Push new alerts (banner + notify target), honoring mute.

        Every critical alert and every broken part (PUSH_WARNINGS) is pushed
        once when it appears, also while others are active. Other warnings
        only push when they are the first one. An alert that comes and goes is
        pushed at most every ALERT_REPEAT_MIN; a critical one that is back and
        lasts already after ALERT_REPEAT_CRITICAL_MIN. "All clear" is pushed only after
        a critical alert that lasted; otherwise just the banner is updated.
        The bucket pushes on its own.
        """
        last = self.state.get("last_alert_level", "ok")
        rank, last_rank = self._ALERT_RANK[level], self._ALERT_RANK.get(last, 0)
        muted = self._alerts_muted()
        now = dt_util.utcnow().timestamp()
        first = rank > last_rank and level == "warning"
        pushed = self.state.setdefault("alerts_pushed", {})  # id -> {ts, since, active, cleared}
        new: list[dict[str, Any]] = []
        current: set[str] = set()
        for alert in alerts:
            key, severity = str(alert.get("key") or alert["message"]), alert["severity"]
            if key.startswith("bucket_") or severity not in ("critical", "warning"):
                continue
            params = alert.get("params") or {}
            detail = params.get("pot") or ",".join(params.get("reasons") or [])
            ident = f"{severity}|{key}|{detail}"
            current.add(ident)
            if severity == "warning" and key not in PUSH_WARNINGS and not first:
                continue
            seen = pushed.get(ident)
            repeat, since = ALERT_REPEAT_MIN, now
            if seen:
                since = seen["since"] = seen.get("since") or now
                if severity == "critical" and (
                    seen.get("cleared") or now - since >= ALERT_LASTS_MIN * 60
                ):
                    repeat = ALERT_REPEAT_CRITICAL_MIN
            if muted or (seen and (seen["active"] or now - seen["ts"] < repeat * 60)):
                continue
            pushed[ident] = {"ts": now, "since": since, "active": True}
            new.append(alert)
        for ident in list(pushed):
            if ident not in current:
                entry = pushed[ident]
                if (
                    entry["active"] and ident.startswith("critical|")
                    and now - (entry.get("since") or entry["ts"]) >= ALERT_LASTS_MIN * 60
                ):
                    entry["cleared"] = True
                    self.state["alert_clear_due"] = True
                entry["active"], entry["since"] = False, None
                if now - entry["ts"] > ALERT_REPEAT_MIN * 60:
                    del pushed[ident]
        returned = not muted and rank > last_rank and any(  # held back: banner only
            i.startswith(("critical|", "warning|")) for i in current
        )
        if new or returned:
            ordered = new + [a for a in alerts if a not in new]
            top = "critical" if any(
                a["severity"] == "critical" for a in new or alerts) else "warning"
            lang = self._lang()
            self._notify(
                "\n".join(self._alert_line(a, lang) for a in ordered),
                title=push_texts.text(
                    f"alerts_{top}_title", lang, grow=self.entry.title, n=len(alerts)
                ),
                notification_id=f"pg_alerts_{self.entry.entry_id}",
                push=bool(new),
            )
        elif rank < self._ALERT_RANK["warning"] <= last_rank:  # notes ("info") may stay
            lang = self._lang()
            self._notify(
                push_texts.text("all_clear", lang),
                title=push_texts.text("all_clear_title", lang, grow=self.entry.title),
                notification_id=f"pg_alerts_{self.entry.entry_id}",
                push=bool(self.state.pop("alert_clear_due", False)),
            )
        if level != last:
            self.state["last_alert_level"] = level
            self._schedule_state_save()

    def _alert_line(self, alert: dict[str, Any], lang: str) -> str:
        """One line of the alert push: severity tag and translated message."""
        message = alert["message"]
        if lang != "en":
            message = reports.localized(
                "alert_text", alert, message, self._report_texts or {}, lang
            )
        return f"[{push_texts.text('alert_' + alert['severity'], lang)}] {message}"

    def _lock_reason_text(self, reasons: list[str], lang: str) -> str:
        """Lock reasons for a push; English keeps the reason keys."""
        if lang != "en":
            names = ((self._report_texts or {}).get(lang) or {}).get("lock_reasons") or {}
            reasons = [names.get(r, r) for r in reasons]
        return ", ".join(reasons)

    def _phase_days(self, phase: str) -> int:
        """Target duration (days) for a phase; options override const defaults."""
        overrides = self.entry.options.get("phase_days") or {}
        return int(overrides.get(phase, PHASE_DEFAULT_DAYS.get(phase, 0)) or 0)

    def _phase_switch_info(self) -> tuple[bool, str | None, str | None]:
        """Remaining manual phase-switch reminders: seedling rooted, harvest due, drying done.

        clone -> veg and stretch -> bulk -> ripen switch automatically
        (phase_flow.auto_transition, steering.follow_phase); veg -> flower uses
        the flower-switch flow. Returns (due, next_phase, reason).
        """
        phase = self.phase
        day = self._day_in_phase()
        target = self._phase_days(phase)
        flower_day = self._flower_day()
        flower_total = int(self._opt(CONF_FLOWER_DAYS, 63) or 63)
        if phase == PHASE_SEEDLING and target and day >= target:
            return True, PHASE_VEG, f"Seedling rooted? Switch to veg possible (day {day}/{target})"
        if phase == PHASE_RIPEN and flower_day is not None and flower_day >= flower_total:
            return True, PHASE_DRYING, f"Harvest due (flower day {flower_day}/{flower_total})"
        if phase == PHASE_DRYING and target and day >= target:
            return True, None, f"Drying complete (day {day}/{target})"
        return False, None, None

    def panel_history(self) -> dict[str, Any]:
        """Stored logs for the panel charts (shots, nights, runoff, tank, day phases)."""
        now = dt_util.now()
        lights_on_at, lights_off_at = self._light_window(now)
        return panel_data.history_payload(self.state, now, lights_on_at, lights_off_at)

    def phase_timeline(self) -> list[dict[str, str]]:
        """Phase segments since the grow start: [{phase, date}], oldest first.

        Grows created before the phase log existed only know the current phase
        and the date it started.
        """
        log = list(self.state.get("phase_log") or [])
        if log:
            return log
        return [{
            "phase": self.phase,
            "date": self.state.get("phase_changed_date")
            or self.entry.data.get(CONF_START_DATE)
            or dt_util.now().date().isoformat(),
        }]

    def extra_costs_total(self) -> float:
        """Sum of the running extra-cost log plus the final harvest extra."""
        total = sum(
            float(e.get("amount", 0) or 0)
            for e in self.state.get("extra_costs", [])
        )
        total += float((self.state.get("harvest") or {}).get("extra_cost", 0) or 0)
        return round(total, 2)

    async def async_add_extra_cost(self, amount: float, note: str = "") -> None:
        """Append an amount to the running extra-cost log (fertilizer etc.)."""
        if not amount:
            return
        self.state.setdefault("extra_costs", []).append(
            {
                "date": dt_util.now().date().isoformat(),
                "amount": round(float(amount), 2),
                "note": note or "",
            }
        )
        # Reset the staging input so the next amount starts at 0.
        self.state.setdefault("numbers", {})[INPUT_HARVEST_EXTRA] = 0
        await self.async_save_state()
        await self.async_request_refresh()

    def phase_targets(self, phase: str) -> dict[str, Any]:
        """Phase targets: defaults from const, overridden by options."""
        base = dict(PHASE_TARGETS.get(phase, PHASE_TARGETS[PHASE_VEG]))
        overrides = (self.entry.options.get("phase_targets") or {}).get(phase)
        if overrides:
            base.update(overrides)
        return base

    def _day_total(self) -> int:
        start = self.entry.data.get(CONF_START_DATE)
        if not start:
            return 0
        try:
            start_date = date.fromisoformat(start)
        except (ValueError, TypeError):
            return 0
        return max(0, (dt_util.now().date() - start_date).days + 1)

    def _date_state(self, key: str) -> date | None:
        val = self.state.get(key)
        if not val:
            return None
        try:
            return date.fromisoformat(val)
        except (ValueError, TypeError):
            return None

    def _day_in_phase(self) -> int:
        start = self._date_state("phase_changed_date")
        if start is None:
            return self._day_total()
        return max(0, (dt_util.now().date() - start).days + 1)

    def _flower_day(self) -> int | None:
        """Day since flowering start (entry into stretch). None if not flowering yet."""
        start = self._date_state("flower_start_date")
        if start is None:
            return None
        return max(0, (dt_util.now().date() - start).days + 1)

    def _num(self, key: str) -> float:
        """Value of a settings/input number from the state (default 0)."""
        return float(self.state.get("numbers", {}).get(key, 0) or 0)

    def _brightness_pct(self) -> float | None:
        """Brightness in % from the mapped light/brightness entity."""
        entity_id = self.entry.data.get(CONF_SENSOR_BRIGHTNESS)
        if not entity_id:
            return None
        st = self.hass.states.get(entity_id)
        if st is None or st.state in ("unknown", "unavailable", ""):
            return None
        if entity_id.startswith("light."):
            if st.state == "off":
                return 0.0
            br = st.attributes.get("brightness")
            if br is not None:
                return round(float(br) / 255 * 100, 1)
            return 100.0
        try:
            val = float(st.state)
        except (ValueError, TypeError):
            return None
        return val if val <= 100 else round(val / 255 * 100, 1)

    def _resolve_ppfd(self) -> tuple[float | None, str]:
        """Resolve PPFD source: sensor > brightness estimate > manual."""
        sensor = self._float_state(CONF_SENSOR_PPFD)
        if sensor is not None:
            return sensor, "sensor"
        br = self._brightness_pct()
        full = self._num(NUM_PPFD_AT_FULL)
        if br is not None and full:
            est = full * br / 100.0
            d = self._num(NUM_LIGHT_DISTANCE)
            d0 = self._num(NUM_PPFD_REF_DISTANCE)
            if d > 0 and d0 > 0:
                est *= (d0 / d) ** 2  # inverse-square Abstandskorrektur
            return round(est, 0), "estimate"
        manual = self._num(NUM_PPFD_MANUAL)
        if manual:
            return manual, "manual"
        return None, "none"

    def _update_dli_meter(self, ppfd: float, key: str, light_on: bool) -> dict[str, Any]:
        """Integrate the PPFD of the current light period (dli.py)."""
        now = dt_util.now()
        old = self.state.get("dli_meter") or {}
        minutes = None
        if old.get("ts"):
            try:
                minutes = (now - datetime.fromisoformat(old["ts"])).total_seconds() / 60.0
            except (TypeError, ValueError):
                minutes = None
        meter = dli.dli_step(old, key, ppfd, minutes, light_on)
        self.state["dli_meter"] = {**meter, "ts": now.isoformat()}
        return meter

    def _shot_volume_1pct(self) -> float:
        """1 % des Topfvolumens in mL."""
        pot_ml = float(self._opt(CONF_CONTAINER_SIZE_ML, 3000) or 3000)
        return round(pot_ml / 100.0, 1)

    def _p_phase(self, photoperiod: float) -> str:
        """Current irrigation day phase P0-P3 from the light schedule."""
        lights_on = self.lights_on()
        try:
            parts = [int(x) for x in str(lights_on).split(":")]
            on_minutes = parts[0] * 60 + (parts[1] if len(parts) > 1 else 0)
        except (ValueError, TypeError):
            on_minutes = 6 * 60
        now = dt_util.now()
        now_minutes = now.hour * 60 + now.minute
        elapsed = (now_minutes - on_minutes) % (24 * 60)
        if elapsed >= photoperiod * 60:
            return determine_p_phase(None, photoperiod)
        return determine_p_phase(elapsed, photoperiod)

    # ------------------------------------------------------------------ #
    # Steering (steering.py)
    # ------------------------------------------------------------------ #
    def growth(self) -> steering.GrowthPhase:
        """Steering/climate phase and flower week from the flower day."""
        return steering.growth_phase(
            self.phase,
            self._flower_day(),
            int(self._opt(CONF_FLOWER_DAYS, 63) or 63),
            override=bool(self.state.get("phase_override")),
        )

    def steering_targets(
        self, growth: steering.GrowthPhase | None = None, with_rootzone: bool = True
    ) -> steering.Targets | None:
        """Phase targets; with the root zone feedback (bias, R19 dryback) applied."""
        growth = growth or self.growth()
        tg = steering.targets_for(
            growth.phase,
            self.phase_targets(growth.phase).get("dryback_p3"),
            bool(self.state.get("veg_first_dryback_pending")),
        )
        if tg is None or not with_rootzone:
            return tg
        bias = int((self.state.get("rootzone") or {}).get("bias", 0) or 0)
        summary = self._rz_summary
        raise_dry = bool(summary is not None and summary.ph_wet and not summary.stale)
        band = rootzone.biased_runoff_band(tg.runoff_min_pct, tg.runoff_max_pct, bias)
        tg = steering.apply_rootzone(tg, bias, raise_dry, band)
        return steering.apply_climate_water_less(tg, self.climate_water_less())

    # ------------------------------------------------------------------ #
    # Pots, root zone and automatic phase
    # ------------------------------------------------------------------ #
    def _flower_phase_derived(self, phase: str) -> str | None:
        """Phase derived from the flower day (None outside flowering)."""
        fd = self._flower_day()
        if fd is None or phase not in steering.FLOWER_PHASES:
            return None
        return steering.growth_phase(
            phase, fd, int(self._opt(CONF_FLOWER_DAYS, 63) or 63)
        ).phase

    def _auto_follow_phase(self) -> None:
        """The stored flower phase follows the flower day (override until the next boundary)."""
        stored = self.phase
        derived = self._flower_phase_derived(stored)
        if derived is None:
            self.state["phase_override"] = None
            return
        phase, anchor = steering.follow_phase(
            stored, derived, self.state.get("phase_override")
        )
        self.state["phase_override"] = anchor
        if phase != stored:
            _LOGGER.info("%s: phase follows the flower day: %s -> %s",
                         self.entry.title, stored, phase)
            self._apply_phase(phase)
            self.state["phase_change_auto"] = True
            self._grow_log_event(
                "phase", f"Phase switched automatically: {stored} -> {phase}",
                "phase_auto", {"from": stored, "to": phase},
            )
            self.hass.async_create_task(self.async_save_state())

    def _is_auto(self) -> bool:
        return self.entry.data.get(CONF_PLANT_TYPE) == "auto"

    def _auto_advance_phase(self) -> None:
        """clone -> veg after the phase days, autoflower veg -> flower after veg days."""
        stored = self.phase
        nxt = phase_flow.auto_transition(
            stored,
            self._day_in_phase(),
            self._phase_days(stored),
            self._is_auto(),
            self._day_total(),
            self.effective_veg_days(),
        )
        if nxt is None:
            return
        _LOGGER.info("%s: automatic phase change %s -> %s", self.entry.title, stored, nxt)
        self._apply_phase(nxt)
        self.state["phase_change_auto"] = True
        self.state["phase_override"] = None
        self._grow_log_event(
            "phase", f"Phase switched automatically: {stored} -> {nxt}",
            "phase_auto", {"from": stored, "to": nxt},
        )
        self.hass.async_create_task(self.async_save_state())

    # ------------------------------------------------------------------ #
    # Phase automation pushes (phase_flow.py)
    # ------------------------------------------------------------------ #
    def _lang(self) -> str:
        return phase_flow.lang_of(getattr(self.hass.config, "language", None))

    def _save_soon(self) -> None:
        """Persist push dedupe keys right away (a restart must not re-push)."""
        self.hass.async_create_task(self.async_save_state())

    def _update_light_meter(self, data: dict[str, Any]) -> None:
        """Measured light hours per day (brightness entity) and the 12/12 detection."""
        if self.entry.data.get(CONF_SENSOR_BRIGHTNESS):
            br = self._brightness_pct()
            now = dt_util.now()
            minutes = None
            last = self.state.get("light_meter_ts")
            if last:
                try:
                    minutes = (now - datetime.fromisoformat(last)).total_seconds() / 60.0
                except (ValueError, TypeError):
                    minutes = None
            meter, finished = phase_flow.light_meter_step(
                self.state.get("light_meter"), now.date().isoformat(), minutes,
                None if br is None else br > 0,
            )
            self.state["light_meter"] = meter
            self.state["light_meter_ts"] = now.isoformat()
            if finished is not None:
                self.state["light_hours_measured"] = finished
        measured = self.state.get("light_hours_measured")
        data["light_hours_measured"] = measured
        configured = self.effective_photoperiod(self.phase)
        detected = phase_flow.short_day_detected(
            self.phase, self._is_auto(), configured, measured
        )
        data["short_day_detected"] = detected
        data["short_day_hours"] = (
            round(min(h for h in (configured, measured) if h is not None and h > 0), 1)
            if detected else None
        )

    def _phase_push_info(
        self, growth: steering.GrowthPhase, info: nutrients.StageInfo
    ) -> dict[str, Any]:
        """Targets of the new phase for the phase-change push."""
        mode = steering.steering_mode(growth.phase)
        ctg = self.phase_targets(growth.climate_phase)
        first = None
        if growth.phase == PHASE_VEG and self.state.get("veg_first_dryback_pending"):
            first = steering.VEG_FIRST_DRYBACK_PCT
        mix = None
        if self.uses_calculator() and info.stage is not None:
            try:
                mix = nutrients.calculate_mix(
                    1.0, info.stage, self.tap_ec(), self.tap_hardness(),
                    dose_pct=info.dose_pct or 1.0, ec_per_mlpl=self.ec_per_mlpl()[0],
                )
            except ValueError:
                mix = None
        return {
            "phase": self.phase,
            "climate": growth.climate_phase,
            "mode": mode.label if mode else None,
            "dryback": self.phase_targets(growth.phase).get("dryback_p3"),
            "first_dryback": first,
            "climate_targets": {k: ctg.get(k) for k in ("vpd", "temp_day", "rh")},
            "stage": info.stage,
            "dose": info.dose_pct,
            "mix": mix,
        }

    def _phase_notifications(self, data: dict[str, Any], growth: steering.GrowthPhase) -> None:
        """Push once per phase change, per 12/12 due date, 12/12 detection and harvest."""
        lang, grow, eid = self._lang(), self.entry.title, self.entry.entry_id
        info = self.nutrient_stage()
        key = phase_flow.phase_key(self.phase, growth.climate_phase)
        cur = {
            "key": key, "phase": self.phase, "climate": growth.climate_phase,
            "stage": info.stage, "dose": info.dose_pct,
        }
        prev = self.state.get("phase_notify")
        if not prev:
            # First run (new grow or update from < 0.8.0): no push for the current phase
            self.state["phase_notify"] = cur
            self._save_soon()
        elif prev.get("key") != key:
            changed = (prev.get("stage"), prev.get("dose")) != (info.stage, info.dose_pct)
            title, msg = phase_flow.phase_change_message(
                lang, grow, prev, self._phase_push_info(growth, info),
                bool(self.state.get("phase_change_auto")), changed,
            )
            self._notify(msg, title=title, notification_id=f"pg_phase_{eid}")
            self.state["phase_notify"] = cur
            self._save_soon()

        if data.get("flower_switch_due"):
            veg_days = self.effective_veg_days()
            fkey = phase_flow.flower_switch_key(veg_days)
            if self.state.get("flower_switch_notified") != fkey:
                title, msg = phase_flow.flower_switch_message(
                    lang, grow, self._day_total(), veg_days)
                self._notify(msg, title=title, notification_id=f"pg_flower_switch_{eid}")
                self.state["flower_switch_notified"] = fkey
                self._save_soon()

        if data.get("short_day_detected"):
            if not self.state.get("short_day_notified"):
                title, msg = phase_flow.short_day_message(
                    lang, grow, float(data.get("short_day_hours") or 0))
                self._notify(msg, title=title, notification_id=f"pg_short_day_{eid}")
                self.state["short_day_notified"] = True
                self._save_soon()
        elif self.state.get("short_day_notified"):
            self.state["short_day_notified"] = False
            self._schedule_state_save()

        if data.get("phase_switch_due") and self.phase == PHASE_SEEDLING:
            if not self.state.get("seedling_notified"):
                title, msg = phase_flow.seedling_ready_message(
                    lang, grow, self._day_in_phase(), self._phase_days(PHASE_SEEDLING))
                self._notify(msg, title=title, notification_id=f"pg_seedling_{eid}")
                self.state["seedling_notified"] = True
                self._save_soon()
        elif self.state.get("seedling_notified") and self.phase != PHASE_SEEDLING:
            self.state["seedling_notified"] = False
            self._schedule_state_save()

        if data.get("phase_switch_due") and data.get("phase_switch_to") == PHASE_DRYING:
            total = int(self._opt(CONF_FLOWER_DAYS, 63) or 63)
            if self.state.get("harvest_notified") != total:
                title, msg = phase_flow.harvest_message(
                    lang, grow, int(self._flower_day() or 0), total)
                self._notify(msg, title=title, notification_id=f"pg_harvest_{eid}")
                self.state["harvest_notified"] = total
                self._save_soon()

    def _compute_pots(self, data: dict[str, Any]) -> None:
        """Per-pot readings (weight, dryback, runoff today) and the median runoff."""
        weights = self._pot_weights()
        raws = self._raw_weights()
        pcts = self._pot_runoff_today_pcts()
        names = self.pot_names()
        out: list[dict[str, Any]] = []
        for i, w in enumerate(weights):
            fc, dryw = self._pot_cal(i)
            ps = self._pot_state(i)
            calibrated = fc is not None and dryw is not None and fc > dryw
            peak = ps.get("w_peak") if ps.get("w_peak") is not None else fc
            dry = steering.relative_dryback(peak, w, dryw) if calibrated else None
            w_sat = self.saturation_weight(i)
            pct = pcts[i] if i < len(pcts) else None
            out.append({
                "index": i + 1,
                "name": names[i] if i < len(names) else f"Pot {i + 1}",
                "weight": w,
                "dryback_pct": round(dry, 1) if dry is not None else None,
                "runoff_today_pct": pct,
                "runoff_today_ml": round(self._pot_drain_day_ml(i), 1) if pct is not None else None,
                "field_capacity": fc,
                "dry_weight": dryw,
                "saturation_weight": round(w_sat, 0) if w_sat is not None else None,
                "calibrated": calibrated,
                "fc_measured": self._fc_measured(i),
                # Change since the pot was full for the first time, None before that
                "plant_g": round(self.plant_growth(i))
                if self.full_detection() and (ps.get("full_log") or ps.get("plant_base")) else None,
                "raw_weight": raws[i] if i < len(raws) else None,
                "empty_g": ps.get("empty_g"),
                "coco_g": ps.get("coco_g"),
                "perlite_g": ps.get("perlite_g"),
                "substrate_g": self.substrate_mass(i) or None,
                "on_scale": names[i] not in data["pots_off"] if i < len(names) else True,
                "full_today": bool(ps.get("full_day")) and ps.get("full_day") == self._day_state().key,
            })
        data["pots"] = out
        data["pot_count"] = len(out)
        data["runoff_slots"] = [
            {"index": i + 1, "name": n} for i, n in enumerate(self.runoff_names())
        ]
        vals = [p for p in pcts if p is not None]
        data["runoff_today_pct"] = round(median(vals), 1) if vals else None

    def _climate_sample(
        self, data: dict[str, Any], targets: dict[str, Any], light: bool, key: str
    ) -> None:
        """Count light samples with temp/RH/VPD in range (R26), per steering day."""
        cd = self.state.setdefault("climate_day", {"key": None, "ok": 0, "total": 0})
        if cd.get("key") != key:
            if cd.get("key") is not None:
                self.state.setdefault("rootzone", {})["climate_ok"] = rootzone.climate_in_range(
                    int(cd.get("ok", 0) or 0), int(cd.get("total", 0) or 0)
                )
            cd.update({"key": key, "ok": 0, "total": 0})
        if not light:
            return
        checks: list[bool] = []
        if data.get("vpd_status"):
            checks.append(data["vpd_status"] == "optimal")
        for value, band in ((data.get("temp"), targets.get("temp_day")),
                            (data.get("humidity"), targets.get("rh"))):
            if value is not None and band:
                checks.append(band[0] <= value <= band[1])
        if not checks:
            return
        cd["total"] = int(cd.get("total", 0) or 0) + 1
        if all(checks):
            cd["ok"] = int(cd.get("ok", 0) or 0) + 1

    def uses_athena(self) -> bool:
        return self.entry.data.get(CONF_NUTRIENT_PRESET) in ATHENA_PRESETS

    def ec_band(self, growth: steering.GrowthPhase) -> Any:
        """Runoff EC target as ratio to the feed: fixed (Athena) or a function of the feed EC."""
        if self.uses_athena():
            return rootzone.ratio_band(growth.phase, growth.flower_week)
        return functools.partial(rootzone.offset_band, growth.phase)

    def flush_needed(self, logs: list[dict[str, Any]], growth: steering.GrowthPhase) -> dict[str, Any]:
        """The one flush rule, for the sensor, the root zone and the runoff log."""
        return nutrients.flush_needed(
            logs, self.ec_band(growth),
            offset_flush=None if self.uses_athena() else rootzone.EC_OFFSET_FLUSH,
        )

    def _compute_rootzone(
        self,
        data: dict[str, Any],
        growth: steering.GrowthPhase,
        photoperiod: float,
        climate_targets: dict[str, Any],
    ) -> None:
        """Root zone estimate from the logs and the daily bias step (rootzone.py)."""
        now = dt_util.now()
        lights_on_at, lights_off_at = self._light_window(now, photoperiod)
        light = lights_on_at <= now < lights_off_at
        key = lights_on_at.date().isoformat()
        self._climate_sample(data, climate_targets, light, key)
        rz = self.state.setdefault("rootzone", {})
        band = self.ec_band(growth)
        logs = self._steering_logs()
        fills = self.state.get("tank_log") or []
        live = (self._float_state(CONF_SENSOR_EC), self._float_state(CONF_SENSOR_PH))
        pots = [
            p for p in (
                rootzone.estimate_pot(i + 1, logs, fills, now, band, live)
                for i in range(self.pot_count())
            ) if p is not None
        ]
        hist = self.state.get("runoff_history") or []
        base = self.steering_targets(growth, with_rootzone=False)
        trend = None
        if pots and base is not None:
            stamps = [ts for ts in (steering._ts(p.ts) for p in pots) if ts is not None]
            newest = self._plant_day(dt_util.as_local(max(stamps))) if stamps else ""
            since = [h.get("pct") for h in hist if str(h.get("date", "")) > newest]
            trend = rootzone.runoff_trend(since, base.runoff_min_pct, base.runoff_max_pct)
        summary = rootzone.summarize_rootzone(pots, band, trend)
        self._rz_summary = summary
        no_runoff = rootzone.days_without_runoff(
            [h.get("pct") for h in hist], data.get("runoff_today_pct")
        )
        # Bias: reset at a steering phase change, one step per steering day (R17)
        if rz.get("phase") != growth.phase:
            rz.update({
                "phase": growth.phase, "bias": 0,
                "reason": "phase_change" if rz.get("phase") else None,
            })
        if base is None:
            rz["bias"] = 0
        elif light and rz.get("day") != key:
            bias, reason = rootzone.next_bias(
                int(rz.get("bias", 0) or 0), summary, rz.get("climate_ok"), no_runoff
            )
            rz.update({"day": key, "bias": bias, "reason": reason})
        bias = int(rz.get("bias", 0) or 0)
        recs = rootzone.recommendations(
            summary, bias, rz.get("climate_ok"), no_runoff, rootzone.runoff_ph_band(growth.phase)
        )
        last_fill = fills[-1] if fills else None
        data["feed_ec"] = last_fill.get("ec") if last_fill else None
        data["feed_ph"] = last_fill.get("ph") if last_fill else None
        data["last_tank_fill"] = last_fill
        data["substrate_ec_estimate"] = summary.substrate_ec if summary else None
        data["substrate_ec_aged"] = summary.aged if summary else None
        data["substrate_ec_trend"] = summary.trend if summary else None
        data["substrate_ec_reference"] = rootzone.substrate_ec_reference(growth.phase)
        data["rootzone_pots"] = [asdict(p) for p in pots]
        data["ec_ratio"] = summary.ratio if summary else None
        data["ec_ratio_status"] = summary.ratio_status if summary else None
        feed = summary.feed_ec if summary else data["feed_ec"]
        data["ec_ratio_band"] = rootzone.band_at(band, feed)
        data["ec_offset_band"] = (
            rootzone.EC_OFFSET if not self.uses_athena() and data["ec_ratio_band"] else None
        )
        data["ec_delta"] = (
            round(summary.substrate_ec - summary.feed_ec, 2)
            if summary and summary.substrate_ec is not None and summary.feed_ec else None
        )
        data["runoff_ph_delta"] = summary.ph_delta if summary else None
        data["runoff_ph_delta_worst"] = summary.ph_delta_worst if summary else None
        data["runoff_ph_status"] = (
            ("too_wet" if summary.ph_wet_warning else "ok")
            if summary is not None and summary.ph_delta_worst is not None else None
        )
        data["runoff_ph_band"] = rootzone.runoff_ph_band(growth.phase)
        data["days_without_runoff"] = no_runoff
        data["steering_bias"] = rootzone.bias_label(bias)
        data["steering_bias_level"] = bias
        data["steering_bias_reason"] = rz.get("reason")
        data["climate_ok"] = rz.get("climate_ok")
        data["recommendation"] = recs[0]["key"] if recs else "ok"
        data["recommendations"] = recs

    def _dryback_status(
        self,
        data: dict[str, Any],
        growth: steering.GrowthPhase,
        photoperiod: float,
        targets: dict[str, Any],
    ) -> None:
        """Night dryback status (R3): neutral during the day without a P3 value.

        The live day dryback (P0-P2) is never compared with the P3 night band;
        the wilting safety is judged by the steering core (steering_status).
        """
        hist = self.state.get("p3_history") or []
        p3_last = hist[-1].get("dryback") if hist else None
        if data.get("dryback_pct") is None and p3_last is None:
            return
        tg = self.steering_targets(growth)
        band = (
            (tg.dryback_min, tg.dryback_max) if tg is not None
            else targets.get("dryback_p3")
        )
        now = dt_util.now()
        lights_on_at, lights_off_at = self._light_window(now, photoperiod)
        data["dryback_status"] = steering.night_dryback_status(
            p3_last,
            hist[-1].get("date") if hist else None,
            lights_on_at.date().isoformat(),
            lights_on_at <= now < lights_off_at,
            band,
        )

    def effective_targets(self) -> dict[str, Any]:
        """Targets for the panel: climate phase + steering dryback band."""
        growth = self.growth()
        base = dict(self.phase_targets(growth.climate_phase))
        tg = self.steering_targets(growth)
        if tg is not None:
            base["dryback_p3"] = (tg.dryback_min, tg.dryback_max)
            base["runoff_pct"] = (tg.runoff_min_pct, tg.runoff_max_pct)
        return base

    def _compute_steering(
        self,
        data: dict[str, Any],
        weight: float | None,
        photoperiod: float,
        growth: steering.GrowthPhase,
    ) -> None:
        """Run one step of the steering core and expose its state in ``data``."""
        now = dt_util.now()
        mode = steering.steering_mode(growth.phase)
        tg = self.steering_targets(growth)
        pot_ml = self.pot_ml()
        data["steering_phase"] = growth.phase
        data["climate_phase"] = growth.climate_phase
        data["flower_week"] = growth.flower_week
        data["steering_mode"] = mode.label if mode else None
        data["steering_ec_mode"] = mode.ec if mode else None
        data["steering_dryback_mode"] = mode.dryback if mode else None
        data["auto_irrigation"] = bool(self.state.get("auto_irrigation"))
        data["flow_ml_min"] = round(self.flow_ml_min(), 1)
        data["flow_learned_ml_min"] = self.state.get("flow_learned")
        data["flow_samples"] = int(self.state.get("flow_samples", 0) or 0)
        data["flow_configured_ml_min"] = self._safety_num(NUM_DRIPPER_FLOW, DEFAULT_DRIPPER_FLOW)
        w_sat = self.saturation_weight()
        data["saturation_weight"] = round(w_sat, 0) if w_sat is not None else None
        hist = self.state.get("p3_history") or []
        p3_last = hist[-1].get("dryback") if hist else None
        data["p3_dryback_last"] = p3_last
        data["p3_dryback_date"] = hist[-1].get("date") if hist else None
        # Runoff per day in % of the substrate volume (Athena S. 40), median
        # pot; set by _compute_pots
        data.setdefault("runoff_today_pct", None)
        if tg is not None:
            data["p2_trigger_pct"] = tg.p2_trigger_pct
            data["p2_shot_factor"] = tg.p2_shot_factor
            data["dryback_raised"] = tg.dryback_raised
            data["dryback_target_min"] = tg.dryback_min
            data["dryback_target_max"] = tg.dryback_max
            data["runoff_target_min_pct"] = tg.runoff_min_pct
            data["runoff_target_max_pct"] = tg.runoff_max_pct
            data["runoff_status"] = steering.band_status(
                data["runoff_today_pct"], tg.runoff_min_pct, tg.runoff_max_pct
            )

        pots = self._pots(weight)
        summary = steering.summarize_pots(pots, pot_ml) if pots else None
        if tg is None:
            data["steering_status"] = "inactive_phase"
            return
        if data.get("pause"):
            # Pause: no phase change and no shot until every pot is back
            day = self._day_state()
            data["steering_status"] = data["pause"]
            data["p_phase"] = day.phase
            data["last_shot_at"] = steering._ts(day.last_shot_at)
            data["last_shot_planned_at"] = steering._ts(day.planned_last_shot_at)
            return
        if not any(w is not None for w in (self._pot_weights() or [weight])):
            data["steering_status"] = "no_weight"
            self._backup_mode(data, photoperiod)
            return
        self.state.pop("no_weight_since", None)
        if summary is None:
            data["steering_status"] = "needs_calibration"
            return
        data["dryback_safety_pct"] = summary.safety_dryback

        lights_on_at, lights_off_at = self._light_window(now, photoperiod)
        light = lights_on_at <= now < lights_off_at
        key = lights_on_at.date().isoformat()
        day = self._day_state()
        rates = self.state.setdefault("rates", {"day": [], "night": [], "p0": []})
        night_h = max(0.0, 24.0 - photoperiod)
        fresh = timedelta(minutes=FRESH_TRANSITION_MIN)
        if light and day.key != key:
            # Lights-on: close the night (night rate), start a new day
            if (
                now - lights_on_at <= fresh
                and day.lights_off_dryback is not None
                and not day.emergency_since(lights_on_at - timedelta(hours=night_h))
            ):
                rates["night"] = steering.push_rate(rates.get("night"), steering.rate_pct_h(
                    day.lights_off_dryback, summary.day_dryback, night_h
                ))
            day = day.new_day(key)
            day.lights_on_dryback = summary.day_dryback
            day.lead_min = steering.plan_last_shot_lead(
                tg.dryback_target,
                steering.mean_rate(rates.get("day")),
                steering.mean_rate(rates.get("night")),
                steering.mean_rate(rates.get("p0")),
                night_h,
                tg.first_shot_delay_min / 60.0,
                photoperiod,
                day.lead_min,
                tg.first_shot_delay_min,
            )
            day.planned_last_shot_at = (
                lights_off_at - timedelta(minutes=day.lead_min)
            ).isoformat()
            for i in range(self.pot_count()):
                self._pot_state(i)["w_peak_target"] = None
        elif light and day.key == key:
            # Light window changed during the day (flower switch, new lights-on)
            moved = steering.replanned_last_shot(
                day.planned_last_shot_at, day.lead_min, lights_off_at
            )
            if moved is not None:
                day.planned_last_shot_at = moved
        elif not light and day.key == key and day.lights_off_dryback is None:
            # Lights-off: close the day (day rate from the last shot)
            day.lights_off_dryback = summary.day_dryback
            samples = list(day.day_rate_samples or [])
            last = steering._ts(day.last_shot_at)
            if now - lights_off_at <= fresh and last is not None and last >= lights_on_at:
                sample = steering.rate_pct_h(
                    0.0, summary.control_dryback, (now - last).total_seconds() / 3600
                )
                if sample is not None:
                    samples.append(round(sample, 3))
            day.day_rate_samples = samples
            if samples:
                rates["day"] = steering.push_rate(rates.get("day"), sum(samples) / len(samples))

        pump = self.entry.data.get(CONF_DEVICE_PUMP)
        pump_st = self.hass.states.get(pump) if pump else None
        busy = (
            self._auto_shot is not None
            or self._drain_pending is not None
            or self._test_running
            or (pump_st is not None and pump_st.state == "on")
        )
        busy = busy or self._scales_moving()
        decision = None
        if not busy:
            # Weights are settled: run one control step
            decision = steering.decide(
                now, lights_on_at, lights_off_at,
                replace(tg, emergency_only=True) if data.get("bucket_full") else tg,
                summary, day, pot_ml,
                steering.mean_rate(rates.get("day")),
                float(self.state.get("ema_transpiration") or 0.0),
            )
            day = steering.mark_phase(day, decision.phase, now)
            if decision.p1_done:
                day.peak_missed_ml = steering.peak_missed_ml(summary, day.p1_shots, pot_ml)
                weights = self._pot_weights() or [weight]
                for i, w in enumerate(weights):
                    if w is not None:
                        self._pot_state(i)["w_peak_target"] = w
            if decision.first_dryback_done:
                self.state["veg_first_dryback_pending"] = False
            if decision.reason == "catch_up_done":
                day.catch_up = False
            if decision.shot_ml > 0 and not self.flush_active():
                self._pending_shot = {"ml": decision.shot_ml, "kind": decision.kind}
            self._last_decision = decision
        elif not light:
            day = steering.mark_phase(day, "P3", now)
        self._set_day_state(day)

        d = decision or getattr(self, "_last_decision", None)
        data["p_phase"] = day.phase
        data["next_shot_at"] = d.next_shot_at if d else None
        data["last_shot_planned_at"] = steering._ts(day.planned_last_shot_at)
        data["last_shot_lead_min"] = day.lead_min
        data["last_shot_at"] = steering._ts(day.last_shot_at)
        data["p1_shots_today"] = day.p1_shots
        data["steering_reason"] = d.reason if d else None
        if d is not None and d.shot_ml > 0:
            data["shot_volume"] = round(d.shot_ml, 0)
        data["emergency_dryback"] = (
            replace(tg, emergency_only=True) if data.get("bucket_full") else tg
        ).wilting_dryback
        # With a full bucket the shot comes early on purpose: no wilting alarm for that
        if d is not None and d.wilting and (
            not data.get("bucket_full") or steering.is_wilting(tg, summary)
        ):
            status = "wilting"
        elif d is not None and d.wet:
            status = "substrate_wet"
        elif tg.first_dryback:
            status = "first_dryback"
        elif d is not None and d.reason == "saturated":
            status = "saturated"
        elif data["auto_irrigation"] and self._pots_flagged("no_water_day"):
            status = "shot_missing"
        elif data["auto_irrigation"] and self._pots_flagged("blocked_day"):
            status = "drain_blocked"
        elif day.peak_missed_ml and data["auto_irrigation"]:
            status = "peak_missed"
        else:
            status = "ok"
        data["steering_status"] = status
        data["dryback_rates"] = {
            k: steering.mean_rate(rates.get(k)) for k in ("day", "night", "p0")
        }

    # ------------------------------------------------------------------ #
    # Nutrient calculator, feed EC and flush (nutrients.py)
    # ------------------------------------------------------------------ #
    def tap_ec(self) -> float:
        return self._safety_num(NUM_TAP_WATER_EC, DEFAULT_TAP_WATER_EC)

    def tap_hardness(self) -> float | None:
        """Tap hardness in °dH; 0 means unknown (None)."""
        val = self._safety_num(NUM_TAP_HARDNESS, DEFAULT_TAP_HARDNESS)
        return val if val > 0 else None

    def final_flush_days(self) -> int:
        return int(self._safety_num(NUM_FINAL_FLUSH_DAYS, DEFAULT_FINAL_FLUSH_DAYS))

    def flush_volume_ml(self) -> float:
        """Flush solution one pot gets per flush: user value, else from the pot size."""
        return self._safety_num(NUM_FLUSH_VOLUME, nutrients.default_flush_ml(self.pot_ml()))

    def nutrient_stage(self) -> nutrients.StageInfo:
        """Calculator stage from the (stored) phase and the flower day."""
        return nutrients.nutrient_stage(
            self.phase,
            self._flower_day(),
            int(self._opt(CONF_FLOWER_DAYS, 63) or 63),
            self.final_flush_days(),
        )

    def ec_per_mlpl(self) -> tuple[float, int]:
        """EC per mL/L product, learned from tank fills with doses."""
        return nutrients.learn_ec_per_mlpl(self.state.get("tank_log") or [], self.tap_ec())

    def recipe_target_ec(self, stage: nutrients.StageInfo | None = None) -> float | None:
        """Feed EC of the recipe for the stage: tap EC + expected product EC."""
        stage = stage or self.nutrient_stage()
        return nutrients.recipe_ec(
            stage.stage, self.tap_ec(), self.tap_hardness(), stage.dose_pct or 1.0,
            self.ec_per_mlpl()[0],
        )

    def uses_calculator(self) -> bool:
        return self.entry.data.get(CONF_NUTRIENT_PRESET) in CALCULATOR_PRESETS

    def refill_volume(self, data: dict[str, Any] | None = None) -> tuple[float, str]:
        """Refill volume: tank volume - current reservoir litres, else the full tank."""
        tank = float(self._opt(CONF_TANK_VOLUME_L, DEFAULT_TANK_VOLUME_L) or DEFAULT_TANK_VOLUME_L)
        liters = (data if data is not None else (self.data or {})).get("reservoir_liters")
        if liters is not None:
            refill = round(max(0.0, tank - float(liters)), 1)
            if refill >= MIN_REFILL_L:
                return refill, "refill"
        return round(tank, 1), "tank"

    def calculate_mix(
        self,
        volume_l: float | None = None,
        target_ec: float | None = None,
        stage: str | None = None,
    ) -> dict[str, Any]:
        """Mix for the panel/service: stage, target EC and volume default to the current values."""
        info = self.nutrient_stage()
        if stage is not None and stage != info.stage:
            info = nutrients.StageInfo(stage, 1.0)
        if info.stage is None:
            raise ValueError("No feed in this phase (drying)")
        source = "input"
        if volume_l is None:
            volume_l, source = self.refill_volume()
        ec_per, samples = self.ec_per_mlpl()
        reason = "input"
        if target_ec is None and stage is None:
            fe = (self.data or {}).get("feed_ec_target") or {}
            target_ec, reason = fe.get("target_ec"), fe.get("reason") or "recipe"
            if reason in ("recipe", "final_flush"):
                target_ec = None  # recipe dose, no target mode
        elif target_ec is None:
            reason = "recipe"
        mix = nutrients.calculate_mix(
            volume_l, info.stage, self.tap_ec(), self.tap_hardness(),
            dose_pct=info.dose_pct or 1.0, target_ec=target_ec, ec_per_mlpl=ec_per,
        )
        mix.update({
            "target_reason": reason, "volume_source": source, "ec_samples": samples,
        })
        return mix

    def _compute_nutrients(self, data: dict[str, Any], growth: steering.GrowthPhase) -> None:
        """Calculator sensors, feed EC target, flush recommendation (after the root zone)."""
        info = self.nutrient_stage()
        ec_per, samples = self.ec_per_mlpl()
        logs = self._steering_logs()
        fills = self.state.get("tank_log") or []
        band = self.ec_band(growth)
        recipe = self.recipe_target_ec(info)
        data["nutrient_stage"] = info.stage
        data["nutrient_dose_default"] = info.dose_pct
        data["days_to_final_flush"] = info.days_to_final_flush
        data["ec_per_mlpl"] = ec_per
        data["ec_per_mlpl_samples"] = samples
        data["recipe_target_ec"] = recipe
        recs = data.get("recommendations") or []
        fe = nutrients.recommend_feed_ec(
            [r["key"] for r in recs], logs, band, fills[-1] if fills else None, info, recipe,
        )
        data["feed_ec_target"] = fe
        need = self.flush_needed(logs, growth)
        data["flush_needed"] = need
        if need["needed"] and not any(r["key"] == "flush" for r in recs):
            recs.insert(0, {
                "key": "flush", "params": {"reason": need["reason"]},
                "text": "Flush recommended: " + (
                    "runoff EC far above the target on 2 logs"
                    if need["reason"] == "ec_ratio_high"
                    else "runoff pH outside 5.3-6.8 on 2 logs"),
            })
            data["recommendations"] = recs
            data["recommendation"] = "flush"
        if info.stage is None:
            data["mix"] = None
        else:
            vol, source = self.refill_volume(data)
            target = fe.get("target_ec") if fe.get("reason") not in ("recipe", "final_flush") else None
            mix = nutrients.calculate_mix(
                vol, info.stage, self.tap_ec(), self.tap_hardness(),
                dose_pct=info.dose_pct or 1.0, target_ec=target, ec_per_mlpl=ec_per,
            )
            mix.update({"target_reason": fe.get("reason"), "volume_source": source,
                        "ec_samples": samples})
            data["mix"] = mix
        feed = data.get("feed_ec") if data.get("feed_ec") is not None else fe.get("target_ec")
        data["flush_recipe"] = nutrients.flush_recipe(
            feed, self.tap_ec(), self.tap_hardness(),
            info.stage or nutrients.STAGE_BLOOM, self._flush_volume_l(), ec_per,
            self.pot_ml(),
        )
        data["flush_recipe"]["recommended_ml"] = self._flush_recommended_ml(data)

    def _flush_volume_l(self) -> float:
        """Litres to mix: the set flush volume for all plants plus the reserve."""
        plants = max(1, int(self._opt(CONF_PLANT_COUNT, DEFAULT_PLANT_COUNT) or 1))
        return math.ceil(plants * self.flush_volume_ml() / 100.0) / 10.0 + FLUSH_RESERVE_L

    def _flush_recommended_ml(self, data: dict[str, Any]) -> int:
        """Volume per pot that refills it and reaches the runoff target, in steps of 50 mL."""
        fc, weight = self._pot_cal(0)[0], data.get("weight")
        deficit = max(0.0, fc - weight) if fc and weight else 0.0
        need = nutrients.flush_target_ml(self.pot_ml()) + deficit
        return math.ceil(need / 50.0) * 50

    def _steering_logs(self, *extra: dict[str, Any]) -> list[dict[str, Any]]:
        """Runoff logs since the last flush (all without one), plus ``extra``."""
        return nutrients.logs_after_flush(
            [*(self.state.get("runoff_log") or []), *extra], self.state.get("flush_check")
        )

    def _start_flush_check(self, fl: dict[str, Any]) -> None:
        """Ask for the runoff after a flush that gave at least half of its volume."""
        if float(fl.get("applied_ml") or 0) < 0.5 * float(fl.get("target_ml") or 0):
            return
        now = dt_util.now()
        self.state["flush_check"] = {
            "ended_at": now.isoformat(),
            "next_from": (self._light_window(now)[0] + timedelta(days=1)).isoformat(),
            "flush_ec": fl.get("target_ec"),
            "reminded": False,
        }

    def _compute_flush_check(self, data: dict[str, Any]) -> None:
        """Follow-up of the last flush for the panel, with one push on the next day."""
        check = self.state.get("flush_check")
        tank = data.get("ec") if data.get("ec") is not None else data.get("feed_ec")
        goals = [
            v for v in ((data.get("feed_ec_target") or {}).get("target_ec"),
                        data.get("recipe_target_ec")) if v is not None
        ]
        data["flush_check"] = res = nutrients.flush_check(
            check, self.state.get("runoff_log") or [], dt_util.now(), tank,
            min(goals) if goals else None, rootzone.EC_OFFSET[1],
        )
        if (
            res and res["step"] == "measure_next" and not check.get("reminded")
            and data.get("p_phase") == "P2"
        ):
            check["reminded"] = True
            lang = self._lang()
            self._notify(
                push_texts.text("flush_check", lang),
                title=push_texts.text("flush_check_title", lang, grow=self.entry.title),
                notification_id=f"pg_flush_check_{self.entry.entry_id}",
            )

    def _flush_state(self) -> dict[str, Any]:
        return self.state.setdefault("flush", {"active": False, "status": "idle"})

    def flush_active(self) -> bool:
        """The flush shots run (not while the pump is being moved)."""
        return bool(self._flush_state().get("active"))

    def flush_waiting(self) -> str | None:
        """``wait_pump`` / ``wait_tank`` while the pump has to be moved by hand."""
        status = self._flush_state().get("status")
        return status if status in FLUSH_WAITING else None

    def _flush_check(self) -> None:
        """Raise ValueError when a flush cannot run now."""
        if not self.entry.data.get(CONF_DEVICE_PUMP):
            raise ValueError("No pump mapped")
        if not self.entry.data.get(CONF_SENSOR_WEIGHT):
            raise ValueError("Flush needs a pot load cell (runoff = shot - weight gain)")
        now = dt_util.now()
        on_at, off_at = self._light_window(now)
        if not on_at <= now < off_at:
            raise ValueError("Flush only during lights-on")
        if self.flush_volume_ml() <= 0:
            raise ValueError("Set the flush volume per pot first")
        locks = [
            r for r in (self.data or {}).get("irrigation_lock_reasons") or []
            if r not in FLUSH_EXEMPT_LOCKS and r != "flush_pump"
        ]
        if locks:
            raise ValueError("Irrigation is locked: " + ", ".join(locks))

    async def async_start_flush(self) -> None:
        """Step 1: pause the irrigation until the pump stands in the flush solution."""
        if self.flush_active() or self.flush_waiting():
            raise ValueError("A flush is already in progress")
        self._flush_check()
        self.state["flush"] = {"active": False, "started_at": None, "shots": 0}
        self._flush_wait("wait_pump")
        await self._async_pump_off()
        await self.async_save_state()
        await self.async_request_refresh()

    def _flush_wait(self, status: str) -> None:
        """Pause until the user confirms the new place of the pump."""
        now = dt_util.utcnow().isoformat()
        self._flush_state().update(
            active=False, status=status, waiting_since=now, reminded_at=now
        )
        self._pending_shot = None
        self._sync_flush_lock()

    def _sync_flush_lock(self) -> None:
        """Apply the new step at once: the pump guard reads the last update."""
        if not self.data:
            return
        reasons = [
            r for r in self.data.get("irrigation_lock_reasons") or [] if r != "flush_pump"
        ]
        if self.flush_waiting():
            reasons.append("flush_pump")
        blocking = [
            r for r in reasons if not (self.flush_active() and r in FLUSH_EXEMPT_LOCKS)
        ]
        self.data["irrigation_lock_reasons"] = reasons
        self.data["irrigation_locked"] = bool(blocking)

    async def async_confirm_flush(self) -> None:
        """The pump was moved: run the flush, or go back to the normal plan."""
        waiting = self.flush_waiting()
        if waiting == "wait_pump":
            self._flush_check()
            self._flush_begin()
        elif waiting == "wait_tank":
            self._flush_finish(self._flush_state().get("result") or "complete")
        else:
            return
        pn_async_dismiss(self.hass, self._flush_note_id())
        self._sync_flush_lock()
        await self.async_save_state()
        await self.async_request_refresh()

    def _flush_note_id(self) -> str:
        return f"pg_flush_{self.entry.entry_id}"

    def _flush_finish(self, status: str) -> None:
        """The pump is back in the tank: normal irrigation from the flushed pot on."""
        self._flush_state().update(active=False, status=status, waiting_since=None)
        if self._flush_state().get("shots"):
            self._flush_refilled()
        self._after_pause()

    def _flush_refilled(self) -> None:
        """A pot P1 left too dry is full now: P2 holds the new weight, up to FC."""
        for i in range(self.pot_count()):
            ps, fc = self._pot_state(i), self._pot_cal(i)[0]
            target, peak = ps.get("w_peak_target"), ps.get("w_peak")
            if target is not None and peak is not None and fc is not None:
                ps["w_peak_target"] = max(target, min(peak, float(fc)))
        day = self._day_state()
        pots = self._pots()
        if day.peak_missed_ml and pots:
            day.peak_missed_ml = steering.peak_missed_ml(
                steering.summarize_pots(pots, self.pot_ml()), day.p1_shots, self.pot_ml()
            )
            self._set_day_state(day)

    def _flush_remind(self) -> None:
        """Push every 30 minutes while the irrigation waits for the pump."""
        waiting = self.flush_waiting()
        if not waiting:
            return
        fl = self._flush_state()
        last = steering._ts(fl.get("reminded_at"))
        now = dt_util.utcnow()
        if last is not None and now - last < timedelta(minutes=FLUSH_REMIND_MIN):
            return
        fl["reminded_at"] = now.isoformat()
        self._flush_notify(waiting)

    def _flush_notify(self, waiting: str) -> None:
        key = "flush_wait_tank" if waiting == "wait_tank" else "flush_wait_pump"
        lang = self._lang()
        self._notify(
            push_texts.text(key, lang),
            title=push_texts.text(f"{key}_title", lang, grow=self.entry.title),
            notification_id=self._flush_note_id(),
        )

    def _flush_begin(self) -> None:
        """Step 2: the pump stands in the flush solution, the shots start."""
        now = dt_util.now()
        recipe = (self.data or {}).get("flush_recipe") or {}
        self.state["flush"] = {
            "active": True,
            "status": "running",
            "started_at": now.isoformat(),
            "ended_at": None,
            "shots": 0,
            "applied_ml": 0.0,
            "last_shot_at": None,
            "runoff_ml": [0.0] * self.pot_count(),
            "target_ml": self.flush_volume_ml(),
            "target_ec": recipe.get("target_ec"),
        }
        target_ml = round(self.state["flush"]["target_ml"])
        self._grow_log_event(
            "flush", f"Flush started ({target_ml} mL per pot)",
            "flush_begun", {"ml": target_ml},
        )

    async def async_stop_flush(self, status: str = "stopped") -> None:
        """End the flush (user stop or an end condition), log it and wait for the pump.

        Before the first shot this cancels the flush: the pump is still in the tank.
        """
        fl = self._flush_state()
        if self.flush_waiting() == "wait_pump":
            self._flush_finish("cancelled")
            pn_async_dismiss(self.hass, self._flush_note_id())
            self._sync_flush_lock()
            await self.async_save_state()
            await self.async_request_refresh()
            return
        if not fl.get("active"):
            return
        fl.update(result=status, ended_at=dt_util.now().isoformat())
        self._start_flush_check(fl)
        self._flush_wait("wait_tank")
        if self._pending_shot and self._pending_shot.get("kind") == "flush":
            self._pending_shot = None
        if self._auto_shot is not None and self._auto_shot.get("kind") == "flush":
            pump = self.entry.data.get(CONF_DEVICE_PUMP)
            if self._auto_off_cancel is not None:
                self._auto_off_cancel()
                self._auto_off_cancel = None
            if pump:
                await self._set_device(pump, False)
        runoff = ", ".join(f"{float(v or 0):.0f}" for v in fl.get("runoff_ml") or [])
        self._grow_log_event(
            "flush", f"Flush ended ({status}): {int(fl.get('shots', 0))} shots, "
            f"runoff per pot {runoff} mL",
            "flush_ended",
            {"status": status, "shots": int(fl.get("shots", 0)), "ml": runoff},
        )
        self._flush_notify("wait_tank")
        await self.async_save_state()
        await self.async_request_refresh()

    async def _async_flush_step(self, data: dict[str, Any]) -> None:
        """One flush control step: queue a flush shot or end the flush."""
        fl = self._flush_state()
        if not fl.get("active"):
            return
        now = dt_util.now()
        on_at, off_at = self._light_window(now)
        pump = self.entry.data.get(CONF_DEVICE_PUMP)
        pump_st = self.hass.states.get(pump) if pump else None
        busy = (
            self._auto_shot is not None
            or self._drain_pending is not None
            or self._test_running
            or pump_st is None
            or pump_st.state != "off"
        )
        step = nutrients.flush_step(
            now, on_at <= now < off_at, bool(data.get("irrigation_locked")), busy,
            float(fl.get("applied_ml") or 0), float(fl.get("target_ml") or 0),
            fl.get("last_shot_at"), int(fl.get("shots", 0)),
            # the pump cannot run shorter than one second
            min_ml=max(5.0, self.flow_ml_min() / 60.0),
        )
        if step.action == "done":
            await self.async_stop_flush(step.reason)
        elif step.action == "shot":
            self._pending_shot = {
                "ml": min(
                    steering.pct_to_ml(steering.MAX_SHOT_PCT, self.pot_ml()),
                    float(fl.get("target_ml") or 0) - float(fl.get("applied_ml") or 0),
                ),
                "kind": "flush",
            }

    def _light_status(self, photoperiod: float) -> dict[str, Any]:
        """Light on/off, elapsed %, remaining time, on/off time."""
        lights_on = self.lights_on()
        try:
            p = [int(x) for x in str(lights_on).split(":")]
            on_min = p[0] * 60 + (p[1] if len(p) > 1 else 0)
        except (ValueError, TypeError):
            on_min = 6 * 60
        photo_min = int(photoperiod * 60)
        off_min = (on_min + photo_min) % (24 * 60)
        now = dt_util.now()
        now_min = now.hour * 60 + now.minute
        elapsed = (now_min - on_min) % (24 * 60)

        def _hhmm(m: int) -> str:
            return f"{(m // 60) % 24:02d}:{m % 60:02d}"

        out: dict[str, Any] = {
            "lights_on_time": _hhmm(on_min),
            "lights_off_time": _hhmm(off_min),
        }
        if photo_min <= 0:
            out.update(light_on=False, light_elapsed_pct=0, light_remaining_min=0)
            return out
        if elapsed < photo_min:
            out["light_on"] = True
            out["light_elapsed_pct"] = round(elapsed / photo_min * 100, 1)
            out["light_elapsed_min"] = elapsed
            out["light_remaining_min"] = photo_min - elapsed
        else:
            out["light_on"] = False
            out["light_elapsed_pct"] = 0.0
            out["light_elapsed_min"] = 0
            out["light_remaining_min"] = (24 * 60) - elapsed  # until next lights-on
        return out

    def _shot_settling(self) -> bool:
        """Pump running or runoff still dripping: weight changes are not transpiration."""
        return self._pump_on_since is not None or self._drain_pending is not None

    def _drying_rate(
        self, value: float, last_key: str, ts_key: str, ema_key: str,
        handled_above: float | None = None,
    ) -> float | None:
        """Smoothed loss per hour of a value that dries down (None before the first sample).

        Sampled every RATE_WINDOW_MIN minutes. Between two 30 s cycles a pot loses
        about 1 g, less than the noise of a load cell; with gains cut off to 0 that
        noise adds up to a rate far too high.
        """
        now = dt_util.utcnow()
        prev = self.state.get(ema_key)
        last = self.state.get(last_key)
        try:
            minutes = (now - datetime.fromisoformat(self.state[ts_key])).total_seconds() / 60.0
        except (KeyError, TypeError, ValueError):
            minutes = None
        settling = self._shot_settling()
        if last is not None and minutes is not None and not settling and 0 <= minutes < RATE_WINDOW_MIN:
            return prev
        self.state[last_key] = value
        self.state[ts_key] = now.isoformat()
        if settling or last is None or minutes is None or not 0 < minutes <= 60:
            return prev  # shot, first sample, gap or restart: only a new start point
        rate = max(0.0, (last - value) / (minutes / 60.0))  # gains = watering by hand
        skipped = int(self.state.get(f"{ema_key}_skipped") or 0)
        if handled_above is not None and prev is not None and skipped < 2 and (
            rate > 3 * prev + handled_above
        ):
            # Somebody touched the pot; a real change shows again in the next windows
            self.state[f"{ema_key}_skipped"] = skipped + 1
            return prev
        self.state[f"{ema_key}_skipped"] = 0
        ema = rate if prev is None else 0.3 * rate + 0.7 * prev
        self.state[ema_key] = ema
        return ema

    def _update_transpiration(
        self,
        weight: float,
        data: dict[str, Any],
        fc: float | None,
        dryw: float | None,
        peak: float | None,
        trough: float | None,
    ) -> None:
        """Transpiration (g/h) + dryback rate (%/h) from weight change."""
        ema = self._drying_rate(
            weight, "last_weight", "last_weight_ts", "ema_transpiration", HANDLED_G_H
        )
        if ema is None:
            return
        data["transpiration_rate"] = round(ema, 1)

        # Dryback-Rate %/h relativ zur Spanne
        span = None
        if fc is not None and dryw is not None and fc > dryw:
            span = fc - dryw
        elif peak is not None and trough is not None and peak > trough:
            span = peak - trough
        if span and data.get("dryback_source") != "vwc":
            data["dryback_rate"] = round(ema / span * 100.0, 2)

    def _update_vwc_rate(self, vwc: float, peak: float, data: dict[str, Any]) -> None:
        """VWC dryback rate (% of the peak per hour, like the dryback)."""
        ema = self._drying_rate(vwc, "last_vwc", "last_vwc_ts", "ema_vwc_rate")
        if ema is not None and peak > 0:
            data["dryback_rate"] = round(ema / peak * 100.0, 2)

    # ------------------------------------------------------------------ #
    # Energy integration
    # ------------------------------------------------------------------ #
    def _energy_days(self) -> float:
        """Days with power metering, today only as far as it went (at least 1)."""
        now = dt_util.now()
        since = steering._ts(self.state.get("energy_since_ts"))
        if since is None:
            try:
                day = date.fromisoformat(str(self.state.get("energy_since")))
            except ValueError:
                return float(max(1, self._day_total()))
            since = dt_util.start_of_local_day(day)
        return max(1.0, (now - since).total_seconds() / 86400.0)

    def _energy_today(self) -> dict[str, Any]:
        """Consumption of the local calendar day, a new day starts at 0."""
        day = dt_util.now().date().isoformat()
        today = self.state.get("energy_today")
        if not today or today.get("date") != day:
            today = self.state["energy_today"] = {"date": day, "kwh": 0.0}
        return today

    def _accumulate_energy(self) -> None:
        power_entities = self.entry.data.get(CONF_POWER_ENTITIES) or []
        if isinstance(power_entities, str):
            power_entities = [power_entities]
        now = dt_util.utcnow()
        last_ts = self.state.get("last_energy_ts")
        last = datetime.fromisoformat(last_ts) if last_ts else None
        dt_hours = (now - last).total_seconds() / 3600 if last else 0.0
        self.state["last_energy_ts"] = now.isoformat()

        if dt_hours <= 0 or dt_hours > 1:  # Lücke ignorieren (Neustart etc.)
            return
        if power_entities and not self.state.get("energy_since"):
            # Meters mapped later: the cost per day counts from here. Grows that
            # already have consumption were measured from the start.
            if not self.state["energy_kwh"]:
                self.state["energy_since_ts"] = now.isoformat()
            self.state["energy_since"] = (
                self.entry.data.get(CONF_START_DATE) if self.state["energy_kwh"] else None
            ) or dt_util.now().date().isoformat()
        today = self._energy_today()
        for ent in power_entities:
            st = self.hass.states.get(ent)
            if st is None or st.state in ("unknown", "unavailable", ""):
                continue
            try:
                watts = float(st.state)
            except (ValueError, TypeError):
                continue
            prev = self.state["energy_kwh"].get(ent, 0.0)
            self.state["energy_kwh"][ent] = prev + watts / 1000.0 * dt_hours
            today["kwh"] += watts / 1000.0 * dt_hours

    # ------------------------------------------------------------------ #
    # Main update
    # ------------------------------------------------------------------ #
    async def _async_update_data(self) -> dict[str, Any]:
        await self._async_check_pump()
        try:
            data = await self._compute_data()
        except Exception as err:  # noqa: BLE001
            raise UpdateFailed(f"Precision Grow update failed: {err}") from err
        await self._async_pause_off_scale(data)
        await self._async_auto_irrigate(data)
        await self._async_apply_climate(data)
        await self._async_apply_light(data)
        # Per-cycle state mutations (energy accumulation, dryback peak/trough,
        # transpiration series, daily diary snapshot) are persisted debounced.
        self._schedule_state_save()
        self._start_diary_files()
        return data

    async def _compute_data(self) -> dict[str, Any]:
        data: dict[str, Any] = {}
        self._auto_advance_phase()
        self._auto_follow_phase()
        phase = self.state["phase"]
        growth = self.growth()
        # Climate targets follow the climate phase (bulk already from flower W4)
        targets = self.phase_targets(growth.climate_phase)

        temp = self._float_state(CONF_SENSOR_TEMP)
        rh = self._float_state(CONF_SENSOR_HUMIDITY)
        self._track_pots()
        weight = (self._pot_weights() or [None])[0]  # pot + water, without the plant
        pause, off = self._pause()
        if pause:
            self.state.setdefault("pots_off_since", dt_util.utcnow().isoformat())
        else:
            self.state.pop("pots_off_since", None)
        reservoir = self._float_state(CONF_SENSOR_RESERVOIR)
        co2 = self._float_state(CONF_SENSOR_CO2)
        ppfd, ppfd_source = self._resolve_ppfd()
        ec = self._float_state(CONF_SENSOR_EC)
        ph = self._float_state(CONF_SENSOR_PH)
        water_temp = self._float_state(CONF_SENSOR_WATER_TEMP)

        leaf_offset = float(self._opt(CONF_LEAF_OFFSET, DEFAULT_LEAF_OFFSET))
        photoperiod = self.effective_photoperiod(phase)
        lights_on_at, lights_off_at = self._light_window(dt_util.now(), photoperiod)
        light_on = lights_on_at <= dt_util.now() < lights_off_at

        # --- Climate ---
        if temp is not None and rh is not None:
            vpd = calculate_vpd(temp, rh)
            lvpd = calculate_lvpd(temp, rh, leaf_offset)
            data["vpd"] = round(vpd, 2)
            data["lvpd"] = round(lvpd, 2)
            data["vpd_status"] = status_in_range(vpd, *targets["vpd"])
        data["temp"] = temp
        data["humidity"] = rh
        data["co2"] = co2
        co2_target = targets.get("co2")
        data["co2_target"] = list(co2_target) if co2_target else None
        data["co2_enriched"] = bool(self.entry.data.get(CONF_DEVICE_CO2_VALVE))
        if co2 is not None and co2_target:
            # R31, Athena S. 117: stretch/bulk 1200-1500, finish 500-800, veg/clone unrated
            status = status_in_range(co2, *co2_target)
            # The band is an enrichment target: without a CO2 valve or with the
            # lights off a normal CO2 level is not a fault.
            if status != STATUS_LOW or (data["co2_enriched"] and light_on):
                data["co2_status"] = status

        # --- DLI ---
        lo = calculate_dli(targets["ppfd"][0], photoperiod)
        hi = calculate_dli(targets["ppfd"][1], photoperiod)
        data["dli_target_min"] = round(lo, 1)
        data["dli_target_max"] = round(hi, 1)
        if ppfd is not None:
            meter = self._update_dli_meter(ppfd, lights_on_at.date().isoformat(), light_on)
            data["dli"] = round(meter["mol"], 2)
            data["dli_pct"] = round(min(100.0, meter["mol"] / hi * 100), 0) if hi > 0 else 0
            projected = dli.dli_projected(meter, photoperiod)
            if projected is not None:
                data["dli_projected"] = round(projected, 1)
                data["dli_status"] = status_in_range(projected, lo, hi)
        data["ppfd"] = ppfd
        data["ppfd_source"] = ppfd_source
        data["brightness_pct"] = self._brightness_pct()
        data["brightness_target"] = PHASE_BRIGHTNESS.get(phase)

        data["pause"] = pause
        data["pots_off"] = off
        data["plant_work"] = bool(self.state.get("work"))
        self._repot_remind()
        bucket_l = self._safety_num(NUM_BUCKET_L, 0.0)
        bucket_ml = float(self.state.get("bucket_ml") or 0.0)
        data["bucket_l"] = round(bucket_ml / 1000.0, 1)
        data["bucket_pct"] = round(bucket_ml / (bucket_l * 10.0), 0) if bucket_l > 0 else None
        bucket_entity = self.entry.data.get(CONF_SENSOR_BUCKET_FULL)
        bucket_st = self.hass.states.get(bucket_entity) if bucket_entity else None
        data["bucket_full"] = (bucket_st is not None and bucket_st.state == "on") or (
            data["bucket_pct"] is not None and data["bucket_pct"] >= BUCKET_FULL_PCT
        )
        self._bucket_push(data)
        data["plant_weight"] = round(self.plant_growth(0)) if self.pot_configs() else None

        # --- Substrate VWC/EC (preferred dryback source when mapped) ---
        vwc = self._float_state(CONF_SENSOR_VWC)
        if vwc is not None:
            data["vwc"] = round(vwc, 1)
            # Peak = highest VWC since the last shot (reset at every pump start),
            # so the night dryback runs across midnight (Athena S. 35/S. 39).
            if self.state.get("vwc_peak") is None or vwc > self.state["vwc_peak"]:
                self.state["vwc_peak"] = vwc
            if self.state.get("vwc_trough") is None or vwc < self.state["vwc_trough"]:
                self.state["vwc_trough"] = vwc
            peak_vwc = self.state["vwc_peak"] or vwc
            # Athena S. 39: dryback is RELATIVE to the peak, not VWC points.
            data["dryback_pct"] = round(
                max(0.0, (peak_vwc - vwc) / peak_vwc * 100.0) if peak_vwc > 0 else 0.0, 1
            )
            data["dryback_source"] = "vwc"
            self._update_vwc_rate(vwc, peak_vwc, data)
            sub_ec = self._float_state(CONF_SENSOR_SUBSTRATE_EC)
            if sub_ec is not None:
                sub_temp = self._float_state(CONF_SENSOR_SUBSTRATE_TEMP)
                if sub_temp is None:
                    sub_temp = temp if temp is not None else 25.0
                data["substrate_ec"] = round(sub_ec, 2)
                data["substrate_temp"] = sub_temp
                data["pore_ec"] = calculate_pore_ec(sub_ec, vwc, sub_temp)

        # --- Dryback / weight / transpiration ---
        if weight is not None:
            today = dt_util.now().date().isoformat()
            if self.state.get("peak_day") != today:
                # Neuer Tag -> Peak/Trough resetten
                self.state["peak_day"] = today
                self.state["peak_weight"] = weight
                self.state["trough_weight"] = weight
            else:
                if self.state["peak_weight"] is None or weight > self.state["peak_weight"]:
                    self.state["peak_weight"] = weight
                if self.state["trough_weight"] is None or weight < self.state["trough_weight"]:
                    self.state["trough_weight"] = weight

            peak = self.state["peak_weight"]
            trough = self.state["trough_weight"]
            data["weight"] = weight

            # Calibrated FC + dry weight: relative dryback vs. the weight after
            # the last shot (Athena S. 39, plan); else the daily span fallback.
            fc, dryw = self._pot_cal(0)
            pots = self._pots(weight)
            summary = steering.summarize_pots(pots, self.pot_ml()) if pots else None
            if summary is not None:
                dryback = summary.control_dryback
            else:
                dryback = calculate_dryback(weight, peak, trough)
            if data.get("dryback_source") != "vwc":
                data["dryback_pct"] = round(dryback, 1)
                data["dryback_source"] = "weight"

            # Transpiration (g/h) + dryback rate (%/h) from weight time series
            self._update_transpiration(weight, data, fc, dryw, peak, trough)

        # Shot volume: P1 shot (3 % of the substrate, Athena S. 36); the
        # steering core overrides it with the shot it actually plans.
        data["shot_volume"] = round(
            steering.pct_to_ml(steering.P1_SHOT_PCT, self.pot_ml()), 0
        )

        # --- Pots and root zone (logs -> bias for the steering core) ---
        self._compute_pots(data)
        self._compute_rootzone(data, growth, photoperiod, targets)

        # --- Steering core (P0-P3 state machine, targets, shot decision) ---
        self._compute_steering(data, weight, photoperiod, growth)

        # --- Dryback status: the P3 band judges only the night dryback ---
        self._dryback_status(data, growth, photoperiod, targets)

        # --- P-phase fallback (time of day) without calibrated weights ---
        if data.get("p_phase") is None:
            data["p_phase"] = self._p_phase(photoperiod)

        # --- Light status / progress ---
        data.update(self._light_status(photoperiod))

        # --- Runoff targets (mL) from pot size ---
        data["shot_volume_1pct"] = self._shot_volume_1pct()
        pot_ml = float(self._opt(CONF_CONTAINER_SIZE_ML, 3000) or 3000)
        data["runoff_target_veg"] = (
            round(pot_ml * RUNOFF_TARGET_VEG_PCT[0] / 100.0),
            round(pot_ml * RUNOFF_TARGET_VEG_PCT[1] / 100.0),
        )
        data["runoff_target_gen"] = (
            round(pot_ml * RUNOFF_TARGET_GEN_PCT[0] / 100.0),
            round(pot_ml * RUNOFF_TARGET_GEN_PCT[1] / 100.0),
        )

        # --- Reservoir (ultrasonic/ToF distance -> % -> L, or direct %) ---
        if reservoir is not None:
            d_empty = self.state.get("res_dist_empty")
            d_full = self.state.get("res_dist_full")
            if d_empty is not None and d_full is not None:
                pct = reservoir_pct_from_distance(reservoir, d_empty, d_full)
            else:
                pct = reservoir  # source already provides %
            if pct is not None:
                tank_l = float(self._opt(CONF_TANK_VOLUME_L, DEFAULT_TANK_VOLUME_L))
                data["reservoir_pct"] = round(pct, 1)
                data["reservoir_liters"] = round(pct / 100.0 * tank_l, 1)
                if self._reservoir_locked(pct):
                    data["reservoir_status"] = "critical"
                elif pct < RESERVOIR_LOW_PCT:
                    data["reservoir_status"] = "low"
                else:
                    data["reservoir_status"] = "ok"

        # --- Nutrient calculator, feed EC target, flush recommendation ---
        self._compute_nutrients(data, growth)

        # --- Nutrients (live) ---
        data["ec"] = ec
        data["ph"] = ph
        data["water_temp"] = water_temp

        # --- Growth ---
        data["phase"] = phase
        data["day_total"] = self._day_total()
        data["day_in_phase"] = self._day_in_phase()
        data["week_in_phase"] = (data["day_in_phase"] - 1) // 7 + 1 if data["day_in_phase"] else 0

        # Flower switch reminder (regular plants only)
        data["flower_switch_due"] = self._flower_switch_due()
        data["veg_days_effective"] = self.effective_veg_days()

        # Phase-switch reminder (harvest due, drying done)
        due, to_phase, reason = self._phase_switch_info()
        data["phase_switch_due"] = due
        data["phase_switch_to"] = to_phase
        data["phase_switch_reason"] = reason

        # Flower day + next training/harvest event
        flower_day = self._flower_day()
        data["flower_day"] = flower_day
        if flower_day is not None:
            flower_days_total = int(self._opt(CONF_FLOWER_DAYS, 63) or 63)
            evt = next_training_event(
                flower_day, flower_days_total, self.final_flush_days()
            )
            if evt:
                data["next_training_event"] = evt["event"]
                data["next_training_in_days"] = evt["in_days"]

        # --- Energy / cost ---
        self._accumulate_energy()
        total_kwh = sum(self.state["energy_kwh"].values())
        price = float(self._opt(CONF_POWER_PRICE, DEFAULT_POWER_PRICE))
        data["energy_total_kwh"] = round(total_kwh, 3)
        data["energy_cost_eur"] = round(total_kwh * price, 2)
        today_kwh = self._energy_today()["kwh"]
        data["energy_today_kwh"] = round(today_kwh, 3)
        data["energy_today_cost_eur"] = round(today_kwh * price, 2)
        data["daily_cost_eur"] = round(total_kwh * price / self._energy_days(), 2)
        data["energy_by_device"] = {
            k: round(v, 3) for k, v in self.state["energy_kwh"].items()
        }

        # --- Irrigation safety layer ---
        self._reset_irrigation_day()
        lock_reasons = self._irrigation_lock_reasons(data)
        blocking = lock_reasons
        if self.flush_active():
            # A flush saturates the pot on purpose (the set volume ends it instead)
            blocking = [r for r in lock_reasons if r not in FLUSH_EXEMPT_LOCKS]
        data["irrigation_enabled"] = bool(self.state.get("irrigation_enabled", True))
        data["irrigation_locked"] = bool(blocking)
        data["irrigation_lock_reasons"] = lock_reasons
        data["irrigation_shots_today"] = int(self.state.get("irrigation_shots", 0))
        last_drain = self.state.get("last_drain") or {}
        drain_shot_day = float(self.state.get("drain_shot_day_ml", 0) or 0)
        drain_day = float(self.state.get("drain_day_ml", 0) or 0)
        data["last_drain"] = last_drain or None
        data["drain_last_ml"] = last_drain.get("drain_ml")
        data["drain_last_pct"] = last_drain.get("drain_pct")
        data["drain_today_ml"] = round(drain_day, 1) if drain_shot_day > 0 else None
        data["drain_today_pct"] = (
            round(drain_day / drain_shot_day * 100.0, 1) if drain_shot_day > 0 else None
        )
        data["irrigation_runtime_today_min"] = round(
            float(self.state.get("irrigation_runtime_s", 0) or 0) / 60.0, 1
        )
        data["irrigation_forced_off_today"] = int(
            self.state.get("irrigation_forced_off", 0)
        )

        # --- Flush programme (replaces the normal plan while active) ---
        await self._async_flush_step(data)
        self._flush_remind()
        data["flush"] = dict(self._flush_state())
        self._compute_flush_check(data)

        # --- Phase automation pushes (phase change, 12/12, harvest) ---
        self._update_light_meter(data)
        self._phase_notifications(data, growth)

        # --- Climate automation (decision; applied after the update) ---
        self._compute_climate(data, growth, photoperiod)

        # --- Alert aggregation ---
        alert_level, alerts = self._collect_alerts(data)
        data["alert_level"] = alert_level
        data["alerts"] = alerts
        data["alert_count"] = len(alerts)
        data["alerts_muted_until"] = self.state.get("alerts_muted_until")
        self._maybe_escalate_alerts(alert_level, alerts)

        # --- Daily report (closes at lights-off) ---
        self._report_step(data, photoperiod)

        # --- Running extra costs + cost per gram (after harvest) ---
        extra_total = self.extra_costs_total()
        data["extra_costs_total"] = extra_total
        data["total_cost_eur"] = round(data["energy_cost_eur"] + extra_total, 2)
        harvest = self.state.get("harvest", {})
        dry = harvest.get("dry_g")
        if dry:
            data["cost_per_gram"] = round(data["total_cost_eur"] / dry, 2)

        # --- Last runoff analysis ---
        if self.state["runoff_log"]:
            data["last_runoff"] = self.state["runoff_log"][-1]

        # --- Diary: update daily snapshot ---
        self._update_diary_snapshot(data)

        # --- Setup-Test Status ---
        data["test_status"] = (self.state.get("test_results") or {}).get("overall")

        # --- A/B comparison status ---
        comp = self.state.get("comparison")
        data["comparison_state"] = (
            f"{comp.get('a_label')} vs {comp.get('b_label')}" if comp else None
        )

        return data

    # ------------------------------------------------------------------ #
    # Diary
    # ------------------------------------------------------------------ #
    # ------------------------------------------------------------------ #
    # Daily report (reports.py)
    # ------------------------------------------------------------------ #
    def _report_step(self, data: dict[str, Any], photoperiod: float) -> None:
        """Sample this cycle; at lights-off close the report of the plant day."""
        now = dt_util.now()
        on_at, off_at = self._light_window(now, photoperiod)
        key, end = reports.report_window(now, on_at, off_at)
        kwh = data.get("energy_total_kwh") if self.entry.data.get(CONF_POWER_ENTITIES) else None
        col = self.state.get("report")
        if not col:
            col = self.state["report"] = reports.new_collector(key, now, end, kwh, first=True)
        self._report_last(col, data, on_at.date().isoformat())
        if reports.is_due(col, key, now):
            due_at = datetime.fromisoformat(col["end"])
            late = now - due_at
            pump = self._entity_state(CONF_DEVICE_PUMP)
            settling = self._drain_pending is not None or (pump is not None and pump.state == "on")
            if settling and late < timedelta(minutes=REPORT_WAIT_MIN):
                return  # the last shot still counts
            # After an outage the report ends at lights-off, not at the restart
            closed_at = now if late < timedelta(minutes=REPORT_WAIT_MIN) else due_at
            closed_at = max(closed_at, datetime.fromisoformat(col["start"]))
            self._close_report(col, closed_at, kwh)
            col = self.state["report"] = reports.new_collector(
                key, closed_at, end, kwh, first=False
            )
        elif key == col["key"]:
            col["end"] = end.isoformat()  # light times may change during the day
        targets = self.phase_targets(self.growth().climate_phase)
        reports.sample(
            col, now, on_at <= now < off_at,
            {m: data.get(m) for m in reports.CLIMATE_METRICS},
            {"temp": targets.get("temp_day"), "humidity": targets.get("rh"),
             "vpd": targets.get("vpd")},
            data.get("alerts") or [],
        )

    def _entity_state(self, key: str) -> State | None:
        entity_id = self.entry.data.get(key)
        return self.hass.states.get(entity_id) if entity_id else None

    def _report_last(self, col: dict[str, Any], data: dict[str, Any], plant_day: str) -> None:
        """Keep the newest day values: the counters restart at the next lights-on."""
        last = col["last"]
        last.update({k: data.get(k) for k in ("phase", "day_total", "flower_day")})
        if plant_day != col["key"]:
            return  # night before: the counters still belong to the day before
        targets = self.effective_targets()
        dli_band = [data.get("dli_target_min"), data.get("dli_target_max")]
        last.update({
            "runoff_pct": data.get("runoff_today_pct"),
            "runoff_target": list(targets.get("runoff_pct") or []) or None,
            "dryback_target": list(targets.get("dryback_p3") or []) or None,
            "pore_ec": data.get("pore_ec"),
            "tank_l": data.get("reservoir_liters"),
            "dli": data.get("dli"),
            "dli_target": dli_band if None not in dli_band else None,
            "pots": [
                {"name": p["name"], "runoff_pct": p["runoff_today_pct"],
                 "dryback_pct": p["dryback_pct"]}
                for p in data.get("pots") or []
            ],
        })

    def _close_report(self, col: dict[str, Any], closed_at: datetime, kwh: float | None) -> None:
        report = reports.build_report(
            col, closed_at, self.state,
            plants=max(1, int(self._opt(CONF_PLANT_COUNT, DEFAULT_PLANT_COUNT) or 1)),
            has_pump=bool(self.entry.data.get(CONF_DEVICE_PUMP)),
            kwh=kwh,
            price=float(self._opt(CONF_POWER_PRICE, DEFAULT_POWER_PRICE)),
        )
        reports.add_report(self.reports, report)
        target = (self.entry.options.get(CONF_NOTIFY_TARGET) or "").strip()
        if target and self.entry.options.get(CONF_REPORT_PUSH, True):
            title, message = reports.push_message(report, self.entry.title, self._lang())
            url = f"/precision-grow?tab=reports&grow={self.entry.entry_id}"
            self.hass.async_create_task(self._async_send_push(target, title, message, url))
        self.hass.async_create_task(self._async_store_reports())

    async def _async_store_reports(self) -> None:
        """Save the reports, then write the HTML files that are still missing."""
        await self._reports_store.async_save({"reports": self.reports})
        await self.async_save_state()  # new collector: a crash must not repeat the report
        done = await self.hass.async_add_executor_job(
            self._write_reports, [dict(r) for r in self.reports], self._lang()
        )
        if not done:
            return
        for report in self.reports:
            if report["date"] in done:
                report["saved"] = True
        await self._reports_store.async_save({"reports": self.reports})

    def _load_report_texts(self) -> dict[str, Any]:
        """Panel translations (frontend/texts.json), read once (runs in the executor)."""
        if self._report_texts is None:
            try:
                self._report_texts = json.loads(
                    (Path(__file__).parent / "frontend" / "texts.json").read_text("utf-8")
                )
            except (OSError, ValueError) as err:
                _LOGGER.warning("Report translations not readable: %s", err)
                self._report_texts = {}
        return self._report_texts

    def _write_reports(self, pending: list[dict[str, Any]], lang: str) -> list[str]:
        """HTML files in <media path>/<grow>/reports (runs in the executor)."""
        texts = self._load_report_texts()
        folder = os.path.join(self.storage.path, "reports")

        def write(name: str, page: str) -> None:
            self._media_base()  # raises while the network storage is away
            os.makedirs(folder, exist_ok=True)
            with open(os.path.join(folder, name), "w", encoding="utf-8") as fh:
                fh.write(page)

        done = reports.write_pending(
            pending, write,
            lambda report: reports.render_html(report, self.entry.title, lang, texts),
        )
        if any(not r.get("saved") and r["date"] not in done for r in pending):
            _LOGGER.warning(
                "Daily report not written to %s; it follows with the next report", folder
            )
        return done

    def _update_diary_snapshot(self, data: dict[str, Any]) -> None:
        """Create/update today's diary entry (value snapshot)."""
        today = dt_util.now().date().isoformat()
        diary = self.state.setdefault("diary", {})
        entry = diary.setdefault(
            today, {"date": today, "comment": "", "image": "", "snapshot": {}}
        )
        entry["snapshot"] = {
            "phase": data.get("phase"),
            "day_total": data.get("day_total"),
            "flower_day": data.get("flower_day"),
            "vpd": data.get("vpd"),
            "temp": data.get("temp"),
            "humidity": data.get("humidity"),
            "dryback_pct": data.get("dryback_pct"),
            "ec": data.get("ec"),
            "ph": data.get("ph"),
            "dli": data.get("dli"),
        }
        data["diary_count"] = len(diary)

    def diary_entries(self, limit: int = 30) -> list[dict[str, Any]]:
        """Diary entries, newest first (photos: see ``photos``)."""
        diary = self.state.get("diary", {})
        return [
            {k: v for k, v in diary[day].items() if k != "photos"}
            for day in sorted(diary, reverse=True)[:limit]
        ]

    def photos(self) -> list[dict[str, Any]]:
        """All photos of the grow, newest first."""
        diary = self.state.get("diary", {})
        return [
            {
                "name": photo["name"], "ts": photo.get("ts"), "date": day,
                "day": (diary[day].get("snapshot") or {}).get("day_total"),
                "comment": diary[day].get("comment") or "",
            }
            for day in sorted(diary, reverse=True)
            for photo in reversed(diary[day].get("photos") or [])
        ]

    def _diary_today(self) -> dict[str, Any]:
        today = dt_util.now().date().isoformat()
        return self.state.setdefault("diary", {}).setdefault(
            today, {"date": today, "comment": "", "image": "", "snapshot": {}}
        )

    async def async_add_photo(self, data: bytes) -> dict[str, Any]:
        """Add a picture to today's diary entry; raises NotAnImage or OSError."""
        now = dt_util.now()
        name = await self.hass.async_add_executor_job(self.storage.add_photo, data, now)
        self._diary_today().setdefault("photos", []).append(
            {"name": name, "ts": now.isoformat()}
        )
        await self.async_save_state()
        self._start_diary_files(force=True)
        return {"name": name, "pending": self.storage.away}

    def _start_diary_files(self, force: bool = False) -> None:
        """Write diary files in the background: a slow NAS must not delay irrigation."""
        now = dt_util.utcnow()
        yesterday = (dt_util.now().date() - timedelta(days=1)).isoformat()
        due = self.storage.pending or self.storage.away or any(
            (self.state.get("diary_files") or "") < day <= yesterday
            for day in self.state.get("diary", {})
        )
        if not force and (not due or now < self._diary_retry_at):
            return
        if self._diary_writing:
            self._diary_again = self._diary_again or force
            return
        self._diary_writing = True
        self._diary_retry_at = now + DIARY_RETRY
        self.entry.async_create_background_task(
            self.hass, self._async_write_diary(yesterday), f"{DOMAIN} diary files"
        )

    async def _async_write_diary(self, yesterday: str) -> None:
        try:
            while True:
                self._diary_again = False
                diary = copy.deepcopy(self.state.get("diary", {}))
                done = self.state.get("diary_files") or ""
                # Finished days once, today on every change
                days = [d for d in sorted(diary) if d > done]
                if await self.hass.async_add_executor_job(self._write_diary, diary, days):
                    self.state["diary_files"] = max(done, yesterday)
                    self._schedule_state_save()
                if not self._diary_again:
                    return
        finally:
            self._diary_writing = False

    def _write_diary(self, diary: dict[str, Any], days: list[str]) -> bool:
        """Waiting photos and diary files (runs in the executor)."""
        texts, lang = self._load_report_texts(), self._lang()
        phases = (texts.get(lang) or {}).get("phases") or {}

        def event_text(event: dict[str, Any]) -> str:
            return reports.localized("events", event, event.get("text") or "", texts, lang)

        try:
            self.storage.sync()
            self.storage.write_diary(
                diary, days,
                lambda entry: diary_markdown(entry, self.entry.title, lang, phases, event_text),
            )
        except OSError as err:
            _LOGGER.debug("Diary files not written, next try later: %s", err)
            return False
        return True

    async def async_set_text(self, key: str, value: str) -> None:
        self.state.setdefault("text_inputs", {})[key] = value
        await self.async_save_state()
        await self.async_request_refresh()

    async def async_save_diary_today(
        self, comment: str | None = None, image: str | None = None
    ) -> None:
        """Assign comment/image to today's diary entry."""
        texts = self.state.get("text_inputs", {})
        if comment is None:
            comment = texts.get(TEXT_DIARY_COMMENT, "")
        if image is None:
            image = texts.get(TEXT_DIARY_IMAGE, "")
        entry = self._diary_today()
        if comment or not image:  # a photo alone keeps the comment of the day
            entry["comment"] = comment
        entry["ts"] = dt_util.now().isoformat()
        if image:
            entry["image"] = image
            try:
                data = await self.hass.async_add_executor_job(self._read_photo, image)
                if data is not None:
                    await self.async_add_photo(data)
            except (NotAnImage, OSError) as err:
                _LOGGER.warning("Diary photo %s not added: %s", image, err)
        self._start_diary_files(force=True)
        await self.async_save_state()
        await self.async_request_refresh()

    # ------------------------------------------------------------------ #
    # Service-Aktionen
    # ------------------------------------------------------------------ #
    async def async_set_phase(self, phase: str, auto: bool = False) -> None:
        """Set the growth phase; a manual flower phase overrides until the next boundary."""
        self._apply_phase(phase)
        self.state["phase_change_auto"] = bool(auto)
        if not auto:
            derived = self._flower_phase_derived(phase)
            self.state["phase_override"] = derived if derived and derived != phase else None
        await self.async_save_state()
        await self.async_request_refresh()

    def _apply_phase(self, phase: str) -> None:
        """Store a phase change (phase log, flower start, first dryback flag)."""
        today = dt_util.now().date().isoformat()
        log = self.state.setdefault("phase_log", [])
        if not log:
            # Seed with the phase that ran until now (start known, never logged).
            log.append({
                "phase": self.phase,
                "date": self.state.get("phase_changed_date")
                or self.entry.data.get(CONF_START_DATE)
                or today,
            })
        if log[-1]["date"] == today:
            log[-1]["phase"] = phase  # several changes on one day: keep the last
        else:
            log.append({"phase": phase, "date": today})
        if phase_flow.first_dryback_after(self.state.get("phase"), phase):
            # Seedling/clone -> veg = potted up: first dryback 50 % (R25, Athena S. 35)
            self.state["veg_first_dryback_pending"] = True
        self.state["phase"] = phase
        self.state["phase_changed_date"] = today
        # Blütebeginn beim Eintritt in Stretch festhalten
        if phase == PHASE_STRETCH and not self.state.get("flower_start_date"):
            self.state["flower_start_date"] = today

    def _calibration_weights(self) -> list[float | None]:
        # The button says the pot stands there: no waiting for a quiet scale
        return [
            None if raw is None else round(raw - self.plant_weight(i), 1)
            for i, raw in enumerate(self._raw_weights())
        ]

    async def async_calibrate_field_capacity(self, index: int | None = None) -> None:
        """Store the current weight of every pot (or one, 0-based) as its field capacity."""
        changed = False
        for i, w in enumerate(self._calibration_weights()):
            if w is None or index not in (None, i):
                continue
            if (step := self._repot_pot(i)) is not None:
                if not (step["empty"] and step["substrate"]):
                    raise ValueError("Weigh the empty pot and enter the substrate first")
                step["full"] = True
                # The plant is known from the old pot, it is no water
                self._pot_state(i).update(plant_g=step["plant"], plant_base=0.0)
                w = round(self._raw_weights()[i] - step["plant"], 1)
                self._set_pot_cal(i, "fc", w)
            elif self.full_detection() and self._pot_state(i).get("full_log"):
                # Plant in the pot: "full now" corrects the plant weight, not the pot
                self._pot_state(i)["recheck"] = True
                self._learn_full(i, self._plant_day(dt_util.now()), w)
                w = (self._pot_weights() or [w])[i] or w
            else:
                self._set_pot_cal(i, "fc", w)
                self._pot_state(i)["plant_base"] = 0.0
            # The pot is at FC now: fresh dryback reference (W_peak). The learned
            # saturation weight belongs to the old pot; kept, it would switch
            # the overwatering lock off after moving to a lighter pot.
            self._pot_state(i).update(w_peak=w, w_peak_day=None, w_peak_target=None, w_sat=None)
            changed = True
        if changed:
            await self.async_save_state()
            await self.async_request_refresh()

    async def async_mark_transplanted(self) -> None:
        """Transplanted: wait for the first 50 % dryback in veg (R25, Athena S. 35)."""
        self._first_dryback()
        self._grow_log_event(
            "transplant", "Transplanted: first dryback 50 % before P1", "transplanted"
        )
        await self.async_save_state()
        await self.async_request_refresh()

    def _first_dryback(self) -> None:
        """Veg after a transplant: no shot until the pot dried back 50 %, from now on."""
        self.state["veg_first_dryback_pending"] = True
        if self.phase != PHASE_VEG:
            return
        day = self._day_state()
        if day.phase in ("P1", "P2"):  # else the shots of today would go on
            day.phase = "P0"
            day.p1_shots, day.p1_runoff_ml, day.p1_given_ml, day.p1_need_ml = 0, 0.0, 0.0, 0.0
        day.catch_up, day.peak_missed_ml = False, None
        self._set_day_state(day)

    # ------------------------------------------------------------------ #
    # Repotting (guided): size, empty pots, substrate, full pots
    # ------------------------------------------------------------------ #
    def _repot_pot(self, index: int) -> dict[str, Any] | None:
        """Steps of one pot while repotting, else None."""
        pots = (self.state.get("repot") or {}).get("pots") or []
        return pots[index] if index < len(pots) else None

    def repot_missing(self) -> list[str]:
        """Pots with a working scale that are not weighed as full yet."""
        names, raws = self.pot_names(), self._raw_weights()
        return [
            names[i] for i, p in enumerate((self.state.get("repot") or {}).get("pots") or [])
            if not p["full"] and i < len(raws) and raws[i] is not None
        ]

    async def async_repot(self, action: str, size_ml: float | None = None) -> None:
        """Guided repotting: ``start`` | ``size`` | ``finish`` | ``cancel``."""
        repot = self.state.get("repot")
        if action == "start":
            if repot:
                raise ValueError("Repotting is already in progress")
            if self.state.get("work"):
                raise ValueError("End the plant work first")
            if self.flush_active() or self.flush_waiting():
                raise ValueError("End the flush first")
            pots = []
            for i in range(self.pot_count()):
                ps = self._pot_state(i)
                coco, perlite = float(ps.get("coco_g") or 0), float(ps.get("perlite_g") or 0)
                if not coco and not perlite:
                    coco = self.substrate_mass(i)
                pots.append({
                    "coco": coco, "perlite": perlite,
                    "plant": round(max(0.0, self.plant_growth(i)), 1),
                    "empty": False, "substrate": False, "full": False,
                })
            now = dt_util.utcnow().isoformat()
            self.state["repot"] = {
                "since": now, "reminded_at": now, "old_ml": self.pot_ml(), "size": False,
                "pots": pots,
            }
            self._pending_shot = None
            await self._async_pump_off()
        elif not repot:
            raise ValueError("Repotting was not started")
        elif action == "size":
            if not size_ml or size_ml <= 0:
                raise ValueError("Enter the new pot size")
            self.state.setdefault("numbers", {})[CONF_CONTAINER_SIZE_ML] = float(size_ml)
            repot["size"] = True
        elif action == "cancel":
            if any(p["empty"] or p["substrate"] for p in repot["pots"]):
                raise ValueError("A new pot was already weighed: finish the repotting")
            if repot["size"]:
                self.state.setdefault("numbers", {})[CONF_CONTAINER_SIZE_ML] = repot["old_ml"]
            self._end_repot()
            self._after_pause()
        elif action == "finish":
            if not repot["size"]:
                raise ValueError("Enter the new pot size first")
            if missing := self.repot_missing():
                raise ValueError("Not weighed as full yet: " + ", ".join(missing))
            for i, p in enumerate(repot["pots"]):
                if not (p["empty"] and p["substrate"]):
                    # The scale was silent: with the values of the old pot the heavier
                    # new one would look wet and get no water
                    self._new_pot(i)
                    self._set_pot_cal(i, "dry", None)
            self._end_repot()
            self._first_dryback()
            self._grow_log_event(
                "transplant", f"Repotted: {self.pot_ml() / 1000:g} L pots", "repotted",
                {"l": round(self.pot_ml() / 1000, 2)},
            )
        else:
            raise ValueError(f"Unknown action: {action}")
        await self.async_save_state()
        await self.async_request_refresh()

    def _end_repot(self) -> None:
        self.state.pop("repot", None)
        for i in range(self.pot_count()):
            self._pot_state(i)["track"] = {}  # the scales start over with the new pots
        pn_async_dismiss(self.hass, f"pg_repot_{self.entry.entry_id}")

    def _repot_remind(self) -> None:
        """Push every 2 hours: without an end the plants get no water."""
        repot = self.state.get("repot")
        if not repot:
            return
        last, now = steering._ts(repot.get("reminded_at")), dt_util.utcnow()
        if last is not None and now - last < timedelta(minutes=REPOT_REMIND_MIN):
            return
        repot["reminded_at"] = now.isoformat()
        lang = self._lang()
        self._notify(
            push_texts.text("repot", lang),
            title=push_texts.text("repot_title", lang, grow=self.entry.title),
            notification_id=f"pg_repot_{self.entry.entry_id}",
        )

    async def async_reset_dryback(self) -> None:
        """Restart the dryback reference at the current weight (e.g. after hand watering)."""
        self.state["peak_weight"] = None
        self.state["trough_weight"] = None
        self.state["peak_day"] = None
        self.state["vwc_peak"] = None
        for i, w in enumerate(self._calibration_weights()):
            if w is not None:
                self._pot_state(i).update(w_peak=w, w_peak_day=None)
        await self.async_save_state()
        await self.async_request_refresh()

    async def async_calibrate_pot(self, index: int, step: str) -> None:
        """One calibration step of one pot (0-based): ``empty`` or ``full``."""
        weights = self._raw_weights()
        if index >= len(weights):
            raise ValueError("This plant has no scale")
        if weights[index] is None:
            raise ValueError("The scale sends no value")
        if step == "empty":
            await self.async_calibrate_empty_pot(index)
        else:
            await self.async_calibrate_field_capacity(index)

    async def async_set_substrate(self, index: int, coco_g: float, perlite_g: float) -> None:
        """Substrate of one pot (0-based) as it comes out of the bag."""
        if index >= self.pot_count():
            raise ValueError("This plant has no scale")
        if (step := self._repot_pot(index)) is not None:
            # The old root ball moves along: only the new substrate is entered
            coco_g, perlite_g = float(coco_g) + step["coco"], float(perlite_g) + step["perlite"]
            step.update(substrate=True, full=False)
        self._pot_state(index).update(coco_g=float(coco_g), perlite_g=float(perlite_g))
        await self.async_save_state()
        await self.async_request_refresh()

    async def async_reset_safety(self) -> None:
        """Back to the automatic safety limits (from pot size and flow)."""
        numbers = self.state.get("numbers", {})
        for key in SAFETY_LIMITS:
            numbers.pop(key, None)
        await self.async_save_state()
        await self.async_request_refresh()

    def safety_overrides(self) -> list[str]:
        """Safety limits the user has set by hand."""
        return [k for k in SAFETY_LIMITS if self.state.get("numbers", {}).get(k) is not None]

    async def async_calibrate_empty_pot(self, index: int | None = None) -> None:
        """Weigh the empty pot (saucer and feet on the scale); with the substrate mass it is the dry weight."""
        for i, w in enumerate(self._raw_weights()):
            if w is None or index not in (None, i):
                continue
            self._new_pot(i)
            self._pot_state(i)["empty_g"] = round(w, 1)
            if (step := self._repot_pot(i)) is not None:
                step.update(empty=True, full=False)
        await self.async_save_state()
        await self.async_request_refresh()

    def _new_pot(self, index: int) -> None:
        """A new pot or fresh substrate: everything learned about the old one starts over."""
        self._set_plant(index, 0.0)
        self._set_pot_cal(index, "fc", None)
        self._pot_state(index).pop("before_cut", None)
        self._pot_state(index).update(
            full_log=[], recheck=None, gain_ref=None, track={}, shots=None, w_sat=None,
            empty_g=None, plant_base=0.0, w_peak=None, w_peak_target=None, w_peak_day=None,
        )

    async def async_plant_work(self, start: bool) -> None:
        """Plant work (defoliating, training): pause until done, then take the change as plant."""
        if start:
            if self.state.get("work") or self.state.get("repot"):
                return
            now = dt_util.now().timestamp()
            ref = {}
            for i, raw in enumerate(self._raw_weights()):
                st = self._pot_state(i).get("track") or {}
                w = potweight.settled(st, now) if st else None
                if w is None and raw is not None and not self._off_scale(i, raw):
                    w = raw
                if w is not None:
                    ref[str(i)] = {"w": w, "t": now, "plant": self.plant_growth(i)}
            self.state["work"] = {"since": dt_util.utcnow().isoformat(), "ref": ref}
            await self._async_pump_off()
        elif self.state.get("work"):
            self.state["work"]["done"] = True
        await self.async_save_state()
        await self.async_request_refresh()

    def _bucket_push(self, data: dict[str, Any]) -> None:
        """One push each time the bucket reaches the next level, also beside other alerts."""
        pct = data["bucket_pct"] or 0
        level = (
            3 if data["bucket_full"]
            else 2 if pct >= BUCKET_CRITICAL_PCT
            else 1 if pct >= BUCKET_WARN_PCT else 0
        )
        last = int(self.state.get("bucket_level") or 0)
        if level == last:
            return
        self.state["bucket_level"] = level
        note = f"pg_bucket_{self.entry.entry_id}"
        if level == 0:
            pn_async_dismiss(self.hass, note)
        elif level > last:
            lang = self._lang()
            key = {1: "bucket_high", 2: "bucket_critical", 3: "bucket_full"}[level]
            params = {
                "grow": self.entry.title, "pct": f"{pct:.0f}", "full": f"{BUCKET_FULL_PCT:.0f}"
            }
            self._notify(
                push_texts.text(key, lang, **params),
                title=push_texts.text(
                    "bucket_full_title" if level == 3 else "bucket_title", lang, **params
                ),
                notification_id=note,
            )

    async def async_bucket_emptied(self) -> None:
        self.state["bucket_ml"] = 0.0
        await self.async_save_state()
        await self.async_request_refresh()

    async def _async_pump_off(self) -> None:
        pump = self.entry.data.get(CONF_DEVICE_PUMP)
        st = self.hass.states.get(pump) if pump else None
        if st is not None and st.state == "on" and not self._test_running:
            await self._pump_switch_off(pump)

    def _end_work(self, now: float, auto: bool) -> bool:
        """Close plant work once every pot stands still again; False while waiting."""
        work = self.state.get("work") or {}
        loss = float(self.state.get("ema_transpiration") or 0.0)
        quiet: dict[int, float] = {}
        for i, raw in enumerate(self._raw_weights()):
            if raw is None:
                continue
            w = potweight.settled(self._pot_state(i).get("track") or {}, now)
            if w is None:
                return False
            quiet[i] = w
        for i, w in quiet.items():
            ref = (work.get("ref") or {}).get(str(i))
            if not ref or not self.full_detection():
                continue
            ps = self._pot_state(i)
            hours = min(12.0, max(0.0, now - ref["t"]) / 3600.0)
            change = ref["w"] - loss * hours - w  # everything beyond normal drinking: plant
            ps.setdefault("before_cut", ref.get("plant", self.plant_growth(i)))
            if abs(change) >= potweight.CUT_MIN_G:
                potweight.apply_cut(ps, change, floor=False)
            ps["recheck"] = True
        self.state.pop("work", None)
        self._after_pause()
        if auto:
            lang = self._lang()
            self._notify(
                push_texts.text("work_ended", lang),
                title=push_texts.text("work_ended_title", lang, grow=self.entry.title),
                notification_id=f"pg_work_{self.entry.entry_id}",
            )
        return True

    def _water_is_back(self) -> None:
        """Shots arrive again after an outage: fill the pots up like in the morning.

        Without this, P2 would hold the pot at the low level of the outage. The
        limits of P1 and the pump time per day apply as usual.
        """
        day = self._day_state()
        now = dt_util.now()
        planned = steering._ts(day.planned_last_shot_at)
        if day.phase == "P2" and planned is not None and now < planned:
            day.phase, day.p1_shots = "P1", 0
            day.p1_given_ml, day.p1_need_ml, day.p1_runoff_ml = 0.0, 0.0, 0.0
            day.peak_missed_ml = None
            self._set_day_state(day)

    def _after_pause(self) -> None:
        """A pause during the day may have skipped P2: refill once before the night."""
        day = self._day_state()
        now = dt_util.now()
        on_at, off_at = self._light_window(now)
        if on_at <= now < off_at:
            day.catch_up = True
            self._set_day_state(day)

    def _pause(self) -> tuple[str | None, list[str]]:
        """Why irrigation pauses: plant work, a pot off its scale, or a pot just put back."""
        now = dt_util.now().timestamp()
        names = self.pot_names()
        raws = self._raw_weights()
        if self.state.get("repot"):
            return "repot", []
        work = self.state.get("work")
        if work:
            tracks = [self._pot_state(i).get("track") or {} for i in range(len(raws))]
            moved = max([t.get("active_at") or 0 for t in tracks] + [
                (steering._ts(work.get("since")) or dt_util.now()).timestamp()
            ])
            off = [n for i, n in enumerate(names) if i < len(raws) and raws[i] is not None
                   and self._off_scale(i, raws[i])]
            auto = not off and now - moved >= WORK_AUTO_END_MIN * 60
            if (work.get("done") or auto) and not off and self._end_work(now, auto and not work.get("done")):
                # The weights of this cycle still have the old plant weight: decide
                # with the next ones
                return "plant_work", []
            return "plant_work", off
        waiting = []
        for i, raw in enumerate(raws):
            if raw is None:
                continue
            st = self._pot_state(i).get("track") or {}
            if self._off_scale(i, raw) or now - (st.get("back_at") or 0) < BACK_WAIT_MIN * 60:
                waiting.append(names[i])
        if waiting:
            self.state["pause_seen"] = True
            return "pot_off", waiting
        if self.state.pop("pause_seen", None):
            self._after_pause()
        if self.flush_waiting():
            return "flush_pump", []
        return None, []

    async def async_calibrate_dry_weight(self) -> None:
        """Store the current weight of every pot as its dry weight."""
        changed = False
        for i, w in enumerate(self._raw_weights()):
            if w is None:
                continue
            # Dry substrate without a plant: everything learned starts over
            fc = self._pot_cal(i)[0] if self._fc_measured(i) else None
            self._new_pot(i)
            self._set_pot_cal(i, "dry", w)
            if fc is not None and not (
                self.full_detection() and steering.calibration_issue(w, fc, self.pot_ml())
            ):
                self._set_pot_cal(i, "fc", fc)  # still plausible for this pot
            changed = True
        if changed:
            await self.async_save_state()
            await self.async_request_refresh()

    async def async_calibrate_reservoir(self, point: str) -> None:
        """Calibrate reservoir distance. point = 'empty' | 'full'."""
        d = self._float_state(CONF_SENSOR_RESERVOIR)
        if d is None:
            return
        self.state["res_dist_empty" if point == "empty" else "res_dist_full"] = d
        await self.async_save_state()
        await self.async_request_refresh()

    async def async_log_runoff(
        self,
        runoff_ec: float | None,
        runoff_ph: float | None,
        volume_ml: float | None = None,
        ppm: float | None = None,
        note: str = "",
        pot: int | str | None = None,
        fresh: bool = False,
    ) -> None:
        """Save a runoff measurement of one pot (EC/pH of the saucer, volume).

        ``pot`` is the 1-based index or the pot name (default pot 1).
        ``fresh`` = collected right after P2; otherwise the runoff stood in the
        saucer and its EC counts as aged (rootzone.py).
        """
        if runoff_ec is None or runoff_ph is None:
            raise ValueError("Runoff EC and pH are required")
        names = self.runoff_names()
        index = resolve_pot_index(pot, names)
        if index is None:
            raise ValueError(f"Unknown pot: {pot} (pots: {', '.join(names)})")
        now = dt_util.now()
        fill = rootzone.feed_for_runoff(self.state.get("tank_log") or [], now)
        sensor_ec, sensor_ph = self._float_state(CONF_SENSOR_EC), self._float_state(CONF_SENSOR_PH)
        input_ec = float(fill["ec"]) if fill else (sensor_ec or 0.0)
        input_ph = float(fill.get("ph") or 0.0) if fill else (sensor_ph or 0.0)
        target_ec = self.nutrient_target_ec()

        if index == 1:
            drain = self.state.get("last_drain") or {}
        elif index <= self.pot_count():
            drain = self._pot_state(index - 1).get("last_drain") or {}
        else:
            drain = {}  # plant without own load cell: no measured drain
        entry = {
            "ts": now.isoformat(),
            "pot": index,
            "pot_name": names[index - 1] if index - 1 < len(names) else f"Pot {index}",
            "ec": runoff_ec,
            "ph": runoff_ph,
            "fresh": bool(fresh),
            "runoff_ec": runoff_ec,
            "runoff_ph": runoff_ph,
            "input_ec": input_ec,
            "input_ph": input_ph,
            "feed_source": "tank_log" if fill else "sensor",
            "ec_ratio": rootzone.ec_ratio(runoff_ec, input_ec or None),
            "ph_delta": rootzone.ph_delta(runoff_ph, input_ph or None),
            "target_ec": target_ec,
            "volume_ml": volume_ml,
            "ppm": ppm,
            "note": note,
            "drain_ml": drain.get("drain_ml"),
            "drain_pct": drain.get("drain_pct"),
            "drain_today_ml": (
                round(self._pot_drain_day_ml(index - 1), 1)
                if index <= self.pot_count() else None
            ),
        }
        growth = self.growth()
        entry.update(analyze_runoff(
            runoff_ec, input_ec,
            rootzone.band_status(
                entry["ec_ratio"], rootzone.band_at(self.ec_band(growth), input_ec or None)
            ),
            runoff_ph, input_ph,
            # 2 log sessions: a single high log only asks for a lower EC
            flush=self.flush_needed(self._steering_logs(entry), growth)["needed"],
        ))
        self.state["runoff_log"].append(entry)
        parts = [f"Runoff {entry['pot_name']}:"]
        if volume_ml:
            parts.append(f"{volume_ml:.0f} mL,")
        parts.append(f"EC {runoff_ec:.2f}, pH {runoff_ph:.2f}")
        if not fresh:
            parts.append("(aged)")
        if note:
            parts.append(f"- {note}")
        self._grow_log_event("runoff", " ".join(parts), "runoff", {
            "pot": index, "name": entry["pot_name"], "volume_ml": volume_ml,
            "ec": runoff_ec, "ph": runoff_ph, "fresh": bool(fresh), "note": note,
        })
        await self.async_save_state()
        await self.async_request_refresh()

    async def async_log_tank_fill(
        self,
        volume_l: float | None,
        ec: float,
        ph: float,
        micro_ml: float | None = None,
        bloom_ml: float | None = None,
        calmag_ml: float | None = None,
        note: str = "",
        added_l: float | None = None,
    ) -> None:
        """Save the measured tank (EC, pH, optional refill and doses) = feed of the next runoffs.

        ``added_l`` = litres filled in, 0 = only measured or pH corrected; None (old
        calls) = a complete fill of ``volume_l``. Without ``volume_l`` the level
        sensor counts, else the tank size.
        """
        now = dt_util.now()
        if volume_l is None:
            volume_l = (self.data or {}).get("reservoir_liters")
            if volume_l is None or volume_l < (added_l or 0):
                volume_l = float(
                    self._opt(CONF_TANK_VOLUME_L, DEFAULT_TANK_VOLUME_L) or DEFAULT_TANK_VOLUME_L
                )
        entry = {
            "ts": now.isoformat(),
            "volume_l": round(float(volume_l), 2),
            "ec": round(float(ec), 2),
            "ph": round(float(ph), 2),
            "micro_ml": micro_ml,
            "bloom_ml": bloom_ml,
            "calmag_ml": calmag_ml,
            "added_l": round(float(added_l), 2) if added_l is not None else None,
            "note": note,
            # Context for the calculator: EC learning and "hold" of the same stage
            "tap_ec": round(self.tap_ec(), 2),
            "stage": self.nutrient_stage().stage,
            "dose_default": self.nutrient_stage().dose_pct,
        }
        log = self.state.setdefault("tank_log", [])
        log.append(entry)
        del log[:-TANK_LOG_MAX]
        measured = added_l is not None and added_l <= 0
        text = f"{'Tank measured' if measured else 'Tank fill'}: {entry['volume_l']:g} L, EC {entry['ec']:.2f}, pH {entry['ph']:.2f}"
        doses = [
            f"{label} {val:g} mL"
            for label, val in (("Micro", micro_ml), ("Bloom", bloom_ml), ("CalMag", calmag_ml))
            if val
        ]
        if doses:
            text += " (" + ", ".join(doses) + ")"
        if note:
            text += f" - {note}"
        self._grow_log_event("tank_fill", text, "tank_measured" if measured else "tank_fill", {
            k: entry[k] for k in
            ("volume_l", "added_l", "ec", "ph", "micro_ml", "bloom_ml", "calmag_ml", "note")
        })
        if not measured:
            self.state["reservoir_lock"] = False  # refilled; a low reading locks again at once
        await self.async_save_state()
        await self.async_request_refresh()

    def _grow_log_event(
        self, kind: str, text: str, key: str | None = None,
        params: dict[str, Any] | None = None,
    ) -> None:
        """Add an event line to today's diary entry (shown in the grow log).

        ``text`` is English (CSV, exports); ``key`` and ``params`` let the panel
        show the event in the user's language.
        """
        now = dt_util.now()
        today = now.date().isoformat()
        diary = self.state.setdefault("diary", {})
        entry = diary.setdefault(
            today, {"date": today, "comment": "", "image": "", "snapshot": {}}
        )
        events = entry.setdefault("events", [])
        event: dict[str, Any] = {"ts": now.isoformat(), "type": kind, "text": text}
        if key:
            event["key"] = key
            event["params"] = params or {}
        events.append(event)
        del events[:-GROW_LOG_EVENTS_MAX]

    # ------------------------------------------------------------------ #
    # CSV-Export
    # ------------------------------------------------------------------ #
    _CSV_FIELDS = [
        "ts", "runoff_ec", "runoff_ph", "input_ec", "input_ph",
        "target_ec", "volume_ml", "ppm", "ec_trend", "ph_trend",
        "recommendation", "note", "drain_ml", "drain_pct",
        "pot", "pot_name", "fresh", "ec_ratio", "ph_delta",
    ]

    # ------------------------------------------------------------------ #
    # Storage layer (Synology mount / media)
    # ------------------------------------------------------------------ #
    @property
    def grow_slug(self) -> str:
        return slugify(self.entry.title or "grow")

    def summary_dict(self) -> dict[str, Any]:
        """Key-figure summary of this grow (for archive + comparison)."""
        data = self.data or {}
        harvest = self.state.get("harvest", {})
        return {
            "grow": self.entry.title,
            "strain": self.entry.data.get(CONF_STRAIN),
            "plant_type": self.entry.data.get(CONF_PLANT_TYPE),
            "day_total": self._day_total(),
            "phase": self.phase,
            "wet_g": harvest.get("wet_g"),
            "dry_g": harvest.get("dry_g"),
            "drying_loss_pct": harvest.get("drying_loss_pct"),
            "cost_eur": data.get("energy_cost_eur"),
            "cost_per_gram": data.get("cost_per_gram"),
            "diary_entries": len(self.state.get("diary", {})),
            "runoff_entries": len(self.state.get("runoff_log", [])),
        }

    def _allowed_roots(self) -> list[str]:
        """Filesystem roots the integration may read from / write to."""
        return [
            self.hass.config.path("media"),
            self.hass.config.path("www"),
            self.hass.config.path(),  # /config
            "/media",
            "/share",
        ]

    def _safe_media_root(self) -> str:
        """Sanitize the configured media base path (anti-traversal)."""
        configured = self._opt(CONF_MEDIA_PATH, DEFAULT_MEDIA_PATH)
        if _path_within(configured, self._allowed_roots()):
            return configured
        _LOGGER.warning(
            "Media path %s is outside allowed roots; using HA media folder",
            configured,
        )
        return self.hass.config.path("media")

    @property
    def storage(self) -> GrowStorage:
        """Photo and diary files of this grow."""
        if self._storage is None:
            self._storage = GrowStorage(
                self._safe_media_root(), self._grow_folder(),
                self.hass.config.path(DOMAIN),
                self.state.setdefault("media_mount", {}),
                ["/", "/media", "/share", self.hass.config.path()],
            )
        return self._storage

    def _grow_folder(self) -> str:
        """Folder name, fixed at the first start (a new title does not split the grow)."""
        folder = self.state.get("media_folder")
        if not folder:
            slug = self.grow_slug
            if self.state.get("diary"):
                folder = slug  # grow from before v0.16.0: files stay where they are
            else:
                folder = folder_name(slug, self.entry.data.get(CONF_START_DATE))
            used = {
                other.runtime_data.state.get("media_folder")
                for other in self.hass.config_entries.async_entries(DOMAIN)
                if other is not self.entry and getattr(other, "runtime_data", None) is not None
            }
            if folder in used:
                folder = f"{folder}_{self.entry.entry_id[-6:].lower()}"
            self.state["media_folder"] = folder
        return folder

    def _media_base(self) -> str:
        """Grow folder; raises StorageAway (OSError) without the network storage."""
        return self.storage.base()

    def _media_dir(self) -> str:
        return os.path.join(self._media_base(), "media")

    def _archive_dir(self) -> str:
        return os.path.join(self._media_base(), "archive")

    def _ensure_dirs(self) -> None:
        """Create the folders, take over old thumbnails, send waiting photos."""
        try:
            os.makedirs(self._media_dir(), exist_ok=True)
            os.makedirs(self._archive_dir(), exist_ok=True)
        except OSError as err:
            self.storage.away = True
            _LOGGER.warning(
                "Storage %s not writable, new photos are kept locally until it is back: %s",
                self.storage.root, err,
            )
        self._adopt_old_photos()
        self.storage.sync()

    async def async_ensure_dirs(self) -> None:
        self.storage  # noqa: B018 - reads the config entries, so not in the executor
        await self.hass.async_add_executor_job(self._ensure_dirs)

    def _adopt_old_photos(self) -> None:
        """Photos from before v0.16.0: one per day, thumbnail public below /local."""
        prefix = "/local/precision_grow/"
        www = self.hass.config.path("www", "precision_grow")
        for entry in self.state.get("diary", {}).values():
            thumb = entry.get("thumb")
            if not thumb or not thumb.startswith(prefix) or entry.get("photos"):
                continue
            name = os.path.basename(entry.get("image") or "")
            old = os.path.join(www, *thumb[len(prefix):].split("/"))
            if not name or not _path_within(old, [www]):
                continue
            if os.path.isfile(old) and not self.storage.adopt_old_thumb(old, name):
                continue
            entry["photos"] = [{"name": name, "ts": entry.get("ts")}]
            entry.pop("thumb")

    def _read_photo(self, src: str) -> bytes | None:
        """Picture for the add_diary_entry action; None if it is no file (URL)."""
        if os.path.isabs(src):
            path = src
        else:
            path = os.path.join(self._media_dir(), src)
        if not os.path.isfile(path):
            return None
        # Anti-exposure: only copy sources that live under an allowed root.
        if not _path_within(path, self._allowed_roots()):
            raise NotAnImage("outside the allowed folders")
        if os.path.getsize(path) > MAX_PHOTO_BYTES:
            raise NotAnImage("larger than 20 MB")
        return Path(path).read_bytes()

    def _archive_grow(self) -> str:
        """Copy the current grow (media + diary + summary) to the archive."""
        ts = dt_util.now().strftime("%Y%m%d_%H%M%S")
        dest = os.path.join(self._archive_dir(), f"{self.grow_slug}_{ts}")
        os.makedirs(dest, exist_ok=True)
        summary = {
            **self.summary_dict(),
            "start_date": self.entry.data.get(CONF_START_DATE),
            "archived": dt_util.now().isoformat(),
        }
        with open(os.path.join(dest, "summary.json"), "w", encoding="utf-8") as fh:
            json.dump(summary, fh, ensure_ascii=False, indent=2)
        with open(os.path.join(dest, "diary.json"), "w", encoding="utf-8") as fh:
            json.dump(self.state.get("diary", {}), fh, ensure_ascii=False, indent=2)
        # Also write the full configuration for later cloning
        config = {
            "title": self.entry.title,
            "data": dict(self.entry.data),
            "options": dict(self.entry.options),
        }
        with open(os.path.join(dest, "config.json"), "w", encoding="utf-8") as fh:
            json.dump(config, fh, ensure_ascii=False, indent=2)
        media = self._media_dir()
        if os.path.isdir(media):
            shutil.copytree(media, os.path.join(dest, "media"))
        # Same layout as the grow folder: the diary links to ../media
        for sub in ("diary", "reports"):
            source = os.path.join(self._media_base(), sub)
            if os.path.isdir(source):
                shutil.copytree(source, os.path.join(dest, sub))
        return dest

    async def async_archive_grow(self) -> str:
        diary = copy.deepcopy(self.state.get("diary", {}))
        await self.hass.async_add_executor_job(self._write_diary, diary, sorted(diary))
        try:
            path = await self.hass.async_add_executor_job(self._archive_grow)
        except OSError as err:
            raise HomeAssistantError(f"Grow not archived, storage not writable: {err}") from err
        self._notify(
            f"Grow archived to: `{path}`",
            title=f"Precision Grow — Archive {self.entry.title}",
            notification_id=f"{DOMAIN}_archive_{self.entry.entry_id}",
        )
        return path

    # ------------------------------------------------------------------ #
    # A/B comparison
    # ------------------------------------------------------------------ #
    async def async_collect_compare_sources(self) -> dict[str, Any]:
        """Verfügbare Grows (aktiv + archiviert) als {label: summary} sammeln."""
        sources: dict[str, Any] = {}
        for e in self.hass.config_entries.async_entries(DOMAIN):
            coord = getattr(e, "runtime_data", None)
            if coord is not None:
                sources[f"Active: {e.title}"] = coord.summary_dict()
        media_path = self._opt(CONF_MEDIA_PATH, DEFAULT_MEDIA_PATH)
        archived = await self.hass.async_add_executor_job(
            _scan_archive_summaries, media_path
        )
        sources.update(archived)
        self._compare_sources = sources
        self.state["compare_labels"] = list(sources.keys())
        return sources

    async def async_set_compare(self, slot: str, label: str) -> None:
        """Store A/B selection (slot = 'a' | 'b')."""
        self.state[f"compare_{slot}"] = label
        await self.async_save_state()
        await self.async_request_refresh()

    async def async_compare(self) -> dict[str, Any] | None:
        """Ausgewählte Grows A/B vergleichen → Ergebnis + Notification."""
        sources = await self.async_collect_compare_sources()
        a_label = self.state.get("compare_a")
        b_label = self.state.get("compare_b")
        a, b = sources.get(a_label), sources.get(b_label)
        if not a or not b:
            return None
        fields = [
            ("dry_g", "Trockenertrag g", 1),
            ("cost_per_gram", "€/g", 1),
            ("cost_eur", "Kosten €", -1),
            ("day_total", "Dauer Tage", -1),
            ("drying_loss_pct", "Trocknungsverlust %", -1),
        ]
        rows = []
        for key, label, better in fields:
            va, vb = a.get(key), b.get(key)
            rows.append({"field": label, "a": va, "b": vb, "better": better})
        comparison = {
            "ts": dt_util.now().isoformat(),
            "a_label": a_label,
            "b_label": b_label,
            "a": a,
            "b": b,
            "rows": rows,
        }
        self.state["comparison"] = comparison
        lines = [f"**{a_label}** vs **{b_label}**", ""]
        for r in rows:
            lines.append(f"- {r['field']}: {r['a']} vs {r['b']}")
        self._notify(
            "\n".join(lines),
            title=f"Precision Grow — Comparison {self.entry.title}",
            notification_id=f"{DOMAIN}_compare_{self.entry.entry_id}",
        )
        await self.async_save_state()
        await self.async_request_refresh()
        return comparison

    # ------------------------------------------------------------------ #
    # CSV-Export
    # ------------------------------------------------------------------ #
    def _write_csv(self) -> str:
        """Write runoff log + meta. Target: media folder, otherwise /config/www."""
        slug = self.grow_slug
        fname = f"precision_grow_{slug}.csv"
        use_media = True
        try:
            target_dir = self._media_dir()
            os.makedirs(target_dir, exist_ok=True)
        except OSError:
            use_media = False
            target_dir = self.hass.config.path("www")
            os.makedirs(target_dir, exist_ok=True)
        path = os.path.join(target_dir, fname)
        rows = self.state.get("runoff_log", [])
        harvest = self.state.get("harvest", {})
        with open(path, "w", newline="", encoding="utf-8") as fh:
            w = csv.writer(fh)
            w.writerow(["# Precision Grow Export", self.entry.title])
            w.writerow(["# generated", dt_util.now().isoformat()])
            w.writerow(["# phase", self.phase, "day_total", self._day_total()])
            if harvest:
                w.writerow([
                    "# harvest_wet_g", harvest.get("wet_g"),
                    "dry_g", harvest.get("dry_g"),
                    "drying_loss_pct", harvest.get("drying_loss_pct"),
                ])
            w.writerow([])
            w.writerow(self._CSV_FIELDS)
            for r in rows:
                w.writerow([r.get(k, "") for k in self._CSV_FIELDS])
        return f"/local/{fname}" if not use_media else path

    async def async_export_and_notify(self) -> str:
        """Write CSV and create a persistent notification with a link."""
        path = await self.hass.async_add_executor_job(self._write_csv)
        msg = (
            f"CSV export ready: [{path}]({path})"
            if path.startswith("/local/")
            else f"CSV export saved: `{path}`"
        )
        self._notify(
            msg,
            title=f"Precision Grow — Export {self.entry.title}",
            notification_id=f"{DOMAIN}_export_{self.entry.entry_id}",
        )
        return path

    # ------------------------------------------------------------------ #
    # Test my Setup — test & validate devices/sensors
    # ------------------------------------------------------------------ #
    def _device_test_plan(self) -> list[tuple]:
        """(label, device_conf, sensor_conf, richtung, schwelle, strikt)."""
        return [
            ("humidifier", CONF_DEVICE_HUMIDIFIER, CONF_SENSOR_HUMIDITY, "up", 1.5, True),
            ("dehumidifier", CONF_DEVICE_DEHUMIDIFIER, CONF_SENSOR_HUMIDITY, "down", 1.5, True),
            ("heater", CONF_DEVICE_HEATER, CONF_SENSOR_TEMP, "up", 0.3, True),
            ("cooler", CONF_DEVICE_COOLER, CONF_SENSOR_TEMP, "down", 0.3, True),
            ("exhaust", CONF_DEVICE_EXHAUST, CONF_SENSOR_HUMIDITY, "down", 1.0, False),
            ("co2_valve", CONF_DEVICE_CO2_VALVE, CONF_SENSOR_CO2, "up", 50, False),
        ]

    async def _set_device(self, entity_id: str, turn_on: bool) -> None:
        await self.hass.services.async_call(
            "homeassistant",
            "turn_on" if turn_on else "turn_off",
            {"entity_id": entity_id},
            blocking=True,
        )

    async def _auto_off(self, entity_id: str, _now: Any = None) -> None:
        """Safety fallback: force a device off (scheduled via async_call_later)."""
        await self._set_device(entity_id, False)

    async def _test_device(
        self,
        device_id: str,
        sensor_conf: str,
        direction: str,
        threshold: float,
        strict: bool,
        duration: int,
    ) -> dict[str, Any]:
        """Test one device: baseline -> on -> wait -> measure -> restore."""
        baseline = self._float_state(sensor_conf)
        if baseline is None:
            return {"result": "skipped", "reason": "no sensor"}
        prior = self.hass.states.get(device_id)
        was_on = prior is not None and prior.state == "on"
        # Safety watchdog: force-off shortly after the planned duration even if
        # this coroutine is interrupted (cancelled/reloaded) during the sleep.
        cancel_watchdog = async_call_later(
            self.hass, duration + 10, functools.partial(self._auto_off, device_id)
        )
        try:
            await self._set_device(device_id, True)
            await asyncio.sleep(duration)
            measure = self._float_state(sensor_conf)
        finally:
            cancel_watchdog()
            if not was_on:
                await self._set_device(device_id, False)
        if measure is None:
            return {"result": "fail", "reason": "sensor not readable", "baseline": baseline}
        delta = measure - baseline
        if direction == "up":
            ok = delta >= threshold
        else:
            ok = -delta >= threshold
        result = "pass" if ok else ("fail" if strict else "inconclusive")
        return {
            "result": result,
            "baseline": round(baseline, 2),
            "measure": round(measure, 2),
            "delta": round(delta, 2),
            "expected": direction,
        }

    async def async_test_setup(
        self, include_pump: bool = False, duration: int = 60
    ) -> dict[str, Any]:
        """Test and validate all mapped sensors/devices."""
        if self._test_running:
            return {"overall": "running"}
        self._test_running = True
        results: dict[str, Any] = {
            "ts": dt_util.now().isoformat(),
            "sensors": {},
            "devices": {},
        }
        try:
            # 1) Sensor-Erreichbarkeit
            sensor_map = {
                "temp": CONF_SENSOR_TEMP,
                "humidity": CONF_SENSOR_HUMIDITY,
                "weight": CONF_SENSOR_WEIGHT,
                "reservoir": CONF_SENSOR_RESERVOIR,
                "co2": CONF_SENSOR_CO2,
                "ppfd": CONF_SENSOR_PPFD,
                "ec": CONF_SENSOR_EC,
                "ph": CONF_SENSOR_PH,
            }
            for label, conf in sensor_map.items():
                if not self.entry.data.get(conf):
                    results["sensors"][label] = "not_configured"
                elif self._float_state(conf) is not None:
                    results["sensors"][label] = "ok"
                else:
                    results["sensors"][label] = "unreachable"

            # 2) Device tests
            for label, dev_conf, sen_conf, direction, thr, strict in self._device_test_plan():
                device_id = self.entry.data.get(dev_conf)
                if not device_id:
                    continue
                results["devices"][label] = await self._test_device(
                    device_id, sen_conf, direction, thr, strict, duration
                )

            # 3) Pump (optional, after confirmation)
            if include_pump:
                results["devices"]["pump"] = await self._test_pump_internal(duration)

            results["overall"] = self._test_overall(results)
            self.state["test_results"] = results
            await self.async_save_state()
            self._notify_test(results)
            await self.async_request_refresh()
            return results
        finally:
            self._test_running = False

    def _current_reservoir_pct(self) -> float | None:
        """Current reservoir level in % (calibrated ToF distance)."""
        raw = self._float_state(CONF_SENSOR_RESERVOIR)
        if raw is None:
            return None
        d_empty = self.state.get("res_dist_empty")
        d_full = self.state.get("res_dist_full")
        if d_empty is not None and d_full is not None:
            return reservoir_pct_from_distance(raw, d_empty, d_full)
        return raw  # source already provides %

    async def _test_pump_internal(self, duration: int) -> dict[str, Any]:
        """Run the pump briefly, validate via the falling reservoir level."""
        device_id = self.entry.data.get(CONF_DEVICE_PUMP)
        if not device_id:
            return {"result": "skipped", "reason": "no pump"}
        if not self.state.get("irrigation_enabled", True):
            return {"result": "skipped", "reason": "kill switch off"}
        pct_before = self._current_reservoir_pct()
        weight_before = self._float_state(CONF_SENSOR_WEIGHT)
        prior = self.hass.states.get(device_id)
        was_on = prior is not None and prior.state == "on"
        run = min(duration, 30)
        # Safety watchdog: force the pump off even if interrupted mid-run
        # (flooding protection).
        cancel_watchdog = async_call_later(
            self.hass, run + 10, functools.partial(self._auto_off, device_id)
        )
        try:
            await self._set_device(device_id, True)
            await asyncio.sleep(run)
        finally:
            cancel_watchdog()
            if not was_on:
                await self._set_device(device_id, False)
        pct_after = self._current_reservoir_pct()
        weight_after = self._float_state(CONF_SENSOR_WEIGHT)

        detail: dict[str, Any] = {"run_seconds": run}
        # Primary: reservoir must have dropped -> pump is delivering
        if pct_before is not None and pct_after is not None:
            drop = round(pct_before - pct_after, 2)
            detail["reservoir_before"] = round(pct_before, 1)
            detail["reservoir_after"] = round(pct_after, 1)
            detail["reservoir_drop_pct"] = drop
            if drop >= 0.5:
                detail["result"] = "pass"
            elif drop > 0:
                detail["result"] = "inconclusive"  # Änderung zu klein/zu kurz
            else:
                detail["result"] = "fail"  # no water pumped
        else:
            detail["result"] = "ran"  # no reservoir sensor -> just executed
            detail["reason"] = "no level sensor"
        # Sekundär (optional): Topfgewicht als Zusatzinfo
        if weight_before is not None and weight_after is not None:
            detail["weight_delta"] = round(weight_after - weight_before, 2)
        return detail

    async def async_test_pump(self, duration: int = 15) -> dict[str, Any]:
        """Test only the pump (call after the safety confirmation)."""
        if self._test_running:
            return {"overall": "running"}
        self._test_running = True
        try:
            result = await self._test_pump_internal(duration)
            existing = self.state.get("test_results") or {
                "ts": dt_util.now().isoformat(), "sensors": {}, "devices": {}
            }
            existing.setdefault("devices", {})["pump"] = result
            existing["ts"] = dt_util.now().isoformat()
            existing["overall"] = self._test_overall(existing)
            self.state["test_results"] = existing
            await self.async_save_state()
            self._notify_test(existing)
            await self.async_request_refresh()
            return result
        finally:
            self._test_running = False

    @staticmethod
    def _test_overall(results: dict[str, Any]) -> str:
        devs = results.get("devices", {})
        sens = results.get("sensors", {})
        if any(d.get("result") == "fail" for d in devs.values()):
            return "fail"
        if any(v == "unreachable" for v in sens.values()) or any(
            d.get("result") == "inconclusive" for d in devs.values()
        ):
            return "warning"
        return "pass"

    def _notify_test(self, results: dict[str, Any]) -> None:
        lines = [f"**Overall: {results.get('overall', '?').upper()}**", ""]
        for label, state in results.get("sensors", {}).items():
            lines.append(f"- Sensor {label}: {state}")
        for label, d in results.get("devices", {}).items():
            extra = f" (Δ {d.get('delta')})" if "delta" in d else ""
            lines.append(f"- {label}: {d.get('result')}{extra}")
        self._notify(
            "\n".join(lines),
            title=f"Precision Grow — Setup test {self.entry.title}",
            notification_id=f"{DOMAIN}_test_{self.entry.entry_id}",
        )

    async def async_set_harvest(
        self, wet_g: float, dry_g: float, extra_cost: float = 0.0
    ) -> None:
        loss = 0.0
        if wet_g:
            loss = round((wet_g - dry_g) / wet_g * 100.0, 1)
        self.state["harvest"] = {
            "wet_g": wet_g,
            "dry_g": dry_g,
            "extra_cost": extra_cost,
            "drying_loss_pct": loss,
        }
        await self.async_save_state()
        await self.async_request_refresh()


def _path_within(path: str, roots: list[str]) -> bool:
    """True if `path` resolves inside any of the given allowed roots."""
    try:
        rp = os.path.realpath(path)
    except OSError:
        return False
    for root in roots:
        if not root:
            continue
        try:
            root_rp = os.path.realpath(root)
            if os.path.commonpath([rp, root_rp]) == root_rp:
                return True
        except (ValueError, OSError):
            continue
    return False


def _scan_archive_summaries(media_path: str) -> dict[str, Any]:
    """Find archive summaries: {label: summary} from summary.json."""
    found: dict[str, Any] = {}
    if not media_path:
        return found
    pattern = os.path.join(media_path, "*", "archive", "*", "summary.json")
    for path in glob.glob(pattern):
        try:
            with open(path, encoding="utf-8") as fh:
                summary = json.load(fh)
        except (OSError, ValueError):
            continue
        title = summary.get("grow", "Grow")
        stamp = os.path.basename(os.path.dirname(path))
        found[f"Archive: {title} ({stamp})"] = summary
    return found
