/** @fileoverview Browser ownership of original Calc Subtotals requests and confirmations. */
import type { SfxSlotDefinition } from "../../../sfx2/source/control/msg";
import type { SfxRequest } from "../../../sfx2/source/control/request";
import { SfxDialogController } from "../../../sfx2/source/dialog/basedlgs";
import type { ScSortParam } from "../../source/core/data/sortparam";
import type { ScSubTotalParam } from "../../source/core/data/subtotalparam";
import { ScSubTotalItem } from "../../source/ui/app/uiitems.subtotals";
import { ScSubTotalDlg } from "../../source/ui/dbgui/subtdlg";
import { SubTotalsOperation } from "../../source/ui/operation/SubTotalsOperation";
import {
  CanSubTotal,
  GetSubTotalData,
  SID_SUBTOTALS,
} from "../../source/ui/view/cellsh1.subtotals";
import type { ScViewFunc } from "../../source/ui/view/viewfunc";
import type { CalcViewController } from "../controller/calc-view-controller";

/** Native tab dialog or the question about additional data in a result row. */
type ScSubTotalRequest =
  { readonly kind: "dialog"; readonly model: ScSubTotalDlg } | { readonly kind: "confirm" };

/** Routes original descriptor-based Subtotals execution and active sort regeneration. */
export class CalcSubTotalsWorkflow {
  readonly dialogs = new SfxDialogController<ScSubTotalRequest, ScSubTotalItem | true>();

  /** Connects the live worksheet and its shared modal admission. @param controller - Calc view owner. @param canOpen - Shared worksheet dialog guard. @returns Workflow. */
  constructor(
    private readonly controller: CalcViewController,
    private readonly canOpen: () => boolean,
  ) {}

  /** Checks the original Subtotals sheet selection before opening a dialog. @returns Whether the command is enabled. */
  CanOpen(): boolean {
    return this.canOpen() && CanSubTotal(this.controller.viewData);
  }

  /** Opens the native tab pages or executes the original typed request. @param request - Original Sfx request. @returns Whether the action completed. */
  async Execute(request: SfxRequest): Promise<boolean> {
    if (!this.CanOpen() || !this.controller.Commit()) return false;
    const { controller } = this;
    const view = controller.GetViewShell();
    const { shell } = controller;
    const doc = shell.GetDocument();
    const arg = request.GetArgs().find(
      /** Finds the original subtotal descriptor item. @param item - Sfx argument. @returns Matching native item. */
      (item): item is ScSubTotalItem => item instanceof ScSubTotalItem,
    );
    if (request.GetArgs().length && !arg) return false;
    let result = arg;
    if (!result) {
      const param = GetSubTotalData(view);
      controller.SyncSheetView();
      const chosen = await this.dialogs.Request({
        kind: "dialog",
        model: new ScSubTotalDlg(
          new ScSubTotalItem(controller.viewData, param),
          shell.GetAppOptions().GetUserList(),
        ),
      });
      if (doc !== shell.GetDocument() || view !== controller.GetViewShell()) return false;
      if (chosen.kind !== "accepted" || !(chosen.result instanceof ScSubTotalItem)) return false;
      result = chosen.result;
    }
    const applied = await this.Apply(view, result.GetSubTotalData());
    if (applied) request.Done();
    return applied;
  }

  /** Runs the grouped operation, including the original outside-range data confirmation. @param view - Source sheet view. @param param - Original subtotal arguments. @param sort - Sort causing subtotal regeneration, if any. @returns Whether worksheet data changed. */
  async Apply(view: ScViewFunc, param: ScSubTotalParam, sort?: ScSortParam): Promise<boolean> {
    const { controller } = this;
    const { shell } = controller;
    const tab = view.GetViewData().CurrentTabForData();
    const operation = new SubTotalsOperation(shell, tab, param, sort);
    if (operation.NeedsRemoveConfirmation() && !(await this.ConfirmRemoval(view))) return false;
    const output = operation.Run();
    if (!output) return false;
    view.MarkRange(output, false);
    controller.SyncSheetView();
    return true;
  }

  /** Requests the original confirmation and verifies the active worksheet still owns it. @param view - Source worksheet view. @returns Whether the original row removal was accepted. */
  async ConfirmRemoval(view: ScViewFunc): Promise<boolean> {
    const { controller } = this;
    const doc = controller.shell.GetDocument();
    const answer = await this.dialogs.Request({ kind: "confirm" });
    return (
      answer.kind === "accepted" &&
      answer.result === true &&
      doc === controller.shell.GetDocument() &&
      view === controller.GetViewShell()
    );
  }

  /** Cancels any open subtotal dialogue on worksheet close. @returns Nothing. */
  Close(): void {
    const active = this.dialogs.GetSnapshot();
    if (active) this.dialogs.Cancel(active.id);
  }
}

/** Command-mapped original Data Subtotals slot. @returns Worksheet dispatch definition. */
export function createCalcSubTotalSlot(): SfxSlotDefinition<{
  readonly subtotals: CalcSubTotalsWorkflow;
}> {
  return {
    commandUrl: ".uno:DataSubTotals",
    slotId: SID_SUBTOTALS,
    label: "Subtotals",
    /** Reads native command admission. @param target - Current worksheet. @returns Slot state. */
    getState: (target) => ({ enabled: target.subtotals.CanOpen() }),
    /** Applies the original Sfx request. @param target - Current worksheet. @param request - Slot request. @returns Completion. */
    execute: (target, request) => target.subtotals.Execute(request),
  };
}
