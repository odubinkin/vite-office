/** @fileoverview Browser lifecycle for the original Calculator Goal Seek Sfx child and result confirmation. */
import { SfxCallMode } from "../../../sfx2/source/control/bindings";
import type { SfxDispatcher } from "../../../sfx2/source/control/dispatch";
import type { SfxSlotDefinition } from "../../../sfx2/source/control/msg";
import { SfxRequest } from "../../../sfx2/source/control/request";
import { SfxDialogController } from "../../../sfx2/source/dialog/basedlgs";
import type { ScSolveItem } from "../../source/ui/app/uiitems.solve";
import { ScSolverDlg } from "../../source/ui/miscdlgs/solvrdlg";
import { GetSolveItem, SID_OPENDLG_SOLVE, SID_SOLVE } from "../../source/ui/view/cellsh1.solve";
import {
  EnterSolveValue,
  Solve,
  type ScSolveResult,
} from "../../source/ui/view/viewfun2.goal-seek";
import type { CalcViewController } from "../controller/calc-view-controller";

/** Owns the active source modeless child and its subsequent result question. */
export class CalcGoalSeekWorkflow {
  readonly dialogs = new SfxDialogController<ScSolverDlg, ScSolveItem>();
  readonly questions = new SfxDialogController<ScSolveResult, true>();

  /** Connects the original slots to the active frame. @param controller - Calc workbook and view. @param dispatcher - Native Sfx dispatcher. @param canOpen - Shared sheet dialog admission. @returns Workflow. */
  constructor(
    private readonly controller: CalcViewController,
    private readonly dispatcher: SfxDispatcher,
    private readonly canOpen: () => boolean,
  ) {}

  /** Checks native sheet dialog availability or toggles the active child. @returns Whether Goal Seek can open. */
  CanOpen(): boolean {
    return Boolean(this.dialogs.GetSnapshot()) || this.canOpen();
  }

  /** Opens the source reference child and dispatches the completed native item. @returns Whether the slot handled the request. */
  async Open(): Promise<boolean> {
    if (this.CloseDialog()) return true;
    if (!this.CanOpen() || !this.controller.Commit()) return false;
    const model = new ScSolverDlg(this.controller.viewData);
    const result = await this.dialogs.Request(model);
    if (result.kind === "accepted" && this.controller.shell.GetDocument() === model.document)
      this.dispatcher.ExecuteRequest(
        new SfxRequest(SID_SOLVE, [result.result], SfxCallMode.SLOT | SfxCallMode.RECORD),
      );
    return true;
  }

  /** Executes the actual typed solve slot and asks before entering the result. @param request - Typed Sfx request. @returns Whether handled. */
  async Execute(request: SfxRequest): Promise<boolean> {
    const item = GetSolveItem(request);
    if (!item || this.questions.GetSnapshot()) return false;
    const result = Solve(this.controller.GetViewShell(), item.GetData());
    if (result) {
      const response = await this.questions.Request(result);
      if (response.kind === "accepted" && EnterSolveValue(this.controller.shell, result))
        this.controller.SyncSheetView();
    }
    request.Done();
    return true;
  }

  /** Releases an open source reference child. @returns Whether cancelled. */
  private CloseDialog(): boolean {
    const active = this.dialogs.GetSnapshot();
    return active ? this.dialogs.Cancel(active.id) : false;
  }

  /** Releases both native dialog lifetimes when the worksheet closes. @returns Nothing. */
  Close(): void {
    this.CloseDialog();
    const active = this.questions.GetSnapshot();
    if (active) this.questions.Cancel(active.id);
  }
}

/** Calc sheet shell dependency of the original slots. */
type GoalSeekTarget = { readonly whatIf: { readonly goalSeek: CalcGoalSeekWorkflow } };

/** Registers the original command URL and typed execution slot. @returns Goal Seek command definitions. */
export function createCalcGoalSeekSlots(): readonly SfxSlotDefinition<GoalSeekTarget>[] {
  return [
    {
      commandUrl: ".uno:GoalSeekDialog",
      slotId: SID_OPENDLG_SOLVE,
      label: "Goal Seek",
      /** Reads the native dialog state. @param target - Active worksheet shell. @returns Command state. */
      getState: (target) => ({ enabled: target.whatIf.goalSeek.CanOpen() }),
      /** Opens or closes the modeless child. @param target - Active sheet. @param request - Sfx request. @returns Command completion. */
      execute: (target, request) => !request.GetArgs().length && target.whatIf.goalSeek.Open(),
    },
    {
      commandUrl: ".uno:GoalSeek",
      slotId: SID_SOLVE,
      label: "Goal Seek",
      /** Runs the original typed solve request. @param target - Active sheet. @param request - Sfx request. @returns Command completion. */
      execute: (target, request) => target.whatIf.goalSeek.Execute(request),
    },
  ];
}
