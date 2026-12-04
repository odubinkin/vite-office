/** @fileoverview Resolves native acceptance and rejection ranges in the Writer redline table. */
import { RedlineType } from "../../../../svx/inc/ctredlin";
import { SwPosition, type SwPaM } from "../crsr/pam";
import { IsProtectedContent } from "../crsr/trvltbl";
import { GetTextChangesOnly } from "../table/swtable-redline";
import type { SwTableBox } from "../table/swtable";
import { CollectTableRedlines } from "./DocumentRedlineManager-table-review";
import type { SwTextNode } from "../txtnode/ndtxt";
import type { SwUndoCursorPosition } from "../undo/undobj";
import type { DocumentRedlineManager } from "./DocumentRedlineManager";
import {
  GetAllValidSectionRedlineRanges,
  GetInsertedRedlineSection,
  GetSectionRedlineEnd,
  GetWholeTableRedline,
} from "./docredln.section";
import type { SwSectionNode } from "../docnode/ndsect";
import type { SwTableNode } from "../docnode/node";
import type { SwRangeRedline } from "./docredln";
import { GetDeleteAndJoinNodes, GetDeleteFromTableNodes } from "./docedt";

/** Native single, selected range, filtered list or document review path. */
export type SwRedlineReviewMode = "direct" | "range" | "list" | "document" | "move";

/** One source redline and the portion covered by the native review request. */
export interface SwRedlineReviewRange {
  readonly change: SwRangeRedline;
  readonly first: SwUndoCursorPosition;
  readonly last: SwUndoCursorPosition;
  readonly removeText: boolean;
  readonly structural: boolean;
  readonly section?: SwSectionNode | SwTableNode;
  readonly wholeRange?: boolean;
  /** A live table sentinel serves as the leading boundary of DeleteRange. */
  readonly tableStart?: boolean;
  /** Structural boundary used by the native deletion before any paragraph join. */
  readonly sectionEdge?: "prefix" | "suffix";
  readonly stored?: boolean;
  readonly rejectFormatting?: boolean;
  readonly formatLayer?: "outer" | "inner";
  readonly mode?: SwRedlineReviewMode;
  readonly movedId?: number;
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
        const wholeTable = GetWholeTableRedline(change)?.GetTable();
        if (wholeTable)
          return [...wholeTable.GetTabSortBoxes()].every(
            /** Matches a structural redline only for the complete table selection. @param cell - Actual cell. @returns Whether selected. */
            (cell) => selected.has(cell),
          );
        const cell = change.Start().GetNode().GetTableBox();
        return cell !== null && selected.has(cell);
      },
    );
  } else if (textSelection) {
    candidates = table.filter(
      /** Finds native changes intersecting the selected content. @param change - Original change. @returns Whether it intersects. */
      (change) =>
        change.Start().compare(end) < 0 &&
        (start.compare(change.End()) < 0 ||
          (change.GetContentIdx() !== undefined && start.compare(change.Start()) === 0)),
    );
  } else {
    const direct = manager.GetRedline(start),
      box = start.GetNode().GetTableBox();
    candidates = direct ? [direct] : box ? CollectTableRedlines(table, box) : [];
  }
  if (!textSelection && cells === undefined && candidates.length === 1 && candidates[0])
    return ResolveRedlineReviewGroup(candidates[0], accept, "direct", false);
  // The native range command first processes the change containing the selection start.
  // A physical rejection inside that section already trims every intersecting record.
  if (!accept && textSelection && IsReviewableTextRange(start, end, true)) {
    const containing = manager.GetRedline(start);
    if (
      containing &&
      GetInsertedRedlineSection(containing) &&
      end.compare(containing.End()) <= 0 &&
      candidates.every(
        /** Leaves stored redlines to the regular visibility pass. @param range - Review candidate. @returns Whether the range is in the document body. */
        (range) => !range.GetContentIdx(),
      )
    )
      candidates = [containing];
  }
  const result: SwRedlineReviewRange[] = [];
  const exposeStored = candidates.some(
    /** Saved text can shift the original selection during the Show pass. @param change - Candidate change. @returns Whether saved text must be exposed. */
    (change) => change.GetContentIdx() !== undefined,
  );
  for (const change of candidates) {
    let first = textSelection && change.Start().compare(start) < 0 ? start : change.Start();
    let last = textSelection && change.End().compare(end) > 0 ? end : change.End();
    if (textSelection && GetInsertedRedlineSection(change)) {
      const firstNode = first.GetNode().GetTextNode();
      const lastNode = last.GetNode().GetTextNode();
      const atStart =
        first === change.Start() ||
        (firstNode &&
          first.GetContentIndex() === 0 &&
          first.GetNodeIndex() === change.Start().GetNodeIndex() + 1);
      const atEnd =
        last === change.End() ||
        (lastNode &&
          last.GetContentIndex() === lastNode.Len() &&
          last.GetNodeIndex() === change.End().GetNodeIndex() - 1 &&
          change.End().GetNode().IsEndNode());
      // The source expands an endpoint only to a directly adjacent structural redline boundary.
      if (atStart) first = change.Start();
      if (atEnd) last = change.End();
    }
    const review = ResolveRedlineReviewRange(
      change,
      accept,
      first,
      last,
      exposeStored,
      textSelection || cells !== undefined ? "range" : "direct",
    );
    if (!review) return [];
    result.push(review);
  }
  return result;
}

