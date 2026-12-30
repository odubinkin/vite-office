/** @fileoverview The source Calc Calculate tab exchanges a ScTpCalcItem with the options dialog. */
import {
  convertLanguageToLocale,
  getConfiguredSystemLanguage,
} from "../../../../i18nlangtag/source/isolang/mslangid";
import { doubleToUStringBuffer, stringToDouble } from "../../../../sal/inc/rtl/math";
import {
  rtl_math_ConversionStatus as Status,
  rtl_math_StringFormat as Format,
} from "../../../../sal/inc/rtl/math-values";
import { OUStringBuffer } from "../../../../sal/inc/rtl/ustrbuf";
import {
  getNumDecimalSep,
  getNumDecimalSepAlt,
  getNumThousandSep,
} from "../../../../unotools/source/i18n/localedatawrapper";
import { UNLIMITED_PRECISION } from "../../../../svl/source/numbers/zforlist.defaults";
import { ScDocOptions, ScTpCalcItem, type ScDocOptionsConstReference } from "../../../inc/docoptio";

/** Source Which ID for ScTpCalcItem. */
export const SID_SCDOCOPTIONS = 26040;
/** Original dates for the three Calculate page radio buttons. */
export const calcNullDates = [
  { day: 30, month: 12, year: 1899, label: "1899-12-30 (default)" },
  { day: 1, month: 1, year: 1900, label: "1900-01-01 (StarCalc 1.0)" },
  { day: 1, month: 1, year: 1904, label: "1904-01-01" },
] as const;

/** Original mutually exclusive formula criteria modes. */
export type FormulaCriteriaMode = "wildcards" | "regexp" | "literal";

/** Captures the application separators used by the Calculate numeric fields. @returns UTF-16 separator units. */
function calculationSeparators() {
  const locale = convertLanguageToLocale(getConfiguredSystemLanguage(), false);
  try {
    const decimal = getNumDecimalSep(locale),
      alternate = getNumDecimalSepAlt(locale),
      group = getNumThousandSep(locale);
    try {
      return {
        decimal: decimal.charAt(0),
        alternate: alternate.isEmpty() ? 0 : alternate.charAt(0),
        group: group.isEmpty() ? 0 : group.charAt(0),
      };
    } finally {
      decimal.dispose();
      alternate.dispose();
      group.dispose();
    }
  } finally {
    locale.dispose();
  }
}

/** Integer adjustments in optcalculatepage.ui. */
export const calcSpinRanges = {
  steps: { min: 1, max: 32767 },
  decimalPlaces: { min: 0, max: 20 },
} as const;

/** Owns the live page draft separately from the source item. */
export class ScTpCalcOptions {
  readonly values: ScDocOptions;
  private readonly oldOptions: ScDocOptions;
  steps = 100;
  minimumChange = "";
  private readonly separators = calculationSeparators();
  decimalPlaces = 0;
  limitDecimals = false;

  /** Reads the incoming calculation item without modifying the document. @param initial - Source calculation options. @returns Draft. */
  constructor(initial: ScDocOptionsConstReference) {
    this.oldOptions = new ScDocOptions(initial);
    this.values = new ScDocOptions(initial);
    this.Reset();
  }

  /** Reloads the source item into the controls. @returns Nothing. */
  Reset(): void {
    this.values.assign(this.oldOptions);
    this.SetSpinValue("steps", this.values.GetIterCount());
    const buffer = new OUStringBuffer();
    try {
      doubleToUStringBuffer(
        buffer,
        this.values.GetIterEps(),
        Format.rtl_math_StringFormat_G,
        6,
        this.separators.decimal,
        true,
      );
      this.minimumChange = String.fromCharCode(...buffer.view());
    } finally {
      buffer.dispose();
    }
    this.limitDecimals = this.values.GetStdPrecision() !== UNLIMITED_PRECISION;
    this.SetSpinValue("decimalPlaces", this.limitDecimals ? this.values.GetStdPrecision() : 0);
  }

  /** Applies the source adjustment after rounding to zero decimal digits. @param field - Calculate control. @param value - Typed text or spin result. @returns Nothing. */
  SetSpinValue(field: keyof typeof calcSpinRanges, value: string | number): void {
    const parsed = typeof value === "number" ? value : this.parseNumber(value);
    if (parsed === undefined) return;
    const { min, max } = calcSpinRanges[field];
    this[field] = Math.max(min, Math.min(max, Math.round(parsed)));
  }

  /** Stages the minimum increment from the numeric field. @param value - Draft increment. @returns Nothing. */
  SetMinimumChange(value: string): void {
    this.minimumChange = value;
  }

  /** Toggles the source general-format limit. @param limit - Whether the limit applies. @returns Nothing. */
  SetLimitDecimals(limit: boolean): void {
    this.limitDecimals = limit;
  }

  /** Reads the normalized criteria mode represented by the source radio group. @returns Mode. */
  GetCriteriaMode(): FormulaCriteriaMode {
    if (this.values.IsFormulaWildcardsEnabled()) return "wildcards";
    return this.values.IsFormulaRegexEnabled() ? "regexp" : "literal";
  }

  /** Updates both native mode flags in the original order. @param mode - Source selection. @returns Nothing. */
  SetCriteriaMode(mode: FormulaCriteriaMode): void {
    this.values.SetFormulaWildcardsEnabled(mode === "wildcards");
    this.values.SetFormulaRegexEnabled(mode === "regexp");
  }

  /** Parses complete numbers with the application decimal and grouping separators. @param text - Raw entry. @returns Value or undefined for an incomplete field. */
  private parseNumber(text: string): number | undefined {
    const source = text.replace(/^ +| +$/gu, "");
    if (!source) return undefined;
    const units = new Uint16Array(source.length);
    for (let i = 0; i < source.length; i++) units[i] = source.charCodeAt(i);
    const { decimal, alternate, group } = this.separators;
    const end: [number] = [0],
      status: [Status] = [Status.rtl_math_ConversionStatus_Ok];
    let parsed = stringToDouble(units, decimal, group, status, end);
    if (alternate && units[end[0]] === alternate)
      parsed = stringToDouble(units, alternate, group, status, end);
    if (
      status[0] !== Status.rtl_math_ConversionStatus_Ok ||
      end[0] !== source.length ||
      !Number.isFinite(parsed)
    )
      return undefined;
    return parsed;
  }

  /** Validates the minimum change before leaving Calculate. @returns Validation error or empty string. */
  Validate(): string {
    const epsilon = this.parseNumber(this.minimumChange);
    if (epsilon === undefined || epsilon <= 0) return "Invalid increment";
    this.values.SetIterEps(epsilon);
    return "";
  }

  /** Copies the validated widgets into their original item. @returns A changed option item. */
  FillItemSet(): ScTpCalcItem | undefined {
    const options = new ScDocOptions(this.values);
    options.SetIterCount(this.steps);
    options.SetStdPrecision(this.limitDecimals ? this.decimalPlaces : UNLIMITED_PRECISION);
    // Criterion queries keep the original cached search mode normalized.
    options.GetFormulaSearchType();
    this.oldOptions.GetFormulaSearchType();
    return options.notEquals(this.oldOptions)
      ? new ScTpCalcItem(SID_SCDOCOPTIONS, options)
      : undefined;
  }
}
