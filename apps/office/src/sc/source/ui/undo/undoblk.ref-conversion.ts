/** @fileoverview Original Calc reference conversion history and selected block snapshots. */
import { SfxHintId } from "../../../../svl/inc/hint";
import { ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { InsertDeleteFlags } from "../../../inc/global";
import { ScMarkData } from "../../../inc/markdata";
import type { ScDocShell } from "../docshell/docsh";
import type { ScTabViewShell } from "../inc/tabvwsh";
import { ScSimpleUndo } from "./undobase";

/** Copies the native selected block or marks across the selected tables of a snapshot. @param source - Source document. @param target - Target document. @param range - Original block limits. @param marks - Selected tables and marks. @returns Nothing. */
export function CopyRefConversionBlock(
  source: ScDocument,
  target: ScDocument,
  range: ScRange,
  marks: ScMarkData,
): void {
  const area = new ScRange(range);
  area.aStart.SetTab(0);
  area.aEnd.SetTab(Math.max(source.GetTableCount(), target.GetTableCount()) - 1);
  source.CopyToDocument(area, InsertDeleteFlags.ALL, marks.IsMultiMarked(), target, marks);
}

/** Owns the native before and after documents and restores the original sheet marks. */
export class ScUndoRefConversion extends ScSimpleUndo {
  private readonly marks: ScMarkData;

  /** Captures the original block and owns both history documents. @param range - Original block. @param marks - Original view marks. @param undo - Before conversion. @param redo - After conversion. @returns Undo action. */
  constructor(
    private readonly range: ScRange,
    marks: ScMarkData,
    private readonly undo: ScDocument,
    private readonly redo: ScDocument,
  ) {
    super();
    this.marks = new ScMarkData(marks);
  }

  /** Applies the original before snapshot. @param shell - Active workbook. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    this.DoChange(shell, this.undo);
  }

  /** Applies the original after snapshot. @param shell - Active workbook. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    this.DoChange(shell, this.redo);
  }

  /** Restores document content and republishes the selected sheet ranges. @param shell - Active workbook. @param source - Source snapshot. @returns Nothing. */
  private DoChange(shell: ScDocShell, source: ScDocument): void {
    const doc = shell.GetDocument();
    CopyRefConversionBlock(source, doc, this.range, this.marks);
    for (const tab of this.marks) {
      const range = new ScRange(this.range);
      range.SetTab(tab);
      doc.BroadcastCells(range, SfxHintId.ScDataChanged);
    }
  }

  /** Shows the original worksheet and restores its original marks. @param view - Active Calc view. @returns Nothing. */
  RestoreView(view: ScTabViewShell): void {
    view.SetTabNo(this.range.aStart.Tab());
    view.GetViewData().GetMarkData().assign(this.marks);
  }

  /** Returns the source label for reference conversion. @returns History caption. */
  override GetComment(): string {
    return "Input";
  }

  /** Releases both native snapshots. @returns Nothing. */
  override Dispose(): void {
    this.undo.Dispose();
    this.redo.Dispose();
  }
}
