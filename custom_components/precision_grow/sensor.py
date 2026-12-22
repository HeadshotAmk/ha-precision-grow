"""Calculated sensors for Precision Grow."""
from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass
from typing import Any

from homeassistant.components.sensor import (
    SensorDeviceClass,
    SensorEntity,
    SensorEntityDescription,
    SensorStateClass,
)
from homeassistant.const import (
    PERCENTAGE,
    UnitOfEnergy,
    UnitOfMass,
    UnitOfTemperature,
)
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from . import PrecisionGrowConfigEntry, climate
from .const import PHASES, nutrient_recommendation
from .coordinator import PrecisionGrowCoordinator
from .entity import PrecisionGrowEntity


@dataclass(frozen=True, kw_only=True)
class PGSensorDescription(SensorEntityDescription):
    """Sensor description with a value function from coordinator.data."""

    value_fn: Callable[[dict[str, Any]], Any]
    attrs_fn: Callable[[PrecisionGrowCoordinator], dict[str, Any]] | None = None


SENSORS: tuple[PGSensorDescription, ...] = (
    # --- Climate (passed through for a self-contained dashboard) ---
    PGSensorDescription(
        key="temperature",
        translation_key="temperature",
        native_unit_of_measurement=UnitOfTemperature.CELSIUS,
        device_class=SensorDeviceClass.TEMPERATURE,
        state_class=SensorStateClass.MEASUREMENT,
        value_fn=lambda d: d.get("temp"),
    ),
    PGSensorDescription(
        key="humidity",
        translation_key="humidity",
        native_unit_of_measurement="%",
        device_class=SensorDeviceClass.HUMIDITY,
        state_class=SensorStateClass.MEASUREMENT,
        value_fn=lambda d: d.get("humidity"),
    ),
    PGSensorDescription(
        key="co2",
        translation_key="co2",
        native_unit_of_measurement="ppm",
        device_class=SensorDeviceClass.CO2,
        state_class=SensorStateClass.MEASUREMENT,
        value_fn=lambda d: d.get("co2"),
    ),
    PGSensorDescription(
        key="ppfd",
        translation_key="ppfd",
        native_unit_of_measurement="µmol/m²/s",
        state_class=SensorStateClass.MEASUREMENT,
        icon="mdi:brightness-7",
        value_fn=lambda d: d.get("ppfd"),
        attrs_fn=lambda c: {"source": (c.data or {}).get("ppfd_source")},
    ),
    PGSensorDescription(
        key="brightness_pct",
        translation_key="brightness_pct",
        native_unit_of_measurement="%",
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=0,
        icon="mdi:brightness-percent",
        value_fn=lambda d: d.get("brightness_pct"),
        attrs_fn=lambda c: {"target": (c.data or {}).get("brightness_target")},
    ),
    # --- Klima ---
    PGSensorDescription(
        key="vpd",
        translation_key="vpd",
        native_unit_of_measurement="kPa",
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=2,
        icon="mdi:water-percent",
        value_fn=lambda d: d.get("vpd"),
    ),
    PGSensorDescription(
        key="lvpd",
        translation_key="lvpd",
        native_unit_of_measurement="kPa",
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=2,
        icon="mdi:leaf",
        value_fn=lambda d: d.get("lvpd"),
    ),
    PGSensorDescription(
        key="vpd_status",
        translation_key="vpd_status",
        device_class=SensorDeviceClass.ENUM,
        options=["optimal", "high", "low"],
        icon="mdi:check-circle",
        value_fn=lambda d: d.get("vpd_status"),
    ),
    PGSensorDescription(
        key="dli",
        translation_key="dli",
        native_unit_of_measurement="mol/m²/d",
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=2,
        icon="mdi:white-balance-sunny",
        value_fn=lambda d: d.get("dli"),
        attrs_fn=lambda c: {
            "target_min": (c.data or {}).get("dli_target_min"),
            "target_max": (c.data or {}).get("dli_target_max"),
            "percent_of_target": (c.data or {}).get("dli_pct"),
            "projected": (c.data or {}).get("dli_projected"),
        },
    ),
    PGSensorDescription(
        key="dli_status",
        translation_key="dli_status",
        device_class=SensorDeviceClass.ENUM,
        options=["optimal", "high", "low"],
        icon="mdi:sun-wireless",
        value_fn=lambda d: d.get("dli_status"),
    ),
    PGSensorDescription(
        key="co2_status",
        translation_key="co2_status",
        device_class=SensorDeviceClass.ENUM,
        options=["optimal", "high", "low"],
        icon="mdi:molecule-co2",
        value_fn=lambda d: d.get("co2_status"),
    ),
    # --- Climate automation (climate.py) ---
    PGSensorDescription(
        key="climate_status",
        translation_key="climate_status",
        device_class=SensorDeviceClass.ENUM,
        options=list(climate.STATUSES),
        icon="mdi:thermostat-auto",
        value_fn=lambda d: d.get("climate_status"),
        attrs_fn=lambda c: {
            "automation": (c.data or {}).get("climate_automation"),
            "advice": (c.data or {}).get("climate_advice"),
            "mode": (c.data or {}).get("climate_mode"),
            "problems": (c.data or {}).get("climate_alerts"),
            "water_less": (c.data or {}).get("climate_water_less"),
            "humidifier_tank_empty": (c.data or {}).get("climate_humidifier_tank_empty"),
            "targets": (c.data or {}).get("climate_targets"),
            "devices": (c.data or {}).get("climate_devices"),
        },
    ),
    PGSensorDescription(
        key="climate_temp_target",
        translation_key="climate_temp_target",
        native_unit_of_measurement=UnitOfTemperature.CELSIUS,
        device_class=SensorDeviceClass.TEMPERATURE,
        suggested_display_precision=1,
        icon="mdi:thermometer-auto",
        value_fn=lambda d: d.get("climate_temp_target"),
        attrs_fn=lambda c: {
            k: ((c.data or {}).get("climate_targets") or {}).get(k)
            for k in ("night", "temp", "temp_day", "temp_night", "night_drop", "heater_boost")
        },
    ),
    PGSensorDescription(
        key="climate_rh_target",
        translation_key="climate_rh_target",
        native_unit_of_measurement="%",
        device_class=SensorDeviceClass.HUMIDITY,
        suggested_display_precision=0,
        icon="mdi:water-percent",
        value_fn=lambda d: d.get("climate_rh_target"),
        attrs_fn=lambda c: {
            k: ((c.data or {}).get("climate_targets") or {}).get(k)
            for k in ("night", "rh", "rh_day", "rh_night", "vpd")
        },
    ),
    # --- Substrate / irrigation ---
    PGSensorDescription(
        key="dryback_pct",
        translation_key="dryback_pct",
        native_unit_of_measurement="%",
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=1,
        icon="mdi:water-minus",
        value_fn=lambda d: d.get("dryback_pct"),
    ),
    PGSensorDescription(
        key="dryback_status",
        translation_key="dryback_status",
        device_class=SensorDeviceClass.ENUM,
        # day / waiting: neutral, the P3 band only judges the night dryback
        options=["optimal", "high", "low", "day", "waiting"],
        icon="mdi:water-check",
        value_fn=lambda d: d.get("dryback_status"),
    ),
    PGSensorDescription(
        key="weight",
        translation_key="weight",
        native_unit_of_measurement=UnitOfMass.GRAMS,
        device_class=SensorDeviceClass.WEIGHT,
        state_class=SensorStateClass.MEASUREMENT,
        icon="mdi:scale",
        value_fn=lambda d: d.get("weight"),
    ),
    # --- Reservoir ---
    PGSensorDescription(
        key="reservoir_pct",
        translation_key="reservoir_pct",
        native_unit_of_measurement="%",
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=1,
        icon="mdi:cup-water",
        value_fn=lambda d: d.get("reservoir_pct"),
    ),
    PGSensorDescription(
        key="reservoir_status",
        translation_key="reservoir_status",
        device_class=SensorDeviceClass.ENUM,
        options=["ok", "low", "critical"],
        icon="mdi:water-alert",
        value_fn=lambda d: d.get("reservoir_status"),
    ),
    # --- Nutrients (live) ---
    PGSensorDescription(
        key="ec",
        translation_key="ec",
        native_unit_of_measurement="mS/cm",
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=2,
        icon="mdi:lightning-bolt-circle",
        value_fn=lambda d: d.get("ec"),
    ),
    PGSensorDescription(
        key="ph",
        translation_key="ph",
        device_class=SensorDeviceClass.PH,
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=2,
        icon="mdi:ph",
        value_fn=lambda d: d.get("ph"),
    ),
    PGSensorDescription(
        key="water_temp",
        translation_key="water_temp",
        native_unit_of_measurement=UnitOfTemperature.CELSIUS,
        device_class=SensorDeviceClass.TEMPERATURE,
        state_class=SensorStateClass.MEASUREMENT,
        icon="mdi:coolant-temperature",
        value_fn=lambda d: d.get("water_temp"),
    ),
    # --- Wachstum ---
    PGSensorDescription(
        key="phase",
        translation_key="phase",
        device_class=SensorDeviceClass.ENUM,
        options=list(PHASES),
        icon="mdi:sprout",
        value_fn=lambda d: d.get("phase"),
    ),
    PGSensorDescription(
        key="day_total",
        translation_key="day_total",
        native_unit_of_measurement="d",
        state_class=SensorStateClass.TOTAL_INCREASING,
        icon="mdi:calendar-range",
        value_fn=lambda d: d.get("day_total"),
    ),
    # --- Nutrient recommendation ---
    PGSensorDescription(
        key="nutrient_recommendation",
        translation_key="nutrient_recommendation",
        device_class=SensorDeviceClass.ENUM,
        options=[
            "increase_ec",
            "keep_ec",
            "reduce_ec",
            "flush",
            "check_roots",
        ],
        icon="mdi:flask",
        # Same source as the root zone recommendation, not a second opinion
        value_fn=lambda d: (
            nutrient_recommendation(d.get("recommendations")) if d.get("last_runoff") else None
        ),
        attrs_fn=lambda c: (c.data or {}).get("last_runoff") or {},
    ),
    # --- Irrigation / substrate (extended) ---
    PGSensorDescription(
        key="dryback_rate",
        translation_key="dryback_rate",
        native_unit_of_measurement="%/h",
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=2,
        icon="mdi:trending-down",
        value_fn=lambda d: d.get("dryback_rate"),
    ),
    PGSensorDescription(
        key="transpiration_rate",
        translation_key="transpiration_rate",
        native_unit_of_measurement="g/h",
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=1,
        icon="mdi:water-sync",
        value_fn=lambda d: d.get("transpiration_rate"),
    ),
    PGSensorDescription(
        key="runoff_bucket",
        translation_key="runoff_bucket",
        native_unit_of_measurement="%",
        state_class=SensorStateClass.MEASUREMENT,
        icon="mdi:bucket-outline",
        value_fn=lambda d: d.get("bucket_pct"),
        attrs_fn=lambda c: {"liters": (c.data or {}).get("bucket_l"), "estimate": True},
    ),
    PGSensorDescription(
        key="plant_weight",
        translation_key="plant_weight",
        native_unit_of_measurement=UnitOfMass.GRAMS,
        device_class=SensorDeviceClass.WEIGHT,
        state_class=SensorStateClass.MEASUREMENT,
        icon="mdi:sprout",
        value_fn=lambda d: d.get("plant_weight"),
        attrs_fn=lambda c: {
            "pots": [
                {"name": p["name"], "plant_g": p.get("plant_g"), "on_scale": p.get("on_scale")}
                for p in (c.data or {}).get("pots") or []
            ],
        },
    ),
    PGSensorDescription(
        key="p_phase",
        translation_key="p_phase",
        device_class=SensorDeviceClass.ENUM,
        options=["P0", "P1", "P2", "P3"],
        icon="mdi:clock-time-four",
        value_fn=lambda d: d.get("p_phase"),
    ),
    PGSensorDescription(
        key="shot_volume",
        translation_key="shot_volume",
        native_unit_of_measurement="mL",
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=0,
        icon="mdi:cup-water",
        value_fn=lambda d: d.get("shot_volume"),
        attrs_fn=lambda c: {
            "shot_volume_1pct": (c.data or {}).get("shot_volume_1pct"),
            "runoff_target_veg_ml": (c.data or {}).get("runoff_target_veg"),
            "runoff_target_gen_ml": (c.data or {}).get("runoff_target_gen"),
        },
    ),
    PGSensorDescription(
        key="drain_last",
        translation_key="drain_last",
        native_unit_of_measurement="mL",
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=0,
        icon="mdi:water-outline",
        value_fn=lambda d: d.get("drain_last_ml"),
        attrs_fn=lambda c: {
            "drain_pct": (c.data or {}).get("drain_last_pct"),
            "shot_ml": ((c.data or {}).get("last_drain") or {}).get("shot_ml"),
            "retained_ml": ((c.data or {}).get("last_drain") or {}).get("retained_ml"),
            "ts": ((c.data or {}).get("last_drain") or {}).get("ts"),
            "drain_today_ml": (c.data or {}).get("drain_today_ml"),
            "drain_today_pct": (c.data or {}).get("drain_today_pct"),
        },
    ),
    PGSensorDescription(
        key="drain_today_pct",
        translation_key="drain_today_pct",
        native_unit_of_measurement="%",
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=0,
        icon="mdi:water-percent",
        value_fn=lambda d: d.get("drain_today_pct"),
    ),
    # --- Steering core (steering.py) ---
    PGSensorDescription(
        key="steering_mode",
        translation_key="steering_mode",
        device_class=SensorDeviceClass.ENUM,
        options=["vegetative", "generative", "mixed"],
        icon="mdi:steering",
        value_fn=lambda d: d.get("steering_mode"),
        attrs_fn=lambda c: {
            "ec_mode": (c.data or {}).get("steering_ec_mode"),
            "dryback_mode": (c.data or {}).get("steering_dryback_mode"),
            "steering_phase": (c.data or {}).get("steering_phase"),
            "climate_phase": (c.data or {}).get("climate_phase"),
            "flower_week": (c.data or {}).get("flower_week"),
        },
    ),
    PGSensorDescription(
        key="steering_status",
        translation_key="steering_status",
        device_class=SensorDeviceClass.ENUM,
        options=[
            "ok", "wilting", "substrate_wet", "first_dryback", "saturated",
            "needs_calibration", "inactive_phase", "no_weight", "peak_missed", "pot_off", "plant_work", "flush_pump", "backup",
            "shot_missing", "drain_blocked",
        ],
        icon="mdi:sprout-outline",
        value_fn=lambda d: d.get("steering_status"),
        attrs_fn=lambda c: {
            "reason": (c.data or {}).get("steering_reason"),
            "auto_irrigation": (c.data or {}).get("auto_irrigation"),
            "dryback_safety_pct": (c.data or {}).get("dryback_safety_pct"),
            "saturation_weight": (c.data or {}).get("saturation_weight"),
            "p1_shots_today": (c.data or {}).get("p1_shots_today"),
        },
    ),
    PGSensorDescription(
        key="dryback_target_min",
        translation_key="dryback_target_min",
        native_unit_of_measurement="%",
        suggested_display_precision=0,
        icon="mdi:arrow-collapse-down",
        value_fn=lambda d: d.get("dryback_target_min"),
    ),
    PGSensorDescription(
        key="dryback_target_max",
        translation_key="dryback_target_max",
        native_unit_of_measurement="%",
        suggested_display_precision=0,
        icon="mdi:arrow-collapse-up",
        value_fn=lambda d: d.get("dryback_target_max"),
    ),
    PGSensorDescription(
        key="p3_dryback",
        translation_key="p3_dryback",
        native_unit_of_measurement="%",
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=1,
        icon="mdi:weather-night",
        value_fn=lambda d: d.get("p3_dryback_last"),
        attrs_fn=lambda c: {
            "date": (c.data or {}).get("p3_dryback_date"),
            "target_min": (c.data or {}).get("dryback_target_min"),
            "target_max": (c.data or {}).get("dryback_target_max"),
        },
    ),
    PGSensorDescription(
        key="runoff_today_pct",
        translation_key="runoff_today_pct",
        native_unit_of_measurement="%",
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=1,
        icon="mdi:water-percent",
        value_fn=lambda d: d.get("runoff_today_pct"),
        attrs_fn=lambda c: {
            "target_min": (c.data or {}).get("runoff_target_min_pct"),
            "target_max": (c.data or {}).get("runoff_target_max_pct"),
            "status": (c.data or {}).get("runoff_status"),
            "drain_today_ml": (c.data or {}).get("drain_today_ml"),
            "basis": "substrate_volume",
        },
    ),
    PGSensorDescription(
        key="next_shot",
        translation_key="next_shot",
        device_class=SensorDeviceClass.TIMESTAMP,
        icon="mdi:timer-play-outline",
        value_fn=lambda d: d.get("next_shot_at"),
        attrs_fn=lambda c: {
            "shot_volume_ml": (c.data or {}).get("shot_volume"),
            "reason": (c.data or {}).get("steering_reason"),
        },
    ),
    PGSensorDescription(
        key="last_shot_planned",
        translation_key="last_shot_planned",
        device_class=SensorDeviceClass.TIMESTAMP,
        icon="mdi:timer-stop-outline",
        value_fn=lambda d: d.get("last_shot_planned_at"),
        attrs_fn=lambda c: {
            "lead_min": (c.data or {}).get("last_shot_lead_min"),
            "dryback_rates_pct_h": (c.data or {}).get("dryback_rates"),
            "last_shot_at": (c.data or {}).get("last_shot_at"),
        },
    ),
    PGSensorDescription(
        key="flow_learned",
        translation_key="flow_learned",
        native_unit_of_measurement="mL/min",
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=0,
        icon="mdi:water-pump",
        value_fn=lambda d: d.get("flow_ml_min"),
        attrs_fn=lambda c: {
            "learned": (c.data or {}).get("flow_learned_ml_min"),
            "samples": (c.data or {}).get("flow_samples"),
            "configured": (c.data or {}).get("flow_configured_ml_min"),
        },
    ),
    # --- Wachstum (erweitert) ---
    PGSensorDescription(
        key="day_in_phase",
        translation_key="day_in_phase",
        native_unit_of_measurement="d",
        state_class=SensorStateClass.MEASUREMENT,
        icon="mdi:calendar-today",
        value_fn=lambda d: d.get("day_in_phase"),
    ),
    PGSensorDescription(
        key="week_in_phase",
        translation_key="week_in_phase",
        state_class=SensorStateClass.MEASUREMENT,
        icon="mdi:calendar-week",
        value_fn=lambda d: d.get("week_in_phase"),
    ),
    PGSensorDescription(
        key="flower_day",
        translation_key="flower_day",
        native_unit_of_measurement="d",
        state_class=SensorStateClass.MEASUREMENT,
        icon="mdi:flower",
        value_fn=lambda d: d.get("flower_day"),
    ),
    PGSensorDescription(
        key="next_training_event",
        translation_key="next_training_event",
        device_class=SensorDeviceClass.ENUM,
        options=[
            "lollipopping",
            "defoliation_1",
            "defoliation_2",
            "flush",
            "harvest_check",
        ],
        icon="mdi:content-cut",
        value_fn=lambda d: d.get("next_training_event"),
        attrs_fn=lambda c: {
            "in_days": (c.data or {}).get("next_training_in_days"),
        },
    ),
    PGSensorDescription(
        key="reservoir_liters",
        translation_key="reservoir_liters",
        native_unit_of_measurement="L",
        device_class=SensorDeviceClass.VOLUME_STORAGE,
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=1,
        icon="mdi:car-coolant-level",
        value_fn=lambda d: d.get("reservoir_liters"),
    ),
    # --- Licht ---
    PGSensorDescription(
        key="light_elapsed_pct",
        translation_key="light_elapsed_pct",
        native_unit_of_measurement="%",
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=0,
        icon="mdi:white-balance-sunny",
        value_fn=lambda d: d.get("light_elapsed_pct"),
        attrs_fn=lambda c: {
            "light_on": (c.data or {}).get("light_on"),
            "lights_on_time": (c.data or {}).get("lights_on_time"),
            "lights_off_time": (c.data or {}).get("lights_off_time"),
            "light_elapsed_min": (c.data or {}).get("light_elapsed_min"),
            "light_remaining_min": (c.data or {}).get("light_remaining_min"),
        },
    ),
    PGSensorDescription(
        key="light_remaining",
        translation_key="light_remaining",
        native_unit_of_measurement="min",
        device_class=SensorDeviceClass.DURATION,
        state_class=SensorStateClass.MEASUREMENT,
        icon="mdi:timer-outline",
        value_fn=lambda d: d.get("light_remaining_min"),
    ),
    # --- Setup-Test ---
    PGSensorDescription(
        key="test_status",
        translation_key="test_status",
        device_class=SensorDeviceClass.ENUM,
        options=["pass", "warning", "fail", "running"],
        icon="mdi:clipboard-check",
        value_fn=lambda d: d.get("test_status"),
        attrs_fn=lambda c: c.state.get("test_results") or {},
    ),
    # --- A/B-Vergleich ---
    PGSensorDescription(
        key="comparison",
        translation_key="comparison",
        icon="mdi:compare",
        value_fn=lambda d: d.get("comparison_state"),
        attrs_fn=lambda c: c.state.get("comparison") or {},
    ),
    # --- Diary ---
    PGSensorDescription(
        key="diary_count",
        translation_key="diary_count",
        native_unit_of_measurement="entries",
        state_class=SensorStateClass.TOTAL_INCREASING,
        icon="mdi:notebook",
        value_fn=lambda d: d.get("diary_count"),
        attrs_fn=lambda c: {"entries": c.diary_entries(30)},
    ),
    # --- Alerts (aggregated) ---
    PGSensorDescription(
        key="alert_level",
        translation_key="alerts",
        icon="mdi:bell-alert",
        value_fn=lambda d: d.get("alert_level"),
        attrs_fn=lambda c: {
            "count": (c.data or {}).get("alert_count"),
            "items": (c.data or {}).get("alerts"),
            "muted_until": (c.data or {}).get("alerts_muted_until"),
        },
    ),
    # --- Substrate (VWC/EC) ---
    PGSensorDescription(
        key="vwc",
        translation_key="vwc",
        native_unit_of_measurement=PERCENTAGE,
        state_class=SensorStateClass.MEASUREMENT,
        icon="mdi:water-opacity",
        value_fn=lambda d: d.get("vwc"),
        attrs_fn=lambda c: {
            "dryback_source": (c.data or {}).get("dryback_source"),
            "peak_today": c.state.get("vwc_peak"),
            "trough_today": c.state.get("vwc_trough"),
        },
    ),
    PGSensorDescription(
        key="pore_ec",
        translation_key="pore_ec",
        native_unit_of_measurement="mS/cm",
        state_class=SensorStateClass.MEASUREMENT,
        icon="mdi:flash-outline",
        value_fn=lambda d: d.get("pore_ec"),
        attrs_fn=lambda c: {
            "bulk_ec": (c.data or {}).get("substrate_ec"),
            "substrate_temp": (c.data or {}).get("substrate_temp"),
        },
    ),
    # --- Irrigation safety ---
    PGSensorDescription(
        key="irrigation_shots_today",
        translation_key="irrigation_today",
        native_unit_of_measurement="shots",
        icon="mdi:water-sync",
        value_fn=lambda d: d.get("irrigation_shots_today"),
        attrs_fn=lambda c: {
            "runtime_today_min": (c.data or {}).get("irrigation_runtime_today_min"),
            "forced_off_today": (c.data or {}).get("irrigation_forced_off_today"),
            "locked": (c.data or {}).get("irrigation_locked"),
            "lock_reasons": (c.data or {}).get("irrigation_lock_reasons"),
        },
    ),
    # --- Energy / costs ---
    PGSensorDescription(
        key="extra_costs_total",
        translation_key="extra_costs_total",
        native_unit_of_measurement="€",
        icon="mdi:cash-multiple",
        value_fn=lambda d: d.get("extra_costs_total"),
        attrs_fn=lambda c: {"entries": (c.state.get("extra_costs") or [])[-20:]},
    ),
    PGSensorDescription(
        key="energy_total_kwh",
        translation_key="energy_total_kwh",
        native_unit_of_measurement=UnitOfEnergy.KILO_WATT_HOUR,
        device_class=SensorDeviceClass.ENERGY,
        state_class=SensorStateClass.TOTAL_INCREASING,
        suggested_display_precision=3,
        value_fn=lambda d: d.get("energy_total_kwh"),
        attrs_fn=lambda c: (c.data or {}).get("energy_by_device") or {},
    ),
    PGSensorDescription(
        key="energy_cost_eur",
        translation_key="energy_cost_eur",
        native_unit_of_measurement="€",
        device_class=SensorDeviceClass.MONETARY,
        state_class=SensorStateClass.TOTAL,
        suggested_display_precision=2,
        icon="mdi:currency-eur",
        value_fn=lambda d: d.get("energy_cost_eur"),
    ),
    PGSensorDescription(
        key="energy_today_kwh",
        translation_key="energy_today_kwh",
        native_unit_of_measurement=UnitOfEnergy.KILO_WATT_HOUR,
        device_class=SensorDeviceClass.ENERGY,
        state_class=SensorStateClass.TOTAL_INCREASING,
        suggested_display_precision=2,
        value_fn=lambda d: d.get("energy_today_kwh"),
    ),
    PGSensorDescription(
        key="energy_today_cost_eur",
        translation_key="energy_today_cost_eur",
        native_unit_of_measurement="€",
        suggested_display_precision=2,
        icon="mdi:cash-clock",
        value_fn=lambda d: d.get("energy_today_cost_eur"),
    ),
    PGSensorDescription(
        key="daily_cost_eur",
        translation_key="daily_cost_eur",
        native_unit_of_measurement="€",
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=2,
        icon="mdi:cash-clock",
        value_fn=lambda d: d.get("daily_cost_eur"),
    ),
    PGSensorDescription(
        key="cost_per_gram",
        translation_key="cost_per_gram",
        native_unit_of_measurement="€/g",
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=2,
        icon="mdi:scale-balance",
        value_fn=lambda d: d.get("cost_per_gram"),
        attrs_fn=lambda c: c.state.get("harvest") or {},
    ),
    # --- Root zone (logs, rootzone.py) ---
    PGSensorDescription(
        key="substrate_ec_estimate",
        translation_key="substrate_ec_estimate",
        native_unit_of_measurement="mS/cm",
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=2,
        icon="mdi:flask-outline",
        value_fn=lambda d: d.get("substrate_ec_estimate"),
        attrs_fn=lambda c: {
            "lower_bound": True,
            "aged": (c.data or {}).get("substrate_ec_aged"),
            "trend": (c.data or {}).get("substrate_ec_trend"),
            "athena_reference_band": _lst((c.data or {}).get("substrate_ec_reference")),
            "pots": (c.data or {}).get("rootzone_pots") or [],
        },
    ),
    PGSensorDescription(
        key="ec_ratio",
        translation_key="ec_ratio",
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=2,
        icon="mdi:division",
        value_fn=lambda d: d.get("ec_ratio"),
        attrs_fn=lambda c: {
            "target_band": _lst((c.data or {}).get("ec_ratio_band")),
            # Not Athena: target as distance to the feed EC (mS/cm)
            "target_offset": _lst((c.data or {}).get("ec_offset_band")),
            "delta": (c.data or {}).get("ec_delta"),
            "feed_ec": (c.data or {}).get("feed_ec"),
        },
    ),
    PGSensorDescription(
        key="ec_ratio_status",
        translation_key="ec_ratio_status",
        device_class=SensorDeviceClass.ENUM,
        options=["optimal", "high", "low"],
        icon="mdi:scale-unbalanced",
        value_fn=lambda d: d.get("ec_ratio_status"),
    ),
    PGSensorDescription(
        key="runoff_ph_delta",
        translation_key="runoff_ph_delta",
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=2,
        icon="mdi:ph",
        value_fn=lambda d: d.get("runoff_ph_delta"),
        attrs_fn=lambda c: {
            "worst_pot_delta": (c.data or {}).get("runoff_ph_delta_worst"),
            "feed_ph": (c.data or {}).get("feed_ph"),
            "runoff_ph_target": _lst((c.data or {}).get("runoff_ph_band")),
        },
    ),
    PGSensorDescription(
        key="runoff_ph_status",
        translation_key="runoff_ph_status",
        device_class=SensorDeviceClass.ENUM,
        options=["ok", "too_wet"],
        icon="mdi:water-alert",
        value_fn=lambda d: d.get("runoff_ph_status"),
    ),
    PGSensorDescription(
        key="days_without_runoff",
        translation_key="days_without_runoff",
        native_unit_of_measurement="d",
        state_class=SensorStateClass.MEASUREMENT,
        icon="mdi:water-off",
        value_fn=lambda d: d.get("days_without_runoff"),
    ),
    PGSensorDescription(
        key="steering_bias",
        translation_key="steering_bias",
        device_class=SensorDeviceClass.ENUM,
        options=["vegetative", "generative", "neutral"],
        icon="mdi:tune-variant",
        value_fn=lambda d: d.get("steering_bias"),
        attrs_fn=lambda c: {
            "level": (c.data or {}).get("steering_bias_level"),
            "reason": (c.data or {}).get("steering_bias_reason"),
            "climate_ok": (c.data or {}).get("climate_ok"),
            "p2_trigger_pct": (c.data or {}).get("p2_trigger_pct"),
            "p2_shot_factor": (c.data or {}).get("p2_shot_factor"),
            "dryback_raised": (c.data or {}).get("dryback_raised"),
        },
    ),
    PGSensorDescription(
        key="rootzone_recommendation",
        translation_key="rootzone_recommendation",
        device_class=SensorDeviceClass.ENUM,
        options=[
            "ok", "log_runoff", "log_fresh_runoff", "no_runoff", "root_zone_wet",
            "feed_ec_lower", "feed_ec_higher", "feed_ph_lower", "feed_ph_higher", "flush",
        ],
        icon="mdi:lightbulb-on-outline",
        value_fn=lambda d: d.get("recommendation"),
        attrs_fn=lambda c: {
            "text": ((c.data or {}).get("recommendations") or [{}])[0].get("text"),
            "all": (c.data or {}).get("recommendations") or [],
        },
    ),
    PGSensorDescription(
        key="feed_ec",
        translation_key="feed_ec",
        native_unit_of_measurement="mS/cm",
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=2,
        icon="mdi:cup-water",
        value_fn=lambda d: d.get("feed_ec"),
        attrs_fn=lambda c: {
            "last_fill": (c.data or {}).get("last_tank_fill"),
            "fills": (c.state.get("tank_log") or [])[-10:],
        },
    ),
)


