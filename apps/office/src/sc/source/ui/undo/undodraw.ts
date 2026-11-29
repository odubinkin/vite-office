/** @fileoverview Native drawing undo for rebuilding the Calc Detective arrows. */
import { SfxUndoAction } from "../../../../svl/source/undo/undo";
import type { ScDetectiveArrow } from "../../core/data/drwlayer";
import type { ScTable } from "../../core/data/table";
import type { ScDocShell } from "../docshell/docsh";

/** Before and after state of a sheet's arrows when the Detective is replayed. */
export interface ScDetectiveDrawingChange {
  readonly table: ScTable;
  readonly before: readonly ScDetectiveArrow[];
  readonly after: readonly ScDetectiveArrow[];
}

/** Native drawing action associated with a single Detective refresh. */
export class ScUndoDraw extends SfxUndoAction<ScDocShell> {
  /** Captures the drawing changes in replay order. @param changes - Changed drawing pages. @returns Drawing undo action. */
  constructor(private readonly changes: readonly ScDetectiveDrawingChange[]) {
    super();
  }

  /** Restores the previous arrow shapes. @returns Nothing. */
  override UndoWithContext(): void {
    for (const { table, before } of this.changes) {
      table.drawPage.SetDetectiveArrows(before);
      table.SetStreamValid(false);
    }
  }

  /** Restores the new arrow shapes. @returns Nothing. */
  override RedoWithContext(): void {
    for (const { table, after } of this.changes) {
      table.drawPage.SetDetectiveArrows(after);
      table.SetStreamValid(false);
    }
  }

  /** Reads the native refresh caption. @returns Undo comment. */
  override GetComment(): string {
    return "Refresh Traces";
  }
}
