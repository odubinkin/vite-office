/** @fileoverview Browser storage for native search preferences and application session histories. */
import {
  searchOptionNames,
  type SearchOptionProperties,
  type SearchOptionsConfiguration,
} from "../../../unotools/source/config/searchopt";

/** Browser key for the original Common search preferences subtree. */
export const SEARCH_OPTIONS_KEY = "org.openoffice.Office.Common/SearchOptions";

/** Stores only boolean search preferences by original configuration property name. */
export class WriterSearchOptionsStore implements SearchOptionsConfiguration {
  /** Uses the platform storage boundary without document data. @param storage - Browser storage. @returns Store. */
  public constructor(private readonly storage: Pick<Storage, "getItem" | "setItem">) {}

  /** Returns the stored native property overrides. @returns Recognized boolean values. */
  public GetProperties(): SearchOptionProperties {
    try {
      const source: unknown = JSON.parse(this.storage.getItem(SEARCH_OPTIONS_KEY) ?? "null");
      if (source === null || typeof source !== "object" || Array.isArray(source)) return {};
      const record = source as Record<string, unknown>;
      const result: SearchOptionProperties = {};
      for (const name of searchOptionNames) {
        const value = record[name];
        if (typeof value === "boolean") result[name] = value;
      }
      return result;
    } catch {
      return {};
    }
  }

  /** Writes the complete native property group. @param properties - Search flags. @returns Whether the platform accepted the write. */
  public PutProperties(properties: SearchOptionProperties): boolean {
    try {
      this.storage.setItem(SEARCH_OPTIONS_KEY, JSON.stringify(properties));
      return true;
    } catch {
      return false;
    }
  }
}

/** Browser key for the native Common/Misc search-history limit. */
export const REMEMBERED_SEARCHES_KEY =
  "org.openoffice.Office.Common/Misc/FindReplaceRememberedSearches";

/** Reads the native search history limit for a newly created search control. @returns Maximum remembered entries. */
export function readRememberedSearchCount(): number {
  try {
    const stored = globalThis.localStorage?.getItem(REMEMBERED_SEARCHES_KEY);
    if (stored && /^-?\d+$/.test(stored)) {
      const limit = Number(stored);
      if (Number.isInteger(limit) && limit >= -2147483648 && limit <= 2147483647)
        return Math.max(1, limit & 0xffff);
    }
  } catch {
    // Storage can be unavailable in a private browser context.
  }
  // officecfg/registry/data/org/openoffice/Office/Common.xcu
  return 10;
}

/** The native Office.Common CTL font pane preference. */
export const PREFER_CTL_FONT_TAB_KEY = "org.openoffice.Office.Common/I18N/CTL/PreferCTLFontTab";

/** Reads the font pane preference, including the original Asian default. @returns Whether to show the CTL pane. */
export function readPreferredCTLFontTab(): boolean {
  try {
    return globalThis.localStorage?.getItem(PREFER_CTL_FONT_TAB_KEY) === "true";
  } catch {
    return false;
  }
}

/** Stores the application font pane selection on page deactivation. @param complex - Whether the selected pane is CTL. @returns Nothing. */
export function writePreferredCTLFontTab(complex: boolean): void {
  try {
    globalThis.localStorage?.setItem(PREFER_CTL_FONT_TAB_KEY, String(complex));
  } catch {
    // Preference storage may be unavailable in a private browser context.
  }
}

/** Recent terms for the two fields in a modeless search dialog. */
interface WriterSearchHistory {
  readonly search: readonly string[];
  readonly replacement: readonly string[];
}

let dialogHistory: WriterSearchHistory = { search: [], replacement: [] };
let findBarHistory: readonly string[] = [];
let findBarSearch = "";

/** Reads the lists saved by the modeless dialog. @param limit - Current history limit. @returns Initial dialog history. */
export function loadDialogHistory(limit: number): WriterSearchHistory {
  return {
    search: dialogHistory.search.slice(0, limit),
    replacement: dialogHistory.replacement.slice(0, limit),
  };
}

/** Retains the dialog's available lists when it closes. @param history - Closed dialog history. @returns Nothing. */
export function saveDialogHistory(history: WriterSearchHistory): void {
  dialogHistory = {
    search: history.search.length ? history.search : dialogHistory.search,
    replacement: history.replacement.length ? history.replacement : dialogHistory.replacement,
  };
}

/** Loads the list retained by the native toolbar manager. @returns Saved Find Bar entries. */
export function loadFindBarHistory(): readonly string[] {
  return findBarHistory;
}

/** Saves the live list when its toolbar controller is destroyed. @param history - Recent Find Bar entries. @returns Nothing. */
export function saveFindBarHistory(history: readonly string[]): void {
  findBarHistory = history;
}

/** Reads the query remembered by the Find Bar text controller. @returns Most recent activated query. */
export function loadFindBarSearch(): string {
  return findBarSearch;
}

/** Remembers the query when activated from the Find Bar entry. @param search - Active query. @returns Nothing. */
export function saveFindBarSearch(search: string): void {
  findBarSearch = search;
}

/** Moves a nonempty entry to the front of the native history. @param values - Current values. @param entry - Submitted value. @param limit - Maximum history entries. @returns Ordered history. */
export function rememberSearch(
  values: readonly string[],
  entry: string,
  limit: number,
): readonly string[] {
  if (entry.length === 0 || values[0] === entry) return values;
  const recent = [...values];
  const previous = recent.indexOf(entry);
  if (previous !== -1) recent.splice(previous, 1);
  else if (recent.length >= limit) recent.splice(limit - 1, 1);
  recent.unshift(entry);
  return recent;
}
