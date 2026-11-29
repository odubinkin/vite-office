/** @fileoverview Original Calc Detective validation-circle scan and removal. */
import type { SfxUInt32Item } from "../../../../svl/inc/intitem";
import { ScAddress } from "../../../inc/address";
import type { ScMergeFlagAttr } from "../../../inc/attrib";
import type { ScDocument } from "../../../inc/document";
import { ATTR_MERGE_FLAG, ATTR_VALIDDATA } from "../../../inc/scitems";
import { GetCellValidation } from "../data/documen3";
import { ScDocAttrIterator, ScHorizontalCellIterator } from "../data/dociter";
import type { ScValidationCircle } from "../data/drwlayer";

/** Native limit on the number of invalid positions in one mark command. */
export const SC_DET_MAXCIRCLE = 1000;

/** Returns freshly validated circle anchors for the active sheet. @param doc - Actual workbook. @param tab - Native sheet. @returns Detached draw objects and source overflow state. */
export function MarkInvalid(
  doc: ScDocument,
  tab: number,
): { circles: ScValidationCircle[]; overflow: boolean; count: number } {
  const table = doc.FetchTable(tab);
  const circles: ScValidationCircle[] = [];
  if (!table) return { circles, overflow: false, count: 0 };
  const attributes = new ScDocAttrIterator(table, doc.MaxCol(), doc.MaxRow());
  let count = 0;
  for (
    let run = attributes.GetNext();
    run && count < SC_DET_MAXCIRCLE;
    run = attributes.GetNext()
  ) {
    const pattern = run.pattern;
    if (!pattern) continue;
    const key = (pattern.GetItem(ATTR_VALIDDATA) as SfxUInt32Item).GetValue();
    const rule = key ? doc.GetValidationEntry(key) : undefined;
    if (!rule) continue;
    const { column, first, last } = run;
    const overlapped = (pattern.GetItem(ATTR_MERGE_FLAG) as ScMergeFlagAttr).IsOverlapped();
    const includeBlank = !rule.IsIgnoreBlank();
    const pos = new ScAddress(column, first, tab);
    const cells = new ScHorizontalCellIterator(doc, tab, column, first, column, last);
    const cellColumn: [number] = [0];
    const cellRow: [number] = [0];
    let next = first;
    /** Counts the invalid anchor even when its overlapped position cannot draw. @param row - Invalid row. @returns Nothing. */
    function mark(row: number): void {
      count++;
      if (!overlapped) circles.push({ column, row });
    }
    for (
      let cell = cells.GetNext(cellColumn, cellRow);
      cell && count < SC_DET_MAXCIRCLE;
      cell = cells.GetNext(cellColumn, cellRow)
    ) {
      const row = cellRow[0];
      if (includeBlank) while (next < row && count < SC_DET_MAXCIRCLE) mark(next++);
      if (count >= SC_DET_MAXCIRCLE) break;
      pos.SetRow(row);
      if (!rule.IsDataValid(cell, pos)) mark(row);
      next = row + 1;
    }
    if (includeBlank) while (next <= last && count < SC_DET_MAXCIRCLE) mark(next++);
  }
  return { circles, overflow: count >= SC_DET_MAXCIRCLE, count };
}

/** Removes a stale circle once the stored cell satisfies the rule. @param doc - Workbook. @param pos - Affected cell. @returns Nothing. */
export function DeleteValidCircleAt(doc: ScDocument, pos: ScAddress): void {
  const table = doc.FetchTable(pos.Tab());
  if (!table?.drawPage.HasValidationCircle(pos.Col(), pos.Row())) return;
  const rule = GetCellValidation(doc, pos);
  if (rule?.IsDataValid(doc.GetRefCellValue(pos), pos)) {
    table.drawPage.DeleteValidationCircle(pos.Col(), pos.Row());
    table.SetStreamValid(false);
  }
}
