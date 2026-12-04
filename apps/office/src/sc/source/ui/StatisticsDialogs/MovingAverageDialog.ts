/** @fileoverview Original centered Moving Average worksheet report. */
import { ScAddress, ScRange } from "../../../inc/address";
import type { ScDocShell } from "../docshell/docsh";
import { ScStatisticsInputOutputDialog } from "./StatisticsInputOutputDialog";
import {
  AddressWalkerWriter,
  FormatTemplateRange,
  IterateDataCells,
  IterateDataRange,
} from "./TableFillingAndNavigationTools";

export const SID_MOVING_AVERAGE_DIALOG = 26177;
export const movingAverageTitle = "Moving Average";

/** Applies original centered interval and actual-data trimming settings. */
export class ScMovingAverageDialog extends ScStatisticsInputOutputDialog {
  trimRange = true;
  interval = 2;

  /** Returns the original report action label. @returns Native English history caption. */
  protected override GetUndoName(): string {
    return movingAverageTitle;
  }

  /** Applies the original trim checkbox. @param enabled - Checked state. @returns Nothing. */
  SetTrimRange(enabled: boolean): void {
    this.trimRange = enabled;
  }

  /** Normalizes the original integer spin button. @param value - Entered interval. @returns Nothing. */
  SetInterval(value: number): void {
    this.interval = Math.max(2, Math.min(10000, Math.round(value)));
  }

  /** Makes the native centered live formula or its edge marker at each source coordinate. @param range - Single input series. @returns Column formula strings. */
  private *MakeFormulas(range: ScRange): Iterable<string> {
    const byColumn = this.groupedBy === "columns";
    const half = Math.floor(this.interval / 2);
    const before = -half,
      after = half - 1 + (this.interval % 2);
    for (const cell of IterateDataCells(range, this.groupedBy)) {
      const start = new ScAddress(cell);
      const end = new ScAddress(cell);
      if (byColumn) {
        start.IncRow(before);
        end.IncRow(after);
      } else {
        start.IncCol(before);
        end.IncCol(after);
      }
      if (
        start.Col() < range.aStart.Col() ||
        start.Row() < range.aStart.Row() ||
        end.Col() > range.aEnd.Col() ||
        end.Row() > range.aEnd.Row()
      )
        yield "=#N/A";
      else yield `=AVERAGE(${FormatTemplateRange(this.document, new ScRange(start, end), false)})`;
    }
  }

  /** Writes original bold series headings and a single native formula operation per column. @param shell - Owning workbook. @param input - Native data rectangle. @param output - First output cell. @returns Original reported range. */
  protected override ApplyOutput(shell: ScDocShell, input: ScRange, output: ScAddress): ScRange {
    const writer = new AddressWalkerWriter(output, shell);
    if (this.trimRange) this.document.GetDataAreaSubrange(input);
    const label = this.groupedBy === "columns" ? "Column" : "Row";
    const count =
      this.groupedBy === "columns"
        ? input.aEnd.Col() - input.aStart.Col() + 1
        : input.aEnd.Row() - input.aStart.Row() + 1;
    let column = 0;
    for (const range of IterateDataRange(input, this.groupedBy)) {
      if (!writer.MoveTo(column, 0)) break;
      writer.WriteBoldString(`${label} ${column + 1}`);
      if (writer.MoveTo(column, 1)) writer.WriteFormulas(this.MakeFormulas(range));
      column++;
    }
    writer.MoveTo(count, 1);
    return writer.GetRange();
  }
}
