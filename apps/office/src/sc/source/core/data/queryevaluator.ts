/** @fileoverview Native Calc query evaluation for worksheet filtering and referenced-cell lookups. */
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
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
import { GetFilterDate, PrepareDateQuery, type ScFilterDate } from "./queryevaluator.date";
import { GetCellFilterColors, type ScFilterCellColors } from "./table5.filtercolors";
import { isQueryColorItem } from "../tool/queryparam";
import { SearchParam, TextSearch } from "../../../../unotools/source/i18n/textsearch";

/** Value and original output text used by the native filter list. */
export interface ScFilterValue {
  readonly text: string;
  readonly value?: number;
  readonly date?: ScFilterDate;
  readonly empty: boolean;
}

/** Reads a native cell's filter comparison value and displayed list text. @param doc - Workbook. @param at - Cell address. @param identifyDates - Whether native date formatting is needed. @returns Numeric or textual filter value. */
export function GetFilterValue(
  doc: ScDocument,
  at: ScAddress,
  identifyDates = false,
): ScFilterValue {
  const cell = doc.GetRefCellValue(at);
  if (cell.isEmpty()) return { text: "", empty: true };
  const formula = cell.getFormula();
  const error = formula?.GetErrCode() ?? FormulaError.NONE;
  const output = error
    ? ScGlobal.GetErrorString(error)
    : ScCellFormat.GetOutputString(doc, at, cell);
  try {
    const display = text(output);
    if (!error && cell.hasNumeric()) {
      const value = formula ? formula.GetValue() : cell.getDouble();
      const dateValue = identifyDates ? GetFilterDate(doc, at, value) : undefined;
      return { text: display, ...dateValue, value, empty: false };
    }
    return { text: display, empty: cell.hasEmptyValue() };
  } finally {
    output.dispose();
  }
}

/** Cached worksheet pattern search scoped to one native query descriptor. */
export class ScQueryFilterSearch {
  private readonly dates = new Map<string, ReturnType<typeof PrepareDateQuery>>();
  private readonly searches = new Map<string, TextSearch>();

  /** Borrows the workbook search backend. @param doc - Current workbook. @param query - Filter criteria and formatting options. @returns Query search owner. */
  constructor(
    private readonly doc: ScDocument,
    private readonly query: ScQueryParam,
  ) {}

  /** Reuses original formatted date input during query evaluation. @param pattern - Date operand spelling. @returns Prepared date or undefined. */
  GetDate(pattern: string): ReturnType<typeof PrepareDateQuery> {
    if (!this.dates.has(pattern)) this.dates.set(pattern, PrepareDateQuery(this.doc, pattern));
    return this.dates.get(pattern);
  }

