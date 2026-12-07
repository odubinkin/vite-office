/** @fileoverview The native frame editing shell's caption insertion from fews.cxx. */
import { SfxBoolItem } from "../../../../svl/source/items/cenumitm";
import { SfxItemSet } from "../../../../svl/source/items/itemset";
import { SwFormatFlySplit } from "../../../inc/formatflysplit";
import { RES_FLY_SPLIT, RES_KEEP } from "../../../inc/hintids";
import { SetFlyFrameAttr } from "../doc/docfly";
import type { SwLabelOptions } from "../doc/doclay";
import type { SwNode, SwTableNode } from "../docnode/node";
import type { SwFlyFrameFormat } from "../layout/atrfrm";
import { CollectSplitFlyTables } from "../layout/flycnt";
import { SwUndoInsertLabel, SwUndoInsertObjectLabel } from "../undo/unins";
import type { SwFEShell } from "./fetab";

/** Native section boundary and object owner passed to the shell's label operation. */
export type SwLabelTarget = Readonly<{
  start: SwNode;
  table?: SwTableNode;
  graphic?: SwFlyFrameFormat;
}>;

/** Applies one caption as an original shell undo group. @param shell - Editing shell. @param owner - Captured label owner. @param options - Accepted caption. @returns Nothing. */
export function InsertLabel(shell: SwFEShell, owner: SwLabelTarget, options: SwLabelOptions): void {
  const doc = shell.GetDoc();
  const undo = doc.GetUndoManager();
  const before = shell.CaptureCursorState();
  undo.StartUndo("Insert Caption");
  try {
    if (owner.graphic) {
      const action = new SwUndoInsertObjectLabel(owner.graphic, options, before);
      undo.AddUndoAction(action);
      shell.SelectFlyFrame(action.GetFormat());
      return;
    }

    const wrapper = owner.table?.GetFlyFormat();
    const split =
      wrapper?.GetFlySplit().GetValue() &&
      CollectSplitFlyTables(doc).find(
        /** Identifies the same table participant as native FindFlyFrame. @param fly - Represented split fly. @returns Whether it owns this table. */
        (fly) => fly.format === wrapper && fly.table === owner.table,
      );
    if (split) {
      const items = new SfxItemSet(doc.GetAttrPool(), [[RES_FLY_SPLIT, RES_FLY_SPLIT]]);
      try {
        items.Put(new SwFormatFlySplit(false), true);
        SetFlyFrameAttr(split.format, items);
      } finally {
        items.Dispose();
      }
    }

    const start = owner.start;
    const boundary = doc
      .GetNodes()
      .at(
        options.before
          ? start.GetIndex() + (owner.table ? 0 : 1)
          : start.EndOfSectionIndex() + (owner.table ? 1 : 0),
      );
    const table = options.before ? undefined : owner.table;
    const tableFormat = table?.GetTable().GetFrameFormat();
    const keep = tableFormat?.GetAttrSet().Get(RES_KEEP);
    const changesKeep = keep instanceof SfxBoolItem && !keep.GetValue();
    const format = changesKeep ? tableFormat : undefined;
    undo.AddUndoAction(
      new SwUndoInsertLabel(
        doc,
        boundary,
        options,
        Boolean(owner.table && options.before),
        before,
        changesKeep ? table : undefined,
        format?.GetAttrSet().GetItemIfSet(RES_KEEP, false)?.Clone() ?? undefined,
      ),
    );
    format?.SetFormatAttr(new SfxBoolItem(RES_KEEP, true));
  } finally {
    undo.EndUndo();
    before.pendingCharacterItems.Dispose();
  }
}
