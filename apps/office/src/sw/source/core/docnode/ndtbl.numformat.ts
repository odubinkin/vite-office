/** @fileoverview Native document table box item application from ndtbl.cxx. */
import { SfxItemSet } from "../../../../svl/source/items/itemset";
import { text } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { OUString } from "../../../../sal/inc/rtl/ustring";
import { SvNumFormatType } from "../../../../svl/inc/zforlist";
import type { Color } from "../../../../tools/inc/color";
import { getSwDefaultTextFormat, SwTableBoxNumFormat, SwTableBoxValue } from "../attr/cellatr";
import { FindNumTextNode, HasNumContent } from "../table/swtable.numformat";
import { RES_BOXATR_FORMAT, RES_BOXATR_FORMULA, RES_BOXATR_VALUE } from "../../../inc/hintids";
import type { SwTableBox } from "../table/swtable";
import { SwUndoTableNumFormat } from "../undo/untbl.numformat";
import type { SwUndoCursorState } from "../undo/undobj";

/** Records and applies the original number format, formula or cached value items. @param box - Actual Writer cell. @param items - Explicit changed items. @param cursor - Native shell history selection. @param afterDeletion - Undo must remove the calculated value before restoring deleted text. @returns Nothing. */
export function SetTableBoxFormulaAttrs(
  box: SwTableBox,
  items: SfxItemSet,
  cursor: SwUndoCursorState,
  afterDeletion = false,
): void {
  const doc = box.GetFrameFormat().GetDoc();
  const undo = doc.GetUndoManager();
  if (undo.DoesUndo())
    undo.AddUndoAction(new SwUndoTableNumFormat(box, items, cursor, afterDeletion));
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

/** Checks typed table cell contents at the native shell commit point. @param box - Previously edited cell. @param cursor - Native cursor at commit. @returns Nothing. */
export function ChkBoxNumFormat(box: SwTableBox, cursor: SwUndoCursorState): void {
  const doc = box.GetFrameFormat().GetDoc();
  const formatter = doc.GetNumberFormatter();
  const original = box.GetFrameFormat();
  const attrs = original.GetAttrSet();
  const initial = attrs.GetItemIfSet(RES_BOXATR_FORMAT, false);
  const key = initial instanceof SwTableBoxNumFormat ? initial.GetValue() : undefined;
  if (key === getSwDefaultTextFormat() || (key !== undefined && formatter.IsTextFormat(key)))
    return;
  const paragraph = FindNumTextNode(box);
  const number = paragraph ? HasNumContent(paragraph, formatter, key ?? 0) : undefined;
  const undo = doc.GetUndoManager();
  const cached = attrs.GetItemIfSet(RES_BOXATR_VALUE, false);
  const table = box.GetSttNd()?.FindTableNode()?.GetTable();
  const formula = attrs.GetItemIfSet(RES_BOXATR_FORMULA, false);
  const empty = paragraph?.GetText() === "";
  if (number && formula && key !== undefined && cached instanceof SwTableBoxValue && paragraph) {
    const output = new OUString();
    try {
      const color: [Color | null] = [null];
      formatter.GetOutputString(cached.GetValue(), key, output, color);
      const previous = box.GetSaveNumFormatColor();
      if (
        text(output) === paragraph.GetText().trim() &&
        (color[0] ? !!previous && color[0].equals(previous) : !previous)
      ) {
        if (table) doc.getIDocumentFieldsAccess().UpdateTableFields(table);
        return;
      }
    } finally {
      output.dispose();
    }
  }
  if (number || initial || cached) {
    undo.StartUndo("Automatic Number Format");
    try {
      const action = undo.DoesUndo() ? new SwUndoTableNumFormat(box, undefined, cursor) : undefined;
      if (action) {
        if (number) action.SetNumFormat(number.key, number.value);
        undo.AddUndoAction(action);
      }
      if (number) {
        const preferences = doc.GetTableConfig();
        let apply = preferences.IsInsTableFormatNum();
        let lock = true;
        let format = number.key;
        if (key !== undefined && !(apply && preferences.IsInsTableChangeNumFormat())) {
          const category = formatter.GetType(number.key);
          apply = category === formatter.GetType(key) || category === SvNumFormatType.NUMBER;
          if (apply) format = key;
          else lock = false;
        }
        const owner = apply ? box.ClaimFrameFormat() : original;
        if (!apply && !empty && key !== undefined) owner.SetFormatAttr(new SwTableBoxNumFormat());
        if (lock) owner.LockModify();
        try {
          owner.ResetFormatAttr(RES_BOXATR_FORMAT, RES_BOXATR_VALUE);
        } finally {
          if (lock) owner.UnlockModify();
        }
        if (apply) {
          const items = new SfxItemSet(doc.GetAttrPool(), [[RES_BOXATR_FORMAT, RES_BOXATR_VALUE]]);
          try {
            items.Put(new SwTableBoxValue(number.value));
            items.Put(new SwTableBoxNumFormat(format));
            owner.SetFormatAttrSet(items);
          } finally {
            items.Dispose();
          }
        }
      } else {
        const owner = box.ClaimFrameFormat();
        const remove = empty ? RES_BOXATR_FORMULA : RES_BOXATR_FORMAT;
        if (!empty) owner.SetFormatAttr(new SwTableBoxNumFormat());
        owner.ResetFormatAttr(remove, RES_BOXATR_VALUE);
      }
      doc.GetDocumentStateManager().SetModified();
    } finally {
      undo.EndUndo();
    }
  }
  if (table) doc.getIDocumentFieldsAccess().UpdateTableFields(table);
}
