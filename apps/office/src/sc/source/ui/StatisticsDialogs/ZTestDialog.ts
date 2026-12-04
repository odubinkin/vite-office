/** @fileoverview Original Calc two-sample Z-Test worksheet report and assumptions. */
import { ScAddress, type ScRange } from "../../../inc/address";
import type { ScDocShell } from "../docshell/docsh";
import { ScStatisticsTwoVariableDialog } from "./StatisticsTwoVariableDialog";
import {
  AddressWalkerWriter,
  FormatTemplateAddress,
  FormatTemplateRange,
} from "./TableFillingAndNavigationTools";

export const SID_ZTEST_DIALOG = 26181;
export const zTestTitle = "z-test";

/** Writes the original Z-Test report with editable alpha and population variances. */
export class ScZTestDialog extends ScStatisticsTwoVariableDialog {
  override readonly title = zTestTitle;

  /** Writes source labels, assumptions and live formulas with the native single-cell matrix result. @param shell - Workbook. @param output - Report origin. @param variables - Input vectors. @returns Repaint bounds. */
  protected override ApplyOutput(
    shell: ScDocShell,
    output: ScAddress,
    variables: readonly [ScRange, ScRange],
  ): ScRange {
    const writer = new AddressWalkerWriter(output, shell);
    const [first, second] = variables.map(
      /** Formats the original sheet-qualified variable reference. @param range - Source variable. @returns Range in the worksheet convention. */
      (range) => FormatTemplateRange(this.document, range, true),
    );
    const doc = this.document;
    /** Resolves the original report cell reference. @param col - Column offset. @param row - Row offset. @returns Absolute sheet-qualified reference. */
    function ref(col: number, row: number): string {
      return FormatTemplateAddress(
        doc,
        new ScAddress(output.Col() + col, output.Row() + row, output.Tab()),
        true,
      );
    }
    const alpha = ref(1, 1);
    const z = ref(1, 8);
    const rows: readonly (readonly (number | string | null)[])[] = [
      [this.title],
      ["Alpha", 0.05],
      ["Hypothesized Mean Difference", 0],
      [null, "Variable 1", "Variable 2"],
      ["Known Variance", 0, 0],
      ["Mean", `=AVERAGE(${first})`, `=AVERAGE(${second})`],
      ["Observations", `=COUNT(${first})`, `=COUNT(${second})`],
      ["Observed Mean Difference", `=${ref(1, 5)} - ${ref(2, 5)}`],
      [
        "z",
        `=(${ref(1, 7)} - ${ref(1, 2)}) / SQRT( ${ref(1, 4)} / ${ref(1, 6)} + ${ref(2, 4)} / ${ref(2, 6)} )`,
      ],
      ["P (Z<=z) one-tail", `=1 - NORMSDIST(ABS(${z}))`],
      ["z Critical one-tail", `=-NORMSINV(${alpha})`],
      ["P (Z<=z) two-tail", `=2 * NORMSDIST(-ABS(${z}))`],
      ["z Critical two-tail", `=-NORMSINV(${alpha}/2)`],
    ];
    for (const [row, cells] of rows.entries()) {
      for (const [col, value] of cells.entries()) {
        if (value === null || !writer.MoveTo(col, row)) continue;
        if (typeof value === "number") writer.WriteValue(value);
        else if (row === 0 || row === 3) writer.WriteBoldString(value);
        else if (col === 0) writer.WriteString(value);
        else if (row === 7) writer.WriteMatrixFormula(value);
        else writer.WriteFormula(value);
      }
    }
    return writer.GetRange();
  }
}