def _mix(c: PrecisionGrowCoordinator) -> dict[str, Any]:
    return (c.data or {}).get("mix") or {}


def _mix_attrs(c: PrecisionGrowCoordinator) -> dict[str, Any]:
    """Shared attributes of the mix sensors (refill volume, order, warnings)."""
    m = _mix(c)
    if not m:
        return {}
    return {
        "volume_l": m.get("volume_l"),
        "volume_source": m.get("volume_source"),
        "stage": m.get("stage"),
        "dose_pct": m.get("dose_pct"),
        "recipe_ml_per_l": m.get("recipe_ml_per_l"),
        "tap_ec": m.get("tap_ec"),
        "calmag_factor": m.get("calmag_factor"),
        # items: {"key", "params", "text"} (key/params translated in the panel)
        "order": m.get("order") or [],
        "warnings": m.get("warnings") or [],
        "notes": m.get("notes") or [],
    }


def _ml_sensor(key: str, field: str, icon: str) -> PGSensorDescription:
    return PGSensorDescription(
        key=key,
        translation_key=key,
        native_unit_of_measurement="mL",
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=1,
        icon=icon,
        value_fn=lambda d, f=field: (d.get("mix") or {}).get(f),
        attrs_fn=_mix_attrs,
    )


# --- Nutrient calculator and flush (nutrients.py) ---
NUTRIENT_SENSORS: tuple[PGSensorDescription, ...] = (
    _ml_sensor("mix_micro_ml", "micro_ml", "mdi:flask-outline"),
    _ml_sensor("mix_bloom_ml", "bloom_ml", "mdi:flask"),
    _ml_sensor("mix_calmag_ml", "calmag_ml", "mdi:flask-empty-outline"),
    PGSensorDescription(
        key="mix_expected_ec",
        translation_key="mix_expected_ec",
        native_unit_of_measurement="mS/cm",
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=2,
        icon="mdi:flash-triangle-outline",
        value_fn=lambda d: (d.get("mix") or {}).get("expected_ec"),
        attrs_fn=lambda c: {
            "ec_per_mlpl": _mix(c).get("ec_per_mlpl"),
            "expected_add_ec": _mix(c).get("expected_add_ec"),
            "target_band": _mix(c).get("target_band"),
        },
    ),
    PGSensorDescription(
        key="mix_target_ec",
        translation_key="mix_target_ec",
        native_unit_of_measurement="mS/cm",
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=2,
        icon="mdi:target",
        value_fn=lambda d: (d.get("mix") or {}).get("target_ec"),
        attrs_fn=lambda c: {
            "reason": ((c.data or {}).get("feed_ec_target") or {}).get("reason"),
            "base_ec": ((c.data or {}).get("feed_ec_target") or {}).get("base_ec"),
            "step": ((c.data or {}).get("feed_ec_target") or {}).get("step"),
            "recipe_ec": (c.data or {}).get("recipe_target_ec"),
            "target_band": _mix(c).get("target_band"),
        },
    ),
    PGSensorDescription(
        key="nutrient_stage",
        translation_key="nutrient_stage",
        device_class=SensorDeviceClass.ENUM,
        options=["veg", "bloom", "final_flush", "seedling"],
        icon="mdi:sprout-outline",
        value_fn=lambda d: d.get("nutrient_stage"),
        attrs_fn=lambda c: {
            "dose_pct": round(float((c.data or {}).get("nutrient_dose_default") or 0) * 100),
            "days_to_final_flush": (c.data or {}).get("days_to_final_flush"),
            "final_flush_days": c.final_flush_days(),
        },
    ),
    PGSensorDescription(
        key="ec_per_ml_learned",
        translation_key="ec_per_ml_learned",
        native_unit_of_measurement="mS/cm per mL/L",
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=3,
        icon="mdi:school-outline",
        value_fn=lambda d: d.get("ec_per_mlpl"),
        attrs_fn=lambda c: {
            "samples": (c.data or {}).get("ec_per_mlpl_samples"),
            "default": 0.40,
        },
    ),
    PGSensorDescription(
        key="flush_status",
        translation_key="flush_status",
        device_class=SensorDeviceClass.ENUM,
        options=[
            "idle", "running", "complete", "stopped", "saucer_full", "lights_off",
            "locked", "max_shots", "wait_pump", "wait_tank", "cancelled",
        ],
        icon="mdi:water-sync",
        value_fn=lambda d: (d.get("flush") or {}).get("status") or "idle",
        attrs_fn=lambda c: {
            **{k: v for k, v in ((c.data or {}).get("flush") or {}).items() if k != "status"},
            "recipe": (c.data or {}).get("flush_recipe"),
            "check": (c.data or {}).get("flush_check"),
        },
    ),
)


