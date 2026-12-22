/** @fileoverview Implements bounded Writer delete and join undo payloads from pinned undel.cxx. */

import { textUndoRewriter } from "./undobj";
import type { SwRangeRedline } from "../doc/docredln";
import { RedlineFlags } from "../../../inc/IDocumentRedlineAccess";
import { SwUndoReviewOverlaps } from "./unredln-overlap";
import { GetDeleteAndJoinNodes, sw_GetJoinFlags } from "../doc/docedt";
import { RndStdIds } from "../../../../svx/inc/swframetypes";
import { SwFlyFrameFormat } from "../layout/atrfrm";
import { GetFlyDeletionSource, GetUndoFlySection, SwUndoDelLayFormat } from "./undobj1";
import { SwInsertFlags } from "../../../inc/IDocumentContentOperations";
import { RES_CHRATR_BEGIN, RES_CHRATR_END, RES_BREAK, RES_PAGEDESC } from "../../../inc/hintids";
import { SwNodeRange } from "../../../inc/ndindex";
import type { SwNode, SwTableNode } from "../docnode/node";
import type { SfxPoolItem } from "../../../../svl/source/items/poolitem";
import { SwDeleteNodeRangeHistory } from "./undel-section-edge";
import { SwPaM, SwPosition } from "../crsr/pam";
import { SwHistory } from "./rolbck";
import type { SfxUndoAction } from "../../../../svl/source/undo/undo";
import { SwNodes } from "../docnode/nodes";
import { SwTextNode, type SwTextFragment } from "../txtnode/ndtxt";
import type { SwUndoNodes } from "./docundo";
import {
  DeleteUndoRange,
  GetUndoTextNode,
  SwUndo,
  SwRedlineSaveData,
  createWriterCollapsedCursorState,
  createWriterUndoCursorState,
  type SwUndoCursorState,
  type SwUndoRedoContext,
} from "./undobj";

/** Identifies the two single-character deletion directions grouped separately by Writer. */
export type SwUndoDeleteDirection = "backspace" | "delete";

/** Character class retained by SwUndoDelete::CanGrouping. */
export type SwUndoDeleteGroup = "delimiter" | "word";

/** Reversible registered text deletion retaining raw boundary strings and original native attribute history. */
export class SwUndoDelete extends SwUndo {
  private m_aSttStr: string;
  private m_aEndStr: string | undefined;
  private m_pHistory: SwHistory | undefined;
  private m_pFlyHistory: SwHistory | undefined;
  private m_bJoinNext = true;
  private m_nEndContent = 0;
  private m_aSelectedNodes: readonly SwTextNode[] | undefined;
  private readonly m_aUndoNodeIds: number[] = [];
  private readonly m_pNodeRangeHistory: SwDeleteNodeRangeHistory | undefined;
  private m_pSectionRedlines: SwUndoReviewOverlaps | undefined;
  private m_pStructuralStart: SwNode | undefined;
  private m_pTrailingText: SwTextFragment | undefined;
  private m_pTrailingSectionEnd: SwNode | undefined;
  private m_pOriginalSectionEnd: SwNode | undefined;
  private afterRecorded = false;
  private redline: SwRedlineSaveData | undefined;

