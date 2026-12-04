/** @fileoverview Native FillAuto and FillAnalyse for numeric, date and text source patterns. */
import { getDaysInMonth } from "../../../../comphelper/source/misc/date";
import { CalendarWrapper } from "../../../../unotools/source/i18n/calendarwrapper";
import { approxEqual, approxSub } from "../../../../sal/inc/rtl/math";
import { SvNumFormatType } from "../../../../svl/inc/zforlist";
import { Date, type DateConstReference } from "../../../../tools/source/datetime/tdate";
import { ScAddress, ScRange } from "../../../inc/address";
import { CellType, FillCmd, FillDateCmd, FillDir, InsertDeleteFlags } from "../../../inc/global";
import { ScCellValue } from "./cellvalue";
import type { ScTable } from "./table";
import { FillSeriesSimple, HasHiddenFillCells, SetPatternAreaCondFormat } from "./table4";
import {
  DecompValueString,
  FillSeries,
  FillValueString,
  GetFillText,
  SetFillText,
} from "./table4.fill-series";

/** Source string/number variants needed by the native AutoFill analyzer. */
interface Sample {
  readonly value: ScCellValue;
  readonly format: number;
  readonly row: number;
  readonly col: number;
}

/** An inferred numeric, date or locale-list continuation. */
interface Sequence {
  readonly step: number;
  readonly value: number;
  readonly unit?: FillDateCmd;
  readonly list?: readonly string[];
  readonly digits?: number;
}

/** Resolves bequeathed native built-in sort lists from the current number-format locale. @param table - Worksheet. @returns Ordered localized short and full lists. */
function GetCalendarLists(table: ScTable): string[][] {
  const locale = table.GetDoc().GetFormatTable().GetLocaleData().getMyLocale();
  const lists: string[][] = [];
  const wrapper = new CalendarWrapper();
  const ids = wrapper.getAllCalendars(locale);
  try {
    for (const id of ids) {
      wrapper.loadCalendar(id, locale);
      const calendar = wrapper.getLoadedCalendar();
      for (const rows of [calendar.days, calendar.months])
        for (const style of ["abbreviated", "full"] as const)
          lists.push(
            rows.map(
              /** Supplies the localized calendar name. @param item - Original date resource. @returns Name. */
              (item) => item[style],
            ),
          );
    }
    return lists;
  } finally {
    for (const id of ids) id.dispose();
    wrapper.dispose();
  }
}

/** Detects regular native list steps with exact-case list preference. @param lists - Localized user-list resources. @param strings - Source row or column. @returns Matching cyclic continuation. */
function AnalyseLists(lists: string[][], strings: readonly string[]): Sequence | undefined {
  const matches =
    /** Searches the original calendar lists. @param exact - Whether case must match. @returns The first matching list and step. */
    (exact: boolean): Sequence | undefined => {
      for (const list of lists) {
        const indices = strings.map(
          /** Indexes one source string in the user list. @param value - Original source. @returns Item index or -1. */
          (value) =>
            list.findIndex(
              /** Tests original exact or case-insensitive fallback. @param item - List value. @returns Whether it matches. */
              (item) =>
                exact ? item === value : item.toLocaleUpperCase() === value.toLocaleUpperCase(),
            ),
        );
        if (
          indices.some(
            /** Detects absent items. @param index - Item index. @returns Whether absent. */ (
              index,
            ) => index < 0,
          )
        )
          continue;
        const first = indices[0] as number;
        const step =
          indices.length > 1 ? ((indices[1] as number) - first + list.length) % list.length : 1;
        if (
          indices.every(
            /** Checks the native repeatable progression, including wrap. @param value - Item position. @param index - Source element. @returns Whether it fits. */
            (value, index) => value === (first + step * index) % list.length,
          )
        )
          return { step, value: first, list };
      }
    };
  return matches(true) ?? matches(false);
}

/** Determines whether a date falls at the end of its actual calendar month. @param value - Date sample. @returns Whether at month end. */
function IsEndOfMonth(value: Date): boolean {
  return value.GetDay() === getDaysInMonth(value.GetMonth(), value.GetYear());
}

