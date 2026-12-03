/** @fileoverview Calc outline and database undo snapshots from undodat.cxx. */
import { SfxUndoAction } from "../../../../svl/source/undo/undo";
import type { ScRange } from "../../../inc/address";
import type { ScTable } from "../../../inc/table";
import { ScOutlineTable } from "../../core/data/olinetab";
import type { ScDocShell } from "../docshell/docsh";
import type { ScTabViewShell } from "../view/tabvwsh4";
import { SetDBCollection } from "../../core/data/document10.dbdata";
import type { ScRangeNameFormula } from "../../core/data/document10.rangenames";
import type { ScDBCollection } from "../../core/tool/dbdata";
import { ScSimpleUndo } from "./undobase";

/** The visibility segment captured for an outline operation. */
type HiddenRun = readonly [first: number, last: number, hidden: boolean];
/** An inclusive column or row range affected by an outline command. */
export type OutlineSpan = readonly [first: number, last: number];

/** Restores independent outline levels and only the visibility spans this action changed. */
export class ScOutlineUndoState {
  private readonly outline: ScOutlineTable | undefined;
  private readonly columns: HiddenRun[] = [];
  private readonly rows: HiddenRun[] = [];

  /** Captures an outline and its affected hidden runs without copying cells. @param sheet - Actual sheet. @param columns - Affected column spans. @param rows - Affected row spans. @returns Undo state. */
  constructor(sheet: ScTable, columns: readonly OutlineSpan[], rows: readonly OutlineSpan[]) {
    const outline = sheet.GetOutlineTable();
    this.outline = outline && new ScOutlineTable(outline);
    for (const [first, last] of columns) {
      for (let column = first; column <= last;) {
        const end: [number] = [column];
        const hidden = sheet.ColHidden(column, undefined, end);
        const stop = Math.min(last, end[0]);
        this.columns.push([column, stop, hidden]);
        column = stop + 1;
      }
    }
    for (const [first, last] of rows) {
      for (let row = first; row <= last;) {
        const end: [number] = [row];
        const hidden = sheet.RowHidden(row, undefined, end);
        const stop = Math.min(last, end[0]);
        this.rows.push([row, stop, hidden]);
        row = stop + 1;
      }
    }
  }

  /** Reinstates the snapshot on the actual sheet. @param sheet - Target sheet. @returns Nothing. */
  Restore(sheet: ScTable): void {
    sheet.SetOutlineTable(this.outline && new ScOutlineTable(this.outline));
    for (const [first, last, hidden] of this.columns) sheet.SetColHidden(first, last, hidden);
    for (const [first, last, hidden] of this.rows) sheet.SetRowHidden(first, last, hidden);
    if (this.rows.length || this.columns.length) sheet.InvalidatePageBreaks();
  }
}

/** One source outline history action without a cell-content snapshot. */
export class ScUndoOutline extends SfxUndoAction<ScDocShell> {
  /** Keeps the original sheet and both outline states. @param range - Original marked block. @param comment - Action label. @param before - Original state. @param after - Resulting state. @param mark - When to restore the original mark. @returns Action. */
  constructor(
    private readonly range: ScRange,
    private readonly comment: string,
    private readonly before: ScOutlineUndoState,
    private readonly after: ScOutlineUndoState,
    private readonly mark: "both" | "redo" | "none",
  ) {
    super();
  }

  /** Restores the old groups and visibility. @param shell - Document shell. @returns Nothing. */
  override UndoWithContext(shell: ScDocShell): void {
    const sheet = shell.GetDocument().FetchTable(this.range.aStart.Tab());
    if (sheet) this.before.Restore(sheet);
  }

  /** Restores the new groups and visibility. @param shell - Document shell. @returns Nothing. */
  override RedoWithContext(shell: ScDocShell): void {
    const sheet = shell.GetDocument().FetchTable(this.range.aStart.Tab());
    if (sheet) this.after.Restore(sheet);
  }

  /** Restores the original sheet and the source MarkSimpleBlock behavior for this action. @param view - Active view. @param redo - Whether replaying the action. @returns Nothing. */
  RestoreView(view: ScTabViewShell, redo: boolean): void {
    const start = this.range.aStart;
    if (view.GetViewData().GetTabNumber() !== start.Tab()) view.SetTabNo(start.Tab());
    if (this.mark === "both" || (this.mark === "redo" && redo)) {
      view.SetCursor(start.Col(), start.Row());
      view.MarkRange(this.range, false);
    }
  }

  /** Returns the action label for the undo UI. @returns Label. */
  override GetComment(): string {
    return this.comment;
  }
}

/** Restores the previous outline and rederives automatic groups on redo. */
export class ScUndoAutoOutline extends ScSimpleUndo {
  /** Captures the source rectangle and previous outline. @param range - Original worksheet bounds. @param before - Previous outline visibility. @param apply - Source outline document function. @returns History action. */
  constructor(
    private readonly range: ScRange,
    private readonly before: ScOutlineUndoState,
    private readonly apply: (shell: ScDocShell, range: ScRange, record: boolean) => boolean,
  ) {
    super();
  }

  /** Restores the previous outline and its hidden entries. @param shell - Workbook owner. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    const sheet = shell.GetDocument().FetchTable(this.range.aStart.Tab());
    if (!sheet) return;
    this.before.Restore(sheet);
    sheet.SetStreamValid(false);
  }

  /** Runs the original derivation over the same source bounds. @param shell - Workbook owner. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    this.apply(shell, this.range, false);
  }

  /** Shows the affected sheet and selects the original rectangle after redo. @param view - Active view. @param redo - Whether replaying. @returns Nothing. */
  RestoreView(view: ScTabViewShell, redo: boolean): void {
    const tab = this.range.aStart.Tab();
    if (view.GetViewData().GetTabNumber() !== tab) view.SetTabNo(tab);
    if (redo) view.MarkRange(this.range, false);
  }

  /** Returns the original history caption. @returns Undo label. */
  override GetComment(): string {
    return "AutoOutline";
  }
}

/** Stores the original and accepted database definitions in one source action. */
export class ScUndoDBData extends ScSimpleUndo {
  /** Owns both collections, formula spellings. @param before - Previous collection. @param after - Accepted collection. @param formulas - Hybrid formula text. @returns Undo action. */
  constructor(
    private readonly before: ScDBCollection,
    private readonly after: ScDBCollection,
    private readonly formulas: readonly ScRangeNameFormula[],
  ) {
    super();
  }

  /** Restores the old database definitions and their formula references. @param shell - Live shell. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    SetDBCollection(shell.GetDocument(), this.before, this.formulas, true);
  }

  /** Reinstalls the accepted database definitions. @param shell - Live shell. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    SetDBCollection(shell.GetDocument(), this.after, this.formulas, true);
  }

  /** Supplies the original database range undo caption. @returns Action label. */
  override GetComment(): string {
    return "Change Database Range";
  }

  /** Releases both owned snapshots. @returns Nothing. */
  override Dispose(): void {
    this.before.clear();
    this.after.clear();
  }
}
