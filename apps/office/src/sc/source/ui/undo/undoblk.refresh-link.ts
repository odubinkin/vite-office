/** @fileoverview Native sheet-link refresh snapshots and independent undo/redo. */
import { ScRange } from "../../../inc/address";
import { ScDocument, ScDocumentMode } from "../../../inc/document";
import { InsertDeleteFlags } from "../../../inc/global";
import { AutoCalcSwitch } from "../../../inc/scopetools";
import type { ScDocShell } from "../docshell/docsh";
import { UpdateTableLinks } from "../docshell/tablink";
import { ScSimpleUndo } from "./undobase";

/** Copies one affected worksheet into the independent refresh history. @param source - Source document. @param target - Receiving document. @param tab - Position of the linked sheet. @returns Nothing. */
function CopyLinkTable(source: ScDocument, target: ScDocument, tab: number): void {
  const from = source.FetchTable(tab);
  const to = target.FetchTable(tab);
  if (!from || !to) return;
  const area = new ScRange(0, 0, tab, source.MaxCol(), source.MaxRow(), tab);
  source.CopyToDocument(area, InsertDeleteFlags.ALL, false, target);
  to.SetLink(
    from.GetLinkMode(),
    from.GetLinkDoc(),
    from.GetLinkFlt(),
    from.GetLinkOpt(),
    from.GetLinkTab(),
    from.GetLinkRefreshDelay(),
  );
  to.SetTabBgColor(from.GetTabBgColor());
}

/** Captures sparse linked tables at their original positions. @param doc - Receiving workbook. @param tabs - Existing linked tabs. @returns Owned undo document. */
function Capture(doc: ScDocument, tabs: readonly number[]): ScDocument {
  const snapshot = new ScDocument(ScDocumentMode.SCDOCMODE_UNDO);
  try {
    const first = tabs[0];
    if (first === undefined) return snapshot;
    snapshot.InitUndo(doc, first, first, true, true);
    for (const tab of tabs) {
      if (tab !== first) snapshot.AddUndoTab(tab, tab, true, true);
      CopyLinkTable(doc, snapshot, tab);
    }
    return snapshot;
  } catch (error) {
    snapshot.Dispose();
    throw error;
  }
}

/** Original refresh history waits until Undo to allocate the redo document. */
export class ScUndoRefreshLink extends ScSimpleUndo {
  private readonly before: ScDocument;
  private after: ScDocument | undefined;

  /** Takes ownership of an independent snapshot of the affected tables. @param doc - Active workbook. @param tabs - Affected tabs in document order. @returns Refresh history. */
  constructor(
    doc: ScDocument,
    private readonly tabs: readonly number[],
  ) {
    super();
    this.before = Capture(doc, tabs);
  }

  /** Restores the original sheet contents and file registration. @param shell - Document shell. @returns Nothing. */
  Restore(shell: ScDocShell): void {
    this.RestoreDocument(shell, this.before);
  }

  /** Records the post-refresh contents at the first undo as in LibreOffice. @param shell - Document shell. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    this.after ??= Capture(shell.GetDocument(), this.tabs);
    this.Restore(shell);
  }

  /** Restores the original refreshed sheet contents. @param shell - Document shell. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    if (this.after) this.RestoreDocument(shell, this.after);
  }

  /** Replaces the affected sheets' native data and metadata in place. @param shell - Document shell. @param snapshot - Active history snapshot. @returns Nothing. */
  private RestoreDocument(shell: ScDocShell, snapshot: ScDocument): void {
    const doc = shell.GetDocument();
    const calc = new AutoCalcSwitch(doc, false);
    try {
      for (const tab of this.tabs) {
        doc.FetchTable(tab)?.DeleteArea(0, 0, doc.MaxCol(), doc.MaxRow(), InsertDeleteFlags.ALL);
        CopyLinkTable(snapshot, doc, tab);
      }
      UpdateTableLinks(doc);
    } finally {
      calc.Dispose();
    }
  }

  /** Returns the original history caption. @returns Caption. */
  override GetComment(): string {
    return "Update Link";
  }

  /** Releases history documents when the action is discarded. @returns Nothing. */
  override Dispose(): void {
    this.before.Dispose();
    this.after?.Dispose();
  }
}
