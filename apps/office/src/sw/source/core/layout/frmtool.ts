/** @fileoverview Native registered-frame lookup from frmtool.cxx, without view-position geometry or formatting. */
import { RndStdIds } from "../../../../svx/inc/swframetypes";
import type { SwFormatAnchor } from "../../../inc/fmtanchr";
import {
  IsDestroyFrameAnchoredAtChar,
  IsSelectFrameAnchoredAtPara,
} from "../undo/undobj-fly-anchor";
import { GetRedlineMerge, type MergedPara } from "../text/redlnitr";
import type { SwTextNode } from "../txtnode/ndtxt";
import { SwClient, SwIterator } from "../../../inc/calbck";

import type { SwModify } from "../../../inc/calbck";
import { SwPosition } from "../crsr/pam";
import type { SwTextFrame } from "../text/txtfrm";
import type { SwRootFrame } from "./newfrm";
import { SwFrame, type SwFrameType } from "./wsfrm";
import { SwContentFrame } from "./ssfrm";

/** Finds the first original qualifying master and resolves its original text follow when requested. The native view-position/Calc branch is not represented. @param layout - Optional original layout filter. @param modify - Original registered owner. @param frameType - Native type mask. @param position - Optional original model position. @returns Borrowed original frame or no registered match. */
export function GetFrameOfModify(
  layout: SwRootFrame | undefined,
  modify: SwModify,
  frameType: SwFrameType,
  position?: SwPosition,
): SwFrame | undefined {
  let frame: SwFrame | undefined;
  writerClients0: for (const listener of new SwIterator(SwClient, modify)) {
    if (
      listener instanceof SwFrame &&
      (listener.GetType() & frameType) !== 0 &&
      (layout === undefined || layout === listener.getRootFrame()) &&
      (!(listener instanceof SwContentFrame) || !listener.IsFollow())
    ) {
      frame = listener;
      break writerClients0;
    }
    continue writerClients0;
  }
  return position !== undefined && frame !== undefined && frame.IsTextFrame()
    ? (frame as SwTextFrame).GetFrameAtPos(position)
    : frame;
}

/** Evaluates an anchor against a hidden range using the original deletion boundary rules. @param anchor - Borrowed model position. @param startNode - Model start paragraph. @param startOffset - Start character. @param endNode - Model end paragraph. @param endOffset - End character. @param byParagraph - Whether the anchor is at paragraph. @returns Whether the anchor survives. */
function survivesHiddenRange(
  anchor: SwPosition,
  startNode: SwTextNode,
  startOffset: number,
  endNode: SwTextNode,
  endOffset: number,
  byParagraph = false,
): boolean {
  const start = new SwPosition(startNode, startOffset);
  const end = new SwPosition(endNode, endOffset);
  try {
    return byParagraph
      ? !IsSelectFrameAnchoredAtPara(anchor, start, end)
      : !IsDestroyFrameAnchoredAtChar(anchor, start, end);
  } finally {
    end.Dispose();
    start.Dispose();
  }
}

/** Applies the pinned IsShown rules for the original node's extent range in AppendObjs. @param anchor - Native format anchor. @param node - Original anchor paragraph. @param merge - Current visible paragraph. @returns Whether this native anchor is painted. */
function IsShown(anchor: SwFormatAnchor, node: SwTextNode, merge: MergedPara): boolean {
  const position = anchor.GetContentAnchor();
  if (!position) return false;
  const extents = merge.extents.filter(
    /** Selects this node's consecutive native extents. @param extent - Visible model span. @returns Whether the span has the anchor owner. */
    (extent) => extent.node === node,
  );
  const type = anchor.GetAnchorId();
  if (type === RndStdIds.FLY_AT_PARA) {
    // AppendObjs passes distinct iterator addresses for the first node, even if its range is empty.
    return (
      node === merge.first ||
      extents.length > 0 ||
      survivesHiddenRange(position, merge.first, 0, merge.last, merge.last.Len(), true)
    );
  }
  const offset = anchor.GetAnchorContentOffset();
  if (type === RndStdIds.FLY_AS_CHAR) {
    return extents.some(
      /** The inline marker itself must be covered by a visible span. @param extent - Visible model span. @returns Whether the marker is included. */
      ({ start, end }) => start <= offset && offset < end,
    );
  }
  if (extents.length === 0) {
    return survivesHiddenRange(position, merge.first, 0, merge.last, merge.last.Len());
  }
  for (const [index, extent] of extents.entries()) {
    if (offset < extent.start) return false;
    if (offset <= extent.end) {
      if (extent.start === 0) return true;
      const previous = extents[index - 1];
      return survivesHiddenRange(
        position,
        previous ? node : merge.first,
        previous?.end ?? (node === merge.first ? 0 : merge.first.Len()),
        node,
        extent.start,
      );
    }
    if (index === extents.length - 1) {
      return (
        extent.end === node.Len() ||
        survivesHiddenRange(
          position,
          node,
          extent.end,
          merge.last,
          node === merge.last ? node.Len() : 0,
        )
      );
    }
  }
  return false;
}

/** Resolves the display node and mapped positioning offset of a visible text-bound object. @param anchor - Original stored format anchor. @returns Layout anchor, or absence for a hidden object. */
export function GetLayoutFlyAnchor(
  anchor: SwFormatAnchor,
): { readonly node: SwTextNode; readonly offset: number } | undefined {
  const node = anchor.GetAnchorNode()?.GetTextNode();
  if (!node || node.IsInHiddenSection()) return undefined;
  const merge = GetRedlineMerge(node);
  const offset = anchor.GetAnchorContentOffset();
  if (!merge) return { node, offset };
  if (node !== merge.first && !merge.nonFirstNodes.has(node)) return undefined;
  if (!IsShown(anchor, node, merge)) return undefined;
  return { node: merge.first, offset: merge.MapModelToView(node, offset) };
}
