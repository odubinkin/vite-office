/** @fileoverview Original Calc reference finder for toggling an address's absolute flags. */
import { RID_STRLIST_FUNCTION_NAMES_ENGLISH } from "../../../../formula/inc/core_resource";
import { FormulaGrammar, type AddressConvention } from "../../../../formula/inc/grammar";
import { OpCode } from "../../../../formula/inc/opcode";
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScAddressDetails, ScRefFlags } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { FindExternalReferencePrefix } from "./compiler.external";

const delimiters = new Set("=()+-*/^& {}<>:\n\0");
const separator = RID_STRLIST_FUNCTION_NAMES_ENGLISH.get(OpCode.ocSep);
const convention = FormulaGrammar.AddressConvention;
const absolute = ScRefFlags.COL_ABS | ScRefFlags.ROW_ABS | ScRefFlags.TAB_ABS;

/** Identifies a character outside native formula delimiters. @param char - UTF-16 code unit. @returns Whether the unit belongs to a segment. */
function isText(char: string | undefined): boolean {
  return char !== undefined && !delimiters.has(char) && char !== separator;
}

/** Scans forward through a formula segment including quoted names or R1C1 offsets. @param input - Formula. @param start - First character. @param end - Last character to examine. @param r1c1 - Whether bracketed offsets form one segment. @returns Exclusive end. */
function findEnd(input: string, start: number, end: number, r1c1: boolean): number {
  let quoted = false;
  let index = start;
  for (; index <= end; ++index) {
    const char = input[index];
    if (char === "'") quoted = !quoted;
    else if (!quoted && r1c1 && char === "[") {
      const close = input.indexOf("]", index + 1);
      if (close < 0 || close > end) return end + 1;
      index = close;
    } else if (!quoted && !isText(char)) break;
  }
  return index;
}

/** Expands an A1 selection to native text boundaries. @param input - Formula. @param start - Selection start. @param end - Selection end. @returns Inclusive bounds. */
function expandA1(input: string, start: number, end: number): [number, number] {
  let quoted = false;
  while (start > 0) {
    const char = input[start - 1];
    if (char === "'") quoted = !quoted;
    else if (!quoted && !isText(char)) break;
    --start;
  }
  if (end) --end;
  while (end + 1 < input.length && isText(input[end + 1])) ++end;
  return [start, end];
}

/** Expands an R1C1 selection while accounting for bracketed negative offsets. @param input - Formula. @param start - Selection start. @param end - Selection end. @returns Inclusive bounds. */
function expandR1C1(input: string, start: number, end: number): [number, number] {
  if (start > 0) {
    for (--start; start > 0; --start) {
      const char = input[start];
      if (char === "'" || char === "]") {
        const open = input.lastIndexOf(char === "]" ? "[" : "'", start - 1);
        start = Math.max(0, open);
        if (start === 0) break;
      } else if (!isText(char)) {
        ++start;
        break;
      }
    }
  }
  return [start, findEnd(input, end, input.length - 1, true)];
}

/** Advances the original bit cycle and suppresses the tab bit for unqualified addresses. @param flags - Parsed address flags. @returns Updated flags. */
function nextFlags(flags: ScRefFlags): ScRefFlags {
  const mask = flags & ScRefFlags.TAB_3D ? absolute : absolute & ~ScRefFlags.TAB_ABS;
  return ((flags & ~absolute) | (((flags & absolute) - 1) & mask)) as ScRefFlags;
}

/** Preserves the formula text and selected range of converted references. */
export class ScRefFinder {
  private found = 0;
  private selStart = 0;
  private selEnd = 0;
  private readonly details: ScAddressDetails;

  /** Keeps the same address convention and base as the native formula editor. @param formula - Text being edited. @param position - Formula address. @param document - Workbook sheets and limits. @param addressConvention - Active reference convention. @returns Finder. */
  constructor(
    private formula: string,
    position: ScAddress,
    private readonly document: ScDocument,
    addressConvention: AddressConvention = convention.CONV_OOO,
  ) {
    this.details = new ScAddressDetails(addressConvention, position);
  }

  /** Returns the current formula spelling. @returns Formula. */
  GetText(): string {
    return this.formula;
  }

  /** Returns the number of addresses converted during the last toggle. @returns Count. */
  GetFound(): number {
    return this.found;
  }

  /** Returns the first converted reference start. @returns UTF-16 offset. */
  GetSelStart(): number {
    return this.selStart;
  }

  /** Returns the last converted reference end. @returns Exclusive UTF-16 offset. */
  GetSelEnd(): number {
    return this.selEnd;
  }

  /** Toggles every parseable reference in the expanded selection. @param start - First selection endpoint. @param end - Second selection endpoint. @returns Nothing. */
  ToggleRel(start: number, end: number): void {
    const input = this.formula;
    if (!input.length) return;
    if (end < start) [start, end] = [end, start];
    const r1c1 = this.details.eConv === convention.CONV_XL_R1C1;
    [start, end] = (r1c1 ? expandR1C1 : expandA1)(input, start, end);
    this.found = 0;
    let result = input.slice(0, start);
    for (let cursor = start; cursor <= end;) {
      let segment = cursor;
      while (segment <= end && !isText(input[segment])) ++segment;
      const limit = findEnd(input, segment, end, r1c1);
      result += input.slice(cursor, segment);
      const original = input.slice(segment, limit);
      const converted = this.ToggleAddress(original);
      if (converted !== undefined) {
        if (!this.found) this.selStart = result.length;
        this.selEnd = result.length + converted.length;
        ++this.found;
      }
      result += converted ?? original;
      cursor = limit;
    }
    this.formula = result + input.slice(end + 1);
  }

  /** Parses a single segment with Calc's address owner and preserves an external prefix verbatim. @param source - Original segment. @returns Converted address, if recognized. */
  private ToggleAddress(source: string): string | undefined {
    if (!source) return undefined;
    const syntax = this.details.eConv;
    const excel =
      syntax === convention.CONV_XL_A1 ||
      syntax === convention.CONV_XL_OOX ||
      syntax === convention.CONV_XL_R1C1;
    const prefix = FindExternalReferencePrefix(source, excel)?.[0] ?? "";
    // Other Excel workbook and sheet-span headers are outside the local address parser.
    const addressText = source.slice(prefix.length);
    if (
      excel &&
      (addressText.startsWith("[") ||
        (addressText.startsWith("'") && !/^'(?:[^'[]|'')+'!/u.test(addressText)))
    )
      return undefined;
    const input = unicode(addressText);
    const address = new ScAddress();
    try {
      const flags = address.Parse(input, this.document, this.details);
      if (!(flags & ScRefFlags.VALID)) return undefined;
      if (prefix) address.SetTab(0);
      const formatted = address.Format(nextFlags(flags), this.document, this.details);
      try {
        return prefix + text(formatted);
      } finally {
        formatted.dispose();
      }
    } finally {
      input.dispose();
    }
  }
}
