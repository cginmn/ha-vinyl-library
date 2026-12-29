import { LitElement, css, html, nothing } from "lit";
import { MEDIA_GRADES, SLEEVE_GRADES, type Hass, type Scope } from "../api";
import { addRecord, searchReleases, type NewRecord, type Release, type SearchBy } from "./api";
import { ADD, addFailure, failure } from "./strings";

type Account = Scope["accounts"][number];

const WAYS: [SearchBy, string, string][] = [
  ["text", ADD.byText, ADD.placeholderText],
  ["barcode", ADD.byBarcode, ADD.placeholderBarcode],
  ["catno", ADD.byCatno, ADD.placeholderCatno],
];

/** A whole barcode typed (or scanned by a reader) in the title field: 12 or 13 digits. */
const looksLikeBarcode = (text: string) =>
  /^[\d\s-]+$/.test(text) && [12, 13].includes(text.replace(/\D/g, "").length);

/**
 * The Add tab: find a Release on Discogs and add it to the Collection. Tells `vl-added` once a
 * Record is added, and `vl-open` (with its key) when the user wants to see it.
 */
export class VlAddRecords extends LitElement {
  static properties = {
    hass: { attribute: false },
    accounts: { attribute: false },
    _account: { state: true },
    _by: { state: true },
    _text: { state: true },
    _vinylOnly: { state: true },
    _releases: { state: true },
    _more: { state: true },
    _open: { state: true },
    _searching: { state: true },
    _adding: { state: true },
    _error: { state: true },
    _added: { state: true },
  };
  declare hass: Hass;
  declare accounts: Account[];
  declare _account: string;
  declare _by: SearchBy;
  declare _text: string;
  declare _vinylOnly: boolean;
  declare _releases: Release[] | null; // null: nothing searched yet
  declare _more: boolean;
  declare _open: number | null;
  declare _searching: boolean;
  declare _adding: boolean;
  declare _error: string;
  declare _added: { key: string; title: string; detailsSaved: boolean } | null;

  /** What the results on screen answer to, so that "Show more" follows it and not the fields. */
  private _shown: { account: string; text: string; by: SearchBy; vinyl_only: boolean } | null = null;
  private _page = 1;
  private _asked = 0;

  constructor() {
    super();
    this.accounts = [];
    this._account = "";
    this._by = "text";
    this._text = "";
    this._vinylOnly = true;
    this._more = false;
    this._searching = false;
    this._adding = false;
    this._error = "";
    this._added = null;
    this._releases = null;
    this._open = null;
  }

  willUpdate(changed: Map<string, unknown>) {
    if (changed.has("accounts") && !this.accounts.some((a) => a.account_id === this._account)) {
      this._account = this.accounts[0]?.account_id ?? "";
      this._forget();
    }
  }

  private _forget() {
    this._asked++; // an answer still on its way is for something else
    this._searching = false;
    this._releases = null;
    this._more = false;
    this._open = null;
    this._shown = null;
  }

  private _search = async (event: Event) => {
    event.preventDefault();
    const text = this._text.trim();
    if (!text || !this._account || this._adding) return;
    const by = this._by === "text" && looksLikeBarcode(text) ? "barcode" : this._by;
    this._forget();
    this._added = null;
    this._shown = { account: this._account, text, by, vinyl_only: by !== "barcode" && this._vinylOnly };
    await this._fetch(1);
  };

  private async _fetch(page: number) {
    if (!this._shown) return;
    const asked = ++this._asked;
    this._searching = true;
    this._error = "";
    try {
      const { releases, more } = await searchReleases(this.hass, { ...this._shown, page });
      if (asked !== this._asked) return;
      const before = page === 1 ? [] : (this._releases ?? []);
      const known = new Set(before.map((r) => r.release_id));
      this._releases = [...before, ...releases.filter((r) => !known.has(r.release_id))];
      this._more = more;
      this._page = page;
    } catch (err) {
      if (asked === this._asked) this._error = failure(err);
    } finally {
      if (asked === this._asked) this._searching = false;
    }
  }

