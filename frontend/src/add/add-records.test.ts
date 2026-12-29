import { beforeEach, describe, expect, it, vi } from "vitest";
import "../index";
import type { Hass, VRecord } from "../api";
import type { VinylLibraryPanel } from "../panel";
import type { VlAddRecords } from "./add-records";
import type { Release } from "./api";

type Message = Record<string, unknown>;
type Handler = (message: Message) => unknown;

const ANNA = { entry_id: "e1", account_id: "1", username: "anna" };
const BEN = { entry_id: "e2", account_id: "2", username: "ben" };

const release = (overrides: Partial<Release> = {}): Release => ({
  release_id: 50,
  title: "Kind Of Blue",
  artist: "Miles Davis",
  year: 1959,
  formats: ["Vinyl", "LP"],
  labels: ["Columbia"],
  catno: "CL 1355",
  country: "US",
  thumb_url: null,
  owned: {},
  ...overrides,
});

const RECORD = {
  key: "1:9", title: "Kind Of Blue", artist: "Miles Davis", year: 1959, labels: [], genres: [], styles: [],
  media_condition: null, sleeve_condition: null, notes: "", cover_url: null, thumb_url: null, owner: "anna",
  play_count: 0, last_played: null,
} as VRecord;

function makeHass(options: { admin?: boolean; accounts?: (typeof ANNA)[]; handlers?: Record<string, Handler> } = {}) {
  const calls: Message[] = [];
  const handlers: Record<string, Handler> = {
    scopes: () => [
      { key: "s", name: "anna", is_group: false, accounts: options.accounts ?? [ANNA], shelving_mode: "artist", rediscovery_share: 10 },
    ],
    records: () => ({ total: 0, records: [] }),
    record: () => RECORD,
    plays: () => [],
    facets: () => ({ genres: [], styles: [], owners: [], decades: [] }),
    families: () => ({ preset: "", discogs_genres: [], families: [], unclassified: [], presets: [], records: 0 }),
    search_releases: () => ({ more: false, releases: [release()] }),
    add_record: () => ({ key: "1:9", details_saved: true }),
    ...options.handlers,
  };
  const hass = {
    language: "en",
    user: { is_admin: options.admin ?? true },
    callWS: vi.fn(async (message: Message) => {
      calls.push(message);
      return handlers[String(message.type).replace("vinyl_library/", "")](message);
    }),
  } as unknown as Hass;
  const sent = (type: string) => calls.filter((c) => c.type === `vinyl_library/${type}`);
  return { hass, sent };
}

async function settle(panel: VinylLibraryPanel) {
  for (let i = 0; i < 8; i++) {
    await new Promise((resolve) => setTimeout(resolve, 0));
    await panel.updateComplete;
  }
}

/** The panel, on its Add tab. */
async function open(hass: Hass) {
  const panel = document.createElement("vinyl-library-panel") as VinylLibraryPanel;
  document.body.appendChild(panel);
  panel.hass = hass;
  await settle(panel);
  panel.shadowRoot!.querySelector<HTMLElement>('[data-tab="add"]')?.click();
  await settle(panel);
  const root = panel.shadowRoot!.querySelector<VlAddRecords>("vl-add-records")?.shadowRoot as ShadowRoot;
  const $ = <T extends HTMLElement>(selector: string) => root.querySelector<T>(selector);
  const click = async (selector: string) => {
    $(selector)!.click();
    await settle(panel);
  };
  const search = async (text: string) => {
    const field = $<HTMLInputElement>("#add-text")!;
    field.value = text;
    field.dispatchEvent(new Event("input"));
    await settle(panel);
    $("#add-search")!.dispatchEvent(new Event("submit", { cancelable: true }));
    await settle(panel);
  };
  const submit = () => $("form.add")!.dispatchEvent(new Event("submit", { cancelable: true }));
  const text = () => root.textContent!.replace(/\s+/g, " ");
  return { panel, root, $, click, search, submit, text };
}

beforeEach(() => {
  document.body.innerHTML = "";
  vi.stubGlobal("localStorage", { getItem: () => null, setItem: () => undefined });
});

