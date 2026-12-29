"""Photo and diary files (grow_storage.py) without a Home Assistant install."""
from __future__ import annotations

import importlib.util
import io
import os
import sys
from datetime import datetime
from pathlib import Path

import pytest

Image = pytest.importorskip("PIL.Image")

_PKG = Path(__file__).resolve().parents[1] / "custom_components" / "precision_grow"
_spec = importlib.util.spec_from_file_location("pg_grow_storage", _PKG / "grow_storage.py")
gs = importlib.util.module_from_spec(_spec)
sys.modules["pg_grow_storage"] = gs
_spec.loader.exec_module(gs)

NOW = datetime(2026, 12, 29, 18, 5, 7)


def picture(fmt="JPEG", size=(1200, 800), **save):
    out = io.BytesIO()
    Image.new("RGB", size, "green").save(out, fmt, **save)
    return out.getvalue()


@pytest.fixture
def mounts(monkeypatch):
    """Fake mount points: nearest_mount answers the longest matching one."""
    points = {"/"}
    monkeypatch.setattr(
        gs, "nearest_mount",
        lambda p: max((m for m in points if p == m or p.startswith(m.rstrip("/") + "/")), key=len),
    )
    return points


def storage(tmp_path, known=None):
    return gs.GrowStorage(
        str(tmp_path / "nas"), "demo_2026-12-01", str(tmp_path / "local"),
        {} if known is None else known, ["/"],
    )


def test_folder_name():
    assert gs.folder_name("demo", "2026-12-01") == "demo_2026-12-01"
    assert gs.folder_name("demo", None) == "demo"
    assert gs.folder_name("demo", "../x") == "demo"


@pytest.mark.parametrize(("fmt", "ext"), [("JPEG", ".jpg"), ("PNG", ".png"), ("WEBP", ".webp")])
def test_extension_follows_the_content(fmt, ext):
    assert gs.image_extension(picture(fmt)) == ext


@pytest.mark.parametrize("data", [b"", b"<svg onload=alert(1)>", b"\xff\xd8\xff broken", picture("GIF")])
def test_other_files_are_rejected(data):
    with pytest.raises(gs.NotAnImage):
        gs.image_extension(data)


def test_too_many_pixels(monkeypatch):
    monkeypatch.setattr(gs, "MAX_PHOTO_PIXELS", 1000)
    with pytest.raises(gs.NotAnImage):
        gs.image_extension(picture())


def test_two_photos_in_the_same_second_are_both_kept(tmp_path, mounts):
    st = storage(tmp_path)
    data = picture()
    names = {st.add_photo(data, NOW), st.add_photo(data, NOW)}
    assert len(names) == 2
    for name in names:
        assert Path(st.find(name)).read_bytes() == data  # original, not recompressed
        with Image.open(st.thumb_path(name)) as thumb:
            assert max(thumb.size) <= 480
    assert st.pending == 0


def test_thumbnail_is_turned_like_the_phone_was_held(tmp_path, mounts):
    exif = Image.Exif()
    exif[0x0112] = 6
    st = storage(tmp_path)
    name = st.add_photo(picture(exif=exif), NOW)
    with Image.open(st.thumb_path(name)) as thumb:
        assert thumb.height > thumb.width
    os.remove(st.thumb_path(name))
    assert st.thumb(name) == st.thumb_path(name)  # made again from the photo


def test_nas_away_photo_waits_and_follows(tmp_path, mounts):
    nas = str(tmp_path / "nas")
    known: dict = {}
    mounts.add(nas)
    st = storage(tmp_path, known)
    st.base()
    assert known == {"root": nas, "mount": nas}

    mounts.discard(nas)
    st = storage(tmp_path, known)  # after a restart
    name = st.add_photo(picture(), NOW)
    assert (st.away, st.pending) == (True, 1)
    assert not os.path.exists(nas)  # nothing below the mount point on the SD card
    assert st.find(name)
    with pytest.raises(gs.StorageAway):
        st.write_diary({}, [], str)
    assert st.sync() == 1

    mounts.add(nas)
    assert st.sync() == 0
    assert not st.away
    assert st.find(name).startswith(nas)
    assert os.listdir(st.pending_dir) == []


def test_read_only_storage_also_waits(tmp_path, mounts):
    (tmp_path / "nas").write_text("a file, so no folder can be created")
    st = storage(tmp_path)
    st.add_photo(picture(), NOW)
    assert st.pending == 1


@pytest.mark.parametrize("name", ["../secret.jpg", "/etc/passwd", ".hidden", ""])
def test_find_stays_in_the_folder(tmp_path, mounts, name):
    (tmp_path / "nas" / "demo_2026-12-01" / "media").mkdir(parents=True)
    (tmp_path / "nas" / "demo_2026-12-01" / "secret.jpg").write_text("x")
    assert storage(tmp_path).find(name) is None


def test_diary_files(tmp_path, mounts):
    st = storage(tmp_path)
    entry = {
        "date": "2026-12-29", "comment": "Schön buschig",
        "photos": [{"name": "a.jpg"}],
        "events": [{"ts": "2026-12-29T08:30:00+01:00", "text": "Tank filled"}],
        "snapshot": {"phase": "veg", "day_total": 12, "temp": 24.5, "ph": None},
    }
    st.write_diary(
        {"2026-12-29": entry}, ["2026-12-29"],
        lambda e: gs.diary_markdown(e, "Demo", "de", {"veg": "Wachstum"}, lambda ev: ev["text"]),
    )
    text = (Path(st.path) / "diary" / "2026-12-29.md").read_text("utf-8")
    assert text.startswith("# Demo · 2026-12-29 · Tag 12\n")
    for part in ("Schön buschig", "![a.jpg](../media/a.jpg)", "- 08:30 Tank filled",
                 "- Phase: Wachstum", "- Temperatur: 24,5 °C"):
        assert part in text
    assert "pH" not in text
    assert (Path(st.path) / "media" / "diary.json").is_file()
