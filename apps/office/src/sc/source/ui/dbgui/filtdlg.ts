/** @fileoverview Native Standard Filter criterion and output-query draft. */
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { SearchParam } from "../../../../unotools/source/i18n/textsearch";
import { ScAddress } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { ScQueryConnect, ScQueryOp } from "../../../inc/global";
import { GetFilterValue } from "../../core/data/queryevaluator";
import { GetCollator } from "../../core/tool/queryentry";
import type { ScQueryParam, ScQueryParamEntry } from "../../core/tool/queryparam";

export const FILTER_EMPTY = "Empty";
export const FILTER_NOT_EMPTY = "Not Empty";

/** One criterion displayed by the native filter editor. Existing multi-value items survive unchanged. */
export interface ScFilterRow {
  readonly field?: number;
  readonly connect?: ScQueryConnect;
  readonly operation: ScQueryOp;
  readonly value: string;
  readonly original?: ScQueryParamEntry;
}

/** Data and filter options for the independent dialog draft. */
export interface ScFilterOptions {
  readonly header: boolean;
  readonly caseSensitive: boolean;
  readonly regexp: boolean;
  readonly unique: boolean;
}

/** Provides the original Standard Filter options, field choices and accepted query parameter. */
export class ScFilterDlg {
  readonly fields: readonly { col: number; header: string }[];
  readonly rows: readonly ScFilterRow[];
  readonly options: ScFilterOptions;
  private readonly values = new Map<string, string[]>();

  /** Captures the original source range and active filter defaults. @param doc - Current worksheet document. @param source - Database query parameter. @param cursor - Selected field. @param areaLabel - Named database range, empty for an anonymous source. @returns Dialog draft. */
  constructor(
    private readonly doc: ScDocument,
    private readonly source: ScQueryParam,
    cursor: number,
    readonly areaLabel: string,
  ) {
    this.fields = Array.from(
      { length: source.nCol2 - source.nCol1 + 1 },
      /** Converts one native column index. @param unused - Unfilled array index. @param index - Relative column. @returns Column and source header text. */ (
        unused,
        index,
      ) => {
        void unused;
        const col = source.nCol1 + index;
        return {
          col,
          header: GetFilterValue(doc, new ScAddress(col, source.nRow1, source.nTab)).text,
        };
      },
    );
    this.rows = source.entries.length
      ? source.entries.map(
          /** Restores the displayed first item and original condition. @param entry - Source criterion. @returns Draft criterion. */ (
            entry,
          ) => {
            const item = entry.items[0];
            let value = "";
            if (entry.empty !== undefined) value = entry.empty ? FILTER_EMPTY : FILTER_NOT_EMPTY;
            else if (item?.type === "number") value = item.lexical ?? String(item.value);
            else if (item?.type === "string" || item?.type === "date") value = item.value;
            return {
              field: entry.nField,
              connect: entry.eConnect,
              operation: entry.eOp,
              value,
              original: entry,
            };
          },
        )
      : [
          {
            ...(cursor >= source.nCol1 && cursor <= source.nCol2 ? { field: cursor } : {}),
            operation: ScQueryOp.SC_EQUAL,
            value: "",
          },
        ];
    this.options = {
      header: source.bHasHeader,
      caseSensitive: source.bCaseSens,
      regexp: source.eSearchType === SearchParam.SearchType.Regexp,
      unique: !source.bDuplicate,
    };
  }

  /** Lists the native formatted column values after applying the dialog header and case options. @param field - Worksheet column. @param options - Current filter options. @returns Available strings, excluding empty entries. */
  UpdateValueList(field: number, options: ScFilterOptions): readonly string[] {
    const { source, doc } = this;
    const key = [field, options.header, options.caseSensitive].join(":");
    const cached = this.values.get(key);
    if (cached) return cached;
    const found = new Map<string, string>();
    const position = new ScAddress(field, source.nRow1, source.nTab);
    for (let row = source.nRow1 + Number(options.header); row <= source.nRow2; row++) {
      position.SetRow(row);
      const { text, empty } = GetFilterValue(doc, position);
      if (!empty) {
        const comparison = options.caseSensitive ? text : text.toLocaleUpperCase();
        if (!found.has(comparison)) found.set(comparison, text);
      }
    }
    const collator = GetCollator(!options.caseSensitive);
    const values = [...found.values()].sort(collator.compare);
    this.values.set(key, values);
    return values;
  }

  /** Returns the original in-place result after acceptance. @param rows - Ordered active draft rows. @param options - Accepted user options. @returns Independent query parameter. */
  GetOutputItem(rows: readonly ScFilterRow[], options: ScFilterOptions): ScQueryParam {
    const result = this.source.Clone();
    result.entries.length = 0;
    for (const row of rows) {
      if (row.field === undefined) break;
      result.entries.push(this.GetQueryEntry(row, row.field));
    }
    result.bByRow = true;
    result.bInplace = true;
    result.bHasHeader = this.areaLabel ? this.source.bHasHeader : options.header;
    result.bCaseSens = options.caseSensitive;
    result.bDuplicate = !options.unique;
    result.eSearchType = options.regexp
      ? SearchParam.SearchType.Regexp
      : SearchParam.SearchType.Normal;
    result.bDestPers = true;
    result.nDestTab = result.nDestCol = result.nDestRow = 0;
    return result;
  }

  /** Uses the workbook number formatter for the native criterion typing. @param row - Draft condition. @param field - Bound worksheet column. @returns Filter criterion. */
  private GetQueryEntry(row: ScFilterRow, field: number): ScQueryParamEntry {
    const connect = row.connect ?? ScQueryConnect.SC_AND;
    if (row.original) return { ...row.original, nField: field, eConnect: connect };
    const base = { eConnect: connect, eOp: row.operation, nField: field };
    if (row.value === FILTER_EMPTY || row.value === FILTER_NOT_EMPTY)
      return { ...base, eOp: ScQueryOp.SC_EQUAL, empty: row.value === FILTER_EMPTY, items: [] };
    const formatted = unicode(row.value);
    try {
      const number: [number] = [0];
      const numeric = this.doc.GetNonThreadedContext().NFIsNumberFormat(formatted, [0], number);
      return {
        ...base,
        items: [
          numeric
            ? { type: "number", value: number[0], lexical: row.value }
            : { type: "string", value: row.value },
        ],
      };
    } finally {
      formatted.dispose();
    }
  }
}
