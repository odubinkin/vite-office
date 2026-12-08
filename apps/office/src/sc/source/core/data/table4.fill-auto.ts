/** @fileoverview Native FillAuto and FillAnalyse for numeric, date and text source patterns. */
import { text } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { OUString } from "../../../../sal/inc/rtl/ustring";
import { getDaysInMonth } from "../../../../comphelper/source/misc/date";
import { ScUserList, type ScUserListData } from "../../../inc/userlist";
import { approxEqual, approxSub } from "../../../../sal/inc/rtl/math";
import { SfxItemState } from "../../../../svl/inc/itemset";
import { SvNumFormatType } from "../../../../svl/inc/zforlist";
import { Date, type DateConstReference } from "../../../../tools/source/datetime/tdate";
import { ScMergeFlagAttr, ScMF } from "../../../inc/attrib";
import { ATTR_MERGE_FLAG } from "../../../inc/scitems";
import { ScAddress, ScRange } from "../../../inc/address";
import {
  CellType,
  FillCmd,
  FillDateCmd,
  FillDir,
  IsFillModeCopy,
  InsertDeleteFlags,
} from "../../../inc/global";
import { IncDate } from "./table4.fill-date";
import { ScCellValue, type ScRefCellValue } from "./cellvalue";
import type { ScTable } from "./table";
import { ExtendFillConditionalFormats, FillSeriesSimple, HasHiddenFillCells } from "./table4";
import { ScPatternAttr } from "./patattr";
import {
  DecompValueString,
  FillSeries,
  FillValueString,
  GetFillText,
  SetFillText,
} from "./table4.fill-series";

/** Source string/number variants needed by the native AutoFill analyzer. */
interface FillSeed {
  readonly value: Pick<ScRefCellValue, "getType" | "getDouble" | "getSharedString" | "getEditText">;
  readonly format: number;
}

/** Owned source value and fill pattern retained until the lane completes. */
interface Sample extends FillSeed {
  readonly value: ScCellValue;
  readonly overlapped: boolean;
  readonly pattern: ScPatternAttr | null;
  readonly fillPattern: ScPatternAttr | undefined;
}

/** An inferred numeric, date or locale-list continuation. */
interface Sequence {
  readonly step: number;
  readonly value: number;
  readonly unit?: FillDateCmd;
  readonly list?: ScUserListData;
  readonly digits?: number;
}

/** Tests the steps within the exact list selected by the first source cell. @param list - Native list matched by the first source. @param strings - Original source entries. @returns Matching cyclic sequence. */
function AnalyseLists(list: ScUserListData, strings: readonly string[]): Sequence | undefined {
  const first = strings[0];
  if (first === undefined) return;
  const match = list.GetSubIndex(first);
  if (!match) return;
  const value = match.index;
  if (strings.length === 1) return { value, step: 1, list };
  const count = list.GetSubCount();
  let previous = value;
  let step = 0;
  for (let index = 1; index < strings.length; ++index) {
    const next = list.GetSubIndex(strings[index] as string);
    if (!next) return;
    const difference = (next.index - previous + count) % count;
    if (index === 1) step = difference;
    else if (difference !== step) return;
    previous = next.index;
  }
  return { value, step, list };
}

/** Determines whether a date falls at the end of its actual calendar month. @param value - Date sample. @returns Whether at month end. */
function IsEndOfMonth(value: Date): boolean {
  return value.GetDay() === getDaysInMonth(value.GetMonth(), value.GetYear());
}

