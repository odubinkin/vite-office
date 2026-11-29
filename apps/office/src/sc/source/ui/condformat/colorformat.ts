/** @fileoverview Native ScDataBarSettingsDlg options and worksheet number conversion. */
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { approxEqual } from "../../../../sal/inc/rtl/math";
import { COL_LIGHTRED, Color } from "../../../../tools/inc/color";
import {
  ScAxisPosition,
  ScColorScaleEntryType,
  type ScDataBarFormatData,
} from "../../../inc/colorscale";
import type { ScDocument } from "../../../inc/document";
import type { ConditionalRuleDraft, ConditionalScaleDraft } from "./condformatdlgentry";

/** Data bar fields independent of either threshold and its formula cell. */
export type DataBarAppearance = Readonly<
  Pick<
    ScDataBarFormatData,
    | "maPositiveColor"
    | "mxNegativeColor"
    | "maAxisColor"
    | "mbGradient"
    | "mbNeg"
    | "meAxisPosition"
    | "mnMinLength"
    | "mnMaxLength"
    | "mbOnlyBar"
  >
>;

/** Active text and appearance controls for the original data bar options. */
export interface ScDataBarOptions {
  readonly stops: readonly ConditionalScaleDraft[];
  readonly positive: string;
  readonly negative: string;
  readonly axisColor: string;
  readonly gradient: boolean;
  readonly axis: ScAxisPosition;
  readonly minLength: string;
  readonly maxLength: string;
  readonly onlyBar: boolean;
}

const Stop = ScColorScaleEntryType;

/** Parses a number with the original workbook formatter and the native zero initial output. @param document - Workbook. @param spelling - Editable numeric text. @returns Parsed number. */
export function ParseDataBarNumber(document: ScDocument, spelling: string): number {
  const input = unicode(spelling);
  const result: [number] = [0];
  try {
    document.GetFormatTable().IsNumberFormat(input, [0], result);
    return result[0];
  } finally {
    input.dispose();
  }
}

/** Formats a number using the native input line. @param document - Workbook. @param value - Numeric value. @returns Localized text. */
export function FormatDataBarNumber(document: ScDocument, value: number): string {
  const result = document.GetFormatTable().GetInputLineString(value, 0);
  try {
    return text(result);
  } finally {
    result.dispose();
  }
}

/** Projects a stored RGB value into the browser color field. @param color - Original color. @returns Color text. */
function colorText(color: Readonly<Color>): string {
  return "#" + (color.toUInt32() & 0xffffff).toString(16).padStart(6, "0");
}

/** Reads a browser color field into a native color value. @param spelling - RGB text. @returns Color. */
function readColor(spelling: string): Color {
  return new Color(Number.parseInt(spelling.slice(1), 16));
}

/** Holds the subsidiary dialog's original entry values and independent settings draft. */
export class ScDataBarSettingsDlg {
  readonly initial: ScDataBarOptions;

  /** Reads the staged rule into the original options fields. @param document - Workbook formatter owner. @param rule - Parent data bar rule. @returns Settings model. */
  constructor(
    private readonly document: ScDocument,
    rule: ConditionalRuleDraft,
  ) {
    const data = rule.dataBar;
    this.initial = {
      stops: this.FormatStops(rule.stops, true),
      positive: colorText(data?.maPositiveColor ?? new Color(0x2a6099)),
      negative: colorText(data?.mxNegativeColor ?? COL_LIGHTRED),
      axisColor: colorText(data?.maAxisColor ?? new Color()),
      gradient: data?.mbGradient ?? true,
      axis: data?.meAxisPosition ?? ScAxisPosition.AUTOMATIC,
      minLength: FormatDataBarNumber(document, data?.mnMinLength ?? 0),
      maxLength: FormatDataBarNumber(document, data?.mnMaxLength ?? 100),
      onlyBar: data?.mbOnlyBar ?? false,
    };
  }

  /** Applies the original options validation and produces the parent rule values. @param draft - Submitted options. @returns Accepted rule fields or undefined. */
  GetData(draft: ScDataBarOptions): Pick<ConditionalRuleDraft, "dataBar" | "stops"> | undefined {
    const [lower, upper] = draft.stops;
    if (!lower || !upper || lower.type === Stop.MAX || upper.type === Stop.MIN) return;
    const min = ParseDataBarNumber(this.document, draft.minLength);
    const max = ParseDataBarNumber(this.document, draft.maxLength);
    if (approxEqual(min, max) || min > max || max > 100 || min < 0) return;
    if (lower.type === upper.type && upper.type !== Stop.FORMULA && upper.type !== Stop.AUTO) {
      const from = ParseDataBarNumber(this.document, lower.value);
      const to = ParseDataBarNumber(this.document, upper.value);
      if (approxEqual(from, to) || from > to) return;
    }
    return {
      stops: this.FormatStops(draft.stops, false),
      dataBar: {
        maPositiveColor: readColor(draft.positive),
        mxNegativeColor: readColor(draft.negative),
        maAxisColor: readColor(draft.axisColor),
        mbGradient: draft.gradient,
        mbNeg: true,
        meAxisPosition: draft.axis,
        mnMinLength: min,
        mnMaxLength: max,
        mbOnlyBar: draft.onlyBar,
      },
    };
  }
  /** Normalizes numeric edits using the original input-line formatter. @param stops - Current limit fields. @param includeAutomatic - Whether to format the disabled automatic value. @returns Formatted limits. */
  private FormatStops(
    stops: readonly ConditionalScaleDraft[],
    includeAutomatic: boolean,
  ): readonly ConditionalScaleDraft[] {
    return stops.map(
      /** Formats numeric operands and preserves formulas or unused edit text. @param stop - Original endpoint. @returns Displayed endpoint. */ (
        stop,
      ) => {
        if (stop.type === Stop.FORMULA || stop.type === Stop.MIN || stop.type === Stop.MAX)
          return stop;
        if (stop.type === Stop.AUTO && !includeAutomatic) return stop;
        return {
          ...stop,
          value: FormatDataBarNumber(this.document, ParseDataBarNumber(this.document, stop.value)),
        };
      },
    );
  }
}
