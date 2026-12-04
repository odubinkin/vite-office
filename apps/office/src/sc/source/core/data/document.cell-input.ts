/** @fileoverview Original ScDocument scalar cell access from document.cxx. */
import type { ScDocument } from "../../../inc/document";
import { ScAddress } from "../../../inc/address";
import type { ScSetStringParam } from "../../../inc/stringutil";
import { OUString, type OUStringConstReference } from "../../../../sal/inc/rtl/ustring";
import { EndListeningContext } from "../../../inc/listenercontext";
import type { ScInterpreterContext } from "../../../inc/interpretercontext";
import { ScCellFormat } from "../tool/cellform";

/** Original address overload forwards to scalar coordinates. @param this - Actual document. @param position - Cell. @param value - Input. @param parameter - Optional policy. @returns Format overwrite flag. */
export function SetString(
  this: ScDocument,
  position: ScAddress,
  value: OUStringConstReference,
  parameter?: ScSetStringParam | null,
): boolean;
/** Original scalar overload tears down intersected formula-group listeners before parsing and adoption. @param this - Actual document. @param col - Column. @param row - Row. @param tab - Sheet. @param value - Input. @param parameter - Optional policy. @returns Format overwrite flag. */
export function SetString(
  this: ScDocument,
  col: number,
  row: number,
  tab: number,
  value: OUStringConstReference,
  parameter?: ScSetStringParam | null,
): boolean;
/** Original address/scalar dispatch and formula-group teardown on the same document owner. @param this - Actual document. @param first - Address or column. @param second - Text or row. @param third - Policy or sheet. @param fourth - Scalar text. @param fifth - Scalar policy. @returns Native overwrite-format flag. */
export function SetString(
  this: ScDocument,
  first: ScAddress | number,
  second: OUStringConstReference | number,
  third: ScSetStringParam | number | null = null,
  fourth?: OUStringConstReference,
  fifth: ScSetStringParam | null = null,
): boolean {
  if (typeof first !== "number")
    return this.SetString(
      first.Col(),
      first.Row(),
      first.Tab(),
      second as OUStringConstReference,
      third as ScSetStringParam | null,
    );
  const table = this.FetchTable(third as number);
  if (!table) return false;
  const row = second as number,
    current = table.GetFormulaCell(first, row);
  if (current?.IsShared()) {
    const context = new EndListeningContext(this),
      position = new ScAddress(first, row, third as number);
    this.EndListeningIntersectedGroup(context, position, null);
    context.purgeEmptyBroadcasters();
  }
  return table.SetString(first, row, third as number, fourth as OUStringConstReference, fifth);
}

/** Writes a number through the native sheet and column. @param this - Workbook. @param position - Cell address. @param value - Number. @returns Nothing. */
export function SetValue(this: ScDocument, position: ScAddress, value: number): void {
  this.FetchTable(position.Tab())?.SetValue(position.Col(), position.Row(), value);
}

/** Reads a number with the original zero fallback. @param this - Workbook. @param position - Cell address. @returns Value. */
export function GetValue(this: ScDocument, position: ScAddress): number {
  return this.FetchTable(position.Tab())?.GetValue(position.Col(), position.Row()) ?? 0;
}

/** Reads the original formatted cell string. @param this - Workbook. @param position - Cell address. @param context - Optional original interpreter context. @returns Owned cell string. */
export function GetString(
  this: ScDocument,
  position: ScAddress,
  context?: ScInterpreterContext,
): OUString;
/** Reads the original formatted cell string by native worksheet coordinates. @param this - Workbook. @param col - Column. @param row - Row. @param tab - Sheet. @param context - Optional original interpreter context. @returns Owned cell string. */
export function GetString(
  this: ScDocument,
  col: number,
  row: number,
  tab: number,
  context?: ScInterpreterContext,
): OUString;
/** Shares the original document, sheet and column string path. @param this - Workbook. @param first - Address or column. @param second - Context or row. @param tab - Scalar sheet. @param context - Scalar interpreter context. @returns Owned cell display string. */
export function GetString(
  this: ScDocument,
  first: ScAddress | number,
  second?: ScInterpreterContext | number,
  tab?: number,
  context?: ScInterpreterContext,
): OUString {
  if (typeof first !== "number")
    return this.GetString(
      first.Col(),
      first.Row(),
      first.Tab(),
      second as ScInterpreterContext | undefined,
    );
  if (typeof second !== "number" || tab === undefined || !this.ValidColRow(first, second))
    return new OUString();
  const column = this.FetchTable(tab)?.FetchColumn(first);
  if (!column) return new OUString();
  const cell = column.GetCellValue(second);
  if (cell.isEmpty()) return new OUString();
  cell.getFormula()?.GetErrCode();
  const interpreter = context ?? this.GetNonThreadedContext();
  const format = column.GetNumberFormat(interpreter, second);
  return ScCellFormat.GetString(cell, format, [null], interpreter, this);
}
