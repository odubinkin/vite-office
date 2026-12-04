/** @fileoverview Source Calc modeless Chi-Square Test command and worksheet block state. */
import type { SfxSlotDefinition } from "../../../sfx2/source/control/msg";
import {
  chiSquareTitle,
  ScChiSquareTestDialog,
  SID_CHI_SQUARE_TEST_DIALOG,
} from "../../source/ui/StatisticsDialogs/ChiSquareTestDialog";
import type { CalcViewController } from "../controller/calc-view-controller";
import { CalcStatisticsInputOutputWorkflow } from "./calc-statistics-input-output-workflow";

/** Owns the original independence test child request. */
export class CalcChiSquareWorkflow extends CalcStatisticsInputOutputWorkflow<ScChiSquareTestDialog> {
  /** Connects the original modal admission and document. @param controller - Worksheet controller. @param canOpen - Shared child-window admission. @returns Source workflow. */
  constructor(controller: CalcViewController, canOpen: () => boolean) {
    super(controller, canOpen, ScChiSquareTestDialog);
  }
}

/** Registers original edit and block state for the independence test. @returns Worksheet slot. */
export function createCalcChiSquareSlot(): SfxSlotDefinition<{
  readonly chiSquare: CalcChiSquareWorkflow;
}> {
  return {
    commandUrl: ".uno:ChiSquareTestDialog",
    slotId: SID_CHI_SQUARE_TEST_DIALOG,
    label: chiSquareTitle,
    /** Reads the native worksheet block availability. @param target - Calc workflows. @returns Slot state. */
    getState: (target) => ({ enabled: target.chiSquare.CanOpen() }),
    /** Toggles the original modeless child. @param target - Calc workflows. @returns Completion. */
    execute: (target) => target.chiSquare.Open(),
  };
}
