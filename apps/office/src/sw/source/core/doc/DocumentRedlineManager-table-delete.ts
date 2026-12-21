/** @fileoverview Builds the native tracked deletion ranges for Writer rows and columns. */
import { RedlineType } from "../../../../svx/inc/ctredlin";
import { RedlineFlags } from "../../../inc/IDocumentRedlineAccess";
import { CH_TXT_TRACKED_DUMMY_CHAR } from "../../../inc/hintids";
import type { SwRangeRedline } from "./docredln";
import { ResolveRedlineReviewRange } from "./DocumentRedlineManager-review";
import { SwPosition } from "../crsr/pam";
import type { SwTableBox, SwTableLine } from "../table/swtable";
import { GetStructuralRowRedline, GetTextChangesOnly } from "../table/swtable-redline";
import type { SwTextNode } from "../txtnode/ndtxt";
import type { SwUndoCursorPosition } from "../undo/undobj";

/** Native structural formats and the cell-local ranges associated with a deletion. */
export interface SwTableDeleteRedlines {
  readonly boxes: ReadonlySet<SwTableBox>;
  readonly markers: readonly SwTextNode[];
  readonly ranges: readonly {
    readonly first: SwUndoCursorPosition;
    readonly last: SwUndoCursorPosition;
  }[];
  readonly layered: readonly SwRangeRedline[];
  readonly cancelled: readonly SwRangeRedline[];
  readonly dummies: readonly SwTextNode[];
}

/** Selects the source row/box formats and prepares disjoint content redlines. @param cells - Expanded native row or column selection. @param columns - Whether the tracked marker belongs to each cell. @returns Actual recording plan when admitted. */
export function CollectTableDeleteRedlines(
  cells: readonly SwTableBox[],
  columns: boolean,
): SwTableDeleteRedlines | undefined {
  const markers: SwTextNode[] = [],
    dummies: SwTextNode[] = [],
    layered: SwRangeRedline[] = [],
    cancelled: SwRangeRedline[] = [],
    ranges: SwTableDeleteRedlines["ranges"][number][] = [],
    boxes = new Set<SwTableBox>(),
    rows = new Map<SwTableLine, { first: SwTextNode; empty: boolean }>();
  for (const box of cells) {
    const row = box.GetUpper();
    if (
      !row ||
      (!columns && GetStructuralRowRedline(row)?.GetRedlineData().GetType() === RedlineType.Delete)
    )
      continue;
    const start = box.GetStartNode(),
      paragraphs = box.GetParagraphs(),
      first = paragraphs[0],
      last = paragraphs.at(-1);
    if (!first || !last || start.EndOfSectionIndex() - start.GetIndex() !== paragraphs.length + 1)
      return undefined;
    boxes.add(box);
    const gaps = CollectUntrackedCellRanges(first, last, cancelled, layered);
    if (!gaps) return undefined;
    ranges.push(...gaps);
    if (columns) {
      if (GetTextChangesOnly(box.GetFrameFormat()) !== false) markers.push(first);
      if (box.IsEmpty() && !gaps.length) dummies.push(first);
    } else {
      let record = rows.get(row);
      if (!record) {
        record = { first, empty: true };
        rows.set(row, record);
      }
      record.empty &&= box.IsEmpty();
    }
  }
  for (const [row, record] of rows) {
    if (GetTextChangesOnly(row.GetFrameFormat()) !== false) markers.push(record.first);
    // tdf#150666 keeps one deletion marker when cancelling the author's
    // original insertion would leave the row without any tracked text.
    const anchor = GetStructuralRowRedline(row);
    if (
      record.empty ||
      (anchor &&
        cancelled.includes(anchor) &&
        anchor.Start().GetNode().GetTextNode()?.GetText()[anchor.Start().GetContentIndex()] ===
          CH_TXT_TRACKED_DUMMY_CHAR)
    )
      dummies.push(record.first);
  }
  return ranges.length || dummies.length || markers.length || cancelled.length || layered.length
    ? { boxes, markers, ranges, dummies, cancelled, layered }
    : undefined;
}

/** Returns the uncovered text of a cell, preserving existing deletion redlines. @param first - Leading paragraph. @param last - Trailing paragraph. @param cancelled - Own insertion ranges removed as text. @param layered - Insertions to retain under the new deletion. @returns Untracked cell-local ranges, or absence for layered or structural overlaps. */
function CollectUntrackedCellRanges(
  first: SwTextNode,
  last: SwTextNode,
  cancelled: SwRangeRedline[],
  layered: SwRangeRedline[],
): SwTableDeleteRedlines["ranges"] | undefined {
  const start = new SwPosition(first),
    end = new SwPosition(last, last.Len()),
    ranges: SwTableDeleteRedlines["ranges"][number][] = [];
  let next = start;
  try {
    const access = first.GetDoc().GetIDocumentRedlineAccess();
    for (const change of access.GetRedlineTable().entries()) {
      const left = change.Start(),
        right = change.End();
      if (left.compare(end) >= 0) break;
      if (right.compare(start) <= 0) continue;
      if (
        left.compare(start) < 0 ||
        right.compare(end) > 0 ||
        change.GetRedlineData().GetNext() ||
        change.GetRedlineData().GetMovedID() ||
        change.GetContentIdx()
      )
        return undefined;
      const data = change.GetRedlineData();
      if (data.GetType() === RedlineType.Insert) {
        if (left.compare(next) < 0 || !ResolveRedlineReviewRange(change, false)) return undefined;
        // PreAppendForeignRedline also preserves an insertion when combining
        // is disabled or the original author and timestamp were anonymized.
        const stamp = data.GetTimeStamp();
        if (
          data.GetAuthor() !== access.GetRedlineAuthor() ||
          access.GetRedlineFlags() & RedlineFlags.DontCombineRedlines ||
          (stamp.GetYear() === 1970 && stamp.GetMonth() === 1 && stamp.GetDay() === 1)
        )
          layered.push(change);
        else cancelled.push(change);
      } else if (data.GetType() !== RedlineType.Delete) return undefined;
      if (next.compare(left) < 0) ranges.push(DescribeCellRange(next, left));
      if (next.compare(right) < 0) next = right;
    }
    if (next.compare(end) < 0) ranges.push(DescribeCellRange(next, end));
    return ranges;
  } finally {
    end.Dispose();
    start.Dispose();
  }
}

/** Borrows native paragraph coordinates from live endpoints. @param first - Leading endpoint. @param last - Trailing endpoint. @returns Cell deletion range. */
function DescribeCellRange(first: SwPosition, last: SwPosition) {
  return {
    first: { node: first.GetNode() as SwTextNode, offset: first.GetContentIndex() },
    last: { node: last.GetNode() as SwTextNode, offset: last.GetContentIndex() },
  };
}
