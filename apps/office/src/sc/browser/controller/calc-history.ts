/** @fileoverview Reconciles browser view and selection after native Calc history is applied. */
import { ScUndoRemoveBreaks } from "../../source/ui/undo/undoblk.page-break";
import { ScUndoPrintZoom } from "../../source/ui/undo/undocell.print-zoom";
import type { CalcViewController } from "./calc-view-controller";
import { ScInputMode } from "../../inc/global";
import { ScAddress } from "../../inc/address";
import { SfxListUndoAction } from "../../../svl/source/undo/undo";
import { PositionText } from "./calc-name-box";
import { ScUndoModifyStyle } from "../../source/ui/undo/undostyl";
import { UndoFormulaToValue } from "../../source/ui/undo/undoconvert";
import { ScUndoRefConversion } from "../../source/ui/undo/undoblk.ref-conversion";
import { ScUndoRefreshLink } from "../../source/ui/undo/undoblk.refresh-link";
import { ScUndoRemoveLink } from "../../source/ui/undo/undotab.link";
import { ScUndoCopyTab } from "../../source/ui/undo/undotab.copy";
import { ScUndoDeleteTab } from "../../source/ui/undo/undotab.delete";
import { ScUndoMakeScenario } from "../../source/ui/undo/undotab.scenario";
import { ScUndoUseScenario } from "../../source/ui/undo/undoblk.scenario";
import { ScUndoRepeatDB } from "../../source/ui/undo/undodat.repeat-db";
import { ScUndoSubTotals } from "../../source/ui/undo/undodat.subtotals";
import { UndoSetCells } from "../../source/ui/undo/undocell2";
import { UndoSort } from "../../source/ui/undo/undosort";
import { ScUndoDataForm } from "../../source/ui/undo/undodat.dataform";
import { ScUndoConsolidate } from "../../source/ui/undo/undodat.consolidate";
import { ScUndoCopyQuery } from "../../source/ui/undo/undodat.copyquery";
import { ScUndoAutoFilter, ScUndoQuery } from "../../source/ui/undo/undodat.filter";
import {
  ScUndoInsertAreaLink,
  ScUndoRemoveAreaLink,
  ScUndoUpdateAreaLink,
} from "../../source/ui/undo/undoblk.arealink";
import { ScUndoDragDrop } from "../../source/ui/undo/undoblk.drag-drop";
import { ScUndoAutoFill } from "../../source/ui/undo/undoblk.autofill";
import {
  CanExecuteStructuralCellCommand,
  ExecuteStructuralCellCommand,
} from "../../source/ui/view/viewfunc.structural";
import { ScUndoStructuralCells } from "../../source/ui/undo/undoblk.structural";
import { ScUndoFillTable } from "../../source/ui/undo/undoblk.fill-tab";
import { FillViewTabs } from "../../source/ui/view/viewfun2.fill-tab";
import { ScUndoCut } from "../../source/ui/undo/undoblk.cut";
import { ScUndoEnterMatrix } from "../../source/ui/undo/undoblk.matrix";
import { ScUndoAutoOutline, ScUndoDBData, ScUndoOutline } from "../../source/ui/undo/undodat";
import {
  ScUndoShowHideTab,
  ScUndoInsertTables,
  ScUndoLayoutRTL,
  ScUndoRenameTab,
  ScUndoTabColor,
  ScUndoPrintRange,
  ScUndoTabProtect,
} from "../../source/ui/undo/undotab";
import { ScUndoAddRangeData, ScUndoAllRangeNames } from "../../source/ui/undo/undorangename";
import {
  ScUndoIndent,
  ScUndoPaste,
  ScUndoRemoveMerge,
  ScUndoSelectionStyle,
} from "../../source/ui/undo/undoblk";
import { ScUndoTabOp } from "../../source/ui/undo/undoblk.table-op";
import { ScUndoWidthOrHeight } from "../../source/ui/undo/undoblk2";
import { ScUndoCursorAttr, ScUndoPageBreak, ScUndoRangeNames } from "../../source/ui/undo/undocell";
import {
  ScUndoSelectionAttr,
  ScUndoDeleteContents,
  ScUndoMerge,
} from "../../source/ui/undo/undoblk3";
import { ScUndoEnterData, ScUndoSetCell } from "../../source/ui/inc/undocell";

