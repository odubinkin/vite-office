/** @fileoverview Source Calc modeless statistical input and output contract. */
import { text } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScAddressDetails, ScRange, ScRefFlags } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import type { ScDocShell } from "../docshell/docsh";
import { ParseWithNames } from "../miscdlgs/anyrefdg";
import { ScMarkType, type ScViewData } from "../view/viewdata";

/** Original pair of range edits. */
export type StatisticsReferenceField = "input" | "output";

/** Native orientation of input groups. */
export type StatisticsGrouping = "columns" | "rows";

/** Tests the native statistical slot's simple-block StateCellData requirement. @param view - Current worksheet view. @returns Whether its marks form a simple range. */
export function CanOpenStatisticsDialog(view: ScViewData): boolean {
  const mark = view.GetSimpleArea(new ScRange());
  return mark === ScMarkType.SC_MARK_SIMPLE || mark === ScMarkType.SC_MARK_SIMPLE_FILTERED;
}

/** Owns the original range draft, grouping and compound worksheet operation. */
export abstract class ScStatisticsInputOutputDialog {
  readonly document: ScDocument;
  private readonly addressDetails: ScAddressDetails;
  private readonly referenceTab: number;
  inputText = "";
  outputText = "";
  input: ScRange | undefined;
  output: ScAddress | undefined;
  groupedBy: StatisticsGrouping = "columns";

  /** Seeds the input from the worksheet like the original GetRangeFromSelection. @param view - Current view. @returns Source draft. */
  constructor(view: ScViewData) {
    this.document = view.GetDocument();
    this.referenceTab = view.CurrentTabForData();
    this.addressDetails = new ScAddress.Details(this.document.GetAddressConvention(), 0, 0);
    const input = new ScRange();
    view.GetSimpleArea(input);
    this.SetReference("input", input);
  }

  /** Updates the active edit after parsing one named or literal range. @param field - Reference owner. @param value - Visible text. @returns Nothing. */
  SetText(field: StatisticsReferenceField, value: string): void {
    const parsed = ParseWithNames(value, this.document, this.referenceTab);
    const range = parsed?.size() === 1 ? parsed.at(0) : undefined;
    if (field === "input") {
      this.inputText = value;
      this.input = range;
    } else {
      this.outputText = value;
      this.output = range && new ScAddress(range.aStart);
      if (range && !range.aStart.equals(range.aEnd)) this.SetReference(field, range);
    }
  }

  /** Writes the original absolute reference selected in the grid. @param field - Active edit. @param range - Picked range. @returns Nothing. */
  SetReference(field: StatisticsReferenceField, range: ScRange): void {
    if (field === "input") {
      this.input = new ScRange(range);
      const value = range.Format(this.document, ScRefFlags.RANGE_ABS_3D, this.addressDetails);
      try {
        this.inputText = text(value);
      } finally {
        value.dispose();
      }
    } else {
      this.output = new ScAddress(range.aStart);
      const flags =
        this.output.Tab() === this.referenceTab ? ScRefFlags.ADDR_ABS : ScRefFlags.ADDR_ABS_3D;
      const value = this.output.Format(flags, this.document, this.addressDetails);
      try {
        this.outputText = text(value);
      } finally {
        value.dispose();
      }
    }
  }

  /** Binds the native OK state to the two address owners. @returns Whether input and output are valid. */
  InputRangesValid(): boolean {
    return !!this.input?.IsValid() && !!this.output?.IsValid();
  }

  /** Runs the original tool within its compound undo action. @param shell - Target Calc shell. @returns Output repaint range, if accepted. */
  CalculateInputAndWriteToOutput(shell: ScDocShell): ScRange | undefined {
    if (
      shell.GetDocument() !== this.document ||
      !this.input ||
      !this.output ||
      !this.InputRangesValid()
    )
      return;
    const name = this.GetUndoName();
    const manager = shell.GetUndoManager();
    manager.EnterListAction(name, name);
    try {
      return this.ApplyOutput(shell, this.input, this.output);
    } finally {
      manager.LeaveListAction();
    }
  }

  /** Gets the original history caption for the derived tool. @returns History name. */
  protected abstract GetUndoName(): string;

  /** Writes the derived tool's worksheet output. @param shell - Target workbook. @param input - Source range. @param output - First cell. @returns Native repaint range. */
  protected abstract ApplyOutput(shell: ScDocShell, input: ScRange, output: ScAddress): ScRange;
}