def _lst(value: Any) -> Any:
    return list(value) if isinstance(value, tuple) else value


@dataclass(frozen=True, kw_only=True)
class PGPotSensorDescription(SensorEntityDescription):
    """Per-pot sensor: value from ``coordinator.data["pots"][index]``."""

    field: str


POT_SENSORS: tuple[PGPotSensorDescription, ...] = (
    PGPotSensorDescription(
        key="weight",
        translation_key="pot_weight",
        field="weight",
        native_unit_of_measurement=UnitOfMass.GRAMS,
        device_class=SensorDeviceClass.WEIGHT,
        state_class=SensorStateClass.MEASUREMENT,
    ),
    PGPotSensorDescription(
        key="dryback",
        translation_key="pot_dryback",
        field="dryback_pct",
        native_unit_of_measurement=PERCENTAGE,
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=1,
        icon="mdi:water-minus",
    ),
    PGPotSensorDescription(
        key="runoff_today",
        translation_key="pot_runoff_today",
        field="runoff_today_pct",
        native_unit_of_measurement=PERCENTAGE,
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=1,
        icon="mdi:water-outline",
    ),
)


async def async_setup_entry(
    hass: HomeAssistant,
    entry: PrecisionGrowConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    """Sensoren einrichten."""
    coordinator = entry.runtime_data
    entities: list[SensorEntity] = [
        PrecisionGrowSensor(coordinator, desc) for desc in (*SENSORS, *NUTRIENT_SENSORS)
    ]
    # Per-pot sensors only with more than one pot (pot 1 = the "weight" sensor)
    if coordinator.pot_count() > 1:
        names = coordinator.pot_names()
        for index in range(1, coordinator.pot_count() + 1):
            entities.extend(
                PrecisionGrowPotSensor(coordinator, desc, index, names[index - 1])
                for desc in POT_SENSORS
            )
    async_add_entities(entities)


class PrecisionGrowSensor(PrecisionGrowEntity, SensorEntity):
    """Generischer berechneter Sensor."""

    entity_description: PGSensorDescription

    def __init__(
        self,
        coordinator: PrecisionGrowCoordinator,
        description: PGSensorDescription,
    ) -> None:
        super().__init__(coordinator)
        self.entity_description = description
        self._attr_unique_id = f"{coordinator.entry.entry_id}_{description.key}"

    @property
    def native_value(self) -> Any:
        return self.entity_description.value_fn(self.coordinator.data or {})

    @property
    def extra_state_attributes(self) -> dict[str, Any] | None:
        if self.entity_description.attrs_fn:
            return self.entity_description.attrs_fn(self.coordinator)
        return None


class PrecisionGrowPotSensor(PrecisionGrowEntity, SensorEntity):
    """Reading of one pot (weight, dryback, runoff today)."""

    entity_description: PGPotSensorDescription

    def __init__(
        self,
        coordinator: PrecisionGrowCoordinator,
        description: PGPotSensorDescription,
        index: int,
        name: str,
    ) -> None:
        super().__init__(coordinator)
        self.entity_description = description
        self._index = index
        self._attr_unique_id = f"{coordinator.entry.entry_id}_pot{index}_{description.key}"
        self._attr_translation_placeholders = {"pot": name}

    def _pot(self) -> dict[str, Any]:
        pots = (self.coordinator.data or {}).get("pots") or []
        return pots[self._index - 1] if self._index - 1 < len(pots) else {}

    @property
    def native_value(self) -> Any:
        return self._pot().get(self.entity_description.field)

    @property
    def extra_state_attributes(self) -> dict[str, Any] | None:
        if self.entity_description.key != "weight":
            return None
        pot = self._pot()
        return {
            k: pot.get(k)
            for k in ("name", "field_capacity", "dry_weight", "saturation_weight",
                      "wilt_weight", "calibrated", "runoff_today_ml")
        }
