/** @fileoverview Retains independent Writer redlines intersecting a bulk physical decision. */
import { SwPosition } from "../crsr/pam";
import type { SwRangeRedline, SwRedlineTable } from "../doc/docredln";
import { SwRedlineSaveData } from "./undobj";

/** Stores the old redlines and registers live endpoints during the physical deletion. */
export class SwUndoReviewOverlaps {
  private readonly saved: SwRedlineSaveData[] = [];

  /** Removes intersecting ranges during a physical operation and then rebinds surviving text. @param table - Native range table. @param current - Primary range. @param start - Original leading deletion boundary. @param end - Original trailing deletion boundary. @param apply - Native physical deletion. @returns Nothing. */
  public Delete(
    table: SwRedlineTable,
    current: SwRangeRedline,
    start: SwPosition,
    end: SwPosition,
    apply: () => void,
  ): void {
    const ranges: { history: SwRedlineSaveData; first: SwPosition; last: SwPosition }[] = [];
    try {
      for (const other of [...table.entries()]) {
        if (
          other === current ||
          !other.HasMark() ||
          other.Start().compare(end) >= 0 ||
          start.compare(other.End()) >= 0
        )
          continue;
        const history = new SwRedlineSaveData(other, table);
        ranges.push({ history, first: other.Start().clone(), last: other.End().clone() });
        this.saved.push(history);
        history.Remove();
      }
      apply();
      for (const { history, first, last } of ranges) history.Reattach(first, last);
    } finally {
      for (const { first, last } of ranges) {
        first.Dispose();
        last.Dispose();
      }
    }
  }

  /** Detaches corrected changes before the deleted text is restored. @returns Nothing. */
  public RemoveSurvivingRanges(): void {
    for (const range of this.saved) range.Remove();
  }

  /** Restores original ranges after the text and actual nodes are connected again. @returns Nothing. */
  public Restore(): void {
    for (const range of this.saved.splice(0)) range.Restore();
  }

  /** Releases changes wholly consumed by a physical review when history is discarded. @returns Nothing. */
  public Dispose(): void {
    for (const range of this.saved.splice(0)) range.Dispose();
  }
}
