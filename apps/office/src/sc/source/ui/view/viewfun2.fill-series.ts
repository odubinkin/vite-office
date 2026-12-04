/** @fileoverview Original Calc Fill Series view admission and document operation routing. */
import { ScRange } from "../../../inc/address";
import type { FillSeriesOptions } from "../../../inc/global";
import type { ScDocShell } from "../docshell/docsh";
import { ScEditableTester } from "../docshell/editable";
import { ScMarkType, type ScViewData } from "../inc/viewdata";

export type { FillSeriesOptions };

/** Checks the native block state and all four source edges for matrix fragments. @param data - Current view. @param range - Output for the admitted selection. @returns Whether the slot is enabled. */
export function CanFillSeries(data: ScViewData, range = new ScRange()): boolean {
  const type = data.GetSimpleArea(range);
  const [left, top, , right, bottom] = range.GetVars();
  if (
    (type !== ScMarkType.SC_MARK_SIMPLE && type !== ScMarkType.SC_MARK_SIMPLE_FILTERED) ||
    (left === right && top === bottom) ||
    data.SelectionForbidsCellFill()
  )
    return false;
  const doc = data.GetDocument();
  const marks = data.GetMarkData();
  const bounds = [
    [left, top, right, bottom],
    [left, top, right, top],
    [left, bottom, right, bottom],
    [left, top, left, bottom],
    [right, top, right, bottom],
  ] as const;
  return bounds.every(
    /** Admits the whole marked block and each native source edge. @param edge - Cell bounds. @returns Whether editable. */
    ([x1, y1, x2, y2]) =>
      ScEditableTester.CreateAndTestSelectedBlock(doc, x1, y1, x2, y2, marks).IsEditable(),
  );
}

/** Runs the original simple-area-only view entry point. @param data - Active view. @param shell - Document shell. @param options - Native sequence options. @returns Whether filled. */
export function FillSeries(
  data: ScViewData,
  shell: ScDocShell,
  options: FillSeriesOptions,
): boolean {
  const area = new ScRange();
  if (data.GetSimpleArea(area) !== ScMarkType.SC_MARK_SIMPLE) return false;
  return shell.GetDocFunc().FillSeries(area, data.GetMarkData(), options, false);
}
