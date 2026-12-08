/** @fileoverview Original Calc FormatShell clipboard capture for Clone Formatting. */
import { ScRange } from "../../../inc/address";
import { ScMarkType } from "../inc/viewdata";
import type { ScTabView } from "./tabview3";
import { CopyToClipSingleRange } from "./viewfun3.transfer";

/** Toggles the original cell-format brush using the native range or cursor. @param view - Active tab view. @param locked - Persistent copy request. @returns Whether the slot handled the request. */
export function ExecFormatPaintbrush(view: ScTabView, locked: boolean): boolean {
  if (view.HasPaintBrush()) {
    view.ResetBrushDocument();
    return true;
  }
  const data = view.GetViewData();
  if (data.GetSimpleArea(new ScRange()) !== ScMarkType.SC_MARK_SIMPLE) view.Unmark();
  const clip = CopyToClipSingleRange(data);
  view.SetBrushDocument(clip, locked);
  return true;
}