/** Detects the native day, month or year continuation from date-formatted inputs. @param origin - Workbook null date. @param values - Source serial values. @returns Regular calendar continuation. */
function AnalyseDates(origin: DateConstReference, values: number[]): Sequence | undefined {
  const value = values[0] as number;
  if (values.length === 1) return { value, step: 1, unit: FillDateCmd.FILL_DAY };
  const dates = values.map(
    /** Resolves a workbook serial number on the original calendar owner. @param serial - Source value. @returns Source date. */
    (serial) => {
      const date = new Date(origin);
      date.AddDays(serial);
      return date;
    },
  );
  const first = dates[0] as Date;
  const second = dates[1] as Date;
  if (first.GetDate() === second.GetDate()) return { value, step: 0, unit: FillDateCmd.FILL_DAY };
  const months = (second.GetYear() - first.GetYear()) * 12 + second.GetMonth() - first.GetMonth();
  const unit =
    second.GetMonth() !== first.GetMonth() && IsEndOfMonth(first) && IsEndOfMonth(second)
      ? FillDateCmd.FILL_END_OF_MONTH
      : second.GetDay() !== first.GetDay()
        ? FillDateCmd.FILL_DAY
        : FillDateCmd.FILL_MONTH;
  const step =
    unit === FillDateCmd.FILL_DAY
      ? second.GetAsNormalizedDays() - first.GetAsNormalizedDays()
      : months;
  for (let index = 1; index < dates.length; ++index) {
    const previous = dates[index - 1] as Date;
    const date = dates[index] as Date;
    if (unit === FillDateCmd.FILL_DAY) {
      if (date.GetAsNormalizedDays() - previous.GetAsNormalizedDays() !== step) return undefined;
    } else if (
      (date.GetDay() !== previous.GetDay() && !IsEndOfMonth(date) && !IsEndOfMonth(previous)) ||
      (date.GetYear() - previous.GetYear()) * 12 + date.GetMonth() - previous.GetMonth() !== step
    )
      return undefined;
  }
  return unit !== FillDateCmd.FILL_DAY && step % 12 === 0
    ? { value, step: step / 12, unit: FillDateCmd.FILL_YEAR }
    : { value, step, unit };
}

/** Inspects a source line for a regular native progression. @param table - Worksheet. @param samples - Original source line in coordinate order. @returns Native continuation if inferred. */
function FillAnalyse(table: ScTable, samples: readonly Sample[]): Sequence | undefined {
  const first = samples[0];
  if (!first) return;
  if (
    first.value.getType() === CellType.CELLTYPE_VALUE &&
    samples.every(
      /** Confirms the entire numeric sequence. @param sample - Source cell. @returns Whether numeric. */
      ({ value, format }) =>
        value.getType() === CellType.CELLTYPE_VALUE &&
        !(
          format === SvNumFormatType.LOGICAL &&
          (value.getDouble() === 0 || value.getDouble() === 1)
        ),
    )
  ) {
    const values = samples.map(
      /** Extracts native source numbers. @param sample - Numeric cell. @returns Its value. */
      ({ value }) => value.getDouble(),
    );
    if (first.format === SvNumFormatType.DATE)
      return AnalyseDates(table.GetDoc().GetFormatTable().GetNullDate(), values);
    if (values.length < 2) return;
    const value = values[0] as number;
    const step = approxSub(values[1] as number, value);
    for (let index = 1; index < values.length; ++index)
      if (!approxEqual(approxSub(values[index] as number, values[index - 1] as number), step))
        return;
    return { value, step };
  }
  const strings: string[] = [];
  for (const { value } of samples) {
    const string = GetFillText(value);
    if (string === undefined) return;
    strings.push(string);
  }
  const list = AnalyseLists(GetCalendarLists(table), strings);
  if (list || strings.length < 2) return list;

  const firstNumber = DecompValueString(strings[0] as string);
  const secondNumber = DecompValueString(strings[1] as string);
  if (!firstNumber || !secondNumber) return;
  const step = secondNumber.value - firstNumber.value;
  let digits = firstNumber.digits;
  let previous = firstNumber.value;
  for (let index = 1; index < strings.length; ++index) {
    const item = DecompValueString(strings[index] as string);
    if (
      !item ||
      item.head !== firstNumber.head ||
      (!item.head && item.signed !== firstNumber.signed) ||
      item.value - previous !== step
    )
      return;
    digits = Math.max(digits, item.digits);
    previous = item.value;
  }
  return { value: firstNumber.value, step, digits };
}

