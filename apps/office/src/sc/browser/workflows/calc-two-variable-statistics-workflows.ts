/** @fileoverview Native paired t, F and Z test slot state and shared modeless child registration. */
import type { SfxSlotDefinition } from "../../../sfx2/source/control/msg";
import {
  fTestTitle,
  ScFTestDialog,
  SID_FTEST_DIALOG,
} from "../../source/ui/StatisticsDialogs/FTestDialog";
import {
  ScZTestDialog,
  SID_ZTEST_DIALOG,
  zTestTitle,
} from "../../source/ui/StatisticsDialogs/ZTestDialog";
import {
  ScTTestDialog,
  SID_TTEST_DIALOG,
  tTestTitle,
} from "../../source/ui/StatisticsDialogs/TTestDialog";
import type { ScStatisticsTwoVariableDialog } from "../../source/ui/StatisticsDialogs/StatisticsTwoVariableDialog";
import type { CalcViewController } from "../controller/calc-view-controller";
import { CalcStatisticsInputOutputWorkflow } from "./calc-statistics-input-output-workflow";

/** Source paired t, F and Z test workflow owners. */
export class CalcTwoVariableStatisticsWorkflows {
  readonly tTest: CalcStatisticsInputOutputWorkflow<ScStatisticsTwoVariableDialog>;
  readonly fTest: CalcStatisticsInputOutputWorkflow<ScStatisticsTwoVariableDialog>;
  readonly zTest: CalcStatisticsInputOutputWorkflow<ScStatisticsTwoVariableDialog>;

  /** Registers each child with the native data-dialog lifecycle. @param controller - Workbook controller. @param canOpen - Shared child-window admission. @returns Original statistics workflows. */
  constructor(controller: CalcViewController, canOpen: () => boolean) {
    this.tTest = new CalcStatisticsInputOutputWorkflow(controller, canOpen, ScTTestDialog);
    this.fTest = new CalcStatisticsInputOutputWorkflow(controller, canOpen, ScFTestDialog);
    this.zTest = new CalcStatisticsInputOutputWorkflow(controller, canOpen, ScZTestDialog);
  }

  /** Reads whether a source two-variable child is active. @returns Whether either request is open. */
  IsOpen(): boolean {
    return !!(
      this.tTest.dialogs.GetSnapshot() ||
      this.fTest.dialogs.GetSnapshot() ||
      this.zTest.dialogs.GetSnapshot()
    );
  }

  /** Closes the original children during worksheet teardown. @returns Nothing. */
  Close(): void {
    this.tTest.Close();
    this.fTest.Close();
    this.zTest.Close();
  }
}

/** Registers the original edit and block state for the native two-variable commands. @returns Sheet slots. */
export function createCalcTwoVariableStatisticsSlots(): readonly SfxSlotDefinition<{
  readonly twoVariableStatistics: CalcTwoVariableStatisticsWorkflows;
}>[] {
  return (
    [
      { key: "tTest", commandUrl: ".uno:TTestDialog", slotId: SID_TTEST_DIALOG, label: tTestTitle },
      { key: "fTest", commandUrl: ".uno:FTestDialog", slotId: SID_FTEST_DIALOG, label: fTestTitle },
      { key: "zTest", commandUrl: ".uno:ZTestDialog", slotId: SID_ZTEST_DIALOG, label: zTestTitle },
    ] as const
  ).map(
    /** Binds a source slot to its modeless child. @param entry - Source command. @returns Slot definition. */
    ({ key, ...slot }) => ({
      ...slot,
      /** Reads the original block availability. @param target - Active worksheet. @returns Command state. */
      getState: (target) => ({ enabled: target.twoVariableStatistics[key].CanOpen() }),
      /** Toggles the original modeless child. @param target - Active worksheet. @returns Command completion. */
      execute: (target) => target.twoVariableStatistics[key].Open(),
    }),
  );
}
