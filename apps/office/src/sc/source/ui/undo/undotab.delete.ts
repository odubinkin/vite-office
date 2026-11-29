/** @fileoverview Undo of Calc sheet removal and its original sheet and reference snapshots. */
import { ScRange } from "../../../inc/address";
import { ScDocument, ScDocumentMode } from "../../../inc/document";
import { InsertDeleteFlags } from "../../../inc/global";
import { AutoCalcSwitch } from "../../../inc/scopetools";
import type { ScTable } from "../../../inc/table";
import {
  DeleteTabsWithReferences,
  UpdateScenarioTabReferences,
} from "../../core/data/documen2.scenario";
import type { ScDocShell } from "../docshell/docsh";
import type { ScViewFunc } from "../view/viewfunc";
import { ScRefUndoData } from "./refundo";
import { ScSimpleUndo } from "./undobase";

// The drawing layer owns page objects independently of the cell payload.
const sheetCopyFlags = InsertDeleteFlags.ALL & ~InsertDeleteFlags.OBJECTS;

/** Transfers sheet attributes captured by native tab deletion. @param source - Original sheet. @param destination - Restored or staged sheet. @param fullProperties - Vector deletion captures protection and RTL. @returns Nothing. */
function copySheetState(source: ScTable, destination: ScTable, fullProperties: boolean): void {
  if (source.IsScenario()) {
    const { comment, color, flags } = source.GetScenarioData();
    destination.SetScenario(true);
    destination.SetScenarioData(comment, color, flags);
    destination.SetActiveScenario(source.IsActiveScenario());
  }
  if (fullProperties) {
    destination.SetLayoutRTL(source.IsLayoutRTL());
    destination.SetProtection(source.GetProtection()?.Clone());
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
export function visibleTabBefore(doc: ScDocument, tab: number): number {
  while (tab > 0 && !doc.IsVisible(tab)) tab--;
  return tab;
}

/** Owns the original sheet contents, drawing state and affected references. */
export class ScUndoDeleteTab extends ScSimpleUndo {
  private readonly sheet: ScDocument;
  private readonly references: ScRefUndoData;
  private readonly first: number;
  private redoTab: number;

  /** Captures the requested tabs before deletion. @param doc - Live workbook. @param tabs - Ordered sheet positions. @param fullProperties - Uses the native vector deletion properties. @returns Undo operation. */
  constructor(
    doc: ScDocument,
    private readonly tabs: readonly number[],
    private readonly fullProperties: boolean,
  ) {
    super();
    this.first = tabs[0] as number;
    this.redoTab = this.first;
    this.sheet = new ScDocument(ScDocumentMode.SCDOCMODE_UNDO);
    this.sheet.InitUndo(doc, this.first, this.first, true, true);
    this.references = new ScRefUndoData(doc);
    try {
      for (const tab of tabs) {
        this.sheet.AddUndoTab(tab, tab, true, true);
        const source = doc.FetchTable(tab);
        const snapshot = this.sheet.FetchTable(tab);
        if (!source || !snapshot) continue;
        this.CopyContents(tab, doc, this.sheet);
        this.sheet.RenameTab(tab, source.GetName());
        copySheetState(source, snapshot, fullProperties);
      }
      this.references.CaptureDeleteReferences(doc, new Set(tabs));
    } catch (error) {
      this.Dispose();
      throw error;
    }
  }

  /** Copies one whole sheet between shared-pool documents. @param tab - Original sheet. @param from - Source workbook. @param to - Destination workbook. @returns Nothing. */
  private CopyContents(tab: number, from: ScDocument, to: ScDocument): void {
    const range = new ScRange(0, 0, tab, from.MaxCol(), from.MaxRow(), tab);
    from.CopyToDocument(range, sheetCopyFlags, false, to);
  }

  /** Reinserts the native tabs before restoring cell and reference data. @param shell - Document shell. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    const doc = shell.GetDocument();
    const calc = new AutoCalcSwitch(doc, false);
    try {
      for (const tab of this.tabs) {
        const source = this.sheet.FetchTable(tab);
        if (!source || !doc.ValidNewTabName(source.GetName())) return;
        if (tab < doc.GetTableCount()) UpdateScenarioTabReferences(doc, tab, true);
        if (!doc.InsertTab(tab, source.GetName())) return;
      }
      for (const tab of this.tabs) {
        const source = this.sheet.FetchTable(tab);
        const destination = doc.FetchTable(tab);
        if (source && destination) copySheetState(source, destination, this.fullProperties);
        this.CopyContents(tab, this.sheet, doc);
      }
      this.references.Restore(doc, true);
      doc.StartAllListeners();
    } finally {
      calc.Dispose();
    }
  }

  /** Deletes the restored sheets again with the native reference updates. @param shell - Document shell. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    const doc = shell.GetDocument();
    this.redoTab = visibleTabBefore(doc, this.first);
    DeleteTabsWithReferences(doc, this.tabs);
  }

  /** Reconciles tab marks and selection in the active view. @param view - Live view. @param redo - History direction. @returns Nothing. */
  RestoreView(view: ScViewFunc, redo: boolean): void {
    const data = view.GetViewData();
    const doc = data.GetDocument();
    if (redo) {
      for (let index = this.tabs.length - 1; index >= 0; index--)
        data.UpdateScenarioTab(this.tabs[index] as number, false);
    } else for (const tab of this.tabs) data.UpdateScenarioTab(tab, true);
    const target = redo ? this.redoTab : visibleTabBefore(doc, this.first);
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
