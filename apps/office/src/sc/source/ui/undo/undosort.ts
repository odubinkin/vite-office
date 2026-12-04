/** @fileoverview Calc sort history using the native inverse row permutation. */
import { ScRange } from "../../../inc/address";
import type { ReorderParam } from "../../core/data/sortparam";
import type { ScDocShell } from "../docshell/docsh";
import type { ScViewFunc } from "../view/viewfunc";
import { ScSimpleUndo } from "./undobase";

/** Replays row order and restores the original simple marked range. */
export class UndoSort extends ScSimpleUndo {
  /** Stores the sort permutation for both history directions. @param order - Native row order. @returns Sort action. */
  constructor(private readonly order: ReorderParam) {
    super();
  }

  /** Restores the original worksheet permutation. @param shell - Workbook shell. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    shell.GetDocument().Reorder(this.order.reverse());
    shell.ResolveSpilledOutputs();
  }

  /** Reapplies the recorded permutation without recomparing live values. @param shell - Workbook shell. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    shell.GetDocument().Reorder(this.order);
    shell.ResolveSpilledOutputs();
  }

  /** Marks the reordered range with its original header on the source sheet. @param view - Active sheet view. @returns Nothing. */
  RestoreView(view: ScViewFunc): void {
    const area = new ScRange(this.order.maSortRange);
    if (this.order.mbHasHeaders) {
      if (this.order.mbByRow && area.aStart.Row() > 0) area.aStart.IncRow(-1);
      if (!this.order.mbByRow && area.aStart.Col() > 0) area.aStart.IncCol(-1);
    }
    view.SetTabNo(area.aStart.Tab());
    view.MarkRange(area, false);
  }

  /** Returns the original sort history label. @returns Action label. */
  override GetComment(): string {
    return this.order.mbShuffle ? "Shuffle" : "Sort";
  }
}
