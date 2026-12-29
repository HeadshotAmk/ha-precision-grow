"""Photo upload, gallery and diary files in a real Home Assistant with HTTP."""
from __future__ import annotations

import io
from pathlib import Path
from unittest.mock import patch

import aiohttp
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError
from homeassistant.setup import async_setup_component
from homeassistant.util import dt as dt_util
from PIL import Image
import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.precision_grow import grow_storage, photo_view
from custom_components.precision_grow.const import DOMAIN

from test_integration import _base_data, _setup, _states


def picture(size=(900, 600)) -> bytes:
    out = io.BytesIO()
    Image.new("RGB", size, "green").save(out, "JPEG")
    return out.getvalue()


def form(data: bytes, field: str = "file") -> aiohttp.FormData:
    body = aiohttp.FormData()
    body.add_field(field, data, filename="../../evil.php", content_type="image/jpeg")
    return body


@pytest.fixture
async def grow(hass: HomeAssistant, tmp_path):
    hass.config.config_dir = str(tmp_path / "config")
    assert await async_setup_component(hass, "http", {})
    assert await async_setup_component(hass, "websocket_api", {})
    photo_view.async_register_photos(hass)
    _states(hass)
    entry = MockConfigEntry(
        domain=DOMAIN, version=1, title="Test Grow",
        data=_base_data(media_path=str(tmp_path / "config" / "media")),
    )
    await _setup(hass, entry)
    return entry


async def test_upload_gallery_and_files(
    hass, grow, tmp_path, hass_client, hass_client_no_auth, hass_ws_client
):
    client = await hass_client()
    url = f"/api/precision_grow/photo/{grow.entry_id}"
    c = grow.runtime_data
    await c.async_save_diary_today(comment="Looks good", image="")
    first, second = picture(), picture((600, 900))
    for data in (first, second):
        resp = await client.post(url, data=form(data))
        assert resp.status == 200, await resp.text()
        assert (await resp.json())["pending"] is False
    await hass.async_block_till_done(wait_background_tasks=True)

    ws = await hass_ws_client(hass)
    await ws.send_json_auto_id({"type": "precision_grow/photos", "entry_id": grow.entry_id})
    result = (await ws.receive_json())["result"]
    photos = result["photos"]
    assert len(photos) == 2
    assert photos[0]["comment"] == "Looks good"  # a photo does not clear the comment
    assert result["storage"]["away"] is False

    # Signed links work without a header, the bare address does not
    anonymous = await hass_client_no_auth()
    resp = await anonymous.get(photos[0]["full"])
    assert resp.status == 200
    assert await resp.read() == second
    assert (await anonymous.get(photos[1]["thumb"])).status == 200
    assert (await anonymous.get(photos[0]["full"].split("?")[0])).status == 401
    assert (await anonymous.post(url, data=form(first))).status == 401

    folder = tmp_path / "config" / "media" / f"test_grow_{grow.data['start_date']}"
    assert len(list((folder / "media").glob("*.jpg"))) == 2
    today = dt_util.now().date().isoformat()
    text = (folder / "diary" / f"{today}.md").read_text("utf-8")
    assert "Looks good" in text
    assert photos[0]["name"] in text
    assert all("photos" not in e for e in c.diary_entries())

    archive = Path(await c.async_archive_grow())
    assert (archive / "media" / photos[0]["name"]).is_file()
    assert (archive / "diary" / f"{today}.md").is_file()


async def test_upload_errors(hass, grow, hass_client):
    client = await hass_client()
    url = f"/api/precision_grow/photo/{grow.entry_id}"
    resp = await client.post(url, data=form(b"<html>no picture</html>"))
    assert (resp.status, await resp.json()) == (415, {"error": "not_an_image"})
    resp = await client.post(url, data=form(picture(), field="other"))
    assert resp.status == 415
    resp = await client.post(url, data=b"no form")
    assert resp.status == 415
    resp = await client.post("/api/precision_grow/photo/unknown", data=form(picture()))
    assert resp.status == 404
    with patch.object(photo_view, "MAX_PHOTO_BYTES", 1000):
        resp = await client.post(url, data=form(picture()))
        assert (resp.status, await resp.json()) == (413, {"error": "too_large"})
    with patch.object(grow_storage, "_write", side_effect=OSError("disk full")):
        resp = await client.post(url, data=form(picture()))
        assert (resp.status, await resp.json()) == (507, {"error": "storage"})
    assert grow.runtime_data.photos() == []
    assert (await client.get(f"{url}/full/diary.json")).status == 404
    assert (await client.get(f"{url}/full/..%2F..%2Fsecret")).status == 400  # HA filter


async def test_large_phone_photo(hass, grow, hass_client):
    """18 MB: more than the 16 MB Home Assistant normally accepts."""
    data = picture() + b"\0" * (18 * 1024 * 1024)
    client = await hass_client()
    resp = await client.post(f"/api/precision_grow/photo/{grow.entry_id}", data=form(data))
    assert resp.status == 200, await resp.text()


async def test_old_grow_keeps_its_folder_and_photos(hass, grow, tmp_path):
    c = grow.runtime_data
    www = tmp_path / "config" / "www" / "precision_grow" / "test_grow"
    www.mkdir(parents=True)
    (www / "test_grow-tag-5.jpg").write_bytes(picture())
    media = tmp_path / "config" / "media" / "test_grow" / "media"
    media.mkdir(parents=True)
    (media / "test_grow-tag-5.jpg").write_bytes(picture())
    c.state.pop("media_folder")
    c.state["diary"] = {"2026-12-01": {
        "date": "2026-12-01", "comment": "", "image": str(media / "test_grow-tag-5.jpg"),
        "thumb": "/local/precision_grow/test_grow/test_grow-tag-5.jpg",
    }}
    await c.async_save_state()
    assert await hass.config_entries.async_reload(grow.entry_id)
    c = grow.runtime_data
    assert c.storage.folder == "test_grow"
    assert [p["name"] for p in c.photos()] == ["test_grow-tag-5.jpg"]
    assert not (www / "test_grow-tag-5.jpg").exists()  # no longer public
    assert Path(c.storage.thumb_path("test_grow-tag-5.jpg")).is_file()


async def test_diary_action_takes_a_file(hass, grow, tmp_path):
    source = tmp_path / "config" / "media" / "from_camera.jpg"
    source.write_bytes(picture())
    secret = tmp_path / "config" / "secrets.yaml"
    secret.write_text("password: x")
    for path in (source, secret):
        await hass.services.async_call(
            DOMAIN, "add_diary_entry", {"image": str(path)}, blocking=True
        )
    assert len(grow.runtime_data.photos()) == 1


async def test_nas_away_photo_waits_and_archive_fails_clearly(hass, grow, hass_client):
    c = grow.runtime_data
    c.state["media_mount"].update(root=c.storage.root, mount="/not/mounted")
    client = await hass_client()
    resp = await client.post(
        f"/api/precision_grow/photo/{grow.entry_id}", data=form(picture())
    )
    assert (await resp.json())["pending"] is True
    await hass.async_block_till_done(wait_background_tasks=True)
    with pytest.raises(HomeAssistantError, match="storage not writable"):
        await c.async_archive_grow()
    c.state["media_mount"].clear()  # the NAS is back
    c._start_diary_files(force=True)
    await hass.async_block_till_done(wait_background_tasks=True)
    assert (c.storage.pending, c.storage.away) == (0, False)
    assert Path(c.storage.find(c.photos()[0]["name"])).parent == Path(c.storage.path) / "media"
