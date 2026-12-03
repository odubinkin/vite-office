/** @fileoverview Calc native sheet editing and drawing history from undotab.cxx. */
import {
  DeleteTabsWithReferences,
  InsertTabsWithReferences,
} from "../../core/data/documen2.scenario";
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScSimpleUndo } from "./undobase";
import type { Color } from "../../../../tools/inc/color";
import { ScTableProtection, type ScDocProtection } from "../../core/data/tabprotection";
import type { ScPrintRangeSaver } from "../../core/tool/prnsave";
import type { ScViewFunc } from "../view/viewfunc";
import type { ScDocShell } from "../docshell/docsh";
import type { ScTabView } from "../view/tabview3";

/** Original visibility action replays the sheet sequence on the owning view. */
export class ScUndoShowHideTab extends ScSimpleUndo {
  /** Owns the tabs affected by one command. @param tabs - Affected tabs in operation order. @param show - Original direction. @param view - Actual view. @returns Action. */
  constructor(
    private readonly tabs: readonly number[],
    private readonly show: boolean,
    private readonly view: ScTabView,
  ) {
    super();
  }

  /** Replays the native visibility and activation sequence. @param show - Desired visibility. @returns Nothing. */
  private DoChange(show: boolean): void {
    const doc = this.view.GetViewData().GetDocument();
    for (const tab of this.tabs) {
      doc.SetVisible(tab, show);
      this.view.SetTabNo(tab, true);
    }
  }

  /** Reverses visibility. @returns Nothing. */
  protected override UndoAction(): void {
    this.DoChange(!this.show);
  }

  /** Reapplies visibility. @returns Nothing. */
  protected override RedoAction(): void {
    this.DoChange(this.show);
  }

  /** Returns the source history caption. @returns Caption. */
  override GetComment(): string {
    return (this.show ? "Show Sheet" : "Hide sheet") + (this.tabs.length > 1 ? "s" : "");
  }
}

/** Old and new color for one tab, as carried by ScUndoTabColorInfo. */
export interface ScUndoTabColorInfo {
  readonly tab: number;
  readonly oldColor: Readonly<Color>;
  readonly newColor: Readonly<Color>;
}

/** Original tab color history stores each sheet's color independently. */
export class ScUndoTabColor extends ScSimpleUndo {
  /** Receives the document function's owned change list. @param colors - Ordered changes. @returns Action. */
  constructor(private readonly colors: readonly ScUndoTabColorInfo[]) {
    super();
  }

  /** Reverts the captured colors. @param shell - Document shell. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    for (const { tab, oldColor } of this.colors) shell.GetDocument().SetTabBgColor(tab, oldColor);
  }

  /** Reapplies the captured colors. @param shell - Document shell. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    for (const { tab, newColor } of this.colors) shell.GetDocument().SetTabBgColor(tab, newColor);
  }

  /** Returns the native singular or grouped caption. @returns Caption. */
  override GetComment(): string {
    return this.colors.length > 1 ? "Color Tabs" : "Color Tab";
  }
}

/** Replays the native print-range snapshot and reactivates its originating sheet. */
export class ScUndoPrintRange extends ScSimpleUndo {
  /** Saves both aggregate states without copying cells. @param view - Active view. @param tab - Originating sheet. @param oldRanges - Before. @param newRanges - After. @returns History action. */
  constructor(
    private readonly view: ScTabView,
    private readonly tab: number,
    private readonly oldRanges: ScPrintRangeSaver,
    private readonly newRanges: ScPrintRangeSaver,
  ) {
    super();
  }

  /** Reinstates the earlier workbook settings. @param shell - Actual document shell. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    shell.GetDocument().RestorePrintRanges(this.oldRanges);
    this.view.SetTabNo(this.tab);
  }

  /** Reinstates the changed workbook settings. @param shell - Actual document shell. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    shell.GetDocument().RestorePrintRanges(this.newRanges);
    this.view.SetTabNo(this.tab);
  }

  /** Returns the original Calc history caption. @returns Caption. */
  override GetComment(): string {
    return "Print range";
  }
}

/** Native document protection history retains the original password record. */
export class ScUndoDocProtect extends ScSimpleUndo {
  private readonly settings: ScDocProtection;

  /** Captures the applied protection for native undo and redo. @param protection - Applied protection. @returns History action. */
  constructor(protection: ScDocProtection) {
    super();
    this.settings = protection.Clone();
  }

  /** Replays the stored document protection flag and its password. @param shell - Document owner. @param protect - Lock direction. @returns Nothing. */
  private DoProtect(shell: ScDocShell, protect: boolean): void {
    const protection = protect ? this.settings.Clone() : undefined;
    protection?.setProtected(true);
    shell.GetDocument().SetDocProtection(protection);
  }

  /** Reverses the original operation. @param shell - Document owner. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    this.DoProtect(shell, !this.settings.isProtected());
  }

  /** Applies the original operation. @param shell - Document owner. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    this.DoProtect(shell, this.settings.isProtected());
  }

  /** Returns the native history caption. @returns Caption. */
  override GetComment(): string {
    return this.settings.isProtected() ? "Protect document" : "Unprotect document";
  }
}

