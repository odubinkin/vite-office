/** @fileoverview Native Calc change view settings and source filter semantics from chgviset.cxx. */
import { ScAddress, ScRange, ScRefFlags } from "../../../inc/address";
import { ScGlobal } from "../../../inc/global";
import { ScRangeList } from "../../../inc/rangelst";
import type { ScDocument } from "../../../inc/document";
import type { ScChangeAction, ScChangeTrack } from "./chgtrack";
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { SearchParam, TextSearch } from "../../../../unotools/source/i18n/textsearch";
import { Time } from "../../../../tools/source/datetime/ttime";
import type { DateTime } from "../../../../tools/source/datetime/datetime";

/** Native SvxRedlineDateMode order used by ODF settings. */
export enum ScChangeDateMode {
  Before,
  Since,
  Equal,
  NotEqual,
  Between,
  Save,
  None,
}

/** Document-owned native display criteria. Dates use the local, offset-free datetime input spelling. */
export class ScChangeViewSettings {
  showChanges = false;
  showAccepted = false;
  showRejected = false;
  hasDate = false;
  dateMode = ScChangeDateMode.Before;
  firstDate = "";
  lastDate = "";
  hasAuthor = false;
  author = "";
  hasRange = false;
  ranges = new ScRangeList();
  hasComment = false;
  comment = "";
  firstAction?: number;
  lastAction?: number;

  /** Copies the source criteria including independently owned native ranges. @param source - Existing criteria. @returns New settings. */
  constructor(source?: ScChangeViewSettings) {
    if (source) {
      Object.assign(this, source);
      this.ranges = new ScRangeList(source.ranges);
    }
  }

  /** Normalizes the original single-day and saved-action bounds. @param track - Current change history. @returns Nothing. */
  AdjustDateMode(track?: ScChangeTrack): void {
    if (this.dateMode === ScChangeDateMode.Save) {
      const saved = track?.GetAction(track.GetLastSavedActionNumber());
      const timestamp = saved ? LocalChangeTime(saved.GetDateTimeUTC()) : "";
      this.firstDate = "1899-01-01T00:00:00";
      if (timestamp) {
        const nextMinute = new Date(timestamp.slice(0, 19));
        nextMinute.setMinutes(nextMinute.getMinutes() + 1, 0, 0);
        this.firstDate = FormatChangeDateTime(nextMinute);
      }
      const end = new Date();
      end.setHours(0, 0, 0, 0);
      end.setFullYear(end.getFullYear() + 100);
      this.lastDate = FormatChangeDateTime(end);
      return;
    }
    if (this.dateMode !== ScChangeDateMode.Equal && this.dateMode !== ScChangeDateMode.NotEqual)
      return;
    const day = this.firstDate.slice(0, 10);
    if (!day) return;
    this.firstDate = day + "T00:00:00";
    this.lastDate =
      day + "T00:00:00." + String(Time.fromEncodedTime(23595999n).GetNanoSec()).padStart(9, "0");
  }
}

/** Formats the native edit or ODF range with absolute sheet, row and column flags. @param doc - Workbook. @param range - Original area. @param odf - Whether to use the original ODF convention. @returns Range text. */
export function FormatChangeRange(doc: ScDocument, range: ScRange, odf = false): string {
  const details = odf ? ScAddress.detailsOOOa1 : new ScAddress.Details(doc.GetAddressConvention());
  const value = range.Format(doc, ScRefFlags.RANGE_ABS_3D, details);
  try {
    return text(value);
  } finally {
    value.dispose();
  }
}

/** Parses the original reference list without splitting a quoted sheet name. @param doc - Workbook. @param value - Reference list. @param tab - Active sheet. @param separator - List delimiter. @returns Parsed areas. */
export function ParseChangeRanges(
  doc: ScDocument,
  value: string,
  tab: number,
  separator = ";",
): ScRangeList {
  const ranges = new ScRangeList();
  let start = 0;
  let quoted = false;
  for (let index = 0; index <= value.length; index++) {
    if (value[index] === "'") quoted = !quoted;
    if (index < value.length && (quoted || value[index] !== separator)) continue;
    const part = unicode(value.slice(start, index).trim());
    start = index + 1;
    try {
      const range = new ScRange(new ScAddress(0, 0, tab));
      const details =
        separator === " "
          ? ScAddress.detailsOOOa1
          : new ScAddress.Details(doc.GetAddressConvention());
      if (range.ParseAny(part, doc, details) & ScRefFlags.VALID) ranges.push_back(range);
    } finally {
      part.dispose();
    }
  }
  return ranges;
}

