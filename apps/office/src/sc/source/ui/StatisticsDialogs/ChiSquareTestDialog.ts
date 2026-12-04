/** @fileoverview Original Calc test-of-independence worksheet report. */
import { ScAddress, type ScRange } from "../../../inc/address";
import type { ScDocShell } from "../docshell/docsh";
import { ScStatisticsInputOutputDialog } from "./StatisticsInputOutputDialog";
import {
  AddressWalkerWriter,
  FormatTemplateAddress,
  FormatTemplateRange,
} from "./TableFillingAndNavigationTools";

export const SID_CHI_SQUARE_TEST_DIALOG = 26182;
export const chiSquareTitle = "Test of Independence (Chi-Square)";

/** Owns the original modeless independence report. The grouping control retains its source state. */
export class ScChiSquareTestDialog extends ScStatisticsInputOutputDialog {
  /** Reports the source name in worksheet history. @returns Original undo caption. */
  protected override GetUndoName(): string {
    return chiSquareTitle;
  }

  /** Writes the original normal worksheet formulas and editable Alpha. @param shell - Active workbook. @param input - Observed frequencies. @param output - Report origin. @returns Original repaint rectangle. */
  protected override ApplyOutput(shell: ScDocShell, input: ScRange, output: ScAddress): ScRange {
    const writer = new AddressWalkerWriter(output, shell);
    const doc = this.document;
    const range = FormatTemplateRange(doc, input, true);
    /** Formats one sheet-qualified report address. @param row - Row below the output title. @returns Absolute formula reference. */
    function ref(row: number): string {
      return FormatTemplateAddress(
        doc,
        new ScAddress(output.Col() + 1, output.Row() + row, output.Tab()),
        true,
      );
    }
    if (writer.MoveTo(0, 0)) writer.WriteBoldString(chiSquareTitle);
    if (writer.MoveTo(0, 1)) writer.WriteString("Alpha");
    if (writer.MoveTo(1, 1)) writer.WriteValue(0.05);
    const rows = [
      ["df", `=(COLUMNS(${range}) - 1) * (ROWS(${range}) - 1)`],
      [
        "P-value",
        `=CHITEST(${range}; MMULT(MMULT(${range};TRANSPOSE(IF(COLUMN(${range}))));MMULT(TRANSPOSE(IF(ROW(${range})));${range})) / SUM(${range}))`,
      ],
      ["Test Statistic", `=CHIINV(${ref(3)}; ${ref(2)})`],
      ["Critical Value", `=CHIINV(${ref(1)}; ${ref(2)})`],
    ] as const;
    for (const [index, [label, formula]] of rows.entries()) {
      const row = index + 2;
      if (writer.MoveTo(0, row)) writer.WriteString(label);
      if (writer.MoveTo(1, row)) writer.WriteFormula(formula);
    }
    return writer.GetRange();
  }
}
