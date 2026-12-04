/** @fileoverview Original row and column comparison report shared by Correlation and Covariance. */
import { ScRange, type ScAddress } from "../../../inc/address";
import type { ScDocShell } from "../docshell/docsh";
import { ScStatisticsInputOutputDialog } from "./StatisticsInputOutputDialog";
import {
  AddressWalkerWriter,
  FormatTemplateRange,
  IterateDataRange,
} from "./TableFillingAndNavigationTools";

/** Writes the native report's independent axis labels and lower-triangular formula cells. */
export abstract class ScMatrixComparisonGenerator extends ScStatisticsInputOutputDialog {
  /** Returns the original default comparison undo caption. @returns History name. */
  protected override GetUndoName(): string {
    return "Correlation";
  }

  /** Reads the original report header. @returns English header string. */
  protected abstract GetLabel(): string;

  /** Reads the original paired formula template. @returns Formula with two variable placeholders. */
  protected abstract GetTemplate(): string;

  /** Writes the labeled lower triangle and returns the original navigation endpoint. @param shell - Target workbook. @param input - Input rectangle. @param output - Original top-left output cell. @returns Repaint range. */
  protected override ApplyOutput(shell: ScDocShell, input: ScRange, output: ScAddress): ScRange {
    const writer = new AddressWalkerWriter(output, shell);
    const source = new ScRange(input);
    source.aEnd.SetTab(source.aStart.Tab());
    const byColumn = this.groupedBy === "columns";
    const count = byColumn
      ? source.aEnd.Col() - source.aStart.Col() + 1
      : source.aEnd.Row() - source.aStart.Row() + 1;
    const label = byColumn ? "Column" : "Row";
    const rows = Math.min(count, this.document.MaxRow() - output.Row());
    const columns = Math.min(count, this.document.MaxCol() - output.Col());
    if (writer.MoveTo(0, 0)) writer.WriteString(this.GetLabel());
    for (let index = 1; index <= columns; index++) {
      if (writer.MoveTo(index, 0)) writer.WriteString(`${label} ${index}`);
    }
    for (let index = 1; index <= rows; index++) {
      if (writer.MoveTo(0, index)) writer.WriteString(`${label} ${index}`);
    }

    const references: string[] = [];
    for (const range of IterateDataRange(source, this.groupedBy)) {
      if (references.length >= rows) break;
      references.push(FormatTemplateRange(this.document, range, false));
    }
    const template = this.GetTemplate();
    for (let column = 0; column < Math.min(rows, columns); column++) {
      const first = template.replace("%VAR1%", references[column] as string);
      for (let row = column; row < rows; row++) {
        if (writer.MoveTo(column + 1, row + 1))
          writer.WriteFormula(first.replace("%VAR2%", references[row] as string));
      }
    }

    writer.MoveTo(count + 1, count + 1);
    return writer.GetRange();
  }
}
