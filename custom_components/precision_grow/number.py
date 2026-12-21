"""Number entities for Precision Grow (targets, power price, pot size)."""
from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass

from homeassistant.components.number import (
    NumberDeviceClass,
    NumberEntity,
    NumberEntityDescription,
    NumberMode,
)
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from . import PrecisionGrowConfigEntry
from .const import (
    CONF_CONTAINER_SIZE_ML,
    CONF_FLOWER_PHOTOPERIOD,
    CONF_LEAF_OFFSET,
    CONF_PHOTOPERIOD,
    CONF_POWER_PRICE,
    CONF_TANK_VOLUME_L,
    DEFAULT_FLOWER_PHOTOPERIOD,
    DEFAULT_FLOWER_POSTPONE,
    DEFAULT_LEAF_OFFSET,
    DEFAULT_PHOTOPERIOD,
    DEFAULT_POWER_PRICE,
    DEFAULT_TANK_VOLUME_L,
    INPUT_HARVEST_DRY,
    INPUT_HARVEST_EXTRA,
    INPUT_HARVEST_WET,
    INPUT_RUNOFF_EC,
    INPUT_RUNOFF_PH,
    INPUT_RUNOFF_POT,
    MAX_POTS,
    MAX_RUNOFF_SLOTS,
    wilt_weight_key,
    INPUT_RUNOFF_PPM,
    INPUT_RUNOFF_VOLUME,
    DEFAULT_DRIPPER_FLOW,
    DEFAULT_MAX_SATURATION,
    DEFAULT_MAX_SHOTS_PER_DAY,
    NUM_FLOWER_POSTPONE,
    NUM_LIGHT_DISTANCE,
    NUM_MAX_DAILY_RUNTIME,
    NUM_DRIPPER_FLOW,
    NUM_MAX_SATURATION,
    NUM_MAX_SHOT_SECONDS,
    NUM_MAX_SHOTS_PER_DAY,
    NUM_WILT_WEIGHT,
    NUM_PPFD_AT_FULL,
    NUM_PPFD_MANUAL,
    NUM_PPFD_REF_DISTANCE,
    DEFAULT_FINAL_FLUSH_DAYS,
    DEFAULT_SAUCER_VOLUME,
    DEFAULT_TAP_HARDNESS,
    DEFAULT_TAP_WATER_EC,
    NUM_FINAL_FLUSH_DAYS,
    NUM_BUCKET_L,
    NUM_SAUCER_VOLUME,
    NUM_SUBSTRATE_DRY_G,
    NUM_TAP_HARDNESS,
    NUM_TAP_WATER_EC,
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
)
from .coordinator import PrecisionGrowCoordinator
from .entity import PrecisionGrowEntity


@dataclass(frozen=True, kw_only=True)
class PGNumberDescription(NumberEntityDescription):
    """Number description with a default function."""

    default_fn: Callable[[PrecisionGrowCoordinator], float]


