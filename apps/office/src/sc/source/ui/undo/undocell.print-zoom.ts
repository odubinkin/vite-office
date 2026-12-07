/** @fileoverview Original Calc two-item print scale history from undocell.cxx. */
import type { ScDocShell } from "../docshell/docsh";
import type { ScTabViewShell } from "../inc/tabvwsh";
import { ApplyPrintZoom } from "../docshell/docsh4";
import { ScSimpleUndo } from "./undobase";

/** Retains the original before and after scale percentage and scale-to-pages items. */
export class ScUndoPrintZoom extends ScSimpleUndo {
  /** Owns source numeric print scale pairs for the named style of the sheet being replayed. @param tab - Original sheet. @param before - Previous percentage and page count. @param after - Updated percentage and page count. @returns Undo action. */
  constructor(
    private readonly tab: number,
    private readonly before: readonly [number, number],
    private readonly after: readonly [number, number],
  ) {
    super();
  }

  /** Reapplies the original print scale items without creating history. @param shell - Original document shell. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    ApplyPrintZoom(shell, this.tab, ...this.before);
  }

  /** Restores the changed source print scale. @param shell - Original document shell. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    ApplyPrintZoom(shell, this.tab, ...this.after);
  }

  /** Applies the source scale settings to the active sheet's page style. @param view - Current Calc view. @returns Whether applied. */
  Repeat(view: ScTabViewShell): boolean {
    return view.SetPrintZoom(...this.after);
  }

  /** Returns the original undo label. @returns History label. */
  override GetComment(): string {
    return "Change Scale";
  }
}
