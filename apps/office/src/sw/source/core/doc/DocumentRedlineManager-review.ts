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

/** Native single, selected range, filtered list or document review path. */
export type SwRedlineReviewMode = "direct" | "range" | "list" | "document";

/** One source redline and the portion covered by the native review request. */
export interface SwRedlineReviewRange {
  readonly change: SwRangeRedline;
  readonly first: SwUndoCursorPosition;
  readonly last: SwUndoCursorPosition;
  readonly removeText: boolean;
  readonly structural: boolean;
  readonly rejectFormatting?: boolean;
  readonly formatLayer?: "outer" | "inner";
  readonly mode?: SwRedlineReviewMode;
  readonly reconcileOverlaps?: boolean;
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
      last = textSelection && change.End().compare(end) > 0 ? end : change.End();
    const review = ResolveRedlineReviewRange(
      change,
      accept,
      first,
      last,
      false,
      textSelection || cells !== undefined ? "range" : "direct",
    );
    if (!review) return [];
    result.push(review);
  }
  return result;
}

/** Validates the native whole-document request before exposing it to a command. @param manager - Actual document manager. @param accept - Whether to accept all changes. @returns Whether the represented changes are reviewable. */
export function CanReviewAllRedlines(manager: DocumentRedlineManager, accept: boolean): boolean {
  const entries = manager.GetRedlineTable().entries();
  return (
    entries.length > 0 &&
    entries.every(
      /** Checks complete source redlines and all exposed rejection layers. @param change - Original table entry. @returns Whether it can be reviewed. */
      (change) =>
        ResolveRedlineReviewRange(
          change,
          accept,
          change.Start(),
          change.End(),
          true,
          "document",
        ) !== undefined,
    )
  );
}

/** Checks the ordered live table for independently overlapping nonempty ranges. @param entries - Ordered native change ranges. @returns Whether physical review needs overlap history. */
export function HasIndependentRedlineOverlaps(entries: readonly SwRangeRedline[]): boolean {
  let right: SwPosition | undefined;
  for (const change of entries) {
    const start = change.Start(),
      end = change.End();
    if (start.compare(end) >= 0) continue;
    if (right && start.compare(right) < 0) return true;
    right = end;
  }
  return false;
}

/** Applies the shared native acceptance and rejection interval checks. @param change - Original redline. @param accept - Review direction. @param first - Leading reviewed endpoint. @param last - Trailing reviewed endpoint. @param reconcileOverlaps - Whether the bulk action owns all affected changes. @param mode - Native command path controlling layered review. @returns Actual review operation or absence. */
export function ResolveRedlineReviewRange(
  change: SwRangeRedline,
  accept: boolean,
  first = change.Start(),
  last = change.End(),
  reconcileOverlaps = false,
  mode: SwRedlineReviewMode = "range",
): SwRedlineReviewRange | undefined {
  const data = change.GetRedlineData(),
    type = data.GetType(),
    formatting =
      type === RedlineType.Format ||
      type === RedlineType.FmtColl ||
      type === RedlineType.ParagraphFormat,
    lower = data.GetNext(),
    lowerType = lower?.GetType(),
    layeredText =
      type === RedlineType.Format &&
      (lowerType === RedlineType.Insert || lowerType === RedlineType.Delete),
    box = first.GetNode().GetTableBox(),
    row = box?.GetUpper(),
    structural =
      !formatting &&
      !!(
        (box && GetTextChangesOnly(box.GetFrameFormat()) === false) ||
        (row && GetTextChangesOnly(row.GetFrameFormat()) === false)
      );
  let removeText = accept ? type === RedlineType.Delete : type === RedlineType.Insert;
  let formatLayer: SwRedlineReviewRange["formatLayer"];
  if (layeredText && mode === "direct") formatLayer = "outer";
  if (layeredText && mode === "list") {
    if (lower?.GetMovedID()) return undefined;
    removeText = accept ? lowerType === RedlineType.Delete : lowerType === RedlineType.Insert;
    if (!removeText) formatLayer = "inner";
  }
  if (formatting && (!accept || layeredText)) {
    first = change.Start();
    last = change.End();
  }
  if (
    (type !== RedlineType.Insert && type !== RedlineType.Delete && !formatting) ||
    data.GetMovedID() ||
    (mode === "document" &&
      type === RedlineType.Delete &&
      !accept &&
      !SupportsReviewStack(change)) ||
    change.GetContentIdx() ||
    change.IsDeleteLastPara() ||
    ((!formatting || removeText) && (!change.HasMark() || first.compare(last) >= 0)) ||
    !IsReviewableTextRange(first, last)
  )
    return undefined;
  const entries = first.GetNode().GetDoc().GetIDocumentRedlineAccess().GetRedlineTable().entries();
  if (
    removeText &&
    !reconcileOverlaps &&
    entries.some(
      /** Checks independent stored ranges against this physical change. @param other - Existing redline. @returns Whether the ranges intersect. */
      (other) =>
        other !== change && other.Start().compare(last) < 0 && first.compare(other.End()) < 0,
    )
  )
    return undefined;
  return {
    change,
    first: { node: first.GetNode() as SwTextNode, offset: first.GetContentIndex() },
    last: { node: last.GetNode() as SwTextNode, offset: last.GetContentIndex() },
    removeText,
    structural,
    rejectFormatting:
      (!accept && !formatLayer && !removeText && (formatting || !!data.GetExtraData())) ||
      (!accept && formatLayer === "outer") ||
      (accept && layeredText && mode === "list" && removeText),
    ...(formatLayer && { formatLayer }),
    mode,
    reconcileOverlaps,
  };
}

/** Checks successive native layers that a bulk rejection may expose. @param change - Original deletion range. @returns Whether all exposed layers are represented. */
function SupportsReviewStack(change: SwRangeRedline): boolean {
  for (let data = change.GetRedlineData().GetNext(); data; data = data.GetNext()) {
    if (data.GetMovedID()) return false;
    const type = data.GetType();
    if (type === RedlineType.Insert) return true;
    if (type !== RedlineType.Delete)
      return (
        type === RedlineType.Format ||
        type === RedlineType.ParagraphFormat ||
        type === RedlineType.FmtColl
      );
  }
  return true;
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