NUMBERS: tuple[PGNumberDescription, ...] = (
    PGNumberDescription(
        key=CONF_PHOTOPERIOD,
        translation_key="photoperiod",
        native_min_value=0,
        native_max_value=24,
        native_step=0.5,
        native_unit_of_measurement="h",
        mode=NumberMode.SLIDER,
        icon="mdi:timer-sand",
        default_fn=lambda c: float(c._opt(CONF_PHOTOPERIOD, DEFAULT_PHOTOPERIOD)),
    ),
    PGNumberDescription(
        key=CONF_FLOWER_PHOTOPERIOD,
        translation_key="flower_photoperiod",
        native_min_value=0,
        native_max_value=24,
        native_step=0.5,
        native_unit_of_measurement="h",
        mode=NumberMode.SLIDER,
        icon="mdi:weather-night",
        default_fn=lambda c: float(
            c._opt(CONF_FLOWER_PHOTOPERIOD, DEFAULT_FLOWER_PHOTOPERIOD)
        ),
    ),
    PGNumberDescription(
        key=CONF_LEAF_OFFSET,
        translation_key="leaf_offset",
        native_min_value=0,
        native_max_value=6,
        native_step=0.5,
        native_unit_of_measurement="°C",
        mode=NumberMode.SLIDER,
        icon="mdi:leaf",
        default_fn=lambda c: float(c._opt(CONF_LEAF_OFFSET, DEFAULT_LEAF_OFFSET)),
    ),
    PGNumberDescription(
        key=CONF_POWER_PRICE,
        translation_key="power_price",
        native_min_value=0,
        native_max_value=2,
        native_step=0.01,
        native_unit_of_measurement="€/kWh",
        mode=NumberMode.BOX,
        icon="mdi:currency-eur",
        default_fn=lambda c: float(c._opt(CONF_POWER_PRICE, DEFAULT_POWER_PRICE)),
    ),
    PGNumberDescription(
        key=CONF_CONTAINER_SIZE_ML,
        translation_key="container_size",
        native_min_value=100,
        native_max_value=50000,
        native_step=100,
        native_unit_of_measurement="mL",
        device_class=NumberDeviceClass.VOLUME_STORAGE,
        mode=NumberMode.BOX,
        icon="mdi:cup",
        default_fn=lambda c: float(c._opt(CONF_CONTAINER_SIZE_ML, 3000)),
    ),
    PGNumberDescription(
        key=CONF_TANK_VOLUME_L,
        translation_key="tank_volume",
        native_min_value=1,
        native_max_value=1000,
        native_step=1,
        native_unit_of_measurement="L",
        device_class=NumberDeviceClass.VOLUME_STORAGE,
        mode=NumberMode.BOX,
        icon="mdi:storage-tank",
        default_fn=lambda c: float(c._opt(CONF_TANK_VOLUME_L, DEFAULT_TANK_VOLUME_L)),
    ),
    PGNumberDescription(
        key=NUM_FLOWER_POSTPONE,
        translation_key="flower_postpone_days",
        native_min_value=1,
        native_max_value=30,
        native_step=1,
        native_unit_of_measurement="d",
        mode=NumberMode.BOX,
        icon="mdi:calendar-clock",
        default_fn=lambda c: float(
            c.state.get("numbers", {}).get(NUM_FLOWER_POSTPONE, DEFAULT_FLOWER_POSTPONE)
            or DEFAULT_FLOWER_POSTPONE
        ),
    ),
)


def _staged(coordinator: PrecisionGrowCoordinator, key: str) -> float:
    """Value of an input field from the coordinator state (default 0)."""
    return float(coordinator.state.get("numbers", {}).get(key, 0) or 0)


# Dashboard input fields (runoff and harvest forms)
INPUT_NUMBERS: tuple[PGNumberDescription, ...] = (
    PGNumberDescription(
        key=INPUT_RUNOFF_EC,
        translation_key="runoff_ec_input",
        native_min_value=0, native_max_value=10, native_step=0.1,
        native_unit_of_measurement="mS/cm", mode=NumberMode.BOX,
        icon="mdi:lightning-bolt-circle",
        default_fn=lambda c: _staged(c, INPUT_RUNOFF_EC),
    ),
    PGNumberDescription(
        key=INPUT_RUNOFF_PH,
        translation_key="runoff_ph_input",
        native_min_value=0, native_max_value=14, native_step=0.1,
        mode=NumberMode.BOX, icon="mdi:ph",
        default_fn=lambda c: _staged(c, INPUT_RUNOFF_PH),
    ),
    PGNumberDescription(
        key=INPUT_RUNOFF_VOLUME,
        translation_key="runoff_volume_input",
        native_min_value=0, native_max_value=5000, native_step=10,
        native_unit_of_measurement="mL", mode=NumberMode.BOX, icon="mdi:cup-water",
        default_fn=lambda c: _staged(c, INPUT_RUNOFF_VOLUME),
    ),
    PGNumberDescription(
        key=INPUT_RUNOFF_PPM,
        translation_key="runoff_ppm_input",
        native_min_value=0, native_max_value=5000, native_step=10,
        mode=NumberMode.BOX, icon="mdi:counter",
        default_fn=lambda c: _staged(c, INPUT_RUNOFF_PPM),
    ),
    PGNumberDescription(
        key=INPUT_RUNOFF_POT,
        translation_key="runoff_pot_input",
        native_min_value=1, native_max_value=MAX_RUNOFF_SLOTS, native_step=1,
        mode=NumberMode.BOX,
        icon="mdi:numeric",
        default_fn=lambda c: float(c.state.get("numbers", {}).get(INPUT_RUNOFF_POT, 1) or 1),
    ),
    PGNumberDescription(
        key=INPUT_HARVEST_WET,
        translation_key="harvest_wet_input",
        native_min_value=0, native_max_value=100000, native_step=1,
        native_unit_of_measurement="g", mode=NumberMode.BOX, icon="mdi:weight",
        default_fn=lambda c: _staged(c, INPUT_HARVEST_WET),
    ),
    PGNumberDescription(
        key=INPUT_HARVEST_DRY,
        translation_key="harvest_dry_input",
        native_min_value=0, native_max_value=100000, native_step=1,
        native_unit_of_measurement="g", mode=NumberMode.BOX, icon="mdi:weight",
        default_fn=lambda c: _staged(c, INPUT_HARVEST_DRY),
    ),
    PGNumberDescription(
        key=INPUT_HARVEST_EXTRA,
        translation_key="harvest_extra_input",
        native_min_value=0, native_max_value=10000, native_step=0.5,
        native_unit_of_measurement="€", mode=NumberMode.BOX, icon="mdi:cash",
        default_fn=lambda c: _staged(c, INPUT_HARVEST_EXTRA),
    ),
)

