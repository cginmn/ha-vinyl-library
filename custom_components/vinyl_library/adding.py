"""Adding Records from Home Assistant (this fork only, see docs/adr/fork-0001).

Kept apart from `library.py` and `api.py` so that changes from the original project merge cleanly.
"""

from __future__ import annotations

import logging
import re
from collections import Counter
from typing import Any

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError, ServiceValidationError

from .const import CONF_USERNAME, DOMAIN
from .coordinator import VinylLibraryConfigEntry
from .discogs import (
    DiscogsAuthError,
    DiscogsClient,
    DiscogsError,
    DiscogsNotFoundError,
    clean_name,
)
from .models import (
    FIELD_MEDIA_CONDITION,
    FIELD_NOTES,
    FIELD_SLEEVE_CONDITION,
    MEDIA_GRADES,
    SLEEVE_GRADES,
)

_LOGGER = logging.getLogger(__name__)

SEARCH_BY = ("text", "barcode", "catno")
MAX_TEXT = 200
MAX_NOTES = 5000
VINYL = "Vinyl"

# Codes of the WebSocket errors: the panel has the words for each of them.
ERR_REJECTED = "token_rejected"
ERR_UNAVAILABLE = "discogs_unavailable"
ERR_UNKNOWN_RELEASE = "unknown_release"
ERR_NOT_CONFIRMED = "add_not_confirmed"


def barcode_forms(text: str) -> list[str]:
    """The ways one barcode may be written on Discogs: with or without the leading zero of a UPC."""
    digits = re.sub(r"\D", "", text)
    if len(digits) == 13 and digits.startswith("0"):
        return [digits, digits[1:]]
    if len(digits) == 12:
        return [digits, f"0{digits}"]
    return [digits] if digits else []


def _candidate(item: dict[str, Any]) -> dict[str, Any]:
    """One search result. Discogs gives the artist and the title as one text: "Artist - Title"."""
    artist, dash, title = str(item["title"]).partition(" - ")
    year = str(item.get("year") or "")
    return {
        "release_id": int(item["id"]),
        "title": title if dash else artist,
        "artist": ", ".join(clean_name(a.rstrip("*")) for a in artist.split(", ")) if dash else "",
        "year": int(year) if year.isdecimal() else 0,
        "formats": list(dict.fromkeys(item.get("format") or [])),
        "labels": list(dict.fromkeys(item.get("label") or [])),
        "catno": item.get("catno") or "",
        "country": item.get("country") or "",
        "thumb_url": item.get("thumb") or None,
    }


