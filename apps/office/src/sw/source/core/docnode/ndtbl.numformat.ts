/** @fileoverview Native document table box item application from ndtbl.cxx. */
import type { SfxItemSet } from "../../../../svl/source/items/itemset";
import { RES_BOXATR_FORMULA, RES_BOXATR_VALUE } from "../../../inc/hintids";
import type { SwTableBox } from "../table/swtable";
import { SwUndoTableNumFormat } from "../undo/untbl.numformat";
import type { SwUndoCursorState } from "../undo/undobj";

/** Records and applies the original number format, formula or cached value items. @param box - Actual Writer cell. @param items - Explicit changed items. @param cursor - Native shell history selection. @returns Nothing. */
export function SetTableBoxFormulaAttrs(
  box: SwTableBox,
  items: SfxItemSet,
  cursor: SwUndoCursorState,
): void {
  const doc = box.GetFrameFormat().GetDoc();
  const undo = doc.GetUndoManager();
  if (undo.DoesUndo()) undo.AddUndoAction(new SwUndoTableNumFormat(box, items, cursor));
  const format = box.ClaimFrameFormat();
  if (
    items.GetItemIfSet(RES_BOXATR_FORMULA, false) ||
    items.GetItemIfSet(RES_BOXATR_VALUE, false)
  ) {
    format.LockModify();
    try {
      format.ResetFormatAttr(
        items.GetItemIfSet(RES_BOXATR_FORMULA, false) ? RES_BOXATR_VALUE : RES_BOXATR_FORMULA,
      );
    } finally {
      format.UnlockModify();
    }
  }
  format.SetFormatAttrSet(items);
  doc.GetDocumentStateManager().SetModified();
}
