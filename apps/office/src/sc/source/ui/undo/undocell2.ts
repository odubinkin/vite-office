/** @fileoverview Original native history for a column of replacement values. */
import { SfxHintId } from "../../../../svl/inc/hint";
import { ScRange, type ScAddress } from "../../../inc/address";
import { ScDocument, ScDocumentMode } from "../../../inc/document";
import type { ScFormulaCell } from "../../../inc/formulacell";
import { InsertDeleteFlags } from "../../../inc/global";
import { AutoCalcSwitch } from "../../../inc/scopetools";
import { SetValues } from "../../core/data/column4";
import type { ScDocShell } from "../docshell/docsh";
import { ScSimpleUndo } from "./undobase";

const contents =
  InsertDeleteFlags.VALUE |
  InsertDeleteFlags.DATETIME |
  InsertDeleteFlags.STRING |
  InsertDeleteFlags.FORMULA;

/** Keeps the original typed cell slice and the replacements. */
export class UndoSetCells extends ScSimpleUndo {
  private readonly before = new ScDocument(ScDocumentMode.SCDOCMODE_UNDO);
  private readonly range: ScRange;
  private values: readonly number[] = [];
  private formulas: readonly ScFormulaCell[] | undefined;

  /** Captures the source cells before the stored column is replaced. @param document - Source workbook. @param top - First written cell. @param count - Captured cell count. @returns Native undo action. */
  constructor(document: ScDocument, top: ScAddress, count: number) {
    super();
    this.range = new ScRange(top);
    this.range.aEnd.IncRow(count - 1);
    this.before.InitUndo(document, top.Tab(), top.Tab());
    document.CopyToDocument(this.range, contents, false, this.before);
  }

  /** Copies the native bulk numeric result for redo. @param values - Replacements. @returns Nothing. */
  SetNewValues(values: readonly number[]): void {
    this.values = Array.from(values);
  }

  /** Copies the native bulk compiled formula result for redo. @param formulas - Inserted owners. @returns Nothing. */
  SetNewFormulas(formulas: readonly ScFormulaCell[]): void {
    this.formulas = formulas.map(
      /** Copies real formula storage rather than formula strings. @param formula - Inserted owner. @returns History owner. */
      (formula) => formula.Clone(),
    );
  }

  /** Restores native typed cell data while keeping destination formats and notes. @param shell - Workbook owner. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    const doc = shell.GetDocument();
    const { aStart, aEnd } = this.range;
    const col = aStart.Col(),
      first = aStart.Row(),
      last = aEnd.Row(),
      tab = aStart.Tab();
    const table = doc.FetchTable(tab);
    if (!table) return;
    const calc = new AutoCalcSwitch(doc, false);
    try {
      table.DeleteArea(col, first, col, last, contents);
      this.before.UndoToDocument(col, first, tab, col, last, tab, contents, false, doc);
      this.BroadcastChanges(doc);
    } finally {
      calc.Dispose();
    }
    shell.ResolveSpilledOutputs();
  }

  /** Writes the saved numbers or formulas through the native bulk store. @param shell - Workbook owner. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    const { aStart } = this.range;
    const table = shell.GetDocument().FetchTable(aStart.Tab());
    if (!table) return;
    if (this.formulas) {
      const restored = this.formulas.map(
        /** Recreates the owned native formula cell. @param formula - History owner. @returns Worksheet owner. */
        (formula) => formula.Clone(),
      );
      if (!shell.GetDocument().SetFormulaCells(aStart, restored))
        for (const formula of restored) formula.Dispose();
    } else SetValues(table.CreateColumnIfNotExists(aStart.Col()), aStart.Row(), this.values);
    this.BroadcastChanges(shell.GetDocument());
    shell.ResolveSpilledOutputs();
  }

  /** Uses the native inclusive history notification ending one row after the saved values. @param doc - Live workbook. @returns Nothing. */
  private BroadcastChanges(doc: ScDocument): void {
    const changed = new ScRange(this.range);
    changed.aEnd.SetRow(Math.min(changed.aEnd.Row() + 1, doc.MaxRow()));
    doc.BroadcastCells(changed, SfxHintId.ScDataChanged);
    doc.FetchTable(changed.aStart.Tab())?.SetStreamValid(false);
  }

  /** Supplies the original per-column history label. @returns Action label. */
  override GetComment(): string {
    return "Input";
  }

  /** Releases the native history document. @returns Nothing. */
  override Dispose(): void {
    this.before.Dispose();
    for (const formula of this.formulas ?? []) formula.Dispose();
  }
}
