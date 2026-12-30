/** @fileoverview VCL QuickSelectionEngine behavior for the sheet selection list. */
interface Search {
  readonly prefix: string;
  readonly time: number;
}

/** Ignores the formatting marks filtered by I18nHelper::MatchString. @param value - Label or prefix. @returns Case-insensitive search key. */
function searchKey(value: string): string {
  return value.replace(/[\u200b-\u200f\u2028-\u202e]/gu, "").toLocaleLowerCase();
}

/** Traverses the visible list once starting after the current row. @param rows - Original entries including duplicates. @param cursor - Current row. @param key - Typed character. @param time - Event timestamp in milliseconds. @param previous - Last successful search, if any. @returns Matched row and continued search or a reset on failure. */
export function searchValidationList(
  rows: readonly { readonly input: string }[],
  cursor: number,
  key: string,
  time: number,
  previous?: Search,
) {
  const prefix = (previous && time - previous.time < 2500 ? previous.prefix : "") + key;
  /** Wraps at the bottom, considering the original row last. @param text - Requested prefix. @returns Matching row or -1. */
  function find(text: string) {
    const target = searchKey(text);
    for (let offset = 1; offset <= rows.length; offset++) {
      const index = (cursor + offset) % rows.length;
      const row = rows[index];
      if (row && searchKey(row.input).startsWith(target)) return index;
    }
    return -1;
  }
  let index = find(prefix);
  if (index < 0 && prefix.length > 1 && prefix === key.repeat(prefix.length)) index = find(key);
  return index < 0 ? undefined : { index, prefix, time };
}
