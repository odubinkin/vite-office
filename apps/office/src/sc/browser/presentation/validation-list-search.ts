/** @fileoverview VCL QuickSelectionEngine behavior for the sheet selection list. */
import { unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { getConfiguredSystemUILanguage } from "../../../i18nlangtag/source/isolang/mslangid";
import { TransliterationFlags } from "../../../i18nutil/inc/transliteration";
import { TransliterationWrapper } from "../../../unotools/source/i18n/transliterationwrapper";

/** Last matching prefix and the time of its final keystroke. */
interface Search {
  readonly prefix: string;
  readonly time: number;
}

/** Ignores the formatting marks filtered by I18nHelper::MatchString. @param value - Label or prefix. @returns Owned text for native comparison. */
function searchKey(value: string) {
  return unicode(value.replace(/[\u200b-\u200f\u2028-\u202e]/gu, ""));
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
  const matcher = new TransliterationWrapper(
    TransliterationFlags.IGNORE_CASE | TransliterationFlags.IGNORE_WIDTH,
  );
  /** Wraps at the bottom, considering the original row last. @param text - Requested prefix. @returns Matching row or -1. */
  function find(text: string) {
    const target = searchKey(text);
    try {
      for (let offset = 1; offset <= rows.length; offset++) {
        const index = (cursor + offset) % rows.length;
        const row = rows[index];
        if (!row) continue;
        const candidate = searchKey(row.input);
        try {
          if (matcher.isMatch(target, candidate)) return index;
        } finally {
          candidate.dispose();
        }
      }
      return -1;
    } finally {
      target.dispose();
    }
  }
  try {
    matcher.loadModuleIfNeeded(getConfiguredSystemUILanguage());
    let index = find(prefix);
    if (index < 0 && prefix.length > 1 && prefix === key.repeat(prefix.length)) index = find(key);
    return index < 0 ? undefined : { index, prefix, time };
  } finally {
    matcher.dispose();
  }
}