/** Extends the native seed pattern beyond its captured source. @param table - Destination sheet. @param tab - Sheet index. @param source - Original populated source block. @param count - Number of additional target positions. @param direction - Native direction. @returns Nothing. */
export function FillAuto(
  table: ScTable,
  tab: number,
  source: ScRange,
  count: number,
  direction: FillDir,
): void {
  if (!count) return;
  const [left, top, , right, bottom] = source.GetVars();
  const vertical = direction === FillDir.FILL_TO_BOTTOM || direction === FillDir.FILL_TO_TOP;
  const forward = direction === FillDir.FILL_TO_BOTTOM || direction === FillDir.FILL_TO_RIGHT;
  const delta = forward ? 1 : -1;
  const low = vertical ? top : left;
  const high = vertical ? bottom : right;
  const next = forward ? high + 1 : low - 1;
  const last = next + delta * (count - 1);
  const firstTarget = Math.min(next, last);
  const lastTarget = Math.max(next, last);
  const doc = table.GetDoc();
  const formatter = doc.GetFormatTable();
  const filtered = HasHiddenFillCells(
    table,
    vertical ? left : firstTarget,
    vertical ? firstTarget : top,
    vertical ? right : lastTarget,
    vertical ? lastTarget : bottom,
  );
  if (!filtered)
    table.DeleteArea(
      vertical ? left : firstTarget,
      vertical ? firstTarget : top,
      vertical ? right : lastTarget,
      vertical ? lastTarget : bottom,
      InsertDeleteFlags.AUTOFILL,
    );

  for (let outer = vertical ? left : top; outer <= (vertical ? right : bottom); ++outer) {
    const samples: Sample[] = [];
    try {
      for (let inner = low; inner <= high; ++inner) {
        const col = vertical ? outer : inner;
        const row = vertical ? inner : outer;
        samples.push({
          value: new ScCellValue(table.GetRefCellValue(col, row)),
          format: formatter.GetType(doc.GetNumberFormat(col, row, tab)),
          row,
          col,
        });
      }
      const sequence = FillAnalyse(table, samples);
      if (!forward) samples.reverse();
      let written = 0;
      for (let inner = next; forward ? inner <= last : inner >= last; inner += delta) {
        const col = vertical ? outer : inner;
        const row = vertical ? inner : outer;
        if (table.ColHidden(col) || table.RowHidden(row)) continue;
        const sample = samples[written % samples.length] as Sample;
        const pattern = table.GetPattern(sample.col, sample.row);
        if (pattern) SetPatternAreaCondFormat(table, tab, col, row, row, pattern);
        ++written;
        if (sequence?.list) {
          const coordinate = (forward ? samples.length + written - 1 : -written) * sequence.step;
          const index =
            (((sequence.value + coordinate) % sequence.list.length) + sequence.list.length) %
            sequence.list.length;
          SetFillText(table, col, row, sequence.list[index] as string);
        } else if (sequence) {
          continue;
        } else if (sample.value.getType() === CellType.CELLTYPE_VALUE) {
          const value = sample.value.getDouble();
          const cycle = delta * Math.ceil(written / samples.length);
          const increment =
            sample.format === SvNumFormatType.LOGICAL && (value === 0 || value === 1)
              ? 0
              : sample.format === SvNumFormatType.PERCENT
                ? 0.01
                : 1;
          table.SetValue(col, row, value + cycle * increment);
        } else {
          const contents = GetFillText(sample.value);
          const number = contents && !filtered ? DecompValueString(contents) : undefined;
          if (number) {
            const cycle = delta * Math.ceil(written / samples.length);
            SetFillText(
              table,
              col,
              row,
              FillValueString(number, number.value + cycle * (number.value < 0 ? -1 : 1)),
            );
          } else FillSeriesSimple(table, sample.value, new ScAddress(col, row, tab));
        }
      }
      if (sequence && !sequence.list) {
        const lane = vertical
          ? new ScRange(outer, top, tab, outer, bottom, tab)
          : new ScRange(left, outer, tab, right, outer, tab);
        const step = delta * sequence.step;
        FillSeries(
          table,
          tab,
          lane,
          count,
          {
            direction,
            command: sequence.unit === undefined ? FillCmd.FILL_LINEAR : FillCmd.FILL_DATE,
            unit: sequence.unit ?? FillDateCmd.FILL_DAY,
            start: Number.MAX_VALUE,
            step,
            limit: step < 0 ? -Number.MAX_VALUE : Number.MAX_VALUE,
          },
          false,
          sequence.digits,
        );
      }
    } finally {
      for (const sample of samples) sample.value.clear();
    }
  }
}
