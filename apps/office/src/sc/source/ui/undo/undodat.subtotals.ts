/** @fileoverview Original Calc subtotal history from undodat.cxx. */
import { SfxHintId } from "../../../../svl/inc/hint";
import { ScRange } from "../../../inc/address";
import { ScDocument, ScDocumentMode } from "../../../inc/document";
import { InsertDeleteFlags as F } from "../../../inc/global";
import { AutoCalcSwitch } from "../../../inc/scopetools";
import { ScOutlineTable } from "../../core/data/olinetab";
import { ScSubTotalParam } from "../../core/data/subtotalparam";
import type { ScDocShell } from "../docshell/docsh";
import { SubTotalsOperation } from "../operation/SubTotalsOperation";
import type { ScViewFunc } from "../view/viewfunc";
import { ScTabRefUndoData } from "./refundo.tables";
import { ScSimpleUndo } from "./undobase";

/** Restores original cells, worksheet geometry and reference owners after subtotal operations. */
export class ScUndoSubTotals extends ScSimpleUndo {
  private readonly before = new ScDocument(ScDocumentMode.SCDOCMODE_UNDO);
  private readonly param: ScSubTotalParam;
  private readonly references: ScTabRefUndoData;
  private readonly outline: ScOutlineTable | undefined;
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
    this.references = new ScTabRefUndoData(doc);
    const outline = doc.FetchTable(tab)?.GetOutlineTable();
    if (outline) this.outline = new ScOutlineTable(outline);
    this.before.InitUndo(doc, 0, doc.GetTableCount() - 1, !!outline, true);
    doc.CopyToDocument(
      new ScRange(0, 0, tab, doc.MaxCol(), doc.MaxRow(), tab),
      F.NONE,
      false,
      this.before,
    );
    if (source.nRow1 < source.nRow2)
      doc.CopyToDocument(
        new ScRange(0, source.nRow1 + 1, tab, doc.MaxCol(), source.nRow2, tab),
        F.ALL,
        false,
        this.before,
      );
    doc.CopyToDocument(
      new ScRange(0, 0, 0, doc.MaxCol(), doc.MaxRow(), doc.GetTableCount() - 1),
      F.FORMULA,
      false,
      this.before,
    );
  }

  /** Retains the final bounds for the original row adjustment on Undo. @param row - Last resulting row. @returns Nothing. */
  SetResultEnd(row: number): void {
    this.resultEnd = row;
  }

  /** Restores source rows, outlines, and formula/name/database references. @param shell - Live workbook. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    const doc = shell.GetDocument();
    const tab = this.tab;
    const table = doc.FetchTable(tab);
    if (!table) return;
    const calc = new AutoCalcSwitch(doc, false);
    try {
      const end = this.param.nRow2;
      const delta = this.resultEnd - end;
      if (delta > 0) doc.DeleteRow(0, tab, doc.MaxCol(), tab, end + 1, delta);
      if (delta < 0) doc.InsertRow(0, tab, doc.MaxCol(), tab, this.resultEnd + 1, -delta);
      table.SetOutlineTable(this.outline && new ScOutlineTable(this.outline));
      this.before.CopyToDocument(
        new ScRange(0, 0, tab, doc.MaxCol(), doc.MaxRow(), tab),
        F.NONE,
        false,
        doc,
      );
      const first = this.param.nRow1 + 1;
      if (first <= end) {
        table.DeleteArea(0, first, doc.MaxCol(), end, F.ALL);
        this.before.UndoToDocument(0, first, tab, doc.MaxCol(), end, tab, F.ALL, false, doc);
        doc.BroadcastCells(
          new ScRange(0, first, tab, doc.MaxCol(), end, tab),
          SfxHintId.ScDataChanged,
        );
      }
      this.references.Restore(doc);
    } finally {
      calc.Dispose();
    }
    shell.ResolveSpilledOutputs();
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
    this.references.Dispose();
    this.before.Dispose();
  }
}