  /** Matches one criterion with its native edge and case restrictions. @param value - Cell text. @param pattern - Search expression. @param op - Comparison operation. @returns Match, or undefined for a scalar comparison. */
  Match(value: string, pattern: string, op: ScQueryOp): boolean | undefined {
    const { query, doc } = this;
    const equality = op === ScQueryOp.SC_EQUAL || op === ScQueryOp.SC_NOT_EQUAL;
    const wholeCell = equality && doc.GetDocOptions().IsMatchWholeCell();
    if (query.eSearchType === SearchParam.SearchType.Normal) {
      if (!equality || wholeCell) return;
      const lhs = query.bCaseSens ? value : value.toLocaleUpperCase();
      const rhs = query.bCaseSens ? pattern : pattern.toLocaleUpperCase();
      return lhs.includes(rhs) === (op === ScQueryOp.SC_EQUAL);
    }
    if (!equality && op < ScQueryOp.SC_CONTAINS) return;
    const cacheKey = `${Number(wholeCell)}${pattern}`;
    let search = this.searches.get(cacheKey);
    if (!search) {
      const spelling = unicode(pattern);
      const parameters = new SearchParam(
        spelling,
        query.eSearchType,
        query.bCaseSens,
        126,
        wholeCell,
      );
      try {
        search = new TextSearch(parameters, ScGlobal.getCharClass(), doc.regexMatcherFactory);
        this.searches.set(cacheKey, search);
      } finally {
        parameters.dispose();
        spelling.dispose();
      }
    }
    const candidate = unicode(value);
    const length = candidate.getLength();
    const fromEnd = op === ScQueryOp.SC_ENDS_WITH || op === ScQueryOp.SC_DOES_NOT_END_WITH;
    const start: [number] = [fromEnd ? length : 0];
    const end: [number] = [fromEnd ? 0 : length];
    try {
      let match = fromEnd
        ? search.SearchBackward(candidate, start, end)
        : search.SearchForward(candidate, start, end);
      if (fromEnd) match &&= end[0] === length;
      if (op === ScQueryOp.SC_BEGINS_WITH || op === ScQueryOp.SC_DOES_NOT_BEGIN_WITH)
        match &&= start[0] === 0;
      if (wholeCell) match &&= start[0] === 0 && end[0] === length;
      return op === ScQueryOp.SC_NOT_EQUAL ||
        op === ScQueryOp.SC_DOES_NOT_CONTAIN ||
        op === ScQueryOp.SC_DOES_NOT_BEGIN_WITH ||
        op === ScQueryOp.SC_DOES_NOT_END_WITH
        ? !match
        : match;
    } finally {
      candidate.dispose();
    }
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

  /** Evaluates one native field criterion against the actual cell. @param cell - Candidate cell. @param entry - Native comparison. @param caseSensitive - Whether case participates. @param search - Query pattern evaluator. @param colors - Original cell font and fill. @returns Query match. */
  static ValidQueryValue(
    cell: ScFilterValue,
    entry: ScQueryParamEntry,
    caseSensitive: boolean,
    search?: ScQueryFilterSearch,
    colors?: ScFilterCellColors,
  ): boolean {
    if (entry.empty !== undefined) return cell.empty === entry.empty;
    const op = entry.eOp;
    return entry.items.some(
      /** Compares one alternative from the native value list. @param item - Accepted value. @returns Whether matched. */ (
        item,
      ) => {
        if (isQueryColorItem(item)) return colors?.[item.type].equals(item.value) ?? false;
        if (item.type === "date") {
          const date = search?.GetDate(item.value);
          if (!date) return false;
          const candidate =
            date.dateOnly && cell.date ? { ...cell, value: cell.date.serial } : cell;
          return ScQueryEvaluator.MatchQueryItem(
            candidate,
            { type: "number", value: date.value },
            op,
            caseSensitive,
          );
        }
        const lexical = item.type === "number" ? item.lexical : undefined;
        const operand: ScDBQueryItem =
          lexical !== undefined &&
          (op >= ScQueryOp.SC_CONTAINS ||
            (cell.value === undefined &&
              (op === ScQueryOp.SC_EQUAL || op === ScQueryOp.SC_NOT_EQUAL)))
            ? { type: "string", value: lexical }
            : item;
        return (
          (operand.type === "string" ? search?.Match(cell.text, operand.value, op) : undefined) ??
          ScQueryEvaluator.MatchQueryItem(cell, operand, op, caseSensitive)
        );
      },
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

  /** Combines AND groups separated by OR in the original row query order. @param doc - Workbook. @param query - Source descriptor. @param row - Candidate worksheet row. @param ignoredField - Column whose filter is omitted from popup availability. @param search - Shared pattern evaluator. @returns Whether the row passes. */
  static ValidQuery(
    doc: ScDocument,
    query: ScQueryParam,
    row: number,
    ignoredField?: number,
    search?: ScQueryFilterSearch,
  ): boolean {
    let group: boolean | undefined;
    for (const entry of query.entries) {
      if (entry.nField === ignoredField) continue;
      if (group !== undefined && entry.eConnect === ScQueryConnect.SC_OR) {
        if (group) return true;
        group = undefined;
      }
      if (group === false) continue;
      const position = new ScAddress(entry.nField, row, query.nTab);
      group = ScQueryEvaluator.ValidQueryValue(
        GetFilterValue(
          doc,
          position,
          entry.items.some(
            /** Checks whether this criterion needs the original cell date class. @param item - Native query operand. @returns Whether date-only metadata is needed. */ (
              item,
            ) => item.type === "date",
          ),
        ),
        entry,
        query.bCaseSens,
        search,
        entry.items.some(isQueryColorItem) ? GetCellFilterColors(doc, position) : undefined,
      );
    }
    return group ?? true;
  }
}
