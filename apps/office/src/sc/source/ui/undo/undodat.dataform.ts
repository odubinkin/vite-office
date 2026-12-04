/** @fileoverview Native Data Form history operation from undodat.cxx. */
import { SfxHintId } from "../../../../svl/inc/hint";
import type { ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { AutoCalcSwitch } from "../../../inc/scopetools";
import type { ScDocShell } from "../docshell/docsh";
import type { ScTabViewShell } from "../inc/tabvwsh";
import { ScSimpleUndo } from "./undobase";

/** Applies the source Data Form value-only snapshot in both history directions. */
export class ScUndoDataForm extends ScSimpleUndo {
  /** Takes ownership of the original snapshot. @param range - Changed record. @param previous - Original numeric value snapshot. @returns Undo action. */
  constructor(
    private readonly range: ScRange,
    private readonly previous: ScDocument,
  ) {
    super();
  }

  /** Restores the original numeric snapshot through native string admission. @param shell - Workbook shell. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    this.DoChange(shell);
  }

  /** Replays the original snapshot applied by both native history directions. @param shell - Workbook shell. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    this.DoChange(shell);
  }

  /** Changes the original cells regardless of their current editor values. @param shell - Workbook shell. @returns Nothing. */
  private DoChange(shell: ScDocShell): void {
    const doc = shell.GetDocument();
    const [left, row, tab, right] = this.range.GetVars();
    const calc = new AutoCalcSwitch(doc, false);
    try {
      for (let col = left; col <= right; ++col) {
        const value = this.previous.GetString(col, row, tab);
        try {
          doc.SetString(col, row, tab, value);
        } finally {
          value.dispose();
        }
      }
      doc.BroadcastCells(this.range, SfxHintId.ScDataChanged);
    } finally {
      calc.Dispose();
    }
    shell.ResolveSpilledOutputs();
  }

  /** Shows the original record sheet after Undo. @param view - Active Calc view. @param redo - History direction. @returns Nothing. */
  RestoreView(view: ScTabViewShell, redo: boolean): void {
    const tab = this.range.aStart.Tab();
    if (!redo && view.GetViewData().GetTabNumber() !== tab) view.SetTabNo(tab);
  }

  /** Returns the original native history caption. @returns Paste label. */
  override GetComment(): string {
    return "Paste";
  }

  /** Releases the retained original worksheet data. @returns Nothing. */
  override Dispose(): void {
    this.previous.Dispose();
  }
}
