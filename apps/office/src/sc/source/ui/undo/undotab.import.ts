/** @fileoverview Original ScUndoImportTab cell snapshots and tab selection. */
import { ScRange } from "../../../inc/address";
import { ScDocument, ScDocumentMode } from "../../../inc/document";
import { InsertDeleteFlags } from "../../../inc/global";
import type { ScDocShell } from "../docshell/docsh";
import { UpdateTableLinks } from "../docshell/tablink";
import { ScUndoInsertTables } from "./undotab";

/** Takes the original source-independent redo snapshot at the first undo. */
export class ScUndoImportTab extends ScUndoInsertTables {
  private redoDocument: ScDocument | undefined;

  /** Captures positions and names in their original import order. @param first - First destination sheet. @param imported - Names after native collision handling. @returns Undo action. */
  constructor(
    private readonly first: number,
    private readonly imported: readonly string[],
  ) {
    super(first, imported);
  }

  /** Stages the native redo content before removing the imported group. @param shell - Workbook shell. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    if (!this.redoDocument) {
      const doc = shell.GetDocument();
      const snapshot = new ScDocument(ScDocumentMode.SCDOCMODE_UNDO);
      try {
        snapshot.InitUndo(doc, this.first, this.first + this.imported.length - 1, true, true);
        this.CopyContents(doc, snapshot);
        this.redoDocument = snapshot;
      } catch (error) {
        snapshot.Dispose();
        throw error;
      }
    }
    super.UndoAction(shell);
    UpdateTableLinks(shell.GetDocument());
  }

  /** Recreates the sheets first, then fills them from the original snapshot. @param shell - Workbook shell. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    if (!this.redoDocument) return;
    super.RedoAction(shell);
    const doc = shell.GetDocument();
    this.CopyContents(this.redoDocument, doc);
    doc.StartAllListeners();
  }

  /** Copies the native import history payload. @param source - Snapshot or original workbook. @param target - Snapshot or receiving workbook. @returns Nothing. */
  private CopyContents(source: ScDocument, target: ScDocument): void {
    for (let tab = this.first; tab < this.first + this.imported.length; tab++) {
      const from = source.FetchTable(tab);
      const to = target.FetchTable(tab);
      if (!from || !to) continue;
      const area = new ScRange(0, 0, tab, source.MaxCol(), source.MaxRow(), tab);
      source.CopyToDocument(area, InsertDeleteFlags.ALL, false, target);
      to.SetTabBgColor(from.GetTabBgColor());
      if (from.IsScenario()) {
        const { comment, color, flags } = from.GetScenarioData();
        to.SetScenario(true);
        to.SetScenarioData(comment, color, flags);
        to.SetActiveScenario(from.IsActiveScenario());
        to.SetVisible(from.IsVisible());
      }
      if (source.IsTabProtected(tab)) target.SetTabProtection(tab, from.GetProtection()?.Clone());
      to.drawPage.RestoreDetective({
        arrows: from.drawPage.GetDetectiveArrows(),
        circles: from.drawPage.GetValidationCircles(),
      });
    }
  }

  /** Releases the shared-pool redo document with the history entry. @returns Nothing. */
  override Dispose(): void {
    this.redoDocument?.Dispose();
  }
}
