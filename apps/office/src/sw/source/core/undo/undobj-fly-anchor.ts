/** @fileoverview Default floating-anchor selection bounds from undobj.cxx. */
import { SwNodeIndex, type SwPosition } from "../crsr/pam";
import { goNext, goPrevious } from "../docnode/nodes.navigation";

/** Tests the first content boundary of the anchor's native section. @param position - Native anchor or range endpoint. @returns Whether at the section start. */
function IsAtStartOfSection(position: SwPosition): boolean {
  if (position.GetContentIndex() !== 0) return false;
  const node = position.GetNode();
  const boundary = new SwNodeIndex(node.StartOfSectionNode());
  try {
    return goNext(boundary) === node;
  } finally {
    boundary.Dispose();
  }
}

/** Tests the final content boundary of the anchor's native section. @param position - Native anchor or range endpoint. @returns Whether at the section end. */
function IsAtEndOfSection(position: SwPosition): boolean {
  const node = position.GetNode();
  const boundary = new SwNodeIndex(node.EndOfSectionNode());
  try {
    const last = goPrevious(boundary, false);
    return (
      last === node &&
      (position.GetContentIndex() === last.Len() || !position.nContent.GetContentNode())
    );
  } finally {
    boundary.Dispose();
  }
}

/** Identifies complete section coverage in the default floating-anchor deletion path. @param start - Start endpoint. @param end - End endpoint. @returns Whether both section boundaries are covered. */
function IsFullAnchorSection(start: SwPosition, end: SwPosition): boolean {
  return (
    (start.GetNode().IsStartNode() || IsAtStartOfSection(start)) &&
    (end.GetNode().IsEndNode() || IsAtEndOfSection(end))
  );
}

/** Distinguishes adjacent paragraph joining from a selection spanning text. @param start - Start endpoint. @param end - End endpoint. @returns Whether deletion exceeds an adjacent paragraph break. */
function IsNotBackspaceHeuristic(start: SwPosition, end: SwPosition): boolean {
  return (
    start.GetNodeIndex() + 1 !== end.GetNodeIndex() ||
    end.GetContentIndex() !== 0 ||
    start.GetContentIndex() !== start.GetNode().GetTextNode()?.Len()
  );
}

/** Applies native selection boundaries for a floating anchor without custom deletion flags. @param anchor - Original model anchor. @param start - Start endpoint. @param end - End endpoint. @param byParagraph - Compares nodes for a paragraph anchor. @returns Whether the covered anchor belongs to the deletion. */
function IsFrameAnchorInRange(
  anchor: SwPosition,
  start: SwPosition,
  end: SwPosition,
  byParagraph: boolean,
): boolean {
  const first = start.GetNode(),
    last = end.GetNode();
  const left = byParagraph ? anchor.GetNodeIndex() - start.GetNodeIndex() : anchor.compare(start);
  const right = byParagraph ? end.GetNodeIndex() - anchor.GetNodeIndex() : end.compare(anchor);
  if (left < 0 || right < 0) return false;
  if (left > 0 && right > 0) return true;
  const fullSection = IsFullAnchorSection(start, end);
  const multiple = first !== last && IsNotBackspaceHeuristic(start, end);
  return (
    (left > 0 || fullSection || (multiple && start.GetContentIndex() === 0)) &&
    (right > 0 || fullSection || (multiple && end.GetContentIndex() === last.GetTextNode()?.Len()))
  );
}

/** Tests deletion of a character-anchored frame using the native default flags. @param anchor - Original character anchor. @param start - Start endpoint. @param end - End endpoint. @returns Whether covered. */
export function IsDestroyFrameAnchoredAtChar(
  anchor: SwPosition,
  start: SwPosition,
  end: SwPosition,
): boolean {
  return IsFrameAnchorInRange(anchor, start, end, false);
}

/** Tests deletion of a paragraph-anchored frame using the native default flags. @param anchor - Original paragraph anchor. @param start - Start endpoint. @param end - End endpoint. @returns Whether covered. */
export function IsSelectFrameAnchoredAtPara(
  anchor: SwPosition,
  start: SwPosition,
  end: SwPosition,
): boolean {
  return IsFrameAnchorInRange(anchor, start, end, true);
}
