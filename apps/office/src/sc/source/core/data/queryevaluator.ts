/** @fileoverview Native Calc query evaluation for worksheet filtering and referenced-cell lookups. */
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { text } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { approxEqual } from "../../../../sal/inc/rtl/math";
import { ScAddress } from "../../../inc/address";
import type { ScRefCellValue } from "../../../inc/cellvalue";
import type { ScDocument } from "../../../inc/document";
import { ScGlobal, ScQueryConnect, ScQueryOp } from "../../../inc/global";
import { ScCellFormat } from "../tool/cellform";
import { GetCollator, type ScQueryEntry } from "../tool/queryentry";
import type {
  ExcelQueryEntry,
  ScDBQueryItem,
  ScQueryParam,
  ScQueryParamEntry,
} from "../tool/queryparam";
import { OpCode } from "../../../../formula/inc/opcode";

/** Value and original output text used by the native filter list. */
export interface ScFilterValue {
  readonly text: string;
  readonly value?: number;
  readonly empty: boolean;
}

/** Reads a native cell's filter comparison value and displayed list text. @param doc - Workbook. @param at - Cell address. @returns Numeric or textual filter value. */
export function GetFilterValue(doc: ScDocument, at: ScAddress): ScFilterValue {
  const cell = doc.GetRefCellValue(at);
  if (cell.isEmpty()) return { text: "", empty: true };
  const formula = cell.getFormula();
  const error = formula?.GetErrCode() ?? FormulaError.NONE;
  const output = error
    ? ScGlobal.GetErrorString(error)
    : ScCellFormat.GetOutputString(doc, at, cell);
  try {
    const display = text(output);
    if (!error && cell.hasNumeric())
      return {
        text: display,
        value: formula ? formula.GetValue() : cell.getDouble(),
        empty: false,
      };
    return { text: display, empty: cell.hasEmptyValue() };
  } finally {
    output.dispose();
  }
}

/** Original numeric/text comparisons for equality and less-or-equal lookup queries. */
export class ScQueryEvaluator {
  /** Captures the searched document and criteria. @param document - Actual document. @param entry - One active query criterion. @returns Evaluator. */
  constructor(
    private readonly document: ScDocument,
    private readonly entry: ScQueryEntry,
  ) {}

  /** Evaluates one cell with native input-string formatting and number matching. @param cell - Borrowed candidate. @param address - Candidate position. @param ordered - Whether to test the ordered relation as well as exact equality. @param entry - Prepared query item. @returns Exact result and ordered comparison when defined. */
  evaluate(
    cell: ScRefCellValue,
    address: ScAddress,
    ordered: boolean,
    entry = this.entry,
  ): {
    equal: boolean;
    order?: number;
  } {
    const key = entry.item;
    const formula = cell.getFormula();
    const error = formula?.GetErrCode() ?? FormulaError.NONE;
    if (typeof key === "number") {
      if (error !== FormulaError.NONE || !cell.hasNumeric()) return { equal: false };
      const value = formula ? formula.GetValue() : cell.getDouble();
      const equal = approxEqual(value, key);
      return { equal, order: equal ? 0 : value < key ? -1 : 1 };
    }
    const context = this.document.GetNonThreadedContext();
    const format = this.document.GetPattern(address)?.GetNumberFormat(context) ?? 0;
    const candidate =
      error !== FormulaError.NONE
        ? ScGlobal.GetErrorString(error)
        : ScCellFormat.GetInputString(cell, format, context, this.document, true);
    const shared = this.document.GetSharedStringPool().intern(candidate);
    try {
      const equal = entry.matchesText(candidate, text(shared.getIgnoreCaseString()));
      if (!ordered || (error === FormulaError.NONE && cell.hasNumeric())) return { equal };
      return { equal, order: GetCollator().compare(text(candidate), key.text) };
    } finally {
      shared.dispose();
      candidate.dispose();
    }
  }