  private _add = async (event: Event, release: Release) => {
    event.preventDefault();
    if (this._adding) return; // a second click must not add a second copy
    const account = this._shown!.account;
    const form = new FormData(event.target as HTMLFormElement);
    const record: NewRecord = { release_id: release.release_id };
    for (const name of ["media_condition", "sleeve_condition", "notes"] as const) {
      const value = String(form.get(name) ?? "").trim();
      if (value) record[name] = value;
    }
    this._adding = true;
    this._error = "";
    this._added = null;
    try {
      const { key, details_saved } = await addRecord(this.hass, account, record);
      this._added = { key, title: release.title, detailsSaved: details_saved };
      this._open = null;
      this._releases = (this._releases ?? []).map((r) =>
        r.release_id === release.release_id
          ? { ...r, owned: { ...r.owned, [account]: (r.owned[account] ?? 0) + 1 } }
          : r,
      );
      this.dispatchEvent(new CustomEvent("vl-added", { detail: { key } }));
      await this.updateComplete;
      // Ready for the next record of the pile.
      const field = this.renderRoot.querySelector<HTMLInputElement>("#add-text");
      field?.focus();
      field?.select();
    } catch (err) {
      this._error = addFailure(err);
    } finally {
      this._adding = false;
    }
  };

  private _copies(release: Release): number {
    return release.owned[this._shown?.account ?? ""] ?? 0;
  }

  render() {
    const placeholder = WAYS.find(([by]) => by === this._by)![2];
    return html`
      <form id="add-search" @submit=${this._search}>
        <div class="seg" role="group" aria-label=${ADD.searchBy}>
          ${WAYS.map(
            ([by, label]) => html`<button
              type="button"
              data-by=${by}
              aria-pressed=${this._by === by ? "true" : "false"}
              @click=${() => (this._by = by)}
            >
              ${label}
            </button>`,
          )}
        </div>
        <div class="line">
          <input
            id="add-text"
            type="search"
            maxlength="200"
            autocomplete="off"
            enterkeyhint="search"
            inputmode=${this._by === "barcode" ? "numeric" : "search"}
            placeholder=${placeholder}
            aria-label=${placeholder}
            .value=${this._text}
            @input=${(e: Event) => (this._text = (e.target as HTMLInputElement).value)}
          />
          <button type="submit" class="primary" ?disabled=${this._searching || this._adding || !this._text.trim()}>
            ${ADD.search}
          </button>
        </div>
        <div class="line">
          ${this._by === "barcode"
            ? nothing
            : html`<label class="inline">
                <input
                  id="vinyl-only"
                  type="checkbox"
                  .checked=${this._vinylOnly}
                  @change=${(e: Event) => (this._vinylOnly = (e.target as HTMLInputElement).checked)}
                />${ADD.vinylOnly}
              </label>`}
          ${this.accounts.length > 1
            ? html`<label class="inline">${ADD.account}
                <select
                  id="add-account"
                  ?disabled=${this._adding}
                  @change=${(e: Event) => {
                    this._account = (e.target as HTMLSelectElement).value;
                    this._forget();
                  }}
                >
                  ${this.accounts.map(
                    (a) => html`<option value=${a.account_id} ?selected=${a.account_id === this._account}>${a.username}</option>`,
                  )}
                </select>
              </label>`
            : nothing}
        </div>
      </form>
      <div role="status">
        ${this._searching ? html`<p class="muted">${ADD.searching}</p>` : nothing}
        ${this._added
          ? html`<p class="added">
              <span>${ADD.added} <strong>${this._added.title}</strong></span>
              <button type="button" id="show-added" @click=${() => this._show(this._added!.key)}>${ADD.show}</button>
            </p>
            ${this._added.detailsSaved ? nothing : html`<p class="error">${ADD.detailsNotSaved}</p>`}`
          : nothing}
        ${this._releases?.length === 0 && !this._searching ? html`<p class="muted">${ADD.nothing}</p>` : nothing}
      </div>
      ${this._error ? html`<p class="error" role="alert">${this._error}</p>` : nothing}
      <ul>
        ${(this._releases ?? []).map((r) => this._renderRelease(r))}
      </ul>
      ${this._more
        ? html`<button type="button" id="add-more" ?disabled=${this._searching} @click=${() => this._fetch(this._page + 1)}>
            ${ADD.more}
          </button>`
        : nothing}
    `;
  }

  private _show(key: string) {
    this.dispatchEvent(new CustomEvent("vl-open", { detail: { key } }));
  }

  private _renderRelease(r: Release) {
    const open = this._open === r.release_id;
    const copies = this._copies(r);
    const edition = [r.formats.join(", "), r.country, r.labels[0], r.catno].filter(Boolean).join(" · ");
    return html`<li class=${open ? "open" : ""} data-release=${r.release_id}>
      <button
        type="button"
        class="release"
        aria-expanded=${open ? "true" : "false"}
        ?disabled=${this._adding}
        @click=${() => (this._open = open ? null : r.release_id)}
      >
        ${r.thumb_url
          ? html`<img src=${r.thumb_url} alt="" loading="lazy" />`
          : html`<span class="no-cover"></span>`}
        <span class="what">
          <strong>${r.title}</strong>
          <span>${[r.artist, r.year || ""].filter(Boolean).join(" · ")}</span>
          <small>${edition}</small>
          ${copies ? html`<span class="owned">${ADD.owned}${copies > 1 ? ` (${copies})` : nothing}</span>` : nothing}
        </span>
      </button>
      ${open ? this._renderForm(r, copies) : nothing}
    </li>`;
  }

