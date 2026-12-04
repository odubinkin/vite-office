/** @fileoverview Section-bound redline ranges from docredln.cxx. */
import { RedlineType } from "../../../../svx/inc/ctredlin";
import { SwPosition } from "../crsr/pam";
import { SwStartNode, type SwNode, type SwTableNode } from "../docnode/node";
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

/** Partitions an invalid redline using each native section end and the clipped last content position. @param start - Leading native position. @param end - Trailing native position. @returns Valid ranges for text, named sections, and tables. */
export function GetAllValidRedlineRanges(start: SwPosition, end: SwPosition): ContentRange[] {
  const nodes = start.GetNode().GetNodes();
  const limit = end.GetNodeIndex();
  const ranges: ContentRange[] = [];
  for (let index = start.GetNodeIndex(); index <= limit;) {
    const first = nodes.at(index).GetTextNode();
    if (!first) {
      ++index;
      continue;
    }
    const from = first === start.GetNode() ? start.GetContentIndex() : 0;
    let lastIndex = first.EndOfSectionIndex() - 1;
    while (lastIndex > index && !nodes.at(lastIndex).GetTextNode()) --lastIndex;
    let atParagraphStart = false;
    if (!first.FindTableNode()) {
      // i60396: an outside range cannot end inside the section's final table.
      for (
        let table = nodes.at(lastIndex).FindTableNode();
        table;
        table = nodes.at(lastIndex).FindTableNode()
      ) {
        lastIndex = table.GetIndex() - 1;
        while (lastIndex > index && !nodes.at(lastIndex).GetTextNode()) --lastIndex;
        atParagraphStart = true;
      }
    }
    if (lastIndex > limit) {
      lastIndex = FindClippedSectionEnd(first, limit);
      atParagraphStart = false;
    }
    const last = nodes.at(lastIndex).GetTextNode();
    if (last && first.StartOfSectionNode() === last.StartOfSectionNode()) {
      const to = atParagraphStart ? 0 : last === end.GetNode() ? end.GetContentIndex() : last.Len();
      if (first !== last || from !== to) {
        const leading = { node: first, offset: from };
        const trailing = { node: last, offset: to };
        ranges.push(
          first === last && to < from
            ? { start: trailing, end: leading }
            : { start: leading, end: trailing },
        );
      }
    }
    index = lastIndex + 1;
  }
  return ranges;
}

/** Walks to the clipped section end while jumping over complete nested sections. @param start - Original leading paragraph. @param limit - Node carrying the trailing bound. @returns Last content node reached by the native walk. */
function FindClippedSectionEnd(start: SwTextNode, limit: number): number {
  const nodes = start.GetNodes();
  let index = start.GetIndex();
  let last = index;
  while (index < limit) {
    const node = nodes.at(index);
    if (node instanceof SwStartNode) {
      const end = node.EndOfSectionIndex();
      if (end >= limit) break;
      index = end + 1;
      continue;
    }
    if (node.GetTextNode()) last = index;
    ++index;
  }
  if (index === limit && nodes.at(limit).GetTextNode()) return limit;
  return last;
}

/** Projects surviving live text into section-local fragments following a node move. @param start - Leading native position. @param end - Trailing native position. @param stopAtTable - Keep table changes under the original table owner. @returns Nonempty text ranges or undefined for an excluded table crossing. */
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

/** Identifies a complete structural table change rather than individual cell or row changes. @param change - Native redline. @returns Covered table when both structural boundaries are present. */
export function GetWholeTableRedline(change: SwRangeRedline): SwTableNode | undefined {
  const type = change.GetRedlineData().GetType();
  if (
    (type !== RedlineType.Insert && type !== RedlineType.Delete) ||
    !change.HasMark() ||
    change.GetContentIdx() ||
    change.IsDeleteLastPara()
  )
    return undefined;
  const [start, end] = change.StartEnd();
  const node = start.GetNode();
  const table = node.FindTableNode();
  if (!table || table !== node || end.GetContentIndex() !== 0) return undefined;
  const endOfTable = table.EndOfSectionNode();
  const following = table.GetNodes().at(endOfTable.GetIndex() + 1);
  return end.GetNode() === endOfTable || end.GetNode() === following ? table : undefined;
}
