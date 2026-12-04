/** @fileoverview Browser lifecycle for the original Calc Descriptive Statistics child window. */
import type { SfxSlotDefinition } from "../../../sfx2/source/control/msg";
import {
  descriptiveStatisticsTitle,
  ScDescriptiveStatisticsDialog,
  SID_DESCRIPTIVE_STATISTICS_DIALOG,
} from "../../source/ui/StatisticsDialogs/DescriptiveStatisticsDialog";
import { CalcStatisticsInputOutputWorkflow } from "./calc-statistics-input-output-workflow";
import type { CalcViewController } from "../controller/calc-view-controller";

/** Owns the original native Descriptive Statistics request. */
export class CalcDescriptiveStatisticsWorkflow extends CalcStatisticsInputOutputWorkflow<ScDescriptiveStatisticsDialog> {
  /** Binds the native Descriptive Statistics draft factory. @param controller - Active Calc view. @param canOpen - Shared dialog admission. @returns Workflow. */
  constructor(controller: CalcViewController, canOpen: () => boolean) {
    super(controller, canOpen, ScDescriptiveStatisticsDialog);
  }
}

/** Registers the original Descriptive Statistics slot and state. @returns Source Calc sheet slot. */
export function createCalcDescriptiveStatisticsSlot(): SfxSlotDefinition<{
  readonly descriptiveStatistics: CalcDescriptiveStatisticsWorkflow;
}> {
  return {
    commandUrl: ".uno:DescriptiveStatisticsDialog",
    slotId: SID_DESCRIPTIVE_STATISTICS_DIALOG,
    label: descriptiveStatisticsTitle,
    /** Binds UI availability to the original worksheet block. @param target - Sheet workflows. @returns Slot state. */
    getState: (target) => ({ enabled: target.descriptiveStatistics.CanOpen() }),
    /** Toggles the source modeless window. @param target - Sheet workflows. @returns Completion. */
    execute: (target) => target.descriptiveStatistics.Open(),
  };
}