  private _renderForm(r: Release, copies: number) {
    const grades = (name: string, label: string, values: string[]) => html`<label>${label}
      <select name=${name}>
        <option value="">${ADD.notGraded}</option>
        ${values.map((g) => html`<option value=${g}>${g}</option>`)}
      </select>
    </label>`;
    return html`<form class="add" @submit=${(e: Event) => this._add(e, r)}>
      ${grades("media_condition", ADD.mediaCondition, MEDIA_GRADES)}
      ${grades("sleeve_condition", ADD.sleeveCondition, SLEEVE_GRADES)}
      <label class="wide">${ADD.notes}<textarea name="notes" rows="2" maxlength="5000"></textarea></label>
      <div class="line wide">
        <button type="submit" class="primary" ?disabled=${this._adding}>
          ${this._adding ? ADD.adding : copies ? ADD.addAnother : ADD.add}
        </button>
        <button type="button" ?disabled=${this._adding} @click=${() => (this._open = null)}>${ADD.cancel}</button>
      </div>
    </form>`;
  }

  static styles = css`
    :host { display: block; }
    p { margin: 8px 0; }
    .muted, small { color: var(--secondary-text-color); }
    .error { color: var(--error-color, #b00020); }
    button, select, input, textarea { font: inherit; padding: 8px 10px; border-radius: 8px; border: 1px solid var(--divider-color, #ccc); background: var(--card-background-color, #fff); color: inherit; box-sizing: border-box; }
    button { cursor: pointer; }
    button:hover:not(:disabled) { border-color: var(--secondary-text-color); }
    button:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
    button:disabled { cursor: default; opacity: 0.6; }
    button.primary { background: var(--primary-color); border-color: var(--primary-color); color: var(--text-primary-color, #fff); }
    #add-search { display: grid; gap: 10px; margin: 0 0 12px; }
    .line { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 16px; }
    #add-text { flex: 1 1 200px; min-width: 0; border-radius: 999px; padding-left: 16px; }
    #add-search .primary { border-radius: 999px; padding: 8px 20px; }
    label.inline { display: inline-flex; align-items: center; gap: 6px; }
    .seg { display: inline-flex; justify-self: start; max-width: 100%; border: 1px solid var(--divider-color, #ccc); border-radius: 999px; overflow: hidden; background: var(--card-background-color, #fff); }
    .seg button { border: 0; border-radius: 0; background: none; padding: 8px 14px; color: var(--secondary-text-color); }
    .seg button[aria-pressed="true"] { color: var(--primary-text-color); background: color-mix(in srgb, var(--primary-color) 18%, transparent); font-weight: 600; }
    .added { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; padding: 10px 14px; border-radius: 10px; border: 1px solid var(--success-color, #2e7d32); }
    ul { list-style: none; margin: 0 0 12px; padding: 0; }
    li { border-bottom: 1px solid var(--divider-color, #ddd); }
    button.release { display: flex; align-items: center; gap: 12px; width: 100%; padding: 10px 4px; border: 0; border-radius: 6px; background: none; text-align: left; }
    button.release:hover:not(:disabled) { background: color-mix(in srgb, var(--primary-text-color) 5%, transparent); }
    .release img, .no-cover { width: 64px; height: 64px; flex: none; object-fit: cover; border-radius: 4px; background: var(--secondary-background-color, #eee); }
    .what { display: grid; justify-items: start; gap: 2px; min-width: 0; overflow-wrap: anywhere; }
    .owned { padding: 2px 10px; border-radius: 999px; font-size: 0.85em; background: color-mix(in srgb, var(--success-color, #2e7d32) 22%, transparent); }
    form.add { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 10px 14px; padding: 4px 4px 16px 80px; }
    form.add label { display: grid; gap: 4px; }
    form.add .wide { grid-column: 1 / -1; }
    @media (max-width: 600px) { form.add { padding-left: 4px; } .seg button { padding: 8px 10px; font-size: 0.9em; } }
  `;
}

// An open tab loads this module again when Home Assistant reconnects after an update.
if (!customElements.get("vl-add-records")) customElements.define("vl-add-records", VlAddRecords);
