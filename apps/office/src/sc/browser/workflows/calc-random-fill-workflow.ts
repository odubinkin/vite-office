/** @fileoverview Browser lifecycle of the native Calc fill-random-numbers child window. */
import type { SfxSlotDefinition } from "../../../sfx2/source/control/msg";
import { SfxDialogController } from "../../../sfx2/source/dialog/basedlgs";
import {
  CanFillRandomNumbers,
  ScRandomNumberGeneratorDialog,
  SID_RANDOM_NUMBER_GENERATOR_DIALOG,
} from "../../source/ui/StatisticsDialogs/RandomNumberGeneratorDialog";
import type { CalcViewController } from "../controller/calc-view-controller";

/** Owns the original generator's modeless request and separate Apply action. */
export class CalcRandomFillWorkflow {
  readonly dialogs = new SfxDialogController<ScRandomNumberGeneratorDialog, true>();

  /** Connects the original child window to its active workbook. @param controller - Source view. @param canOpen - Shared child-window admission. @returns Workflow. */
  constructor(
    private readonly controller: CalcViewController,
    private readonly canOpen: () => boolean,
  ) {}

  /** Allows closing the original open child or opening it for an editable block. @returns Whether the native command is enabled. */
  CanOpen(): boolean {
    return (
      !!this.dialogs.GetSnapshot() ||
      (this.canOpen() && CanFillRandomNumbers(this.controller.viewData))
    );
  }

  /** Toggles the original modeless child window. @returns Whether the slot was handled. */
  async Open(): Promise<boolean> {
    if (this.Close()) return true;
    if (!this.CanOpen() || !this.controller.Commit()) return false;
    await this.dialogs.Request(new ScRandomNumberGeneratorDialog(this.controller.viewData));
    return true;
  }

  /** Runs the native generator, leaving the original child open for Apply. @param id - Current modeless request. @param close - Whether this was OK. @returns Whether values were written. */
  Generate(id: number, close: boolean): boolean {
    const active = this.dialogs.GetSnapshot();
    if (active?.id !== id || !active.request.GenerateNumbers(this.controller.shell)) return false;
    if (close) this.dialogs.Complete(id, true);
    this.controller.SyncSheetView();
    return true;
  }

  /** Closes the current modeless child without applying it. @returns Whether a child was closed. */
  Close(): boolean {
    const active = this.dialogs.GetSnapshot();
    return active ? this.dialogs.Cancel(active.id) : false;
  }
}

/** Installs the original random fill slot. @returns Sheet command definition. */
export function createCalcRandomFillSlot(): SfxSlotDefinition<{
  readonly randomFill: CalcRandomFillWorkflow;
}> {
  return {
    commandUrl: ".uno:RandomNumberGeneratorDialog",
    slotId: SID_RANDOM_NUMBER_GENERATOR_DIALOG,
    label: "Fill Random Number",
    /** Reads native block state and the current child window. @param target - Active worksheet workflow. @returns Slot state. */
    getState: (target) => ({ enabled: target.randomFill.CanOpen() }),
    /** Toggles the original child window. @param target - Active worksheet workflow. @returns Completion. */
    execute: (target) => target.randomFill.Open(),
  };
}