/** Native sheet protection action owns the original options and verifier. */
export class ScUndoTabProtect extends ScSimpleUndo {
  private readonly settings: ScTableProtection;

  /** Copies the protection record for history. @param tab - Sheet index. @param protection - Applied or removed settings. @returns Action. */
  constructor(
    private readonly tab: number,
    protection: ScTableProtection,
  ) {
    super();
    this.settings = new ScTableProtection(protection);
  }

  /** Replays the source protection state. @param shell - Document owner. @param protect - Lock direction. @returns Nothing. */
  private DoProtect(shell: ScDocShell, protect: boolean): void {
    const settings = protect ? new ScTableProtection(this.settings) : undefined;
    settings?.setProtected(true);
    shell.GetDocument().SetTabProtection(this.tab, settings);
  }

  /** Reverses the lock state. @param shell - Document owner. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    this.DoProtect(shell, !this.settings.isProtected());
  }

  /** Replays the lock state. @param shell - Document owner. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    this.DoProtect(shell, this.settings.isProtected());
  }

  /** Returns the original protection action caption. @returns Caption. */
  override GetComment(): string {
    return this.settings.isProtected() ? "Protect sheet" : "Unprotect sheet";
  }
}

/** Recreates the original ordered names in an inserted range of empty sheets. */
export class ScUndoInsertTables extends ScSimpleUndo {
  /** Retains the inserted group. @param tab - First sheet index. @param names - Inserted names in order. @returns History action. */
  constructor(
    private readonly tab: number,
    private readonly names: readonly string[],
  ) {
    super();
  }

  /** Removes the original range after subsequent sheet edits have been undone. @param shell - Document shell. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    DeleteTabsWithReferences(
      shell.GetDocument(),
      this.names.map(
        /** Locates each inserted sheet. @param _name - Sheet name. @param index - Group offset. @returns Actual position. */ (
          _name,
          index,
        ) => this.tab + index,
      ),
    );
  }

  /** Recreates the same sheet names and reference positions. @param shell - Document shell. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    InsertTabsWithReferences(shell.GetDocument(), this.tab, this.names);
  }

  /** Reconciles the tab data and selects the native history target. @param view - Actual worksheet view. @param redo - Direction. @returns Nothing. */
  RestoreView(view: ScViewFunc, redo: boolean): void {
    const data = view.GetViewData();
    for (let offset = 0; offset < this.names.length; offset++) {
      data.UpdateScenarioTab(redo ? this.tab + offset : this.tab, redo);
    }
    view.SetTabNo(Math.min(this.tab, data.GetDocument().GetTableCount() - 1), true);
  }

  /** Returns the native group operation label. @returns Caption. */
  override GetComment(): string {
    return "Insert Sheet";
  }
}

/** Original one-sheet insertion and append history. */
export class ScUndoInsertTab extends ScUndoInsertTables {
  /** Retains the inserted sheet identity. @param tab - Sheet index. @param name - Valid name. @returns History action. */
  constructor(tab: number, name: string) {
    super(tab, [name]);
  }
}

/** Owns the old and new identities of a renamed tab. */
export class ScUndoRenameTab extends ScSimpleUndo {
  /** Retains both names without changing the worksheet index. @param tab - Original tab number. @param before - Old name. @param after - New name. @returns History action. */
  constructor(
    private readonly tab: number,
    private readonly before: string,
    private readonly after: string,
  ) {
    super();
  }

  /** Restores the original name on the same sheet. @param shell - Document shell. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    this.DoChange(shell, this.before);
  }

  /** Reapplies the accepted name. @param shell - Document shell. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    this.DoChange(shell, this.after);
  }

  /** Renames the original sheet without creating another history entry. @param shell - Document shell. @param value - Native name. @returns Nothing. */
  private DoChange(shell: ScDocShell, value: string): void {
    const name = unicode(value);
    try {
      shell.GetDocument().RenameTab(this.tab, name);
    } finally {
      name.dispose();
    }
  }

  /** Returns the original undo action label. @returns Rename caption. */
  override GetComment(): string {
    return "Rename Sheet";
  }
}

/** Owns the source worksheet direction change for one sheet. */
export class ScUndoLayoutRTL extends ScSimpleUndo {
  /** Records the native sheet and new layout. @param tab - Affected sheet. @param rtl - Applied direction. @returns History action. */
  constructor(
    private readonly tab: number,
    private readonly rtl: boolean,
  ) {
    super();
  }

  /** Restores the opposite layout on the same sheet. @param shell - Document shell. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    shell.GetDocument().SetLayoutRTL(this.tab, !this.rtl);
  }

  /** Applies the recorded layout again. @param shell - Document shell. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    shell.GetDocument().SetLayoutRTL(this.tab, this.rtl);
  }

  /** Focuses the affected native sheet during history. @param view - Active worksheet view. @returns Nothing. */
  RestoreView(view: ScViewFunc): void {
    view.SetTabNo(this.tab, true);
  }

  /** Reexecutes the sheet-direction toggle for the currently selected sheets. @param view - Current worksheet target. @returns Whether applied. */
  Repeat(view: ScViewFunc): boolean {
    return view.ToggleSheetRTL();
  }

  /** Returns the original sheet-direction history caption. @returns Caption. */
  override GetComment(): string {
    return "Flip sheet";
  }
}
