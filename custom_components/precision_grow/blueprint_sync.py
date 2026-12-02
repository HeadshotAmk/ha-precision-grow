"""Install the blueprints shipped with the integration into /config/blueprints.

HACS only copies custom_components/precision_grow/, so the blueprints live inside
the integration and are copied on startup. No Home Assistant imports here, so the
module is testable standalone.
"""
from __future__ import annotations

import hashlib
import json
import logging
import shutil
from pathlib import Path

_LOGGER = logging.getLogger(__name__)

SRC_DIR = Path(__file__).parent / "blueprints" / "automation" / "precision_grow"
# Same folder Home Assistant uses when the blueprints are imported by URL, so
# automations created from earlier URL imports keep their blueprint path.
DEST_SUBDIR = Path("blueprints") / "automation" / "HeadshotAmk"
REPO_SOURCE_PREFIX = "https://github.com/HeadshotAmk/ha-precision-grow/"
RECORD_FILE = ".precision_grow_sync.json"


def plan_sync(
    src: dict[str, str],
    dest: dict[str, str | None],
    recorded: dict[str, str],
    adoptable: set[str] | frozenset[str] = frozenset(),
) -> dict[str, list[str]]:
    """Decide per file what to do. All values are sha256 hex digests.

    adoptable: names whose installed file has no record but was imported by URL
    from this repository (source_url), so it is ours and may be replaced.
    """
    plan: dict[str, list[str]] = {
        "install": [],
        "update": [],
        "skip_modified": [],
        "unchanged": [],
    }
    for name in sorted(src):
        s = src[name]
        d = dest.get(name)
        rec = recorded.get(name)
        if d is None:
            plan["install"].append(name)
        elif d == s:
            plan["unchanged"].append(name)
        elif (rec is not None and d == rec) or (rec is None and name in adoptable):
            plan["update"].append(name)
        else:
            # Edited by the user, or an unknown file we never installed.
            plan["skip_modified"].append(name)
    return plan


def _imported_from_repo(path: Path) -> bool:
    """True if the file carries a source_url pointing at this repository."""
    try:
        text = path.read_text(encoding="utf-8")
    except OSError:
        return False
    return any(
        line.strip().startswith("source_url:") and REPO_SOURCE_PREFIX in line
        for line in text.splitlines()
    )


def _sha(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def sync_blueprints(config_dir: str, src_dir: Path | None = None) -> dict[str, list[str]]:
    """Copy new/updated blueprints into the config dir. Never raises."""
    empty: dict[str, list[str]] = {
        "install": [], "update": [], "skip_modified": [], "unchanged": [],
    }
    try:
        src_dir = src_dir or SRC_DIR
        dest_dir = Path(config_dir) / DEST_SUBDIR
        record_path = dest_dir / RECORD_FILE
        src = {p.name: _sha(p) for p in sorted(src_dir.glob("*.yaml"))}
        if not src:
            return empty
        dest: dict[str, str | None] = {
            name: (_sha(dest_dir / name) if (dest_dir / name).is_file() else None)
            for name in src
        }
        recorded: dict[str, str] = {}
        if record_path.is_file():
            try:
                data = json.loads(record_path.read_text(encoding="utf-8"))
                if isinstance(data, dict):
                    recorded = {str(k): str(v) for k, v in data.items()}
            except (OSError, ValueError):
                recorded = {}

        adoptable = {
            name for name, d in dest.items()
            if d is not None and name not in recorded
            and _imported_from_repo(dest_dir / name)
        }
        plan = plan_sync(src, dest, recorded, adoptable)
        dest_dir.mkdir(parents=True, exist_ok=True)
        for name in plan["install"] + plan["update"]:
            shutil.copyfile(src_dir / name, dest_dir / name)
            recorded[name] = src[name]
        for name in plan["unchanged"]:
            recorded[name] = src[name]
        record_path.write_text(
            json.dumps(recorded, indent=2, sort_keys=True), encoding="utf-8"
        )
        return plan
    except Exception:  # noqa: BLE001 - must never break setup
        _LOGGER.exception("Precision Grow blueprint sync failed")
        return empty
