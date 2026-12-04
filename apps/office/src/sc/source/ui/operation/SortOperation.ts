/** @fileoverview In-place row execution of the original Calc SortOperation. */
import { ScRange } from "../../../inc/address";
import { HasAttrFlags } from "../../../inc/global";
import type { ScSortParam } from "../../core/data/sortparam";
import { ScEditableTester } from "../docshell/editable";
import type { ScDocShell } from "../docshell/docsh";
import { UndoSort } from "../undo/undosort";

/** Applies the source editability checks, effective data rectangle and native history. */
export class SortOperation {
  /** Captures the active sheet's source sort descriptor. @param shell - Workbook shell. @param param - Source sort settings. @returns Sort operation. */
  constructor(
    private readonly shell: ScDocShell,
    private readonly param: ScSortParam,
  ) {}

  /** Sorts the in-place row range and retains the original database descriptor. @returns Whether the operation completed. */
  Run(): boolean {
    const { shell, param } = this;
    const doc = shell.GetDocument();
    const { nSourceTab: tab, nCol1, nRow1, nCol2, nRow2 } = param;
    const collection = doc.GetDBCollection();
    const database = collection.GetDBAtArea(tab, nCol1, nRow1, nCol2, nRow2);
    if (!database || !param.bByRow || !param.bInplace) return false;
    const editTop = nRow1 + Number(param.bHasHeader);
    if (editTop <= nRow2) {
      const tester = ScEditableTester.CreateAndTestBlock(
        doc,
        tab,
        nCol1,
        editTop,
        nCol2,
        nRow2,
        true,
      );
      if (!tester.IsEditable()) {
        shell.ErrorMessage(tester.GetMessageId());
        return false;
      }
    }

    const left: [number] = [nCol1];
    const top: [number] = [nRow1];
    const right: [number] = [nCol2];
    const bottom: [number] = [nRow2];
    const table = doc.FetchTable(tab);
    const hasData = Boolean(table && !table.IsBlockEmpty(nCol1, nRow1, nCol2, nRow2));
    if (hasData)
      doc.ShrinkToUsedDataArea([false], tab, left, top, right, bottom, false, true, false);
    if (param.bHasHeader && top[0] < bottom[0]) top[0]++;

    if (hasData && table && param.aDataAreaExtras.mbCellFormats) {
      const defaultPattern = doc.getCellAttributeHelper().getDefaultCellAttribute();
      for (let col = nCol1; col <= table.ClampToAllocatedColumns(nCol2); col++) {
        if (col >= left[0] && col <= right[0]) continue;
        const column = table.FetchColumn(col);
        for (let row = top[0]; column && row <= bottom[0];) {
          const start: [number] = [row];
          const end: [number] = [row];
          if (column.GetPatternRange(start, end, row) !== defaultPattern) {
            left[0] = Math.min(col, left[0]);
            right[0] = Math.max(col, right[0]);
            break;
          }
          row = end[0] + 1;
        }
      }
    }
    const range = new ScRange(left[0], top[0], tab, right[0], bottom[0], tab);
    if (
      hasData &&
      param.aDataAreaExtras.mbCellFormats &&
      doc.HasAttrib(range, HasAttrFlags.Merged | HasAttrFlags.Overlapped)
    ) {
      shell.ErrorMessage("Ranges containing merged cells can only be sorted without formats.");
      return false;
    }

    if (hasData && param.maKeyState[0]?.bDoSort) {
      const hiddenEnd: [number] = [top[0]];
      const keepQuery =
        database.GetQueryParam().entries.length > 0 ||
        doc.RowHidden(top[0], tab, undefined, hiddenEnd) ||
        hiddenEnd[0] < bottom[0];
      const order = doc.Sort(range, param, keepQuery, shell.GetAppOptions().GetUserList());
      shell.GetUndoManager().AddUndoAction(new UndoSort(order));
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
  }
}
