/** @fileoverview Original ImpEditEngine paragraph attribute assignment over real item sets and edit undo. */
import { SfxItemSet, SfxItemState } from "../../../svl/source/items/itemset";
import {
  EE_CHAR_END,
  EE_CHAR_LANGUAGE,
  EE_CHAR_LANGUAGE_CJK,
  EE_CHAR_LANGUAGE_CTL,
  EE_CHAR_START,
  EE_ITEMS_START,
  EE_PARA_END,
} from "../../inc/eeitem";
import { SfxPoolItem } from "../../../svl/source/items/poolitem";
import { EditSelection } from "../../inc/EditSelection";
import { FindAttribs, RemoveAttribs as RemoveDocAttribs } from "./editdoc.attributes";
import { EditUndoSetParaAttribs } from "./editundo";
import type { ImpEditEngine } from "./impedit.lifecycle";

/** Original selection attribute reset for the non-undo engine. @param engine - Actual engine. @param selection - Native selection. @param removePara - Clear the paragraph set as well. @param which - Native Which ID, or zero for all. @returns Whether layout was invalidated. */
export function RemoveCharAttribs(
  engine: ImpEditEngine,
  selection: EditSelection,
  removePara: boolean,
  which: number,
): boolean {
  const doc = engine.GetEditDoc();
  selection.Adjust(doc);
  if (engine.IsUndoEnabled() && !engine.IsInUndo() && engine.GetStatus().DoUndoAttribs())
    throw new Error("EditEngine selection attribute undo is not implemented");

  const first = doc.GetPos(selection.Min().GetNode());
  const last = doc.GetPos(selection.Max().GetNode());
  let invalidated = false;
  for (let paragraph = first; paragraph <= last; paragraph++) {
    const node = doc.GetObject(paragraph);
    const portion = engine.GetParaPortions().SafeGetObject(paragraph);
    if (!node || !portion) continue;
    const start = paragraph === first ? selection.Min().GetIndex() : 0;
    const end = paragraph === last ? selection.Max().GetIndex() : node.Len();
    const [, , changed] = RemoveDocAttribs(doc, node, start, end, which);
    if (removePara) engine.SetParaAttribs(paragraph, engine.GetEmptyItemSet());
    else {
      if (!which) {
        const items = new SfxItemSet(node.GetContentAttribs().GetItems());
        try {
          for (let id = EE_CHAR_START; id <= EE_CHAR_END; id++) items.ClearItem(id);
          engine.SetParaAttribs(paragraph, items);
        } finally {
          items.Dispose();
        }
      }
      if (changed) {
        portion.MarkSelectionInvalid(start);
        invalidated = true;
      }
    }
  }
  return invalidated;
}

/** Original paragraph assignment, retaining source item-pool normalization and notification order. @param engine - Actual engine. @param paragraph - Native paragraph index. @param source - Native item set. @returns Nothing. */
export function SetParaAttribs(engine: ImpEditEngine, paragraph: number, source: SfxItemSet): void {
  const document = engine.GetEditDoc();
  const node = document.GetObject(paragraph);
  if (node === null) return;
  const attributes = node.GetContentAttribs().GetItems();
  if (attributes === source) return;
  const status = engine.GetStatus();
  if (engine.IsUndoEnabled() && !engine.IsInUndo() && status.DoUndoAttribs()) {
    if (source.GetPool() !== document.GetItemPool()) {
      const local = new SfxItemSet(engine.GetEmptyItemSet());
      try {
        local.PutSet(source);
        engine.InsertUndo(
          new EditUndoSetParaAttribs(engine.GetEditEnginePtr(), paragraph, attributes, local),
        );
      } finally {
        local.Dispose();
      }
    } else
      engine.InsertUndo(
        new EditUndoSetParaAttribs(engine.GetEditEnginePtr(), paragraph, attributes, source),
      );
  }
  attributes.Set(source);
  const wrongs = node.GetWrongList();
  if (
    wrongs !== null &&
    (source.GetItemState(EE_CHAR_LANGUAGE) === SfxItemState.SET ||
      source.GetItemState(EE_CHAR_LANGUAGE_CJK) === SfxItemState.SET ||
      source.GetItemState(EE_CHAR_LANGUAGE_CTL) === SfxItemState.SET)
  )
    wrongs.ResetInvalidRange(0n, BigInt(node.Len()));
  if (status.UseCharAttribs()) node.CreateDefFont();
  engine.ParaAttribsChanged(node);
}

/** Reads the native EditEngine All attribute set for a selection. @param engine - Actual engine. @param selection - Actual selection. @returns Owned effective item set. */
export function GetAttribs(engine: ImpEditEngine, selection: EditSelection): SfxItemSet {
  const document = engine.GetEditDoc();
  const range = new EditSelection(selection);
  range.Adjust(document);
  const result = new SfxItemSet(engine.GetEmptyItemSet());
  const first = document.GetPos(range.Min().GetNode());
  const last = document.GetPos(range.Max().GetNode());
  for (let index = first; index <= last; index++) {
    const node = document.GetObject(index);
    if (!node) continue;
    const start = index === first ? range.Min().GetIndex() : 0;
    const end = index === last ? range.Max().GetIndex() : node.Len();
    FindAttribs(node, start, end, result);
    for (let which = EE_ITEMS_START; which <= EE_CHAR_END; which++) {
      const state = result.GetItemState(which);
      if (state === SfxItemState.DEFAULT) result.Put(node.GetContentAttribs().GetItem(which));
      else if (
        state === SfxItemState.SET &&
        which <= EE_PARA_END &&
        !SfxPoolItem.areSame(result.Get(which), node.GetContentAttribs().GetItem(which))
      )
        result.InvalidateItem(which);
    }
  }
  for (let which = EE_ITEMS_START; which <= EE_CHAR_END; which++)
    if (result.GetItemState(which) === SfxItemState.DEFAULT)
      result.Put(document.GetItemPool().GetUserOrPoolDefaultItem(which));
  return result;
}