# PPFD model (settings)
SAFETY_NUMBERS: tuple[PGNumberDescription, ...] = (
    PGNumberDescription(
        key=NUM_MAX_SHOT_SECONDS,
        translation_key="max_shot_seconds",
        native_min_value=0, native_max_value=600, native_step=5,
        native_unit_of_measurement="s", mode=NumberMode.BOX,
        icon="mdi:timer-alert",
        # User value, else derived from a 6 % shot at the flow (steering.py)
        default_fn=lambda c: float(c.max_shot_seconds()),
    ),
    PGNumberDescription(
        key=NUM_MAX_SHOTS_PER_DAY,
        translation_key="max_shots_per_day",
        native_min_value=0, native_max_value=200, native_step=1,
        mode=NumberMode.BOX, icon="mdi:counter",
        default_fn=lambda c: c._safety_num(NUM_MAX_SHOTS_PER_DAY, DEFAULT_MAX_SHOTS_PER_DAY),
    ),
    PGNumberDescription(
        key=NUM_MAX_DAILY_RUNTIME,
        translation_key="max_daily_runtime",
        native_min_value=0, native_max_value=480, native_step=1,
        native_unit_of_measurement="min", mode=NumberMode.BOX,
        icon="mdi:timer-lock",
        # User value, else one substrate volume per day at the flow (steering.py)
        default_fn=lambda c: float(c.max_daily_runtime_min()),
    ),
    PGNumberDescription(
        key=NUM_MAX_SATURATION,
        translation_key="max_saturation",
        native_min_value=0, native_max_value=100, native_step=1,
        native_unit_of_measurement="%", mode=NumberMode.BOX,
        icon="mdi:water-percent-alert",
        default_fn=lambda c: c._safety_num(NUM_MAX_SATURATION, DEFAULT_MAX_SATURATION),
    ),
    PGNumberDescription(
        key=NUM_DRIPPER_FLOW,
        translation_key="dripper_flow",
        native_min_value=0, native_max_value=1000, native_step=1,
        native_unit_of_measurement="mL/min", mode=NumberMode.BOX,
        icon="mdi:water-pump",
        default_fn=lambda c: c._safety_num(NUM_DRIPPER_FLOW, DEFAULT_DRIPPER_FLOW),
    ),
    PGNumberDescription(
        key=NUM_WILT_WEIGHT,
        translation_key="wilt_weight",
        native_min_value=0, native_max_value=50000, native_step=10,
        native_unit_of_measurement="g", mode=NumberMode.BOX,
        icon="mdi:flower-pollen-outline",
        default_fn=lambda c: _staged(c, NUM_WILT_WEIGHT),
    ),
)

