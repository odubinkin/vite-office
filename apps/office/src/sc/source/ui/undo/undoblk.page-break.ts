/** @fileoverview Original sheet-level manual-break removal history. */
import type { ScDocShell } from "../docshell/docsh";
import type { ScTabViewShell } from "../inc/tabvwsh";
import { ScSimpleUndo } from "./undobase";

/** Restores the manual row and column breaks kept in the source undo snapshot. */
export class ScUndoRemoveBreaks extends ScSimpleUndo {
  /** Owns the retained manual flags for the original sheet. @param tab - Source sheet. @param rows - Original row breaks. @param columns - Original column breaks. @returns Undo action. */
  constructor(
    private readonly tab: number,
    private readonly rows: ReadonlySet<number>,
    private readonly columns: ReadonlySet<number>,
  ) {
    super();
  }

  /** Reinstates only the native flags affected by the operation. @param shell - Document shell. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    const table = shell.GetDocument().FetchTable(this.tab);
    if (!table) return;
    table.SetRowManualBreaks(new Set(this.rows));
    table.SetColManualBreaks(new Set(this.columns));
    table.UpdatePageBreaks();
  }

  /** Replays the original removal without entering new history. @param shell - Document shell. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    const table = shell.GetDocument().FetchTable(this.tab);
    if (!table) return;
    table.RemoveManualBreaks();
    table.UpdatePageBreaks();
  }

  /** Applies the same native action to the active source sheet. @param view - Current view shell. @returns Whether applied. */
  Repeat(view: ScTabViewShell): boolean {
    return view.RemoveManualBreaks();
  }

  /** Returns the original undo label. @returns History label. */
  override GetComment(): string {
    return "Delete Page Breaks";
  }
}