/** Formats current local calendar fields for the original date/time edits. @param date - Host calendar instant. @returns Offset-free timestamp. */
export function FormatChangeDateTime(date: Date): string {
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 19);
}

/** Converts the original UTC action timestamp to the browser host's local timezone. @param time - Original Calc timestamp. @returns Ordered local timestamp. */
export function LocalChangeTime(time: DateTime): string {
  if (!time.GetDate()) return "";
  const value = new Date(0);
  value.setUTCFullYear(time.GetYear(), time.GetMonth() - 1, time.GetDay());
  value.setUTCHours(time.GetHour(), time.GetMin(), time.GetSec(), 0);
  return FormatChangeDateTime(value) + "." + String(time.GetNanoSec()).padStart(9, "0");
}

/** Compiles the original case-insensitive regular expression for the comment and description. @param doc - Workbook regex service. @param pattern - Filter pattern. @returns Match predicate. */
export function ChangeCommentFilter(doc: ScDocument, pattern: string): (value: string) => boolean {
  if (!pattern) return /** Accepts the disabled regex filter. @returns True. */ () => true;
  if (doc.regexMatcherFactory) {
    const spelling = unicode(pattern);
    const options = new SearchParam(spelling, SearchParam.SearchType.Regexp, false);
    const search = new TextSearch(options, ScGlobal.getCharClass(), doc.regexMatcherFactory);
    options.dispose();
    spelling.dispose();
    return /** Evaluates the existing ICU search service. @param value - Original description and comment. @returns Whether matched. */ (
      value,
    ) => {
      const candidate = unicode(value);
      try {
        return search.SearchForward(candidate, [0], [candidate.getLength()]);
      } finally {
        candidate.dispose();
      }
    };
  }
  try {
    const search = new RegExp(pattern, "iu");
    return /** Evaluates the browser's regular-expression service. @param value - Original description and comment. @returns Whether matched. */ (
      value,
    ) => search.test(value);
  } catch {
    return /** An invalid native pattern matches no actions. @returns False. */ () => false;
  }
}

/** Fills the optional seconds and fractional fields of an original datetime input. @param value - Input spelling. @returns Normalized value for chronological comparison. */
function timeKey(value: string): string {
  if (!value) return "";
  const [second, fraction = ""] = value.split(".");
  const whole =
    second?.length === 10 ? second + "T00:00:00" : second?.length === 16 ? second + ":00" : second;
  return whole + "." + fraction.padEnd(9, "0");
}

/** Tests the source date mode against the original action or saved action number. @param action - Change action. @param settings - Active view criteria. @param lastSaved - Saved action boundary. @returns Whether date is admitted. */
export function IsChangeDateShown(
  action: ScChangeAction,
  settings: ScChangeViewSettings,
  lastSaved: number,
): boolean {
  if (!settings.hasDate || settings.dateMode === ScChangeDateMode.None) return true;
  if (settings.dateMode === ScChangeDateMode.Save) return action.GetActionNumber() > lastSaved;
  const date = LocalChangeTime(action.GetDateTimeUTC());
  const first = timeKey(settings.firstDate);
  const last = timeKey(settings.lastDate);
  const normalized = timeKey(date);
  const afterStart = normalized >= first;
  const beforeEnd = normalized <= last;
  switch (settings.dateMode) {
    case ScChangeDateMode.Before:
      return normalized <= first;
    case ScChangeDateMode.Since:
      return afterStart;
    case ScChangeDateMode.NotEqual:
      return !afterStart || !beforeEnd;
    default:
      return afterStart && beforeEnd;
  }
}
