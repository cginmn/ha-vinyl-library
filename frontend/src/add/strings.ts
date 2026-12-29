/**
 * The words of the Add tab. This tab exists only in this fork, so it is in English only and kept out
 * of `locales/`, where every string must exist in every language of the original project.
 */
export const ADD = {
  tab: "Add",
  byText: "Title or artist",
  byBarcode: "Barcode",
  byCatno: "Catalog number",
  searchBy: "Search by",
  placeholderText: "Artist, title or both",
  placeholderBarcode: "The digits under the barcode",
  placeholderCatno: "For example BLP 4195",
  vinylOnly: "Vinyl only",
  account: "Add to",
  search: "Search",
  searching: "Searching Discogs…",
  nothing: "Discogs found nothing. Check the spelling, or search another way.",
  more: "Show more",
  owned: "In your collection",
  mediaCondition: "Media condition",
  sleeveCondition: "Sleeve condition",
  notGraded: "Not graded",
  notes: "Notes",
  add: "Add to collection",
  addAnother: "Add another copy",
  adding: "Adding…",
  cancel: "Cancel",
  added: "Added:",
  detailsNotSaved: "The condition or notes were not saved on Discogs. Open the record to set them.",
  show: "Show it",
} as const;

const FAILURES: Record<string, string> = {
  token_rejected: "Discogs rejected the token. Home Assistant is asking for a new one in Settings.",
  discogs_unavailable: "Discogs did not answer. Try again in a moment.",
  unknown_release: "Discogs no longer has this release. Nothing was added.",
  add_not_confirmed:
    "Discogs did not confirm the add. Press Sync and check your collection before trying again.",
  account_unavailable: "This account is not available right now.",
  unauthorized: "Only an administrator can add records.",
  invalid_format: "This search is not valid.",
};

/** Plain words for a failure: its code when it is a known one, else what the server said. */
export function failure(err: unknown): string {
  const { code, message } = (err ?? {}) as { code?: string; message?: string };
  return (code && FAILURES[code]) || message || "Something went wrong.";
}