  /** Creates one delete action. @param paragraph - First boundary. @param start - Deleted range start. @param deletedText - Removed native start string. @param direction - Backspace or forward delete. @param group - Optional character grouping class. @param before - Normalized cursor before deletion. @param after - Cursor after deletion. @param selection - Optional cross-node selection with native join direction. @returns Nothing. */
  public constructor(
    private readonly paragraph: SwTextNode,
    private start: number,
    deletedText: string,
    private readonly direction: SwUndoDeleteDirection,
    private readonly group: SwUndoDeleteGroup | undefined,
    before: SwUndoCursorState,
    after: SwUndoCursorState,
    selection?: SwPaM,
  ) {
    super(selection ? "Delete Paragraphs" : "Delete $1", before, after);
    this.m_bCacheComment = false;
    if (deletedText.length === 0 && selection === undefined)
      throw new Error("SwUndoDelete requires non-empty text.");
    this.m_aSttStr = deletedText;
    const history = new SwHistory();
    const startNode = selection?.Start().GetNode();
    const structuralStart =
      startNode && (startNode.GetSectionNode() || startNode.FindTableNode() === startNode);
    if (!structuralStart)
      history.CopyAttr(paragraph.GetpSwpHints(), paragraph.GetIndex(), 0, paragraph.Len(), true);
    if (selection && startNode && structuralStart) {
      const first = startNode;
      const end = selection.End();
      this.m_pStructuralStart = first;
      this.m_bJoinNext = selection.GetPoint() === end;
      this.m_nEndContent = end.GetContentIndex();
      this.m_pNodeRangeHistory = new SwDeleteNodeRangeHistory();
      this.m_pSectionRedlines = new SwUndoReviewOverlaps();
      if (this.m_bJoinNext) {
        const nodes = first.GetNodes();
        for (let index = paragraph.GetIndex() + 1; index + 1 < nodes.Count(); ++index) {
          const candidate = nodes.at(index);
          if (
            !candidate.IsEndNode() ||
            !candidate.StartOfSectionNode().GetSectionNode() ||
            candidate.StartOfSectionNode().GetIndex() < first.GetIndex()
          )
            break;
          this.m_pOriginalSectionEnd ??= candidate;
          this.m_pTrailingSectionEnd = candidate;
        }
      }
    } else if (selection !== undefined) {
      const end = selection.End(),
        last = end.GetNode() as SwTextNode;
      const selected = GetDeleteAndJoinNodes(selection.Start().GetNode(), last);
      if (!selected || selected.length < 2)
        throw new Error(
          "SwUndoDelete requires text nodes in one section or across named sections in a common story, with distinct endpoints.",
        );
      if (
        selected.some(
          /** Detects structural nodes requiring separately retained native ranges. @param node - Original selected node. @returns Whether structure is present. */
          (node) => !node.IsTextNode(),
        )
      ) {
        this.m_pNodeRangeHistory = new SwDeleteNodeRangeHistory();
        this.m_pSectionRedlines = new SwUndoReviewOverlaps();
        this.m_aSelectedNodes = [paragraph, last];
      } else this.m_aSelectedNodes = selected as SwTextNode[];
      this.m_nEndContent = end.GetContentIndex();
      this.m_aEndStr = last.GetText().slice(0, this.m_nEndContent);
      this.m_bJoinNext = selection.GetPoint() === end;
      const firstDirect = paragraph.GetpSwAttrSet(),
        lastDirect = last.GetpSwAttrSet();
      if (firstDirect !== undefined) history.CopyFormatAttr(firstDirect, paragraph.GetIndex());
      history.CopyAttr(last.GetpSwpHints(), last.GetIndex(), 0, last.Len(), true);
      if (lastDirect !== undefined) history.CopyFormatAttr(lastDirect, last.GetIndex());
      history.AddColl(paragraph.GetTextFormatColl(), paragraph.GetIndex(), paragraph.GetNodeType());
      history.AddColl(last.GetTextFormatColl(), last.GetIndex(), last.GetNodeType());
      const undoNodes = paragraph.GetDoc().GetUndoManager().GetUndoNodes();
      if (!this.m_pNodeRangeHistory)
        for (const node of this.m_aSelectedNodes)
          if (node !== (this.m_bJoinNext ? paragraph : last))
            this.m_aUndoNodeIds.push(undoNodes.RetainNode(node));
    }
    this.m_pHistory = history.Count() === 0 ? undefined : history;
  }

  /** Captures the DeleteRange history when only the trailing boundary is text. @param range - Native structural range. @param direction - Key direction. @param before - Cursor to restore on undo. @returns Original delete action. */
  public static FromStructuralStart(
    range: SwPaM,
    direction: SwUndoDeleteDirection,
    before: SwUndoCursorState,
  ): SwUndoDelete {
    const last = range.End().GetNode() as SwTextNode;
    const after = createWriterCollapsedCursorState(last, 0, before.pendingCharacterItems);
    try {
      return new SwUndoDelete(last, 0, "", direction, undefined, before, after, range);
    } finally {
      after.pendingCharacterItems.Dispose();
    }
  }

