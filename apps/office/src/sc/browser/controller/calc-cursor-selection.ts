/** @fileoverview Routes Calc's browser cursor requests to the native selection and motion owners. */
import { KEY_MOD1, KEY_SHIFT } from "../../../vcl/keycodes";
import type { ScFollowMode } from "../../source/ui/view/tabview.page";
import { GetBlockEnd } from "../../source/ui/view/tabview.cursor";
import { GetInputTraversal } from "../../source/ui/view/tabview.traverse";
import type { CalcViewController } from "./calc-view-controller";

/** Handles the represented cursor commands. @param this - Controller. @param columns - Relative horizontal move. @param rows - Relative vertical move. @param extend - Shift extension by block movement or directly to a Home/End destination. @param applyLock - Original cursor request omitted its selection argument. @param mode - Viewport follow policy. @param keepSelection - Traversal explicitly retains the previous marks. @returns Whether handled. */
export function Navigate(
  this: CalcViewController,
  columns: number,
  rows: number,
  extend: boolean | "endpoint" = false,
  applyLock = true,
  mode: ScFollowMode = "line",
  keepSelection = false,
): boolean {
  const view = this.GetViewShell();
  const locked = applyLock ? view.GetLockedModifiers() : 0;
  const old: [number, number] = [this.viewData.GetCurX(), this.viewData.GetCurY()];
  let target: [number, number];
  let moved = true;
  let updateRefStart = false;
  if (extend === "endpoint") {
    // ExecutePage uses MoveCursorRel and SetCursorAtCell even with Shift held.
    if (!this.Commit()) return false;
    const point = view.GetRelativeCursor(...old, columns, rows);
    if (!point || !view.CanSelectCell(...point)) return false;
    const tab = this.viewData.CurrentTabForData();
    if (!view.IsBlockMode()) view.InitBlockMode(...old, tab, true);
    view.MarkCursor(...point, tab, false, false, true);
    view.PublishBlock();
    this.SelectionChanged();
    target = point;
    updateRefStart = true;
  } else if (extend || locked & KEY_SHIFT) {
    if ((!columns && !rows) || !this.Commit()) return false;
    moved = view.ExpandBlock(columns, rows);
    // AlignToCursor follows the block even if the last visible cell did not change.
    if (!view.IsBlockMode()) return false;
    view.PublishBlock();
    this.SelectionChanged();
    target = GetBlockEnd.call(view);

    const doc = this.viewData.GetDocument(),
      viewport = this.viewport,
      part = this.viewData.GetActivePart();
    // ExpandBlock keeps the orthogonal pane origin for entire rows or columns.
    if (view["nBlockStartX"] === 0 && target[0] === doc.MaxCol())
      target[0] = (part & 1 ? undefined : viewport.splitColumns?.first) ?? viewport.firstColumn;
    if (view["nBlockStartY"] === 0 && target[1] === doc.MaxRow())
      target[1] = (part & 2 ? undefined : viewport.splitRows?.first) ?? viewport.firstRow;
  } else {
    const point = view.GetRelativeCursor(...old, columns, rows);
    // MoveCursorRel exits before AlignToCursor at the leading worksheet edge.
    if (!point) return view.CanSelectCell(...old);
    const [column, row] = point;
    if (!keepSelection && !(locked & KEY_MOD1)) {
      if (!this.Select(column, row, false, "relative")) return false;
      updateRefStart = true;
    } else {
      if (!this.Commit() || !view.CanSelectCell(column, row)) return false;
      view.MoveCursorKeepingSelection(column, row);
      this.error = "";
      this.SyncSheetView();
    }
    target = [this.viewData.GetCurX(), this.viewData.GetCurY()];
  }
  // MoveCursorAbs aligns against the previous reference before SetCursorAtCell
  // records the destination. ExpandBlock and keep-selection bypass that step.
  const data = this.viewData;
  const scrolled = this["gridViewport"].FollowCursor(data, old, target, mode);
  if (updateRefStart) data.SetRefStart(...target, data.CurrentTabForData());
  if (scrolled) this["PublishView"](true);
  return moved;
}

/** Moves to the next unprotected or input cell, preserving the Tab sequence origin. @param this - Input controller. @param horizontal - Tab family. @param reverse - Shift direction. @param api - Source API invocation. @returns Whether accepted. */
export function TraverseCursor(
  this: CalcViewController,
  horizontal: boolean,
  reverse: boolean,
  api: boolean,
): boolean {
  let moved = false;
  return (
    this.Commit(
      /** Resumes cursor traversal after the current input is accepted, including validation prompts. @returns Nothing. */ () => {
        const traversal = GetInputTraversal(
          this.viewData,
          horizontal,
          reverse,
          api,
          this.scModule.GetInputOptions(),
        );
        if (!traversal) {
          this.SyncSheetView();
          moved = true;
          return;
        }
        moved = this.Navigate(...traversal.delta, false, false, "line", traversal.keep);
        if (moved && horizontal) this.viewData.SetTabStartCol(traversal.tabStart);
      },
    ) && moved
  );
}
