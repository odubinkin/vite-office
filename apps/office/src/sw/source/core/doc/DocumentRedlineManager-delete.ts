/** @fileoverview Partitions selected Writer text into new deletions and cancellation of the author's own insertions. */
import { RedlineType } from "../../../../svx/inc/ctredlin";
import type { SwPaM, SwPosition } from "../crsr/pam";
import { IsProtectedContent } from "../crsr/trvltbl";
import type { SwTextNode } from "../txtnode/ndtxt";
import type { SwUndoCursorPosition } from "../undo/undobj";
import type { SwRedlineReviewRange } from "./DocumentRedlineManager-review";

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

/** Plans tracked deletion without rewriting already deleted text or unrelated redline layers. @param selections - Native section-local ranges. @returns Recording plan when the represented fields and ranges can be edited. */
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
      end = range.End(),
      section = start.GetNode().StartOfSectionNode();
    if (
      end.GetNode().StartOfSectionNode() !== section ||
      doc
        .GetNodes()
        .entries()
        .slice(start.GetNodeIndex(), end.GetNodeIndex() + 1)
        .some(
          /** Rejects edits across structural or protected nodes. @param node - Native range member. @returns Whether unsupported. */
          (node) => !node.GetTextNode() || IsProtectedContent(node),
        )
    )
      return undefined;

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
      if (next.compare(left) < 0) ranges.push({ first: Coordinate(next), last: Coordinate(left) });
      if (ownInsert) {
        if (left.compare(next) < 0 && next !== start) return undefined;
        cancelled.push({
          change,
          first: Coordinate(left.compare(start) < 0 ? start : left),
          last: Coordinate(right.compare(end) > 0 ? end : right),
          removeText: true,
          structural: false,
        });
      }
      if (next.compare(right) < 0) next = right;
    }
    if (next.compare(end) < 0) ranges.push({ first: Coordinate(next), last: Coordinate(end) });
  }
  return ranges.length || cancelled.length
    ? { ranges, cancelled, point: Coordinate(first), author }
    : undefined;
}

/** Copies the original borrowed text coordinate. @param position - Actual native text endpoint. @returns Native node and content offset. */
function Coordinate(position: SwPosition): SwUndoCursorPosition {
  return { node: position.GetNode() as SwTextNode, offset: position.GetContentIndex() };
}
