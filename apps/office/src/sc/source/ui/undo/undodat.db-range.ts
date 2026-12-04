/** @fileoverview Sparse worksheet row and reference snapshots shared by native database undo actions. */
import { SfxHintId } from "../../../../svl/inc/hint";
import { ScRange } from "../../../inc/address";
import { ScDocument, ScDocumentMode } from "../../../inc/document";
import { InsertDeleteFlags as F } from "../../../inc/global";
import { AutoCalcSwitch } from "../../../inc/scopetools";
import { ScOutlineTable } from "../../core/data/olinetab";
import type { ScDocShell } from "../docshell/docsh";
import { ScTabRefUndoData } from "./refundo.tables";

/** Captures the original database body, worksheet geometry and formula references. */
export class ScDBRangeUndoState {
  private readonly before = new ScDocument(ScDocumentMode.SCDOCMODE_UNDO);
  private readonly references: ScTabRefUndoData;
  private readonly outline: ScOutlineTable | undefined;

  /** Captures full worksheet rows and the workbook reference state. @param doc - Live workbook. @param tab - Source sheet. @param first - First saved row. @param end - Last saved row. @returns Native snapshot. */
  constructor(
    doc: ScDocument,
    private readonly tab: number,
    private readonly first: number,
    private readonly end: number,
  ) {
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
    if (first <= end)
      doc.CopyToDocument(
        new ScRange(0, first, tab, doc.MaxCol(), end, tab),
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

  /** Restores source rows, workbook references and geometry. @param shell - Live workbook. @param resultEnd - Last result row for the native size adjustment. @param insertCount - Original caller count when restoring a shortened range. @returns Nothing. */
  Restore(shell: ScDocShell, resultEnd: number, insertCount = this.end - resultEnd): void {
    const doc = shell.GetDocument();
    const { tab, first, end } = this;
    const table = doc.FetchTable(tab);
    if (!table) return;
    const calc = new AutoCalcSwitch(doc, false);
    try {
      const delta = resultEnd - end;
      if (delta > 0) doc.DeleteRow(0, tab, doc.MaxCol(), tab, end + 1, delta);
      if (delta < 0) doc.InsertRow(0, tab, doc.MaxCol(), tab, resultEnd + 1, insertCount);
      table.SetOutlineTable(this.outline && new ScOutlineTable(this.outline));
      this.before.CopyToDocument(
        new ScRange(0, 0, tab, doc.MaxCol(), doc.MaxRow(), tab),
        F.NONE,
        false,
        doc,
      );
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

  /** Releases original reference and worksheet copies. @returns Nothing. */
  Dispose(): void {
    this.references.Dispose();
    this.before.Dispose();
  }
}