  /** Collapses the live range for export while retaining its original nodes and position owners. @param change - Live range. @param paragraphs - Original and saved nodes. @returns Callback restoring the live document after export. */
  public static DetachCopyOfTextRange(
    change: SwRangeRedline,
    paragraphs: ReadonlyMap<SwTextNode, SwTextNode>,
  ): () => void {
    const start = change.Start();
    const end = change.End();
    const leading = start.GetNode();
    const first = leading.GetTextNode();
    const last = end.GetNode().GetTextNode() as SwTextNode;
    const from = start.GetContentIndex();
    const to = end.GetContentIndex();
    const leadingAffinity = start.nContent.GetAffinity();
    const trailingAffinity = end.nContent.GetAffinity();
    const forward = change.GetPoint() === end;
    const doc = leading.GetDoc();
    const range = new SwPaM(change.GetPoint(), change.GetMark());
    range.GetPoint().SetOwnerKind("redline");
    range.GetMark().SetOwnerKind("redline");
    const target = first ?? last;
    const pending = target.GetCharacterItemsAt(from);
    const collapsed = createWriterCollapsedCursorState(target, from, pending);
    pending.Dispose();
    try {
      sw_GetJoinFlags(range);
      const deletion = first
        ? new SwUndoDelete(
            first,
            from,
            first.GetText().slice(from),
            "delete",
            undefined,
            collapsed,
            collapsed,
            range,
          )
        : SwUndoDelete.FromStructuralStart(range, "delete", collapsed);
      const restorePositions: (() => void)[] = [];
      for (const entry of doc.GetIDocumentRedlineAccess().GetRedlineTable().entries()) {
        if (entry === change) continue;
        for (const bound of entry.HasMark()
          ? [entry.GetPoint(), entry.GetMark()]
          : [entry.GetPoint()]) {
          const node = bound.GetNode().GetTextNode();
          if (!node || !paragraphs.has(node)) continue;
          const offset = bound.GetContentIndex();
          restorePositions.push(
            /** Restores adjacent redline positions at their original boundaries. @returns Nothing. */
            () => bound.Assign(node, offset),
          );
        }
      }
      for (const [source, copy] of paragraphs) {
        const all = source.SaveRedlineContentIndices(0, source.Len(), true);
        restorePositions.push(
          /** Returns the original registered content owners to this paragraph. @returns Nothing. */
          () => all(source, 0),
        );
        const leading = source === first ? from : 0;
        const trailing = source === last ? to : source.Len();
        source.SaveRedlineContentIndices(
          leading,
          trailing,
          source !== first && source !== last,
        )(copy, 0);
      }
      deletion.DeleteSelection(range);
      change.GetPoint().Assign(range.GetPoint());
      change.GetPoint().nContent.SetAffinity("before");
      change.DeleteMark();
      return /** Restores the saved model without adding a visible undo action. @returns Nothing. */ () => {
        try {
          deletion.UndoWithContext({
            /** Supplies the original native document. @returns Document. */
            GetDoc: () => doc,
            /** The registered cursor positions are restored along with other text owners. @param state - Temporary undo cursor state. @returns Nothing. */
            RestoreCursor: (state) => state.pendingCharacterItems.Dispose(),
          });
          for (const restore of restorePositions) restore();
          const start = new SwPosition(leading, from, "redline", leadingAffinity);
          const trailing = new SwPosition(last, to, "redline", trailingAffinity);
          try {
            change.Assign(forward ? trailing : start, forward ? start : trailing);
            change.GetPoint().SetOwnerKind("redline");
            change.GetMark().SetOwnerKind("redline");
          } finally {
            trailing.Dispose();
            start.Dispose();
          }
        } finally {
          deletion.Dispose();
        }
      };
    } finally {
      collapsed.pendingCharacterItems.Dispose();
      range.Dispose();
    }
  }

  /** Deletes a whole tracked deletion through the native delete action. @param range - Exact tracked span. @returns Whether text was deleted. */
  public static DeleteRedline(range: SwRangeRedline): boolean {
    const doc = range.GetPoint().GetNode().GetDoc();
    const undo = doc.GetUndoManager();
    const table = doc.GetIDocumentRedlineAccess().GetRedlineTable();
    const deletion = new SwPaM(range.GetPoint(), range.GetMark());
    try {
      if (!undo.DoesUndo()) {
        if (!doc.GetDocumentContentOperationsManager().DeleteAndJoin(deletion)) return false;
        if (table.Remove(range)) range.Dispose();
        return true;
      }
      sw_GetJoinFlags(deletion);
      const start = deletion.Start(),
        end = deletion.End();
      const first = start.GetNode() as SwTextNode,
        last = end.GetNode() as SwTextNode;
      const offset = start.GetContentIndex();
      const pending = first.GetCharacterItemsAt(offset);
      const before = createWriterUndoCursorState(
        first,
        offset,
        last,
        end.GetContentIndex(),
        first,
        pending,
      );
      pending.Dispose();
      const action = new SwUndoDelete(
        first,
        offset,
        first.GetText().slice(offset, first === last ? end.GetContentIndex() : undefined),
        "delete",
        undefined,
        before,
        before,
        first === last ? undefined : deletion,
      );
      before.pendingCharacterItems.Dispose();
      action.redline = new SwRedlineSaveData(range, table);
      action.redline.Remove();
      if (!action.DeleteSelection(deletion)) {
        action.redline.Restore();
        action.Dispose();
        return false;
      }
      action.SetAfterDelete(deletion.GetPoint());
      undo.AddUndoAction(action);
      return true;
    } finally {
      deletion.Dispose();
    }
  }