/** Reconciles source model,active sheet and input after history. @param this - Browser view owner. @param redo - Direction. @returns Changed. */
export function History(this: CalcViewController, redo: boolean): boolean {
  const manager = this.shell.GetUndoManager(),
    action = redo ? manager.GetRedoAction() : manager.GetUndoAction();
  let cursorAction = action;
  while (cursorAction instanceof SfxListUndoAction)
    cursorAction = cursorAction.GetUndoAction(redo ? cursorAction.GetActionCount() - 1 : 0);
  const structuralAction =
    cursorAction instanceof ScUndoMakeScenario ||
    cursorAction instanceof ScUndoDeleteTab ||
    cursorAction instanceof ScUndoCopyTab ||
    cursorAction instanceof ScUndoInsertTables
      ? cursorAction
      : undefined;
  const restoreView = structuralAction
    ? /** Rebinds the selected sheet before command state observes the new sheet positions. @returns Nothing. */
      () => structuralAction.RestoreView(this.GetViewShell(), redo)
    : undefined;
  if (!(redo ? this.shell.Redo(restoreView) : this.shell.Undo(restoreView))) return false;
  this.inputHandler.SetMode(ScInputMode.SC_INPUT_NONE);
  this.inputHandler.ResetInputState();
  if (cursorAction instanceof ScUndoDataForm || cursorAction instanceof ScUndoConsolidate) {
    if (cursorAction instanceof ScUndoDataForm) cursorAction.RestoreView(this.GetViewShell(), redo);
    else cursorAction.RestoreView(this.GetViewShell());
    this.SyncSheetView();
    return true;
  }
  if (cursorAction instanceof ScUndoSubTotals || cursorAction instanceof ScUndoRepeatDB) {
    cursorAction.RestoreView(this.GetViewShell(), redo);
    this.SyncSheetView();
    return true;
  }
  if (cursorAction instanceof ScUndoDragDrop) {
    cursorAction.RestoreView(this.GetViewShell(), redo);
    this.SyncSheetView();
    return true;
  }
  if (cursorAction instanceof ScUndoStructuralCells) {
    cursorAction.RestoreView(this.GetViewShell(), redo);
    this.SyncSheetView();
    return true;
  }
  if (cursorAction instanceof ScUndoLayoutRTL) cursorAction.RestoreView(this.GetViewShell());
  if (cursorAction instanceof ScUndoUseScenario) cursorAction.RestoreView(this.GetViewShell());
  if (cursorAction instanceof ScUndoCopyQuery) cursorAction.RestoreView(this.GetViewShell(), redo);
  if (cursorAction instanceof ScUndoOutline || cursorAction instanceof ScUndoAutoOutline)
    cursorAction.RestoreView(this.GetViewShell(), redo);
  if (cursorAction instanceof UndoFormulaToValue || cursorAction instanceof ScUndoRefConversion)
    cursorAction.RestoreView(this.GetViewShell());
  if (
    cursorAction instanceof UndoSort ||
    cursorAction instanceof ScUndoAutoFill ||
    cursorAction instanceof ScUndoTabOp ||
    cursorAction instanceof ScUndoCut ||
    cursorAction instanceof ScUndoFillTable ||
    cursorAction instanceof ScUndoPaste
  ) {
    cursorAction.RestoreView(this.GetViewShell());
    this.SyncSheetView();
    return true;
  }
  if (cursorAction instanceof ScUndoMerge || cursorAction instanceof ScUndoRemoveMerge) {
    const tab = this.viewData.GetTabNumber();
    const { aStart } = cursorAction.getAffectedRange(tab);
    this.SelectTab(aStart.Tab());
    if (cursorAction instanceof ScUndoMerge) {
      this.Select(aStart.Col(), aStart.Row());
      this.viewData.GetMarkData().assign(cursorAction.GetMarkData(tab));
    }
    this.SyncSheetView();
    return true;
  }
  if (
    cursorAction instanceof UndoSetCells ||
    cursorAction instanceof ScUndoWidthOrHeight ||
    cursorAction instanceof ScUndoShowHideTab ||
    cursorAction instanceof ScUndoRenameTab ||
    cursorAction instanceof ScUndoTabColor ||
    cursorAction instanceof ScUndoTabProtect ||
    cursorAction instanceof ScUndoPrintRange ||
    cursorAction instanceof ScUndoModifyStyle ||
    cursorAction instanceof ScUndoRangeNames ||
    cursorAction instanceof ScUndoAddRangeData ||
    cursorAction instanceof ScUndoAllRangeNames ||
    cursorAction instanceof ScUndoDBData ||
    cursorAction instanceof ScUndoAutoFilter ||
    cursorAction instanceof ScUndoQuery ||
    cursorAction instanceof ScUndoCopyQuery ||
    cursorAction instanceof ScUndoUseScenario ||
    cursorAction instanceof ScUndoMakeScenario ||
    cursorAction instanceof ScUndoDeleteTab ||
    cursorAction instanceof ScUndoCopyTab ||
    cursorAction instanceof ScUndoInsertTables ||
    cursorAction instanceof ScUndoLayoutRTL ||
    cursorAction instanceof ScUndoOutline ||
    cursorAction instanceof ScUndoAutoOutline ||
    cursorAction instanceof ScUndoEnterMatrix ||
    cursorAction instanceof ScUndoRemoveAreaLink ||
    cursorAction instanceof ScUndoRemoveLink ||
    cursorAction instanceof ScUndoRefreshLink ||
    cursorAction instanceof ScUndoInsertAreaLink ||
    cursorAction instanceof ScUndoUpdateAreaLink ||
    cursorAction instanceof UndoFormulaToValue ||
    cursorAction instanceof ScUndoRefConversion
  ) {
    if (cursorAction instanceof ScUndoWidthOrHeight) {
      this["addressText"] = PositionText.call(this);
      this["Changed"]();
    } else this.SyncSheetView();
    return true;
  }
  const position =
    cursorAction instanceof ScUndoSetCell ||
    cursorAction instanceof ScUndoEnterData ||
    cursorAction instanceof ScUndoCursorAttr ||
    cursorAction instanceof ScUndoPageBreak ||
    cursorAction instanceof ScUndoIndent ||
    cursorAction instanceof ScUndoSelectionAttr ||
    cursorAction instanceof ScUndoSelectionStyle ||
    cursorAction instanceof ScUndoDeleteContents
      ? cursorAction.getAffectedRange().aStart
      : new ScAddress(
          0,
          0,
          Math.min(this.viewData.GetTabNumber(), this.shell.GetDocument().GetTableCount() - 1),
        );
  this.SelectTab(position.Tab());
  this.Select(position.Col(), position.Row());
  if (
    cursorAction instanceof ScUndoIndent ||
    cursorAction instanceof ScUndoSelectionAttr ||
    cursorAction instanceof ScUndoSelectionStyle ||
    cursorAction instanceof ScUndoDeleteContents
  ) {
    this.viewData.GetMarkData().assign(cursorAction.GetMarkData());
    this["Changed"]();
  }
  return true;
}

