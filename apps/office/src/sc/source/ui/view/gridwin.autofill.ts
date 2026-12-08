/** @fileoverview Original fill-handle admission and mouse release branches from Calc gridwin.cxx. */
import { ScAddress, ScRange } from "../../../inc/address";
import { InsertDeleteFlags } from "../../../inc/global";
import { KEY_MOD1 } from "../../../../vcl/keycodes";
import type { ScDocShell } from "../docshell/docsh";
import { ScFillMode, ScRefType, type ScViewData } from "./viewdata";
import type { ScViewFunc } from "./viewfunc";

/** Reads whether the original selected area exactly covers an editable matrix. @param data - Native view state. @param range - Source range. @returns Whether the handle initially drags a fixed array. */
export function IsEditableMatrix(data: ScViewData, range: ScRange): boolean {
  const [left, top, tab, right, bottom] = range.GetVars();
  const document = data.GetDocument();
  if (!document.IsBlockEditable(tab, left, top, right, bottom)) return false;
  return document.GetFormulaCell(range.aEnd)?.GetMatrixOrigin()?.equals(range.aStart) === true;
}

/** Cancels native fill reference mode and discards the transient shrink mark. @param data - Original view state. @returns Nothing. */
export function ResetFillTracking(data: ScViewData): void {
  if (data.GetRefType() === ScRefType.SC_REFTYPE_FILL) {
    const view = data.GetViewShell();
    if (view) view.DoneRefMode(false);
    else data.SetRefMode(false, ScRefType.SC_REFTYPE_NONE);
  }
  data.ResetFillMode();
  data.SetDelMark(undefined);
  data.GetMarkData().SetMarking(false);
}

/** Applies native shrink, AutoFill slot execution, or matrix resize at the tracked endpoint. @param view - Actual worksheet. @param shell - Document operation owner. @param modifier - Release modifier. @param execute - Dispatch for the original AutoFill slot. @returns Whether the worksheet changed. */
export function FinishFillTracking(
  view: ScViewFunc,
  shell: ScDocShell,
  modifier: number,
  execute: () => boolean,
): boolean {
  const data = view.GetViewData();
  const mode = data.GetFillMode();
  const source = data.GetFillData();
  const remove = data.GetDelMark();
  const endpoint = new ScAddress(data.GetRefEndX(), data.GetRefEndY(), data.CurrentTabForData());
  ResetFillTracking(data);
  if (mode === ScFillMode.MATRIX && !(modifier & KEY_MOD1)) {
    if (endpoint.equals(source.aEnd)) return false;
    const changed = shell.GetDocFunc().ResizeMatrix(source, endpoint);
    view.MarkRange(new ScRange(source.aStart, endpoint), true);
    return changed;
  }
  if (!remove) return execute();

  view.MarkRange(remove, false);
  const changed = view.DeleteContents(InsertDeleteFlags.CONTENTS);
  if (!source.aStart.equals(remove.aStart) || !source.aEnd.equals(remove.aEnd)) {
    if (remove.aStart.Row() === source.aStart.Row()) source.aEnd.SetCol(remove.aStart.Col() - 1);
    else source.aEnd.SetRow(remove.aStart.Row() - 1);
    view.MarkRange(source, false);
  }
  return changed;
}
