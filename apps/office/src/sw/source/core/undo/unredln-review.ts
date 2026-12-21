/** @fileoverview Native acceptance and rejection history for Writer text redlines. */
import { RedlineType } from "../../../../svx/inc/ctredlin";
import { RedlineFlags } from "../../../inc/IDocumentRedlineAccess";
import { SwPaM, SwPosition } from "../crsr/pam";
import {
  HasIndependentRedlineOverlaps,
  ResolveRedlineReviewRange,
  type SwRedlineReviewRange,
} from "../doc/DocumentRedlineManager-review";
import {
  GetAllValidSectionRedlineRanges,
  GetInsertedRedlineSection,
} from "../doc/docredln.section";
import type { SwRangeRedline, SwRedlineTable, SwRedlineData } from "../doc/docredln";
import { sw_GetJoinFlags } from "../doc/docedt";
import { SwUndoRedlineEntries } from "./unredln-entries";
import { SwUndoRejectRedlineFormat } from "./unredln-format";
import { SwUndoReviewOverlaps } from "./unredln-overlap";
import { SwUndoReviewSection } from "./unredln-section-review";
import { SwUndoTableReview } from "./unredln-table";
import { SwUndoDelete } from "./undel";
import { SwUndoDeleteSectionEdge } from "./undel-section-edge";
import {
  createWriterCollapsedCursorState,
  SwRedlineSaveData,
  SwUndo,
  type SwUndoCursorState,
  type SwUndoRedoContext,
} from "./undobj";

/** Owns the original review range and the native inner deletion, if any. */
class SwUndoRedline extends SwUndo {
  private popped: SwRedlineData | undefined;
  private original: SwRedlineSaveData | undefined;
  private readonly formatting: SwUndoRejectRedlineFormat | undefined;
  private readonly deletion: SwUndoDelete | undefined;
  private readonly edgeDeletion: SwUndoDeleteSectionEdge | undefined;
  private readonly textCaret: SwUndoCursorState["point"];
  private caret: SwUndoCursorState["point"];
  private readonly tableReview: SwUndoTableReview | undefined;
  private readonly pending: SwUndoCursorState["pendingCharacterItems"];
  private retained: SwRangeRedline | undefined;
  private readonly remainders = new SwUndoRedlineEntries();
  private readonly overlaps: SwUndoReviewOverlaps | undefined;

  /** Captures the native range before changing its ownership or text. @param span - Original redline and covered portion. @param before - Current shell state. @returns Nothing. */
  public constructor(
    private readonly span: SwRedlineReviewRange,
    before: SwUndoCursorState,
  ) {
    super("");
    const { change, first, last } = span;
    this.textCaret = first;
    this.pending = before.pendingCharacterItems.Clone();
    if (span.rejectFormatting) this.formatting = new SwUndoRejectRedlineFormat(change);
    if (span.removeText && span.reconcileOverlaps) this.overlaps = new SwUndoReviewOverlaps();
    if (span.sectionEdge) this.edgeDeletion = new SwUndoDeleteSectionEdge(span);
    if (span.removeText && span.tableStart) {
      const end = new SwPosition(last.node, last.offset);
      // Native lcl_AcceptRedline passes the trailing boundary as the PaM point for DeleteRange.
      const range = new SwPaM(end, change.Start());
      try {
        this.deletion = SwUndoDelete.FromStructuralStart(range, "delete", before);
      } finally {
        range.Dispose();
        end.Dispose();
      }
    } else if (
      span.removeText &&
      span.sectionEdge !== "suffix" &&
      (first.node !== last.node || first.offset < last.offset)
    ) {
      const start = new SwPosition(first.node, first.offset),
        end = new SwPosition(last.node, last.offset),
        range = new SwPaM(end, start);
      try {
        const { joinPrev } = sw_GetJoinFlags(range);
        this.textCaret = { node: joinPrev ? last.node : first.node, offset: first.offset };
        const collapsed = createWriterCollapsedCursorState(
          first.node,
          first.offset,
          before.pendingCharacterItems,
        );
        try {
          this.deletion = new SwUndoDelete(
            first.node,
            first.offset,
            first.node
              .GetText()
              .slice(first.offset, first.node === last.node ? last.offset : undefined),
            "delete",
            undefined,
            collapsed,
            collapsed,
            first.node === last.node ? undefined : range,
          );
        } finally {
          collapsed.pendingCharacterItems.Dispose();
        }
      } finally {
        range.Dispose();
        end.Dispose();
        start.Dispose();
      }
    }
    this.caret = this.textCaret;
    if (span.structural) this.tableReview = new SwUndoTableReview(this.textCaret);
  }