def _candidates(items: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """The usable results: one odd entry in the Discogs catalogue must not hide the others."""
    found = []
    for item in items:
        try:
            found.append(_candidate(item))
        except AttributeError, KeyError, TypeError, ValueError:
            _LOGGER.debug("Skipped an unusable search result")
    return found


async def _search(
    client: DiscogsClient, by: str, text: str, vinyl_only: bool, page: int
) -> tuple[list[dict[str, Any]], bool]:
    """The candidate Releases of one page, and whether there are more."""
    if by == "barcode":
        # A barcode names one edition, whatever its format: never narrowed to vinyl.
        attempts = [{"barcode": form} for form in barcode_forms(text)]
    else:
        params = {"q" if by == "text" else "catno": text}
        attempts = [{**params, "format": VINYL} if vinyl_only else params]
    for params in attempts:
        items, more = await client.async_search_releases(params, page)
        if items:
            return _candidates(items), more
    return [], False


def _account(hass: HomeAssistant, account_id: str) -> VinylLibraryConfigEntry:
    for entry in hass.config_entries.async_entries(DOMAIN):
        if entry.unique_id == account_id and entry.state is ConfigEntryState.LOADED:
            return entry
    raise ServiceValidationError(translation_domain=DOMAIN, translation_key="account_unavailable")


def _owned(hass: HomeAssistant, release_ids: set[int]) -> dict[int, dict[str, int]]:
    """How many copies of each Release every Account already has, from the cache."""
    owned: dict[int, dict[str, int]] = {}
    for entry in hass.config_entries.async_entries(DOMAIN):
        if entry.state is not ConfigEntryState.LOADED:
            continue
        copies = Counter(
            r.release_id for r in entry.runtime_data.data if r.release_id in release_ids
        )
        for release_id, count in copies.items():
            owned.setdefault(release_id, {})[str(entry.unique_id)] = count
    return owned


async def _show_new_record(
    entry: VinylLibraryConfigEntry, release_id: int, instance_id: int
) -> None:
    """Put the new Record in the cache without downloading the whole Collection again."""
    coordinator = entry.runtime_data
    try:
        copies = await coordinator.client.async_get_copies(
            entry.data[CONF_USERNAME], str(entry.unique_id), release_id
        )
    except DiscogsError as err:
        _LOGGER.debug("Could not read the new record back: %s", err)
        copies = []
    new = next((copy for copy in copies if copy.instance_id == instance_id), None)
    if new is None:
        await coordinator.async_refresh()
        return
    others = [record for record in coordinator.data if record.key != new.key]
    coordinator.async_set_updated_data([*others, new])


async def add_record(
    entry: VinylLibraryConfigEntry,
    release_id: int,
    media_condition: str | None,
    sleeve_condition: str | None,
    notes: str | None,
) -> dict[str, Any]:
    """Add one copy of a Release to the "Uncategorized" folder, with its grades and notes.

    Once Discogs has added the copy this never fails: an error would invite a second try, and so a
    second copy. What could not be written is told in `details_saved` instead.
    """
    client = entry.runtime_data.client
    username = entry.data[CONF_USERNAME]
    instance_id = await client.async_add_release(username, release_id)
    details_saved = True
    for field_id, value in (
        (FIELD_MEDIA_CONDITION, media_condition),
        (FIELD_SLEEVE_CONDITION, sleeve_condition),
        (FIELD_NOTES, notes),
    ):
        if not value:
            continue
        try:
            await client.async_set_new_copy_field(
                username, release_id, instance_id, field_id, value
            )
        except DiscogsError as err:
            _LOGGER.warning("Record added, but its field %s was not saved: %s", field_id, err)
            details_saved = False
    await _show_new_record(entry, release_id, instance_id)
    return {"key": f"{entry.unique_id}:{instance_id}", "details_saved": details_saved}


@callback
def async_register_add_commands(hass: HomeAssistant) -> None:
    websocket_api.async_register_command(hass, ws_search_releases)
    websocket_api.async_register_command(hass, ws_add_record)


_TEXT = vol.All(str, vol.Strip, vol.Length(min=1, max=MAX_TEXT))


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/search_releases",
        vol.Required("account"): str,
        vol.Required("text"): _TEXT,
        vol.Optional("by", default="text"): vol.In(SEARCH_BY),
        vol.Optional("vinyl_only", default=False): bool,
        vol.Optional("page", default=1): vol.All(int, vol.Range(min=1, max=100)),
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_search_releases(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """Look for Releases in the whole Discogs catalogue."""
    try:
        entry = _account(hass, msg["account"])
        found, more = await _search(
            entry.runtime_data.client, msg["by"], msg["text"], msg["vinyl_only"], msg["page"]
        )
    except (ServiceValidationError, DiscogsError) as err:
        _send_failure(hass, connection, msg, err)
        return
    owned = _owned(hass, {release["release_id"] for release in found})
    connection.send_result(
        msg["id"],
        {
            "more": more,
            "releases": [{**r, "owned": owned.get(r["release_id"], {})} for r in found],
        },
    )


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/add_record",
        vol.Required("account"): str,
        vol.Required("release_id"): vol.All(int, vol.Range(min=1)),
        vol.Optional("media_condition"): vol.In(MEDIA_GRADES),
        vol.Optional("sleeve_condition"): vol.In(SLEEVE_GRADES),
        vol.Optional("notes"): vol.All(str, vol.Strip, vol.Length(max=MAX_NOTES)),
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_add_record(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """Add a copy of a Release to the Collection of an Account, on Discogs."""
    try:
        result = await add_record(
            _account(hass, msg["account"]),
            msg["release_id"],
            msg.get("media_condition"),
            msg.get("sleeve_condition"),
            msg.get("notes"),
        )
    except (ServiceValidationError, DiscogsError) as err:
        _send_failure(hass, connection, msg, err, adding=True)
        return
    connection.send_result(msg["id"], result)


@callback
def _send_failure(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict,
    err: HomeAssistantError | DiscogsError,
    *,
    adding: bool = False,
) -> None:
    if isinstance(err, ServiceValidationError):
        code = err.translation_key or "invalid"
    elif isinstance(err, DiscogsAuthError):
        code = ERR_REJECTED
        _account(hass, msg["account"]).async_start_reauth(hass)
    elif adding and isinstance(err, DiscogsNotFoundError):
        code = ERR_UNKNOWN_RELEASE
    else:
        # When adding, Discogs may have done it before the answer was lost.
        code = ERR_NOT_CONFIRMED if adding else ERR_UNAVAILABLE
    connection.send_error(msg["id"], code, str(err))
