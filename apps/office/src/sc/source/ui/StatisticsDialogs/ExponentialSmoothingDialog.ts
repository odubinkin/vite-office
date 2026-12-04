/** @fileoverview Original Calc single exponential smoothing worksheet report. */
import { ScAddress, type ScRange } from "../../../inc/address";
import type { ScDocShell } from "../docshell/docsh";
import { ScStatisticsInputOutputDialog } from "./StatisticsInputOutputDialog";
import {
  AddressWalkerWriter,
  FormatTemplateAddress,
  IterateDataCells,
  IterateDataRange,
} from "./TableFillingAndNavigationTools";

export const SID_EXPONENTIAL_SMOOTHING_DIALOG = 26176;
export const exponentialSmoothingTitle = "Exponential Smoothing";

/** Applies original recursive smoothing with a live editable Alpha cell. */
export class ScExponentialSmoothingDialog extends ScStatisticsInputOutputDialog {
  smoothingFactor = 0.2;

  /** Returns the original report action label. @returns Native English history caption. */
  protected override GetUndoName(): string {
    return exponentialSmoothingTitle;
  }

  /** Stores the original two-decimal coefficient. @param value - Entered coefficient. @returns Nothing. */
  SetSmoothingFactor(value: number): void {
    this.smoothingFactor = Math.min(100, Math.max(0, Math.round(value * 100))) / 100;
  }

  /** Writes the Alpha cell and original series of live recursive formulas. @param shell - Owning workbook. @param input - Native data rectangle. @param output - First output cell. @returns Original reported range. */
  protected override ApplyOutput(shell: ScDocShell, input: ScRange, output: ScAddress): ScRange {
    const writer = new AddressWalkerWriter(output, shell);
    if (writer.MoveTo(0, 0)) writer.WriteBoldString("Alpha");
    if (writer.MoveTo(0, 1)) writer.WriteValue(this.smoothingFactor);
    const factor = new ScAddress(output);
    factor.IncRow();
    const alpha = FormatTemplateAddress(this.document, factor);
    const label = this.groupedBy === "columns" ? "Column" : "Row";
    let column = 0;
    for (const range of IterateDataRange(input, this.groupedBy)) {
      if (!writer.MoveTo(column, 2)) break;
      writer.WriteBoldString(`${label} ${column + 1}`);
      if (writer.MoveTo(column, 3))
        writer.WriteFormula(`=${FormatTemplateAddress(this.document, range.aStart)}`);
      let offset = 4;
      const previous = new ScAddress(output.Col() + column, output.Row() + 3, output.Tab());
      for (const cell of IterateDataCells(range, this.groupedBy)) {
        if (!writer.MoveTo(column, offset)) break;
        const earlier = FormatTemplateAddress(this.document, previous);
        const source = FormatTemplateAddress(this.document, cell);
        writer.WriteFormula(`=${alpha} * ${source} + (1 - ${alpha}) * ${earlier}`);
        previous.IncRow();
        offset++;
      }
      writer.MoveTo(column, offset);
      column++;
    }
    writer.MoveTo(column, 2);
    return writer.GetRange();
  }
}
