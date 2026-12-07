/** @fileoverview Native ScTable numeric and text series iteration and limits. */
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { approxValue } from "../../../../sal/inc/rtl/math";
import { ScAddress, ScRange } from "../../../inc/address";
import { ScFormulaCell } from "../../../inc/formulacell";
import {
  CellType,
  FillCmd,
  FillDir,
  InsertDeleteFlags,
  type FillSeriesOptions,
} from "../../../inc/global";
import { SetValues } from "./column4";
import { HasHiddenFillCells, SetPatternAreaCondFormat } from "./table4";
import { IncDate } from "./table4.fill-date";
import type { ScTable } from "./table";
import type { ScRefCellValue } from "./cellvalue";

/** The numeric segment present at one edge of a string-based series. */
export interface FillTextNumber {
  readonly value: number;
  readonly affix: string;
  readonly head: boolean;
  readonly signed: boolean;
  readonly digits: number;
}

/** Reads a text or edit cell using its genuine content owner. @param cell - Source cell. @returns Cell text if present. */
export function GetFillText(
  cell: Pick<ScRefCellValue, "getType" | "getEditText" | "getSharedString">,
): string | undefined {
  if (cell.getType() === CellType.CELLTYPE_STRING) {
    const contents = cell.getSharedString()?.getString();
    return contents ? text(contents) : undefined;
  }
  if (cell.getType() !== CellType.CELLTYPE_EDIT) return;
  const edit = cell.getEditText()?.GetText();
  try {
    return edit ? text(edit) : undefined;
  } finally {
    edit?.dispose();
  }
}

/** Writes a generated native literal without parsing it as a formula or number. @param table - Destination worksheet. @param col - Column. @param row - Row. @param value - Generated text. @returns Nothing. */
export function SetFillText(table: ScTable, col: number, row: number, value: string): void {
  const output = unicode(value);
  try {
    table.CreateColumnIfNotExists(col).SetRawString(row, output);
  } finally {
    output.dispose();
  }
}

/** Implements the original leading versus trailing numeric segment choice. @param value - Native cell text. @returns Extracted number and affix. */
export function DecompValueString(value: string): FillTextNumber | undefined {
  const leading = /^[+-]?\d+/u.exec(value)?.[0];
  const head = Boolean(
    leading &&
    (leading.length === value.length || value[leading.length] === " " || !/\d$/u.test(value)),
  );
  const token = head ? leading : /[+-]?\d+$/u.exec(value)?.[0];
  if (!token) return;
  const signed = token[0] === "+" || token[0] === "-";
  const digits = token.slice(signed ? 1 : 0);
  return {
    value: Number(token) | 0,
    affix: head ? value.slice(token.length) : value.slice(0, -token.length),
    head,
    signed,
    digits: digits[0] === "0" ? digits.length : 0,
  };
}

/** Creates the original minimum-width number text and restores an explicit tail sign. @param input - Source number and affix. @param value - Generated numeric value. @returns New cell text. */
export function FillValueString(input: FillTextNumber, value: number): string {
  const integer = value | 0;
  const magnitude = Math.abs(integer).toString().padStart(input.digits, "0");
  const number = integer < 0 ? "-" + magnitude : magnitude;
  if (input.head) return number + input.affix;
  return input.affix + (input.signed && integer >= 0 ? "+" : "") + number;
}

/** Tests the target bound using the original growth and arithmetic directions. @param value - Computed value. @param start - Original position value. @param options - Series step, mode and limit. @returns Whether the sequence has crossed its limit. */
function IsOverflow(
  value: number,
  start: number,
  { command, step, limit }: FillSeriesOptions,
): boolean {
  if (command !== FillCmd.FILL_GROWTH) return step >= 0 ? value > limit : value < limit;
  if (step === 0) return limit > 0 ? limit < start : limit < 0 && start < limit;
  if (step <= -1 && value >= 0 !== limit >= 0 && limit !== 0) return false;
  const grows = Math.abs(step) >= 1;
  return value >= 0 === grows ? value > limit : value < limit;
}