  /** Reads the current fragment after any grouping. @returns Writer resource substitutions. */
  protected override GetRewriter() {
    return textUndoRewriter(this.m_aSttStr);
  }
  /** Absorbs adjacent same-direction single-character deletions. @param nextAction - Newer action candidate. @returns True when grouped. */
  public override Merge(nextAction: SfxUndoAction<SwUndoRedoContext>): boolean {
    if (
      !(nextAction instanceof SwUndoDelete) ||
      this.group === undefined ||
      nextAction.group !== this.group ||
      nextAction.direction !== this.direction ||
      nextAction.paragraph !== this.paragraph
    )
      return false;
    if (
      this.direction === "backspace" &&
      nextAction.start + nextAction.m_aSttStr.length === this.start
    ) {
      this.start = nextAction.start;
      this.m_aSttStr = nextAction.m_aSttStr + this.m_aSttStr;
    } else if (this.direction === "delete" && nextAction.start === this.start) {
      this.m_aSttStr += nextAction.m_aSttStr;
    } else return false;
    this.SetAfterCursor(nextAction.GetAfterCursorState(this.paragraph.GetDoc()));
    return true;
  }

  /** Records the completed deletion cursor. @param position - Current native point or full shell cursor after deletion. @returns Nothing. */
  public SetAfterDelete(position: SwPosition | SwUndoCursorState): void {
    if (position instanceof SwPosition) this.SetAfterCursorPosition(position);
    else this.SetAfterCursor(position);
    this.afterRecorded = true;
  }

  /** Reports retained deleted text and native hint history without a document snapshot. @returns Approximate payload units. */
  public override GetPayloadSize(): number {
    let middle = 0;
    for (const node of this.m_aSelectedNodes?.slice(1, -1) ?? [])
      middle += node.Len() + (node.GetpSwpHints()?.Count() ?? 0) * 4;
    return (
      this.m_aSttStr.length +
      (this.m_aEndStr?.length ?? 0) +
      (this.m_pTrailingText?.text.length ?? 0) +
      (this.m_pTrailingText?.hints.Count() ?? 0) * 4 +
      middle +
      (this.m_pHistory?.Count() ?? 0) * 4
    );
  }

  /** Releases removed text when history drops this action. @returns Nothing. */
  public override Dispose(): void {
    const undoNodes = this.paragraph.GetDoc().GetUndoManager().GetUndoNodes();
    for (const id of this.m_aUndoNodeIds.splice(0)) undoNodes.Release(id);
    this.m_pNodeRangeHistory?.Dispose(this.paragraph.GetDoc());
    this.m_pSectionRedlines?.Dispose();
    this.m_aSelectedNodes = undefined;
    this.m_aEndStr = undefined;
    this.m_pTrailingText?.hints.Dispose();
    this.m_pTrailingText = undefined;
    this.m_pHistory?.Dispose();
    this.m_pHistory = undefined;
    this.m_pFlyHistory?.Dispose();
    this.m_pFlyHistory = undefined;
    this.m_aSttStr = "";
    this.redline?.Dispose();
    super.Dispose();
  }