/** Queries or repeats native history actions on the active Calc view. @param controller - Active workbook. @param execute - Runs the stored actions if true. @returns Whether this action can repeat. */
export function RepeatUndoAction(controller: CalcViewController, execute = false): boolean {
  const action = controller.shell.GetUndoManager().GetRepeatAction();
  const entries =
    action instanceof SfxListUndoAction
      ? Array.from(
          { length: action.GetActionCount() },
          /** Reads the original action order. @param _entry - List position. @param index - Source action index. @returns Stored action. */
          (_entry, index) => action.GetUndoAction(index),
        )
      : [action];
  const view = controller.GetViewShell();
  if (
    !entries.length ||
    !entries.every(
      /** Admits native repeatable actions on this view. @param entry - Stored action. @returns Whether repeatable. */ (
        entry,
      ) =>
        entry instanceof ScUndoRefConversion ||
        entry instanceof ScUndoRemoveBreaks ||
        entry instanceof ScUndoPrintZoom ||
        entry instanceof ScUndoPageBreak ||
        entry instanceof ScUndoLayoutRTL ||
        entry instanceof ScUndoAutoFill ||
        entry instanceof ScUndoFillTable ||
        entry instanceof ScUndoDataForm ||
        (entry instanceof ScUndoStructuralCells &&
          CanExecuteStructuralCellCommand(view, entry.command)),
    )
  )
    return false;
  if (execute)
    for (const entry of entries) {
      if (entry instanceof ScUndoStructuralCells) {
        if (ExecuteStructuralCellCommand(view, controller.shell, entry.command))
          controller.SyncSheetView();
      } else if (entry instanceof ScUndoFillTable) {
        if (FillViewTabs(view, controller.shell, entry.options)) controller.SyncSheetView();
      } else if (entry instanceof ScUndoRefConversion) controller.ToggleRelative();
      else if (
        entry instanceof ScUndoLayoutRTL ||
        entry instanceof ScUndoAutoFill ||
        entry instanceof ScUndoRemoveBreaks ||
        entry instanceof ScUndoPrintZoom ||
        entry instanceof ScUndoPageBreak
      )
        entry.Repeat(view);
    }
  return true;
}