  /** Applies Excel query relations and empty-cell handling to one worksheet value. @param cell - Borrowed worksheet candidate. @param address - Candidate position. @param query - Parsed criterion. @returns Match. */
  matchesCriterion(cell: ScRefCellValue, address: ScAddress, query: ExcelQueryEntry): boolean {
    const { isEmpty, matchEmpty, lexical, operation } = query;
    if (isEmpty !== undefined) return isEmpty === cell.isEmpty();
    if (cell.hasEmptyValue()) return matchEmpty ?? false;
    const textMatch = operation === OpCode.ocEqual || operation === OpCode.ocNotEqual;
    let result = this.evaluate(cell, address, !textMatch);
    if (textMatch && typeof this.entry.item === "number" && result.order === undefined) {
      if (lexical) result = this.evaluate(cell, address, false, lexical);
      else return operation === OpCode.ocNotEqual;
    }
    if (textMatch) return result.equal === (operation === OpCode.ocEqual);
    const order = result.order;
    if (order === undefined) return false;
    switch (operation) {
      case OpCode.ocLess:
        return order < 0;
      case OpCode.ocLessEqual:
        return order <= 0;
      case OpCode.ocGreater:
        return order > 0;
      default:
        return order >= 0;
    }
  }

  /** Evaluates one native field criterion against the actual cell. @param cell - Candidate cell. @param entry - Native comparison. @param caseSensitive - Whether case participates. @returns Query match. */
  static ValidQueryValue(
    cell: ScFilterValue,
    entry: ScQueryParamEntry,
    caseSensitive: boolean,
  ): boolean {
    if (entry.empty !== undefined) return cell.empty === entry.empty;
    const op = entry.eOp;
    return entry.items.some(
      /** Compares one alternative from the native value list. @param item - Accepted value. @returns Whether matched. */ (
        item,
      ) => ScQueryEvaluator.MatchQueryItem(cell, item, op, caseSensitive),
    );
  }

  /** Performs a native scalar comparison for normal in-place filtering. @param cell - Candidate. @param item - Native query operand. @param op - Comparison operation. @param caseSensitive - Native case option. @returns Match. */
  private static MatchQueryItem(
    cell: ScFilterValue,
    item: ScDBQueryItem,
    op: ScQueryOp,
    caseSensitive: boolean,
  ): boolean {
    let order: number;
    if (item.type === "number") {
      if (cell.value === undefined) return op === ScQueryOp.SC_NOT_EQUAL;
      order = approxEqual(cell.value, item.value) ? 0 : cell.value < item.value ? -1 : 1;
    } else if (item.type === "string") {
      const lhs = caseSensitive ? cell.text : cell.text.toLocaleUpperCase();
      const rhs = caseSensitive ? item.value : item.value.toLocaleUpperCase();
      switch (op) {
        case ScQueryOp.SC_CONTAINS:
          return lhs.includes(rhs);
        case ScQueryOp.SC_DOES_NOT_CONTAIN:
          return !lhs.includes(rhs);
        case ScQueryOp.SC_BEGINS_WITH:
          return lhs.startsWith(rhs);
        case ScQueryOp.SC_DOES_NOT_BEGIN_WITH:
          return !lhs.startsWith(rhs);
        case ScQueryOp.SC_ENDS_WITH:
          return lhs.endsWith(rhs);
        case ScQueryOp.SC_DOES_NOT_END_WITH:
          return !lhs.endsWith(rhs);
        default:
          order = GetCollator(!caseSensitive).compare(cell.text, item.value);
      }
    } else return false;
    switch (op) {
      case ScQueryOp.SC_EQUAL:
        return order === 0;
      case ScQueryOp.SC_NOT_EQUAL:
        return order !== 0;
      case ScQueryOp.SC_LESS:
        return order < 0;
      case ScQueryOp.SC_GREATER:
        return order > 0;
      case ScQueryOp.SC_LESS_EQUAL:
        return order <= 0;
      case ScQueryOp.SC_GREATER_EQUAL:
        return order >= 0;
      default:
        return false;
    }
  }

  /** Combines AND groups separated by OR in the original row query order. @param doc - Workbook. @param query - Source descriptor. @param row - Candidate worksheet row. @param ignoredField - Column whose filter is omitted from popup availability. @returns Whether the row passes. */
  static ValidQuery(
    doc: ScDocument,
    query: ScQueryParam,
    row: number,
    ignoredField?: number,
  ): boolean {
    let group: boolean | undefined;
    for (const entry of query.entries) {
      if (entry.nField === ignoredField) continue;
      if (group !== undefined && entry.eConnect === ScQueryConnect.SC_OR) {
        if (group) return true;
        group = undefined;
      }
      if (group === false) continue;
      group = ScQueryEvaluator.ValidQueryValue(
        GetFilterValue(doc, new ScAddress(entry.nField, row, query.nTab)),
        entry,
        query.bCaseSens,
      );
    }
    return group ?? true;
  }
}