/** Copies a native numerical or text series outward from the original source edge. @param table - Destination sheet. @param tab - Sheet index. @param source - Source block after empty edge removal. @param count - Extra target length. @param options - Original sequence options. @param attributes - Whether to assign source patterns. @param minDigits - Minimum width detected in AutoFill. @param nonOverlapped - Source positions admitted by merged AutoFill. @returns Nothing. */
export function FillSeries(
  table: ScTable,
  tab: number,
  source: ScRange,
  count: number,
  options: FillSeriesOptions,
  attributes = true,
  minDigits = 0,
  nonOverlapped?: readonly boolean[],
): void {
  const { direction, command, step, unit, limit } = options;
  const vertical = direction === FillDir.FILL_TO_BOTTOM || direction === FillDir.FILL_TO_TOP;
  const forward = direction === FillDir.FILL_TO_BOTTOM || direction === FillDir.FILL_TO_RIGHT;
  const delta = forward ? 1 : -1;
  const [left, top, , right, bottom] = source.GetVars();
  const outerStart = vertical ? left : top;
  const outerEnd = vertical ? right : bottom;
  const edge = vertical ? (forward ? top : bottom) : forward ? left : right;
  const length = count + (vertical ? bottom - top : right - left);
  if (length === 0) return;

  if (nonOverlapped && !nonOverlapped.some(Boolean)) return;
  const firstIncluded = nonOverlapped
    ? forward
      ? nonOverlapped.indexOf(true)
      : nonOverlapped.lastIndexOf(true)
    : 0;
  const low = vertical ? top : left;
  const initial = nonOverlapped ? low + firstIncluded : edge;
  const first = Math.min(edge + delta, edge + delta * length);
  const last = Math.max(edge + delta, edge + delta * length);
  const doc = table.GetDoc();
  const origin = doc.GetFormatTable().GetNullDate();
  for (let outer = outerStart; outer <= outerEnd; ++outer) {
    const sourceCol = vertical ? outer : initial;
    const sourceRow = vertical ? initial : outer;
    const cell = table.GetRefCellValue(sourceCol, sourceRow);
    const type = cell.getType();
    if (type === CellType.CELLTYPE_NONE) continue;
    const stringValue = GetFillText(cell);
    const stringNumber = stringValue === undefined ? undefined : DecompValueString(stringValue);
    if ((type === CellType.CELLTYPE_STRING || type === CellType.CELLTYPE_EDIT) && !stringNumber)
      continue;

    const start = stringNumber?.value ?? cell.getFormula()?.GetValue() ?? cell.getDouble();
    const pattern = table.GetPattern(sourceCol, sourceRow);
    const entire =
      !nonOverlapped &&
      outerStart === outerEnd &&
      !stringNumber &&
      !HasHiddenFillCells(
        table,
        vertical ? outer : first,
        vertical ? first : outer,
        vertical ? outer : last,
        vertical ? last : outer,
      ) &&
      (command === FillCmd.FILL_LINEAR
        ? step === 0
          ? start <= limit
          : (limit - start) / step >= length
        : command === FillCmd.FILL_GROWTH &&
          ((step === 1 && start <= limit) ||
            (step === -1 && Math.abs(start) <= Math.abs(limit)) ||
            (step === 0 && (start === 0 || start < 0 !== limit < 0 || limit === 0))));
    if (entire) {
      table.DeleteArea(
        vertical ? outer : first,
        vertical ? first : outer,
        vertical ? outer : last,
        vertical ? last : outer,
        attributes
          ? InsertDeleteFlags.AUTOFILL
          : InsertDeleteFlags.AUTOFILL & InsertDeleteFlags.CONTENTS,
      );
      if (attributes && vertical && pattern)
        SetPatternAreaCondFormat(table, tab, outer, first, last, pattern);
    }

    if (
      entire &&
      vertical &&
      command === FillCmd.FILL_LINEAR &&
      Number.isFinite(start + step * length) &&
      !IsOverflow(approxValue(start + step * length), start, options)
    ) {
      const values = new Array<number>(length);
      for (let row = first; row <= last; ++row)
        values[row - first] = approxValue(start + step * Math.abs(row - edge));
      SetValues(table.CreateColumnIfNotExists(outer), first, values);
      continue;
    }

    const date = { dayOfMonth: 0 };
    let value = start;
    let iteration = nonOverlapped && !nonOverlapped[edge - low] ? -1 : 0;
    let failed = false;
    for (let inner = edge + delta; forward ? inner <= last : inner >= first; inner += delta) {
      const col = vertical ? outer : inner;
      const row = vertical ? inner : outer;
      if (table.ColHidden(col) || table.RowHidden(row)) continue;
      if (nonOverlapped) {
        const step = Math.abs(inner - edge) % nonOverlapped.length;
        const index = forward ? step : nonOverlapped.length - step - 1;
        if (!nonOverlapped[index]) continue;
      }
      if (!failed) {
        if (command === FillCmd.FILL_LINEAR) value = approxValue(start + step * ++iteration);
        else if (command === FillCmd.FILL_GROWTH) value *= step;
        else if (!stringNumber && command === FillCmd.FILL_DATE) {
          if (Math.abs(value) > 0x7fff_ffff) failed = true;
          else value = IncDate(origin, value, date, step, unit);
        }
        failed ||= !Number.isFinite(value);
      }
      if (!failed && IsOverflow(value, start, options)) break;
      const destination = table.CreateColumnIfNotExists(col);
      if (failed) {
        const cell = new ScFormulaCell(doc, new ScAddress(col, row, tab));
        cell.SetErrCode(FormulaError.NoValue);
        table.SetFormulaCell(col, row, cell);
      } else if (stringNumber) {
        SetFillText(
          table,
          col,
          row,
          FillValueString(
            { ...stringNumber, digits: Math.max(minDigits, stringNumber.digits) },
            value,
          ),
        );
      } else destination.SetValue(row, value);
      if (attributes && pattern && (!entire || !vertical))
        SetPatternAreaCondFormat(table, tab, col, row, row, pattern);
    }
  }
}
