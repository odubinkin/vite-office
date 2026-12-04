/** @fileoverview Original Calc subtotal operation and the active worksheet result area. */
import { ScRange } from "../../../inc/address";
import { HasAttrFlags } from "../../../inc/global";
import { AutoCalcSwitch } from "../../../inc/scopetools";
import { SetDirtyIncludingEmptyCells } from "../../core/data/document10";
import { ScSortParam } from "../../core/data/sortparam";
import { ScSubTotalParam } from "../../core/data/subtotalparam";
import { DoSubTotals, RemoveSubTotals, TestRemoveSubTotals } from "../../core/data/table3.subtotal";
import { ScDBDocFunc } from "../docshell/dbdocfun";
import type { ScDocShell } from "../docshell/docsh";
import { ScEditableTester } from "../docshell/editable";
import { ScUndoSubTotals } from "../undo/undodat.subtotals";

/** Runs the original grouped worksheet operations against the live database. */
export class SubTotalsOperation {
  /** Captures the source subtotal request and optional sort that prompted regeneration. @param shell - Workbook shell. @param tab - Source sheet. @param param - Original subtotal descriptor. @param forcedSort - Original quick or full sort request. @param record - Whether to capture the native Undo state. @returns Subtotal operation. */
  constructor(
    private readonly shell: ScDocShell,
    private readonly tab: number,
    private readonly param: ScSubTotalParam,
    private readonly forcedSort?: ScSortParam,
    private readonly record = true,
  ) {}

  /** Checks whether deleting existing subtotal rows would delete outside-range data. @returns Whether the view needs to ask for confirmation. */
  NeedsRemoveConfirmation(): boolean {
    const sheet = this.shell.GetDocument().FetchTable(this.tab);
    return !!sheet && this.param.bReplace && TestRemoveSubTotals(sheet, this.param);
  }

  /** Removes, sorts and regenerates group results with a single native history action. @returns Final worksheet data range when applied. */
  Run(): ScRange | undefined {
    const { shell, tab, param } = this;
    const doc = shell.GetDocument();
    const sheet = doc.FetchTable(tab);
    const { nCol1, nRow1, nCol2, nRow2 } = param;
    const database = doc.GetDBCollection().GetDBAtArea(tab, nCol1, nRow1, nCol2, nRow2);
    if (!sheet || !database) return;
    const first = nRow1 + 1;
    if (doc.ValidRow(first)) {
      const editable = ScEditableTester.CreateAndTestBlock(
        doc,
        tab,
        0,
        first,
        doc.MaxCol(),
        doc.MaxRow(),
      );
      if (!editable.IsEditable()) {
        shell.ErrorMessage(editable.GetMessageId());
        return;
      }
      if (
        first <= nRow2 &&
        doc.HasAttrib(
          new ScRange(nCol1, first, tab, nCol2, nRow2, tab),
          HasAttrFlags.Merged | HasAttrFlags.Overlapped,
        )
      ) {
        shell.ErrorMessage("Insertion into merged ranges is not possible.");
        return;
      }
    }

    const working = new ScSubTotalParam().assign(param);
    const undo = this.record ? new ScUndoSubTotals(doc, tab, param) : undefined;
    const calc = new AutoCalcSwitch(doc, false);
    let success = true;
    let complete = false;
    try {
      const rows = sheet.GetOutlineTable()?.GetRowArray();
      const depth = rows?.GetDepth() ?? 0;
      for (let level = 0; level < depth; level++) rows?.Remove(nRow1, nRow2);
      if (param.bReplace) RemoveSubTotals(sheet, tab, working);

      if (!param.bRemoveOnly) {
        if (param.bDoSort || this.forcedSort) {
          database.SetArea(new ScRange(nCol1, nRow1, tab, nCol2, working.nRow2, tab));
          const previous = database.GetSortParam();
          const sort = ScSortParam.FromSubTotals(working, this.forcedSort ?? previous, tab);
          try {
            new ScDBDocFunc(shell).SortTab(sort, false);
          } finally {
            previous.Dispose();
            sort.Dispose();
          }
        }
        success = DoSubTotals(sheet, tab, working);
      }
      const output = new ScRange(nCol1, nRow1, tab, nCol2, working.nRow2, tab);
      database.SetSubTotalParam(working);
      database.SetArea(output);
      SetDirtyIncludingEmptyCells.call(doc, output);
      sheet.SetStreamValid(false);
      if (undo) {
        undo.SetResultEnd(working.nRow2);
        shell.GetUndoManager().AddUndoAction(undo);
      }
      if (!success) shell.ErrorMessage("Unable to insert rows");
      shell.SetDocumentModified();
      complete = true;
      return output;
    } finally {
      if (!complete) undo?.Dispose();
      calc.Dispose();
      shell.ResolveSpilledOutputs();
    }
  }
}
