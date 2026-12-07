/** @fileoverview ScUndoSetCell typed-content and ScUndoCursorAttr scalar-attribute subset from undocell.cxx. Source value/range ownership is retained;ScSimpleUndo/change tracking,format metadata,sheet views,spill resolution and VCL cursor/painting services remain unported. Browser cursor adaptation uses native getAffectedRange. */
import { CellAttributeHolder, ScPatternAttr } from "../../../inc/patattr";
import type { ScViewFunc } from "../view/viewfunc";
import type { ScViewData } from "../inc/viewdata";
import { ScMarkData } from "../../../inc/markdata";
import { AdjustBlockHeight } from "../view/viewfun2";
import { SfxHint, SfxHintId } from "../../../../svl/inc/hint";
import {
  PreprocessAllRangeNamesUpdate,
  SetAllRangeNames,
} from "../../core/data/document10.rangenames";
import type { ScRangeName } from "../../core/tool/rangenam";
import { ScSimpleUndo } from "./undobase";
import type { ScTable } from "../../../inc/table";
import { ScDetOpList, type ScDetOpData } from "../../core/tool/detdata";
import type { ScDetectiveSnapshot } from "../../core/data/drwlayer";
import type { ScPostIt } from "../../../inc/postit";
import type { ScDocShell } from "../docshell/docsh";
import { ScAddress, ScRange } from "../../../inc/address";
import type { EditTextObject } from "../../../../editeng/inc/editobj";
import type { ScFormulaCell } from "../../../inc/formulacell";
import { ScCellValue } from "../../../inc/cellvalue";
import { CellType } from "../../../inc/global";
import { ATTR_VALUE_FORMAT } from "../../../inc/scitems";
import { OUString, type OUStringConstReference } from "../../../../sal/inc/rtl/ustring";
/** Original typed cell action over actual native values and the owning document shell. */
export class ScUndoSetCell extends ScSimpleUndo {
  private readonly maPos: ScAddress;
  private readonly maOldValue: ScCellValue;
  private readonly maNewValue: ScCellValue;
  /** Native constructor moves the old/new owned values into history. @param rDocShell - Actual shell. @param rPos - Cell. @param aOldVal - Moved old value. @param aNewVal - Moved new value. @returns Action. */
  constructor(
    private readonly rDocShell: ScDocShell,
    rPos: ScAddress,
    aOldVal: ScCellValue,
    aNewVal: ScCellValue,
  ) {
    super();
    this.maPos = new ScAddress(rPos);
    this.maOldValue = ScCellValue.move(aOldVal);
    this.maNewValue = ScCellValue.move(aNewVal);
  }
  /** Restores the native prior value. @returns Nothing. */
  Undo(): void {
    this.SetValue(this.maOldValue);
  }
  /** Restores the native new value. @returns Nothing. */
  Redo(): void {
    this.SetValue(this.maNewValue);
  }
  /** Bridges existing shared contextual dispatch to native Undo. @returns Nothing. */
  protected override UndoAction(): void {
    this.Undo();
  }
  /** Bridges existing shared contextual dispatch to native Redo. @returns Nothing. */
  protected override RedoAction(): void {
    this.Redo();
  }
  /** Native cell-content restoration;literal text uses the current plain kernel setter without format changes. @param rVal - Stored value. @returns Nothing. */
  private SetValue(rVal: ScCellValue): void {
    const doc = this.rDocShell.GetDocument();
    switch (rVal.getType()) {
      case CellType.CELLTYPE_NONE:
        doc.SetEmptyCell(this.maPos);
        break;
      case CellType.CELLTYPE_VALUE:
        doc.SetValue(this.maPos, rVal.getDouble());
        break;
      case CellType.CELLTYPE_STRING:
        doc.SetTextCell(this.maPos, rVal.getSharedString().getString());
        break;
      case CellType.CELLTYPE_EDIT:
        doc.SetEditText(this.maPos, rVal.getEditText()?.Clone() ?? null);
        break;
      case CellType.CELLTYPE_FORMULA:
        doc.SetFormulaCell(this.maPos, (rVal.getFormula() as ScFormulaCell).Clone());
        break;
    }
    this.rDocShell.ResolveSpilledOutputs();
  }
  /** Original affected-range contract returns a copied cell range. @returns Affected cell. */
  getAffectedRange(): ScRange {
    return new ScRange(this.maPos);
  }
  /** Original STR_UNDO_ENTERDATA English label. @returns Label. */
  override GetComment(): string {
    return "Input";
  }
  /** Maps native owned-value destruction to the existing shared history lifecycle. @returns Nothing. */
  override Dispose(): void {
    this.maOldValue.clear();
    this.maNewValue.clear();
  }
}

