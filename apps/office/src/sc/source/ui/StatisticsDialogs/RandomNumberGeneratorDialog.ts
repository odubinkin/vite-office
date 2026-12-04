/** @fileoverview Original modeless Calc Random Number Generator draft and application. */
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { round } from "../../../../sal/inc/rtl/math";
import { ScAddress, ScRange, ScRefFlags } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { AutoCalcSwitch } from "../../../inc/scopetools";
import { RutlNameScope, ScRangeUtil } from "../../core/tool/rangeutl";
import type { ScDocShell } from "../docshell/docsh";
import { ScEditableTester } from "../docshell/editable";
import { FormatNameReference } from "../namedlg/namedefdlg";
import { ScMarkType, type ScViewData } from "../view/viewdata";
import { CreateRandomSampler, RandomDistribution as D } from "./random-distributions";

export const SID_RANDOM_NUMBER_GENERATOR_DIALOG = 26170;

/** Distribution entries in the original combo box order. */
export const randomDistributions = [
  [D.Uniform, "Uniform"],
  [D.UniformInteger, "Uniform Integer"],
  [D.Normal, "Normal"],
  [D.Cauchy, "Cauchy"],
  [D.Bernoulli, "Bernoulli"],
  [D.Binomial, "Binomial"],
  [D.ChiSquared, "Chi Squared"],
  [D.Geometric, "Geometric"],
  [D.NegativeBinomial, "Negative Binomial"],
  [D.Poisson, "Poisson"],
] as const;

/** Native numeric adjustment and rounding details for one spin button. */
export interface RandomParameter {
  readonly label: string;
  readonly min: number;
  readonly max: number;
  readonly step: number;
  readonly digits: number;
}

const number = { min: -214748.3648, max: 214748.3647, step: 1, digits: 4 };
const integer = { min: -2147483648, max: 2147483647, step: 1, digits: 0 };
const probability = { ...number, label: "p Value", min: 0, max: 1, step: 0.1 };
const trials = { ...integer, label: "Number of Trials", min: 0 };
const parameters: Readonly<Record<D, readonly [RandomParameter, RandomParameter?]>> = {
  [D.Uniform]: [
    { ...number, label: "Minimum" },
    { ...number, label: "Maximum" },
  ],
  [D.UniformInteger]: [
    { ...integer, label: "Minimum" },
    { ...integer, label: "Maximum" },
  ],
  [D.Normal]: [
    { ...number, label: "Mean" },
    { ...number, label: "Standard Deviation" },
  ],
  [D.Cauchy]: [
    { ...number, label: "Median" },
    { ...number, label: "Sigma" },
  ],
  [D.Bernoulli]: [probability],
  [D.Binomial]: [probability, trials],
  [D.ChiSquared]: [{ ...number, label: "nu Value", min: 0.0001 }],
  [D.Geometric]: [probability],
  [D.NegativeBinomial]: [probability, trials],
  [D.Poisson]: [{ ...number, label: "Mean", min: 0.1, step: 0.1 }],
};

/** Applies the numeric adjustment of the source spin button. @param value - Entered value. @param parameter - Native adjustment. @returns Its represented value. */
function NormalizeParameter(value: number, parameter: RandomParameter): number {
  return round(Math.min(parameter.max, Math.max(parameter.min, value)), parameter.digits);
}

