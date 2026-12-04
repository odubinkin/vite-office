/** @fileoverview Bounded insertion and common history for native Paste Special shift modes. */
import type { ScRange } from "../../../inc/address";
import { InsCellCmd } from "../../../inc/global";
import type { ScMarkData } from "../../../inc/markdata";
import type { ScDocument } from "../../../inc/document";
import type { PasteCellShift } from "../miscdlgs/inscodlg";
import type { ScViewFunc } from "./viewfunc";

/** Owns the structural and clipboard steps in a single history entry. @param view - Worksheet. @param clip - Original clipboard. @param range - Prepared destination. @param marks - Native sheet selection. @param move - Original direction. @param paste - Remaining admitted paste phases. @returns Whether pasted. */
export function PasteWithCellShift(
  view: ScViewFunc,
  clip: ScDocument,
  range: ScRange,
  marks: ScMarkData,
  move: PasteCellShift,
  paste: () => boolean,
): boolean {
  if (move === InsCellCmd.INS_NONE) return paste();
  const shell = view["shell"];
  const undo = shell.GetUndoManager();
  undo.EnterListAction("Insert");
  try {
    view.MarkRange(range, false);
    const parameter = clip.GetClipParam();
    const cut = parameter.mbCutMode;
    if (!shell.GetDocFunc().ShiftCells(range, marks, move)) return false;
    if (cut) parameter.mbCutMode = true;
    return paste();
  } finally {
    undo.LeaveListAction();
  }
}
