/** @fileoverview Undo of the single-sheet removal used by Calc's document shell. */
import { ScRange } from "../../../inc/address";
import { ScDocument, ScDocumentMode } from "../../../inc/document";
import { InsertDeleteFlags } from "../../../inc/global";
import { AutoCalcSwitch } from "../../../inc/scopetools";
import type { ScTable } from "../../../inc/table";
import {
  DeleteTabWithReferences,
  UpdateScenarioTabReferences,
} from "../../core/data/documen2.scenario";
import type { ScDocShell } from "../docshell/docsh";
import type { ScViewFunc } from "../view/viewfunc";
import { ScRefUndoData } from "./refundo";
import { ScSimpleUndo } from "./undobase";

// The drawing layer owns page objects independently of the cell payload.
const sheetCopyFlags = InsertDeleteFlags.ALL & ~InsertDeleteFlags.OBJECTS;

/** Transfers the sheet attributes captured by the native single-tab document function. @param source - Original sheet. @param destination - Restored or staged sheet. @returns Nothing. */
function copySheetState(source: ScTable, destination: ScTable): void {
  if (source.IsScenario()) {
    const { comment, color, flags } = source.GetScenarioData();
    destination.SetScenario(true);
    destination.SetScenarioData(comment, color, flags);
    destination.SetActiveScenario(source.IsActiveScenario());
  }
  destination.SetVisible(source.IsVisible());
  destination.SetTabBgColor(source.GetTabBgColor());
  destination.SetLink(
    source.GetLinkMode(),
    source.GetLinkDoc(),
    source.GetLinkFlt(),
    source.GetLinkOpt(),
    source.GetLinkTab(),
    source.GetLinkRefreshDelay(),
  );
  destination.drawPage.RestoreDetective({
    arrows: source.drawPage.GetDetectiveArrows(),
    circles: source.drawPage.GetValidationCircles(),
  });
}

/** Finds the prior visible tab selected by native deletion history. @param doc - Current workbook. @param tab - Sheet index. @returns View target. */
function visibleTabBefore(doc: ScDocument, tab: number): number {
  while (tab > 0 && !doc.IsVisible(tab)) tab--;
  return tab;
}

/** Owns the original sheet contents, drawing state and affected references. */
export class ScUndoDeleteTab extends ScSimpleUndo {
  private readonly sheet: ScDocument;
  private readonly references: ScRefUndoData;
  private readonly range: ScRange;
  private redoTab: number;

  /** Captures the existing sheet before deletion. @param doc - Live workbook. @param source - Existing sheet. @param tab - Removed position. @returns Undo operation. */
  constructor(
    doc: ScDocument,
    source: ScTable,
    readonly tab: number,
  ) {
    super();
    this.range = new ScRange(0, 0, tab, doc.MaxCol(), doc.MaxRow(), tab);
    this.redoTab = tab;
    this.sheet = new ScDocument(ScDocumentMode.SCDOCMODE_UNDO);
    this.sheet.InitUndo(doc, tab, tab, true, true);
    this.references = new ScRefUndoData(doc);
    try {
      doc.CopyToDocument(this.range, sheetCopyFlags, false, this.sheet);
      this.sheet.RenameTab(tab, source.GetName());
      const snapshot = this.sheet.FetchTable(tab);
      if (snapshot) copySheetState(source, snapshot);
      this.references.CaptureDeleteReferences(doc, tab);
    } catch (error) {
      this.Dispose();
      throw error;
    }
  }

  /** Reinserts the native tab before restoring cell and reference data. @param shell - Document shell. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    const doc = shell.GetDocument();
    const source = this.sheet.FetchTable(this.tab);
    if (!source || !doc.ValidNewTabName(source.GetName())) return;
    const calc = new AutoCalcSwitch(doc, false);
    try {
      if (this.tab < doc.GetTableCount()) UpdateScenarioTabReferences(doc, this.tab, true);
      if (!doc.InsertTab(this.tab, source.GetName())) return;
      const destination = doc.FetchTable(this.tab);
      if (destination) copySheetState(source, destination);
      this.sheet.CopyToDocument(this.range, sheetCopyFlags, false, doc);
      this.references.Restore(doc, true);
      doc.StartAllListeners();
    } finally {
      calc.Dispose();
    }
  }

  /** Deletes the restored sheet again with the native reference update. @param shell - Document shell. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    const doc = shell.GetDocument();
    this.redoTab = visibleTabBefore(doc, this.tab);
    DeleteTabWithReferences(doc, this.tab);
  }

  /** Reconciles tab marks and selection in the active view. @param view - Live view. @param redo - History direction. @returns Nothing. */
  RestoreView(view: ScViewFunc, redo: boolean): void {
    const data = view.GetViewData();
    const doc = data.GetDocument();
    data.UpdateScenarioTab(this.tab, !redo);
    const target = redo ? this.redoTab : visibleTabBefore(doc, this.tab);
    view.SetTabNo(Math.min(target, doc.GetTableCount() - 1), true);
  }

  /** Returns the native action caption. @returns History label. */
  override GetComment(): string {
    return "Delete Sheets";
  }

  /** Releases the original document pools after the action leaves history. @returns Nothing. */
  override Dispose(): void {
    this.references.Dispose();
    this.sheet.Dispose();
  }
}
