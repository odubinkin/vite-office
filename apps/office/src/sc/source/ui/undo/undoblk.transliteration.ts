/** @fileoverview Original Calc transliteration history with the owned contents undo document. */
import type { TransliterationFlags } from "../../../../i18nutil/inc/transliteration";
import { SfxHintId } from "../../../../svl/inc/hint";
import { ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { InsertDeleteFlags } from "../../../inc/global";
import { ScMarkData } from "../../../inc/markdata";
import type { ScDocShell } from "../docshell/docsh";
import type { ScTabViewShell } from "../inc/tabvwsh";
import { ScSimpleUndo } from "./undobase";

/** Original block undo restores marked contents and reapplies the saved transliteration mode. */
export class ScUndoTransliterate extends ScSimpleUndo {
  private readonly marks: ScMarkData;
  private readonly area: ScRange;

  /** Owns the original marks and contents snapshot. @param marks - Native multi-mark. @param undo - Owned undo document. @param mode - Original mode. @returns History action. */
  constructor(
    marks: ScMarkData,
    private readonly undo: ScDocument,
    private readonly mode: TransliterationFlags,
  ) {
    super();
    this.marks = new ScMarkData(marks);
    this.area = new ScRange(marks.GetMultiMarkArea());
  }

  /** Restores exactly the originally marked contents from the original sheets. @param shell - Current shell. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    const doc = shell.GetDocument();
    const range = new ScRange(this.area);
    range.aStart.SetTab(0);
    range.aEnd.SetTab(doc.GetTableCount() - 1);
    this.undo.CopyToDocument(range, InsertDeleteFlags.CONTENTS, true, doc, this.marks);
    this.repaint(shell);
  }

  /** Reapplies the original mode, retaining the source redo contract. @param shell - Current shell. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    shell.GetDocument().TransliterateText(this.marks, this.mode);
    this.repaint(shell);
  }

  /** Updates native geometry and notifies dependents on the original selected tabs. @param shell - Current shell. @returns Nothing. */
  private repaint(shell: ScDocShell): void {
    const doc = shell.GetDocument();
    for (const tab of this.marks) {
      const range = new ScRange(this.area);
      range.aStart.SetTab(tab);
      range.aEnd.SetTab(tab);
      shell.GetDocFunc().AdjustRowHeight(range, true, true);
      doc.BroadcastCells(range, SfxHintId.ScDataChanged);
    }
  }

  /** Repeats the original mode at the current worksheet selection. @param view - Active source view. @returns Whether applied. */
  Repeat(view: ScTabViewShell): boolean {
    return view.TransliterateText(this.mode);
  }

  /** Returns the original action selection for Calc history. @returns Saved range. */
  getAffectedRange(): ScRange {
    return new ScRange(this.area);
  }

  /** Returns the original history caption. @returns Localized English label. */
  override GetComment(): string {
    return "Change Case";
  }

  /** Releases the owned native document. @returns Nothing. */
  override Dispose(): void {
    this.undo.Dispose();
  }
}
