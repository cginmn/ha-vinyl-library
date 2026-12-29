"""Adding Records from Home Assistant (this fork only, see docs/adr/fork-0001)."""

import pytest
from homeassistant.config_entries import SOURCE_REAUTH
from homeassistant.core import HomeAssistant
from pytest_homeassistant_custom_component.test_util.aiohttp import AiohttpClientMocker

from .discogs_fixtures import API, USER_ID, USERNAME, collection_page, release_item
from .helpers import add_account, call_ws, mock_collection

ACCOUNT = str(USER_ID)
SEARCH = f"{API}/database/search"
ADD = f"{API}/users/{USERNAME}/collection/folders/1/releases/50"
FIELDS = f"{ADD}/instances/9/fields"
COPIES = f"{API}/users/{USERNAME}/collection/releases/50"


def result(release_id: int = 50, title: str = "Miles Davis - Kind Of Blue", **more) -> dict:
    return {
        "id": release_id,
        "type": "release",
        "title": title,
        "year": "1959",
        "format": ["Vinyl", "LP", "Album", "LP"],
        "label": ["Columbia", "Columbia"],
        "catno": "CL 1355",
        "country": "US",
        "thumb": "https://i.discogs.com/thumb.jpeg",
        **more,
    }


def results(items: list[dict], pages: int = 1) -> dict:
    return {"pagination": {"page": 1, "pages": pages}, "results": items}


def _calls(aioclient_mock, method: str) -> list[tuple]:
    return [(str(url), data) for verb, url, data, _ in aioclient_mock.mock_calls if verb == method]


def _searches(aioclient_mock) -> list[dict]:
    return [
        dict(url.query)
        for verb, url, _, _ in aioclient_mock.mock_calls
        if url.path == "/database/search"
    ]


async def _search(hass_ws_client, hass, token=None, **message) -> dict:
    payload = {"type": "vinyl_library/search_releases", "account": ACCOUNT, **message}
    return await call_ws(hass_ws_client, hass, payload, token)


async def _add(hass_ws_client, hass, token=None, **message) -> dict:
    payload = {"type": "vinyl_library/add_record", "account": ACCOUNT, "release_id": 50, **message}
    return await call_ws(hass_ws_client, hass, payload, token)


async def _records(hass_ws_client, hass) -> list[dict]:
    answer = await call_ws(hass_ws_client, hass, {"type": "vinyl_library/records"})
    return answer["result"]["records"]


# ---- search


async def test_a_search_gives_the_releases_and_the_copies_already_owned(
    hass: HomeAssistant, hass_ws_client, aioclient_mock: AiohttpClientMocker
) -> None:
    owned = [release_item(1, 50, "Kind Of Blue", "Miles Davis"), release_item(2, 50, "x", "y")]
    mock_collection(aioclient_mock, owned)
    await add_account(hass)
    aioclient_mock.get(SEARCH, json=results([result(), result(51, "Prince (2) - 1999")], pages=2))

    answer = (await _search(hass_ws_client, hass, text=" kind of blue ", vinyl_only=True))["result"]

    assert answer["more"] is True
    assert answer["releases"][0] == {
        "release_id": 50,
        "title": "Kind Of Blue",
        "artist": "Miles Davis",
        "year": 1959,
        "formats": ["Vinyl", "LP", "Album"],
        "labels": ["Columbia"],
        "catno": "CL 1355",
        "country": "US",
        "thumb_url": "https://i.discogs.com/thumb.jpeg",
        "owned": {ACCOUNT: 2},
    }
    assert answer["releases"][1]["artist"] == "Prince"
    assert answer["releases"][1]["owned"] == {}
    [asked] = _searches(aioclient_mock)
    assert (asked["q"], asked["format"], asked["type"]) == ("kind of blue", "Vinyl", "release")


async def test_a_catalogue_number_is_searched_as_such(
    hass: HomeAssistant, hass_ws_client, aioclient_mock: AiohttpClientMocker
) -> None:
    mock_collection(aioclient_mock)
    await add_account(hass)
    aioclient_mock.get(SEARCH, json=results([result()]))

    await _search(hass_ws_client, hass, by="catno", text="CL 1355", page=3)

    [asked] = _searches(aioclient_mock)
    assert asked["catno"] == "CL 1355" and asked["page"] == "3"
    assert "q" not in asked and "format" not in asked


