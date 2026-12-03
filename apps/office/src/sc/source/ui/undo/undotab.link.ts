/** @fileoverview Native unlink history for worksheets sharing one external workbook. */
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import type { ScDocument } from "../../../inc/document";
import { ScLinkMode } from "../../../inc/global";
import type { ScDocShell } from "../docshell/docsh";
import { UpdateTableLinks } from "../docshell/tablink";
import { ScSimpleUndo } from "./undobase";

/** Records each affected sheet with the common first source's load parameters. */
export class ScUndoRemoveLink extends ScSimpleUndo {
  private readonly sheets: { tab: number; mode: ScLinkMode; name: string }[] = [];
  private filter = "";
  private options = "";
  private delay = 0;

  /** Captures all original sheet links to the same file. @param doc - Receiving workbook. @param file - Source workbook. @returns Native action. */
  constructor(
    doc: ScDocument,
    private readonly file: string,
  ) {
    super();
    for (let tab = 0; tab < doc.GetTableCount(); tab++) {
      const table = doc.FetchTable(tab);
      if (!table?.IsLinked() || text(table.GetLinkDoc()) !== file) continue;
      if (!this.sheets.length) {
        this.filter = text(table.GetLinkFlt());
        this.options = text(table.GetLinkOpt());
        this.delay = table.GetLinkRefreshDelay();
      }
      this.sheets.push({ tab, mode: table.GetLinkMode(), name: text(table.GetLinkTab()) });
    }
  }

  /** Clears source metadata from the original sheets and detaches unused file clients. @param shell - Workbook shell. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    this.Remove(shell);
  }

  /** Applies the initial unlink after confirmation. @param shell - Workbook shell. @returns Nothing. */
  Remove(shell: ScDocShell): void {
    this.DoChange(shell, false);
  }

  /** Restores source metadata and the original file registration. @param shell - Workbook shell. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    this.DoChange(shell, true);
  }

  /** Reconciles all original tabs and updates client registrations. @param shell - Workbook shell. @param linked - Restore the original link. @returns Nothing. */
  private DoChange(shell: ScDocShell, linked: boolean): void {
    const doc = shell.GetDocument();
    const file = unicode(linked ? this.file : "");
    const filter = unicode(linked ? this.filter : "");
    const options = unicode(linked ? this.options : "");
    try {
      for (const sheet of this.sheets) {
        const name = unicode(linked ? sheet.name : "");
        try {
          doc.SetLink(
            sheet.tab,
            linked ? sheet.mode : ScLinkMode.NONE,
            file,
            filter,
            options,
            name,
            linked ? this.delay : 0,
          );
        } finally {
          name.dispose();
        }
      }
      UpdateTableLinks(doc);
    } finally {
      file.dispose();
      filter.dispose();
      options.dispose();
    }
  }

  /** Returns the original unlink history caption. @returns Action name. */
  override GetComment(): string {
    return "Unlink";
  }
}
