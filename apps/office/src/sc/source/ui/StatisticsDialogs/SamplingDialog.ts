/** @fileoverview Original Calc Sampling modeless range, controls and numeric output methods. */
import { text } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange, ScRefFlags } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import type { ScDocShell } from "../docshell/docsh";
import { ScEditableTester } from "../docshell/editable";
import { ParseWithNames } from "../miscdlgs/anyrefdg";
import { FormatNameReference } from "../namedlg/namedefdlg";
import { ScMarkType, type ScViewData } from "../view/viewdata";

export const SID_SAMPLING_DIALOG = 26171;

/** Original active reference edit in the Sampling child. */
export type SamplingField = "input" | "output";

/** Original method toggles. */
export type SamplingMethod = "periodic" | "random";

/** Native Sampling result and repaint request. */
export interface SamplingResult {
  readonly written: boolean;
  readonly modifiedRange: ScRange;
}

/** Uses the original simple-block and editable selection admission. @param view - Source worksheet. @returns Whether the slot can open. */
export function CanSample(view: ScViewData): boolean {
  const area = new ScRange();
  const mark = view.GetSimpleArea(area);
  if (mark !== ScMarkType.SC_MARK_SIMPLE && mark !== ScMarkType.SC_MARK_SIMPLE_FILTERED)
    return false;
  const [left, top, , right, bottom] = area.GetVars();
  return ScEditableTester.CreateAndTestSelectedBlock(
    view.GetDocument(),
    left,
    top,
    right,
    bottom,
    view.GetMarkData(),
  ).IsEditable();
}

/** Formats the output point using the original same-sheet or 3D convention. @param doc - Workbook. @param position - First output cell. @param tab - Reference sheet. @returns Displayed absolute position. */
function FormatOutput(doc: ScDocument, position: ScAddress, tab: number): string {
  const value = position.Format(
    position.Tab() === tab ? ScRefFlags.ADDR_ABS : ScRefFlags.ADDR_ABS_3D,
    doc,
    new ScAddress.Details(doc.GetAddressConvention(), 0, 0),
  );
  try {
    return text(value);
  } finally {
    value.dispose();
  }
}

/** Chooses the last row of every original input period. @param first - First input row. @param last - Last input row. @param period - Original Period value. @returns Input rows in source order. */
function* PerformPeriodicSampling(first: number, last: number, period: number) {
  for (let row = first + period - 1; row <= last; row += period) yield row;
}

/** Chooses the original random rows and resolves a repeated draw forwards first. @param first - First input row. @param population - Input rows. @param size - Number of draws. @param replacement - Whether samples can repeat. @returns Chosen input rows. */
function* PerformRandomSampling(
  first: number,
  population: number,
  size: number,
  replacement: boolean,
) {
  if (!replacement && size > population) return;
  const used = replacement ? undefined : new Uint8Array(population);
  for (let count = 0; count < size; count++) {
    let chosen = Math.floor(Math.random() * population);
    if (used) {
      if (used[chosen]) {
        for (let distance = 1; ; distance++) {
          const after = chosen + distance;
          const before = chosen - distance;
          if (after < population && !used[after]) {
            chosen = after;
            break;
          }
          if (before >= 0 && !used[before]) {
            chosen = before;
            break;
          }
        }
      }
      used[chosen] = 1;
    }
    yield first + chosen;
  }
}

/** Applies the original remaining-population probability while retaining input order. @param first - First input row. @param population - Input rows. @param size - Number to draw. @returns Source-ordered input rows. */
function* PerformRandomSamplingKeepOrder(first: number, population: number, size: number) {
  for (let offset = 0; size > 0; offset++) {
    if ((population - offset) * Math.random() >= size) continue;
    yield first + offset;
    size--;
  }
}

/** Owns the original worksheet selection and source sampling widget settings. */
export class ScSamplingDialog {
  readonly document: ScDocument;
  private readonly referenceTab: number;
  inputText = "";
  outputText = "";
  input: ScRange | undefined;
  output: ScAddress | undefined;
  method: SamplingMethod = "periodic";
  withReplacement = false;
  keepOrder = true;
  sampleSize = 1;
  period = 1;
  private lastSampleSize = 1;
  private lastPeriod = 1;

  /** Seeds the original selected input range and leaves the output unset. @param view - Current Calc view. @returns Native draft. */
  constructor(view: ScViewData) {
    this.document = view.GetDocument();
    this.referenceTab = view.CurrentTabForData();
    const input = new ScRange();
    view.GetSimpleArea(input);
    this.SetReference("input", input);
  }

  /** Checks the original dialog admission for the two reference fields. @returns Whether both fields are valid. */
  CanSample(): boolean {
    return !!this.input && !!this.output;
  }

  /** Stores native single-reference text or marks the field invalid. @param field - Edited reference widget. @param value - Visible range text. @returns Nothing. */
  SetText(field: SamplingField, value: string): void {
    if (field === "input") this.inputText = value;
    else this.outputText = value;
    const areas = ParseWithNames(value, this.document, this.referenceTab);
    const range = areas?.size() === 1 ? areas.at(0) : undefined;
    if (field === "input") {
      this.input = range;
      if (range) this.LimitSampleSizeAndPeriod();
    } else if (range) this.SetOutput(range, !range.aStart.equals(range.aEnd));
    else this.output = undefined;
  }

