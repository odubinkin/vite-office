/** @fileoverview Connects the native Writer table background item ranges and frame attribute owners. */
import { SvxBrushItem } from "../../../../editeng/source/items/frmitems.brush";
import type { SfxItemSet } from "../../../../svl/source/items/itemset";
import { SfxUInt16Item } from "../../../../svl/source/items/intitem";
import {
  SID_ATTR_BRUSH_ROW,
  SID_ATTR_BRUSH_TABLE,
  SID_BACKGRND_DESTINATION,
} from "../../../../svx/inc/svxids";
import { RES_BACKGROUND } from "../../../inc/hintids";
import {
  GetSwBoxBackground,
  GetSwRowBackground,
  SetSwRowBackground,
} from "../../core/docnode/ndtbl1";
import type { SwFEShell } from "../../core/frmedt/fetab";
import type { SwUndoCursorState } from "../../core/undo/undobj";

/** Native brush items for the Cell, Row and Table choices in the Background page. */
export const tableBackgroundItems = [
  RES_BACKGROUND,
  SID_ATTR_BRUSH_ROW,
  SID_ATTR_BRUSH_TABLE,
] as const;

/** Captures backgrounds over the original selection before temporary whole-table border selection. @param shell - Active frame-editing shell. @param items - Native table property input. @param destination - User's previously accepted target. @returns Nothing. */
export function GetTableBackgroundItems(
  shell: SwFEShell,
  items: SfxItemSet,
  destination: number,
): void {
  const table = shell.IsCursorInTable()?.GetTable();
  if (!table) return;
  items.MergeRange(SID_BACKGRND_DESTINATION, SID_BACKGRND_DESTINATION);
  items.Put(new SfxUInt16Item(SID_BACKGRND_DESTINATION, destination));
  const cursor = shell.getShellCursor();
  const cell = GetSwBoxBackground(cursor);
  const row = GetSwRowBackground(cursor);
  const tableBrush = table.GetFrameFormat().GetAttrSet().Get(RES_BACKGROUND) as SvxBrushItem;
  for (const [which, brush] of [
    [RES_BACKGROUND, cell.common ? cell.item : undefined],
    [SID_ATTR_BRUSH_ROW, row],
    [SID_ATTR_BRUSH_TABLE, tableBrush],
  ] as const) {
    items.MergeRange(which, which);
    if (!brush) {
      items.InvalidateItem(which);
      continue;
    }
    const copy = new SvxBrushItem(brush);
    copy.SetWhich(which);
    try {
      items.Put(copy);
    } finally {
      copy.Dispose();
    }
  }
  cell.item.Dispose();
  row?.Dispose();
}

/** Applies backgrounds to the current selection before borders temporarily expand it. @param shell - Active frame-editing shell. @param items - Accepted native property items. @param before - Original selection for undo. @returns Nothing. */
export function SetTableBackgroundItems(
  shell: SwFEShell,
  items: SfxItemSet,
  before: SwUndoCursorState,
): void {
  if (
    shell.GetViewOptions().IsReadonly() ||
    shell.HasReadonlySel() ||
    shell.HasReadonlyTableSelection()
  )
    return;
  const doc = shell.GetDoc();
  const cursor = shell.getShellCursor();
  for (const which of tableBackgroundItems) {
    const input = items.GetItemIfSet(which, false);
    if (!(input instanceof SvxBrushItem)) continue;
    const brush = new SvxBrushItem(input);
    brush.SetWhich(RES_BACKGROUND);
    try {
      if (which === RES_BACKGROUND) doc.SetBoxAttr(cursor, brush, before);
      else if (which === SID_ATTR_BRUSH_ROW) SetSwRowBackground(doc, cursor, brush, before);
      else {
        const set = items.Clone(false);
        try {
          set.MergeRange(RES_BACKGROUND, RES_BACKGROUND);
          set.Put(brush);
          shell.SetTableAttr(set);
        } finally {
          set.Dispose();
        }
      }
    } finally {
      brush.Dispose();
    }
  }
}
