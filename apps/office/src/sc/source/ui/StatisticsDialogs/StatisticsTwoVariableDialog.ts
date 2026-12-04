/** @fileoverview Native Calc modeless dialogue contract for paired input ranges and a report destination. */
import { ScAddress, ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import type { ScDocShell } from "../docshell/docsh";
import { ParseWithNames } from "../miscdlgs/anyrefdg";
import type { ScViewData } from "../view/viewdata";
import type { StatisticsGrouping } from "./StatisticsInputOutputDialog";
import {
  FormatTemplateAddress,
  FormatTemplateRange,
  IterateDataRange,
} from "./TableFillingAndNavigationTools";

/** The original three reference fields. */
export type TwoVariableReferenceField = "variable1" | "variable2" | "output";

/** Owns both native input references, the selected grouping, and compound output history. */
export abstract class ScStatisticsTwoVariableDialog {
  readonly document: ScDocument;
  private readonly referenceTab: number;
  readonly referenceText: Record<TwoVariableReferenceField, string> = {
    variable1: "",
    variable2: "",
    output: "",
  };
  private readonly ranges: Record<"variable1" | "variable2", ScRange | undefined> = {
    variable1: undefined,
    variable2: undefined,
  };
  private output: ScAddress | undefined;
  groupedBy: StatisticsGrouping = "columns";

  /** Splits a two-column current selection exactly as the original dialog does. @param view - Worksheet view. @returns Range and grouping draft. */
  constructor(view: ScViewData) {
    this.document = view.GetDocument();
    this.referenceTab = view.CurrentTabForData();
    const selected = new ScRange();
    view.GetSimpleArea(selected);
    if (selected.aEnd.Col() - selected.aStart.Col() === 1) {
      const first = new ScRange(selected);
      first.aEnd.SetCol(first.aStart.Col());
      const second = new ScRange(selected);
      second.aStart.SetCol(second.aEnd.Col());
      this.SetReference("variable1", first);
      this.SetReference("variable2", second);
    } else this.SetReference("variable1", selected);
  }

  /** Reads the active edit's current worksheet reference. @param field - Reference field. @returns Range to highlight. */
  GetReference(field: TwoVariableReferenceField): ScRange | undefined {
    return field === "output" ? this.output && new ScRange(this.output) : this.ranges[field];
  }

  /** Parses one named or direct worksheet range and crops the output selection. @param field - Active reference edit. @param value - Entered text. @returns Nothing. */
  SetText(field: TwoVariableReferenceField, value: string): void {
    this.referenceText[field] = value;
    const parsed = ParseWithNames(value, this.document, this.referenceTab);
    const range = parsed?.size() === 1 ? parsed.at(0) : undefined;
    if (field === "output") {
      this.output = range && new ScAddress(range.aStart);
      if (range && !range.aStart.equals(range.aEnd)) this.SetReference(field, range);
    } else this.ranges[field] = range;
  }

  /** Assigns a range from the worksheet picker and formats the native reference text. @param field - Active reference edit. @param range - Worksheet selection. @returns Nothing. */
  SetReference(field: TwoVariableReferenceField, range: ScRange): void {
    if (field === "output") {
      this.output = new ScAddress(range.aStart);
      this.referenceText.output = FormatTemplateAddress(
        this.document,
        this.output,
        this.output.Tab() !== this.referenceTab,
      );
    } else {
      this.ranges[field] = new ScRange(range);
      this.referenceText[field] = FormatTemplateRange(this.document, range, true);
    }
  }

  /** Checks the original address-only acceptance rule. @returns Whether all references are valid. */
  InputRangesValid(): boolean {
    return !!(
      this.ranges.variable1?.IsValid() &&
      this.ranges.variable2?.IsValid() &&
      this.output?.IsValid()
    );
  }

  /** Runs the native report with the first row or column of each selected range. @param shell - Workbook shell. @returns Repaint bounds if accepted. */
  CalculateInputAndWriteToOutput(shell: ScDocShell): ScRange | undefined {
    const { variable1, variable2 } = this.ranges;
    if (
      shell.GetDocument() !== this.document ||
      !variable1 ||
      !variable2 ||
      !this.output ||
      !this.InputRangesValid()
    )
      return;
    const first = IterateDataRange(variable1, this.groupedBy)[Symbol.iterator]().next().value;
    const second = IterateDataRange(variable2, this.groupedBy)[Symbol.iterator]().next().value;
    if (!first || !second) return;
    const manager = shell.GetUndoManager();
    manager.EnterListAction(this.title, this.title);
    try {
      return this.ApplyOutput(shell, this.output, [first, second]);
    } finally {
      manager.LeaveListAction();
    }
  }

  abstract readonly title: string;

  /** Writes the derived tool's live worksheet report. @param shell - Workbook. @param output - First output cell. @param variables - The original first group of each input range. @returns Native repaint bounds. */
  protected abstract ApplyOutput(
    shell: ScDocShell,
    output: ScAddress,
    variables: readonly [ScRange, ScRange],
  ): ScRange;
}