/** Detects the native day, month or year continuation from date-formatted inputs. @param origin - Workbook null date. @param values - Source serial values. @param merged - Whether empty overlapping positions were skipped. @returns Regular calendar continuation. */
function AnalyseDates(
  origin: DateConstReference,
  values: number[],
  merged: boolean,
): Sequence | undefined {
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
  if (!merged && first.GetDate() === second.GetDate())
    return { value, step: 0, unit: FillDateCmd.FILL_DAY };
  const months = (second.GetYear() - first.GetYear()) * 12 + second.GetMonth() - first.GetMonth();
  const unit =
    !merged && second.GetMonth() !== first.GetMonth() && IsEndOfMonth(first) && IsEndOfMonth(second)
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
      (date.GetDay() !== previous.GetDay() &&
        (merged || (!IsEndOfMonth(date) && !IsEndOfMonth(previous)))) ||
      (date.GetYear() - previous.GetYear()) * 12 + date.GetMonth() - previous.GetMonth() !== step
    )
      return undefined;
  }
  return unit !== FillDateCmd.FILL_DAY && step % 12 === 0
    ? { value, step: step / 12, unit: FillDateCmd.FILL_YEAR }
    : { value, step, unit };
}

/** Inspects a source line for a regular native progression. @param table - Worksheet. @param samples - Original source line in coordinate order. @param lists - Application sort lists. @param merged - Whether overlapping empty positions are skipped. @returns Native continuation if inferred. */
function FillAnalyse(
  table: ScTable,
  samples: readonly FillSeed[],
  lists: ScUserList,
  merged = false,
): Sequence | undefined {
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
      return AnalyseDates(table.GetDoc().GetFormatTable().GetNullDate(), values, merged);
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
  const list = strings[0] === undefined ? undefined : lists.GetData(strings[0]);
  if (list) {
    const sequence = AnalyseLists(list, strings);
    if (sequence || !merged) return sequence;
  }
  if (!strings.length || (!merged && strings.length < 2)) return;

  const firstNumber = DecompValueString(strings[0] as string);
  const secondNumber = DecompValueString(strings[1] as string);
  if (!firstNumber) return;
  const step = secondNumber ? secondNumber.value - firstNumber.value : 1;
  let digits = firstNumber.digits;
  let previous = firstNumber.value;
  for (let index = 1; index < strings.length; ++index) {
    const item = DecompValueString(strings[index] as string);
    if (
      !item ||
      item.head !== firstNumber.head ||
      (!item.head && item.signed !== firstNumber.signed) ||
      (merged && item.affix !== firstNumber.affix) ||
      item.value - previous !== step
    )
      return;
    digits = Math.max(digits, item.digits);
    previous = item.value;
  }
  return { value: firstNumber.value, step, digits };
}

/** Calculates the source simple-fill numeric increment, including Boolean, percent and Copy modes. @param seed - Original numeric sample. @param cycle - Signed repeat count. @param copy - Whether the original primary modifier is set. @returns Preview or written value. */
function FillNumericSample(seed: FillSeed, cycle: number, copy: boolean): number {
  const value = seed.value.getDouble();
  if (copy || (seed.format === SvNumFormatType.LOGICAL && (value === 0 || value === 1)))
    return value;
  return value + cycle * (seed.format === SvNumFormatType.PERCENT ? 0.01 : 1);
}

/** Finds source positions that contain no overlaid value and may seed a merged fill. @param samples - Full source lane. @returns Retained merge positions when non-empty overlap does not disable the branch. */
function AnalyseOverlaps(samples: readonly Sample[]): readonly boolean[] | undefined {
  if (
    !samples.some(
      /** Checks for any empty covered position in the source lane. @param sample - Original cell. @returns Whether a merge overlap is present. */
      (sample) => sample.overlapped,
    ) ||
    samples.some(
      /** Detects a covered position containing data that forces the original unmerged fallback. @param sample - Original cell. @returns Whether a covered cell contains data. */
      (sample) => sample.overlapped && !sample.value.isEmpty(),
    )
  )
    return;
  const included = samples.map(
    /** Retains each actual anchor or ordinary cell. @param sample - Source position. @returns Whether to include. */
    (sample) => !sample.overlapped,
  );
  return included.some(Boolean) ? included : undefined;
}

