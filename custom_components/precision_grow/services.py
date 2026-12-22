"""Services for Precision Grow: logs, phases, harvest, nutrient calculator and flush."""
from __future__ import annotations

import voluptuous as vol

from homeassistant.core import (
    HomeAssistant,
    ServiceCall,
    ServiceResponse,
    SupportsResponse,
)
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import config_validation as cv

from .const import DOMAIN, MAX_POTS, PHASES
from .phase_flow import next_phase
from .coordinator import PrecisionGrowCoordinator

SERVICE_LOG_RUNOFF = "log_runoff"
SERVICE_LOG_TANK_FILL = "log_tank_fill"
SERVICE_ADVANCE_PHASE = "advance_phase"
SERVICE_SET_PHASE = "set_phase"
SERVICE_SET_HARVEST = "set_harvest"
SERVICE_EXPORT_CSV = "export_csv"
SERVICE_ADD_DIARY = "add_diary_entry"
SERVICE_TEST_SETUP = "test_setup"
SERVICE_TEST_PUMP = "test_pump"
SERVICE_ARCHIVE_GROW = "archive_grow"
SERVICE_CONFIRM_FLOWER = "confirm_flower_switch"
SERVICE_POSTPONE_FLOWER = "postpone_flower_switch"
SERVICE_ADD_EXTRA_COST = "add_extra_cost"
SERVICE_MUTE_ALERTS = "mute_alerts"
SERVICE_CALCULATE_MIX = "calculate_mix"
SERVICE_START_FLUSH = "start_flush"
SERVICE_STOP_FLUSH = "stop_flush"
SERVICE_CONFIRM_FLUSH = "confirm_flush"
SERVICE_CALIBRATE_POT = "calibrate_pot"
SERVICE_REPOT = "repot"
SERVICE_SET_SUBSTRATE = "set_substrate"
SERVICE_RESET_SAFETY = "reset_safety_limits"

ATTR_ENTRY_ID = "entry_id"

def _runoff_values(data: dict) -> dict:
    """Accept ``ec``/``ph`` (new) or ``runoff_ec``/``runoff_ph`` (old)."""
    if data.get("ec") is None and data.get("runoff_ec") is None:
        raise vol.Invalid("ec (or runoff_ec) is required")
    if data.get("ph") is None and data.get("runoff_ph") is None:
        raise vol.Invalid("ph (or runoff_ph) is required")
    return data


_EC = vol.All(vol.Coerce(float), vol.Range(min=0, max=20))
_PH = vol.All(vol.Coerce(float), vol.Range(min=0, max=14))
_ML = vol.All(vol.Coerce(float), vol.Range(min=0))

_RUNOFF_SCHEMA = vol.All(
    vol.Schema(
        {
            vol.Optional(ATTR_ENTRY_ID): cv.string,
            vol.Optional("pot"): vol.Any(vol.Coerce(int), cv.string),
            vol.Optional("ec"): _EC,
            vol.Optional("ph"): _PH,
            vol.Optional("runoff_ec"): _EC,
            vol.Optional("runoff_ph"): _PH,
            vol.Optional("volume_ml"): _ML,
            vol.Optional("ppm"): vol.Coerce(float),
            vol.Optional("fresh", default=False): cv.boolean,
            vol.Optional("note", default=""): cv.string,
        }
    ),
    _runoff_values,
)

_TANK_FILL_SCHEMA = vol.Schema(
    {
        vol.Optional(ATTR_ENTRY_ID): cv.string,
        vol.Optional("volume_l"): vol.All(vol.Coerce(float), vol.Range(min=0, max=10000)),
        vol.Optional("added_l"): vol.All(vol.Coerce(float), vol.Range(min=0, max=10000)),
        vol.Required("ec"): _EC,
        vol.Required("ph"): _PH,
        vol.Optional("micro_ml"): _ML,
        vol.Optional("bloom_ml"): _ML,
        vol.Optional("calmag_ml"): _ML,
        vol.Optional("note", default=""): cv.string,
    }
)

