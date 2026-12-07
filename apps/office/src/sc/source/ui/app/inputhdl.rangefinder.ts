/** @fileoverview Original RangeFinder formula token scanning and managed edit span projection. */
import { EPaM } from "../../../../editeng/inc/EPaM";
import { ESelection } from "../../../../editeng/inc/ESelection";
import { FormulaGrammar } from "../../../../formula/inc/grammar";
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange, ScRefFlags, applyStartToEndFlags } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { ScRangeFindData, ScRangeFindList } from "./rfindlst";

const RANGEFIND_MAX = 128;
const absolute = ScRefFlags.COL_ABS | ScRefFlags.ROW_ABS | ScRefFlags.TAB_ABS;
const validSecond = ScRefFlags.COL2_VALID | ScRefFlags.ROW2_VALID | ScRefFlags.TAB2_VALID;

/** Resolves an EditEngine paragraph position in the shared browser draft. @param input - Actual edit text. @param position - Native paragraph/index. @returns UTF-16 draft offset. */
export function RangeFinderOffset(input: string, position: Readonly<EPaM>): number {
  let offset = 0;
  for (let paragraph = 0; paragraph < position.nPara; paragraph++) {
    const line = input.indexOf("\n", offset);
    if (line < 0) return input.length;
    offset = line + 1;
  }
  return Math.min(input.length, offset + position.nIndex);
}

/** Parses formula references using the source delimiter and quote rules. @param formula - Actual UTF-16 input. @param document - Native workbook and address convention. @param cursor - Formula origin. @param title - Active workbook title. @param dark - Whether the document background is dark. @returns Ordered original marks, if present. */
export function InitRangeFinder(
  formula: string,
  document: ScDocument,
  cursor: ScAddress,
  title: string,
  dark = false,
): ScRangeFindList | undefined {
  const convention = document.GetAddressConvention();
  const r1c1 = convention === FormulaGrammar.AddressConvention.CONV_XL_R1C1;
  const sheetSeparator =
    convention === FormulaGrammar.AddressConvention.CONV_OOO ||
    convention === FormulaGrammar.AddressConvention.CONV_ODF
      ? "."
      : "!";
  const delimiters = new Set(' !~%"\t\n=()+-*/^&<>;'.replace(sheetSeparator, ""));
  const detail = new ScAddress.Details(convention, cursor.Row(), cursor.Col());
  const position = new EPaM();
  let offset = 0;
  let list: ScRangeFindList | undefined;
  let count = 0;
  /** Advances by one source unit, retaining actual paragraph motion. @returns Nothing. */
  function advance(): void {
    if (formula[offset++] === "\n") {
      position.nPara++;
      position.nIndex = 0;
    } else position.nIndex++;
  }
  while (offset < formula.length && count < RANGEFIND_MAX) {
    while (offset < formula.length && delimiters.has(formula[offset] ?? "")) {
      if (formula[offset] === '"') {
        advance();
        while (offset < formula.length && formula[offset] !== '"') advance();
      }
      if (offset < formula.length) advance();
    }
    const start = offset;
    const selectionStart = new EPaM(position);
    let quoted = false;
    while (offset < formula.length) {
      const unit = formula[offset] ?? "";
      if (unit === "'") quoted = !quoted;
      else if (
        !quoted &&
        delimiters.has(unit) &&
        !(r1c1 && unit === "-" && formula[offset - 1] === "[")
      )
        break;
      advance();
    }
    if (offset <= start) continue;
    const token = unicode(formula.slice(start, offset));
    const range = new ScRange(cursor);
    try {
      let flags: ScRefFlags;
      try {
        flags = range.ParseAny(token, document, detail);
      } catch (error) {
        if (
          error instanceof Error &&
          error.message === "Excel external and sheet-span headers are not implemented"
        )
          continue;
        throw error;
      }
      if (!(flags & ScRefFlags.VALID)) continue;
      if (!(flags & ScRefFlags.TAB_3D)) range.aStart.SetTab(cursor.Tab());
      if (!(flags & ScRefFlags.TAB2_3D)) range.aEnd.SetTab(range.aStart.Tab());
      if (!(flags & validSecond)) flags = applyStartToEndFlags(flags, flags & absolute);
      list ??= new ScRangeFindList(title, dark);
      list.Insert(
        new ScRangeFindData(
          range,
          flags,
          new ESelection(
            selectionStart.nPara,
            selectionStart.nIndex,
            position.nPara,
            position.nIndex,
          ),
        ),
      );
      count++;
    } finally {
      token.dispose();
    }
  }
  return list;
}