  /** Restores removed text and hints. @param context - Active Writer context. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    this.m_pSectionRedlines?.RemoveSurvivingRanges();
    if (this.m_aSelectedNodes !== undefined) {
      this.UndoSelectedNodes(context);
    } else if (this.m_pStructuralStart) {
      const doc = context.GetDoc();
      const node = GetUndoTextNode(doc, this.paragraph);
      const trailing = this.m_pTrailingText;
      const sectionEnd = this.m_pOriginalSectionEnd;
      if (trailing) {
        node.ReplaceRange(0, 0, trailing, true);
        this.m_pTrailingText = undefined;
      }
      const restoreBoundary =
        /** Returns the surviving paragraph to its original enclosing section. @returns Nothing. */
        () => {
          if (sectionEnd)
            doc.GetDocumentContentOperationsManager().MoveDeleteBoundary(node, sectionEnd);
        };
      this.m_pNodeRangeHistory?.Restore(doc, restoreBoundary);
      this.m_pFlyHistory?.Rollback(doc);
      this.m_pFlyHistory = undefined;
    } else {
      const doc = context.GetDoc();
      const node = GetUndoTextNode(doc, this.paragraph);
      node.ClearSwpHintsArr(true);
      node.InsertText(this.m_aSttStr, this.start, SwInsertFlags.NOHINTEXPAND);
      this.m_pHistory?.TmpRollback(doc, 0, false);
    }
    this.m_pSectionRedlines?.Restore();
    this.redline?.Restore();
  }

  /** Removes floating frames anchored in fully selected middle paragraphs before joining. @param range - Live selection. @returns Whether the selection was deleted. */
  public DeleteSelection(range: SwPaM): boolean {
    const start = range.Start();
    const end = range.End();
    const doc = start.GetNode().GetDoc();
    if (start.GetNodeIndex() + 1 < end.GetNodeIndex()) {
      for (const format of [...doc.GetSpzFrameFormats()].reverse()) {
        if (!(format instanceof SwFlyFrameFormat)) continue;
        const anchor = format.GetAnchor();
        const node = anchor.GetAnchorNode();
        const type = anchor.GetAnchorId();
        if (
          !node ||
          (type !== RndStdIds.FLY_AT_CHAR && type !== RndStdIds.FLY_AT_PARA) ||
          node.GetIndex() <= start.GetNodeIndex() ||
          node.GetIndex() >= end.GetNodeIndex() ||
          !GetUndoFlySection(format)
        )
          continue;
        this.m_pFlyHistory ??= new SwHistory();
        this.m_pFlyHistory.AddDeleteFly(format);
      }
    }
    const manager = doc.GetDocumentContentOperationsManager();
    const nodeHistory = this.m_pNodeRangeHistory;
    if (!nodeHistory) return manager.DeleteAndJoin(range);
    const apply =
      /** Captures content and moves the original nodes to the undo array. @returns Whether the selection was deleted. */
      () => {
        nodeHistory.SaveSelection(range);
        const retain =
          /** Retains the moved original nodes with their saved offsets. @param ranges - Original node intervals. @returns Nothing. */
          (ranges: Parameters<SwDeleteNodeRangeHistory["Retain"]>[1]) =>
            nodeHistory.Retain(doc, ranges);
        if (!this.m_pStructuralStart) return manager.DeleteAndJoin(range, retain);
        this.m_pTrailingText = manager.DeleteStructuralRange(
          range,
          this.m_pTrailingSectionEnd,
          retain,
        );
        return this.m_pTrailingText !== undefined;
      };
    const redlines = doc.GetIDocumentRedlineAccess();
    const table = redlines.GetRedlineTable();
    if (!this.m_pSectionRedlines || redlines.GetRedlineFlags() & RedlineFlags.Ignore)
      return apply();
    const crossSection =
      start.GetNode().StartOfSectionNode() !== end.GetNode().StartOfSectionNode();
    const consumed =
      crossSection && !this.m_pStructuralStart
        ? (this.m_bJoinNext ? end : start).GetNode().GetTextNode()
        : null;
    return this.m_pSectionRedlines.Delete(
      table,
      undefined,
      start,
      end,
      apply,
      crossSection && !this.m_pStructuralStart,
      consumed ?? undefined,
    );
  }

  /** Deletes a single text interval and retains intersecting changes for list conversion. @returns Nothing. */
  public DeleteTextRange(): void {
    const doc = this.paragraph.GetDoc(),
      redlines = doc.GetIDocumentRedlineAccess();
    const end = this.start + this.m_aSttStr.length;
    if (
      redlines.GetRedlineFlags() & RedlineFlags.Ignore ||
      !redlines.GetRedlineTable().entries().length
    ) {
      DeleteUndoRange(doc, this.paragraph, this.start, end);
      return;
    }
    const first = new SwPosition(this.paragraph, this.start, "redline"),
      last = new SwPosition(this.paragraph, end, "redline");
    try {
      this.m_pSectionRedlines ??= new SwUndoReviewOverlaps();
      this.m_pSectionRedlines.Delete(
        redlines.GetRedlineTable(),
        undefined,
        first,
        last,
        /** Erases only this retained interval. @returns Nothing. */ () =>
          DeleteUndoRange(doc, this.paragraph, this.start, end),
      );
    } finally {
      first.Dispose();
      last.Dispose();
    }
  }

  /** Deletes the retained range again. @param context - Active Writer context. @returns Nothing. */
  protected override RedoImpl(context: SwUndoRedoContext): void {
    this.redline?.Remove();
    this.m_pHistory?.SetTmpEnd(this.m_pHistory.Count());
    if (this.m_aSelectedNodes !== undefined || this.m_pStructuralStart) {
      const selected = this.m_aSelectedNodes;
      const last = selected?.at(-1) ?? this.paragraph;
      const point = new SwPosition(
          this.m_pStructuralStart ?? this.paragraph,
          this.start,
          "redline",
        ),
        mark = new SwPosition(last, this.m_nEndContent, "redline"),
        range = new SwPaM(point, mark);
      try {
        if (this.m_pStructuralStart && this.m_bJoinNext) range.Exchange();
        this.DeleteSelection(range);
        if (!this.afterRecorded) this.SetAfterDelete(range.GetPoint());
      } finally {
        range.Dispose();
        point.Dispose();
        mark.Dispose();
      }
      return;
    }
    if (this.m_pSectionRedlines) return this.DeleteTextRange();
    DeleteUndoRange(
      context.GetDoc(),
      this.paragraph,
      this.start,
      this.start + this.m_aSttStr.length,
    );
  }

  /** Restores raw native boundary strings and fresh whole-node history around intact middle undo nodes. Boundary object identity remains the existing cursor adapter,not native recreated node indices. @param context - Writer graph. @returns Nothing. */
  private UndoSelectedNodes(context: SwUndoRedoContext): void {
    const selected = this.m_aSelectedNodes as readonly SwTextNode[],
      first = this.paragraph,
      last = selected[selected.length - 1] as SwTextNode;
    for (const node of [first, last]) {
      node.ClearSwpHintsArr(true);
      node.ResetAttr(RES_CHRATR_BEGIN, RES_CHRATR_END - 1);
      node.ResetAttr([RES_BREAK, RES_PAGEDESC]);
    }
    if (this.m_bJoinNext) {
      last.SetText(first.GetText().slice(this.start));
      first.MoveContentIndicesFrom(last, this.start);
      first.EraseText(this.start);
    }
    first.InsertText(this.m_aSttStr, this.start, SwInsertFlags.NOHINTEXPAND);
    last.InsertText(this.m_aEndStr as string, 0, SwInsertFlags.NOHINTEXPAND);
    if (this.m_pNodeRangeHistory) this.m_pNodeRangeHistory.Restore(context.GetDoc());
    else {
      const nodes = context.GetDoc().GetNodes();
      let previous = this.m_bJoinNext ? first : nodes.at(last.GetIndex() - 1);
      for (const node of selected) {
        if (nodes.indexOfOrUndefined(node) === undefined) nodes.insertTextNodeAfter(previous, node);
        previous = node;
      }
    }
    this.m_pFlyHistory?.Rollback(context.GetDoc());
    this.m_pFlyHistory = undefined;
    this.m_pHistory?.TmpRollback(context.GetDoc(), 0, false);
  }
}

