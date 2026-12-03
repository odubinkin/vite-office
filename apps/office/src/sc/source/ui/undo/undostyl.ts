/** @fileoverview Native ScStyleSaveData and ScUndoModifyStyle for cell and page style owners. */
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { SfxUndoAction } from "../../../../svl/source/undo/undo";
import { SfxStyleFamily, SfxStyleSearchBits } from "../../../../svl/inc/style-values";
import type { SfxItemSet } from "../../../../svl/source/items/itemset";
import type { SfxStyleSheetBase } from "../../../../svl/source/items/style-model";
import type { ScDocShell } from "../docshell/docsh";
import { CellStyleChanged, PageStyleModified, RenamePageStyle } from "../docshell/docsh4";

/** Captures the original name, parent and explicitly assigned items. */
export class ScStyleSaveData {
  readonly name: string;
  readonly parent: string;
  readonly items: SfxItemSet;

  /** Copies the original style items independently of the live set. @param style - Actual source style. @returns Snapshot. */
  constructor(style: SfxStyleSheetBase) {
    this.name = text(style.GetName());
    this.parent = text(style.GetParent());
    this.items = style.GetItemSet().Clone();
  }
}

/** Replays native style modifications on the shared style owner. */
export class ScUndoModifyStyle extends SfxUndoAction<ScDocShell> {
  /** Owns both style snapshots. @param before - Original style or absence before creation. @param after - Applied style. @param family - Native style family. @returns Undo action. */
  constructor(
    private readonly before: ScStyleSaveData | undefined,
    private readonly after: ScStyleSaveData | undefined,
    private readonly family = SfxStyleFamily.Page,
  ) {
    super();
  }

  /** Restores the original name and direct item states, creating or removing if required. @param shell - Actual document shell. @param current - Current snapshot. @param target - Snapshot to restore. @returns Nothing. */
  private DoChange(shell: ScDocShell, current?: ScStyleSaveData, target?: ScStyleSaveData): void {
    if (!current && !target) return;
    const doc = shell.GetDocument();
    const pool = doc.GetStyleSheetPool();
    if (!pool) return;
    if (this.family === SfxStyleFamily.Page) {
      if (!current || !target) return;
      const style = pool.GetPageStyle(current.name);
      if (!style || !RenamePageStyle(style, target.name)) return;
      const items = style.GetItemSet();
      items.ClearItem();
      items.PutSet(target.items, false);
      PageStyleModified(shell, current.name, target.name);
      return;
    }

    const name = unicode(current?.name ?? target?.name ?? "");
    const parent = unicode(target?.parent ?? "");
    try {
      let style = pool.Find(name, this.family);
      if (!target) {
        if (style) {
          CellStyleChanged(shell, style, true);
          pool.Remove(style);
        }
        return;
      }
      if (!style) {
        if (current) return;
        style = pool.Make(name, this.family, SfxStyleSearchBits.UserDefined);
        doc.getCellAttributeHelper().CellStyleCreated(doc, name);
      }
      if (!parent.equals(style.GetParent())) style.SetParent(parent);
      const items = style.GetItemSet();
      items.ClearItem();
      items.PutSet(target.items, false);
      CellStyleChanged(shell, style);
    } finally {
      parent.dispose();
      name.dispose();
    }
  }

  /** Reinstates the original style definition. @param shell - Workbook shell. @returns Nothing. */
  override UndoWithContext(shell: ScDocShell): void {
    this.DoChange(shell, this.after, this.before);
  }

  /** Reinstates the accepted style definition. @param shell - Workbook shell. @returns Nothing. */
  override RedoWithContext(shell: ScDocShell): void {
    this.DoChange(shell, this.before, this.after);
  }

  /** Returns the original history caption. @returns Undo caption. */
  override GetComment(): string {
    return this.family === SfxStyleFamily.Page ? "Edit Page Style" : "Edit Cell Style";
  }

  /** Releases the independent item sets. @returns Nothing. */
  override Dispose(): void {
    this.before?.items.Dispose();
    this.after?.items.Dispose();
  }
}
