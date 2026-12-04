/** @fileoverview Original Calc Refresh Range history from undodat.cxx. */
import { ScAddress, ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import type { ScDocShell } from "../docshell/docsh";
import type { ScRepeatDBResult } from "../view/dbfunc3.repeat-db";
import type { ScViewFunc } from "../view/viewfunc";
import { ScSimpleUndo } from "./undobase";
import { ScDBRangeUndoState } from "./undodat.db-range";

/** Restores the original database rows and repeats stored operations on Redo. */
export class ScUndoRepeatDB extends ScSimpleUndo {
  private readonly before: ScDBRangeUndoState;
  private output: ScRepeatDBResult;

  /** Saves source rows and the cursor required by native Refresh Range history. @param doc - Live document. @param cursor - Original cursor. @param area - Original database range. @param replay - Native redo of the stored operations. @returns Refresh action. */
  constructor(
    doc: ScDocument,
    private readonly cursor: ScAddress,
    private readonly area: ScRange,
    private readonly replay: (shell: ScDocShell) => ScRepeatDBResult | undefined,
  ) {
    super();
    const { aStart, aEnd } = area;
    this.before = new ScDBRangeUndoState(doc, aStart.Tab(), aStart.Row(), aEnd.Row());
    this.output = { area, selected: area };
  }

  /** Stores the completed source rectangle for row adjustment. @param output - Updated database rectangle and current selection. @returns Nothing. */
  SetOutput(output: ScRepeatDBResult): void {
    this.output = output;
  }

  /** Restores the source database range and its original cell and reference owners. @param shell - Live document. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    const last = this.output.area.aEnd.Row();
    const delta = last - this.area.aEnd.Row();
    // Native RepeatDB casts the negative difference to SCSIZE before InsertRow.
    const insertCount = Number(BigInt.asUintN(64, BigInt(delta)));
    this.before.Restore(shell, last, insertCount);
  }

  /** Runs the original operations again instead of keeping a second result copy. @param shell - Live document. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    const output = this.replay(shell);
    if (output) this.output = output;
  }

  /** Restores the source worksheet selection and cursor. @param view - Active worksheet. @param redo - Whether the recorded operations ran again. @returns Nothing. */
  RestoreView(view: ScViewFunc, redo: boolean): void {
    view.SetTabNo(this.cursor.Tab());
    if (redo) view.SetCursor(this.cursor.Col(), this.cursor.Row());
    view.MarkRange(redo ? this.output.selected : this.area, false);
  }

  /** Uses the original refresh history caption. @returns Action label. */
  override GetComment(): string {
    return "Refresh range";
  }

  /** Releases the native worksheet snapshot. @returns Nothing. */
  override Dispose(): void {
    this.before.Dispose();
  }
}