/** Whole empty paragraph immediately before a table, as in DelFullPara. */
export class SwUndoDeleteBeforeTable extends SwUndo {
  private readonly history = new SwDeleteNodeRangeHistory();
  private readonly previous = new Map<number, SfxPoolItem | undefined>();

  /** Saves the table attributes that the paragraph will replace. @param paragraph - Removed empty node. @param table - Following table. @param before - Original caret. @param destination - First editable table paragraph. */
  public constructor(
    private readonly paragraph: SwTextNode,
    private readonly table: SwTableNode,
    before: SwUndoCursorState,
    private readonly destination: SwTextNode,
  ) {
    super("Delete", before, before);
    const attrs = table.GetTable().GetFrameFormat().GetAttrSet();
    for (const which of [RES_PAGEDESC, RES_BREAK]) {
      if (paragraph.GetpSwAttrSet()?.GetItemIfSet(which, false))
        this.previous.set(
          which,
          attrs.GetItemIfSet(which, false)?.Clone() as SfxPoolItem | undefined,
        );
    }
  }

  /** Transfers direct pagination and moves only the empty node into history. @returns Nothing. */
  protected override RedoImpl(): void {
    const frame = this.table.GetTable().GetFrameFormat();
    for (const which of this.previous.keys()) {
      const item = this.paragraph.GetpSwAttrSet()?.GetItemIfSet(which, false);
      if (item) frame.SetFormatAttr(item);
    }
    this.history.Move(this.paragraph, this.table, { node: this.destination, offset: 0 });
    const position = new SwPosition(this.destination, 0);
    try {
      this.SetAfterCursorPosition(position);
    } finally {
      position.Dispose();
    }
  }

  /** Restores the original node and any overridden table attributes. @param context - Active document. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    this.history.Restore(context.GetDoc());
    const frame = this.table.GetTable().GetFrameFormat();
    for (const [which, item] of this.previous) {
      if (item) frame.SetFormatAttr(item);
      else frame.ResetFormatAttr(which);
    }
  }

  /** Releases retained nodes and native item copies. @returns Nothing. */
  public override Dispose(): void {
    this.history.Dispose(this.table.GetDoc());
    for (const item of this.previous.values()) item?.Dispose();
    super.Dispose();
  }
}

