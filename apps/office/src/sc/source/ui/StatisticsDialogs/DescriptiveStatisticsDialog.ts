/** @fileoverview Original Descriptive Statistics output labels and live formula table. */
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import type { ScAddress, ScRange } from "../../../inc/address";
import type { ScDocShell } from "../docshell/docsh";
import { ScStatisticsInputOutputDialog } from "./StatisticsInputOutputDialog";
import {
  AddressWalkerWriter,
  FormatTemplateRange,
  IterateDataRange,
} from "./TableFillingAndNavigationTools";

export const SID_DESCRIPTIVE_STATISTICS_DIALOG = 26172;
export const descriptiveStatisticsTitle = "Descriptive Statistics";

const calculations = [
  ["Mean", "=AVERAGE(%RANGE%)"],
  ["Standard Error", "=SQRT(VAR(%RANGE%)/COUNT(%RANGE%))"],
  ["Mode", "=MODE(%RANGE%)"],
  ["Median", "=MEDIAN(%RANGE%)"],
  ["First Quartile", "=QUARTILE(%RANGE%; 1)"],
  ["Third Quartile", "=QUARTILE(%RANGE%; 3)"],
  ["Variance", "=VAR(%RANGE%)"],
  ["Standard Deviation", "=STDEV(%RANGE%)"],
  ["Kurtosis", "=KURT(%RANGE%)"],
  ["Skewness", "=SKEW(%RANGE%)"],
  ["Range", "=MAX(%RANGE%)-MIN(%RANGE%)"],
  ["Minimum", "=MIN(%RANGE%)"],
  ["Maximum", "=MAX(%RANGE%)"],
  ["Sum", "=SUM(%RANGE%)"],
  ["Count", "=COUNT(%RANGE%)"],
] as const;

/** Writes the pinned worksheet table under the original statistics dialogue contract. */
export class ScDescriptiveStatisticsDialog extends ScStatisticsInputOutputDialog {
  /** Returns the original undo caption. @returns English history name. */
  protected override GetUndoName(): string {
    return descriptiveStatisticsTitle;
  }

  /** Writes headers, calculation labels and the group-wise formula vectors in original order. @param shell - Owning document shell. @param input - Source range. @param output - Top-left cell. @returns Original repaint range. */
  protected override ApplyOutput(shell: ScDocShell, input: ScRange, output: ScAddress): ScRange {
    const writer = new AddressWalkerWriter(output, shell);
    const threeDimensional = input.aStart.Tab() !== output.Tab();
    const defaultLabel = this.groupedBy === "columns" ? "Column" : "Row";
    let column = 1;
    for (const range of IterateDataRange(input, this.groupedBy)) {
      if (!writer.MoveTo(column, 0)) break;
      const header = this.document.GetString(range.aStart);
      const label = header.isEmpty() ? unicode(`${defaultLabel} ${column}`) : header;
      try {
        writer.WriteBoldString(label);
      } finally {
        if (label !== header) label.dispose();
        header.dispose();
      }
      column++;
    }
    writer.MoveTo(column, 0);
    writer.StartCalculations();
    for (const [row, [label]] of calculations.entries()) {
      if (writer.MoveTo(0, row)) writer.WriteString(label);
    }
    column = 1;
    for (const range of IterateDataRange(input, this.groupedBy)) {
      if (!writer.MoveTo(column, 0)) break;
      const reference = FormatTemplateRange(this.document, range, threeDimensional);
      for (const [row, [, template]] of calculations.entries()) {
        if (writer.MoveTo(column, row))
          writer.WriteFormula(template.replaceAll("%RANGE%", reference));
      }
      column++;
    }
    writer.MoveTo(column, calculations.length);
    return writer.GetRange();
  }
}