@pytest.mark.parametrize(
    ("typed", "asked"),
    [
        ("0 74646-4935 2 1", ["074646493521", "0074646493521"]),  # a UPC, then as an EAN
        ("0074646493521", ["0074646493521", "074646493521"]),  # an EAN, then as a UPC
        ("5099749522428", ["5099749522428"]),
        ("no digits", []),
    ],
)
async def test_a_barcode_is_tried_with_and_without_its_leading_zero_and_in_any_format(
    hass: HomeAssistant, hass_ws_client, aioclient_mock: AiohttpClientMocker, typed, asked
) -> None:
    mock_collection(aioclient_mock)
    await add_account(hass)
    aioclient_mock.get(SEARCH, json=results([]))

    answer = await _search(hass_ws_client, hass, by="barcode", text=typed, vinyl_only=True)

    assert answer["result"] == {"more": False, "releases": []}
    assert [query["barcode"] for query in _searches(aioclient_mock)] == asked
    assert not any("format" in query for query in _searches(aioclient_mock))


async def test_a_barcode_that_is_found_is_asked_once(
    hass: HomeAssistant, hass_ws_client, aioclient_mock: AiohttpClientMocker
) -> None:
    mock_collection(aioclient_mock)
    await add_account(hass)
    aioclient_mock.get(SEARCH, json=results([result()]))

    await _search(hass_ws_client, hass, by="barcode", text="074646493521")

    assert len(_searches(aioclient_mock)) == 1


async def test_an_odd_result_does_not_hide_the_others(
    hass: HomeAssistant, hass_ws_client, aioclient_mock: AiohttpClientMocker
) -> None:
    mock_collection(aioclient_mock)
    await add_account(hass)
    bare = {"id": 7, "title": "No Artist Here", "year": "196?"}
    aioclient_mock.get(SEARCH, json=results([{"title": "no id"}, "nonsense", bare]))

    [found] = (await _search(hass_ws_client, hass, text="x"))["result"]["releases"]

    assert (found["title"], found["artist"], found["year"]) == ("No Artist Here", "", 0)
    assert found["thumb_url"] is None and found["formats"] == []


@pytest.mark.parametrize("message", [{"text": "  "}, {"text": "x" * 201}, {"text": "x", "by": "y"}])
async def test_a_search_that_makes_no_sense_never_reaches_discogs(
    hass: HomeAssistant, hass_ws_client, aioclient_mock: AiohttpClientMocker, message
) -> None:
    mock_collection(aioclient_mock)
    await add_account(hass)

    answer = await _search(hass_ws_client, hass, **message)

    assert answer["error"]["code"] == "invalid_format"
    assert _searches(aioclient_mock) == []


# ---- add


async def test_a_record_is_added_with_its_details_and_shown_at_once(
    hass: HomeAssistant, hass_ws_client, aioclient_mock: AiohttpClientMocker
) -> None:
    mock_collection(aioclient_mock, [release_item(1, 10, "Old", "Artist")])
    await add_account(hass)
    aioclient_mock.post(ADD, status=201, json={"instance_id": 9})
    for field in (1, 2, 3):
        aioclient_mock.post(f"{FIELDS}/{field}", status=204)
    notes = [{"field_id": 1, "value": "Very Good Plus (VG+)"}, {"field_id": 3, "value": "A gift"}]
    copy = release_item(9, 50, "Kind Of Blue", "Miles Davis", notes=notes)
    earlier = release_item(4, 50, "Kind Of Blue", "Miles Davis")
    aioclient_mock.get(COPIES, json=collection_page([earlier, copy], 1, 1, 2))
    before = len(aioclient_mock.mock_calls)

    answer = await _add(
        hass_ws_client,
        hass,
        media_condition="Very Good Plus (VG+)",
        sleeve_condition="Generic",
        notes=" A gift ",
    )

    assert answer["result"] == {"key": f"{ACCOUNT}:9", "details_saved": True}
    assert _calls(aioclient_mock, "POST") == [
        (ADD, None),
        (f"{FIELDS}/1", {"value": "Very Good Plus (VG+)"}),
        (f"{FIELDS}/2", {"value": "Generic"}),
        (f"{FIELDS}/3", {"value": "A gift"}),
    ]
    assert len(aioclient_mock.mock_calls) == before + 5  # the collection is not downloaded again
    records = {record["key"]: record for record in await _records(hass_ws_client, hass)}
    assert set(records) == {f"{ACCOUNT}:1", f"{ACCOUNT}:9"}
    assert records[f"{ACCOUNT}:9"]["media_condition"] == "Very Good Plus (VG+)"
    assert hass.states.get("sensor.testuser_records").state == "2"


