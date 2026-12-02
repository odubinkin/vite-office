/** @fileoverview Native FindNextUnprot and MoveCursorEnter from tabview3.cxx. */
import { SC_TABSTART_NONE } from "../../../inc/address";
import type { ScViewData } from "./viewdata";

/** Native traversal result before selection and cursor movement. */
export interface ScCursorTraversal {
  readonly delta: readonly [number, number];
  readonly keep: boolean;
  readonly tabStart: number;
}

/** Resolves the next input cell using the native selection, protection and Tab origin. @param view - Document-bound sheet view. @param horizontal - Tab movement. @param reverse - Shift variant. @param api - Source API execution. @returns Relative cursor delta plus its marking and Tab origin. */
export function GetInputTraversal(
  view: ScViewData,
  horizontal: boolean,
  reverse: boolean,
  api: boolean,
): ScCursorTraversal {
  const step = reverse ? -1 : 1;
  if (api && !horizontal) {
    return { delta: [0, step], keep: false, tabStart: SC_TABSTART_NONE };
  }
  const col = view.GetCurX(),
    row = view.GetCurY();
  const nextCol: [number] = [col],
    nextRow: [number] = [row];
  const marks = view.GetMarkData();
  const marked = (!horizontal || !api) && (marks.IsMarked() || marks.IsMultiMarked());
  const start = view.GetTabStartCol();
  view
    .GetDocument()
    .GetNextPos(
      nextCol,
      nextRow,
      view.CurrentTabForData(),
      horizontal ? step : 0,
      horizontal ? 0 : step,
      marked,
      horizontal || !marked,
      marks,
      horizontal || marked ? SC_TABSTART_NONE : start,
    );
  return {
    delta: [nextCol[0] - col, nextRow[0] - row],
    keep: horizontal || marked,
    tabStart: horizontal ? (start === SC_TABSTART_NONE ? col : start) : SC_TABSTART_NONE,
  };
}
