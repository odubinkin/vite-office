/** @fileoverview Shared native statistical child lifecycle for modeless input/output reports. */
import { SfxDialogController } from "../../../sfx2/source/dialog/basedlgs";
import {
  CanOpenStatisticsDialog,
  type ScStatisticsInputOutputDialog,
} from "../../source/ui/StatisticsDialogs/StatisticsInputOutputDialog";
import type { ScViewData } from "../../source/ui/view/viewdata";
import type { CalcViewController } from "../controller/calc-view-controller";

/** Owns a native statistical input/output child request. */
export class CalcStatisticsInputOutputWorkflow<
  Model extends Pick<ScStatisticsInputOutputDialog, "CalculateInputAndWriteToOutput">,
> {
  readonly dialogs = new SfxDialogController<Model, true>();

  /** Connects the dialog and live workbook. @param controller - Source Calc view. @param canOpen - Shared dialog admission. @param createModel - Original dialog constructor. @returns Workflow. */
  constructor(
    private readonly controller: CalcViewController,
    private readonly canOpen: () => boolean,
    private readonly createModel: new (view: ScViewData) => Model,
  ) {}

  /** Tests the simple native block or toggles an active child. @returns Whether the original slot can execute. */
  CanOpen(): boolean {
    return (
      !!this.dialogs.GetSnapshot() ||
      (this.canOpen() && CanOpenStatisticsDialog(this.controller.viewData))
    );
  }

  /** Toggles the native modeless child window. @returns Whether it was handled. */
  async Open(): Promise<boolean> {
    if (this.Close()) return true;
    if (!this.CanOpen() || !this.controller.Commit()) return false;
    await this.dialogs.Request(new this.createModel(this.controller.viewData));
    return true;
  }

  /** Applies the original values and closes on the native OK response. @param id - Current child request. @returns Whether the request was accepted. */
  Calculate(id: number): boolean {
    const active = this.dialogs.GetSnapshot();
    if (active?.id !== id || !active.request.CalculateInputAndWriteToOutput(this.controller.shell))
      return false;
    this.dialogs.Complete(id, true);
    this.controller.SyncSheetView();
    return true;
  }

  /** Cancels the current child without applying it. @returns Whether a dialog closed. */
  Close(): boolean {
    const active = this.dialogs.GetSnapshot();
    return active ? this.dialogs.Cancel(active.id) : false;
  }
}
