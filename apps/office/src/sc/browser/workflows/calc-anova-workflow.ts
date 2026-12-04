/** @fileoverview Browser lifecycle for the original Calc Analysis of Variance child window. */
import type { SfxSlotDefinition } from "../../../sfx2/source/control/msg";
import {
  anovaTitle,
  ScAnalysisOfVarianceDialog,
  SID_ANALYSIS_OF_VARIANCE_DIALOG,
} from "../../source/ui/StatisticsDialogs/AnalysisOfVarianceDialog";
import { CalcStatisticsInputOutputWorkflow } from "./calc-statistics-input-output-workflow";
import type { CalcViewController } from "../controller/calc-view-controller";

/** Owns the original native Analysis of Variance request. */
export class CalcAnovaWorkflow extends CalcStatisticsInputOutputWorkflow<ScAnalysisOfVarianceDialog> {
  /** Binds the native Analysis of Variance draft factory. @param controller - Active Calc view. @param canOpen - Shared dialog admission. @returns Workflow. */
  constructor(controller: CalcViewController, canOpen: () => boolean) {
    super(controller, canOpen, ScAnalysisOfVarianceDialog);
  }
}

/** Registers the original Analysis of Variance slot and state. @returns Source Calc sheet slot. */
export function createCalcAnovaSlot(): SfxSlotDefinition<{
  readonly anova: CalcAnovaWorkflow;
}> {
  return {
    commandUrl: ".uno:AnalysisOfVarianceDialog",
    slotId: SID_ANALYSIS_OF_VARIANCE_DIALOG,
    label: anovaTitle,
    /** Binds UI availability to the original worksheet block. @param target - Sheet workflows. @returns Slot state. */
    getState: (target) => ({ enabled: target.anova.CanOpen() }),
    /** Toggles the source modeless window. @param target - Sheet workflows. @returns Completion. */
    execute: (target) => target.anova.Open(),
  };
}
