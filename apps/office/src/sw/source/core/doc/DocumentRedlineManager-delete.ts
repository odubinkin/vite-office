/** @fileoverview Partitions selected Writer text into new deletions and cancellation of the author's own insertions. */
import { RedlineType } from "../../../../svx/inc/ctredlin";
import type { SwPaM, SwPosition } from "../crsr/pam";
import { IsProtectedContent } from "../crsr/trvltbl";
import type { SwNode } from "../docnode/node";
import type { SwUndoCursorPosition } from "../undo/undobj";
import {
  ResolveRedlineReviewRange,
  type SwRedlineReviewRange,
} from "./DocumentRedlineManager-review";
import { GetAllValidRedlineRanges } from "./docredln.section";
import { GetDeleteAndJoinNodes, GetDeleteFromTableNodes } from "./docedt";

/** Native node and content offset at a redline boundary. */
interface RedlineBound {
  readonly node: SwNode;
  readonly offset: number;
}

/** One ordered pair of native redline coordinates. */
interface SwRecordedRange {
  readonly first: RedlineBound;
  readonly last: RedlineBound;
}

/** Native deletion work separates pending deletion metadata from physical cancellation of an unaccepted insertion. */
export interface SwRecordDeletion {
  readonly ranges: readonly SwRecordedRange[];
  readonly cancelled: readonly SwRedlineReviewRange[];
  readonly point: SwUndoCursorPosition;
  readonly author: number;
}

/** Plans tracked deletion without rewriting already deleted text or unrelated redline layers. @param selections - Native selected ranges. @param caret - Original text endpoint if the selection starts on a structural node. @returns Recording plan when the represented fields and ranges can be edited. */
export function CollectRecordDeletion(
  selections: readonly SwPaM[],
  caret?: SwPosition,
): SwRecordDeletion | undefined {
  const ordered = [...selections].sort(
    /** Orders the native ring intervals before a reversible mutation. @param left - First candidate. @param right - Second candidate. @returns Native position order. */
    (left, right) => left.Start().compare(right.Start()),
  );
  const first = ordered[0]?.Start();
  if (!first) return undefined;
  const point = caret ?? first;
  const caretNode = point.GetNode().GetTextNode();
  if (!caretNode) return undefined;
  const doc = first.GetNode().GetDoc(),
    manager = doc.GetIDocumentRedlineAccess(),
    author = manager.GetRedlineAuthor(),
    ranges: SwRecordedRange[] = [],
    cancelled: SwRedlineReviewRange[] = [];
  for (const range of ordered) {
    const start = range.Start(),
      end = range.End();
    const nodes =
      GetDeleteAndJoinNodes(start.GetNode(), end.GetNode()) ??
      GetDeleteFromTableNodes(start.GetNode(), end.GetNode());
    if (!nodes || nodes.some(IsProtectedContent)) return undefined;

    let next = start;
    for (const change of manager.GetRedlineTable().entries()) {
      const left = change.Start(),
        right = change.End();
      if (left.compare(end) >= 0) break;
      if (right.compare(start) <= 0) continue;
      const data = change.GetRedlineData(),
        type = data.GetType(),
        ownInsert = type === RedlineType.Insert && data.GetAuthor() === author;
      if (
        (type !== RedlineType.Delete && !ownInsert) ||
        data.GetMovedID() ||
        data.GetNext() ||
        change.GetContentIdx()
      )
        return undefined;
      if (next.compare(left) < 0) AppendValidRanges(ranges, next, left);
      if (ownInsert) {
        if (left.compare(next) < 0 && next !== start) return undefined;
        const review = ResolveRedlineReviewRange(
          change,
          false,
          left.compare(start) < 0 ? start : left,
          right.compare(end) > 0 ? end : right,
          true,
          "range",
        );
        if (!review) return undefined;
        cancelled.push(review);
      }
      if (next.compare(right) < 0) next = right;
    }
    if (next.compare(end) < 0) AppendValidRanges(ranges, next, end);
  }
  return ranges.length || cancelled.length
    ? { ranges, cancelled, point: { node: caretNode, offset: point.GetContentIndex() }, author }
    : undefined;
}

/** Keeps a valid native range intact and splits an invalid section range as in DeleteAndJoinWithRedlineImpl. @param ranges - Collected pending deletions. @param start - Leading position. @param end - Trailing position. @returns Nothing. */
function AppendValidRanges(ranges: SwRecordedRange[], start: SwPosition, end: SwPosition): void {
  const first = start.GetNode();
  const last = end.GetNode();
  if (
    (first.IsTextNode() || first.FindTableNode() === first) &&
    last.IsTextNode() &&
    first.StartOfSectionNode() === last.StartOfSectionNode()
  ) {
    ranges.push({ first: Coordinate(start), last: Coordinate(end) });
    return;
  }
  for (const range of GetAllValidRedlineRanges(start, end))
    ranges.push({ first: range.start, last: range.end });
}

/** Copies a borrowed redline coordinate. @param position - Actual native endpoint. @returns Native node and content offset. */
function Coordinate(position: SwPosition): RedlineBound {
  return { node: position.GetNode(), offset: position.GetContentIndex() };
}
