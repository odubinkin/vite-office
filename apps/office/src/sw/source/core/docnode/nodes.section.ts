/** @fileoverview Native section-parent repair from nodes.cxx. */
import { SwNodeIndex } from "../crsr/pam";
import type { SwSectionNode } from "./ndsect";
import type { SwNodes } from "./nodes";
import { SwEndNode, SwStartNode, type SwNode } from "./node";

/** Original shared forward stack walk repairs parents and matching ends until the stack empties at/beyond the supplied boundary, not merely until that index. @param start - Actual starting section index. @param end - Actual lower completion boundary. @returns Nothing. */
export function SectionUpDown(start: SwNodeIndex, end: SwNodeIndex): void {
  const first = start.GetNode();
  if (!(first instanceof SwStartNode)) throw new Error("assert(SectionUpDown section start)");
  const stack: SwStartNode[] = [first],
    current = new SwNodeIndex(start, 1);
  try {
    for (;;) {
      const node = current.GetNode(),
        parent = stack.at(-1);
      if (!parent) throw new Error("assert(SectionUpDown nonempty start stack)");
      node.SetStartOfSection(parent);
      if (node instanceof SwStartNode) stack.push(node);
      else if (node instanceof SwEndNode) {
        parent.setEndOfSection(node);
        stack.pop();
        if (stack.length !== 0) {
          current.Assign(current, 1);
          continue;
        } else if (current.GetIndex() < end.GetIndex()) stack.unshift(parent.StartOfSectionNode());
        else break;
      }
      current.Assign(current, 1);
    }
  } finally {
    current.Dispose();
  }
}

/** Rebinds section formats after their actual structural parents have changed. @param nodes - Connected node array. @param first - First possibly moved node. @param end - Exclusive structural boundary. @returns Nothing. */
export function ReparentSectionFormats(nodes: SwNodes, first: number, end: number): void {
  for (let index = first; index < end; index++) {
    const section = nodes.at(index).GetSectionNode();
    if (!section) continue;
    const parent = section.StartOfSectionNode().FindSectionNode();
    section
      .GetSection()
      .GetFormat()
      .SetDerivedFrom(parent?.GetSection().GetFormat() ?? section.GetDoc().GetDfltFrameFormat());
  }
}

/** Raises the contents of one named section and deletes its matching boundary pair. @param section - Original connected named section. @returns Whether its boundaries were removed. */
export function SectionUp(section: SwSectionNode): boolean {
  const nodes = section.GetNodes();
  const start = nodes.indexOfOrUndefined(section);
  const endNode = section.EndOfSectionNode();
  if (start === undefined || endNode.StartOfSectionNode() !== section) return false;
  const end = endNode.GetIndex();
  const parent = section.StartOfSectionNode();
  for (let index = start + 1; index < end;) {
    const node = nodes.at(index);
    node.SetStartOfSection(parent);
    index = node instanceof SwStartNode ? node.EndOfSectionIndex() + 1 : index + 1;
  }
  ReparentSectionFormats(nodes, start + 1, end);
  nodes.RemoveNode(start, 1, true);
  nodes.RemoveNode(endNode.GetIndex(), 1, true);
  return true;
}

/** Identifies a named section start or its matching end. @param node - Original node. @returns Named section at the boundary. */
export function GetNamedSectionBoundary(node: SwNode): SwSectionNode | null {
  return (node instanceof SwEndNode ? node.StartOfSectionNode() : node).GetSectionNode();
}

/** Original interval of nodes removed by a section-spanning deletion. */
export interface SwDeletedNodeRange {
  readonly index: number;
  readonly nodes: readonly SwNode[];
}

/** Finds complete named sections and selected content while preserving the start/end pairs of surviving sections. @param first - Leading selected paragraph. @param last - Trailing selected paragraph. @param joinPrev - Whether the trailing paragraph survives. @returns Disjoint ranges in their original node order, including the consumed paragraph. */
export function GetSectionDeletionRanges(
  first: SwNode,
  last: SwNode,
  joinPrev: boolean,
): SwDeletedNodeRange[] {
  const nodes = first.GetNodes();
  let start = first.GetIndex() + (joinPrev ? 0 : 1);
  let end = last.GetIndex() + (joinPrev ? 0 : 1);
  while (GetNamedSectionBoundary(nodes.at(start - 1))) --start;
  while (GetNamedSectionBoundary(nodes.at(end))) ++end;
  return GetBalancedDeletionRanges(nodes, start, end);
}

/** Finds removable balanced intervals while keeping section boundaries with unselected contents. @param nodes - Native owning array. @param start - First candidate index. @param end - Exclusive candidate limit. @returns Original intervals in document order. */
export function GetBalancedDeletionRanges(
  nodes: SwNodes,
  start: number,
  end: number,
): SwDeletedNodeRange[] {
  const ranges: { index: number; nodes: SwNode[] }[] = [];
  let current: { index: number; nodes: SwNode[] } | undefined;
  for (let index = start; index < end; ++index) {
    const node = nodes.at(index);
    const section = GetNamedSectionBoundary(node);
    if (section && (section.GetIndex() < start || section.EndOfSectionIndex() >= end)) {
      current = undefined;
      continue;
    }
    if (!current) {
      current = { index, nodes: [] };
      ranges.push(current);
    }
    current.nodes.push(node);
  }
  return ranges;
}
