/** @fileoverview Draft filter state and original redline list predicates using browser inputs. */
import { DateTime as UnoDateTime } from "../../../offapi/com/sun/star/util/DateTime";
import { redlineActionFilters, type SwRedlineDialogRow } from "../../source/uibase/misc/redlndlg";

/** Native date conditions in notebook order. */
export const redlineDateConditions = [
  "earlier than",
  "since",
  "equal to",
  "not equal to",
  "between",
  "since saving",
] as const;

/** Draft and committed fields of the native filter page. */
export interface WriterRedlineFilterState {
  readonly date: boolean;
  readonly condition: (typeof redlineDateConditions)[number];
  readonly start: string;
  readonly end: string;
  readonly author: boolean;
  readonly name: string;
  readonly action: boolean;
  readonly category: (typeof redlineActionFilters)[number];
  readonly comment: boolean;
  readonly pattern: string;
}

/** Presents an original wall-clock date and time as an HTML local input value. @param stamp - Original UNO fields. @returns Comparable local value. */
export function redlineDateValue(stamp: UnoDateTime): string {
  if (!stamp.Year || !stamp.Month || !stamp.Day) return "";
  const fields = [stamp.Year, stamp.Month, stamp.Day, stamp.Hours, stamp.Minutes, stamp.Seconds];
  const [year, month, day, hour, minute, second] = fields.map(
    /** Pads a timestamp field to its local input width. @param value - Numeric date or time field. @param i - Field offset in the timestamp. @returns Zero-padded field. */ (
      value,
      i,
    ) => String(value).padStart(i === 0 ? 4 : 2, "0"),
  );
  return `${year}-${month}-${day}T${hour}:${minute}:${second}`;
}

/** Creates the native page's unchecked defaults and current date fields. @returns Initial filter. */
export function initialRedlineFilter(): WriterRedlineFilterState {
  const value = currentDate();
  return {
    date: false,
    condition: "earlier than",
    start: value,
    end: value,
    author: false,
    name: "",
    action: false,
    category: "Insertion",
    comment: false,
    pattern: "",
  };
}

/** Returns the current wall time for a native date/time field. @returns Local date and time. */
export function currentDate(): string {
  const now = new Date();
  return redlineDateValue(
    new UnoDateTime(
      0,
      now.getSeconds(),
      now.getMinutes(),
      now.getHours(),
      now.getDate(),
      now.getMonth() + 1,
      now.getFullYear(),
      false,
    ),
  );
}

/** Resolves the committed filter against native author, date, action and comment data. @param filter - Committed filter fields. @param authors - Current author choices. @returns Predicate for display entries. */
export function makeRedlineFilter(
  filter: WriterRedlineFilterState,
  authors: readonly string[],
): (row: SwRedlineDialogRow) => boolean {
  let regex: RegExp | undefined;
  try {
    if (filter.comment) regex = new RegExp(filter.pattern, "iu");
  } catch {
    return /** Excludes rows while an invalid regular expression is active. @returns False for every row. */ () =>
      false;
  }
  const author = authors.includes(filter.name) ? filter.name : authors[0];
  const start = filter.start.length === 16 ? filter.start + ":00" : filter.start;
  const end = filter.end.length === 16 ? filter.end + ":00" : filter.end;
  const limit = new Date();
  limit.setFullYear(limit.getFullYear() + 100);
  const maximum = redlineDateValue(
    new UnoDateTime(0, 0, 0, 0, limit.getDate(), limit.getMonth() + 1, limit.getFullYear(), false),
  );
  /** Matches one native date against the enabled condition. @param value - Local timestamp of the change. @returns Whether the condition is satisfied. */
  function matchDate(value: string): boolean {
    switch (filter.condition) {
      case "earlier than":
        return value >= "1989-01-01T00:00:00" && value <= start;
      case "since":
      case "since saving":
        return value >= start && value <= maximum;
      case "equal to":
        return value.slice(0, 10) === start.slice(0, 10);
      case "not equal to":
        return value.slice(0, 10) !== start.slice(0, 10);
      case "between":
        return value >= start && value <= end;
    }
  }
  return /** Applies all enabled criteria to a native change layer. @param row - Original change row. @returns Whether the layer matches. */ (
    row,
  ) =>
    (!filter.author || row.author === author) &&
    (!filter.action || row.category === filter.category) &&
    (!filter.date || matchDate(redlineDateValue(row.data.GetTimeStamp().GetUNODateTime()))) &&
    (!regex || regex.test(row.data.GetComment()));
}
