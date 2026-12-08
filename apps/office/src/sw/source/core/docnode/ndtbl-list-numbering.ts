/** @fileoverview Owns the paragraph numbering action from pinned Writer ndtbl.cxx. */
import { RES_PARATR_NUMRULE } from "../../../inc/hintids";
import { fnMoveBackward, SwPaM, type SwPosition } from "../crsr/pam";
import type { SwDoc } from "../doc/doc";
import { SwNumRuleItem } from "../para/paratr";
import type { SwUndoCursorState } from "../undo/undobj";
import { SwUndoDelNum } from "../undo/unnum";

/** Clears a directly numbered empty paragraph before the page-break continuation. @param doc - Owning Writer document. @param position - Continuation position. @param cursor - Shell cursor history. @returns Nothing. */
export function ClearLineNumAttrs(
  doc: SwDoc,
  position: SwPosition,
  cursor: SwUndoCursorState,
): void {
  const range = new SwPaM(position);
  try {
    range.Move(fnMoveBackward);
    const node = range.GetPoint().GetNode().GetTextNode();
    if (
      !node?.IsNumbered() ||
      node.Len() !== 0 ||
      !node.GetpSwAttrSet()?.GetItemIfSet(RES_PARATR_NUMRULE, false)
    )
      return;
    const undo = doc.GetUndoManager();
    if (undo.DoesUndo()) undo.AddUndoAction(new SwUndoDelNum(doc, cursor, range));
    // The direct empty rule suppresses any numbering inherited from the paragraph style.
    node.SetAttr(new SwNumRuleItem(""));
  } finally {
    range.Dispose();
  }
}
