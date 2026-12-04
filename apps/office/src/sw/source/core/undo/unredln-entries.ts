/** @fileoverview Retains original Writer redline identities across undo and redo. */
import type { SwPosition } from "../crsr/pam";
import { SwRangeRedline, type SwRedlineData, type SwRedlineTable } from "../doc/docredln";

/** Redlines owned by an action while detached and by the document while attached. */
export class SwUndoRedlineEntries {
  private readonly entries: SwRangeRedline[] = [];
  private attached = false;

  /** Inserts or reattaches the original redline at its current native bounds. @param table - Live redline table. @param index - Stable position in the action. @param start - Leading boundary. @param end - Trailing boundary. @param createData - Original metadata constructor, called only once per change. @returns Registered redline. */
  public Insert(
    table: SwRedlineTable,
    index: number,
    start: SwPosition,
    end: SwPosition,
    createData: () => SwRedlineData,
  ): SwRangeRedline {
    let entry = this.entries[index];
    if (entry) {
      entry.GetMark().Assign(start);
      entry.GetPoint().Assign(end);
    } else {
      entry = new SwRangeRedline(createData(), end, start);
      this.entries[index] = entry;
    }
    table.Insert(entry);
    this.attached = true;
    return entry;
  }

  /** Detaches the live ranges before undo changes their endpoints. @param table - Live redline table. @returns Nothing. */
  public Remove(table: SwRedlineTable): void {
    for (const entry of this.entries) table.Remove(entry);
    this.attached = false;
  }

  /** Releases the ranges only while the action owns them. @returns Nothing. */
  public Dispose(): void {
    if (!this.attached) for (const entry of this.entries) entry.Dispose();
    this.entries.length = 0;
  }
}