/** Transfers style and source attributes while carrying only merge geometry flags. @param table - Actual target sheet. @param destination - Incoming cell address. @param sample - Captured source pattern data. @returns Nothing. */
function ApplyAutoFillPattern(table: ScTable, destination: ScAddress, sample: Sample): void {
  const { pattern, fillPattern } = sample;
  const [column, row] = destination.GetVars();
  if (!pattern || ScPatternAttr.areSame(pattern, table.GetPattern(column, row))) return;
  const style = pattern.GetStyleSheet();
  const target = table.CreateColumnIfNotExists(column);
  if (style) target.ApplyStyleArea(row, row, style);
  target.ApplyPattern(row, fillPattern ?? pattern);
  ExtendFillConditionalFormats(table, new ScRange(destination), pattern);
}

/** Extends the native seed pattern beyond its captured source. @param table - Destination sheet. @param tab - Sheet index. @param source - Original populated source block. @param count - Number of additional target positions. @param direction - Native direction. @param lists - Application sort lists. @returns Nothing. */
export function FillAuto(
  table: ScTable,
  tab: number,
  source: ScRange,
  count: number,
  direction: FillDir,
  lists = new ScUserList(),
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
  const copy = IsFillModeCopy();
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
        const pattern = table.GetPattern(col, row);
        const merge =
          pattern?.GetItemSet().GetItemState(ATTR_MERGE_FLAG, false) === SfxItemState.SET
            ? (pattern.GetItem(ATTR_MERGE_FLAG) as ScMergeFlagAttr)
            : undefined;
        const flags = merge?.GetValue() ?? ScMF.NONE;
        const overlapFlags = flags & (ScMF.Hor | ScMF.Ver);
        const fillPattern =
          pattern && flags !== overlapFlags ? new ScPatternAttr(pattern) : undefined;
        if (fillPattern) {
          if (overlapFlags) fillPattern.ItemSetPut(new ScMergeFlagAttr(overlapFlags));
          else fillPattern.ItemSetClearItem(ATTR_MERGE_FLAG);
        }
        samples.push({
          value: new ScCellValue(table.GetRefCellValue(col, row)),
          format: formatter.GetType(doc.GetNumberFormat(col, row, tab)),
          overlapped: merge?.IsOverlapped() ?? false,
          pattern,
          fillPattern,
        });
      }
      const overlaps = !copy && !filtered ? AnalyseOverlaps(samples) : undefined;
      const original =
        overlaps &&
        samples.filter(
          /** Selects only original merge anchors and non-overlaid cells for analysis. @param _sample - Source cell. @param index - Source offset. @returns Whether to use this position. */
          (_sample, index) => overlaps[index],
        );
      const merged = original && FillAnalyse(table, original, lists, true);
      const sequence = copy ? undefined : (merged ?? FillAnalyse(table, samples, lists));
      const mask = merged && overlaps;
      const mergedSeedCount = original?.length ?? 0;
      if (!forward) samples.reverse();
      let written = 0;
      let continued = 0;
      for (let inner = next; forward ? inner <= last : inner >= last; inner += delta) {
        const col = vertical ? outer : inner;
        const row = vertical ? inner : outer;
        if (table.ColHidden(col) || table.RowHidden(row)) continue;
        const sourceIndex = written % samples.length;
        const sample = samples[sourceIndex] as Sample;
        if (filtered) table.DeleteArea(col, row, col, row, InsertDeleteFlags.AUTOFILL);
        ApplyAutoFillPattern(table, new ScAddress(col, row, tab), sample);
        ++written;
        if (sequence?.list) {
          if (mask && !mask[forward ? sourceIndex : mask.length - sourceIndex - 1]) continue;
          const count = mask ? mergedSeedCount : samples.length;
          const position = mask ? ++continued : written;
          const coordinate = (forward ? count + position - 1 : -position) * sequence.step;
          const length = sequence.list.GetSubCount();
          const index = (((sequence.value + coordinate) % length) + length) % length;
          SetFillText(table, col, row, sequence.list.GetSubStr(index));
        } else if (sequence) {
          continue;
        } else if (sample.value.getType() === CellType.CELLTYPE_VALUE) {
          table.SetValue(
            col,
            row,
            FillNumericSample(sample, delta * Math.ceil(written / samples.length), copy),
          );
        } else {
          const contents = GetFillText(sample.value);
          const number = contents && !filtered && !copy ? DecompValueString(contents) : undefined;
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
          mask,
        );
      }
    } finally {
      for (const sample of samples) {
        sample.value.clear();
        sample.fillPattern?.Dispose();
      }
    }
  }
}