  /** Returns the layer exposed by the review. @returns Registered remaining change, when present. */
  public GetRetainedChange(): SwRangeRedline | undefined {
    return this.retained;
  }

  /** Returns the surviving native caret of the accepted or rejected range. @returns Native model coordinates. */
  public GetCaret(): SwUndoCursorState["point"] {
    return this.caret;
  }

  /** Reverses text removal and reconnects the original uncut redline. @param context - Writer undo context. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    const table = context.GetDoc().GetIDocumentRedlineAccess().GetRedlineTable();
    this.remainders.Remove(table);
    this.tableReview?.Undo(context);
    this.overlaps?.RemoveSurvivingRanges();
    this.deletion?.UndoWithContext(context);
    this.edgeDeletion?.UndoWithContext(context);
    this.overlaps?.Restore();
    this.formatting?.Undo();
    this.original?.Restore();
    if (this.popped) {
      this.span.change.PushData(this.popped);
      this.popped = undefined;
    }
  }

  /** Applies native boundary selection cases and retains unresolved left and right ranges. @param context - Writer undo context. @returns Nothing. */
  protected override RedoImpl(context: SwUndoRedoContext): void {
    const manager = context.GetDoc().GetIDocumentRedlineAccess(),
      table = manager.GetRedlineTable(),
      { change, first, last } = this.span,
      start =
        this.span.sectionEdge === "prefix" || this.span.tableStart
          ? change.Start().clone()
          : new SwPosition(first.node, first.offset),
      end =
        this.span.sectionEdge === "suffix"
          ? change.End().clone()
          : new SwPosition(last.node, last.offset);
    const joinsSections =
      this.deletion !== undefined &&
      !this.span.sectionEdge &&
      first.node.StartOfSectionNode() !== last.node.StartOfSectionNode();
    try {
      const data = change.GetRedlineData();
      // lcl_RejectRedline pops a complete deletion in place. A clipped
      // selection still needs separate ranges for the surviving pieces.
      if (
        this.tableReview &&
        !this.span.removeText &&
        !this.span.formatLayer &&
        data.GetType() === RedlineType.Delete &&
        data.GetNext()?.GetType() === RedlineType.Insert &&
        start.compare(change.Start()) === 0 &&
        end.compare(change.End()) === 0
      ) {
        this.popped = change.PopData();
        this.retained = change;
      } else {
        this.original = new SwRedlineSaveData(change, table);
        this.original.Remove();
        const index = joinsSections ? 0 : this.InsertRemainders(table, start, end, false);
        const retainOuter = this.span.formatLayer === "inner";
        const retainInner =
          this.span.formatLayer === "outer" ||
          (!this.span.removeText && data.GetType() === RedlineType.Delete);
        const remainingData = retainOuter ? data : retainInner ? data.GetNext() : undefined;
        if (remainingData)
          this.retained = this.remainders.Insert(
            table,
            index,
            start,
            end,
            /** Retains the native remaining layer after a hierarchical decision. @returns Retained metadata. */
            () => remainingData.Clone(!retainOuter),
          );
      }
      const flags = manager.GetRedlineFlags();
      try {
        manager.SetRedlineFlags(flags & ~(RedlineFlags.On | RedlineFlags.Ignore));
        this.formatting?.Redo();
        const deleteContent =
          /** Removes the represented native whole nodes, then the remaining text portion. @returns Nothing. */
          () => {
            this.edgeDeletion?.RedoWithContext(context);
            this.deletion?.RedoWithContext(context);
          };
        if (this.overlaps && (this.deletion || this.edgeDeletion) && !joinsSections) {
          const physicalStart =
            this.span.sectionEdge === "suffix" ? new SwPosition(first.node, 0) : start;
          try {
            this.overlaps.Delete(
              table,
              change,
              physicalStart,
              end,
              deleteContent,
              this.edgeDeletion !== undefined,
            );
          } finally {
            if (physicalStart !== start) physicalStart.Dispose();
          }
        } else deleteContent();
        if (joinsSections) this.InsertRemainders(table, start, end, true);
        if (this.edgeDeletion) this.caret = this.edgeDeletion.GetCaret();
        if (this.tableReview) {
          const cursor = createWriterCollapsedCursorState(
            this.textCaret.node,
            this.textCaret.offset,
            this.pending,
          );
          try {
            this.caret = this.tableReview.Apply(
              context,
              cursor,
              this.span.removeText,
              data.GetType(),
            );
          } finally {
            cursor.pendingCharacterItems.Dispose();
          }
        }
      } finally {
        manager.SetRedlineFlags(flags);
      }
    } finally {
      end.Dispose();
      start.Dispose();
    }
  }

