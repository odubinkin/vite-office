/** @fileoverview Browser lifetime for the original Calc what-if dialogs and Sfx slots. */
import type { SfxDispatcher } from "../../../sfx2/source/control/dispatch";
import type { CalcViewController } from "../controller/calc-view-controller";
import { CalcGoalSeekWorkflow, createCalcGoalSeekSlots } from "./calc-goal-seek-workflow";
import { CalcTableOpWorkflow, createCalcTableOpSlots } from "./calc-table-op-workflow";

/** Owns the two modeless calculation requests. */
export class CalcWhatIfWorkflows {
  readonly goalSeek: CalcGoalSeekWorkflow;
  readonly tableOperation: CalcTableOpWorkflow;

  /** Connects both source child windows to the same frame. @param controller - Calc workbook and view. @param dispatcher - Sfx dispatcher. @param canOpen - Shared sheet dialog admission. @returns Workflows. */
  constructor(controller: CalcViewController, dispatcher: SfxDispatcher, canOpen: () => boolean) {
    this.goalSeek = new CalcGoalSeekWorkflow(controller, dispatcher, canOpen);
    this.tableOperation = new CalcTableOpWorkflow(controller, dispatcher, canOpen);
  }

  /** Releases outstanding source dialogs with the sheet. @returns Nothing. */
  Close(): void {
    this.goalSeek.Close();
    this.tableOperation.Close();
  }
}

/** Registers the source dialogs and calculation requests on the sheet shell. @returns Native slots. */
export function createCalcWhatIfSlots() {
  return [...createCalcGoalSeekSlots(), ...createCalcTableOpSlots()];
}