async def test_nothing_is_written_for_details_left_empty(
    hass: HomeAssistant, hass_ws_client, aioclient_mock: AiohttpClientMocker
) -> None:
    mock_collection(aioclient_mock)
    await add_account(hass)
    aioclient_mock.post(ADD, status=201, json={"instance_id": 9})
    aioclient_mock.get(COPIES, json=collection_page([release_item(9, 50, "A", "B")], 1, 1, 1))

    answer = await _add(hass_ws_client, hass, notes="  ")

    assert answer["result"]["details_saved"] is True
    assert _calls(aioclient_mock, "POST") == [(ADD, None)]


async def test_details_that_fail_are_told_but_the_record_counts_as_added(
    hass: HomeAssistant, hass_ws_client, aioclient_mock: AiohttpClientMocker
) -> None:
    """An error here would invite a second try, and so a second copy."""
    mock_collection(aioclient_mock)
    await add_account(hass)
    aioclient_mock.post(ADD, status=201, json={"instance_id": 9})
    aioclient_mock.post(f"{FIELDS}/1", status=500)
    aioclient_mock.post(f"{FIELDS}/3", status=204)
    aioclient_mock.get(COPIES, json=collection_page([release_item(9, 50, "A", "B")], 1, 1, 1))

    answer = await _add(hass_ws_client, hass, media_condition="Mint (M)", notes="still written")

    assert answer["result"] == {"key": f"{ACCOUNT}:9", "details_saved": False}
    assert (f"{FIELDS}/3", {"value": "still written"}) in _calls(aioclient_mock, "POST")
    assert len(await _records(hass_ws_client, hass)) == 1


@pytest.mark.parametrize(
    "copies", [{"status": 500}, {"json": {"odd": 1}}, {"json": collection_page([], 1, 1, 0)}]
)
async def test_the_collection_is_read_again_when_the_new_copy_cannot_be(
    hass: HomeAssistant, hass_ws_client, aioclient_mock: AiohttpClientMocker, copies
) -> None:
    mock_collection(aioclient_mock)
    await add_account(hass)
    aioclient_mock.clear_requests()
    aioclient_mock.post(ADD, status=201, json={"instance_id": 9})
    aioclient_mock.get(COPIES, **copies)
    mock_collection(aioclient_mock, [release_item(9, 50, "Kind Of Blue", "Miles Davis")])

    answer = await _add(hass_ws_client, hass)

    assert answer["success"] is True
    assert [r["title"] for r in await _records(hass_ws_client, hass)] == ["Kind Of Blue"]


@pytest.mark.parametrize(
    ("reply", "code"),
    [
        ({"status": 404}, "unknown_release"),
        ({"status": 500}, "add_not_confirmed"),
        ({"exc": TimeoutError()}, "add_not_confirmed"),
        ({"status": 201, "json": {}}, "add_not_confirmed"),
        ({"status": 201, "text": '{"instance_'}, "add_not_confirmed"),
    ],
)
async def test_an_add_that_fails_says_whether_discogs_may_have_done_it_and_is_not_repeated(
    hass: HomeAssistant, hass_ws_client, aioclient_mock: AiohttpClientMocker, reply, code
) -> None:
    mock_collection(aioclient_mock)
    await add_account(hass)
    aioclient_mock.post(ADD, **reply)

    answer = await _add(hass_ws_client, hass, media_condition="Mint (M)")

    assert answer["error"]["code"] == code
    assert _calls(aioclient_mock, "POST") == [(ADD, None)]


