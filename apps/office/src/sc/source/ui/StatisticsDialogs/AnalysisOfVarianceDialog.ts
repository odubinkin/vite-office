/** @fileoverview Original modeless Calc single- and two-factor analysis of variance report. */
import { ScAddress, ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import type { ScDocShell } from "../docshell/docsh";
import {
  ScStatisticsInputOutputDialog,
  type StatisticsGrouping,
} from "./StatisticsInputOutputDialog";
import {
  AddressWalkerWriter,
  FormatTemplateAddress,
  FormatTemplateRange,
  IterateDataRange,
} from "./TableFillingAndNavigationTools";

export const SID_ANALYSIS_OF_VARIANCE_DIALOG = 26173;
export const anovaTitle = "Analysis of Variance (ANOVA)";

const basicStatistics = ["Groups", "Count", "Sum", "Mean", "Variance"] as const;
const statisticFormulas = ["COUNT", "SUM", "AVERAGE", "VAR"] as const;
const analysisHeaders = [
  "Source of Variation",
  "SS",
  "df",
  "MS",
  "F",
  "P-value",
  "F critical",
] as const;

/** Original result ranges substituted into downstream live formulas. */
interface SummaryReferences {
  readonly count: string;
  readonly sum: string;
  readonly mean: string;
}

/** Writes the original shape and native worksheet references around an analysis table. */
class AnovaOutput {
  private readonly writer: AddressWalkerWriter;

  /** Binds one report destination to the workbook's source address formatter and document functions. @param doc - Workbook. @param shell - Target shell. @param origin - First report cell. @returns Worksheet report writer. */
  constructor(
    private readonly doc: ScDocument,
    shell: ScDocShell,
    private readonly origin: ScAddress,
  ) {
    this.writer = new AddressWalkerWriter(origin, shell);
  }

  /** Writes the original report heading, editable Alpha and summary captions. @param twoFactors - Original factor type. @param alpha - Entered Alpha. @returns Nothing. */
  WriteHeader(twoFactors: boolean, alpha: number): void {
    if (this.writer.MoveTo(0, 0))
      this.writer.WriteBoldString(twoFactors ? "ANOVA - Two Factor" : "ANOVA - Single Factor");
    this.WriteRow(1, ["Alpha"]);
    if (this.writer.MoveTo(1, 1)) this.writer.WriteValue(alpha);
    this.WriteRow(3, basicStatistics);
  }

  /** Writes a label or live calculation row in source column order. @param row - Relative output row. @param values - Native cell inputs. @returns Nothing. */
  WriteRow(row: number, values: readonly string[]): void {
    for (const [col, value] of values.entries()) {
      if (!this.writer.MoveTo(col, row)) continue;
      if (value.startsWith("=")) this.writer.WriteFormula(value);
      else this.writer.WriteString(value);
    }
  }

  /** Writes one original summary column at a time and exposes its native three-dimensional references. @param groups - Source vectors. @param grouping - Original orientation. @param row - First summary row. @returns Summary cell references. */
  WriteSummary(
    groups: readonly ScRange[],
    grouping: StatisticsGrouping,
    row: number,
  ): SummaryReferences {
    const label = grouping === "columns" ? "Column" : "Row";
    for (const [index] of groups.entries()) {
      if (this.writer.MoveTo(0, row + index)) this.writer.WriteString(`${label} ${index + 1}`);
    }
    for (const [index, formula] of statisticFormulas.entries())
      for (const [offset, range] of groups.entries()) {
        if (this.writer.MoveTo(index + 1, row + offset))
          this.writer.WriteFormula(`=${formula}(${FormatTemplateRange(this.doc, range, false)})`);
      }
    const last = row + groups.length - 1;
    return {
      count: this.StatisticsRange(1, row, last),
      sum: this.StatisticsRange(2, row, last),
      mean: this.StatisticsRange(3, row, last),
    };
  }

  /** Builds one original output address for formula substitution. @param col - Relative column. @param row - Relative row. @param qualified - Include the source output sheet. @returns Absolute address text. */
  Ref(col: number, row: number, qualified = true): string {
    return FormatTemplateAddress(this.doc, this.Position(col, row), qualified);
  }

  /** Keeps the original header's extra navigation column in the reported range. @param row - Final report row. @returns Original affected rectangle. */
  Finish(row: number): ScRange {
    this.writer.MoveTo(analysisHeaders.length, row);
    return this.writer.GetRange();
  }

  /** Creates a coordinate relative to the original report origin. @param col - Relative column. @param row - Relative row. @returns Address. */
  private Position(col: number, row: number): ScAddress {
    return new ScAddress(this.origin.Col() + col, this.origin.Row() + row, this.origin.Tab());
  }

  /** Formats the original automatically substituted summary range. @param col - Relative column. @param top - First row. @param bottom - Last row. @returns Qualified native range. */
  private StatisticsRange(col: number, top: number, bottom: number): string {
    return FormatTemplateRange(
      this.doc,
      new ScRange(this.Position(col, top), this.Position(col, bottom)),
      true,
    );
  }
}

/** Binds the original ANOVA factor setting and editable Alpha to the worksheet report. */
export class ScAnalysisOfVarianceDialog extends ScStatisticsInputOutputDialog {
  twoFactors = false;
  alpha = 0.05;

  /** Activates the original factor mode without changing the retained grouping. @param twoFactors - Two-factor mode. @returns Nothing. */
  SetFactor(twoFactors: boolean): void {
    this.twoFactors = twoFactors;
  }

  /** Stores the original hundredths significance setting. @param value - Editable Alpha. @returns Nothing. */
  SetAlpha(value: number): void {
    this.alpha = Math.max(1, Math.min(99, Math.round(value * 100))) / 100;
  }

  /** Gets the original worksheet history caption. @returns English undo name. */
  protected override GetUndoName(): string {
    return "Analysis of Variance";
  }

  /** Writes native one-way or nonreplicated two-way ANOVA under the existing action scope. @param shell - Owning workbook. @param input - Selected source range. @param output - First report cell. @returns Original repaint rectangle. */
  protected override ApplyOutput(shell: ScDocShell, input: ScRange, output: ScAddress): ScRange {
    const writer = new AnovaOutput(this.document, shell, output);
    writer.WriteHeader(this.twoFactors, this.alpha);
    return this.twoFactors
      ? this.AnovaTwoFactor(writer, input)
      : this.AnovaSingleFactor(writer, input);
  }

  /** Writes the original single-factor analysis after its group summary. @param writer - Worksheet report. @param input - Original data range. @returns Original repaint rectangle. */
  private AnovaSingleFactor(writer: AnovaOutput, input: ScRange): ScRange {
    const groups = Array.from(IterateDataRange(input, this.groupedBy));
    const { count, mean, sum } = writer.WriteSummary(groups, this.groupedBy, 4);
    const section = 5 + groups.length;
    writer.WriteRow(section, analysisHeaders);
    const between = section + 1,
      within = section + 2,
      total = section + 3;
    const betweenSS = writer.Ref(1, between),
      betweenDF = writer.Ref(2, between);
    const betweenMS = writer.Ref(3, between),
      fv = writer.Ref(4, between);
    const withinSS = writer.Ref(1, within),
      withinDF = writer.Ref(2, within);
    const withinMSLocal = writer.Ref(3, within, false),
      withinDFLocal = writer.Ref(2, within, false);
    const alpha = writer.Ref(1, 1);
    const ranges = groups.map(
      /** Includes the original input worksheet in the sum of deviations formulas. @param group - Input group. @returns Explicit reference. */
      (group) => FormatTemplateRange(this.document, group, true),
    );
    writer.WriteRow(between, [
      "Between Groups",
      `=SUMPRODUCT(${sum};${mean})-SUM(${sum})^2/SUM(${count})`,
      `=COUNT(${sum})-1`,
      `=${betweenSS} / ${betweenDF}`,
      `=${betweenMS} / ${withinMSLocal}`,
      `=FDIST(${fv}; ${betweenDF}; ${withinDFLocal}`,
      `=FINV(${alpha}; ${betweenDF}; ${withinDFLocal}`,
    ]);
    writer.WriteRow(within, [
      "Within Groups",
      `=SUM(${ranges
        .map(
          /** Creates the original group sum of squared deviations. @param range - Original explicit reference. @returns Native function expression. */
          (range) => `DEVSQ(${range})`,
        )
        .join(";")})`,
      `=SUM(${count})-COUNT(${count})`,
      `=${withinSS} / ${withinDF}`,
    ]);
    writer.WriteRow(total, ["Total", `=DEVSQ(${ranges.join(";")})`, `=SUM(${count}) - 1`]);
    return writer.Finish(total);
  }

  /** Writes the original two-factor analysis without replication. @param writer - Worksheet report. @param input - Original data range. @returns Original repaint rectangle. */
  private AnovaTwoFactor(writer: AnovaOutput, input: ScRange): ScRange {
    const columns = Array.from(IterateDataRange(input, "columns"));
    const rows = Array.from(IterateDataRange(input, "rows"));
    const byColumn = writer.WriteSummary(columns, "columns", 4);
    const byRow = writer.WriteSummary(rows, "rows", 5 + columns.length);
    const section = 6 + columns.length + rows.length;
    writer.WriteRow(section, analysisHeaders);
    const row = section + 1,
      column = section + 2,
      error = section + 3,
      total = section + 4;
    const alpha = writer.Ref(1, 1);
    const source = FormatTemplateRange(this.document, input, true);
    const correction = `SUM(${source})^2 / COUNT(${source})`;
    const errorDF = writer.Ref(2, error, false),
      errorMS = writer.Ref(3, error, false);
    const rowProducts = `SUMPRODUCT(${byRow.sum};${byRow.mean})`;
    const colProducts = `SUMPRODUCT(${byColumn.sum};${byColumn.mean})`;
    const rowSS = writer.Ref(1, row),
      colSS = writer.Ref(1, column);
    const rowDF = writer.Ref(2, row),
      colDF = writer.Ref(2, column);
    const rowMS = writer.Ref(3, row),
      colMS = writer.Ref(3, column);
    const errorSS = writer.Ref(1, error),
      errorDF3D = writer.Ref(2, error);
    const rowF = writer.Ref(4, row),
      colF = writer.Ref(4, column);
    writer.WriteRow(row, [
      "Rows",
      `=${rowProducts} - ${correction}`,
      `=MAX(${byColumn.count}) - 1`,
      `=${rowSS} / ${rowDF}`,
      `=${rowMS} / ${errorMS}`,
      `=FDIST(${rowF}; ${rowDF}; ${errorDF}`,
      `=FINV(${alpha}; ${rowDF}; ${errorDF}`,
    ]);
    writer.WriteRow(column, [
      "Columns",
      `=${colProducts} - ${correction}`,
      `=MAX(${byRow.count}) - 1`,
      `=${colSS} / ${colDF}`,
      `=${colMS} / ${errorMS}`,
      `=FDIST(${colF}; ${colDF}; ${errorDF}`,
      `=FINV(${alpha}; ${colDF}; ${errorDF}`,
    ]);
    writer.WriteRow(error, [
      "Error",
      `=SUMSQ(${source})+${correction} - (${rowProducts} + ${colProducts})`,
      `=${writer.Ref(2, total, false)} - ${rowDF} - ${colDF}`,
      `=${errorSS} / ${errorDF3D}`,
    ]);
    writer.WriteRow(total, ["Total", `=SUM(${rowSS};${colSS};${errorSS})`, `=COUNT(${source})-1`]);
    return writer.Finish(total);
  }
}
