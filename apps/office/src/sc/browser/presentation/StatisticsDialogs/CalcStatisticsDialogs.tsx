/** @fileoverview Browser host of Calc's original modeless statistical children. */
import type { Ref } from "react";
import type { ScRange } from "../../../inc/address";
import type { CalcSheetWorkflows } from "../../workflows/calc-sheet-workflows";
import type { ScPrintReferenceInput } from "../ScPrintAreasDlg";
import { chiSquareTitle } from "../../../source/ui/StatisticsDialogs/ChiSquareTestDialog";
import { ScAnalysisOfVarianceDialog } from "./ScAnalysisOfVarianceDialog";
import { ScSeriesStatisticsDialog } from "./ScSeriesStatisticsDialog";
import { correlationTitle } from "../../../source/ui/StatisticsDialogs/CorrelationDialog";
import { covarianceTitle } from "../../../source/ui/StatisticsDialogs/CovarianceDialog";
import { ScStatisticsInputOutputDialog } from "./ScStatisticsInputOutputDialog";
import { ScDescriptiveStatisticsDialog } from "./ScDescriptiveStatisticsDialog";
import { ScSamplingDialog } from "./ScSamplingDialog";
import { ScRandomNumberGeneratorDialog } from "./ScRandomNumberGeneratorDialog";

/** Active original statistics dialog requests. */
export interface CalcStatisticsDialogRequests {
  readonly randomFill: ReturnType<CalcSheetWorkflows["randomFill"]["dialogs"]["GetSnapshot"]>;
  readonly sampling: ReturnType<CalcSheetWorkflows["sampling"]["dialogs"]["GetSnapshot"]>;
  readonly descriptiveStatistics: ReturnType<
    CalcSheetWorkflows["descriptiveStatistics"]["dialogs"]["GetSnapshot"]
  >;
  readonly correlation: ReturnType<
    CalcSheetWorkflows["matrixComparison"]["correlation"]["dialogs"]["GetSnapshot"]
  >;
  readonly covariance: ReturnType<
    CalcSheetWorkflows["matrixComparison"]["covariance"]["dialogs"]["GetSnapshot"]
  >;
  readonly movingAverage: ReturnType<
    CalcSheetWorkflows["seriesStatistics"]["movingAverage"]["dialogs"]["GetSnapshot"]
  >;
  readonly exponentialSmoothing: ReturnType<
    CalcSheetWorkflows["seriesStatistics"]["exponentialSmoothing"]["dialogs"]["GetSnapshot"]
  >;
  readonly anova: ReturnType<CalcSheetWorkflows["anova"]["dialogs"]["GetSnapshot"]>;
  readonly chiSquare: ReturnType<CalcSheetWorkflows["chiSquare"]["dialogs"]["GetSnapshot"]>;
  readonly tTest: ReturnType<
    CalcSheetWorkflows["twoVariableStatistics"]["tTest"]["dialogs"]["GetSnapshot"]
  >;
  readonly fTest: ReturnType<
    CalcSheetWorkflows["twoVariableStatistics"]["fTest"]["dialogs"]["GetSnapshot"]
  >;
  readonly zTest: ReturnType<
    CalcSheetWorkflows["twoVariableStatistics"]["zTest"]["dialogs"]["GetSnapshot"]
  >;
}

