/** @fileoverview React subscription to the existing Calc and Sfx dialog stores. */
import { useSyncExternalStore } from "react";
import type { CalcSheetWorkflows } from "../workflows/calc-sheet-workflows";

/** Subscribes to a native dialog owner for the workspace's inert and reference state. @param dialog - Original request owner. @returns Active request. */
export function useCalcDialog<Snapshot>(dialog: {
  Subscribe: (notify: () => void) => () => void;
  GetSnapshot: () => Snapshot;
}) {
  return useSyncExternalStore(dialog.Subscribe, dialog.GetSnapshot, dialog.GetSnapshot);
}

/** Subscribes to the Calc edit dialogs for the workbench inert state. @param workflows - Active sheet workflow owner. @returns Current secondary modal, if any. */
export function useCalcSecondaryDialogs(workflows: CalcSheetWorkflows) {
  const character = useCalcDialog(workflows.cellFormat.characterDialog.dialogs);
  const hyperlink = useCalcDialog(workflows.textCommands.hyperlinks.dialogs);
  const characterMap = useCalcDialog(workflows.textCommands.characterMap.dialogs);
  const cellShift = useCalcDialog(workflows.cellShift.dialogs);
  const fillSeries = useCalcDialog(workflows.fillSeriesDialogs);
  const links = useCalcDialog(workflows.controller.links.dialogs);
  const externalData = useCalcDialog(workflows.controller.links.externalData.dialogs);
  const dataForm = useCalcDialog(workflows.dataForm.dialogs);
  const subtotals = useCalcDialog(workflows.subtotals.dialogs);
  const quickSort = useCalcDialog(workflows.quickSort.dialogs);
  const duplicateRecords = useCalcDialog(workflows.duplicateRecords.dialogs);
  return (
    character ??
    hyperlink ??
    characterMap ??
    cellShift ??
    fillSeries ??
    links ??
    externalData ??
    dataForm ??
    duplicateRecords ??
    quickSort ??
    subtotals
  );
}

/** Subscribes to native modeless requests and identifies the grid reference owner. @param workflows - Original Calc dialog owners. @returns Individual requests and the active reference owner. */
export function useCalcReferenceDialogs(workflows: CalcSheetWorkflows) {
  const printDialog = useCalcDialog(workflows.printDialogs);
  const condEditor = useCalcDialog(workflows.conditionals.editors);
  const nameDialog = useCalcDialog(workflows.nameDialogs);
  const nameManager = useCalcDialog(workflows.nameManagerDialogs);
  const databaseDialog = useCalcDialog(workflows.databaseRanges.dialogs);
  const labelRanges = useCalcDialog(workflows.labelRanges.dialogs);
  const consolidation = useCalcDialog(workflows.consolidation.dialogs);
  const tableOperation = useCalcDialog(workflows.whatIf.tableOperation.dialogs);
  const goalSeek = useCalcDialog(workflows.whatIf.goalSeek.dialogs);
  const goalSeekQuestion = useCalcDialog(workflows.whatIf.goalSeek.questions);
  const randomFill = useCalcDialog(workflows.randomFill.dialogs);
  const sampling = useCalcDialog(workflows.sampling.dialogs);
  const descriptiveStatistics = useCalcDialog(workflows.descriptiveStatistics.dialogs);
  const correlation = useCalcDialog(workflows.matrixComparison.correlation.dialogs);
  const covariance = useCalcDialog(workflows.matrixComparison.covariance.dialogs);
  const movingAverage = useCalcDialog(workflows.seriesStatistics.movingAverage.dialogs);
  const exponentialSmoothing = useCalcDialog(
    workflows.seriesStatistics.exponentialSmoothing.dialogs,
  );
  const anova = useCalcDialog(workflows.anova.dialogs);
  const chiSquare = useCalcDialog(workflows.chiSquare.dialogs);
  const tTest = useCalcDialog(workflows.twoVariableStatistics.tTest.dialogs);
  const fTest = useCalcDialog(workflows.twoVariableStatistics.fTest.dialogs);
  const zTest = useCalcDialog(workflows.twoVariableStatistics.zTest.dialogs);
  const changeDialog = useCalcDialog(workflows.showChanges.dialogs);
  const validity = useCalcDialog(workflows.validation.dialogs);
  const filterDialog = useCalcDialog(workflows.autoFilter.standard);
  const functionDialog = useCalcDialog(workflows.functionWizard.dialogs);
  const referenceDialog =
    functionDialog ??
    filterDialog ??
    printDialog ??
    condEditor ??
    nameDialog ??
    nameManager ??
    labelRanges ??
    consolidation ??
    tableOperation ??
    goalSeek ??
    randomFill ??
    sampling ??
    descriptiveStatistics ??
    correlation ??
    covariance ??
    movingAverage ??
    exponentialSmoothing ??
    anova ??
    chiSquare ??
    tTest ??
    fTest ??
    zTest ??
    validity ??
    changeDialog ??
    (databaseDialog?.request.kind === "define" ? databaseDialog : undefined);
  return {
    printDialog,
    condEditor,
    nameDialog,
    nameManager,
    databaseDialog,
    labelRanges,
    consolidation,
    tableOperation,
    goalSeek,
    goalSeekQuestion,
    statisticsDialogs: {
      randomFill,
      sampling,
      descriptiveStatistics,
      correlation,
      covariance,
      movingAverage,
      exponentialSmoothing,
      anova,
      chiSquare,
      tTest,
      fTest,
      zTest,
    },
    changeDialog,
    validity,
    filterDialog,
    functionDialog,
    referenceDialog,
  };
}
