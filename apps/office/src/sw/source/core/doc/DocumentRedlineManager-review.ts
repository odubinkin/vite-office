/** @fileoverview Resolves native acceptance and rejection ranges in the Writer redline table. */
import { RedlineType } from "../../../../svx/inc/ctredlin";
import type { SwPaM, SwPosition } from "../crsr/pam";
import { IsProtectedContent } from "../crsr/trvltbl";
import { GetTextChangesOnly } from "../table/swtable-redline";
import type { SwTableBox } from "../table/swtable";
import { CollectTableRedlines } from "./DocumentRedlineManager-table-review";
import type { SwTextNode } from "../txtnode/ndtxt";
import type { SwUndoCursorPosition } from "../undo/undobj";
import type { DocumentRedlineManager } from "./DocumentRedlineManager";
import type { SwRangeRedline } from "./docredln";

/** One source redline and the portion covered by the native review request. */
export interface SwRedlineReviewRange {
  readonly change: SwRangeRedline;
  readonly first: SwUndoCursorPosition;
  readonly last: SwUndoCursorPosition;
  readonly removeText: boolean;
  readonly structural: boolean;
}

/** Resolve cursor, selection, or explicit ID to independently reviewable text redlines. @param manager - Native document manager. @param cursor - Current shell range. @param accept - Whether to accept the change. @param id - Optional native change ID. @param cells - Native table selection when active. @returns Review ranges in source order. */
export function CollectRedlineReview(
  manager: DocumentRedlineManager,
  cursor: SwPaM,
  accept: boolean,
  id?: number,
  cells?: readonly SwTableBox[],
): readonly SwRedlineReviewRange[] {
  const table = manager.GetRedlineTable().entries(),
    start = cursor.Start(),
    end = cursor.End(),
    textSelection = id === undefined && cells === undefined && start.compare(end) < 0;
  let candidates: readonly SwRangeRedline[];
  if (id !== undefined) {
    candidates = table.filter(
      /** Resolves the explicit ChangeTrackingId. @param change - Original change. @returns Whether it matches. */
      (change) => change.GetId() === id,
    );
  } else if (cells !== undefined) {
    const selected = new Set(cells);
    candidates = table.filter(
      /** Finds changes in the actual selected cells. @param change - Original change. @returns Whether its cell is selected. */
      (change) => {
        const cell = change.Start().GetNode().GetTableBox();
        return cell !== null && selected.has(cell);
      },
    );
  } else if (textSelection) {
    candidates = table.filter(
      /** Finds native changes intersecting the selected content. @param change - Original change. @returns Whether it intersects. */
      (change) => change.Start().compare(end) < 0 && start.compare(change.End()) < 0,
    );
  } else {
    const direct = manager.GetRedline(start),
      box = start.GetNode().GetTableBox();
    candidates = direct ? [direct] : box ? CollectTableRedlines(table, box) : [];
  }
  const result: SwRedlineReviewRange[] = [];
  for (const change of candidates) {
    const first = textSelection && change.Start().compare(start) < 0 ? start : change.Start(),
      last = textSelection && change.End().compare(end) > 0 ? end : change.End(),
      type = change.GetRedlineData().GetType(),
      removeText = accept ? type === RedlineType.Delete : type === RedlineType.Insert,
      box = first.GetNode().GetTableBox(),
      row = box?.GetUpper(),
      structural = !!(
        (box && GetTextChangesOnly(box.GetFrameFormat()) === false) ||
        (row && GetTextChangesOnly(row.GetFrameFormat()) === false)
      );
    if (
      (type !== RedlineType.Insert && type !== RedlineType.Delete) ||
      change.GetRedlineData().GetNext() ||
      change.GetRedlineData().GetMovedID() ||
      change.GetContentIdx() ||
      change.IsDeleteLastPara() ||
      !change.HasMark() ||
      first.compare(last) >= 0 ||
      !IsReviewableTextRange(first, last) ||
      (removeText &&
        table.some(
          /** Guards other registered changes which would require overlap or stack reconciliation. @param other - Existing change. @returns Whether text removal touches it. */
          (other) =>
            other !== change && other.Start().compare(last) < 0 && first.compare(other.End()) < 0,
        ))
    )
      return [];
    result.push({
      change,
      first: { node: first.GetNode() as SwTextNode, offset: first.GetContentIndex() },
      last: { node: last.GetNode() as SwTextNode, offset: last.GetContentIndex() },
      removeText,
      structural,
    });
  }
  return result;
}

/** Checks supported native text boundaries. @param first - Native start. @param last - Native end. @returns Whether this is ordinary editable text. */
function IsReviewableTextRange(first: SwPosition, last: SwPosition): boolean {
  const start = first.GetNode(),
    end = last.GetNode(),
    section = start.StartOfSectionNode();
  if (end.StartOfSectionNode() !== section) return false;
  return start
    .GetNodes()
    .entries()
    .slice(first.GetNodeIndex(), last.GetNodeIndex() + 1)
    .every(
      /** Requires the represented text section and its writable original nodes. @param node - Native node. @returns Whether the node can be reviewed. */
      (node) => node.GetTextNode() !== null && !IsProtectedContent(node),
    );
}
