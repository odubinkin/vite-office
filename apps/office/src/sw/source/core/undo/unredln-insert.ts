/** @fileoverview Maintains native insertion redlines and splits pre-existing bounds around new text. */
import { RedlineType } from "../../../../svx/inc/ctredlin";
import { DateTime } from "../../../../tools/source/datetime/datetime";
import { RedlineFlags } from "../../../inc/IDocumentRedlineAccess";
import { SwPosition } from "../crsr/pam";
import { SwRedlineData } from "../doc/docredln";
import type { SwNode } from "../docnode/node";
import type { SwTextNode } from "../txtnode/ndtxt";
import { SwRedlineSaveData } from "./undobj";
import { SwUndoRedlineEntries } from "./unredln-entries";

/** One borrowed node and content offset around the source insertion boundary. */
interface Boundary {
  readonly node: SwNode;
  readonly offset: number;
}

/** One native original change detached before physical text insertion. */
interface DisplacedRedline {
  readonly saved: SwRedlineSaveData;
  readonly start: Boundary;
  readonly end: Boundary;
  readonly original: SwRedlineData;
  readonly merge: boolean;
}

/** Keeps range and text changes in the owning SwUndoInsert action. */
export class SwInsertRedline {
  private readonly timestamp = new DateTime(DateTime.SYSTEM);
  private readonly displaced: DisplacedRedline[] = [];
  private readonly replacements = new SwUndoRedlineEntries();

  /** Admits normal recording, or an untracked insertion that splits an existing redline. @param node - Insertion owner. @param offset - Original insertion boundary. @returns Owned companion when required. */
  public static Create(node: SwTextNode, offset: number): SwInsertRedline | undefined {
    const manager = node.GetDoc().GetIDocumentRedlineAccess();
    if (manager.GetRedlineFlags() & RedlineFlags.Ignore) return undefined;
    const recording = manager.IsRedlineOn();
    if (recording) return new SwInsertRedline(manager.GetRedlineAuthor());
    const entries = manager.GetRedlineTable().entries();
    if (!entries.length) return undefined;
    const point = new SwPosition(node, offset);
    try {
      const touches = entries.some(
        /** Tests the original inclusive boundary for inserting or splitting. @param change - Existing range. @returns Whether insertion touches it. */
        (change) =>
          change.HasMark() &&
          change.Start().compare(point) <= 0 &&
          change.End().compare(point) >= 0,
      );
      return touches ? new SwInsertRedline(undefined) : undefined;
    } finally {
      point.Dispose();
    }
  }

  /** Binds the original recording and author mode for future replay. @param author - Author index when recording. @returns Nothing. */
  private constructor(private readonly author: number | undefined) {}

  /** Removes ranges touching the insertion before registered offsets move. @param node - Original insertion owner. @param offset - Leading native offset. @returns Nothing. */
  public BeforeInsert(node: SwTextNode, offset: number): void {
    const table = node.GetDoc().GetIDocumentRedlineAccess().GetRedlineTable(),
      point = new SwPosition(node, offset);
    try {
      for (const change of [...table.entries()]) {
        const first = change.Start(),
          last = change.End();
        if (!change.HasMark() || first.compare(point) > 0 || last.compare(point) < 0) continue;
        const data = change.GetRedlineData(),
          merge =
            this.author !== undefined &&
            !(
              node.GetDoc().GetIDocumentRedlineAccess().GetRedlineFlags() &
              RedlineFlags.DontCombineRedlines
            ) &&
            data.CanCombine(
              new SwRedlineData(RedlineType.Insert, this.author, this.timestamp, 0, ""),
            );
        const saved = new SwRedlineSaveData(change, table);
        this.displaced.push({
          saved,
          start: { node: first.GetNode(), offset: first.GetContentIndex() },
          end: { node: last.GetNode(), offset: last.GetContentIndex() },
          original: data,
          merge,
        });
        saved.Remove();
      }
    } finally {
      point.Dispose();
    }
  }

  /** Appends the inserted change and leaves portions of other redlines outside the new text. @param node - Current insertion owner. @param offset - Leading native offset. @param trailing - Owner after the inserted text or paragraph break. @param endOffset - Native offset after the insertion. @returns Nothing. */
  public AfterInsert(
    node: SwTextNode,
    offset: number,
    trailing: SwTextNode,
    endOffset: number,
  ): void {
    const doc = node.GetDoc(),
      table = doc.GetIDocumentRedlineAccess().GetRedlineTable(),
      before = new SwPosition(node, offset),
      after = new SwPosition(trailing, endOffset);
    let ordinal = 0,
      mergedStart: Boundary = { node, offset },
      mergedEnd: Boundary = { node: trailing, offset: endOffset },
      mergedData: SwRedlineData | undefined;
    try {
      for (const { start, end, original, merge } of this.displaced) {
        const first = new SwPosition(start.node, start.offset),
          last = new SwPosition(
            end.node === node ? trailing : end.node,
            end.node === node ? end.offset - offset + endOffset : end.offset,
          );
        try {
          if (merge) {
            if (first.compare(before) < 0) mergedStart = start;
            if (last.compare(after) > 0)
              mergedEnd = { node: last.GetNode(), offset: last.GetContentIndex() };
            mergedData ??= original;
          } else {
            if (first.compare(before) < 0)
              this.replacements.Insert(
                table,
                ordinal++,
                first,
                before,
                /** Duplicates the retained leading layer. @returns Original metadata copy. */ () =>
                  original.Clone(),
              );
            if (last.compare(after) > 0)
              this.replacements.Insert(
                table,
                ordinal++,
                after,
                last,
                /** Duplicates the retained trailing layer. @returns Original metadata copy. */ () =>
                  original.Clone(),
              );
          }
        } finally {
          last.Dispose();
          first.Dispose();
        }
      }
      if (this.author !== undefined) {
        const start = new SwPosition(mergedStart.node, mergedStart.offset),
          end = new SwPosition(mergedEnd.node, mergedEnd.offset);
        try {
          const author = this.author;
          this.replacements.Insert(
            table,
            ordinal,
            start,
            end,
            /** Preserves merged source metadata or creates the new insert layer. @returns Owned redline data. */ () =>
              mergedData?.Clone() ??
              new SwRedlineData(RedlineType.Insert, author, this.timestamp, 0, ""),
          );
        } finally {
          end.Dispose();
          start.Dispose();
        }
      }
    } finally {
      after.Dispose();
      before.Dispose();
    }
    doc.NotifyModelChange({ kind: "redline-table-changed" });
  }

  /** Parks the inserted ranges before physical undo. @param node - Current insertion owner. @returns Nothing. */
  public BeforeUndo(node: SwTextNode): void {
    this.replacements.Remove(node.GetDoc().GetIDocumentRedlineAccess().GetRedlineTable());
  }

  /** Reconnects the pre-insertion ranges after the original text coordinates return. @param node - Current insertion owner. @returns Nothing. */
  public AfterUndo(node: SwTextNode): void {
    for (const change of this.displaced.splice(0)) change.saved.Restore();
    node.GetDoc().NotifyModelChange({ kind: "redline-table-changed" });
  }

  /** Releases detached source or replacement ranges on history discard. @returns Nothing. */
  public Dispose(): void {
    this.replacements.Dispose();
    for (const change of this.displaced.splice(0)) change.saved.Dispose();
  }
}
