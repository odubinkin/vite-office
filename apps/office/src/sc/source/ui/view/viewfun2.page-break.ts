/** @fileoverview Native Calc view functions for manual page boundary operations. */
import { ScAddress, ScRange } from "../../../inc/address";
import { ScMarkType, type ScViewData } from "./viewdata";
import type { ScViewFunc } from "./viewfunc";
import { ScUndoRemoveBreaks } from "../undo/undoblk.page-break";

/** Reads the original manual-break cursor without consuming the current marks. @param view - Active worksheet view. @returns Native cell address. */
function pageBreakCursor(view: ScViewData): ScAddress {
  return new ScAddress(view.GetCurX(), view.GetCurY(), view.CurrentTabForData());
}

/** Inserts the manual break at the source cursor or an explicit address. @param this - Actual Calc view. @param columns - Column axis. @param record - Record history. @param position - Explicit cursor override. @param setModified - Mark the workbook modified. @returns Whether inserted. */
export function InsertPageBreak(
  this: ScViewFunc,
  columns: boolean,
  record = true,
  position = pageBreakCursor(this.GetViewData()),
  setModified = true,
): boolean {
  return this["shell"].GetDocFunc().InsertPageBreak(columns, position, record, setModified);
}

/** Deletes the manual break at the source cursor or an explicit address. @param this - Actual Calc view. @param columns - Column axis. @param record - Record history. @param position - Explicit cursor override. @param setModified - Mark the workbook modified. @returns Whether deleted. */
export function DeletePageBreak(
  this: ScViewFunc,
  columns: boolean,
  record = true,
  position = pageBreakCursor(this.GetViewData()),
  setModified = true,
): boolean {
  return this["shell"].GetDocFunc().RemovePageBreak(columns, position, record, setModified);
}

/** Removes all manual page breaks on the active source sheet as one native history action. @param this - Actual Calc view. @returns Whether the sheet was updated. */
export function RemoveManualBreaks(this: ScViewFunc): boolean {
  const shell = this["shell"];
  const tab = this.GetViewData().CurrentTabForData();
  const table = shell.GetDocument().FetchTable(tab);
  if (!table) return false;
  const rows = new Set<number>();
  const columns = new Set<number>();
  table.GetAllRowBreaks(rows, false, true);
  table.GetAllColBreaks(columns, false, true);
  shell.GetUndoManager().AddUndoAction(new ScUndoRemoveBreaks(tab, rows, columns));
  table.RemoveManualBreaks();
  table.UpdatePageBreaks();
  shell.SetDocumentModified();
  return true;
}

/** Changes print scaling through the original document shell and current data tab. @param this - Actual view shell. @param scale - New print percentage. @param pages - New print page count. @returns Whether the style was updated. */
export function SetPrintZoom(this: ScViewFunc, scale: number, pages = 0): boolean {
  return this["shell"].SetPrintZoom(this.GetViewData().CurrentTabForData(), scale, pages);
}

/** Fits the native marked area or cursor through the actual document print style. @param this - Active view. @returns Whether the print zoom changed. */
export function AdjustPrintZoom(this: ScViewFunc): boolean {
  const data = this.GetViewData();
  const range = new ScRange();
  if (data.GetSimpleArea(range) !== ScMarkType.SC_MARK_SIMPLE)
    range.assign(data.GetMarkData().GetMultiMarkArea());
  return this["shell"].AdjustPrintZoom(range);
}
