/** @fileoverview Modeless original Calc Correlation and Covariance command registration. */
import type { SfxSlotDefinition } from "../../../sfx2/source/control/msg";
import {
  correlationTitle,
  ScCorrelationDialog,
  SID_CORRELATION_DIALOG,
} from "../../source/ui/StatisticsDialogs/CorrelationDialog";
import {
  covarianceTitle,
  ScCovarianceDialog,
  SID_COVARIANCE_DIALOG,
} from "../../source/ui/StatisticsDialogs/CovarianceDialog";
import type { CalcViewController } from "../controller/calc-view-controller";
import { CalcStatisticsInputOutputWorkflow } from "./calc-statistics-input-output-workflow";

/** Owns the two registered comparison windows and their original titles. */
export class CalcMatrixComparisonWorkflows {
  readonly correlation: CalcStatisticsInputOutputWorkflow<ScCorrelationDialog>;
  readonly covariance: CalcStatisticsInputOutputWorkflow<ScCovarianceDialog>;

  /** Binds each original source dialog to the current view. @param controller - Active Calc view. @param canOpen - Shared modeless dialog admission. @returns Workflow pair. */
  constructor(controller: CalcViewController, canOpen: () => boolean) {
    this.correlation = new CalcStatisticsInputOutputWorkflow(
      controller,
      canOpen,
      ScCorrelationDialog,
    );
    this.covariance = new CalcStatisticsInputOutputWorkflow(
      controller,
      canOpen,
      ScCovarianceDialog,
    );
  }

  /** Determines whether one of the source comparison children is active. @returns Active state. */
  IsOpen(): boolean {
    return !!(this.correlation.dialogs.GetSnapshot() || this.covariance.dialogs.GetSnapshot());
  }

  /** Releases either original comparison request. @returns Nothing. */
  Close(): void {
    this.correlation.Close();
    this.covariance.Close();
  }
}

const comparisonSlots = [
  ["correlation", ".uno:CorrelationDialog", SID_CORRELATION_DIALOG, correlationTitle],
  ["covariance", ".uno:CovarianceDialog", SID_COVARIANCE_DIALOG, covarianceTitle],
] as const;

/** Registers the original worksheet comparison slots. @returns Original slot definitions. */
export function createCalcMatrixComparisonSlots(): SfxSlotDefinition<{
  readonly matrixComparison: CalcMatrixComparisonWorkflows;
}>[] {
  return comparisonSlots.map(
    /** Projects the original modeless slot and simple-range admission. @param definition - Source identity and label. @returns Active worksheet slot. */
    ([key, commandUrl, slotId, label]) => ({
      commandUrl,
      slotId,
      label,
      /** Reads native availability. @param target - Sheet workflows. @returns Slot state. */
      getState: (target) => ({ enabled: target.matrixComparison[key].CanOpen() }),
      /** Toggles the original child. @param target - Sheet workflows. @returns Dispatch completion. */
      execute: (target) => target.matrixComparison[key].Open(),
    }),
  );
}
