"""Every shipped YAML file must parse; a broken services.yaml hides all action texts."""
from pathlib import Path

import pytest
import yaml

ROOT = Path(__file__).resolve().parent.parent
FILES = sorted(
    path
    for folder in ("custom_components", "blueprints")
    for path in (ROOT / folder).rglob("*.yaml")
)


class _Loader(yaml.SafeLoader):
    """Safe loader that accepts Home Assistant tags such as !input."""


_Loader.add_multi_constructor("!", lambda loader, suffix, node: None)


def test_yaml_files_found():
    assert any(path.name == "services.yaml" for path in FILES)


@pytest.mark.parametrize("path", FILES, ids=lambda path: str(path.relative_to(ROOT)))
def test_yaml_parses(path):
    assert isinstance(yaml.load(path.read_text(encoding="utf-8"), _Loader), dict)


def test_every_service_has_a_description():
    path = ROOT / "custom_components/precision_grow/services.yaml"
    services = yaml.load(path.read_text(encoding="utf-8"), _Loader)
    assert [name for name, spec in services.items() if not spec.get("description")] == []


def test_esphome_climate_sensors_report_unchanged_values():
    """Home Assistant drops identical ESPHome values, which trips the 10 min stale check."""
    text = (ROOT / "esphome" / "grow_sensor_esp32.yaml").read_text(encoding="utf-8")
    sensors = yaml.load(text, _Loader)["sensor"]
    sht = next(s for s in sensors if s["platform"] == "sht3xd")
    assert sht["temperature"]["force_update"] is True
    assert sht["humidity"]["force_update"] is True