_PHASE_SCHEMA = vol.Schema(
    {
        vol.Optional(ATTR_ENTRY_ID): cv.string,
        vol.Required("phase"): vol.In(PHASES),
    }
)

_ADVANCE_SCHEMA = vol.Schema({vol.Optional(ATTR_ENTRY_ID): cv.string})

_EXPORT_SCHEMA = vol.Schema({vol.Optional(ATTR_ENTRY_ID): cv.string})

_DIARY_SCHEMA = vol.Schema(
    {
        vol.Optional(ATTR_ENTRY_ID): cv.string,
        vol.Optional("comment", default=""): cv.string,
        vol.Optional("image", default=""): cv.string,
    }
)

_TEST_SETUP_SCHEMA = vol.Schema(
    {
        vol.Optional(ATTR_ENTRY_ID): cv.string,
        vol.Optional("include_pump", default=False): cv.boolean,
        vol.Optional("duration", default=60): vol.All(vol.Coerce(int), vol.Range(min=5, max=300)),
    }
)

_TEST_PUMP_SCHEMA = vol.Schema(
    {
        vol.Optional(ATTR_ENTRY_ID): cv.string,
        vol.Optional("duration", default=15): vol.All(vol.Coerce(int), vol.Range(min=1, max=60)),
    }
)

_EXTRA_COST_SCHEMA = vol.Schema(
    {
        vol.Optional(ATTR_ENTRY_ID): cv.string,
        vol.Required("amount"): vol.Coerce(float),
        vol.Optional("note", default=""): cv.string,
    }
)

_MUTE_SCHEMA = vol.Schema(
    {
        vol.Optional(ATTR_ENTRY_ID): cv.string,
        vol.Optional("minutes", default=60): vol.All(
            vol.Coerce(int), vol.Range(min=1, max=1440)
        ),
    }
)

_MIX_SCHEMA = vol.Schema(
    {
        vol.Optional(ATTR_ENTRY_ID): cv.string,
        vol.Optional("volume_l"): vol.All(vol.Coerce(float), vol.Range(min=0.1, max=10000)),
        vol.Optional("target_ec"): vol.All(vol.Coerce(float), vol.Range(min=0, max=10)),
        vol.Optional("stage"): vol.In(["veg", "bloom", "final_flush"]),
    }
)

_POT = vol.All(vol.Coerce(int), vol.Range(min=1, max=MAX_POTS))
_SUBSTRATE_G = vol.All(vol.Coerce(float), vol.Range(min=0, max=20000))

# Both change one pot of one grow: the grow has to be named
_REPOT_SCHEMA = vol.Schema(
    {
        vol.Required(ATTR_ENTRY_ID): cv.string,
        vol.Required("action"): vol.In(["start", "size", "finish", "cancel"]),
        vol.Optional("container_size_ml"): vol.All(vol.Coerce(float), vol.Range(min=100, max=50000)),
    }
)

_CALIBRATE_POT_SCHEMA = vol.Schema(
    {
        vol.Required(ATTR_ENTRY_ID): cv.string,
        vol.Required("pot"): _POT,
        vol.Required("step"): vol.In(["empty", "full"]),
    }
)

_SUBSTRATE_SCHEMA = vol.Schema(
    {
        vol.Required(ATTR_ENTRY_ID): cv.string,
        vol.Required("pot"): _POT,
        vol.Required("coco_g"): _SUBSTRATE_G,
        vol.Optional("perlite_g", default=0.0): _SUBSTRATE_G,
    }
)

_HARVEST_SCHEMA = vol.Schema(
    {
        vol.Optional(ATTR_ENTRY_ID): cv.string,
        vol.Required("wet_g"): vol.Coerce(float),
        vol.Required("dry_g"): vol.Coerce(float),
        vol.Optional("extra_cost", default=0.0): vol.Coerce(float),
    }
)


