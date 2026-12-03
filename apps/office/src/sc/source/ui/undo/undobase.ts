/** @fileoverview Calc undo owns the drawing action attached by automatic Detective refresh. */
import { SfxUndoAction, SfxUndoManager } from "../../../../svl/source/undo/undo";
import { ScRange } from "../../../inc/address";
import type { ScTabViewShell } from "../inc/tabvwsh";
import type { ScDocShell } from "../docshell/docsh";
import { ScUndoDraw } from "./undodraw";

/** Base action with the original automatic drawing-undo attachment. */
export abstract class ScSimpleUndo extends SfxUndoAction<ScDocShell> {
  private detectiveUndo: ScUndoDraw | undefined;

  /** Attaches the drawing change from the immediately following automatic refresh. @param next - Following undo action. @returns Whether the drawing was attached. */
  override Merge(next: SfxUndoAction<ScDocShell>): boolean {
    if (this.detectiveUndo || !(next instanceof ScUndoDraw)) return false;
    this.detectiveUndo = next;
    return true;
  }

  /** Undoes the refresh before the action that caused it. @param shell - Document shell. @returns Nothing. */
  override UndoWithContext(shell: ScDocShell): void {
    this.detectiveUndo?.UndoWithContext();
    this.UndoAction(shell);
  }

  /** Reapplies the original operation before restoring the refreshed drawings. @param shell - Document shell. @returns Nothing. */
  override RedoWithContext(shell: ScDocShell): void {
    this.RedoAction(shell);
    this.detectiveUndo?.RedoWithContext();
  }

  /** Reverses the original edit. @param shell - Document shell. @returns Nothing. */
  protected abstract UndoAction(shell: ScDocShell): void;

  /** Reapplies the original edit. @param shell - Document shell. @returns Nothing. */
  protected abstract RedoAction(shell: ScDocShell): void;
}

/** Shows the affected block as it was selected by the native block history owner. @param view - Active worksheet view. @param ranges - Original block ranges in order. @returns Nothing. */
export function ShowBlockRanges(view: ScTabViewShell, ranges: Iterable<ScRange>): void {
  let append = false;
  let tab = view.GetViewData().GetTabNumber();
  for (const original of ranges) {
    const range = new ScRange(original);
    if (!append) {
      if (tab < range.aStart.Tab() || tab > range.aEnd.Tab()) tab = range.aStart.Tab();
      view.SetTabNo(tab);
      view.SetCursor(range.aStart.Col(), range.aStart.Row());
    }
    range.aStart.SetTab(tab);
    range.aEnd.SetTab(tab);
    view.MarkRange(range, false, append);
    append = true;
  }
}

/** Native Calc history adds drawing actions to an existing edit when possible. */
export class ScUndoManager extends SfxUndoManager<ScDocShell> {
  /** Records a manual drawing action or attaches an automatic update to its original edit. @param action - Drawing group. @param automatic - Whether it is part of an earlier edit. @returns Nothing. */
  AddDetectiveUndo(action: ScUndoDraw, automatic: boolean): void {
    const last = this.IsInListAction() ? this.GetRepeatAction() : this.GetUndoAction();
    if (!automatic || !last?.Merge(action)) this.AddUndoAction(action);
  }
}
