"""Files of one grow: photos, thumbnails and diary (no Home Assistant import).

Photos and diary live in ``<media path>/<grow folder>``, usually on a NAS. If the
NAS is away, new photos wait in a local folder and follow later. Thumbnails stay
on the Home Assistant host, so the gallery is quick and works without the NAS.
Everything here blocks: call it in the executor.
"""
from __future__ import annotations

import io
import json
import os
import shutil
import threading
from collections.abc import Callable
from datetime import datetime
from typing import Any
import warnings

MAX_PHOTO_BYTES = 20 * 1024 * 1024
MAX_PHOTO_PIXELS = 60_000_000  # own: decoding more would strain the memory of a Pi
THUMB_SIZE = (480, 480)
_FORMATS = {"JPEG": ".jpg", "PNG": ".png", "WEBP": ".webp"}


class StorageAway(OSError):
    """The network storage that was mounted before is not mounted now."""


class NotAnImage(ValueError):
    """The file is not a JPEG, PNG or WebP picture."""


def folder_name(slug: str, start_date: str | None) -> str:
    """Grow folder: name plus start date, e.g. ``ironhead_2026-12-01``."""
    try:
        day = datetime.fromisoformat(str(start_date)).date().isoformat()
    except ValueError:
        return slug
    return f"{slug}_{day}"


def nearest_mount(path: str) -> str:
    """Mount point that holds ``path`` (which does not have to exist)."""
    current = os.path.realpath(path)
    while not os.path.ismount(current):
        parent = os.path.dirname(current)
        if parent == current:
            break
        current = parent
    return current


def image_extension(data: bytes) -> str:
    """File extension by content; raises NotAnImage."""
    from PIL import Image  # noqa: PLC0415

    try:
        with warnings.catch_warnings():
            warnings.simplefilter("ignore", Image.DecompressionBombWarning)
            with Image.open(io.BytesIO(data), formats=list(_FORMATS)) as img:
                if img.width * img.height > MAX_PHOTO_PIXELS:
                    raise NotAnImage("too many pixels")
                ext = _FORMATS[img.format or ""]
                img.verify()
    except NotAnImage:
        raise
    except Exception as err:  # noqa: BLE001 - Pillow raises many types on broken files
        raise NotAnImage(str(err)) from err
    return ext


def _write(path: str, data: bytes) -> None:
    """Write completely or not at all."""
    os.makedirs(os.path.dirname(path), exist_ok=True)
    part = f"{path}.part"
    try:
        with open(part, "wb") as fh:
            fh.write(data)
        os.replace(part, path)
    except OSError:
        try:
            os.remove(part)
        except OSError:
            pass
        raise