/** Calculates the native fill quick-help value from its first column or row, preserving the original non-merged preview analysis. @param table - Worksheet source. @param source - Original selected ranges. @param endColumn - Current pointed column. @param endRow - Current pointed row. @param lists - Current application sort lists. @returns Original quick-help text or empty. */
export function GetAutoFillPreview(
  table: ScTable,
  source: ScRange,
  endColumn: number,
  endRow: number,
  lists = new ScUserList(),
): string {
  const [left, top, tab, right, bottom] = source.GetVars();
  const vertical = endColumn === right;
  if ((vertical && endRow === bottom) || (!vertical && endRow !== bottom)) return "";
  const start = vertical ? top : left;
  const end = vertical ? bottom : right;
  const target = vertical ? endRow : endColumn;
  const doc = table.GetDoc();
  const formatter = doc.GetFormatTable();
  const keys: number[] = [];
  const samples: FillSeed[] = [];
  for (let index = start; index <= end; index++) {
    const column = vertical ? left : index;
    const row = vertical ? index : top;
    const key = doc.GetNumberFormat(column, row, tab);
    keys.push(key);
    samples.push({ value: table.GetRefCellValue(column, row), format: formatter.GetType(key) });
  }
  const length = samples.length;
  const direction = target >= start ? 1 : -1;
  const last = vertical ? doc.MaxRow() : doc.MaxCol();
  let index = target - start;
  const hiddenEnd: [number] = [0];
  const firstTarget = direction > 0 ? end + 1 : target;
  const lastTarget = direction > 0 ? target : start - 1;
  for (let at = Math.max(0, firstTarget); at <= Math.min(last, lastTarget); at = hiddenEnd[0] + 1) {
    const hidden = vertical
      ? table.RowHidden(at, undefined, hiddenEnd)
      : table.ColHidden(at, undefined, hiddenEnd);
    if (hidden) index -= direction * (Math.min(lastTarget, hiddenEnd[0]) - at + 1);
  }

  const copy = IsFillModeCopy();
  const sequence = copy ? undefined : FillAnalyse(table, samples, lists);
  if (sequence?.list) {
    const count = sequence.list.GetSubCount();
    const position = (sequence.value + index * sequence.step) % count;
    return sequence.list.GetSubStr((position + count) % count);
  }

  const offset = sequence ? 0 : ((index % length) + length) % length;
  const sample = samples[offset];
  if (!sample) return "";
  const contents = GetFillText(sample.value);
  let value: number;
  if (sequence) {
    value = sequence.value;
    if (sequence.unit === undefined) value += sequence.step * index;
    else {
      const anchor = { dayOfMonth: 0 };
      const origin = formatter.GetNullDate();
      for (let i = 0; i < Math.abs(index); i++)
        value = IncDate(origin, value, anchor, Math.sign(index) * sequence.step, sequence.unit);
    }
    if (!Number.isFinite(value)) return "";
    if (contents !== undefined) {
      const parts = DecompValueString(contents);
      return parts
        ? FillValueString({ ...parts, digits: sequence.digits ?? parts.digits }, value)
        : contents;
    }
  } else {
    const cycle = Math.floor(index / length);
    if (contents !== undefined) {
      const parts = copy ? undefined : DecompValueString(contents);
      return parts
        ? FillValueString(parts, parts.value + cycle * (parts.value < 0 ? -1 : 1))
        : contents;
    }
    if (sample.value.getType() !== CellType.CELLTYPE_VALUE) return "";
    value = FillNumericSample(sample, cycle, copy);
  }
  const output = new OUString();
  try {
    formatter.GetOutputString(value, keys[offset] ?? 0, output, [null]);
    return text(output);
  } finally {
    output.dispose();
  }
}
