/** @fileoverview Records a Writer DeleteAndJoin action without removing pending deleted text. */
import { RedlineType } from "../../../../svx/inc/ctredlin";
import { DateTime } from "../../../../tools/source/datetime/datetime";
import { RedlineFlags } from "../../../inc/IDocumentRedlineAccess";
import { SwPosition } from "../crsr/pam";
import type { SwRecordDeletion } from "../doc/DocumentRedlineManager-delete";
import { GetAllValidSectionRedlineRanges } from "../doc/docredln.section";
import { SwRedlineData, type SwRedlineTable } from "../doc/docredln";
import {
  createWriterCollapsedCursorState,
  SwRedlineSaveData,
  SwUndo,
  type SwUndoCursorState,
  type SwUndoRedoContext,
} from "./undobj";
import { SwUndoRedlineEntries } from "./unredln-entries";
import { SwUndoReviewRedlines } from "./unredln-review";

/** Keeps native pending deletion ranges and the ordinary cancellation of the author's own insertions together. */
export class SwUndoRecordedDelete extends SwUndo {
  private readonly timestamp = new DateTime(DateTime.SYSTEM);
  private readonly inserted = new SwUndoRedlineEntries();
  private readonly merged: SwRedlineSaveData[] = [];
  private readonly ownInsert: SwUndoReviewRedlines | undefined;

  /** Captures the native record-deletion and cursor ranges. @param plan - Planned model changes. @param before - Actual shell state. @returns Nothing. */
  public constructor(
    private readonly plan: SwRecordDeletion,
    before: SwUndoCursorState,
  ) {
    const after = createWriterCollapsedCursorState(
      plan.point.node,
      plan.point.offset,
      before.pendingCharacterItems,
    );
    super("Delete", before, after);
    after.pendingCharacterItems.Dispose();
    if (plan.cancelled.length)
      this.ownInsert = new SwUndoReviewRedlines(plan.cancelled, false, before);
  }

  /** Removes recorded metadata and restores cancelled insertions. @param context - Active Writer history. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    const doc = context.GetDoc();
    this.inserted.Remove(doc.GetIDocumentRedlineAccess().GetRedlineTable());
    for (const original of this.merged.splice(0)) original.Restore();
    this.ownInsert?.UndoWithContext(this.ModelContext(context));
    doc.NotifyModelChange({ kind: "redline-table-changed" });
  }

  /** Appends the actual pending deletion ranges after any physical cancellation. @param context - Active Writer history. @returns Nothing. */
  protected override RedoImpl(context: SwUndoRedoContext): void {
    const doc = context.GetDoc(),
      access = doc.GetIDocumentRedlineAccess(),
      table = access.GetRedlineTable(),
      caret = new SwPosition(this.plan.point.node, this.plan.point.offset),
      ranges = this.plan.ranges.map(
        /** Registers range endpoints so own-insertion cancellation can retarget them. @param range - Original text span. @returns Live range coordinates. */
        ({ first, last }) =>
          [
            new SwPosition(first.node, first.offset),
            new SwPosition(last.node, last.offset),
          ] as const,
      );
    const partitions: SwPosition[] = [];
    try {
      this.ownInsert?.RedoWithContext(this.ModelContext(context));
      const data = new SwRedlineData(RedlineType.Delete, this.plan.author, this.timestamp, 0, "");
      const combine = !(access.GetRedlineFlags() & RedlineFlags.DontCombineRedlines);
      const candidates: { start: SwPosition; end: SwPosition; data: SwRedlineData }[] = [];
      for (const [start, end] of ranges) {
        if (start.compare(end) >= 0) continue;
        if (start.GetNode().StartOfSectionNode() === end.GetNode().StartOfSectionNode()) {
          this.AppendCandidate(candidates, table, start, end, data, combine);
          continue;
        }
        for (const part of GetAllValidSectionRedlineRanges(start, end) ?? []) {
          const first = new SwPosition(part.start.node, part.start.offset);
          const last = new SwPosition(part.end.node, part.end.offset);
          // These positions must outlive combination and insertion along with original endpoints.
          partitions.push(first, last);
          this.AppendCandidate(candidates, table, first, last, data, combine);
        }
      }
      for (const [index, candidate] of candidates.entries())
        this.inserted.Insert(
          table,
          index,
          candidate.start,
          candidate.end,
          /** Copies the original or combined deletion information. @returns Owned metadata. */ () =>
            candidate.data.Clone(),
        );
      this.SetAfterCursorPosition(caret);
    } finally {
      for (const position of partitions) position.Dispose();
      for (const [start, end] of ranges) {
        end.Dispose();
        start.Dispose();
      }
      caret.Dispose();
    }
    doc.NotifyModelChange({ kind: "redline-table-changed" });
  }