/** Mounts the source statistical child selected by the sheet workflow. @param props - Active child and native reference bindings. @returns Statistics dialog hosts. */
export function CalcStatisticsDialogs({
  statisticsDialogs,
  sheetWorkflows,
  onReference,
  referenceInput,
}: {
  readonly statisticsDialogs: CalcStatisticsDialogRequests;
  readonly sheetWorkflows: CalcSheetWorkflows;
  readonly onReference: (owner: object, range: ScRange | undefined) => void;
  readonly referenceInput: Ref<ScPrintReferenceInput>;
}): React.JSX.Element {
  const {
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
  } = statisticsDialogs;
  const twoVariable = tTest ?? fTest ?? zTest;
  const twoVariableWorkflow =
    sheetWorkflows.twoVariableStatistics[tTest ? "tTest" : fTest ? "fTest" : "zTest"];
  const comparison = correlation ?? covariance;
  const comparisonWorkflow = correlation
    ? sheetWorkflows.matrixComparison.correlation
    : sheetWorkflows.matrixComparison.covariance;
  const series = movingAverage ?? exponentialSmoothing;
  const seriesWorkflow = movingAverage
    ? sheetWorkflows.seriesStatistics.movingAverage
    : sheetWorkflows.seriesStatistics.exponentialSmoothing;
  return (
    <>
      {sampling && (
        <ScSamplingDialog
          key={sampling.id}
          model={sampling.request}
          referenceInput={referenceInput}
          onReference={
            /** Publishes the active Sampling reference. @param range - Selected range. @returns Nothing. */
            (range) => onReference(sampling, range)
          }
          onClose={
            /** Cancels the native Sampling window. @returns Nothing. */
            () => sheetWorkflows.sampling.Close()
          }
          onAccept={
            /** Applies the original worksheet sampling method. @returns Nothing. */
            () => sheetWorkflows.sampling.Sample(sampling.id)
          }
        />
      )}
      {descriptiveStatistics && (
        <ScDescriptiveStatisticsDialog
          key={descriptiveStatistics.id}
          model={descriptiveStatistics.request}
          referenceInput={referenceInput}
          onReference={
            /** Publishes the active original reference. @param range - Selected range. @returns Nothing. */
            (range) => onReference(descriptiveStatistics, range)
          }
          onClose={
            /** Cancels the native modeless child. @returns Nothing. */
            () => sheetWorkflows.descriptiveStatistics.Close()
          }
          onAccept={
            /** Applies the native statistical calculation. @returns Nothing. */
            () => sheetWorkflows.descriptiveStatistics.Calculate(descriptiveStatistics.id)
          }
        />
      )}
      {comparison && (
        <ScStatisticsInputOutputDialog
          key={correlation ? "correlation" : "covariance"}
          title={correlation ? correlationTitle : covarianceTitle}
          model={comparison.request}
          referenceInput={referenceInput}
          onReference={
            /** Publishes the original active comparison reference. @param range - Selected range. @returns Nothing. */
            (range) => onReference(comparison, range)
          }
          onClose={
            /** Cancels the original comparison child. @returns Nothing. */
            () => comparisonWorkflow.Close()
          }
          onAccept={
            /** Writes the original comparison output. @returns Nothing. */
            () => comparisonWorkflow.Calculate(comparison.id)
          }
        />
      )}
      {randomFill && (
        <ScRandomNumberGeneratorDialog
          key={randomFill.id}
          model={randomFill.request}
          referenceInput={referenceInput}
          onReference={
            /** Publishes the original picked range. @param range - Worksheet reference. @returns Nothing. */
            (range) => onReference(randomFill, range)
          }
          onClose={
            /** Closes the original modeless child. @returns Nothing. */
            () => sheetWorkflows.randomFill.Close()
          }
          onGenerate={
            /** Handles Apply and OK through the worksheet document function. @param close - Whether to close on success. @returns Nothing. */
            (close) => sheetWorkflows.randomFill.Generate(randomFill.id, close)
          }
        />
      )}
      {twoVariable && (
        <ScStatisticsInputOutputDialog
          key={twoVariable.request.title}
          title={twoVariable.request.title}
          model={twoVariable.request}
          referenceInput={referenceInput}
          onReference={
            /** Highlights the original selected variable or output. @param range - Current reference. @returns Nothing. */
            (range) => onReference(twoVariable, range)
          }
          onClose={
            /** Cancels the active native two-variable child. @returns Nothing. */
            () => twoVariableWorkflow.Close()
          }
          onAccept={
            /** Writes the native two-variable report. @returns Nothing. */
            () => twoVariableWorkflow.Calculate(twoVariable.id)
          }
        />
      )}
      {chiSquare && (
        <ScStatisticsInputOutputDialog
          key={chiSquare.id}
          title={chiSquareTitle}
          model={chiSquare.request}
          referenceInput={referenceInput}
          onReference={
            /** Highlights the original input or report address. @param range - Worksheet range. @returns Nothing. */
            (range) => onReference(chiSquare, range)
          }
          onClose={
            /** Cancels the native child. @returns Nothing. */
            () => sheetWorkflows.chiSquare.Close()
          }
          onAccept={
            /** Writes the original independence report. @returns Nothing. */
            () => sheetWorkflows.chiSquare.Calculate(chiSquare.id)
          }
        />
      )}
      {anova && (
        <ScAnalysisOfVarianceDialog
          key={anova.id}
          model={anova.request}
          referenceInput={referenceInput}
          onReference={
            /** Publishes the original ANOVA reference. @param range - Selected range. @returns Nothing. */
            (range) => onReference(anova, range)
          }
          onClose={
            /** Cancels the original ANOVA child. @returns Nothing. */
            () => sheetWorkflows.anova.Close()
          }
          onAccept={
            /** Applies the selected original factor analysis. @returns Nothing. */
            () => sheetWorkflows.anova.Calculate(anova.id)
          }
        />
      )}
      {series && (
        <ScSeriesStatisticsDialog
          key={movingAverage ? "moving-average" : "exponential-smoothing"}
          model={series.request}
          referenceInput={referenceInput}
          onReference={
            /** Publishes the original active series reference. @param range - Selected range. @returns Nothing. */
            (range) => onReference(series, range)
          }
          onClose={
            /** Cancels the active series window. @returns Nothing. */
            () => seriesWorkflow.Close()
          }
          onAccept={
            /** Writes the original statistical series. @returns Nothing. */
            () => seriesWorkflow.Calculate(series.id)
          }
        />
      )}
    </>
  );
}
