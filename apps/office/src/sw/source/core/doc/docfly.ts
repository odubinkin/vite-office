/** @fileoverview Enumerates the original connected text and graphic fly formats from docfly.cxx. */
import type { SfxItemSet } from "../../../../svl/source/items/itemset";
import { ApplyFlyFrameAnchor } from "./docfly-anchor";
import { SwFormatAnchor } from "../../../inc/fmtanchr";
import { RES_ANCHOR } from "../../../inc/hintids";
import { SwUndoFormatAttrHelper } from "../undo/unattr";
import type { SwDoc } from "./doc";
import { SwFlyFrameFormat } from "../layout/atrfrm";
import type { SwNode, SwStartNode } from "../docnode/node";
import { RndStdIds } from "../../../../svx/inc/swframetypes";

/** Represents the native FlyCntType branches with implemented document and layout owners. */
export type SwNavigatorFlyType = "frame" | "graphic";

/** Native fly content and its native anchor, available independently of the browser paint. */
export interface SwNavigatorFly {
  readonly format: SwFlyFrameFormat;
  readonly type: SwNavigatorFlyType;
  readonly anchor: SwNode | null;
  readonly section: SwStartNode;
}

/** Enumerates connected represented fly formats, classifying graphic content from its section. @param document - Native document. @returns Original fly owners. */
export function GetFlyFrameFormats(document: SwDoc): SwNavigatorFly[] {
  const result: SwNavigatorFly[] = [];
  const nodes = document.GetNodes();
  for (const format of document.GetSpzFrameFormats()) {
    if (!(format instanceof SwFlyFrameFormat)) continue;
    const item = format.GetAnchor();
    const anchor = item.GetAnchorNode();
    const start = format.GetContent().GetContentIdx()?.GetNode();
    if (
      (anchor
        ? !anchor.IsTextNode() &&
          (item.GetAnchorId() !== RndStdIds.FLY_AT_FLY || anchor.FindFlyStartNode() !== anchor)
        : item.GetAnchorId() !== RndStdIds.FLY_AT_PAGE || !item.GetPageNum()) ||
      !start?.IsStartNode() ||
      nodes.indexOfOrUndefined(start) === undefined
    )
      continue;
    const first = nodes.at(start.GetIndex() + 1);
    const graphic = first.GetGrfNode();
    if (first === start.EndOfSectionNode() || (!anchor && graphic)) continue;
    result.push({ format, type: graphic ? "graphic" : "frame", anchor, section: start });
  }
  return result;
}

/** Applies the Navigator's unique-name admission before the registered native fly rename. @param format - Connected fly format. @param name - Proposed label. @returns Whether the document changed. */
export function RenameFlyFormat(format: SwFlyFrameFormat, name: string): boolean {
  const document = format.GetDoc();
  const formats = document.GetSpzFrameFormats();
  if (
    !name ||
    name === format.GetName() ||
    !formats.IsAlive(format) ||
    formats.FindFormatByName(name)
  )
    return false;
  return document.RunModelTransaction(
    /** Broadcasts the native registered filename and marks the document modified. @returns Whether changed. */
    () => {
      format.SetFormatName(name, true);
      document.NotifyModelChange({ kind: "document-modified", modified: true });
      return true;
    },
  );
}

/** Applies the original text fly naming rule, with an automatic name for empty or occupied input. @param format - Selected text fly. @param name - Authored name. @returns Whether the name changed. */
export function SetFlyName(format: SwFlyFrameFormat, name: string): boolean {
  if (name === format.GetName()) return false;
  const document = format.GetDoc();
  const actual =
    !name || document.GetSpzFrameFormats().FindFormatByName(name)
      ? document.GetUniqueFrameName()
      : name;
  return RenameFlyFormat(format, actual);
}

/** Applies admitted native fly frame items and captures the original format notification for history. @param format - Selected fly. @param items - Native frame attribute items. @returns Whether the format changed. */
export function SetFlyFrameAttr(format: SwFlyFrameFormat, items: SfxItemSet): boolean {
  const document = format.GetDoc();
  const undo = document.GetUndoManager();
  const helper = undo.DoesUndo() ? new SwUndoFormatAttrHelper(format) : undefined;
  try {
    const anchor = items.GetItemIfSet(RES_ANCHOR, false);
    if (anchor instanceof SwFormatAnchor && !anchor.equals(format.GetAnchor())) {
      const delta = items.Clone();
      const next = anchor.Clone();
      try {
        delta.ClearItem(RES_ANCHOR);
        if (!ApplyFlyFrameAnchor(format, next, delta)) return false;
      } finally {
        delta.Dispose();
        next.Dispose();
      }
    } else if (!format.SetFormatAttrSet(items)) return false;
    const action = helper?.ReleaseUndo();
    if (action) undo.AddUndoAction(action);
    const anchorNode = format.GetAnchor().GetAnchorNode();
    if (anchorNode)
      document.NotifyModelChange({
        kind: "node-content-changed",
        nodeIndex: anchorNode.GetIndex(),
      });
    return true;
  } finally {
    helper?.Dispose();
  }
}
