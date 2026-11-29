/** @fileoverview Native ScTable StarOffice and Excel worksheet criteria table readers. */
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { SvNumFormatType } from "../../../../svl/inc/zforlist";
import { ScAddress, type ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { ScQueryConnect, ScQueryOp } from "../../../inc/global";
import { ScCellFormat } from "../tool/cellform";
import type { ScDBQueryItem, ScQueryParam } from "../tool/queryparam";
import { GetFilterValue } from "./queryevaluator";

/** Original field, connector and lexical input operators before evaluation. */
interface ScTableCriterion {
  readonly field: number;
  readonly connect: ScQueryConnect;
  readonly operator: string;
  readonly value: string;
}

/** Indicates whether the physical criteria range carries an Excel header row. */
interface ScCriteriaTable {
  readonly excel: boolean;
  readonly entries: readonly ScTableCriterion[];
}

const operators = new Map<string, ScQueryOp>([
  ["=", ScQueryOp.SC_EQUAL],
  ["<>", ScQueryOp.SC_NOT_EQUAL],
  ["<", ScQueryOp.SC_LESS],
  [">", ScQueryOp.SC_GREATER],
  ["<=", ScQueryOp.SC_LESS_EQUAL],
  [">=", ScQueryOp.SC_GREATER_EQUAL],
]);

/** Reads the original input-line contents rather than control text. @param doc - Workbook. @param position - Source cell. @returns Native criteria spelling. */
function GetCriteriaString(doc: ScDocument, position: ScAddress): string {
  const cell = doc.GetRefCellValue(position);
  if (cell.isEmpty()) return "";
  const context = doc.GetNonThreadedContext();
  const format = doc.GetPattern(position)?.GetNumberFormat(context) ?? 0;
  const value = ScCellFormat.GetInputString(cell, format, context, doc);
  try {
    return text(value);
  } finally {
    value.dispose();
  }
}

/** Reads the original leading Excel-style relational operator. @param value - Criterion text. @returns Operator prefix or empty for equality. */
function GetOperator(value: string): string {
  return /^(?:<>|<=|>=|[<>=])/u.exec(value)?.[0] ?? "";
}

/** Reads the two original physical query layouts, StarOffice followed by Excel. @param doc - Workbook. @param source - Database area. @param criteria - Criteria range. @returns Typed layout and ordered raw conditions. */
export function ReadCriteriaTable(
  doc: ScDocument,
  source: ScRange,
  criteria: ScRange,
): ScCriteriaTable | null {
  if (criteria.aStart.Tab() !== criteria.aEnd.Tab()) return null;
  const first = source.aStart;
  const start = criteria.aStart;
  const end = criteria.aEnd;
  const fields = new Map<string, number>();
  for (let col = first.Col(); col <= source.aEnd.Col(); col++) {
    const name = GetCriteriaString(doc, new ScAddress(col, first.Row(), first.Tab()))
      .trim()
      .toLocaleUpperCase();
    if (!fields.has(name)) fields.set(name, col);
  }
  /** Reads a criteria cell from its original sheet. @param col - Field column. @param row - Criteria row. @returns Literal condition. */
  function input(col: number, row: number): string {
    return GetCriteriaString(doc, new ScAddress(col, row, start.Tab()));
  }
  /** Resolves a condition header using the original uppercase trimmed fields. @param name - Criteria field spelling. @returns Source column or absence. */
  function fieldFor(name: string): number | undefined {
    return fields.get(name.trim().toLocaleUpperCase());
  }

  if (end.Col() - start.Col() >= 3) {
    const entries: ScTableCriterion[] = [];
    for (let row = start.Row(); row <= end.Row(); row++) {
      const connector =
        row === start.Row() ? "AND" : input(start.Col(), row).trim().toLocaleUpperCase();
      const field = fieldFor(input(start.Col() + 1, row));
      if (field === undefined || (connector !== "AND" && connector !== "OR")) break;
      const position = new ScAddress(start.Col() + 3, row, start.Tab());
      entries.push({
        field,
        connect: connector === "OR" ? ScQueryConnect.SC_OR : ScQueryConnect.SC_AND,
        operator: GetOperator(input(start.Col() + 2, row).trim()) || "=",
        value: GetFilterValue(doc, position).text,
      });
    }
    if (entries.length === end.Row() - start.Row() + 1) return { excel: false, entries };
  }

  const columns: number[] = [];
  for (let col = start.Col(); col <= end.Col(); col++) {
    const field = fieldFor(input(col, start.Row()));
    if (field === undefined) return null;
    columns.push(field);
  }
  const entries: ScTableCriterion[] = [];
  for (let row = start.Row() + 1; row <= end.Row(); row++) {
    let connect = ScQueryConnect.SC_OR;
    for (const [index, field] of columns.entries()) {
      const authored = input(start.Col() + index, row);
      if (!authored) continue;
      const operator = GetOperator(authored);
      entries.push({
        field,
        connect: entries.length ? connect : ScQueryConnect.SC_AND,
        operator,
        value: authored.slice(operator.length),
      });
      connect = ScQueryConnect.SC_AND;
    }
  }
  return { excel: true, entries };
}

/** Compiles Advanced Filter conditions into the stored native query contract. @param doc - Workbook. @param source - Source database area. @param criteria - Criteria sheet area. @param query - Draft to fill. @returns Whether the criteria area was valid. */
export function CreateQueryParam(
  doc: ScDocument,
  source: ScRange,
  criteria: ScRange,
  query: ScQueryParam,
): boolean {
  query.entries.length = 0;
  const table = ReadCriteriaTable(doc, source, criteria);
  if (!table) return false;
  for (const { field, connect, operator, value } of table.entries) {
    query.entries.push({
      nField: field,
      eConnect: connect,
      eOp: operators.get(operator) ?? ScQueryOp.SC_EQUAL,
      items: [PrepareQueryItem(doc, value)],
    });
  }
  return true;
}

/** Applies the original criteria string-to-number optimization by format category. @param doc - Workbook. @param value - Lexical criterion. @returns Native query operand. */
function PrepareQueryItem(doc: ScDocument, value: string): ScDBQueryItem {
  const spelling = unicode(value);
  const formatter = doc.GetFormatTable();
  const key: [number] = [0],
    number: [number] = [0];
  try {
    if (formatter.IsNumberFormat(spelling, key, number)) {
      switch (formatter.GetEntry(key[0])?.GetType()) {
        case SvNumFormatType.NUMBER:
        case SvNumFormatType.FRACTION:
        case SvNumFormatType.SCIENTIFIC:
        case SvNumFormatType.DATETIME:
          return { type: "number", value: number[0], lexical: value };
        case SvNumFormatType.DATE:
          return { type: "date", value };
      }
    }
    return { type: "string", value };
  } finally {
    spelling.dispose();
  }
}