class GrowStorage:
    """Paths and file access of one grow.

    ``known`` is a persistent dict: it remembers the mount point of the media path.
    Without it a NAS that is away would look like an ordinary empty folder, and the
    files would silently land on the SD card below the mount point.
    """

    def __init__(
        self,
        root: str,
        folder: str,
        local: str,
        known: dict[str, Any],
        local_roots: list[str],
    ) -> None:
        self.root = root
        self.folder = folder
        self.path = os.path.join(root, folder)
        self.pending_dir = os.path.join(local, "pending", folder)
        self.thumb_dir = os.path.join(local, "thumbs", folder)
        self.away = False
        self.pending = 0
        self._known = known
        self._local_roots = local_roots
        self._lock = threading.Lock()

    # ---------------------------------------------------------------- paths #
    def base(self) -> str:
        """Grow folder on the storage; raises StorageAway."""
        mount = nearest_mount(self.root)
        remembered = self._known.get("mount") if self._known.get("root") == self.root else None
        if remembered and mount != remembered:
            self.away = True
            raise StorageAway(f"{remembered} is not mounted")
        if not remembered and mount not in {nearest_mount(r) for r in self._local_roots}:
            self._known.update(root=self.root, mount=mount)
        self.away = False
        return self.path

    def find(self, name: str) -> str | None:
        """Path of a photo, on the storage or still waiting locally."""
        if name != os.path.basename(name) or name.startswith("."):
            return None
        waiting = os.path.join(self.pending_dir, name)
        if os.path.isfile(waiting):
            return waiting
        try:
            path = os.path.join(self.base(), "media", name)
        except StorageAway:
            return None
        return path if os.path.isfile(path) else None

    # --------------------------------------------------------------- photos #
    def add_photo(self, data: bytes, now: datetime) -> str:
        """Store a picture under a new name; raises NotAnImage or OSError."""
        ext = image_extension(data)
        name = f"{now:%Y-%m-%d_%H%M%S}_{os.urandom(3).hex()}{ext}"
        with self._lock:
            try:
                _write(os.path.join(self.base(), "media", name), data)
            except OSError:
                self.away = True
                _write(os.path.join(self.pending_dir, name), data)
                self.pending += 1
        self.thumb(name, io.BytesIO(data))
        return name

    def thumb_path(self, name: str) -> str:
        return os.path.join(self.thumb_dir, f"{os.path.splitext(name)[0]}.jpg")

    def thumb(self, name: str, source: Any = None) -> str | None:
        """Path of the thumbnail; made from the photo if it is missing."""
        path = self.thumb_path(name)
        if source is None:
            if os.path.isfile(path):
                return path
            source = self.find(name)
            if source is None:
                return None
        from PIL import Image, ImageOps  # noqa: PLC0415

        try:
            with Image.open(source, formats=list(_FORMATS)) as img:
                img.draft("RGB", (THUMB_SIZE[0] * 2, THUMB_SIZE[1] * 2))
                small = ImageOps.exif_transpose(img)
                small.thumbnail(THUMB_SIZE)
                out = io.BytesIO()
                small.convert("RGB").save(out, "JPEG", quality=75)
            _write(path, out.getvalue())
        except Exception:  # noqa: BLE001 - a photo without thumbnail is still a photo
            return None
        return path

    def sync(self) -> int:
        """Move waiting photos to the storage; returns how many still wait."""
        with self._lock:
            try:
                names = [n for n in os.listdir(self.pending_dir) if not n.endswith(".part")]
            except FileNotFoundError:
                names = []
            self.pending = len(names)
            for name in names:
                source = os.path.join(self.pending_dir, name)
                try:
                    with open(source, "rb") as fh:
                        _write(os.path.join(self.base(), "media", name), fh.read())
                except OSError:
                    self.away = True
                    break
                os.remove(source)
                self.pending -= 1
            return self.pending

    # ---------------------------------------------------------------- diary #
    def write_diary(
        self, diary: dict[str, Any], days: list[str], render: Callable[[dict[str, Any]], str]
    ) -> None:
        """One Markdown file per day plus the whole diary as JSON."""
        base = self.base()
        for day in days:
            _write(os.path.join(base, "diary", f"{day}.md"), render(diary[day]).encode())
        _write(
            os.path.join(base, "media", "diary.json"),
            json.dumps(diary, ensure_ascii=False, indent=2).encode(),
        )

    def adopt_old_thumb(self, source: str, name: str) -> bool:
        """Take over a thumbnail from /config/www (was readable without login)."""
        target = self.thumb_path(name)
        try:
            os.makedirs(self.thumb_dir, exist_ok=True)
            shutil.move(source, target)
        except OSError:
            return False
        return True


_LABELS = {
    "en": {"photos": "Photos", "events": "Events", "values": "Values", "day": "Day",
           "flower_day": "Flower day", "phase": "Phase", "temp": "Temperature",
           "humidity": "Humidity", "dryback_pct": "Dryback"},
    "de": {"photos": "Fotos", "events": "Ereignisse", "values": "Werte", "day": "Tag",
           "flower_day": "Blütetag", "phase": "Phase", "temp": "Temperatur",
           "humidity": "Luftfeuchte", "dryback_pct": "Dryback"},
}
_VALUES = (
    ("phase", ""), ("flower_day", ""), ("temp", " °C"), ("humidity", " %"), ("vpd", " kPa"),
    ("dryback_pct", " %"), ("ec", " mS/cm"), ("ph", ""), ("dli", " mol/m²/d"),
)
_NAMES = {"vpd": "VPD", "ec": "EC", "ph": "pH", "dli": "DLI"}


def diary_markdown(
    entry: dict[str, Any], grow: str, lang: str,
    phases: dict[str, str], event_text: Callable[[dict[str, Any]], str],
) -> str:
    """One diary day as Markdown; photos are linked relative to the grow folder."""
    t = _LABELS.get(lang, _LABELS["en"])
    snap = entry.get("snapshot") or {}
    title = f"# {grow} · {entry['date']}"
    if snap.get("day_total") is not None:
        title += f" · {t['day']} {snap['day_total']}"
    out = [title, ""]
    if entry.get("comment"):
        out += [entry["comment"], ""]
    if entry.get("photos"):
        out += [f"## {t['photos']}", ""]
        out += [f"![{p['name']}](../media/{p['name']})" for p in entry["photos"]]
        out.append("")
    if entry.get("events"):
        out += [f"## {t['events']}", ""]
        out += [f"- {(e.get('ts') or '')[11:16]} {event_text(e)}" for e in entry["events"]]
        out.append("")
    values = []
    for key, unit in _VALUES:
        value = snap.get(key)
        if value is None:
            continue
        if key == "phase":
            value = phases.get(value, value)
        text = str(value).replace(".", ",") if lang == "de" and isinstance(value, float) else value
        values.append(f"- {_NAMES.get(key) or t[key]}: {text}{unit}")
    if values:
        out += [f"## {t['values']}", "", *values, ""]
    return "\n".join(out)
