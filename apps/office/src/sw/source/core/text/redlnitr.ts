/** @fileoverview Visible Writer paragraph extents from native redlnitr.cxx and txtfrm.cxx. */
import { RedlineType } from "../../../../svx/inc/ctredlin";
import type { SwDoc } from "../doc/doc";
import { GetNamedSectionBoundary } from "../docnode/nodes.section";
import { SwTableNode, type SwNode } from "../docnode/node";
import { IsTableHiddenByRedlines } from "../table/swtable-redline";
import type { SwTextNode } from "../txtnode/ndtxt";

/** One visible span of the original text node. */
export interface Extent {
  readonly node: SwTextNode;
  readonly start: number;
  readonly end: number;
}

/** Native hidden-redline paragraph and its original UTF-16 coordinates. */
export class MergedPara {
  public readonly text: string;
  public readonly paragraphProperties: SwTextNode;

  /** Joins visible extents without inserting a deleted paragraph separator. @param first - First model paragraph. @param last - Last model paragraph. @param extents - Visible spans in document order. @param nonFirstNodes - Non-first participants at deletion endpoints. @returns Merged paragraph. */
  constructor(
    public readonly first: SwTextNode,
    public readonly last: SwTextNode,
    public readonly extents: readonly Extent[],
    public readonly nonFirstNodes: ReadonlySet<SwTextNode>,
  ) {
    this.paragraphProperties = extents[0]?.node ?? last;
    this.text = extents
      .map(
        /** Reads the original text in one extent. @param extent - Visible span. @returns Model text. */
        ({ node, start, end }) => node.GetText().slice(start, end),
      )
      .join("");
  }

  /** Maps the visible boundary to the next extent, or to the final native end. @param index - Visible UTF-16 offset. @returns Original node and offset. */
  MapViewToModel(index: number): readonly [SwTextNode, number] {
    let last: Extent | undefined;
    for (const extent of this.extents) {
      last = extent;
      const length = extent.end - extent.start;
      if (index < length) return [extent.node, extent.start + index];
      index -= length;
    }
    return last ? [last.node, last.end] : [this.last, this.last.Len()];
  }

  /** Maps a position inside a hidden gap to its visible boundary. @param node - Original text node. @param index - Model UTF-16 index. @returns Visible offset. */
  MapModelToView(node: SwNode, index: number): number {
    let offset = 0;
    for (const extent of this.extents) {
      if (extent.node.GetIndex() > node.GetIndex()) break;
      if (extent.node === node && index <= extent.end)
        return offset + Math.max(0, index - extent.start);
      offset += extent.end - extent.start;
    }
    return offset;
  }
}

/** Resolves original text extents of one paragraph, including its connected deleted paragraph breaks. @param node - Any text node of the represented merged paragraph. @returns Native merged paragraph when deletions affect it. */
export function CheckParaRedlineMerge(node: SwTextNode): MergedPara | undefined {
  const access = node.GetDoc().GetIDocumentRedlineAccess();
  if (access.GetRedlinePos(node, RedlineType.Delete) === undefined) return undefined;
  const redlines = access.GetRedlineTable().entries();
  const deletions = redlines.flatMap(
    /** Admits content ranges in one native node section. @param range - Original tracked change. @returns Represented deletion endpoints. */ (
      range,
    ) => {
      if (!range.HasMark() || range.GetRedlineData().GetType() !== RedlineType.Delete) return [];
      const start = range.Start(),
        end = range.End();
      const first = start.GetNode().GetTextNode(),
        last = end.GetNode().GetTextNode();
      return first &&
        last &&
        first.StartOfSectionNode() === last.StartOfSectionNode() &&
        start.compare(end) < 0
        ? [{ first, last, start, end }]
        : [];
    },
  );
  let first = node;
  for (let index = deletions.length - 1; index >= 0; index--) {
    const deletion = deletions[index];
    if (
      deletion &&
      deletion.first.GetIndex() < first.GetIndex() &&
      first.GetIndex() <= deletion.last.GetIndex()
    )
      first = deletion.first;
  }

  let current = first;
  let offset = 0;
  let merged = false;
  const extents: Extent[] = [];
  const nonFirstNodes = new Set<SwTextNode>();
  for (const deletion of deletions) {
    if (deletion.first.GetIndex() > current.GetIndex()) break;
    const lastIndex = deletion.last.GetIndex();
    if (lastIndex < current.GetIndex()) continue;
    const end = deletion.end.GetContentIndex();
    if (deletion.last === current && end <= offset) continue;
    const start = deletion.first === current ? deletion.start.GetContentIndex() : 0;
    if (offset < start) extents.push({ node: current, start: offset, end: start });
    if (current !== deletion.last) nonFirstNodes.add(deletion.last);
    current = deletion.last;
    offset = end;
    merged = true;
  }
  if (!merged) return undefined;
  if (offset < current.Len()) extents.push({ node: current, start: offset, end: current.Len() });
  return new MergedPara(first, current, extents, nonFirstNodes);
}

/** Collects merged text for the paragraph formatter. @param document - Native document. @param nodes - Ordered text owners. @returns Merge by original member node. */
export function GetRedlineMerges(
  document: SwDoc,
  nodes: readonly SwTextNode[],
): ReadonlyMap<SwTextNode, MergedPara> {
  const result = new Map<SwTextNode, MergedPara>();
  if (!document.GetIDocumentRedlineAccess().IsHideRedlines()) return result;
  for (const node of nodes) {
    if (result.has(node)) continue;
    const merge = CheckParaRedlineMerge(node);
    if (!merge || merge.first !== node) continue;
    const members = GetMergedTextNodes(merge);
    if (members) for (const member of members) result.set(member, merge);
  }
  return result;
}

/** Resolves one node's active text frame merge. @param node - Original text node. @returns Visible text merge, when its frame is represented. */
export function GetRedlineMerge(node: SwTextNode): MergedPara | undefined {
  const document = node.GetDoc();
  if (!document.GetIDocumentRedlineAccess().IsHideRedlines()) return undefined;
  const merge = CheckParaRedlineMerge(node);
  return merge && GetMergedTextNodes(merge)?.includes(node) ? merge : undefined;
}

/** Reads merged text across named sections and skips tables completely deleted within the range. @param merge - Merged paragraph. @returns Members or absence when visible structural frames intervene. */
function GetMergedTextNodes(merge: MergedPara): readonly SwTextNode[] | undefined {
  const members: SwTextNode[] = [];
  const entries = merge.first.GetNodes().entries();
  for (let index = merge.first.GetIndex(); index <= merge.last.GetIndex(); index++) {
    const entry = entries[index];
    const member = entry?.GetTextNode();
    if (member) members.push(member);
    else if (!entry || !GetNamedSectionBoundary(entry)) {
      if (
        !(entry instanceof SwTableNode) ||
        entry.EndOfSectionIndex() >= merge.last.GetIndex() ||
        !IsTableHiddenByRedlines(entry.GetTable())
      )
        return undefined;
      index = entry.EndOfSectionIndex();
    }
  }
  return members;
}
