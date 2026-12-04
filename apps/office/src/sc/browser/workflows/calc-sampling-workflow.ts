/** @fileoverview Browser lifecycle for the original Calc Sampling child window. */
import type { SfxSlotDefinition } from "../../../sfx2/source/control/msg";
import { SfxDialogController } from "../../../sfx2/source/dialog/basedlgs";
import {
  CanSample,
  ScSamplingDialog,
  SID_SAMPLING_DIALOG,
} from "../../source/ui/StatisticsDialogs/SamplingDialog";
import type { CalcViewController } from "../controller/calc-view-controller";

/** Owns the original native Sampling request. */
export class CalcSamplingWorkflow {
  readonly dialogs = new SfxDialogController<ScSamplingDialog, true>();

  /** Connects the dialog and live workbook. @param controller - Source Calc view. @param canOpen - Shared dialog admission. @returns Workflow. */
  constructor(
    private readonly controller: CalcViewController,
    private readonly canOpen: () => boolean,
  ) {}

  /** Tests the editable native block or toggles an active child. @returns Whether the original slot can execute. */
  CanOpen(): boolean {
    return !!this.dialogs.GetSnapshot() || (this.canOpen() && CanSample(this.controller.viewData));
  }

  /** Toggles the native modeless child window. @returns Whether it was handled. */
  async Open(): Promise<boolean> {
    if (this.Close()) return true;
    if (!this.CanOpen() || !this.controller.Commit()) return false;
    await this.dialogs.Request(new ScSamplingDialog(this.controller.viewData));
    return true;
  }

  /** Applies the original values and closes on the native OK response. @param id - Current child request. @returns Whether the request was accepted. */
  Sample(id: number): boolean {
    const active = this.dialogs.GetSnapshot();
    if (active?.id !== id || !active.request.PerformSampling(this.controller.shell)) return false;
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

/** Registers the original Sampling slot and state. @returns Source Calc sheet slot. */
export function createCalcSamplingSlot(): SfxSlotDefinition<{
  readonly sampling: CalcSamplingWorkflow;
}> {
  return {
    commandUrl: ".uno:SamplingDialog",
    slotId: SID_SAMPLING_DIALOG,
    label: "Sampling",
    /** Binds UI availability to the original worksheet block. @param target - Sheet workflows. @returns Slot state. */
    getState: (target) => ({ enabled: target.sampling.CanOpen() }),
    /** Toggles the source modeless window. @param target - Sheet workflows. @returns Completion. */
    execute: (target) => target.sampling.Open(),
  };
}