/** Original normal-string history owns the prior cell, direct format and redo input. */
export class ScUndoEnterData extends ScSimpleUndo {
  private readonly position: ScAddress;
  private readonly source: OUString;
  private readonly oldValue: ScCellValue;
  private readonly editData: EditTextObject | null;

  /** Retains the consumed plain-string action and its original format-presence flag.
   * @param shell - Native document shell.
   * @param position - Affected cell.
   * @param oldValue - Prior value, transferred into history.
   * @param oldFormat - Original direct key or absence.
   * @param source - New input to use on redo.
   * @param editData - Optional native rich text to store on redo.
   * @returns The history action for the cell input.
   */
  constructor(
    private readonly shell: ScDocShell,
    position: ScAddress,
    oldValue: ScCellValue,
    private readonly oldFormat: number | undefined,
    source: OUStringConstReference,
    editData: EditTextObject | null = null,
  ) {
    super();
    this.editData = editData?.Clone() ?? null;
    this.position = new ScAddress(position);
    this.oldValue = ScCellValue.move(oldValue);
    this.source = new OUString(source);
  }

  /** Restores a copied native value and puts back the original direct format state. @returns Nothing. */
  protected override UndoAction(): void {
    const doc = this.shell.GetDocument();
    const value = new ScCellValue(this.oldValue);
    try {
      value.release(doc, this.position);
    } finally {
      value.clear();
    }
    this.shell.ResolveSpilledOutputs();
    if (this.editData) {
      this.adjustRowHeight();
      return;
    }
    if (this.oldFormat !== undefined) doc.SetNumberFormat(this.position, this.oldFormat);
    else {
      const current = doc.GetPattern(this.position);
      if (current?.GetItemSet().GetItemIfSet(ATTR_VALUE_FORMAT, false)) {
        const pattern = new ScPatternAttr(current);
        pattern.ItemSetClearItem(ATTR_VALUE_FORMAT);
        const holder = new CellAttributeHolder(pattern, true);
        try {
          doc.SetPattern(this.position.Col(), this.position.Row(), this.position.Tab(), holder);
        } finally {
          holder.Dispose();
        }
      }
    }
    this.adjustRowHeight();
  }

  /** Redoes normal entry through the source document recognizer. @returns Nothing. */
  protected override RedoAction(): void {
    const doc = this.shell.GetDocument();
    if (this.editData) doc.SetEditText(this.position, this.editData.Clone());
    else doc.SetString(this.position, this.source);
    this.shell.ResolveSpilledOutputs();
    this.adjustRowHeight();
  }

  /** Updates the affected row through its existing sizing owner. @returns Nothing. */
  private adjustRowHeight(): void {
    this.shell.GetDocFunc().AdjustRowHeight(new ScRange(this.position), true, true);
  }

  /** Returns a copy of the native input position for browser cursor restoration. @returns Affected range. */
  getAffectedRange(): ScRange {
    return new ScRange(this.position);
  }

  /** Original STR_UNDO_ENTERDATA. @returns Input comment. */
  override GetComment(): string {
    return "Input";
  }

  /** Releases the two history-owned source values. @returns Nothing. */
  override Dispose(): void {
    this.oldValue.clear();
    this.source.dispose();
    this.editData?.dispose();
  }
}

