/** @fileoverview Original native sheet content, geometry and print-range copying. */
import { ScRange } from "../../../inc/address";
import { CopyToDocContext } from "../../../inc/clipcontext";
import type { ScDocument } from "../../../inc/document";
import { type InsertDeleteFlags, ScCloneFlags } from "../../../inc/global";
import type { ScMarkData } from "../../../inc/markdata";
import type { ScTable } from "../../../inc/table";
import { CopyCaptionsToTable } from "./table2.copydata";

/** Copies sheet contents and geometry before creating the destination note captions. @param doc - Workbook. @param base - Source worksheet. @param copy - Receiving worksheet. @param target - Destination tab. @param marks - Optional source restriction. @param flags - Native cell flags. @returns Nothing. */
export function CopyTableContents(
  doc: ScDocument,
  base: ScTable,
  copy: ScTable,
  target: number,
  marks: ScMarkData | null,
  flags: InsertDeleteFlags,
): void {
  base.CopyToTable(
    new CopyToDocContext(doc),
    0,
    0,
    doc.MaxCol(),
    doc.MaxRow(),
    flags,
    marks !== null,
    copy,
    marks,
    false,
    true,
    ScCloneFlags.Default,
    false,
  );
  copy.SetLayoutRTL(base.IsLayoutRTL());
  copy.SetLoadingRTL(base.IsLoadingRTL());
  copy.SetTabBgColor(base.GetTabBgColor());
  copy.SetPageStyle(base.GetPageStyle());
  if (base.IsPrintEntireSheet()) copy.SetPrintEntireSheet();
  /** Moves a copied print reference to the new tab. @param range - Original print setting. @returns Copied reference. */
  function printRange(range: ScRange): ScRange {
    return new ScRange(
      range.aStart.Col(),
      range.aStart.Row(),
      target,
      range.aEnd.Col(),
      range.aEnd.Row(),
      target,
    );
  }
  for (let index = 0; index < base.GetPrintRangeCount(); index++) {
    const range = base.GetPrintRange(index);
    if (range) copy.AddPrintRange(printRange(range));
  }
  const repeatCol = base.GetRepeatColRange();
  const repeatRow = base.GetRepeatRowRange();
  if (repeatCol) copy.SetRepeatColRange(printRange(repeatCol));
  if (repeatRow) copy.SetRepeatRowRange(printRange(repeatRow));
  CopyCaptionsToTable.call(base, 0, 0, doc.MaxCol(), doc.MaxRow(), copy);
}
