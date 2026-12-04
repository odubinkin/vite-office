/** @fileoverview Section-bound redline ranges from docredln.cxx. */
import { RedlineType } from "../../../../svx/inc/ctredlin";
import { SwPosition } from "../crsr/pam";
import type { SwNode } from "../docnode/node";
import type { SwSectionNode } from "../docnode/ndsect";
import type { SwTextNode } from "../txtnode/ndtxt";
import { SwRangeRedline } from "./docredln";

/** Native paragraph and UTF-16 coordinate used to build a section-local bound. */
interface ContentBound {
  node: SwTextNode;
  offset: number;
}
/** One text interval whose endpoints belong to the same section. */
interface ContentRange {
  start: ContentBound;
  end: ContentBound;
}

/** Partitions live text at the actual matching section boundaries. @param start - Leading native position. @param end - Trailing native position. @param stopAtTable - Keep table changes under the original table owner. @returns Nonempty text ranges or undefined for an excluded table crossing. */
export function GetAllValidSectionRedlineRanges(
  start: SwPosition,
  end: SwPosition,
  stopAtTable = false,
): ContentRange[] | undefined {
  const nodes = start.GetNode().GetNodes();
  const ranges: ContentRange[] = [];
  let current: ContentRange | undefined;
  for (let index = start.GetNodeIndex(); index <= end.GetNodeIndex(); ++index) {
    const node = nodes.at(index);
    if (stopAtTable && node.FindTableNode()) return undefined;
    const text = node.GetTextNode();
    if (!text) continue;
    const first = node === start.GetNode() ? start.GetContentIndex() : 0;
    const last = node === end.GetNode() ? end.GetContentIndex() : text.Len();
    if (current && current.start.node.StartOfSectionNode() === text.StartOfSectionNode()) {
      current.end = { node: text, offset: last };
    } else {
      current = { start: { node: text, offset: first }, end: { node: text, offset: last } };
      ranges.push(current);
    }
  }
  return ranges.filter(
    /** Native subranges have distinct endpoints. @param range - Range in one section. @returns Whether the range carries content or a paragraph boundary. */ (
      range,
    ) => range.start.node !== range.end.node || range.start.offset < range.end.offset,
  );
}

/** Re-inserts affected redlines as valid ranges after creating a named section over existing text. @param section - Newly attached section. @returns Nothing. */
export function ReinsertSectionRedlines(section: SwSectionNode): void {
  const table = section.GetDoc().GetIDocumentRedlineAccess().GetRedlineTable();
  const first = section.GetIndex();
  const last = section.EndOfSectionIndex();
  for (const change of [...table.entries()]) {
    if (!change.HasMark() || change.GetContentIdx() || change.IsDeleteLastPara()) continue;
    const [start, end] = change.StartEnd();
    const startInside = first < start.GetNodeIndex() && start.GetNodeIndex() < last;
    const endInside = first < end.GetNodeIndex() && end.GetNodeIndex() < last;
    if (startInside === endInside) continue;
    const ranges = GetAllValidSectionRedlineRanges(start, end, true);
    // A standalone paragraph marker keeps its positions on either side of the new section.
    const retained = ranges?.[0];
    if (!ranges || !retained) continue;
    table.Remove(change);
    start.Assign(retained.start.node, retained.start.offset);
    end.Assign(retained.end.node, retained.end.offset);
    table.Insert(change);
    for (const range of ranges.slice(1)) {
      const left = new SwPosition(range.start.node, range.start.offset, "redline", "before");
      const right = new SwPosition(range.end.node, range.end.offset, "redline", "before");
      try {
        table.Insert(new SwRangeRedline(change.GetRedlineData().Clone(), right, left));
      } finally {
        right.Dispose();
        left.Dispose();
      }
    }
  }
}

/** Native InsertSwSection ends its tracked range at the node after the end sentinel. @param section - Inserted named section. @returns First following node in the containing story. */
export function GetSectionRedlineEnd(section: SwSectionNode): SwNode {
  return section.GetNodes().at(section.EndOfSectionIndex() + 1);
}

/** Identifies a full named section insertion from its native boundary nodes. @param change - Live tracked range. @returns Original inserted section when completely covered. */
export function GetInsertedRedlineSection(change: SwRangeRedline): SwSectionNode | undefined {
  if (
    change.GetRedlineData().GetType() !== RedlineType.Insert ||
    change.GetContentIdx() ||
    !change.HasMark()
  )
    return undefined;
  const [start, end] = change.StartEnd();
  const section = start.GetNode().GetSectionNode();
  if (!section || end.GetContentIndex() !== 0) return undefined;
  return end.GetNode() === GetSectionRedlineEnd(section) ||
    end.GetNode() === section.EndOfSectionNode()
    ? section
    : undefined;
}
