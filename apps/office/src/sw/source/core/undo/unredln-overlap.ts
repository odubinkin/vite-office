/** @fileoverview Retains independent Writer redlines intersecting a bulk physical decision. */
import { SwPosition } from "../crsr/pam";
import type { SwTextNode } from "../txtnode/ndtxt";
import type { SwRangeRedline, SwRedlineTable } from "../doc/docredln";
import { GetAllValidSectionRedlineRanges } from "../doc/docredln.section";
import { SwUndoRedlineEntries } from "./unredln-entries";
import { SwRedlineSaveData } from "./undobj";

/** Stores the old redlines and registers live endpoints during the physical deletion. */
export class SwUndoReviewOverlaps {
  private readonly saved: SwRedlineSaveData[] = [];
  private readonly partitions = new SwUndoRedlineEntries();
  private table: SwRedlineTable | undefined;

  /** Removes intersecting ranges during a physical operation and then rebinds surviving text. @param table - Native range table. @param current - Primary redline, when reviewing a specific change. @param start - Original leading deletion boundary. @param end - Original trailing deletion boundary. @param apply - Native physical deletion. @param normalizeSectionRanges - Whether a node deletion can move bounds to another section. @param consumed - Paragraph that moves to a different owner during a join. @returns The physical operation result. */
  public Delete<T>(
    table: SwRedlineTable,
    current: SwRangeRedline | undefined,
    start: SwPosition,
    end: SwPosition,
    apply: () => T,
    normalizeSectionRanges = false,
    consumed?: SwTextNode,
  ): T {
    this.table = table;
    const ranges: {
      change: SwRangeRedline;
      history: SwRedlineSaveData;
      first: SwPosition;
      last: SwPosition;
    }[] = [];
    try {
      for (const other of [...table.entries()]) {
        if (other === current || !other.HasMark()) continue;
        const affected =
          other.Start().GetNode() === consumed ||
          other.End().GetNode() === consumed ||
          (other.Start().compare(end) < 0 && start.compare(other.End()) < 0);
        if (!affected) continue;
        const history = new SwRedlineSaveData(other, table);
        ranges.push({
          change: other,
          history,
          first: other.Start().clone(),
          last: other.End().clone(),
        });
        this.saved.push(history);
        history.Remove();
      }
      const result = apply();
      let index = 0;
      for (const { change, history, first, last } of ranges) {
        if (
          !normalizeSectionRanges ||
          first.GetNode().StartOfSectionNode() === last.GetNode().StartOfSectionNode()
        ) {
          history.Reattach(first, last);
          continue;
        }
        for (const [part, range] of (
          GetAllValidSectionRedlineRanges(first, last) ?? []
        ).entries()) {
          const left = new SwPosition(range.start.node, range.start.offset, "redline", "before");
          const right = new SwPosition(range.end.node, range.end.offset, "redline", "before");
          try {
            if (part === 0) history.Reattach(left, right);
            else
              this.partitions.Insert(
                table,
                index++,
                left,
                right,
                /** Copies the original metadata for the additional surviving partition. @returns Redline data. */
                () => change.GetRedlineData().Clone(),
              );
          } finally {
            right.Dispose();
            left.Dispose();
          }
        }
      }
      return result;
    } finally {
      for (const { first, last } of ranges) {
        first.Dispose();
        last.Dispose();
      }
    }
  }

  /** Detaches corrected changes before the deleted text is restored. @returns Nothing. */
  public RemoveSurvivingRanges(): void {
    if (this.table) this.partitions.Remove(this.table);
    for (const range of this.saved) range.Remove();
  }

  /** Restores original ranges after the text and actual nodes are connected again. @returns Nothing. */
  public Restore(): void {
    for (const range of this.saved.splice(0)) range.Restore();
  }

  /** Releases changes wholly consumed by a physical review when history is discarded. @returns Nothing. */
  public Dispose(): void {
    this.partitions.Dispose();
    for (const range of this.saved.splice(0)) range.Dispose();
  }
}
