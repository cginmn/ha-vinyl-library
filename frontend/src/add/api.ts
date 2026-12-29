import type { Hass } from "../api";

export type SearchBy = "text" | "barcode" | "catno";

/** An edition in the Discogs catalogue that can be added. */
export interface Release {
  release_id: number;
  title: string;
  artist: string;
  year: number;
  formats: string[];
  labels: string[];
  catno: string;
  country: string;
  thumb_url: string | null;
  owned: Record<string, number>; // copies already owned, by Discogs account id
}

export interface NewRecord {
  release_id: number;
  media_condition?: string;
  sleeve_condition?: string;
  notes?: string;
}

export const searchReleases = (
  hass: Hass,
  search: { account: string; text: string; by: SearchBy; vinyl_only: boolean; page: number },
) =>
  hass.callWS<{ more: boolean; releases: Release[] }>({ type: "vinyl_library/search_releases", ...search });

export const addRecord = (hass: Hass, account: string, record: NewRecord) =>
  hass.callWS<{ key: string; details_saved: boolean }>({
    type: "vinyl_library/add_record",
    account,
    ...record,
  });
