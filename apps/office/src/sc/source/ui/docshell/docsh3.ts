/** @fileoverview Native document shell lookup for change comments. */
import type { ScAddress } from "../../../inc/address";
import {
  ScChangeActionMove,
  ScChangeActionType as Type,
  type ScChangeAction,
} from "../../core/tool/chgtrack";
import type { ScDocShell } from "./docsh";

/** Finds the last visible change covering a comment target, including the moved-from side. @param shell - Document owner. @param position - Cursor cell. @returns Original change action. */
export function GetChangeAction(
  shell: ScDocShell,
  position: ScAddress,
): ScChangeAction | undefined {
  const doc = shell.GetDocument();
  const track = doc.GetChangeTrack();
  if (!track) return undefined;
  let found: ScChangeAction | undefined;
  for (const action of track.entries()) {
    if (!action.IsVisible()) continue;
    const bigRange = action.GetBigRange();
    if (bigRange.aStart.Tab() === BigInt(position.Tab())) {
      const range = bigRange.MakeRange(doc);
      if (action.GetType() === Type.SC_CAT_DELETE_ROWS) range.aEnd.SetRow(range.aStart.Row());
      if (action.GetType() === Type.SC_CAT_DELETE_COLS) range.aEnd.SetCol(range.aStart.Col());
      if (range.Contains(position)) found = action;
    }
    if (
      action instanceof ScChangeActionMove &&
      action.GetFromRange().MakeRange(doc).Contains(position)
    )
      found = action;
  }
  return found;
}
