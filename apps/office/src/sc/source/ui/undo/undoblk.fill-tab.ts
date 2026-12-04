/** @fileoverview Original ScUndoFillTable action owns destination snapshots and source marks. */
import { ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { InsertDeleteFlags as F } from "../../../inc/global";
import { ScMarkData } from "../../../inc/markdata";
import { AutoCalcSwitch } from "../../../inc/scopetools";
import type { FillTabOptions } from "../../core/data/document.fill-tab";
import type { ScDocShell } from "../docshell/docsh";
import type { ScTabViewShell } from "../inc/tabvwsh";
import { ScSimpleUndo } from "./undobase";

/** Restores the selected destination sheets and replays from the original source sheet. */
export class ScUndoFillTable extends ScSimpleUndo {
  private readonly range: ScRange;
  private readonly marks: ScMarkData;

  /** Stores the native action and takes ownership of the snapshot. @param shell - Document shell. @param range - Original source rectangle or bounds. @param marks - Original group and cell marks. @param snapshot - Owned before state. @param multi - Original disjoint route. @param options - Native fill arguments. @returns History action. */
  constructor(
    private readonly shell: ScDocShell,
    range: ScRange,
    marks: ScMarkData,
    private readonly snapshot: ScDocument,
    private readonly multi: boolean,
    readonly options: FillTabOptions,
  ) {
    super();
    this.range = new ScRange(range);
    this.marks = new ScMarkData(marks);
  }

  /** Clears and restores the same cells on each original destination. @returns Nothing. */
  protected override UndoAction(): void {
    const doc = this.shell.GetDocument();
    const calc = new AutoCalcSwitch(doc, false);
    const [left, top, source, right, bottom] = this.range.GetVars();
    try {
      for (const index of this.marks) {
        if (index >= doc.GetTableCount()) break;
        if (index === source) continue;
        const target = doc.FetchTable(index);
        if (!target) continue;
        if (this.multi) target.DeleteSelection(F.ALL, this.marks);
        else target.DeleteArea(left, top, right, bottom, F.ALL);
        this.snapshot.CopyToDocument(
          new ScRange(left, top, index, right, bottom, index),
          F.ALL,
          this.multi,
          doc,
          this.marks,
        );
        target.SetStreamValid(false);
      }
    } finally {
      calc.Dispose();
    }
  }

  /** Replays using the original marked route and current source cells. @returns Nothing. */
  protected override RedoAction(): void {
    const marks = new ScMarkData(this.marks);
    // A cursor-only source has no mark to convert (CALC-1023).
    marks.MarkToMulti();
    this.shell.GetDocument().FillTabMarked(this.range.aStart.Tab(), marks, this.options);
  }

  /** Restores the original tab group and finishes the sheet selection operation. @param view - Active view. @returns Nothing. */
  RestoreView(view: ScTabViewShell): void {
    const data = view.GetViewData();
    if (!this.marks.GetTableSelect(data.CurrentTabForData()))
      view.SetTabNo(this.range.aStart.Tab());
    data.GetMarkData().assign(this.marks);
    view.DoneBlockMode();
  }

  /** Returns the native undo label. @returns Fill Sheets. */
  override GetComment(): string {
    return "Fill Sheets";
  }

  /** Releases the native snapshot. @returns Nothing. */
  override Dispose(): void {
    this.snapshot.Dispose();
  }
}
