/** @fileoverview Original cell-shell Fill Series defaults and Sfx string request contract. */
import { text } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { OUString } from "../../../../sal/inc/rtl/ustring";
import { FN_PARAM_1, FN_PARAM_2 } from "../../../../sfx2/source/doc/objserv";
import type { SfxRequest } from "../../../../sfx2/source/control/request";
import { SfxStringItem } from "../../../../svl/source/items/stritem";
import { SvNumFormatType } from "../../../../svl/inc/zforlist";
import { Date } from "../../../../tools/source/datetime/tdate";
import { ScAddress, type ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import {
  CellType,
  FillCmd,
  FillDateCmd,
  FillDir,
  ScGlobal,
  type FillSeriesOptions,
} from "../../../inc/global";
import { ScCellFormat } from "../../core/tool/cellform";
import { ParseFillNumber, type FillSeriesDialogRequest } from "../miscdlgs/filldlg";
import { ReadCellStringArgument } from "./cellsh1";

/** Original Calc Fill Series slot. */
export const FID_FILL_SERIES = 26229;

const directions = "BRTL";
const commands = "SLGDA";
const units = "DWM Y";
const FN_PARAM_3 = FN_PARAM_2 + 1;
const FN_PARAM_4 = FN_PARAM_3 + 1;
const FN_PARAM_5 = FN_PARAM_4 + 1;

/** Native initial direction gives vertical selection priority when available. @param range - Selected rectangle. @returns Default direction. */
function GetFillDirection(range: ScRange): FillDir {
  return range.aStart.Row() === range.aEnd.Row() && range.aStart.Col() !== range.aEnd.Col()
    ? FillDir.FILL_TO_RIGHT
    : FillDir.FILL_TO_BOTTOM;
}

/** Reads the native previous-number/input-line projection of the cell. @param doc - Workbook. @param address - Example cell. @returns Cell value text in the system locale. */
function GetInputString(doc: ScDocument, address: ScAddress): string {
  const format = doc.GetNumberFormat(address.Col(), address.Row(), address.Tab());
  const input = ScCellFormat.GetInputString(
    doc.GetRefCellValue(address),
    format,
    null,
    doc,
    false,
    true,
  );
  try {
    return text(input);
  } finally {
    input.dispose();
  }
}

/** Captures the original default options from the first and next selected source cells. @param doc - Active workbook. @param range - Current selection. @returns Native dialog request. */
export function GetFillSeriesDialog(doc: ScDocument, range: ScRange): FillSeriesDialogRequest {
  const [left, top, tab, right, bottom] = range.GetVars();
  const width = right - left + 1;
  const height = bottom - top + 1;
  const formatter = doc.GetFormatTable();
  const format = doc.GetNumberFormat(left, top, tab);
  const cell = new ScAddress(left, top, tab);
  const direction = GetFillDirection(range);
  const command =
    formatter.GetType(format) & SvNumFormatType.DATE
      ? FillCmd.FILL_DATE
      : doc.GetCellType(cell) === CellType.CELLTYPE_STRING
        ? FillCmd.FILL_AUTO
        : FillCmd.FILL_LINEAR;
  let unit = FillDateCmd.FILL_DAY;
  let step = 1;
  let start = "";
  if (width === 1 || height === 1) {
    const after = new ScAddress(left + Number(width > 1), top + Number(height > 1), tab);
    start = GetInputString(doc, cell);
    const first = doc.GetValue(cell);
    const hasNext = GetInputString(doc, after) !== "";
    const next = hasNext ? doc.GetValue(after) : 0;
    if (hasNext) step = next - first;
    if (command === FillCmd.FILL_DATE) {
      const origin = formatter.GetNullDate();
      const source = new Date(origin);
      const target = new Date(origin);
      source.AddDays(first);
      target.AddDays(next);
      let increment = 0;
      if (source.GetYear() !== target.GetYear()) {
        unit = FillDateCmd.FILL_YEAR;
        increment = target.GetYear() - source.GetYear();
      }
      if (source.GetMonth() !== target.GetMonth()) {
        unit = FillDateCmd.FILL_MONTH;
        increment = increment * 12 + target.GetMonth() - source.GetMonth();
      }
      if (source.GetDay() === target.GetDay()) step = increment;
    }
  }
  const increment = formatter.GetInputLineString(step, 0);
  try {
    return {
      formatter,
      width,
      height,
      initial: { direction, command, unit, start, end: "", increment: text(increment) },
    };
  } finally {
    increment.dispose();
  }
}

/** Reads a native one-letter Fill Series selection. @param request - Sfx request. @param slot - Original Which identifier. @param key - UNO argument name. @param values - Original mapping in enum order. @param fallback - Default option. @returns Selected enum index. */
function ReadChoice(
  request: SfxRequest,
  slot: number,
  key: string,
  values: string,
  fallback: number,
): number {
  const input = ReadCellStringArgument(request, slot, key)?.[0]?.toUpperCase();
  const index = input && input !== " " ? values.indexOf(input) : -1;
  return index >= 0 ? index : fallback;
}

/** Decodes the native typed Fill Series arguments. @param doc - Workbook formatter owner. @param range - Current selection. @param request - Typed Sfx request. @returns Original fill options. */
export function ReadFillSeries(
  doc: ScDocument,
  range: ScRange,
  request: SfxRequest,
): FillSeriesOptions {
  const formatter = doc.GetFormatTable();
  const direction = ReadChoice(
    request,
    FID_FILL_SERIES,
    "FillDir",
    directions,
    GetFillDirection(range),
  );
  const command = ReadChoice(request, FN_PARAM_1, "FillCmd", commands, FillCmd.FILL_LINEAR);
  const unit = ReadChoice(request, FN_PARAM_2, "FillDateCmd", units, FillDateCmd.FILL_DAY);
  return {
    direction,
    command,
    unit,
    start:
      ParseFillNumber(formatter, ReadCellStringArgument(request, FN_PARAM_4, "FillStart") ?? "") ??
      Number.MAX_VALUE,
    step:
      ParseFillNumber(formatter, ReadCellStringArgument(request, FN_PARAM_3, "FillStep") ?? "") ??
      1,
    limit:
      ParseFillNumber(formatter, ReadCellStringArgument(request, FN_PARAM_5, "FillMax") ?? "") ??
      Number.MAX_VALUE,
  };
}

/** Appends the original macro recording parameters and completes the non-API request. @param doc - Workbook number formatter owner. @param request - Original request. @param options - Applied sequence parameters. @returns Nothing. */
export function RecordFillSeries(
  doc: ScDocument,
  request: SfxRequest,
  options: FillSeriesOptions,
): void {
  if (request.IsAPI()) return;
  request.AppendItem(new SfxStringItem(FID_FILL_SERIES, directions[options.direction] ?? ""));
  request.AppendItem(new SfxStringItem(FN_PARAM_1, commands[options.command] ?? ""));
  request.AppendItem(new SfxStringItem(FN_PARAM_2, units[options.unit] ?? ""));
  const formatter = doc.GetFormatTable();
  const key = formatter.GetStandardFormat(SvNumFormatType.NUMBER, ScGlobal.eLnge);
  const output = new OUString();
  try {
    for (const [slot, value] of [
      [FN_PARAM_3, options.step],
      [FN_PARAM_4, options.start],
      [FN_PARAM_5, options.limit],
    ] as const) {
      formatter.GetOutputString(value, key, output, [null]);
      request.AppendItem(new SfxStringItem(slot, text(output)));
    }
  } finally {
    output.dispose();
  }
  request.Done();
}