  /** Reattaches both surviving fragments of a clipped review. @param table - Live redline table. @param start - Corrected start of the reviewed interval. @param end - Corrected end of the reviewed interval. @param normalize - Whether a join can move text to a different section. @returns Next free history slot. */
  private InsertRemainders(
    table: SwRedlineTable,
    start: SwPosition,
    end: SwPosition,
    normalize: boolean,
  ): number {
    if (this.span.wholeRange) return 0;
    const change = this.span.change;
    const next = this.InsertRemainder(table, 0, change.Start(), start, normalize);
    return this.InsertRemainder(table, next, end, change.End(), normalize);
  }

  /** Re-inserts each valid remainder of a clipped native section range. @param table - Live redline table. @param index - First remainder slot. @param first - Leading remainder position. @param last - Trailing remainder position. @param normalize - Whether to partition a cross-section fragment after a join. @returns Next remainder slot. */
  private InsertRemainder(
    table: SwRedlineTable,
    index: number,
    first: SwPosition,
    last: SwPosition,
    normalize: boolean,
  ): number {
    if (first.compare(last) >= 0) return index;
    const change = this.span.change;
    const copy =
      /** Retains the source author's complete metadata chain. @returns Owned redline metadata. */
      () => change.GetRedlineData().Clone();
    if (
      (!normalize && !GetInsertedRedlineSection(change)) ||
      first.GetNode().StartOfSectionNode() === last.GetNode().StartOfSectionNode()
    ) {
      this.remainders.Insert(table, index, first, last, copy);
      return index + 1;
    }
    for (const range of GetAllValidSectionRedlineRanges(first, last) ?? []) {
      const start = new SwPosition(range.start.node, range.start.offset, "redline", "before");
      const end = new SwPosition(range.end.node, range.end.offset, "redline", "before");
      try {
        this.remainders.Insert(table, index++, start, end, copy);
      } finally {
        end.Dispose();
        start.Dispose();
      }
    }
    return index;
  }

  /** Releases retained history and the original redline if detached. @returns Nothing. */
  public override Dispose(): void {
    this.remainders.Dispose();
    this.overlaps?.Dispose();
    this.pending.Dispose();
    this.tableReview?.Dispose();
    this.deletion?.Dispose();
    this.edgeDeletion?.Dispose();
    this.formatting?.Dispose();
    this.popped?.Dispose();
    this.original?.Dispose();
    super.Dispose();
  }
}

/** Groups one native review request and publishes the resulting model and cursor together. */
export class SwUndoReviewRedlines extends SwUndo {
  private readonly children: (SwUndoRedline | SwUndoReviewSection)[] = [];

  /** Records the original shell range and the requested review intervals. @param ranges - Changes in source order. @param accept - Whether to accept or reject. @param state - Original shell state. @param scope - Native cell selection, dialog or document traversal mode. @param groupCount - Number of top-level dialog rows in the undo label. @returns Nothing. */
  public constructor(
    private readonly ranges: readonly SwRedlineReviewRange[],
    private readonly accept: boolean,
    private readonly state: SwUndoCursorState,
    private readonly scope: boolean | "document" | "dialog" = false,
    groupCount = 0,
  ) {
    const after = createWriterCollapsedCursorState(
      state.point.node,
      state.point.offset,
      state.pendingCharacterItems,
    );
    const count =
      scope === "document"
        ? state.point.node.GetDoc().GetIDocumentRedlineAccess().GetRedlineTable().entries().length
        : groupCount;
    super(
      count > 1
        ? `${accept ? "Accept" : "Reject"} change: ${count} changes`
        : accept
          ? "Accept Change"
          : "Reject Change",
      state,
      after,
    );
    after.pendingCharacterItems.Dispose();
    this.state = { ...state, pendingCharacterItems: state.pendingCharacterItems.Clone() };
  }

