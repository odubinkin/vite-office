/** @fileoverview Original ScUserListData and ScUserList token matching and locale defaults. */
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { GetCollator } from "./queryentry";
import { CalendarWrapper } from "../../../../unotools/source/i18n/calendarwrapper";
import { getSystemCharClass, getSystemLocale } from "../../../../unotools/source/misc/syslocale";

const listDelimiter = ",";

/** Owned native token and its locale upper-case form. */
interface SubStr {
  readonly real: string;
  readonly upper: string;
}

/** Applies Calc's system locale character class to a native search value. @param value - List token. @returns Locale uppercase. */
function Uppercase(value: string): string {
  const input = unicode(value);
  try {
    const result = getSystemCharClass().uppercase(input);
    try {
      return text(result);
    } finally {
      result.dispose();
    }
  } finally {
    input.dispose();
  }
}

/** Original list match output, including the precise case hit. */
export interface UserListMatch {
  readonly index: number;
  readonly matchCase: boolean;
}

/** Stores a serialized list and its nonempty token sequence. */
export class ScUserListData {
  private tokens: SubStr[] = [];

  /** Tokenizes one original Calc list string. @param value - Comma-delimited entries. @returns List. */
  constructor(private value: string) {
    this.SetString(value);
  }

  /** Returns the original configuration string. @returns Delimited list string. */
  GetString(): string {
    return this.value;
  }

  /** Retokenizes without including empty items. @param value - Comma-delimited entries. @returns Nothing. */
  SetString(value: string): void {
    this.value = value;
    this.tokens = [];
    for (const real of value.split(listDelimiter))
      if (real) this.tokens.push({ real, upper: Uppercase(real) });
  }

  /** Looks for an exact hit before falling back to locale uppercase. @param value - Cell string. @returns Match, when found. */
  GetSubIndex(value: string): UserListMatch | undefined {
    let index = this.tokens.findIndex(
      /** Compares the original value. @param token - List member. @returns Exact hit. */
      (token) => token.real === value,
    );
    if (index >= 0) return { index, matchCase: true };
    const upper = Uppercase(value);
    index = this.tokens.findIndex(
      /** Compares the locale uppercase values. @param token - List member. @returns Case-insensitive hit. */
      (token) => token.upper === upper,
    );
    if (index >= 0) return { index, matchCase: false };
  }

  /** Compares list members before falling back to case-sensitive system collation. @param left - First value. @param right - Second value. @returns Comparison. */
  Compare(left: string, right: string): number {
    return this.CompareEntries(left, right, false);
  }

  /** Compares a custom list with case-insensitive system collation for unknown entries. @param left - First value. @param right - Second value. @returns Comparison. */
  ICompare(left: string, right: string): number {
    return this.CompareEntries(left, right, true);
  }

  /** Uses native token indices for known values and the locale only for two unknown values. @param left - First value. @param right - Second value. @param ignoreCase - Fallback collation policy. @returns Comparison. */
  private CompareEntries(left: string, right: string, ignoreCase: boolean): number {
    const first = this.GetSubIndex(left);
    const second = this.GetSubIndex(right);
    if (!first && !second) return GetCollator(ignoreCase).compare(left, right);
    return (first?.index ?? this.tokens.length) - (second?.index ?? this.tokens.length);
  }

  /** Returns the number of original nonempty tokens. @returns Token count. */
  GetSubCount(): number {
    return this.tokens.length;
  }

  /** Returns a token or the native empty fallback. @param index - Token position. @returns Original text. */
  GetSubStr(index: number): string {
    return this.tokens[index]?.real ?? "";
  }
}

/** Application-configuration list owner; order controls matching precedence. */
export class ScUserList implements Iterable<ScUserListData> {
  private readonly entries: ScUserListData[] = [];

  /** Constructs built-ins, an empty collection or an independent native copy. @param source - Default policy or owned copy source. @returns Collection. */
  constructor(source: boolean | ScUserList = true) {
    if (source instanceof ScUserList) {
      for (const row of source) this.Append(row.GetString());
    } else if (source) this.AddDefaults();
  }

  /** Returns original ordered entries to the options page. @returns Native list iterator. */
  [Symbol.iterator](): Iterator<ScUserListData> {
    return this.entries[Symbol.iterator]();
  }

  /** Returns the positional list entry. @param index - Native list index. @returns List at that index. */
  At(index: number): ScUserListData | undefined {
    return this.entries[index];
  }

  /** Returns the list count. @returns Number of configured lists. */
  GetCount(): number {
    return this.entries.length;
  }

  /** Adds one serialized list in source configuration order. @param value - List string. @returns Nothing. */
  Append(value: string): void {
    this.entries.push(new ScUserListData(value));
  }

  /** Erases one selected list. @param index - Native list index. @returns Nothing. */
  Erase(index: number): void {
    this.entries.splice(index, 1);
  }

  /** Tests original string equality for duplicate built-ins. @param value - Serialized list. @returns Whether present. */
  HasEntry(value: string): boolean {
    return this.entries.some(
      /** Compares the full stored list string. @param entry - Configured sequence. @returns Whether identical. */
      (entry) => entry.GetString() === value,
    );
  }

  /** Compares the original complete, ordered list values. @param other - Second collection. @returns Whether unchanged. */
  Equals(other: ScUserList): boolean {
    return (
      this.GetCount() === other.GetCount() &&
      this.entries.every(
        /** Compares corresponding native list strings. @param entry - List. @param index - Original position. @returns Whether equal. */
        (entry, index) => entry.GetString() === other.At(index)?.GetString(),
      )
    );
  }

  /** Loads abbreviated then full days and months in original calendar order. @returns Nothing. */
  AddDefaults(): void {
    const locale = getSystemLocale();
    const wrapper = new CalendarWrapper();
    const ids = wrapper.getAllCalendars(locale);
    try {
      for (const id of ids) {
        wrapper.loadCalendar(id, locale);
        const calendar = wrapper.getLoadedCalendar();
        const start = calendar.days.findIndex(
          /** Locates the locale-defined first day of the week. @param day - Current day resource. @returns Whether first. */
          (day) => day.id === calendar.startOfWeek,
        );
        const days =
          start > 0
            ? [...calendar.days.slice(start), ...calendar.days.slice(0, start)]
            : calendar.days;
        for (const range of [days, calendar.months]) {
          if (!range.length) continue;
          for (const style of ["abbreviated", "full"] as const) {
            const value = range
              .map(
                /** Projects the calendar name in its original form. @param item - Source day or month. @returns Name. */
                (item) => item[style],
              )
              .join(listDelimiter);
            if (!this.HasEntry(value)) this.Append(value);
          }
        }
      }
    } finally {
      for (const id of ids) id.dispose();
      wrapper.dispose();
      locale.dispose();
    }
  }

  /** Finds the first exact-case list, then the first case-insensitive match. @param value - Source cell text. @returns Matching list. */
  GetData(value: string): ScUserListData | undefined {
    let insensitive: ScUserListData | undefined;
    for (const entry of this.entries) {
      const match = entry.GetSubIndex(value);
      if (match?.matchCase) return entry;
      if (match) insensitive ??= entry;
    }
    return insensitive;
  }
}
