/** @fileoverview Original Calc F-Test modeless dialog report. */
import { ScAddress, type ScRange } from "../../../inc/address";
import type { ScDocShell } from "../docshell/docsh";
import { ScStatisticsTwoVariableDialog } from "./StatisticsTwoVariableDialog";
import {
  AddressWalkerWriter,
  FormatTemplateAddress,
  FormatTemplateRange,
} from "./TableFillingAndNavigationTools";

export const SID_FTEST_DIALOG = 26180;
export const fTestTitle = "F-test";

/** Writes the native two-sample variance comparison as live worksheet cells. */
export class ScFTestDialog extends ScStatisticsTwoVariableDialog {
  override readonly title = fTestTitle;

  /** Builds the original F-Test table and its editable significance. @param shell - Workbook. @param output - Report origin. @param variables - Input vectors. @returns Repaint bounds. */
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
    const degrees = `${ref(1, 6)}; ${ref(2, 6)}`;
    const rightTail = ref(1, 8);
    const rows: readonly (readonly (number | string | null)[])[] = [
      [this.title],
      ["Alpha", 0.05],
      [null, "Variable 1", "Variable 2"],
      ["Mean", `=AVERAGE(${first})`, `=AVERAGE(${second})`],
      ["Variance", `=VAR(${first})`, `=VAR(${second})`],
      ["Observations", `=COUNT(${first})`, `=COUNT(${second})`],
      ["df", `=${ref(1, 5)} - 1`, `=${ref(2, 5)} - 1`],
      ["F", `=${ref(1, 4)} / ${ref(2, 4)}`],
      ["P (F<=f) right-tail", `=FDIST(${ref(1, 7)}; ${degrees})`],
      ["F Critical right-tail", `=FINV(${alpha}; ${degrees})`],
      ["P (F<=f) left-tail", `=1 - ${rightTail}`],
      ["F Critical left-tail", `=FINV(1-${alpha}; ${degrees})`],
      ["P two-tail", `=2*MIN(${rightTail}; ${ref(1, 10)})`],
      ["F Critical two-tail", `=FINV(1-(${alpha}/2); ${degrees})`, `=FINV(${alpha}/2; ${degrees})`],
    ];
    for (const [row, cells] of rows.entries()) {
      for (const [col, value] of cells.entries()) {
        if (value === null || !writer.MoveTo(col, row)) continue;
        if (typeof value === "number") writer.WriteValue(value);
        else if (col > 0 && row !== 2) writer.WriteFormula(value);
        else if (row === 0 || row === 2) writer.WriteBoldString(value);
        else writer.WriteString(value);
      }
    }
    return writer.GetRange();
  }
}
