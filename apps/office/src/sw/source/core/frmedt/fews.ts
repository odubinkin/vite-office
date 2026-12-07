/** @fileoverview The native frame editing shell's caption insertion and graphic bounds from fews.cxx. */
import { SvxBoxItemLine } from "../../../../editeng/source/items/frmitems";
import { RndStdIds } from "../../../../svx/inc/swframetypes";
import { Size } from "../../../../tools/inc/gen";
import { SfxBoolItem } from "../../../../svl/source/items/cenumitm";
import { SfxItemSet } from "../../../../svl/source/items/itemset";
import { SwFormatFlySplit } from "../../../inc/formatflysplit";
import { RES_FLY_SPLIT, RES_KEEP } from "../../../inc/hintids";
import { SetFlyFrameAttr } from "../doc/docfly";
import type { SwLabelOptions } from "../doc/doclay";
import type { SwNode, SwTableNode } from "../docnode/node";
import type { SwFlyFrameFormat } from "../layout/atrfrm";
import { CalcFlyRelativeSize, type SwFlyPrintExtent } from "../layout/fly";
import { formatPageBodyGeometry, type WriterPageDescriptorValue } from "../layout/pagedesc";
import { SwTabFrame } from "../layout/tabfrm";
import type { SwPageFrame } from "../layout/newfrm";
import { CollectSplitFlyTables } from "../layout/flycnt";
import { SwUndoInsertLabel, SwUndoInsertObjectLabel } from "../undo/unins";
import type { SwFEShell } from "./fetab";

/** Resolves the represented upper print area from its Writer page, fly and table owners. @param node - Anchor or enclosing table section. @param page - Physical page geometry. @param formatted - Available physical page. @returns Native print extent in twips. */
function GetAnchorUpperPrintExtent(
  node: SwNode,
  page: WriterPageDescriptorValue,
  formatted: SwPageFrame | undefined,
): SwFlyPrintExtent {
  const box = node.GetTableBox();
  if (box) {
    const tableNode = box.GetSttNd()?.FindTableNode();
    if (tableNode) {
      const table = tableNode.GetTable();
      const upper = GetAnchorUpperPrintExtent(tableNode.StartOfSectionNode(), page, formatted);
      const live = formatted?.tableFrames.find(
        /** Finds the live layout for the anchor's original table. @param fragment - Physical table fragment. @returns Whether it represents this table. */
        (fragment) => fragment.table === table,
      )?.nativeFrame;
      const frame = live ?? new SwTabFrame(table);
      try {
        const border = box.GetFrameFormat().GetBox();
        return {
          width:
            frame.GetBoxPrintWidth(box, upper.width) -
            border.CalcLineSpace(SvxBoxItemLine.LEFT, true) -
            border.CalcLineSpace(SvxBoxItemLine.RIGHT, true),
          height: upper.height,
        };
      } finally {
        if (!live) frame.DestroyImpl();
      }
    }
  }
  const body = {
    width: page.width - page.leftMargin - page.rightMargin,
    height: page.height - page.topMargin - page.bottomMargin,
  };
  const fly = node.GetFlyFormat();
  if (!fly) return body;
  const size = CalcFlyRelativeSize(fly.GetFrameSize(), body, page);
  const border = fly.GetBox();
  return {
    width:
      size.width -
      border.CalcLineSpace(SvxBoxItemLine.LEFT, true) -
      border.CalcLineSpace(SvxBoxItemLine.RIGHT, true),
    height:
      size.height -
      border.CalcLineSpace(SvxBoxItemLine.TOP, true) -
      border.CalcLineSpace(SvxBoxItemLine.BOTTOM, true),
  };
}

/** Reads the anchor's print extent, applying CalcBoundRect on the writing mode's block axis. @param shell - Original frame editing shell. @param format - Newly anchored graphic fly. @returns Default graphic bounds in twips. */
export function GetGraphicDefaultSize(shell: SwFEShell, format: SwFlyFrameFormat): Size {
  const anchor = format.GetAnchor();
  const position = anchor.GetContentAnchor();
  const node = position?.GetNode().GetTextNode();
  if (!node || !position) return new Size();
  const layout = shell.GetLayout();
  const formatted =
    layout.GetFormattedPages()[layout.FindPageIndexAt(node, position.GetContentIndex())];
  const page =
    formatted?.descriptor ?? formatPageBodyGeometry(shell.GetCurPageDesc(), shell.GetDoc());
  const textFrame = layout.GetCursorTextFrame(node)?.GetFrameAtPos(position);
  const upperFrame = textFrame?.GetUpper();
  const anchorPrint = textFrame?.getFramePrintArea();
  const upperPrint = upperFrame?.getFramePrintArea();
  const print = anchorPrint?.HasArea() ? anchorPrint : upperPrint;
  const upper = GetAnchorUpperPrintExtent(node, page, formatted);
  const width = print?.HasArea() ? print.Width() : upper.width;
  const height = print?.HasArea() ? print.Height() : upper.height;
  const vertical = textFrame?.IsVertical() ?? false;
  const inline = anchor.GetAnchorId() === RndStdIds.FLY_AS_CHAR;
  if (!inline)
    return new Size(
      Math.max(0, Math.trunc(vertical ? page.width : width)),
      Math.max(0, Math.trunc(vertical ? height : page.height)),
    );
  const block = upperPrint?.HasArea()
    ? vertical
      ? upperPrint.Width()
      : upperPrint.Height()
    : vertical
      ? upper.width
      : upper.height;
  return new Size(
    Math.max(0, Math.trunc(vertical ? (block * 9) / 10 : width)),
    Math.max(0, Math.trunc(vertical ? height : (block * 9) / 10)),
  );
}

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
