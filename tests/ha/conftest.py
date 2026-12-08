"""Fixtures for the Home Assistant harness tests (pytest-homeassistant-custom-component).

Run with a venv that has the plugin installed:
    <venv>/bin/pytest -q tests/ha
The pure tests in tests/ run with plain pytest: ``pytest -q tests --ignore=tests/ha``.
"""
from __future__ import annotations

import sys
from pathlib import Path

import pytest

# Make ``custom_components`` importable for the plugin's loader.
ROOT = Path(__file__).resolve().parents[2]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))


@pytest.fixture(autouse=True)
def auto_enable_custom_integrations(enable_custom_integrations):
    """Load custom_components/precision_grow in every test."""
    yield


@pytest.fixture(autouse=True)
def _no_panel_and_http():
    """The sidebar panel needs a running http/frontend stack: not part of this harness.

    The panel/websocket code path is replaced by no-ops; everything else runs for real.
    """
    from unittest.mock import AsyncMock, patch

    with patch(
        "custom_components.precision_grow.async_setup_panel", AsyncMock()
    ), patch("custom_components.precision_grow.async_remove_panel"):
        yield
