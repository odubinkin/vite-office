/** @fileoverview Preserves native tracked ranges removed with a Writer table section. */
import type { SwPosition } from "../crsr/pam";
import { SwRedlineSaveData } from "./undobj";

/** Owns the redlines completely contained by one erased native section. */
export class SwUndoSectionRedlines {
  private readonly changes: SwRedlineSaveData[] = [];

  /** Saves and detaches changes before node indices are corrected. @param start - Leading section boundary. @param end - Trailing section boundary. @returns Nothing. */
  public constructor(start: SwPosition, end: SwPosition) {
    const table = start.GetNode().GetDoc().GetIDocumentRedlineAccess().GetRedlineTable();
    for (const change of [...table.entries()]) {
      if (change.Start().compare(start) < 0 || change.End().compare(end) > 0) continue;
      const saved = new SwRedlineSaveData(change, table);
      saved.Remove();
      this.changes.push(saved);
    }
  }

  /** Restores the original ranges once their native section is connected again. @returns Nothing. */
  public Restore(): void {
    for (const change of this.changes.splice(0)) change.Restore();
  }

  /** Releases ranges still owned by the deleted section. @returns Nothing. */
  public Dispose(): void {
    for (const change of this.changes.splice(0)) change.Dispose();
  }
}
