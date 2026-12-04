/** @fileoverview Modeless original Calc Exponential Smoothing and Moving Average command registration. */
import type { SfxSlotDefinition } from "../../../sfx2/source/control/msg";
import {
  exponentialSmoothingTitle,
  ScExponentialSmoothingDialog,
  SID_EXPONENTIAL_SMOOTHING_DIALOG,
} from "../../source/ui/StatisticsDialogs/ExponentialSmoothingDialog";
import {
  movingAverageTitle,
  ScMovingAverageDialog,
  SID_MOVING_AVERAGE_DIALOG,
} from "../../source/ui/StatisticsDialogs/MovingAverageDialog";
import type { CalcViewController } from "../controller/calc-view-controller";
import { CalcStatisticsInputOutputWorkflow } from "./calc-statistics-input-output-workflow";

/** Owns the two registered series windows and their original titles. */
export class CalcSeriesStatisticsWorkflows {
  readonly exponentialSmoothing: CalcStatisticsInputOutputWorkflow<ScExponentialSmoothingDialog>;
  readonly movingAverage: CalcStatisticsInputOutputWorkflow<ScMovingAverageDialog>;

  /** Binds each original source dialog to the current view. @param controller - Active Calc view. @param canOpen - Shared modeless dialog admission. @returns Workflow pair. */
  constructor(controller: CalcViewController, canOpen: () => boolean) {
    this.exponentialSmoothing = new CalcStatisticsInputOutputWorkflow(
      controller,
      canOpen,
      ScExponentialSmoothingDialog,
    );
    this.movingAverage = new CalcStatisticsInputOutputWorkflow(
      controller,
      canOpen,
      ScMovingAverageDialog,
    );
  }

  /** Determines whether one of the source series children is active. @returns Active state. */
  IsOpen(): boolean {
    return !!(
      this.exponentialSmoothing.dialogs.GetSnapshot() || this.movingAverage.dialogs.GetSnapshot()
    );
  }

  /** Releases either original series request. @returns Nothing. */
  Close(): void {
    this.exponentialSmoothing.Close();
    this.movingAverage.Close();
  }
}

const seriesSlots = [
  [
    "exponentialSmoothing",
    ".uno:ExponentialSmoothingDialog",
    SID_EXPONENTIAL_SMOOTHING_DIALOG,
    exponentialSmoothingTitle,
  ],
  ["movingAverage", ".uno:MovingAverageDialog", SID_MOVING_AVERAGE_DIALOG, movingAverageTitle],
] as const;

/** Registers the original worksheet series slots. @returns Original slot definitions. */
export function createCalcSeriesStatisticsSlots(): SfxSlotDefinition<{
  readonly seriesStatistics: CalcSeriesStatisticsWorkflows;
}>[] {
  return seriesSlots.map(
    /** Projects the original modeless slot and simple-range admission. @param definition - Source identity and label. @returns Active worksheet slot. */
    ([key, commandUrl, slotId, label]) => ({
      commandUrl,
      slotId,
      label,
      /** Reads native availability. @param target - Sheet workflows. @returns Slot state. */
      getState: (target) => ({ enabled: target.seriesStatistics[key].CanOpen() }),
      /** Toggles the original child. @param target - Sheet workflows. @returns Dispatch completion. */
      execute: (target) => target.seriesStatistics[key].Open(),
    }),
  );
}