  /** Updates the source input or destination from the original grid reference. @param field - Active edit. @param range - Picked worksheet range. @returns Nothing. */
  SetReference(field: SamplingField, range: ScRange): void {
    if (field === "input") {
      this.input = new ScRange(range);
      this.inputText = FormatNameReference(this.document, range);
      this.LimitSampleSizeAndPeriod();
    } else this.SetOutput(range, true);
  }

  /** Uses the original first destination cell and adopts the drawn row count. @param range - Original destination selection. @param format - Whether to format the cropped cell. @returns Nothing. */
  private SetOutput(range: ScRange, format: boolean): void {
    this.output = new ScAddress(range.aStart);
    if (format) this.outputText = FormatOutput(this.document, this.output, this.referenceTab);
    const size = range.aEnd.Row() - range.aStart.Row() + 1;
    this.SetSampleSize(size > 1 ? size : this.sampleSize);
  }

  /** Matches the source periodic toggle and its forced checkbox state. @param method - Native method. @returns Nothing. */
  SetMethod(method: SamplingMethod): void {
    this.method = method;
    if (method === "periodic") {
      this.withReplacement = false;
      this.keepOrder = true;
    }
  }

  /** Enables repeated draws and switches Keep order off when appropriate. @param checked - New checkbox state. @returns Nothing. */
  SetWithReplacement(checked: boolean): void {
    this.withReplacement = checked;
    if (checked) this.keepOrder = false;
    else this.SetSampleSize(this.sampleSize);
  }

  /** Keeps the native ordered mode without replacement. @param checked - New checkbox state. @returns Nothing. */
  SetKeepOrder(checked: boolean): void {
    this.keepOrder = checked;
    if (checked) this.SetWithReplacement(false);
  }

  /** Returns the original population bounds. @returns Number of source rows. */
  GetPopulationSize(): number {
    return this.input ? this.input.aEnd.Row() - this.input.aStart.Row() + 1 : 0;
  }

  /** Retains the original last adjustment value and limits it for draws without replacement. @param value - New sample size. @returns Nothing. */
  SetSampleSize(value: number): void {
    const limit = this.withReplacement ? 2147483647 : this.GetPopulationSize();
    this.sampleSize = Math.max(1, Math.min(Math.round(value), limit));
    this.lastSampleSize = this.sampleSize;
  }

  /** Retains the original period within the input population. @param value - New period. @returns Nothing. */
  SetPeriod(value: number): void {
    this.period = Math.max(1, Math.min(Math.round(value), this.GetPopulationSize()));
    this.lastPeriod = this.period;
  }

  /** Updates the original spin constraints after changing the input range. @returns Nothing. */
  private LimitSampleSizeAndPeriod(): void {
    const population = this.GetPopulationSize();
    if (!this.withReplacement && population <= this.lastSampleSize)
      this.sampleSize = Math.max(1, population);
    if (population <= this.lastPeriod) this.period = Math.max(1, population);
  }

  /** Chooses the original method for one worksheet column. @param first - First input row. @param last - Last input row. @returns Native sampled input rows. */
  private SelectedRows(first: number, last: number): Iterable<number> {
    if (this.method === "periodic") return PerformPeriodicSampling(first, last, this.period);
    const population = last - first + 1;
    const size = this.sampleSize;
    return this.keepOrder
      ? PerformRandomSamplingKeepOrder(first, population, size)
      : PerformRandomSampling(first, population, size, this.withReplacement);
  }

  /** Reads each sampled numeric value from the live worksheet and writes the original compound action. @param shell - Live Calc shell. @returns Native output status. */
  PerformSampling(shell: ScDocShell): SamplingResult | undefined {
    const { document, input, output } = this;
    if (!input || !output || document !== shell.GetDocument()) return;
    const manager = shell.GetUndoManager();
    const func = shell.GetDocFunc();
    const { aStart, aEnd } = input;
    let outTab = output.Tab();
    let outRow = output.Row();
    let written = false;
    manager.EnterListAction("Sampling", "Sampling");
    try {
      for (let tab = aStart.Tab(); tab <= aEnd.Tab(); tab++, outTab++) {
        if (!document.FetchTable(outTab)) break;
        let outCol = output.Col();
        for (
          let col = aStart.Col();
          col <= aEnd.Col() && document.ValidCol(outCol);
          col++, outCol++
        ) {
          outRow = output.Row();
          for (const row of this.SelectedRows(aStart.Row(), aEnd.Row())) {
            if (!document.ValidRow(outRow)) break;
            const value = document.GetValue(new ScAddress(col, row, tab));
            if (func.SetValueCell(new ScAddress(outCol, outRow, outTab), value, true))
              written = true;
            outRow++;
          }
        }
      }
    } finally {
      manager.LeaveListAction();
      shell.ResolveSpilledOutputs();
    }
    // The original repaint endpoint uses the incremented output sheet for both tab and column.
    return { written, modifiedRange: new ScRange(output, new ScAddress(outTab, outRow, outTab)) };
  }
}
