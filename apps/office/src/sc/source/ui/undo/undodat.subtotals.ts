/** @fileoverview Original Calc subtotal history from undodat.cxx. */
import { ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { ScSubTotalParam } from "../../core/data/subtotalparam";
import type { ScDocShell } from "../docshell/docsh";
import { SubTotalsOperation } from "../operation/SubTotalsOperation";
import type { ScViewFunc } from "../view/viewfunc";
import { ScSimpleUndo } from "./undobase";
import { ScDBRangeUndoState } from "./undodat.db-range";

/** Restores original cells, worksheet geometry and reference owners after subtotal operations. */
export class ScUndoSubTotals extends ScSimpleUndo {
  private readonly param: ScSubTotalParam;
  private readonly before: ScDBRangeUndoState;
  private resultEnd: number;

  /** Captures the native Undo snapshot before changing any subtotal rows. @param doc - Live workbook. @param tab - Source sheet. @param source - Original subtotal descriptor. @returns Subtotals action. */
  constructor(
    doc: ScDocument,
    private readonly tab: number,
    source: ScSubTotalParam,
  ) {
    super();
    this.param = new ScSubTotalParam().assign(source);
    this.resultEnd = source.nRow2;
    this.before = new ScDBRangeUndoState(doc, tab, source.nRow1 + 1, source.nRow2);
  }

  /** Retains the final bounds for the original row adjustment on Undo. @param row - Last resulting row. @returns Nothing. */
  SetResultEnd(row: number): void {
    this.resultEnd = row;
  }

  /** Restores source rows, outlines, and formula/name/database references. @param shell - Live workbook. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    this.before.Restore(shell, this.resultEnd);
  }

  /** Reapplies original parameters and updates the result extent for a later Undo. @param shell - Live workbook. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    const operation = new SubTotalsOperation(shell, this.tab, this.param, undefined, false);
    const output = operation.Run();
    if (output) this.resultEnd = output.aEnd.Row();
  }

  /** Restores the original active sheet and marked data rectangle. @param view - Sheet view. @param redo - History direction. @returns Nothing. */
  RestoreView(view: ScViewFunc, redo: boolean): void {
    const { nCol1, nRow1, nCol2, nRow2 } = this.param;
    view.MarkRange(
      new ScRange(nCol1, nRow1, this.tab, nCol2, redo ? this.resultEnd : nRow2, this.tab),
      false,
    );
  }

  /** Uses the original subtotal history label. @returns Action label. */
  override GetComment(): string {
    return "Subtotals";
  }

  /** Releases the retained native snapshots. @returns Nothing. */
  override Dispose(): void {
    this.before.Dispose();
  }
}