async def test_a_rejected_token_asks_for_a_new_one(
    hass: HomeAssistant, hass_ws_client, aioclient_mock: AiohttpClientMocker
) -> None:
    mock_collection(aioclient_mock)
    entry = await add_account(hass)
    aioclient_mock.get(SEARCH, status=401)
    aioclient_mock.post(ADD, status=401)

    assert (await _search(hass_ws_client, hass, text="x"))["error"]["code"] == "token_rejected"
    assert (await _add(hass_ws_client, hass))["error"]["code"] == "token_rejected"
    await hass.async_block_till_done()

    assert any(entry.async_get_active_flows(hass, {SOURCE_REAUTH}))


async def test_a_record_goes_to_the_account_that_was_chosen(
    hass: HomeAssistant, hass_ws_client, aioclient_mock: AiohttpClientMocker
) -> None:
    mock_collection(aioclient_mock, username="anna")
    mock_collection(aioclient_mock, username="ben")
    await add_account(hass, "anna", 1, "token-anna", group="Family")
    await add_account(hass, "ben", 2, "token-ben", group="Family")
    ben = f"{API}/users/ben/collection"
    aioclient_mock.post(f"{ben}/folders/1/releases/50", status=201, json={"instance_id": 9})
    page = collection_page([release_item(9, 50, "A", "B")], 1, 1, 1)
    aioclient_mock.get(f"{ben}/releases/50", json=page)

    answer = await _add(hass_ws_client, hass, account="2")

    assert answer["result"]["key"] == "2:9"
    post = next(call for call in aioclient_mock.mock_calls if call[0] == "POST")
    assert post[3]["Authorization"] == "Discogs token=token-ben"


@pytest.mark.parametrize(
    "message", [{"media_condition": "Generic"}, {"release_id": 0}, {"notes": "x" * 5001}]
)
async def test_details_discogs_would_refuse_are_stopped_before_anything_is_added(
    hass: HomeAssistant, hass_ws_client, aioclient_mock: AiohttpClientMocker, message
) -> None:
    mock_collection(aioclient_mock)
    await add_account(hass)

    answer = await _add(hass_ws_client, hass, **message)

    assert answer["error"]["code"] == "invalid_format"
    assert _calls(aioclient_mock, "POST") == []


async def test_an_unknown_account_is_refused(
    hass: HomeAssistant, hass_ws_client, aioclient_mock: AiohttpClientMocker
) -> None:
    mock_collection(aioclient_mock)
    await add_account(hass)

    for ask in (
        _search(hass_ws_client, hass, account="0", text="x"),
        _add(hass_ws_client, hass, account="0"),
    ):
        assert (await ask)["error"]["code"] == "account_unavailable"


async def test_only_an_administrator_can_search_or_add(
    hass: HomeAssistant,
    hass_ws_client,
    hass_read_only_access_token,
    aioclient_mock: AiohttpClientMocker,
) -> None:
    mock_collection(aioclient_mock)
    await add_account(hass)
    before = len(aioclient_mock.mock_calls)

    searched = await _search(hass_ws_client, hass, hass_read_only_access_token, text="x")
    added = await _add(hass_ws_client, hass, hass_read_only_access_token)

    assert searched["error"]["code"] == added["error"]["code"] == "unauthorized"
    assert len(aioclient_mock.mock_calls) == before


async def test_a_garbled_answer_after_the_add_is_not_a_failure_to_add(
    hass: HomeAssistant, hass_ws_client, aioclient_mock: AiohttpClientMocker
) -> None:
    mock_collection(aioclient_mock)
    await add_account(hass)
    aioclient_mock.post(ADD, status=201, json={"instance_id": 9})
    aioclient_mock.post(f"{FIELDS}/3", status=200, text="{")
    aioclient_mock.get(COPIES, text="{")

    answer = await _add(hass_ws_client, hass, notes="A gift")

    assert answer["result"] == {"key": f"{ACCOUNT}:9", "details_saved": False}
