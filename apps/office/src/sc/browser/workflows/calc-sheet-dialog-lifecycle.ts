/** @fileoverview Shared admission for the original worksheet dialogs and child windows. */
import type { CalcSheetWorkflows } from "./calc-sheet-workflows";

/** Reads live worksheet dialog and child-window ownership. @param workflows - Active Calc worksheet. @returns Whether one is open. */
export function HasOpenSheetDialog(workflows: CalcSheetWorkflows): boolean {
  return Boolean(
    workflows.controller.links.IsOpen() ||
    workflows.controller.zoom.dialogs.GetSnapshot() ||
    workflows.showChanges.IsOpen() ||
    workflows.changeComment.IsOpen() ||
    workflows.styleExample.dialogs.GetSnapshot() ||
    workflows.tabDialogs.GetSnapshot() ||
    workflows.dialogs.GetSnapshot() ||
    workflows.metricDialogs.GetSnapshot() ||
    workflows.printDialogs.GetSnapshot() ||
    workflows.cellFormat.IsOpenDialog() ||
    workflows.textCommands.IsOpen() ||
    workflows.pageStyles.pageStyleDialogs.GetSnapshot() ||
    workflows.pageStyles.headerFooterDialogs.GetSnapshot() ||
    workflows.namePasteDialogs.GetSnapshot() ||
    workflows.nameDialogs.GetSnapshot() ||
    workflows.databaseRanges.dialogs.GetSnapshot() ||
    workflows.labelRanges.dialogs.GetSnapshot() ||
    workflows.consolidation.dialogs.GetSnapshot() ||
    workflows.whatIf.tableOperation.dialogs.GetSnapshot() ||
    workflows.whatIf.goalSeek.dialogs.GetSnapshot() ||
    workflows.whatIf.goalSeek.questions.GetSnapshot() ||
    workflows.dataForm.dialogs.GetSnapshot() ||
    workflows.quickSort.IsOpen() ||
    workflows.duplicateRecords.dialogs.GetSnapshot() ||
    workflows.functionWizard.dialogs.GetSnapshot() ||
    workflows.validation.dialogs.GetSnapshot() ||
    workflows.autoFilter.dialogs.GetSnapshot() ||
    workflows.autoFilter.standard.GetSnapshot() ||
    workflows.clipboard.dialogs.GetSnapshot() ||
    workflows.fillSeriesDialogs.GetSnapshot() ||
    workflows.randomFill.dialogs.GetSnapshot() ||
    workflows.sampling.dialogs.GetSnapshot() ||
    workflows.descriptiveStatistics.dialogs.GetSnapshot() ||
    workflows.matrixComparison.IsOpen() ||
    workflows.seriesStatistics.IsOpen() ||
    workflows.anova.dialogs.GetSnapshot() ||
    workflows.chiSquare.dialogs.GetSnapshot() ||
    workflows.twoVariableStatistics.IsOpen() ||
    workflows.merge.dialogs.GetSnapshot() ||
    workflows.clearContents.dialogs.GetSnapshot() ||
    workflows.cellShift.dialogs.GetSnapshot() ||
    workflows.protection.IsOpen() ||
    workflows.options.dialogs.GetSnapshot() ||
    workflows.conditionals.IsOpen(),
  );
}

/** Closes the active statistical and series requests during worksheet teardown. @param workflows - Active worksheet dialogs. @returns Nothing. */
export function CloseStatisticalDialogs(workflows: CalcSheetWorkflows): void {
  workflows.randomFill.Close();
  workflows.sampling.Close();
  workflows.descriptiveStatistics.Close();
  workflows.matrixComparison.Close();
  workflows.seriesStatistics.Close();
  workflows.anova.Close();
  workflows.chiSquare.Close();
  workflows.twoVariableStatistics.Close();
  const fillSeries = workflows.fillSeriesDialogs.GetSnapshot();
  if (fillSeries) workflows.fillSeriesDialogs.Cancel(fillSeries.id);
}