/** Reversible paragraph join retaining the trailing node and both boundaries' native attribute history. */
export class SwUndoJoinParagraphs extends SwUndo {
  private readonly undoNodes: SwUndoNodes;
  private readonly removedNodeId: number;
  private readonly m_pHistory = new SwHistory();
  /** Creates one join action. @param precedingParagraphId - Surviving leading node. @param joinOffset - Original leading text length. @param removedParagraph - Removed trailing node state. @param before - Cursor before join. @param after - Cursor after join. @returns Nothing. */
  public constructor(
    private readonly precedingParagraph: SwTextNode,
    private readonly joinOffset: number,
    removedParagraph: SwTextNode,
    before: SwUndoCursorState,
    after: SwUndoCursorState,
  ) {
    super("Delete paragraph", before, after);
    this.undoNodes = precedingParagraph.GetDoc().GetUndoManager().GetUndoNodes();
    this.removedNodeId = this.undoNodes.RetainNode(removedParagraph);
    for (const node of [precedingParagraph, removedParagraph]) {
      this.m_pHistory.CopyAttr(node.GetpSwpHints(), node.GetIndex(), 0, node.Len(), true);
      const direct = node.GetpSwAttrSet();
      if (direct !== undefined) this.m_pHistory.CopyFormatAttr(direct, node.GetIndex());
      this.m_pHistory.AddColl(node.GetTextFormatColl(), node.GetIndex(), node.GetNodeType());
    }
  }

  /** Reports one removed paragraph payload. @returns Approximate serialized units. */
  public override GetPayloadSize(): number {
    const removedParagraph = this.undoNodes.GetNode(this.removedNodeId);
    return removedParagraph.Len() + this.m_pHistory.Count() * 4;
  }

  /** Releases the disconnected paragraph when history drops this action. @returns Nothing. */
  public override Dispose(): void {
    this.undoNodes.Release(this.removedNodeId);
    this.m_pHistory.Dispose();
    super.Dispose();
  }

  /** Splits the leading node and restores the exact removed node items and hints. @param context - Active Writer context. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    const document = context.GetDoc();
    const preceding = GetUndoTextNode(document, this.precedingParagraph);
    document
      .GetDocumentContentOperationsManager()
      .RestoreJoinedTextNode(
        preceding,
        this.joinOffset,
        this.undoNodes.GetNode(this.removedNodeId),
      );
    for (const node of [preceding, this.undoNodes.GetNode(this.removedNodeId)]) {
      node.ClearSwpHintsArr(true);
      node.ResetAttr(RES_CHRATR_BEGIN, RES_CHRATR_END - 1);
    }
    this.m_pHistory.TmpRollback(document, 0, false);
  }

  /** Joins the trailing node into its predecessor again. @param context - Active Writer context. @returns Nothing. */
  protected override RedoImpl(context: SwUndoRedoContext): void {
    const document = context.GetDoc();
    const preceding = GetUndoTextNode(document, this.precedingParagraph);
    this.m_pHistory.SetTmpEnd(this.m_pHistory.Count());
    document
      .GetDocumentContentOperationsManager()
      .JoinTextNodes(preceding, this.undoNodes.GetNode(this.removedNodeId));
  }
}

/** Connects the retained SwUndoDelLayFormat payload to ordinary Writer shell history. */
export class SwUndoDeleteFly extends SwUndo {
  private removed: SwUndoDelLayFormat | undefined;

  /** Records the original cursor and actual selected frame format. @param format - Document fly. @param before - Native cursor state. @returns Nothing. */
  public constructor(
    private readonly format: SwFlyFrameFormat,
    before: SwUndoCursorState,
  ) {
    const start = format.GetContent().GetContentIdx()?.GetNode();
    const first = start && start.GetNodes().at(start.GetIndex() + 1);
    super(first?.GetGrfNode() ? "Delete Image" : "Delete Frame", before, {
      ...before,
      tableSelection: false,
    });
  }

  /** Selects the restored fly after its original cursor boundary has been recovered. @param context - Writer undo context. @returns Nothing. */
  public override UndoWithContext(context: SwUndoRedoContext): void {
    super.UndoWithContext(context);
    context.RestoreFlySelection?.(this.format);
  }

  /** Leaves ordinary caret mode before the recorded object is removed again. @param context - Writer redo context. @returns Nothing. */
  public override RedoWithContext(context: SwUndoRedoContext): void {
    context.RestoreFlySelection?.();
    super.RedoWithContext(context);
  }

