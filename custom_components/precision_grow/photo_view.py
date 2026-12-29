"""HTTP upload and download of grow photos (Home Assistant login required)."""
from __future__ import annotations

import asyncio
from datetime import timedelta
from http import HTTPStatus
import logging
from typing import Any

from aiohttp import web
import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.components.http import HomeAssistantView
from homeassistant.components.http.auth import async_sign_path
from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant, callback

from .const import DOMAIN
from .grow_storage import MAX_PHOTO_BYTES, NotAnImage

_LOGGER = logging.getLogger(__name__)
_URL = f"/api/{DOMAIN}/photo"
_LINK_VALID = timedelta(hours=12)
_CHUNK = 256 * 1024


def _coordinator(hass: HomeAssistant, entry_id: str) -> Any | None:
    entry = hass.config_entries.async_get_entry(entry_id)
    if (
        entry is None
        or entry.domain != DOMAIN
        or entry.state is not ConfigEntryState.LOADED
    ):
        return None
    return entry.runtime_data


class PhotoUploadView(HomeAssistantView):
    """POST one picture as multipart field ``file``."""

    url = f"{_URL}/{{entry_id}}"
    name = f"api:{DOMAIN}:photo_upload"

    def __init__(self) -> None:
        # One at a time: every upload sits in memory (Raspberry Pi)
        self._busy = asyncio.Lock()

    def _error(self, error: str, status: HTTPStatus) -> web.Response:
        return self.json({"error": error}, status)

    async def post(self, request: web.Request, entry_id: str) -> web.Response:
        coordinator = _coordinator(request.app["hass"], entry_id)
        if coordinator is None:
            return self._error("not_found", HTTPStatus.NOT_FOUND)
        too_large = HTTPStatus.REQUEST_ENTITY_TOO_LARGE
        if (request.content_length or 0) > MAX_PHOTO_BYTES + 64 * 1024:
            return self._error("too_large", too_large)
        async with self._busy:
            # Home Assistant's own request limit is lower than a large phone photo
            request._client_max_size = MAX_PHOTO_BYTES + 64 * 1024  # noqa: SLF001
            data = bytearray()
            try:
                part = await (await request.multipart()).next()
                if part is None or getattr(part, "name", None) != "file":
                    return self._error("not_an_image", HTTPStatus.UNSUPPORTED_MEDIA_TYPE)
                while chunk := await part.read_chunk(_CHUNK):
                    data += chunk
                    if len(data) > MAX_PHOTO_BYTES:
                        return self._error("too_large", too_large)
            except (AssertionError, KeyError, ValueError):
                return self._error("not_an_image", HTTPStatus.UNSUPPORTED_MEDIA_TYPE)
            try:
                return self.json(await coordinator.async_add_photo(bytes(data)))
            except NotAnImage:
                return self._error("not_an_image", HTTPStatus.UNSUPPORTED_MEDIA_TYPE)
            except OSError as err:
                _LOGGER.error("Photo not saved: %s", err)
                return self._error("storage", HTTPStatus.INSUFFICIENT_STORAGE)


class PhotoView(HomeAssistantView):
    """GET a photo or its thumbnail; the panel uses signed links."""

    url = f"{_URL}/{{entry_id}}/{{size}}/{{name}}"
    name = f"api:{DOMAIN}:photo"

    async def get(
        self, request: web.Request, entry_id: str, size: str, name: str
    ) -> web.StreamResponse:
        hass = request.app["hass"]
        coordinator = _coordinator(hass, entry_id)
        # Only photos listed in the diary: no way to other files
        if (
            coordinator is None
            or size not in ("thumb", "full")
            or not any(p["name"] == name for p in coordinator.photos())
        ):
            raise web.HTTPNotFound
        storage = coordinator.storage
        path = await hass.async_add_executor_job(
            storage.thumb if size == "thumb" else storage.find, name
        )
        if path is None:
            raise web.HTTPNotFound
        return web.FileResponse(
            path,
            headers={
                "Cache-Control": "private, max-age=43200",
                "X-Content-Type-Options": "nosniff",
            },
        )


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/photos", vol.Required("entry_id"): str}
)
@callback
def ws_photos(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """All photos of one grow, newest first, with links that work without a header."""
    coordinator = _coordinator(hass, msg["entry_id"])
    if coordinator is None:
        connection.send_error(msg["id"], websocket_api.ERR_NOT_FOUND, "Grow not found")
        return

    def link(size: str, name: str) -> str:
        return async_sign_path(hass, f"{_URL}/{msg['entry_id']}/{size}/{name}", _LINK_VALID)

    storage = coordinator.storage
    connection.send_result(msg["id"], {
        "photos": [
            {**p, "thumb": link("thumb", p["name"]), "full": link("full", p["name"])}
            for p in coordinator.photos()
        ],
        "storage": {"path": storage.path, "away": storage.away, "pending": storage.pending},
    })


@callback
def async_register_photos(hass: HomeAssistant) -> None:
    """Register views and command (once per Home Assistant run)."""
    hass.http.register_view(PhotoUploadView())
    hass.http.register_view(PhotoView())
    websocket_api.async_register_command(hass, ws_photos)
