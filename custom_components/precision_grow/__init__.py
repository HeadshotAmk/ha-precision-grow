"""Precision Grow — HACS custom integration for indoor growers."""
from __future__ import annotations

import logging

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import EVENT_HOMEASSISTANT_STARTED
from homeassistant.core import CoreState, HomeAssistant
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.typing import ConfigType

from .blueprint_sync import sync_blueprints
from .const import DOMAIN, PLATFORMS, migrate_entry_data_v1
from .coordinator import PrecisionGrowCoordinator
from .panel import async_remove_panel, async_setup_panel

_LOGGER = logging.getLogger(__name__)

PrecisionGrowConfigEntry = ConfigEntry[PrecisionGrowCoordinator]

_BLUEPRINT_SYNC_KEY = f"{DOMAIN}_blueprint_sync_done"

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)


async def _async_sync_blueprints(hass: HomeAssistant) -> None:
    """Install the shipped blueprints once per HA start."""
    if hass.data.get(_BLUEPRINT_SYNC_KEY):
        return
    hass.data[_BLUEPRINT_SYNC_KEY] = True
    plan = await hass.async_add_executor_job(sync_blueprints, hass.config.config_dir)
    if plan["install"]:
        _LOGGER.info("Installed blueprints: %s", ", ".join(plan["install"]))
    if plan["update"]:
        _LOGGER.info("Updated blueprints: %s", ", ".join(plan["update"]))
    for name in plan["skip_modified"]:
        _LOGGER.warning(
            "Blueprint %s was modified locally and is not overwritten; delete it "
            "from /config/blueprints/automation/HeadshotAmk/ to get the new version",
            name,
        )
    if not (plan["install"] or plan["update"]):
        return

    async def _reload(_event=None) -> None:
        if hass.services.has_service("automation", "reload"):
            hass.async_create_task(
                hass.services.async_call("automation", "reload", blocking=False)
            )

    if hass.state is CoreState.running:
        await _reload()
    else:
        hass.bus.async_listen_once(EVENT_HOMEASSISTANT_STARTED, _reload)


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Install blueprints; the panel is added with the first grow."""
    await _async_sync_blueprints(hass)
    return True


async def async_migrate_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Migrate old config entries.

    Version 1 -> 2: multi-pot. The single weight sensor becomes pot 1
    (``data["pots"]``); entity unique_ids and the state store are unchanged.
    """
    if entry.version > 2:
        return False  # downgrade from a newer version
    if entry.version == 1:
        hass.config_entries.async_update_entry(
            entry, data=migrate_entry_data_v1(dict(entry.data)), version=2
        )
        _LOGGER.info("Migrated %s to config entry version 2 (pots)", entry.title)
    return True


async def async_setup_entry(
    hass: HomeAssistant, entry: PrecisionGrowConfigEntry
) -> bool:
    """Set up the integration from a config entry."""
    coordinator = PrecisionGrowCoordinator(hass, entry)
    await coordinator.async_load_state()
    await coordinator.async_ensure_dirs()
    await coordinator.async_config_entry_first_refresh()

    entry.runtime_data = coordinator
    # Gone since v0.13.0 (flush_volume_ml, automatic emergency limit)
    registry = er.async_get(hass)
    gone = ["saucer_volume_ml", "wilt_weight_g", *(f"wilt_weight_g_pot{i}" for i in (2, 3, 4))]
    for key in gone:
        old = registry.async_get_entity_id("number", DOMAIN, f"{entry.entry_id}_{key}")
        if old:
            registry.async_remove(old)
    await coordinator.async_collect_compare_sources()

    # Irrigation safety layer: watch the mapped pump entity
    unsub_pump = await coordinator.async_setup_pump_guard()
    if unsub_pump is not None:
        entry.async_on_unload(unsub_pump)
    entry.async_on_unload(coordinator.cancel_pump_watchdog)

    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    entry.async_on_unload(entry.add_update_listener(_async_update_listener))

    # Register services (idempotent)
    from .services import async_setup_services

    await async_setup_services(hass)

    # Sidebar panel (registered once, shared by all grows)
    await async_setup_panel(hass)
    return True


async def async_unload_entry(
    hass: HomeAssistant, entry: PrecisionGrowConfigEntry
) -> bool:
    """Unload a config entry."""
    unload_ok = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    if unload_ok:
        # A reload (options change) must not lose the changes since the last write
        await entry.runtime_data.async_save_state()
    # Remove services once the last grow is unloaded.
    if unload_ok and len(hass.config_entries.async_entries(DOMAIN)) <= 1:
        from .services import async_unload_services

        async_unload_services(hass)
        async_remove_panel(hass)
    return unload_ok


async def _async_update_listener(
    hass: HomeAssistant, entry: PrecisionGrowConfigEntry
) -> None:
    """Reload on options change."""
    await hass.config_entries.async_reload(entry.entry_id)
