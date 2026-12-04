/** @fileoverview Original Calc SortOperation over single-sheet row and column ranges. */
import { ScAddress, ScRange } from "../../../inc/address";
import { HasAttrFlags } from "../../../inc/global";
import type { ScDocument } from "../../../inc/document";
import { ScSortParam, SortOrderType } from "../../core/data/sortparam";
import type { ScDocShell } from "../docshell/docsh";
import { ScEditableTester } from "../docshell/editable";
import { UndoSort } from "../undo/undosort";

/** Resolves the trimmed data ranges and adds the original boundary extras perpendicular to the sort direction. @param doc - Workbook. @param tab - Sheet to be sorted. @param param - Local sort descriptor. @returns Effective sort range when it has data. */
function GetSortRange(doc: ScDocument, tab: number, param: ScSortParam): ScRange | undefined {
  const { nCol1, nRow1, nCol2, nRow2, bByRow, bHasHeader } = param;
  const table = doc.FetchTable(tab);
  if (!table || table.IsBlockEmpty(nCol1, nRow1, nCol2, nRow2)) return;
  const left: [number] = [nCol1];
  const top: [number] = [nRow1];
  const right: [number] = [nCol2];
  const bottom: [number] = [nRow2];
  doc.ShrinkToUsedDataArea([false], tab, left, top, right, bottom, false, bByRow, !bByRow);
  if (bHasHeader && bByRow && top[0] < bottom[0]) top[0]++;
  if (bHasHeader && !bByRow && left[0] < right[0]) left[0]++;

  const { mbCellFormats, mbCellNotes } = param.aDataAreaExtras;
  const area = new ScRange(left[0], top[0], tab, right[0], bottom[0], tab);
  if (!mbCellFormats && !mbCellNotes) return area;
  const defaultPattern = doc.getCellAttributeHelper().getDefaultCellAttribute();
  const firstCol = bByRow ? nCol1 : left[0];
  const lastCol = table.ClampToAllocatedColumns(bByRow ? nCol2 : right[0]);
  const firstRow = bByRow ? top[0] : nRow1;
  const lastRow = bByRow ? bottom[0] : nRow2;
  for (let col = firstCol; col <= lastCol; col++) {
    if (bByRow && col >= left[0] && col <= right[0]) continue;
    const column = table.FetchColumn(col);
    if (!column) continue;
    if (mbCellFormats) {
      for (let row = firstRow; row <= lastRow;) {
        if (!bByRow && row === top[0]) {
          row = bottom[0] + 1;
          continue;
        }
        const start: [number] = [row];
        const end: [number] = [row];
        if (column.GetPatternRange(start, end, row) !== defaultPattern) {
          area.ExtendTo(new ScRange(col, row, tab, col, Math.min(end[0], lastRow), tab));
          if (bByRow) break;
        }
        row = end[0] + 1;
      }
    }
    if (mbCellNotes) {
      const notes: Parameters<typeof column.GetNotesInRange>[2] = [];
      column.GetNotesInRange(firstRow, lastRow, notes);
      for (const { maPos } of notes) area.ExtendTo(new ScRange(maPos));
    }
  }
  return area;
}

/** Checks the original editable cells while excluding the header on the selected axis. @param shell - Actual document shell. @param tab - Sorted sheet. @param param - Local descriptor. @returns Whether the data fields can be reordered. */
function TestSortBlock(shell: ScDocShell, tab: number, param: ScSortParam): boolean {
  const left = param.nCol1 + Number(param.bHasHeader && !param.bByRow);
  const top = param.nRow1 + Number(param.bHasHeader && param.bByRow);
  if (left > param.nCol2 || top > param.nRow2) return true;
  const tester = ScEditableTester.CreateAndTestBlock(
    shell.GetDocument(),
    tab,
    left,
    top,
    param.nCol2,
    param.nRow2,
    true,
  );
  if (tester.IsEditable()) return true;
  shell.ErrorMessage(tester.GetMessageId());
  return false;
}

/** Applies source sort admission, the effective rectangle and native history. */
export class SortOperation {
  /** Captures the source sort descriptor. @param shell - Workbook shell. @param param - Source sort settings. @param record - Whether the original sort history is recorded. @returns Sort operation. */
  constructor(
    private readonly shell: ScDocShell,
    private readonly param: ScSortParam,
    private readonly record = true,
  ) {}

  /** Sorts the worksheet data and retains the user's original database descriptor. @returns Whether the operation completed. */
  Run(): boolean {
    const { shell, param } = this;
    const doc = shell.GetDocument();
    const { nSourceTab, nCol1, nRow1, nCol2, nRow2 } = param;
    const collection = doc.GetDBCollection();
    const database = collection.GetDBAtArea(nSourceTab, nCol1, nRow1, nCol2, nRow2);
    if (!database) return false;
    const local = new ScSortParam().assign(param);
    let tab = nSourceTab;
    try {
      const source = database.GetArea();
      const target = new ScAddress(param.nDestCol, param.nDestRow, param.nDestTab);
      if (!param.bInplace && !source.aStart.equals(target)) {
        if (
          !doc.ValidColRow(
            target.Col() + source.aEnd.Col() - source.aStart.Col(),
            target.Row() + source.aEnd.Row() - source.aStart.Row(),
          )
        ) {
          shell.ErrorMessage("There is not enough space on the sheet to paste the data.");
          return false;
        }
        if (!shell.GetDocFunc().MoveBlock(source, target, false, this.record)) return false;
        local.MoveToDest();
        tab = param.nDestTab;
      }
      if (!TestSortBlock(shell, tab, local)) return false;

      const range = GetSortRange(doc, tab, local);
      if (
        range &&
        local.aDataAreaExtras.mbCellFormats &&
        doc.HasAttrib(range, HasAttrFlags.Merged | HasAttrFlags.Overlapped)
      ) {
        shell.ErrorMessage("Ranges containing merged cells can only be sorted without formats.");
        return false;
      }

      if (
        range &&
        (local.meSortOrderType === SortOrderType.Random || local.maKeyState[0]?.bDoSort)
      ) {
        const top = range.aStart.Row();
        const hiddenEnd: [number] = [top];
        const keepQuery =
          local.bByRow &&
          (database.GetQueryParam().entries.length > 0 ||
            doc.RowHidden(top, tab, undefined, hiddenEnd) ||
            hiddenEnd[0] < range.aEnd.Row());
        const order = doc.Sort(range, local, keepQuery, shell.GetAppOptions().GetUserList());
        if (this.record) shell.GetUndoManager().AddUndoAction(new UndoSort(order));
      }
      database.SetSortParam(param);
      if (
        database === doc.GetAnonymousDBData(tab) ||
        Array.from(collection.getAnonDBs()).includes(database)
      )
        database.SetHeader(param.bHasHeader);
      shell.ResolveSpilledOutputs();
      shell.SetDocumentModified();
      return true;
    } finally {
      local.Dispose();
    }
  }
}