/** Original cursor action retains complete canonical old/new patterns and the repeat delta. */
export class ScUndoCursorAttr extends ScSimpleUndo {
  private readonly aOldPattern: CellAttributeHolder;
  private readonly aNewPattern: CellAttributeHolder;
  private readonly aApplyPattern: CellAttributeHolder;
  private readonly position: ScAddress;
  /** Borrows the actual active view in place of native global view lookup;absence retains native headless behavior. @param shell - Shell. @param position - Cursor. @param oldPattern - Original complete attributes. @param newPattern - Applied complete attributes. @param apply - Original delta. @param view - Actual active view. @returns Action. */
  constructor(
    private readonly shell: ScDocShell,
    position: ScAddress,
    oldPattern: ScPatternAttr,
    newPattern: ScPatternAttr,
    apply: ScPatternAttr,
    private readonly view?: ScViewData,
  ) {
    super();
    this.position = new ScAddress(position);
    this.aOldPattern = new CellAttributeHolder(oldPattern);
    this.aNewPattern = new CellAttributeHolder(newPattern);
    this.aApplyPattern = new CellAttributeHolder(apply);
  }
  /** Original complete-pattern restoration and actual active-view height adjustment. @param pattern - Retained old/new value. @returns Nothing. */
  private DoChange(pattern: CellAttributeHolder): void {
    const p = this.position,
      doc = this.shell.GetDocument();
    doc.SetPattern(p.Col(), p.Row(), p.Tab(), pattern);
    if (this.view) {
      this.view.SetTabNo(p.Tab());
      this.view.SetCurX(p.Col());
      this.view.SetCurY(p.Row());
      const marks = new ScMarkData(this.view.GetMarkData());
      marks.SelectOneTable(p.Tab());
      AdjustBlockHeight(doc, marks, p.Row(), p.Row());
    }
  }
  /** Restores actual old attributes. @returns Nothing. */
  protected override UndoAction(): void {
    this.DoChange(this.aOldPattern);
  }
  /** Restores actual new attributes rather than remerging a delta. @returns Nothing. */
  protected override RedoAction(): void {
    this.DoChange(this.aNewPattern);
  }
  /** Original cursor attribute English resource. @returns Label. */
  override GetComment(): string {
    return "Attributes";
  }
  /** Supplies original cursor to the browser view restoration. @returns Native range copy. */
  getAffectedRange(): ScRange {
    return new ScRange(this.position);
  }
  /** Releases real canonical registrations. @returns Nothing. */
  override Dispose(): void {
    this.aOldPattern.Dispose();
    this.aNewPattern.Dispose();
    this.aApplyPattern.Dispose();
  }
}

/** Native single-break history action; the browser restores the source cursor through the affected range. */
export class ScUndoPageBreak extends ScSimpleUndo {
  private readonly position: ScAddress;

  /** Retains the native cursor and axis for both replay directions. @param position - Break cursor. @param columns - Column axis. @param insert - Whether the original action inserted. @returns Action. */
  constructor(
    position: ScAddress,
    private readonly columns: boolean,
    private readonly insert: boolean,
  ) {
    super();
    this.position = new ScAddress(position);
  }
  /** Restores the original manual flag. @param shell - Actual document shell. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    this.DoChange(shell, !this.insert);
  }
  /** Reapplies the original manual flag. @param shell - Actual document shell. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    this.DoChange(shell, this.insert);
  }
  /** Replays the document action without allocating a second undo record. @param shell - Actual document shell. @param insert - Replay direction. @returns Nothing. */
  private DoChange(shell: ScDocShell, insert: boolean): void {
    const funcs = shell.GetDocFunc();
    if (insert) funcs.InsertPageBreak(this.columns, this.position, false, false);
    else funcs.RemovePageBreak(this.columns, this.position, false, false);
  }
  /** Repeats the original break operation at the current worksheet cursor. @param view - Native view repeat target. @returns Nothing. */
  Repeat(view: ScViewFunc): void {
    if (this.insert) view.InsertPageBreak(this.columns);
    else view.DeletePageBreak(this.columns);
  }
  /** Returns the original native cursor for interactive history. @returns Affected cursor. */
  getAffectedRange(): ScRange {
    return new ScRange(this.position);
  }
  /** Returns the original action label. @returns History label. */
  override GetComment(): string {
    if (this.insert) return this.columns ? "Insert Column Break" : "Insert Row Break";
    return this.columns ? "Delete column break" : "Delete row break";
  }
}

/** Native history for one range-name scope. */
export class ScUndoRangeNames extends ScSimpleUndo {
  /** Owns both scope snapshots. @param oldNames - Original definitions. @param newNames - New definitions. @param scope - Sheet index or -1. @returns Action. */
  constructor(
    private readonly oldNames: ScRangeName,
    private readonly newNames: ScRangeName,
    private readonly scope: number,
  ) {
    super();
  }

  /** Recompiles formulas by spelling across the changed native scope. @param shell - Workbook. @param names - Reinstated scope. @returns Nothing. */
  private DoChange(shell: ScDocShell, names: ScRangeName): void {
    const document = shell.GetDocument();
    SetAllRangeNames(
      document,
      new Map([[this.scope, names]]),
      PreprocessAllRangeNamesUpdate(document),
      false,
    );
    shell.Broadcast(new SfxHint(SfxHintId.ScAreasChanged));
  }

  /** Restores the old names. @param shell - Workbook. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    this.DoChange(shell, this.oldNames);
  }

  /** Reinstates the new names. @param shell - Workbook. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    this.DoChange(shell, this.newNames);
  }

  /** Releases both owned snapshots. @returns Nothing. */
  override Dispose(): void {
    this.oldNames.clear();
    this.newNames.clear();
  }

