/** @fileoverview Resolves Writer section insertion boundaries and complete nested regions. */
import type { SwPaM } from "../crsr/pam";
import type { SwTextNode } from "../txtnode/ndtxt";
import { SwEndNode, SwStartNode, type SwNode } from "./node";

/** An insertion range whose boundary blocks fit in a single section or story. */
export interface SectionInsertionRange {
  readonly start: SwTextNode;
  readonly end: SwTextNode;
  readonly startOffset: number;
  readonly endOffset: number;
  readonly first: SwNode;
  readonly last?: SwNode;
}

/** Computes the native enclosing range when the selection takes entire sections. @param cursor - Original Writer selection or point. @returns Admitted range or undefined for an overlap. */
export function IsInsRegionAvailable(cursor: SwPaM): SectionInsertionRange | undefined {
  if (cursor.GetNext() !== cursor) return undefined;
  const start = cursor.Start().GetNode().GetTextNode();
  const end = cursor.End().GetNode().GetTextNode();
  if (!start || !end) return undefined;
  const startOffset = cursor.Start().GetContentIndex();
  const endOffset = cursor.End().GetContentIndex();
  const range = { start, end, startOffset, endOffset };
  const nodes = start.GetNodes();
  if (!cursor.HasMark() || (start === end && startOffset === endOffset)) {
    let first: SwNode = start;
    if (!startOffset) {
      for (
        let previous = nodes.at(first.GetIndex() - 1);
        previous.GetSectionNode();
        previous = nodes.at(first.GetIndex() - 1)
      )
        first = previous;
    } else if (startOffset === start.Len()) {
      first = nodes.at(start.GetIndex() + 1);
      while (first instanceof SwEndNode && first.StartOfSectionNode().GetSectionNode())
        first = nodes.at(first.GetIndex() + 1);
    }
    return { ...range, first };
  }

  const owners = new Set<SwStartNode>();
  for (let owner = start.StartOfSectionNode(); ; owner = owner.StartOfSectionNode()) {
    owners.add(owner);
    if (!owner.GetSectionNode()) break;
  }
  let parent = end.StartOfSectionNode();
  while (!owners.has(parent)) {
    if (!parent.GetSectionNode()) return undefined;
    parent = parent.StartOfSectionNode();
  }
  let first: SwNode = start;
  while (first.StartOfSectionNode() !== parent) {
    const section = first.StartOfSectionNode();
    if (startOffset || first.GetIndex() !== section.GetIndex() + 1) return undefined;
    first = section;
  }
  let last: SwNode = end;
  while (last.StartOfSectionNode() !== parent) {
    const section = last.StartOfSectionNode();
    const lastIndex = last instanceof SwStartNode ? last.EndOfSectionIndex() : last.GetIndex();
    if (endOffset !== end.Len() || lastIndex !== section.EndOfSectionIndex() - 1) return undefined;
    last = section;
  }
  return { ...range, first, last };
}