  /** Disposes detached recorded changes and ordinary text history. @returns Nothing. */
  public override Dispose(): void {
    this.inserted.Dispose();
    for (const original of this.merged.splice(0)) original.Dispose();
    this.ownInsert?.Dispose();
    super.Dispose();
  }

  /** Groups compatible pending ranges only within a valid section owner. @param candidates - Collected pending ranges. @param table - Live redline table. @param start - Leading position. @param end - Trailing position. @param data - Metadata of the deletion. @param combine - Whether native redlines may be combined. @returns Nothing. */
  private AppendCandidate(
    candidates: { start: SwPosition; end: SwPosition; data: SwRedlineData }[],
    table: SwRedlineTable,
    start: SwPosition,
    end: SwPosition,
    data: SwRedlineData,
    combine: boolean,
  ): void {
    const combined = combine ? this.MergeAdjacent(table, start, end, data) : data;
    const previous = candidates.at(-1);
    if (
      previous &&
      previous.start.GetNode().StartOfSectionNode() === start.GetNode().StartOfSectionNode() &&
      previous.end.compare(start) >= 0
    ) {
      if (previous.end.compare(end) < 0) previous.end.Assign(end);
      if (previous.start.compare(start) > 0) previous.start.Assign(start);
    } else candidates.push({ start, end, data: combined });
  }

  /** Extends a new deletion over compatible adjacent native ranges. @param table - Live redline table. @param start - Leading bound, expanded in place. @param end - Trailing bound, expanded in place. @param data - New deletion metadata. @returns Metadata of the first matching source change when present. */
  private MergeAdjacent(
    table: SwRedlineTable,
    start: SwPosition,
    end: SwPosition,
    data: SwRedlineData,
  ): SwRedlineData {
    let original = data;
    for (const change of [...table.entries()]) {
      if (
        change.GetContentIdx() ||
        !change.HasMark() ||
        change.Start().GetNode().StartOfSectionNode() !== start.GetNode().StartOfSectionNode() ||
        change.End().GetNode().StartOfSectionNode() !== end.GetNode().StartOfSectionNode() ||
        !data.CanCombine(change.GetRedlineData())
      )
        continue;
      if (change.End().compare(start) === 0) {
        start.Assign(change.Start());
        original = change.GetRedlineData();
      } else if (change.Start().compare(end) === 0) {
        end.Assign(change.End());
      } else continue;
      const saved = new SwRedlineSaveData(change, table);
      saved.Remove();
      this.merged.push(saved);
    }
    return original;
  }

  /** Keeps final shell cursor restoration in the outer action. @param context - Outer context. @returns Native context for text cancellation. */
  private ModelContext(context: SwUndoRedoContext): SwUndoRedoContext {
    return {
      /** Borrows the current document. @returns Native owner. */
      GetDoc: () => context.GetDoc(),
      /** Disposes temporary cursor items. @param state - Intermediate cursor. @returns Nothing. */
      RestoreCursor: (state) => state.pendingCharacterItems.Dispose(),
    };
  }
}