/** Resolves an original indexed review, including all records of a named move. @param change - Requested entry. @param accept - Review direction. @param mode - Context of indexed review. @param reconcile - Whether the decision may overlap other entries. @returns Admitted entries in table order. */
export function ResolveRedlineReviewGroup(
  change: SwRangeRedline,
  accept: boolean,
  mode: "direct" | "list",
  reconcile: boolean,
): readonly SwRedlineReviewRange[] {
  const movedId = change.GetRedlineData().GetMovedID();
  const node = change.Start().GetNode();
  if (movedId <= 1 || node.StartOfSectionNode() === node.FindTableNode()) {
    const range = ResolveRedlineReviewRange(
      change,
      accept,
      change.Start(),
      change.End(),
      reconcile,
      mode,
    );
    return range ? [range] : [];
  }
  const entries = node.GetDoc().GetIDocumentRedlineAccess().GetRedlineTable().entries();
  const ranges: SwRedlineReviewRange[] = [];
  for (const entry of entries) {
    const data = entry.GetRedlineData();
    if (data.GetMovedID() !== movedId && data.GetNext()?.GetMovedID() !== movedId) continue;
    const range = ResolveRedlineReviewRange(
      entry,
      accept,
      entry.Start(),
      entry.End(),
      true,
      "move",
      movedId,
    );
    if (!range) return [];
    ranges.push(range);
  }
  return ranges;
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

/** Applies the shared native acceptance and rejection interval checks. @param change - Original redline. @param accept - Review direction. @param first - Leading reviewed endpoint. @param last - Trailing reviewed endpoint. @param reconcileOverlaps - Whether the bulk action owns all affected changes. @param mode - Native command path controlling layered review. @param movedId - Active named move when reviewing a group. @returns Actual review operation or absence. */
export function ResolveRedlineReviewRange(
  change: SwRangeRedline,
  accept: boolean,
  first = change.Start(),
  last = change.End(),
  reconcileOverlaps = false,
  mode: SwRedlineReviewMode = "range",
  movedId?: number,
): SwRedlineReviewRange | undefined {
  const inserted = GetInsertedRedlineSection(change);
  const table = GetWholeTableRedline(change);
  const wholeSection = inserted ?? table;
  if (wholeSection && first.compare(change.Start()) === 0 && last.compare(change.End()) === 0) {
    const nodes = wholeSection.GetNodes();
    const content = nodes
      .entries()
      .slice(wholeSection.GetIndex() + 1, wholeSection.EndOfSectionIndex());
    const firstText = content.find(
      /** Locates the first text cursor in the original structural range. @param block - Original section block. @returns Whether it is a text node. */
      (block): block is SwTextNode => block.IsTextNode(),
    );
    if (
      !firstText ||
      IsProtectedContent(wholeSection) ||
      (table && content.some(IsProtectedContent))
    )
      return undefined;
    const caret = { node: firstText, offset: 0 };
    return {
      change,
      first: caret,
      last: caret,
      removeText: change.GetRedlineData().GetType() === RedlineType.Delete ? accept : !accept,
      structural: true,
      section: wholeSection,
      mode,
    };
  }
  if (change.GetRedlineData().GetType() === RedlineType.Delete && !change.GetContentIdx()) {
    const lastText = last.GetNode().GetTextNode();
    const selected = lastText && GetDeleteFromTableNodes(first.GetNode(), lastText);
    if (selected && lastText) {
      if (selected.some(IsProtectedContent)) return undefined;
      return {
        change,
        first: { node: lastText, offset: 0 },
        last: { node: lastText, offset: last.GetContentIndex() },
        removeText: accept,
        structural: false,
        tableStart: true,
        wholeRange: last.compare(change.End()) === 0,
        mode,
      };
    }
  }
  if (inserted && accept && !IsReviewableTextRange(first, last)) {
    const content = GetAllValidSectionRedlineRanges(first, last);
    const leading = content?.[0]?.start;
    const trailing = content?.at(-1)?.end;
    if (!leading || !trailing || IsProtectedContent(inserted)) return undefined;
    const nodes = inserted
      .GetNodes()
      .entries()
      .slice(leading.node.GetIndex(), trailing.node.GetIndex() + 1);
    if (
      nodes.some(
        /** Admits only writable section content in the selected range. @param node - Actual document node. @returns Whether content is protected. */
        (node) => node.IsTextNode() && IsProtectedContent(node),
      )
    )
      return undefined;
    return { change, first: leading, last: trailing, removeText: false, structural: false, mode };
  }
  if (
    change.GetRedlineData().GetType() === RedlineType.Insert &&
    change.HasMark() &&
    !change.GetContentIdx()
  ) {
    const edge = ResolveSectionEdgeReview(change, inserted, accept, first, last, mode);
    if (edge) return edge;
  }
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
  const reviewInnerMove = movedId !== undefined && data.GetMovedID() !== movedId;
  if (reviewInnerMove && lower?.GetMovedID() !== movedId) return undefined;
  const keepOuterMove = reviewInnerMove && accept;
  if (reviewInnerMove) accept = true;
  let removeText = accept ? type === RedlineType.Delete : type === RedlineType.Insert;
  let formatLayer: SwRedlineReviewRange["formatLayer"];
  if (keepOuterMove) {
    formatLayer = "inner";
    removeText = false;
  }
  if (layeredText && mode === "direct") formatLayer = "outer";
  if (layeredText && mode === "list") {
    removeText = accept ? lowerType === RedlineType.Delete : lowerType === RedlineType.Insert;
    if (!removeText) formatLayer = "inner";
  }
  if (formatting && (!accept || layeredText)) {
    first = change.Start();
    last = change.End();
  }
  const stored = change.GetContentIdx() !== undefined;
  if (
    (type !== RedlineType.Insert && type !== RedlineType.Delete && !formatting) ||
    (mode === "document" &&
      type === RedlineType.Delete &&
      !accept &&
      !SupportsReviewStack(change)) ||
    (stored &&
      (!change.CanMoveFromSection(true) ||
        !(
          type === RedlineType.Insert ||
          type === RedlineType.Delete ||
          (type === RedlineType.Format && lowerType === RedlineType.Delete)
        ))) ||
    change.IsDeleteLastPara() ||
    (!stored && (!formatting || removeText) && (!change.HasMark() || first.compare(last) >= 0)) ||
    !IsReviewableTextRange(first, last, !stored && !formatting)
  )
    return undefined;
  if (inserted && removeText) reconcileOverlaps = true;
  const entries = first.GetNode().GetDoc().GetIDocumentRedlineAccess().GetRedlineTable().entries();
  if (
    removeText &&
    !stored &&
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
    stored,
    rejectFormatting:
      (!accept && !formatLayer && !removeText && (formatting || !!data.GetExtraData())) ||
      (!accept && formatLayer === "outer") ||
      (accept && layeredText && mode === "list" && removeText),
    ...(formatLayer && { formatLayer }),
    mode,
    ...(movedId !== undefined && { movedId }),
    reconcileOverlaps,
  };
}

/** Resolves the two structural deletion branches for a tracked section. @param change - Native insertion redline. @param inserted - Original section when the redline covers it. @param accept - Whether the selected insertion is accepted. @param first - Clipped leading bound. @param last - Clipped trailing bound. @param mode - Native review mode. @returns Edge decision, if represented. */
function ResolveSectionEdgeReview(
  change: SwRangeRedline,
  inserted: SwSectionNode | undefined,
  accept: boolean,
  first: SwPosition,
  last: SwPosition,
  mode: SwRedlineReviewMode,
): SwRedlineReviewRange | undefined {
  const firstText = first.GetNode().GetTextNode();
  const lastText = last.GetNode().GetTextNode();

  if (
    !accept &&
    inserted &&
    first.GetNode() === inserted &&
    lastText &&
    lastText.StartOfSectionNode() === inserted &&
    (last.GetContentIndex() > 0 || lastText.GetIndex() > inserted.GetIndex() + 1) &&
    IsWritableSectionEdge(first, last)
  ) {
    const cursor = { node: lastText, offset: last.GetContentIndex() };
    return {
      change,
      first: { node: lastText, offset: 0 },
      last: cursor,
      removeText: true,
      structural: false,
      sectionEdge: "prefix",
      reconcileOverlaps: true,
      mode,
    };
  }

  const section = firstText?.StartOfSectionNode().GetSectionNode();
  if (
    !firstText ||
    !section ||
    !(
      last.GetNode() === section.EndOfSectionNode() ||
      (last.GetNode().IsStartNode() && last.GetNode() === GetSectionRedlineEnd(section))
    ) ||
    !IsWritableSectionEdge(first, last)
  )
    return undefined;

  const wholeRange = first.compare(change.Start()) === 0 && last.compare(change.End()) === 0;
  const cursor = { node: firstText, offset: first.GetContentIndex() };
  const sectionEnd = section.EndOfSectionIndex();
  // DelFullPara receives the end sentinel after RejectRedline steps back from a following start.
  const refusesFullParagraphDeletion =
    sectionEnd - section.GetIndex() - 2 <= sectionEnd - first.GetNodeIndex();
  if (accept || refusesFullParagraphDeletion) {
    if (wholeRange)
      return {
        change,
        first: cursor,
        last: cursor,
        removeText: false,
        structural: false,
        wholeRange,
        mode,
      };
    return undefined;
  }
  return {
    change,
    first: cursor,
    last: cursor,
    removeText: true,
    structural: false,
    wholeRange,
    sectionEdge: "suffix",
    reconcileOverlaps: true,
    mode,
  };
}

/** Checks writable content without including the trailing structural delimiter in the review. @param first - Leading review position. @param last - Trailing review position. @returns Whether the range is writable. */
function IsWritableSectionEdge(first: SwPosition, last: SwPosition): boolean {
  const inclusive = last.GetNode().IsTextNode() ? 1 : 0;
  const nodes = first
    .GetNode()
    .GetNodes()
    .entries()
    .slice(first.GetNodeIndex(), last.GetNodeIndex() + inclusive);
  return nodes.every(
    /** Applies native content protection to the complete edge. @param node - Actual document node. @returns Whether that node can be reviewed. */
    (node) => !IsProtectedContent(node),
  );
}

/** Shows stored review records and resolves their real body intervals without changing a prior partial selection. @param manager - Document redline owner. @param ranges - Preflight decisions. @param accept - Review direction. @returns Live review ranges for the undo group. */
export function ShowRedlinesForReview(
  manager: DocumentRedlineManager,
  ranges: readonly SwRedlineReviewRange[],
  accept: boolean,
): readonly SwRedlineReviewRange[] {
  const stored = new Set<SwRangeRedline>();
  for (const range of ranges) if (range.stored) stored.add(range.change);
  if (!stored.size) return ranges;
  const bounds = ranges.map(
    /** Keeps only clipped boundaries registered during expansion. @param range - Original draft decision. @returns Optional tracked endpoints. */
    (range) => {
      const { change, first, last } = range;
      if (range.section || range.wholeRange) return { first: undefined, last: undefined };
      return {
        first:
          range.sectionEdge === "prefix" ||
          (first.node === change.Start().GetNode() &&
            first.offset === change.Start().GetContentIndex())
            ? undefined
            : new SwPosition(first.node, first.offset, "redline", "before"),
        last:
          range.sectionEdge === "suffix" ||
          (last.node === change.End().GetNode() && last.offset === change.End().GetContentIndex())
            ? undefined
            : new SwPosition(last.node, last.offset, "redline", "after"),
      };
    },
  );
  try {
    manager.ShowChanges(stored);
    const reconcile = HasIndependentRedlineOverlaps(manager.GetRedlineTable().entries());
    const ready: SwRedlineReviewRange[] = [];
    for (const [index, requested] of ranges.entries()) {
      const change = requested.change,
        limits = bounds[index];
      const range = ResolveRedlineReviewRange(
        change,
        accept,
        limits?.first ?? change.Start(),
        limits?.last ?? change.End(),
        reconcile,
        requested.mode,
        requested.movedId,
      );
      if (!range || range.stored) return [];
      ready.push(range);
    }
    return ready;
  } finally {
    for (const range of bounds) {
      range.first?.Dispose();
      range.last?.Dispose();
    }
  }
}

/** Checks successive native layers that a bulk rejection may expose. @param change - Original deletion range. @returns Whether all exposed layers are represented. */
function SupportsReviewStack(change: SwRangeRedline): boolean {
  for (let data = change.GetRedlineData().GetNext(); data; data = data.GetNext()) {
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

/** Checks writable text and complete named sections within a native review. @param first - Native start. @param last - Native end. @param allowSections - Whether named sections are represented for this review. @returns Whether the range can be reviewed. */
function IsReviewableTextRange(
  first: SwPosition,
  last: SwPosition,
  allowSections = false,
): boolean {
  return (
    GetDeleteAndJoinNodes(first.GetNode(), last.GetNode())?.every(
      /** Requires writable original nodes in the represented families. @param node - Native node. @returns Whether the node can be reviewed. */
      (node) => (allowSections || node.GetTextNode() !== null) && !IsProtectedContent(node),
    ) ?? false
  );
}
