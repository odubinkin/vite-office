/** @fileoverview Partitions selected Writer text into new deletions and cancellation of the author's own insertions. */
import { RedlineType } from "../../../../svx/inc/ctredlin";
import type { SwPaM, SwPosition } from "../crsr/pam";
import { IsProtectedContent } from "../crsr/trvltbl";
import type { SwTextNode } from "../txtnode/ndtxt";
import type { SwUndoCursorPosition } from "../undo/undobj";
import {
  ResolveRedlineReviewRange,
  type SwRedlineReviewRange,
} from "./DocumentRedlineManager-review";
import { GetAllValidRedlineRanges } from "./docredln.section";
import { GetDeleteAndJoinNodes } from "./docedt";

/** One ordered pair of native text coordinates. */
export interface SwRecordedTextRange {
  readonly first: SwUndoCursorPosition;
  readonly last: SwUndoCursorPosition;
}

/** Native deletion work separates pending deletion metadata from physical cancellation of an unaccepted insertion. */
export interface SwRecordDeletion {
  readonly ranges: readonly SwRecordedTextRange[];
  readonly cancelled: readonly SwRedlineReviewRange[];
  readonly point: SwUndoCursorPosition;
  readonly author: number;
}

/** Plans tracked deletion without rewriting already deleted text or unrelated redline layers. @param selections - Native selected text ranges. @returns Recording plan when the represented fields and ranges can be edited. */
export function CollectRecordDeletion(selections: readonly SwPaM[]): SwRecordDeletion | undefined {
  const ordered = [...selections].sort(
    /** Orders the native ring intervals before a reversible mutation. @param left - First candidate. @param right - Second candidate. @returns Native position order. */
    (left, right) => left.Start().compare(right.Start()),
  );
  const first = ordered[0]?.Start();
  if (!first) return undefined;
  const doc = first.GetNode().GetDoc(),
    manager = doc.GetIDocumentRedlineAccess(),
    author = manager.GetRedlineAuthor(),
    ranges: SwRecordedTextRange[] = [],
    cancelled: SwRedlineReviewRange[] = [];
  for (const range of ordered) {
    const start = range.Start(),
      end = range.End();
    const nodes = GetDeleteAndJoinNodes(start.GetNode(), end.GetNode());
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
    ? { ranges, cancelled, point: Coordinate(first), author }
    : undefined;
}

/** Keeps any already valid text range intact and splits an invalid section range as in DeleteAndJoinWithRedlineImpl. @param ranges - Collected pending deletions. @param start - Leading position. @param end - Trailing position. @returns Nothing. */
function AppendValidRanges(
  ranges: SwRecordedTextRange[],
  start: SwPosition,
  end: SwPosition,
): void {
  if (
    start.GetNode().IsTextNode() &&
    end.GetNode().IsTextNode() &&
    start.GetNode().StartOfSectionNode() === end.GetNode().StartOfSectionNode()
  ) {
    ranges.push({ first: Coordinate(start), last: Coordinate(end) });
    return;
  }
  for (const range of GetAllValidRedlineRanges(start, end))
    ranges.push({ first: range.start, last: range.end });
}

/** Copies the original borrowed text coordinate. @param position - Actual native text endpoint. @returns Native node and content offset. */
function Coordinate(position: SwPosition): SwUndoCursorPosition {
  return { node: position.GetNode() as SwTextNode, offset: position.GetContentIndex() };
}
