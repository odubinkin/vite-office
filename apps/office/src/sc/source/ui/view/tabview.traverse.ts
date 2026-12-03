/** @fileoverview Native FindNextUnprot and MoveCursorEnter from tabview3.cxx. */
import { ScDirection } from "../../../inc/global";
import type { ScInputOptions } from "../../core/tool/inputopt";
import { SC_TABSTART_NONE } from "../../../inc/address";
import type { ScViewData } from "./viewdata";

/** Native traversal result before selection and cursor movement. */
export interface ScCursorTraversal {
  readonly delta: readonly [number, number];
  readonly keep: boolean;
  readonly tabStart: number;
}

/** Resolves the next input cell using the native selection, protection and Tab origin. @param view - Document-bound sheet view. @param horizontal - Tab movement. @param reverse - Shift variant. @param api - Source API execution. @param options - Live application input profile. @returns Relative cursor delta plus its marking and Tab origin. */
export function GetInputTraversal(
  view: ScViewData,
  horizontal: boolean,
  reverse: boolean,
  api: boolean,
  options: ScInputOptions,
): ScCursorTraversal | undefined {
  const step = reverse ? -1 : 1;
  if (api && !horizontal) {
    return { delta: [0, step], keep: false, tabStart: SC_TABSTART_NONE };
  }
  if (!horizontal && !options.GetMoveSelection()) return undefined;
  const direction = horizontal ? ScDirection.DIR_RIGHT : options.GetMoveDir();
  const dx =
    direction === ScDirection.DIR_LEFT ? -step : direction === ScDirection.DIR_RIGHT ? step : 0;
  const dy =
    direction === ScDirection.DIR_TOP ? -step : direction === ScDirection.DIR_BOTTOM ? step : 0;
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
      dx,
      dy,
      marked,
      horizontal || !marked,
      marks,
      horizontal || marked || !dy ? SC_TABSTART_NONE : start,
    );
  return {
    delta: [nextCol[0] - col, nextRow[0] - row],
    keep: horizontal || marked,
    tabStart: horizontal ? (start === SC_TABSTART_NONE ? col : start) : SC_TABSTART_NONE,
  };
}