# Nutrient calculator and flush (nutrients.py)
NUTRIENT_NUMBERS: tuple[PGNumberDescription, ...] = (
    PGNumberDescription(
        key=NUM_TAP_WATER_EC,
        translation_key="tap_water_ec",
        native_min_value=0, native_max_value=1.5, native_step=0.01,
        native_unit_of_measurement="mS/cm", mode=NumberMode.BOX,
        icon="mdi:water-opacity",
        default_fn=lambda c: c._safety_num(NUM_TAP_WATER_EC, DEFAULT_TAP_WATER_EC),
    ),
    PGNumberDescription(
        key=NUM_TAP_HARDNESS,
        translation_key="tap_hardness_dh",
        native_min_value=0, native_max_value=30, native_step=0.1,
        native_unit_of_measurement="°dH", mode=NumberMode.BOX,
        icon="mdi:water-check-outline",
        default_fn=lambda c: c._safety_num(NUM_TAP_HARDNESS, DEFAULT_TAP_HARDNESS),
    ),
    PGNumberDescription(
        key=NUM_FINAL_FLUSH_DAYS,
        translation_key="final_flush_days",
        native_min_value=0, native_max_value=14, native_step=1,
        native_unit_of_measurement="d", mode=NumberMode.BOX,
        icon="mdi:calendar-end",
        default_fn=lambda c: c._safety_num(NUM_FINAL_FLUSH_DAYS, DEFAULT_FINAL_FLUSH_DAYS),
    ),
    PGNumberDescription(
        key=NUM_SAUCER_VOLUME,
        translation_key="saucer_volume_ml",
        native_min_value=0, native_max_value=5000, native_step=50,
        native_unit_of_measurement="mL", mode=NumberMode.BOX,
        icon="mdi:bowl-outline",
        default_fn=lambda c: c._safety_num(NUM_SAUCER_VOLUME, DEFAULT_SAUCER_VOLUME),
    ),
    PGNumberDescription(
        key=NUM_SUBSTRATE_DRY_G,
        translation_key="substrate_dry_g",
        native_min_value=0, native_max_value=20000, native_step=1,
        native_unit_of_measurement="g", mode=NumberMode.BOX,
        icon="mdi:sack",
        default_fn=lambda c: c._safety_num(NUM_SUBSTRATE_DRY_G, 0.0),
    ),
    PGNumberDescription(
        key=NUM_BUCKET_L,
        translation_key="runoff_bucket_l",
        native_min_value=0, native_max_value=200, native_step=1,
        native_unit_of_measurement="L", mode=NumberMode.BOX,
        icon="mdi:bucket-outline",
        default_fn=lambda c: c._safety_num(NUM_BUCKET_L, 0.0),
    ),
)

def _climate(key: str, tkey: str, lo: float, hi: float, step: float, unit: str,
             default: float, icon: str) -> PGNumberDescription:
    return PGNumberDescription(
        key=key, translation_key=tkey,
        native_min_value=lo, native_max_value=hi, native_step=step,
        native_unit_of_measurement=unit, mode=NumberMode.BOX, icon=icon,
        default_fn=lambda c: c._safety_num(key, default),
    )


# Climate automation (climate.py). Night drop -1 = phase default (CCI pattern).
CLIMATE_NUMBERS: tuple[PGNumberDescription, ...] = (
    _climate(NUM_NIGHT_TEMP_DROP, "night_temp_drop", -1, 12, 0.5, "°C",
             DEFAULT_NIGHT_TEMP_DROP, "mdi:thermometer-chevron-down"),
    _climate(NUM_EXHAUST_ON_MIN, "exhaust_on_min", 0, 60, 1, "min",
             DEFAULT_EXHAUST_ON_MIN, "mdi:fan-clock"),
    _climate(NUM_EXHAUST_PERIOD_MIN, "exhaust_period_min", 0, 240, 5, "min",
             DEFAULT_EXHAUST_PERIOD_MIN, "mdi:fan-clock"),
    _climate(NUM_DEHUM_MIN_RUN, "dehumidifier_min_run_min", 0, 60, 1, "min",
             DEFAULT_DEHUM_MIN_RUN, "mdi:air-humidifier-off"),
    _climate(NUM_DEHUM_MIN_PAUSE, "dehumidifier_min_pause_min", 0, 60, 1, "min",
             DEFAULT_DEHUM_MIN_PAUSE, "mdi:air-humidifier-off"),
    _climate(NUM_HUM_LOCKOUT, "humidifier_lockout_min", 0, 120, 1, "min",
             DEFAULT_HUM_LOCKOUT, "mdi:lock-clock"),
    _climate(NUM_FAN_RUN_ON, "humidifier_fan_run_on_min", 0, 30, 1, "min",
             DEFAULT_FAN_RUN_ON, "mdi:fan-chevron-down"),
)