  /** Reverses the original sorted review operations. @param context - Writer undo context. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    const model = this.ModelContext(context);
    for (const child of [...this.children].reverse()) child.UndoWithContext(model);
    context.GetDoc().NotifyModelChange({ kind: "redline-table-changed" });
  }

  /** Reviews explicit selections back to front and caret-based structural groups in source order. @param context - Writer undo context. @returns Nothing. */
  protected override RedoImpl(context: SwUndoRedoContext): void {
    const model = this.ModelContext(context),
      doc = context.GetDoc(),
      changes = doc.GetIDocumentRedlineAccess().GetRedlineTable().entries(),
      point =
        this.scope === "document"
          ? new SwPosition(this.state.point.node, this.state.point.offset)
          : undefined,
      mark =
        point && this.state.mark
          ? new SwPosition(this.state.mark.node, this.state.mark.offset)
          : undefined;
    try {
      if (this.children.length) {
        for (const child of this.children) child.RedoWithContext(model);
      } else if (this.scope === "document") {
        const reconcileOverlaps = HasIndependentRedlineOverlaps(changes);
        for (;;) {
          const last = changes.at(-1);
          if (!last) break;
          const range = ResolveRedlineReviewRange(
            last,
            this.accept,
            last.Start(),
            last.End(),
            true,
            "document",
          );
          if (!range) break;
          this.Review({ ...range, reconcileOverlaps }, model);
        }
      } else if (this.scope === "dialog") {
        for (const requested of this.ranges) {
          const change = requested.change;
          if (!changes.includes(change)) continue;
          const range = ResolveRedlineReviewRange(
            change,
            this.accept,
            change.Start(),
            change.End(),
            requested.reconcileOverlaps,
            requested.mode,
            requested.movedId,
          );
          if (range) this.Review(range, model);
        }
      } else {
        const inTable = this.ranges.some(
            /** Finds associated structural changes. @param range - Original change. @returns Whether structural. */
            (range) => range.structural,
          ),
          ordered = inTable && !this.scope ? this.ranges : [...this.ranges].reverse();
        for (const range of ordered) {
          if (!changes.includes(range.change)) continue;
          const live =
            range.movedId === undefined
              ? range
              : ResolveRedlineReviewRange(
                  range.change,
                  this.accept,
                  range.change.Start(),
                  range.change.End(),
                  true,
                  range.mode,
                  range.movedId,
                );
          if (live) this.Review(live, model);
        }
      }
      const originalPoint = point?.GetNode().GetTextNode(),
        originalMark = mark?.GetNode().GetTextNode();
      if (point && originalPoint) {
        this.SetAfterCursor({
          activeParagraph: originalPoint,
          pendingCharacterItems: this.state.pendingCharacterItems,
          point: { node: originalPoint, offset: point.GetContentIndex() },
          ...(mark && originalMark && mark.compare(point) !== 0
            ? { mark: { node: originalMark, offset: mark.GetContentIndex() } }
            : {}),
        });
      } else {
        const caret = this.children.at(-1)?.GetCaret();
        if (caret) {
          const position = new SwPosition(caret.node, caret.offset);
          try {
            this.SetAfterCursorPosition(position);
          } finally {
            position.Dispose();
          }
        }
      }
    } finally {
      mark?.Dispose();
      point?.Dispose();
    }
    doc.NotifyModelChange({ kind: "redline-table-changed" });
  }

  /** Appends one completed review operation to the native group. @param range - Current live review range. @param context - Writer history context. @returns Nothing. */
  private Review(range: SwRedlineReviewRange, context: SwUndoRedoContext): void {
    if (range.section) {
      const child = new SwUndoReviewSection(
        range.change,
        range.section,
        range.first,
        range.removeText,
      );
      child.RedoWithContext(context);
      this.children.push(child);
      return;
    }
    let live: SwRedlineReviewRange | undefined = range;
    const movedId = range.movedId;
    while (live) {
      const child: SwUndoRedline = new SwUndoRedline(live, this.state);
      child.RedoWithContext(context);
      this.children.push(child);
      const retained = child.GetRetainedChange();
      if (!retained || movedId === undefined) break;
      const data = retained.GetRedlineData();
      if (data.GetMovedID() !== movedId && data.GetNext()?.GetMovedID() !== movedId) break;
      live = ResolveRedlineReviewRange(
        retained,
        this.accept,
        retained.Start(),
        retained.End(),
        true,
        "move",
        movedId,
      );
    }
  }

  /** Suppresses intermediate cursor changes inside the grouped operation. @param context - Outer action context. @returns Native context for grouped children. */
  private ModelContext(context: SwUndoRedoContext): SwUndoRedoContext {
    return {
      /** Borrows the outer document. @returns Writer document. */
      GetDoc: () => context.GetDoc(),
      /** Releases intermediate selection items and leaves the outer action in charge of the cursor. @param state - Intermediate cursor. @returns Nothing. */
      RestoreCursor: (state) => state.pendingCharacterItems.Dispose(),
    };
  }

  /** Disposes all child actions and retained shell state. @returns Nothing. */
  public override Dispose(): void {
    this.state.pendingCharacterItems.Dispose();
    for (const child of this.children) child.Dispose();
    super.Dispose();
  }
}
