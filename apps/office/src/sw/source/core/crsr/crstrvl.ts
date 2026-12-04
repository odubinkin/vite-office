/** @fileoverview Index marker travel from the native Writer cursor shell. */
import type { SwPosition } from "./pam";
import { GetTOXMarkContents, type SwTOXMarkContent } from "../doc/doctxm";
import type { SwNode } from "../docnode/node";

/** Projects a position inside a fly to the anchor used by native document-order navigation. @param node - Actual position owner. @param offset - Actual content offset. @returns Effective sort position. */
export function GetTOXBodyPosition(node: SwNode, offset: number): readonly [number, number] {
  const anchor =
    node.GetIndex() <= node.GetDoc().GetNodes().GetEndOfExtras().GetIndex()
      ? node.GetFlyFormat()?.GetAnchor().GetContentAnchor()
      : undefined;
  return [anchor?.GetNode().GetIndex() ?? node.GetIndex(), anchor?.GetContentIndex() ?? offset];
}

/** Orders native TOX marks by body position, preserving model order for a shared anchor. @param first - First position. @param second - Second position. @returns Position order. */
export function CompareTOXBodyPositions(
  first: readonly [number, number],
  second: readonly [number, number],
): number {
  return first[0] - second[0] || first[1] - second[1];
}

/** Locates a preceding or following visible index mark, wrapping at the document boundary. @param point - Original cursor position. @param forward - True for next. @returns Attached mark at the destination. */
export function FindDirectionalTOXMark(
  point: SwPosition,
  forward: boolean,
): SwTOXMarkContent | undefined {
  const position = GetTOXBodyPosition(point.GetNode(), point.GetContentIndex());
  const direction = forward ? 1 : -1;
  /** Holds the original destination and its body-projected position for comparison. */
  type Candidate = { entry: SwTOXMarkContent; position: readonly [number, number] };
  let nearest: Candidate | undefined;
  let first: Candidate | undefined;
  for (const entry of GetTOXMarkContents(point.GetNode().GetDoc())) {
    if (entry.node.IsInHiddenSection()) continue;
    const candidate = GetTOXBodyPosition(entry.node, entry.offset);
    if (!first || direction * CompareTOXBodyPositions(candidate, first.position) < 0)
      first = { entry, position: candidate };
    if (direction * CompareTOXBodyPositions(candidate, position) <= 0) continue;
    if (!nearest || direction * CompareTOXBodyPositions(candidate, nearest.position) < 0)
      nearest = { entry, position: candidate };
  }
  return (nearest ?? first)?.entry;
}
