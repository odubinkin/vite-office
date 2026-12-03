/** @fileoverview Native ScUndoCut history over the original source range and undo document. */
import { SfxHintId } from "../../../../svl/inc/hint";
import { ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { InsertDeleteFlags } from "../../../inc/global";
import { ScMarkData } from "../../../inc/markdata";
import type { ScDocShell } from "../docshell/docsh";
import { AdjustBlockHeight } from "../view/viewfun2";
import { ScSimpleUndo, ShowBlockRanges } from "./undobase";
import type { ScTabViewShell } from "../inc/tabvwsh";

/** Original content and attributes retained by the represented cut operation. */
export const cutUndoFlags = (InsertDeleteFlags.CONTENTS |
  InsertDeleteFlags.ATTRIB |
  InsertDeleteFlags.NOCAPTIONS) as InsertDeleteFlags;

/** Restores the cut source cells independently of the clipboard's current identity. */
export class ScUndoCut extends ScSimpleUndo {
  private readonly range: ScRange;
  private readonly marks: ScMarkData;

  /** Takes the source state and snapshot owner created at cut time. @param shell - Document shell. @param range - Source rectangle. @param marks - Source selection. @param undo - Owned pre-cut document. @returns History action. */
  constructor(
    private readonly shell: ScDocShell,
    range: ScRange,
    marks: ScMarkData,
    private readonly undo: ScDocument,
  ) {
    super();
    this.range = new ScRange(range);
    this.marks = new ScMarkData(marks);
  }

  /** Restores the source range as it existed before Cut. @returns Nothing. */
  protected override UndoAction(): void {
    const doc = this.shell.GetDocument();
    const sheets = new ScRange(this.range);
    sheets.aStart.SetTab(0);
    sheets.aEnd.SetTab(doc.GetTableCount() - 1);
    this.undo.CopyToDocument(sheets, cutUndoFlags, false, doc);
    doc.BroadcastCells(sheets, SfxHintId.ScDataChanged);
    AdjustBlockHeight(doc, this.marks, this.range.aStart.Row(), this.range.aEnd.Row());
  }

  /** Deletes the original source selection again, regardless of clipboard ownership. @returns Nothing. */
  protected override RedoAction(): void {
    const doc = this.shell.GetDocument();
    const [left, top, , right, bottom] = this.range.GetVars();
    doc.DeleteArea(left, top, right, bottom, this.marks, cutUndoFlags);
    AdjustBlockHeight(doc, this.marks, this.range.aStart.Row(), this.range.aEnd.Row());
  }

  /** Projects the original Cut source block after Undo or Redo. @param view - Active worksheet view. @returns Nothing. */
  RestoreView(view: ScTabViewShell): void {
    ShowBlockRanges(view, [this.range]);
  }

  /** Supplies the native undo label. @returns History label. */
  override GetComment(): string {
    return "Cut";
  }

  /** Releases the snapshot when removed from history. @returns Nothing. */
  override Dispose(): void {
    this.undo.Dispose();
  }
}
