"""Blueprint sync (blueprint_sync.py) without a Home Assistant install.

Run: python3 -m pytest tests/  (or python3 tests/test_blueprint_sync.py)
"""
from __future__ import annotations

import hashlib
import importlib.util
import tempfile
from pathlib import Path

_MOD = Path(__file__).parents[1] / "custom_components" / "precision_grow" / "blueprint_sync.py"
_spec = importlib.util.spec_from_file_location("pg_blueprint_sync", _MOD)
bs = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(bs)
plan_sync = bs.plan_sync


def test_install_when_dest_missing():
    p = plan_sync({"a.yaml": "1"}, {"a.yaml": None}, {})
    assert p["install"] == ["a.yaml"]
    assert plan_sync({"a.yaml": "1"}, {}, {})["install"] == ["a.yaml"]


def test_update_when_dest_matches_record():
    p = plan_sync({"a.yaml": "2"}, {"a.yaml": "1"}, {"a.yaml": "1"})
    assert p["update"] == ["a.yaml"]


def test_skip_when_user_modified():
    p = plan_sync({"a.yaml": "2"}, {"a.yaml": "x"}, {"a.yaml": "1"})
    assert p["skip_modified"] == ["a.yaml"]
    assert not p["update"]


def test_unknown_file_equal_is_unchanged():
    p = plan_sync({"a.yaml": "1"}, {"a.yaml": "1"}, {})
    assert p["unchanged"] == ["a.yaml"]


def test_unknown_file_different_is_not_overwritten():
    p = plan_sync({"a.yaml": "1"}, {"a.yaml": "x"}, {})
    assert p["skip_modified"] == ["a.yaml"]


def test_unknown_file_from_repo_is_adopted():
    p = plan_sync({"a.yaml": "1"}, {"a.yaml": "x"}, {}, {"a.yaml"})
    assert p["update"] == ["a.yaml"]


def test_url_import_from_repo_is_replaced_foreign_kept():
    with tempfile.TemporaryDirectory() as tmp:
        root = Path(tmp)
        src = root / "src"
        src.mkdir()
        (src / "a.yaml").write_text("new")
        (src / "b.yaml").write_text("new")
        dest = root / "config" / "blueprints" / "automation" / "HeadshotAmk"
        dest.mkdir(parents=True)
        (dest / "a.yaml").write_text(
            "blueprint:\n  source_url: https://github.com/HeadshotAmk/ha-precision-grow/blob/x/a.yaml\n"
        )
        (dest / "b.yaml").write_text("blueprint:\n  source_url: https://example.com/b.yaml\n")
        plan = bs.sync_blueprints(str(root / "config"), src)
        assert plan["update"] == ["a.yaml"]
        assert plan["skip_modified"] == ["b.yaml"]
        assert (dest / "a.yaml").read_text() == "new"


def test_up_to_date_is_unchanged():
    p = plan_sync({"a.yaml": "1"}, {"a.yaml": "1"}, {"a.yaml": "1"})
    assert p["unchanged"] == ["a.yaml"]


def test_sync_blueprints_tmpdir():
    with tempfile.TemporaryDirectory() as tmp:
        root = Path(tmp)
        src = root / "src"
        src.mkdir()
        (src / "a.yaml").write_text("v1")
        (src / "b.yaml").write_text("b1")
        cfg = root / "config"
        dest = cfg / "blueprints" / "automation" / "HeadshotAmk"

        plan = bs.sync_blueprints(str(cfg), src)
        assert sorted(plan["install"]) == ["a.yaml", "b.yaml"]
        assert (dest / "a.yaml").read_text() == "v1"
        assert (dest / ".precision_grow_sync.json").is_file()

        # Update: a.yaml changes upstream, dest is untouched since install.
        (src / "a.yaml").write_text("v2")
        plan = bs.sync_blueprints(str(cfg), src)
        assert plan["update"] == ["a.yaml"]
        assert plan["unchanged"] == ["b.yaml"]
        assert (dest / "a.yaml").read_text() == "v2"

        # User edits b.yaml, then upstream changes it: must be skipped.
        (dest / "b.yaml").write_text("mine")
        (src / "b.yaml").write_text("b2")
        plan = bs.sync_blueprints(str(cfg), src)
        assert plan["skip_modified"] == ["b.yaml"]
        assert (dest / "b.yaml").read_text() == "mine"
        h = hashlib.sha256(b"v2").hexdigest()
        assert h in (dest / ".precision_grow_sync.json").read_text()


def test_shipped_blueprints_exist():
    assert any(bs.SRC_DIR.glob("*.yaml"))


if __name__ == "__main__":
    for name, fn in list(globals().items()):
        if name.startswith("test_"):
            fn()
            print("ok", name)