  /** Reconnects the retained section and format before restoring the original cursor. @param context - Writer history context. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    this.removed?.Restore();
    this.removed = undefined;
    const node = this.format.GetAnchor().GetAnchorNode();
    if (node)
      context
        .GetDoc()
        .NotifyModelChange({ kind: "node-content-changed", nodeIndex: node.GetIndex() });
  }

  /** Removes the native fly and parks the text caret at its surviving anchor. @param context - Writer history context. @returns Nothing. */
  protected override RedoImpl(context: SwUndoRedoContext): void {
    const source = GetFlyDeletionSource(this.format);
    const anchor = this.format.GetAnchor();
    const target = anchor.GetAnchorNode();
    if (!source) throw new Error("Writer fly deletion requires a connected layout format.");
    if (!target) {
      const before = this.GetBeforeCursorState(context.GetDoc());
      const inside = before.point.node.GetFlyFormat() === this.format;
      const node = inside ? context.GetDoc().paragraphs[0] : before.point.node;
      const point = node && new SwPosition(node, inside ? 0 : before.point.offset);
      try {
        this.removed = new SwUndoDelLayFormat(source);
        if (point) this.SetAfterCursorPosition(point);
      } finally {
        before.pendingCharacterItems.Dispose();
        point?.Dispose();
      }
      return;
    }
    const offset = anchor.GetAnchorContentOffset();
    const point = new SwPosition(target, offset);
    try {
      this.removed = new SwUndoDelLayFormat(source);
      if (target.IsStartNode()) {
        const next = SwNodes.GoNext(point);
        if (next?.IsTextNode() && next.FindFlyStartNode() === target)
          this.SetAfterCursorPosition(point);
      } else this.SetAfterCursorPosition(point);
      context
        .GetDoc()
        .NotifyModelChange({ kind: "node-content-changed", nodeIndex: target.GetIndex() });
    } finally {
      point.Dispose();
    }
  }

  /** Releases detached format and section ownership if the history entry expires. @returns Nothing. */
  public override Dispose(): void {
    super.Dispose();
    this.removed?.Dispose();
    this.removed = undefined;
  }
}

/** Groups the native node move and fly removal for Unfloat Frame Content. */
export class SwUndoUnfloatFly extends SwUndo {
  private removed: SwUndoDelLayFormat | undefined;

  /** Stores the original node range and anchor for one grouped unfloat. @param format - Selected layout format. @param first - First node moved out of the frame. @param destination - Surviving original insertion boundary. @param before - Original shell cursor. @returns Nothing. */
  public constructor(
    private readonly format: SwFlyFrameFormat,
    private readonly first: SwNode,
    private readonly destination: SwTextNode,
    before: SwUndoCursorState,
  ) {
    super("Unfloat Frame Content", before, { ...before, tableSelection: false });
  }

  /** Returns to the restored native layout selection after the original content is back. @param context - Writer history context. @returns Nothing. */
  public override UndoWithContext(context: SwUndoRedoContext): void {
    super.UndoWithContext(context);
    context.RestoreFlySelection?.(this.format);
  }

  /** Leaves frame selection and applies the grouped move and deletion. @param context - Writer history context. @returns Nothing. */
  public override RedoWithContext(context: SwUndoRedoContext): void {
    context.RestoreFlySelection?.();
    super.RedoWithContext(context);
  }

  /** Restores the fly before moving its original content back from the anchor. @returns Nothing. */
  protected override UndoImpl(): void {
    this.removed?.Restore();
    this.removed = undefined;
    this.Move(this.destination, this.GetSectionEnd());
  }

  /** Moves the original nodes before the anchor and retains the empty frame for undo. @returns Nothing. */
  protected override RedoImpl(): void {
    const offset = this.format.GetAnchor().GetAnchorContentOffset();
    this.Move(this.GetSectionEnd(), this.destination);
    const source = GetFlyDeletionSource(this.format);
    if (!source) throw new Error("Writer unfloat requires its emptied layout format.");
    this.removed = new SwUndoDelLayFormat(source);
    const point = new SwPosition(this.destination, offset);
    try {
      this.SetAfterCursorPosition(point);
    } finally {
      point.Dispose();
    }
  }

  /** Disposes only the detached empty fly when the history entry expires. @returns Nothing. */
  public override Dispose(): void {
    this.removed?.Dispose();
    this.removed = undefined;
    super.Dispose();
  }

  /** Resolves the attached original fly's closing boundary. @returns Original fly end node. */
  private GetSectionEnd(): SwNode {
    const start = this.format.GetContent().GetContentIdx()?.GetNode();
    if (!start?.IsStartNode()) throw new Error("Writer unfloat requires its original section.");
    return start.EndOfSectionNode();
  }

  /** Moves the retained source range between its two native owners. @param end - Exclusive original boundary. @param destination - Insertion boundary. @returns Nothing. */
  private Move(end: SwNode, destination: SwNode): void {
    const range = new SwNodeRange(this.first, end);
    try {
      if (
        !this.format
          .GetDoc()
          .GetDocumentContentOperationsManager()
          .MoveNodeRange(range, destination)
      )
        throw new Error("Writer could not move the original frame content.");
    } finally {
      range.Dispose();
    }
  }
}
