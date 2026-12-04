/** @fileoverview Original native history for a column of replacement values. */
import { SfxHintId } from "../../../../svl/inc/hint";
import { ScRange, type ScAddress } from "../../../inc/address";
import { ScDocument, ScDocumentMode } from "../../../inc/document";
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
  private readonly values: readonly number[];

  /** Captures the source cells before the numeric column is replaced. @param document - Source workbook. @param top - First written cell. @param values - New values. @returns Native undo action. */
  constructor(document: ScDocument, top: ScAddress, values: readonly number[]) {
    super();
    this.range = new ScRange(top);
    this.range.aEnd.IncRow(values.length - 1);
    this.values = Array.from(values);
    this.before.InitUndo(document, top.Tab(), top.Tab());
    document.CopyToDocument(this.range, contents, false, this.before);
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

  /** Writes the actual previous numbers again through the native bulk value store. @param shell - Workbook owner. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    const { aStart } = this.range;
    const table = shell.GetDocument().FetchTable(aStart.Tab());
    if (!table) return;
    SetValues(table.CreateColumnIfNotExists(aStart.Col()), aStart.Row(), this.values);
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
  }
}