def _coordinators(
    hass: HomeAssistant, entry_id: str | None
) -> list[PrecisionGrowCoordinator]:
    """Resolve the coordinator(s) for the service call."""
    entries = hass.config_entries.async_entries(DOMAIN)
    coords: list[PrecisionGrowCoordinator] = []
    for entry in entries:
        if entry_id and entry.entry_id != entry_id:
            continue
        coord = getattr(entry, "runtime_data", None)
        if coord is not None:
            coords.append(coord)
    if not coords:
        raise ServiceValidationError("No active Precision Grow entry found.")
    return coords


async def async_setup_services(hass: HomeAssistant) -> None:
    """Register services (idempotent)."""
    if hass.services.has_service(DOMAIN, SERVICE_LOG_RUNOFF):
        return

    async def _log_runoff(call: ServiceCall) -> None:
        d = call.data
        ec = d.get("ec") if d.get("ec") is not None else d.get("runoff_ec")
        ph = d.get("ph") if d.get("ph") is not None else d.get("runoff_ph")
        for c in _coordinators(hass, d.get(ATTR_ENTRY_ID)):
            try:
                await c.async_log_runoff(
                    runoff_ec=ec,
                    runoff_ph=ph,
                    volume_ml=d.get("volume_ml"),
                    ppm=d.get("ppm"),
                    note=d.get("note", ""),
                    pot=d.get("pot"),
                    fresh=d.get("fresh", False),
                )
            except ValueError as err:
                raise ServiceValidationError(str(err)) from err

    async def _log_tank_fill(call: ServiceCall) -> None:
        d = call.data
        for c in _coordinators(hass, d.get(ATTR_ENTRY_ID)):
            await c.async_log_tank_fill(
                volume_l=d.get("volume_l"),
                added_l=d.get("added_l"),
                ec=d["ec"],
                ph=d["ph"],
                micro_ml=d.get("micro_ml"),
                bloom_ml=d.get("bloom_ml"),
                calmag_ml=d.get("calmag_ml"),
                note=d.get("note", ""),
            )

    async def _advance_phase(call: ServiceCall) -> None:
        for c in _coordinators(hass, call.data.get(ATTR_ENTRY_ID)):
            await c.async_set_phase(next_phase(c.phase, PHASES))

    async def _set_phase(call: ServiceCall) -> None:
        for c in _coordinators(hass, call.data.get(ATTR_ENTRY_ID)):
            await c.async_set_phase(call.data["phase"])

    async def _add_extra_cost(call: ServiceCall) -> None:
        for c in _coordinators(hass, call.data.get(ATTR_ENTRY_ID)):
            await c.async_add_extra_cost(
                amount=call.data["amount"],
                note=call.data.get("note", ""),
            )

    async def _mute_alerts(call: ServiceCall) -> None:
        for c in _coordinators(hass, call.data.get(ATTR_ENTRY_ID)):
            await c.async_mute_alerts(call.data.get("minutes", 60))

    async def _set_harvest(call: ServiceCall) -> None:
        for c in _coordinators(hass, call.data.get(ATTR_ENTRY_ID)):
            await c.async_set_harvest(
                wet_g=call.data["wet_g"],
                dry_g=call.data["dry_g"],
                extra_cost=call.data.get("extra_cost", 0.0),
            )

    async def _export_csv(call: ServiceCall) -> None:
        for c in _coordinators(hass, call.data.get(ATTR_ENTRY_ID)):
            await c.async_export_and_notify()

    async def _add_diary(call: ServiceCall) -> None:
        for c in _coordinators(hass, call.data.get(ATTR_ENTRY_ID)):
            await c.async_save_diary_today(
                comment=call.data.get("comment") or None,
                image=call.data.get("image") or None,
            )

    async def _calculate_mix(call: ServiceCall) -> ServiceResponse:
        coords = _coordinators(hass, call.data.get(ATTR_ENTRY_ID))
        try:
            return coords[0].calculate_mix(
                volume_l=call.data.get("volume_l"),
                target_ec=call.data.get("target_ec"),
                stage=call.data.get("stage"),
            )
        except ValueError as err:
            raise ServiceValidationError(str(err)) from err

    async def _start_flush(call: ServiceCall) -> None:
        for c in _coordinators(hass, call.data.get(ATTR_ENTRY_ID)):
            try:
                await c.async_start_flush()
            except ValueError as err:
                raise ServiceValidationError(str(err)) from err

    async def _confirm_flush(call: ServiceCall) -> None:
        for c in _coordinators(hass, call.data.get(ATTR_ENTRY_ID)):
            try:
                await c.async_confirm_flush()
            except ValueError as err:
                raise ServiceValidationError(str(err)) from err

    async def _stop_flush(call: ServiceCall) -> None:
        for c in _coordinators(hass, call.data.get(ATTR_ENTRY_ID)):
            await c.async_stop_flush()

    async def _repot(call: ServiceCall) -> None:
        for c in _coordinators(hass, call.data[ATTR_ENTRY_ID]):
            try:
                await c.async_repot(call.data["action"], call.data.get("container_size_ml"))
            except ValueError as err:
                raise ServiceValidationError(str(err)) from err

    async def _calibrate_pot(call: ServiceCall) -> None:
        for c in _coordinators(hass, call.data[ATTR_ENTRY_ID]):
            try:
                await c.async_calibrate_pot(call.data["pot"] - 1, call.data["step"])
            except ValueError as err:
                raise ServiceValidationError(str(err)) from err

    async def _set_substrate(call: ServiceCall) -> None:
        for c in _coordinators(hass, call.data[ATTR_ENTRY_ID]):
            try:
                await c.async_set_substrate(
                    call.data["pot"] - 1, call.data["coco_g"], call.data["perlite_g"]
                )
            except ValueError as err:
                raise ServiceValidationError(str(err)) from err

    async def _reset_safety(call: ServiceCall) -> None:
        for c in _coordinators(hass, call.data.get(ATTR_ENTRY_ID)):
            await c.async_reset_safety()

    hass.services.async_register(DOMAIN, SERVICE_REPOT, _repot, _REPOT_SCHEMA)
    hass.services.async_register(
        DOMAIN, SERVICE_CALIBRATE_POT, _calibrate_pot, _CALIBRATE_POT_SCHEMA
    )
    hass.services.async_register(DOMAIN, SERVICE_SET_SUBSTRATE, _set_substrate, _SUBSTRATE_SCHEMA)
    hass.services.async_register(DOMAIN, SERVICE_RESET_SAFETY, _reset_safety, _EXPORT_SCHEMA)
    hass.services.async_register(
        DOMAIN, SERVICE_CALCULATE_MIX, _calculate_mix, _MIX_SCHEMA,
        supports_response=SupportsResponse.ONLY,
    )
    hass.services.async_register(DOMAIN, SERVICE_START_FLUSH, _start_flush, _EXPORT_SCHEMA)
    hass.services.async_register(DOMAIN, SERVICE_CONFIRM_FLUSH, _confirm_flush, _EXPORT_SCHEMA)
    hass.services.async_register(DOMAIN, SERVICE_STOP_FLUSH, _stop_flush, _EXPORT_SCHEMA)
    hass.services.async_register(DOMAIN, SERVICE_LOG_RUNOFF, _log_runoff, _RUNOFF_SCHEMA)
    hass.services.async_register(
        DOMAIN, SERVICE_LOG_TANK_FILL, _log_tank_fill, _TANK_FILL_SCHEMA
    )
    hass.services.async_register(
        DOMAIN, SERVICE_ADD_EXTRA_COST, _add_extra_cost, _EXTRA_COST_SCHEMA
    )
    hass.services.async_register(
        DOMAIN, SERVICE_MUTE_ALERTS, _mute_alerts, _MUTE_SCHEMA
    )
    hass.services.async_register(
        DOMAIN, SERVICE_EXPORT_CSV, _export_csv, _EXPORT_SCHEMA
    )
    async def _test_setup(call: ServiceCall) -> None:
        for c in _coordinators(hass, call.data.get(ATTR_ENTRY_ID)):
            await c.async_test_setup(
                include_pump=call.data.get("include_pump", False),
                duration=call.data.get("duration", 60),
            )

    async def _test_pump(call: ServiceCall) -> None:
        for c in _coordinators(hass, call.data.get(ATTR_ENTRY_ID)):
            await c.async_test_pump(duration=call.data.get("duration", 15))

    async def _archive_grow(call: ServiceCall) -> None:
        for c in _coordinators(hass, call.data.get(ATTR_ENTRY_ID)):
            await c.async_archive_grow()

    async def _confirm_flower(call: ServiceCall) -> None:
        for c in _coordinators(hass, call.data.get(ATTR_ENTRY_ID)):
            await c.async_confirm_flower_switch()

    async def _postpone_flower(call: ServiceCall) -> None:
        for c in _coordinators(hass, call.data.get(ATTR_ENTRY_ID)):
            await c.async_postpone_flower_switch()

    hass.services.async_register(
        DOMAIN, SERVICE_ADD_DIARY, _add_diary, _DIARY_SCHEMA
    )
    hass.services.async_register(
        DOMAIN, SERVICE_TEST_SETUP, _test_setup, _TEST_SETUP_SCHEMA
    )
    hass.services.async_register(
        DOMAIN, SERVICE_TEST_PUMP, _test_pump, _TEST_PUMP_SCHEMA
    )
    hass.services.async_register(
        DOMAIN, SERVICE_ARCHIVE_GROW, _archive_grow, _EXPORT_SCHEMA
    )
    hass.services.async_register(
        DOMAIN, SERVICE_CONFIRM_FLOWER, _confirm_flower, _EXPORT_SCHEMA
    )
    hass.services.async_register(
        DOMAIN, SERVICE_POSTPONE_FLOWER, _postpone_flower, _EXPORT_SCHEMA
    )
    hass.services.async_register(
        DOMAIN, SERVICE_ADVANCE_PHASE, _advance_phase, _ADVANCE_SCHEMA
    )
    hass.services.async_register(DOMAIN, SERVICE_SET_PHASE, _set_phase, _PHASE_SCHEMA)
    hass.services.async_register(
        DOMAIN, SERVICE_SET_HARVEST, _set_harvest, _HARVEST_SCHEMA
    )


_ALL_SERVICES = (
    SERVICE_LOG_RUNOFF,
    SERVICE_LOG_TANK_FILL,
    SERVICE_ADVANCE_PHASE,
    SERVICE_SET_PHASE,
    SERVICE_SET_HARVEST,
    SERVICE_EXPORT_CSV,
    SERVICE_ADD_DIARY,
    SERVICE_TEST_SETUP,
    SERVICE_TEST_PUMP,
    SERVICE_ARCHIVE_GROW,
    SERVICE_CONFIRM_FLOWER,
    SERVICE_POSTPONE_FLOWER,
    SERVICE_ADD_EXTRA_COST,
    SERVICE_MUTE_ALERTS,
    SERVICE_CALCULATE_MIX,
    SERVICE_START_FLUSH,
    SERVICE_STOP_FLUSH,
    SERVICE_CALIBRATE_POT,
    SERVICE_REPOT,
    SERVICE_SET_SUBSTRATE,
    SERVICE_RESET_SAFETY,
)


def async_unload_services(hass: HomeAssistant) -> None:
    """Remove all domain services (called when the last entry is unloaded)."""
    for service in _ALL_SERVICES:
        if hass.services.has_service(DOMAIN, service):
            hass.services.async_remove(DOMAIN, service)