  /** Returns the native edit-names label. @returns Caption. */
  override GetComment(): string {
    return "Edit range names";
  }
}

/** Original history action for visibility of an existing comment caption. */
export class ScUndoShowHideNote extends ScSimpleUndo {
  private readonly maPos: ScAddress;

  /** Captures the address and command direction. @param position - Native note address. @param shown - New visibility. @returns History action. */
  constructor(
    position: ScAddress,
    private readonly shown: boolean,
  ) {
    super();
    this.maPos = new ScAddress(position);
  }

  /** Restores the previous visibility. @param shell - Document owner. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    this.Change(shell, !this.shown);
  }

  /** Reapplies the requested visibility. @param shell - Document owner. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    this.Change(shell, this.shown);
  }

  /** Replays the visibility and invalidates the serialized sheet. @param shell - Document owner. @param shown - Desired visibility. @returns Nothing. */
  private Change(shell: ScDocShell, shown: boolean): void {
    const doc = shell.GetDocument();
    doc.GetNote(this.maPos)?.ShowCaption(this.maPos, shown);
    doc.FetchTable(this.maPos.Tab())?.SetStreamValid(false);
  }

  /** Returns the original undo caption. @returns Caption. */
  override GetComment(): string {
    return this.shown ? "Show Comment" : "Hide Comment";
  }
}

/** Original reversible insertion, removal and replacement of a cell note. */
export class ScUndoReplaceNote extends ScSimpleUndo {
  private readonly position: ScAddress;

  /** Takes independent snapshots of both note states. @param position - Note position. @param before - Original note. @param after - Replacement note. @returns History action. */
  constructor(
    position: ScAddress,
    private readonly before: ScPostIt | null,
    private readonly after: ScPostIt | null,
  ) {
    super();
    this.position = new ScAddress(position);
  }

  /** Restores the original note. @param shell - Owner. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    this.Apply(shell, this.before);
  }

  /** Restores the replacement note. @param shell - Owner. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    this.Apply(shell, this.after);
  }

  /** Installs a clone in the live document and invalidates the addressed sheet. @param shell - Owner. @param note - Snapshot. @returns Nothing. */
  private Apply(shell: ScDocShell, note: ScPostIt | null): void {
    const doc = shell.GetDocument();
    doc.SetNote(this.position, note?.Clone() ?? null);
    doc.FetchTable(this.position.Tab())?.SetStreamValid(false);
  }

  /** Returns the native history caption. @returns Caption. */
  override GetComment(): string {
    return this.after ? (this.before ? "Edit Comment" : "Insert Comment") : "Delete Comment";
  }

  /** Releases the two independently owned snapshots. @returns Nothing. */
  override Dispose(): void {
    this.before?.Dispose();
    this.after?.Dispose();
  }
}

/** Records the native drawing action for represented Detective objects. */
export class ScUndoDetective extends ScSimpleUndo {
  /** Stores the drawing snapshots and original history text. @param table - Sheet. @param before - Previous objects. @param after - Replacement objects. @param comment - Undo caption. @param operation - Recorded trace command. @param cleared - Previous list when clearing all traces. @returns Undo action. */
  constructor(
    private readonly table: ScTable,
    private readonly before: ScDetectiveSnapshot,
    private readonly after: ScDetectiveSnapshot,
    private readonly comment: string,
    private readonly operation?: ScDetOpData,
    private readonly cleared?: ScDetOpList,
  ) {
    super();
  }

  /** Restores the old sheet drawings and undoable Detective commands. @param shell - Active document shell. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    this.table.drawPage.RestoreDetective(this.before);
    this.table.SetStreamValid(false);
    const doc = shell.GetDocument();
    const list = doc.GetDetOpList();
    if (this.cleared) doc.SetDetOpList(new ScDetOpList(this.cleared));
    const last = list?.GetDataVector().at(-1);
    if (
      this.operation &&
      last?.GetOperation() === this.operation.GetOperation() &&
      last.GetPos().equals(this.operation.GetPos())
    )
      list?.RemoveLast();
  }

  /** Replays the original drawing action and command history. @param shell - Active document shell. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    this.table.drawPage.RestoreDetective(this.after);
    this.table.SetStreamValid(false);
    const doc = shell.GetDocument();
    if (this.operation) doc.AddDetectiveOperation(this.operation);
    if (this.cleared) doc.ClearDetectiveOperations();
  }

  /** Supplies the original action caption. @returns Undo comment. */
  override GetComment(): string {
    return this.comment;
  }
}
