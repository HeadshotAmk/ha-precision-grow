"""Switch entities for Precision Grow (irrigation kill switch, automatic irrigation,
climate automation)."""
from __future__ import annotations

from homeassistant.components.switch import SwitchEntity
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from . import PrecisionGrowConfigEntry
from .coordinator import PrecisionGrowCoordinator
from .entity import PrecisionGrowEntity


async def async_setup_entry(
    hass: HomeAssistant,
    entry: PrecisionGrowConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    async_add_entities([
        IrrigationEnabledSwitch(entry.runtime_data),
        AutoIrrigationSwitch(entry.runtime_data),
        AutoFullSwitch(entry.runtime_data),
        ClimateAutomationSwitch(entry.runtime_data),
        LightAutomationSwitch(entry.runtime_data),
    ])


class IrrigationEnabledSwitch(PrecisionGrowEntity, SwitchEntity):
    """Kill switch: OFF blocks all pump starts (fail-safe irrigation layer)."""

    _attr_translation_key = "irrigation_enabled"
    _attr_icon = "mdi:water-check"

    def __init__(self, coordinator: PrecisionGrowCoordinator) -> None:
        super().__init__(coordinator)
        self._attr_unique_id = f"{coordinator.entry.entry_id}_irrigation_enabled"

    @property
    def is_on(self) -> bool:
        return bool(self.coordinator.state.get("irrigation_enabled", True))

    async def async_turn_on(self, **kwargs) -> None:
        await self.coordinator.async_set_irrigation_enabled(True)

    async def async_turn_off(self, **kwargs) -> None:
        await self.coordinator.async_set_irrigation_enabled(False)


class AutoIrrigationSwitch(PrecisionGrowEntity, SwitchEntity):
    """Automatic irrigation: the integration drives the pump (default OFF).

    The state lives in the coordinator state store, so it survives restarts.
    """

    _attr_translation_key = "auto_irrigation"
    _attr_icon = "mdi:robot-outline"

    def __init__(self, coordinator: PrecisionGrowCoordinator) -> None:
        super().__init__(coordinator)
        self._attr_unique_id = f"{coordinator.entry.entry_id}_auto_irrigation"

    @property
    def is_on(self) -> bool:
        return bool(self.coordinator.state.get("auto_irrigation", False))

    async def async_turn_on(self, **kwargs) -> None:
        await self.coordinator.async_set_auto_irrigation(True)

    async def async_turn_off(self, **kwargs) -> None:
        await self.coordinator.async_set_auto_irrigation(False)


class AutoFullSwitch(PrecisionGrowEntity, SwitchEntity):
    """Full pot from the scale: field capacity and plant weight follow by themselves (default ON).

    Needs runoff that drips off the scale. Off = fixed field capacity.
    """

    _attr_translation_key = "auto_full"
    _attr_icon = "mdi:scale-balance"

    def __init__(self, coordinator: PrecisionGrowCoordinator) -> None:
        super().__init__(coordinator)
        self._attr_unique_id = f"{coordinator.entry.entry_id}_auto_full"

    @property
    def is_on(self) -> bool:
        return bool(self.coordinator.state.get("auto_full", True))

    async def async_turn_on(self, **kwargs) -> None:
        await self.coordinator.async_set_auto_full(True)

    async def async_turn_off(self, **kwargs) -> None:
        await self.coordinator.async_set_auto_full(False)


class ClimateAutomationSwitch(PrecisionGrowEntity, SwitchEntity):
    """Climate automation: the integration drives heater, humidifier & co (default OFF).

    Do not run it together with the VPD climate control blueprint.
    """

    _attr_translation_key = "climate_automation"
    _attr_icon = "mdi:thermostat-auto"

    def __init__(self, coordinator: PrecisionGrowCoordinator) -> None:
        super().__init__(coordinator)
        self._attr_unique_id = f"{coordinator.entry.entry_id}_climate_automation"

    @property
    def is_on(self) -> bool:
        return bool(self.coordinator.state.get("climate_automation", False))

    async def async_turn_on(self, **kwargs) -> None:
        await self.coordinator.async_set_climate_automation(True)

    async def async_turn_off(self, **kwargs) -> None:
        await self.coordinator.async_set_climate_automation(False)


class LightAutomationSwitch(PrecisionGrowEntity, SwitchEntity):
    """Light automation: the integration keeps the mapped light on schedule (default OFF).

    Do not run it together with the light switch of the phase scheduler blueprint.
    """

    _attr_translation_key = "light_automation"
    _attr_icon = "mdi:lightbulb-auto"

    def __init__(self, coordinator: PrecisionGrowCoordinator) -> None:
        super().__init__(coordinator)
        self._attr_unique_id = f"{coordinator.entry.entry_id}_light_automation"

    @property
    def is_on(self) -> bool:
        return bool(self.coordinator.state.get("light_automation", False))

    async def async_turn_on(self, **kwargs) -> None:
        await self.coordinator.async_set_light_automation(True)

    async def async_turn_off(self, **kwargs) -> None:
        await self.coordinator.async_set_light_automation(False)
