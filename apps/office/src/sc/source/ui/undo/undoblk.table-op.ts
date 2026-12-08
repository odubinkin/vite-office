/** @fileoverview Original block history for Calc calculation tables. */
import { ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { scTabOpResourcesEnglish } from "../../../inc/globstr";
import { InsertDeleteFlags } from "../../../inc/global";
import { ScMarkData } from "../../../inc/markdata";
import { ScTabOpParam } from "../../../inc/paramisc";
import type { ScDocShell } from "../docshell/docsh";
import type { ScTabViewShell } from "../view/tabvwsh4";
import { ScSimpleUndo, ShowBlockRanges } from "./undobase";

/** The original block snapshot preserves independent cell notes. */
export const tableOpUndoFlags = InsertDeleteFlags.ALL & ~InsertDeleteFlags.NOTE;

/** Records the original calculation-table input and native undo document. */
export class ScUndoTabOp extends ScSimpleUndo {
  private readonly area: ScRange;
  private readonly input: ScTabOpParam;

  /** Takes ownership of the pre-operation snapshot. @param area - Original range. @param undo - Owned native undo document. @param input - Original operation parameters. @returns Undo action. */
  constructor(
    area: ScRange,
    private readonly undo: ScDocument,
    input: Readonly<ScTabOpParam>,
  ) {
    super();
    this.area = new ScRange(area);
    this.input = new ScTabOpParam(input);
  }

  /** Restores the original block without modifying cell notes. @param shell - Workbook shell. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    const doc = shell.GetDocument();
    const [left, top, firstTab] = this.area.aStart.GetVars();
    const [right, bottom, lastTab] = this.area.aEnd.GetVars();
    const marks = new ScMarkData(doc.GetSheetLimits());
    for (let tab = firstTab; tab <= lastTab; tab++) marks.SelectTable(tab, true);
    doc.DeleteArea(left, top, right, bottom, marks, tableOpUndoFlags);
    this.undo.CopyToDocument(this.area, tableOpUndoFlags, false, doc);
  }

  /** Replays the original operation with no additional history. @param shell - Workbook shell. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    shell.GetDocFunc().TabOp(this.area, null, this.input, false, false);
  }

  /** Restores the source block marking in the browser view. @param view - Actual worksheet view. @returns Nothing. */
  RestoreView(view: ScTabViewShell): void {
    ShowBlockRanges(view, [this.area]);
  }

  /** Reads the native history label. @returns Undo caption. */
  override GetComment(): string {
    return scTabOpResourcesEnglish.STR_UNDO_TABOP;
  }

  /** Releases the owned snapshot. @returns Nothing. */
  override Dispose(): void {
    this.undo.Dispose();
  }
}
