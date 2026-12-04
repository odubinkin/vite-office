/** @fileoverview Original Calc paired t-test report and observed-pair array formulas. */
import { ScAddress, type ScRange } from "../../../inc/address";
import type { ScDocShell } from "../docshell/docsh";
import { ScStatisticsTwoVariableDialog } from "./StatisticsTwoVariableDialog";
import {
  AddressWalkerWriter,
  FormatTemplateAddress,
  FormatTemplateRange,
} from "./TableFillingAndNavigationTools";

export const SID_TTEST_DIALOG = 26179;
export const tTestTitle = "Paired t-test";

/** Writes the native paired Student t worksheet comparison. */
export class ScTTestDialog extends ScStatisticsTwoVariableDialog {
  override readonly title = tTestTitle;

  /** Applies the worksheet output and the original explicit matrix calculations. @param shell - Workbook. @param output - Report origin. @param variables - Source variable vectors. @returns Original repaint bounds. */
  protected override ApplyOutput(
    shell: ScDocShell,
    output: ScAddress,
    variables: readonly [ScRange, ScRange],
  ): ScRange {
    const writer = new AddressWalkerWriter(output, shell);
    const doc = this.document;
    const [first, second] = variables.map(
      /** Formats the original sheet-qualified variable reference. @param range - Source variable. @returns Range in the worksheet convention. */
      (range) => FormatTemplateRange(doc, range, true),
    );
    /** Resolves an original formula reference in the output range. @param col - Column offset. @param row - Row offset. @returns Absolute sheet-qualified reference. */
    function ref(col: number, row: number): string {
      return FormatTemplateAddress(
        doc,
        new ScAddress(output.Col() + col, output.Row() + row, output.Tab()),
        true,
      );
    }
    const alpha = ref(1, 1);
    const degrees = ref(1, 10);
    const statistic = ref(1, 11);
    const pairs = `IF(ISNUMBER(${first}); 1; 0) * IF(ISNUMBER(${second}); 1; 0)`;
    const differences = `IF(ISODD(${pairs}); ${first} - ${second}; "NA")`;
    const rows: readonly (readonly (number | string | null)[])[] = [
      [this.title],
      ["Alpha", 0.05],
      ["Hypothesized Mean Difference", 0],
      [null, "Variable 1", "Variable 2"],
      ["Mean", `=AVERAGE(${first})`, `=AVERAGE(${second})`],
      ["Variance", `=VAR(${first})`, `=VAR(${second})`],
      ["Observations", `=COUNT(${first})`, `=COUNT(${second})`],
      ["Pearson Correlation", `=CORREL(${first};${second})`],
      ["Observed Mean Difference", `=AVERAGE(${differences})`],
      ["Variance of the Differences", `=VAR(${differences})`],
      ["df", `=SUM(${pairs}) - 1`],
      ["t Stat", `=(${ref(1, 8)} - ${ref(1, 2)}) / (${ref(1, 9)} / ( ${degrees} + 1)) ^ 0.5`],
      ["P (T<=t) one-tail", `=TDIST(ABS(${statistic}); ${degrees}; 1)`],
      ["t Critical one-tail", `=TINV(2*${alpha}; ${degrees})`],
      ["P (T<=t) two-tail", `=TDIST(ABS(${statistic}); ${degrees}; 2)`],
      ["t Critical two-tail", `=TINV(${alpha}; ${degrees})`],
    ];
    for (const [row, cells] of rows.entries()) {
      for (const [col, value] of cells.entries()) {
        if (value === null || !writer.MoveTo(col, row)) continue;
        if (typeof value === "number") writer.WriteValue(value);
        else if (row === 0 || row === 3) writer.WriteBoldString(value);
        else if (col === 0) writer.WriteString(value);
        else if (row >= 8 && row <= 10) writer.WriteMatrixFormula(value);
        else writer.WriteFormula(value);
      }
    }
    return writer.GetRange();
  }
}