PPFD_NUMBERS: tuple[PGNumberDescription, ...] = (
    PGNumberDescription(
        key=NUM_PPFD_AT_FULL,
        translation_key="ppfd_at_full",
        native_min_value=0, native_max_value=2000, native_step=10,
        native_unit_of_measurement="µmol/m²/s", mode=NumberMode.BOX,
        icon="mdi:brightness-7",
        default_fn=lambda c: _staged(c, NUM_PPFD_AT_FULL),
    ),
    PGNumberDescription(
        key=NUM_PPFD_REF_DISTANCE,
        translation_key="ppfd_ref_distance",
        native_min_value=0, native_max_value=200, native_step=1,
        native_unit_of_measurement="cm", mode=NumberMode.BOX,
        icon="mdi:arrow-expand-vertical",
        default_fn=lambda c: _staged(c, NUM_PPFD_REF_DISTANCE),
    ),
    PGNumberDescription(
        key=NUM_LIGHT_DISTANCE,
        translation_key="light_distance",
        native_min_value=0, native_max_value=200, native_step=1,
        native_unit_of_measurement="cm", mode=NumberMode.BOX,
        icon="mdi:arrow-up-down",
        default_fn=lambda c: _staged(c, NUM_LIGHT_DISTANCE),
    ),
    PGNumberDescription(
        key=NUM_PPFD_MANUAL,
        translation_key="ppfd_manual",
        native_min_value=0, native_max_value=2000, native_step=10,
        native_unit_of_measurement="µmol/m²/s", mode=NumberMode.BOX,
        icon="mdi:brightness-5",
        default_fn=lambda c: _staged(c, NUM_PPFD_MANUAL),
    ),
)


async def async_setup_entry(
    hass: HomeAssistant,
    entry: PrecisionGrowConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    coordinator = entry.runtime_data
    entities: list[NumberEntity] = [
        PrecisionGrowNumber(coordinator, desc)
        for desc in (
            *NUMBERS, *INPUT_NUMBERS, *PPFD_NUMBERS, *SAFETY_NUMBERS, *NUTRIENT_NUMBERS,
            *CLIMATE_NUMBERS,
        )
    ]
    # Pots 2-4: own wilting weight (R23); pot 1 keeps the "wilt_weight_g" entity
    names = coordinator.pot_names()
    for index in range(2, coordinator.pot_count() + 1):
        key = wilt_weight_key(index)
        desc = PGNumberDescription(
            key=key,
            translation_key="wilt_weight_pot",
            native_min_value=0, native_max_value=50000, native_step=10,
            native_unit_of_measurement="g", mode=NumberMode.BOX,
            icon="mdi:flower-pollen-outline",
            default_fn=lambda c, k=key: _staged(c, k),
        )
        entities.append(PrecisionGrowNumber(
            coordinator, desc, placeholders={"pot": names[index - 1]}
        ))
    async_add_entities(entities)


class PrecisionGrowNumber(PrecisionGrowEntity, NumberEntity):
    """Einstellbarer Zahlenwert, persistiert im Coordinator-State."""

    entity_description: PGNumberDescription

    def __init__(
        self,
        coordinator: PrecisionGrowCoordinator,
        description: PGNumberDescription,
        placeholders: dict[str, str] | None = None,
    ) -> None:
        super().__init__(coordinator)
        self.entity_description = description
        self._attr_unique_id = f"{coordinator.entry.entry_id}_{description.key}"
        if placeholders:
            self._attr_translation_placeholders = placeholders

    @property
    def native_value(self) -> float:
        return self.entity_description.default_fn(self.coordinator)

    async def async_set_native_value(self, value: float) -> None:
        await self.coordinator.async_set_number(self.entity_description.key, value)