/** Checks block state for the original modeless generator slot. @param view - Active worksheet. @returns Whether the slot is enabled. */
export function CanFillRandomNumbers(view: ScViewData): boolean {
  const area = new ScRange();
  const type = view.GetSimpleArea(area);
  if (
    (type !== ScMarkType.SC_MARK_SIMPLE && type !== ScMarkType.SC_MARK_SIMPLE_FILTERED) ||
    view.SelectionForbidsCellFill()
  )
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

/** Owns the original range edit and distribution controls for the lifetime of one child window. */
export class ScRandomNumberGeneratorDialog {
  readonly document: ScDocument;
  rangeText = "";
  range: ScRange | undefined;
  distribution = D.Uniform;
  first = 0;
  second = 1;
  customSeed = false;
  seed = 0;
  rounding = false;
  decimalPlaces = 1;
  private readonly referenceTab: number;

  /** Initializes the original selection and default Uniform values. @param view - Source sheet view. @returns Modeless draft. */
  constructor(view: ScViewData) {
    this.document = view.GetDocument();
    this.referenceTab = view.CurrentTabForData();
    const range = new ScRange();
    view.GetSimpleArea(range);
    this.SetReference(range);
  }

  /** Accepts one original cell range or named reference in the document convention. @param value - Reference edit text. @returns Nothing. */
  SetRangeText(value: string): void {
    this.rangeText = value;
    this.range = undefined;
    if (!value || value.includes(";")) return;
    const { document, referenceTab } = this;
    const range = new ScRange(new ScAddress(0, 0, referenceTab));
    const native = unicode(value);
    try {
      const details = new ScAddress.Details(document.GetAddressConvention(), 0, 0);
      const flags = range.ParseAny(native, document, details);
      if (flags & ScRefFlags.VALID) {
        if (!(flags & ScRefFlags.TAB_3D)) range.aStart.SetTab(referenceTab);
        if (!(flags & ScRefFlags.TAB2_3D)) range.aEnd.SetTab(range.aStart.Tab());
      } else if (
        !ScRangeUtil.MakeRangeFromName(
          value,
          document,
          new ScAddress(0, 0, referenceTab),
          range,
          RutlNameScope.Names,
        )
      )
        return;
      if (!document.FetchTable(range.aStart.Tab()) || !document.FetchTable(range.aEnd.Tab()))
        return;
      range.PutInOrder();
      this.range = range;
    } finally {
      native.dispose();
    }
  }

  /** Transfers the selected worksheet reference to the original range edit. @param range - Native worksheet selection. @returns Nothing. */
  SetReference(range: ScRange): void {
    this.range = new ScRange(range);
    this.rangeText = FormatNameReference(this.document, range);
  }

  /** Reconfigures the original numeric controls when the distribution changes. @param value - Selected source distribution. @returns Nothing. */
  SetDistribution(value: D): void {
    this.distribution = value;
    const [first, second] = this.GetParameters();
    this.first = NormalizeParameter(
      value === D.ChiSquared || value === D.Poisson ? 1 : this.first,
      first,
    );
    if (second) this.second = NormalizeParameter(this.second, second);
  }

  /** Supplies the source spin buttons and their current bounds. @returns Visible parameter controls. */
  GetParameters(): readonly [RandomParameter, RandomParameter?] {
    return parameters[this.distribution];
  }

  /** Applies the original coupled Minimum and Maximum handlers. @param index - Source spin identity. @param value - Entered value. @returns Nothing. */
  SetParameter(index: 0 | 1, value: number): void {
    const settings = this.GetParameters()[index];
    if (!settings) return;
    const param = NormalizeParameter(value, settings);
    if (index === 0) this.first = param;
    else this.second = param;
    if (
      (this.distribution === D.Uniform || this.distribution === D.UniformInteger) &&
      this.first > this.second
    ) {
      if (index === 0) this.second = param;
      else this.first = param;
    }
  }

  /** Toggles the source enable-seed checkbox. @param enabled - Native checked state. @returns Nothing. */
  EnableSeed(enabled: boolean): void {
    this.customSeed = enabled;
  }

  /** Applies the original seed spin limits. @param value - Entered seed. @returns Nothing. */
  SetSeed(value: number): void {
    this.seed = Math.min(10000000000, Math.max(0, Math.round(value)));
  }

  /** Toggles the original enable-rounding checkbox. @param enabled - Native checked state. @returns Nothing. */
  EnableRounding(enabled: boolean): void {
    this.rounding = enabled;
  }

  /** Applies the original decimal-places spin limits. @param value - Entered decimal places. @returns Nothing. */
  SetDecimalPlaces(value: number): void {
    this.decimalPlaces = Math.min(255, Math.max(1, Math.round(value)));
  }

  /** Generates the original sheet-column-row sequence as one distribution history action. @param shell - Live workbook owner. @returns Whether numbers were written. */
  GenerateNumbers(shell: ScDocShell): boolean {
    const { range, document, distribution } = this;
    if (!range || document !== shell.GetDocument()) return false;
    const seed = this.customSeed
      ? this.seed
      : Math.floor(((performance.timeOrigin + performance.now()) % 1000) * 1e6);
    const sample = CreateRandomSampler(distribution, this.first, this.second, seed);
    const decimals = (this.decimalPlaces << 24) >> 24;
    const title = randomDistributions.find(
      /** Resolves the original localized history suffix. @param entry - Distribution choice. @returns Whether it matches. */
      ([id]) => id === distribution,
    )?.[1];
    const label = "Random (" + title + ")";
    const manager = shell.GetUndoManager();
    const { aStart, aEnd } = range;
    const calc = new AutoCalcSwitch(document, false);
    manager.EnterListAction(label, label);
    let written = false;
    try {
      const count = aEnd.Row() - aStart.Row() + 1;
      const values = new Array<number>(count);
      for (let tab = aStart.Tab(); tab <= aEnd.Tab(); tab++) {
        for (let col = aStart.Col(); col <= aEnd.Col(); col++) {
          for (let offset = 0; offset < count; offset++) {
            const value = sample();
            values[offset] = this.rounding ? round(value, decimals) : value;
          }
          if (shell.GetDocFunc().SetValueCells(new ScAddress(col, aStart.Row(), tab), values))
            written = true;
        }
      }
    } finally {
      manager.LeaveListAction();
      calc.Dispose();
      shell.ResolveSpilledOutputs();
    }
    return written;
  }
}
