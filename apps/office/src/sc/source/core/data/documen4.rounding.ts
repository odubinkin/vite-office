/** @fileoverview Original Calc RoundValueAsShown using native compiled number-picture sections. */
import { round } from "../../../../sal/inc/rtl/math";
import { SV_COUNTRY_LANGUAGE_OFFSET, SvNumFormatType } from "../../../../svl/inc/zforlist";
import { UNLIMITED_PRECISION } from "../../../../svl/source/numbers/zforlist.defaults";
import type { ScDocument } from "../../../inc/document";
import type { ScInterpreterContext } from "../../../inc/interpretercontext";

/** Rounds a value using the document's display precision and the active native subformat. @param this - Calc document. @param value - Source value. @param key - Workbook number-format key. @param context - Optional interpreter-owned format table. @returns Original rounded numeric value. */
export function RoundValueAsShown(
  this: ScDocument,
  value: number,
  key: number,
  context?: ScInterpreterContext,
): number {
  const format = (context?.GetFormatTable() ?? this.GetFormatTable()).GetEntry(key);
  if (!format) return value;
  const type = format.GetMaskedType();
  if (
    type === SvNumFormatType.DATE ||
    type === SvNumFormatType.TIME ||
    type === SvNumFormatType.DATETIME
  )
    return value;
  let precision = this.GetDocOptions().GetStdPrecision();
  if (key % SV_COUNTRY_LANGUAGE_OFFSET) {
    const index = format.GetSubformatIndex(value);
    precision = format.GetFormatPrecision(index);
    switch (type) {
      case SvNumFormatType.PERCENT:
        precision += 2;
        break;
      case SvNumFormatType.SCIENTIFIC: {
        const exponent = value ? Math.floor(Math.log10(Math.abs(value))) : 0;
        const digits = format.GetFormatIntegerDigits(index);
        const increment = digits > 1 ? exponent % digits : 0;
        precision -= exponent;
        if (increment) precision += increment + (exponent < 0 ? digits : 0);
        break;
      }
      case SvNumFormatType.FRACTION:
        return format.GetRoundFractionValue(value);
      case SvNumFormatType.NUMBER:
      case SvNumFormatType.CURRENCY: {
        const divisor = format.GetThousandDivisorPrecision(index);
        precision =
          divisor === UNLIMITED_PRECISION
            ? this.GetDocOptions().GetStdPrecision()
            : precision - divisor;
        break;
      }
    }
  }
  return precision === UNLIMITED_PRECISION ? value : round(value, precision);
}