describe("the Add tab", () => {
  it("is only there for an administrator", async () => {
    const { panel } = await open(makeHass({ admin: false }).hass);
    expect(panel.shadowRoot!.querySelector('[data-tab="add"]')).toBeNull();
    expect(panel.shadowRoot!.querySelector("vl-add-records")).toBeNull();
  });

  it("asks Discogs nothing until the search is sent, and nothing for an empty one", async () => {
    const { hass, sent } = makeHass();
    const { search } = await open(hass);
    await search("   ");
    expect(sent("search_releases")).toEqual([]);
  });

  it("searches and shows what tells two pressings apart", async () => {
    const { hass, sent } = makeHass();
    const { search, text } = await open(hass);
    await search(" kind of blue ");

    expect(sent("search_releases")).toEqual([
      { type: "vinyl_library/search_releases", account: "1", text: "kind of blue", by: "text", vinyl_only: true, page: 1 },
    ]);
    expect(text()).toContain("Miles Davis · 1959");
    expect(text()).toContain("Vinyl, LP · US · Columbia · CL 1355");
  });

  it.each([
    ["074646493521", "barcode"],
    ["5 099749 522428", "barcode"],
    ["1999", "text"],
    ["Blue Train", "text"],
  ])("takes %s in the title field for a %s", async (typed, by) => {
    const { hass, sent } = makeHass();
    const { search } = await open(hass);
    await search(typed);
    expect(sent("search_releases")[0].by).toBe(by);
  });

  it("searches by barcode in every format", async () => {
    const { hass, sent } = makeHass();
    const { search, click, $ } = await open(hass);
    await click('[data-by="barcode"]');
    expect($("#vinyl-only")).toBeNull();
    await search("12345678");
    expect(sent("search_releases")[0]).toMatchObject({ by: "barcode", vinyl_only: false });
  });

  it("says when nothing is found", async () => {
    const { hass } = makeHass({ handlers: { search_releases: () => ({ more: false, releases: [] }) } });
    const { search, text } = await open(hass);
    await search("zzz");
    expect(text()).toContain("Discogs found nothing");
  });

  it("shows more of the search on screen, even when the field has changed since", async () => {
    const { hass, sent } = makeHass({
      handlers: {
        search_releases: (m) => ({ more: m.page === 1, releases: [release(), release({ release_id: 50 + Number(m.page) })] }),
      },
    });
    const { search, click, $, root } = await open(hass);
    await search("blue");
    $<HTMLInputElement>("#add-text")!.value = "other";
    $("#add-text")!.dispatchEvent(new Event("input"));
    await click("#add-more");

    expect(sent("search_releases")[1]).toMatchObject({ text: "blue", page: 2 });
    expect([...root.querySelectorAll("li")].map((li) => li.getAttribute("data-release"))).toEqual(["50", "51", "52"]);
    expect($("#add-more")).toBeNull();
  });

  it("ignores the late answer of an older search", async () => {
    const answers: Record<string, (value: unknown) => void> = {};
    const { hass } = makeHass({
      handlers: { search_releases: (m) => new Promise((resolve) => (answers[String(m.text)] = resolve)) },
    });
    const { panel, search, root } = await open(hass);
    await search("first");
    // the button is off while it searches, but Enter in the field still sends the form
    await search("second");
    answers.second({ more: false, releases: [release({ release_id: 2 })] });
    answers.first({ more: false, releases: [release({ release_id: 1 })] });
    await settle(panel);
    expect([...root.querySelectorAll("li")].map((li) => li.getAttribute("data-release"))).toEqual(["2"]);
  });

  it("adds the release with its details, then is ready for the next one", async () => {
    const { hass, sent } = makeHass();
    const { panel, search, click, submit, $, text } = await open(hass);
    await search("kind of blue");
    await click(".release");
    $<HTMLSelectElement>('[name="media_condition"]')!.value = "Very Good Plus (VG+)";
    $<HTMLTextAreaElement>('[name="notes"]')!.value = " A gift ";
    const facets = sent("facets").length;
    submit();
    await settle(panel);

    expect(sent("add_record")).toEqual([
      { type: "vinyl_library/add_record", account: "1", release_id: 50, media_condition: "Very Good Plus (VG+)", notes: "A gift" },
    ]);
    expect(text()).toContain("Added: Kind Of Blue");
    expect(text()).toContain("In your collection");
    expect($("form.add")).toBeNull();
    expect(sent("facets").length).toBe(facets + 1); // a new genre or decade can be ticked at once

    await click("#show-added");
    expect(sent("record")[0].key).toBe("1:9");
    expect(panel.shadowRoot!.querySelector("dialog.sheet-dialog")).not.toBeNull();
  });

  it("adds one copy however many times the button is pressed", async () => {
    let done: (value: unknown) => void = () => undefined;
    const { hass, sent } = makeHass({ handlers: { add_record: () => new Promise((resolve) => (done = resolve)) } });
    const { panel, search, click, submit } = await open(hass);
    await search("x");
    await click(".release");
    submit();
    submit();
    await settle(panel);
    submit();
    done({ key: "1:9", details_saved: true });
    await settle(panel);
    expect(sent("add_record")).toHaveLength(1);
  });

  it("warns before a second copy, and counts the copies", async () => {
    const { hass } = makeHass({
      handlers: { search_releases: () => ({ more: false, releases: [release({ owned: { "1": 2, "2": 1 } })] }) },
    });
    const { search, click, text } = await open(hass);
    await search("x");
    await click(".release");
    expect(text()).toContain("In your collection (2)");
    expect(text()).toContain("Add another copy");
  });

  it("says that the details were not saved, without calling it a failure to add", async () => {
    const { hass } = makeHass({ handlers: { add_record: () => ({ key: "1:9", details_saved: false }) } });
    const { panel, search, click, submit, text } = await open(hass);
    await search("x");
    await click(".release");
    submit();
    await settle(panel);
    expect(text()).toContain("Added: Kind Of Blue");
    expect(text()).toContain("were not saved on Discogs");
  });

  it.each([
    ["Discogs did not confirm", { code: "add_not_confirmed", message: "timeout" }],
    ["the connection to Home Assistant was lost", { code: 3, message: "Connection lost" }],
    ["something unexpected happened", { code: "unknown_error", message: "Unknown error" }],
  ])("tells to check the collection when %s, and keeps what was typed", async (_when, error) => {
    const { hass } = makeHass({ handlers: { add_record: () => Promise.reject(error) } });
    const { panel, search, click, submit, text, $ } = await open(hass);
    await search("x");
    await click(".release");
    $<HTMLTextAreaElement>('[name="notes"]')!.value = "long text";
    submit();
    await settle(panel);
    expect(text()).toContain("check your collection before trying again");
    expect(text()).not.toContain("Added:");
    expect($<HTMLTextAreaElement>('[name="notes"]')!.value).toBe("long text");
  });

  it("shows hostile text from Discogs as text", async () => {
    const bad = '"><img src=x onerror="alert(1)"><script>alert(1)</script>';
    const hostile = release({ title: bad, artist: bad, formats: [bad], labels: [bad], catno: bad, country: bad });
    const { hass } = makeHass({ handlers: { search_releases: () => ({ more: false, releases: [hostile] }) } });
    const { search, click, root, text } = await open(hass);
    await search("x");
    await click(".release");
    expect(text()).toContain("onerror");
    expect(root.querySelectorAll("script, [onerror]")).toHaveLength(0);
  });

  it("lets a group choose the account, and forgets the results of the other one", async () => {
    const { hass, sent } = makeHass({ accounts: [ANNA, BEN] });
    const { panel, search, $, root } = await open(hass);
    await search("x");
    const select = $<HTMLSelectElement>("#add-account")!;
    select.value = "2";
    select.dispatchEvent(new Event("change"));
    await settle(panel);
    expect(root.querySelectorAll("li")).toHaveLength(0);
    await search("x");
    expect(sent("search_releases")[1].account).toBe("2");
  });
});

it("the module survives being loaded again in the same page", async () => {
  vi.resetModules();
  await expect(import("./add-records")).resolves.toBeDefined();
});
