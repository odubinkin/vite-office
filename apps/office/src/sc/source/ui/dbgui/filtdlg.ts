/** @fileoverview Native Standard Filter criterion and output-query draft. */
import { SearchParam } from "../../../../unotools/source/i18n/textsearch";
import { Color } from "../../../../tools/inc/color";
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange, ScRefFlags } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { ScQueryConnect, ScQueryOp } from "../../../inc/global";
import { PrepareDateQuery } from "../../core/data/queryevaluator.date";
import { GetFilterValue } from "../../core/data/queryevaluator";
import { GetCollator } from "../../core/tool/queryentry";
import { GetFilterColors } from "../../core/data/table5.filtercolors";
import {
  isQueryColorItem,
  type ScDBQueryColorItem,
  type ScQueryParam,
  type ScQueryParamEntry,
} from "../../core/tool/queryparam";

export const FILTER_EMPTY = "Empty";
export const FILTER_NOT_EMPTY = "Not Empty";
const FONT_COLOR = 16;
const BACKGROUND_COLOR = 17;

/** Identifies the color condition rows following the native query operators. @param operation - Dialog condition. @returns Query operand family, if any. */
export function GetFilterColorType(operation: number): ScDBQueryColorItem["type"] | undefined {
  return operation === FONT_COLOR
    ? "text-color"
    : operation === BACKGROUND_COLOR
      ? "background-color"
      : undefined;
}

/** One criterion displayed by the native filter editor. Existing multi-value items survive unchanged. */
export interface ScFilterRow {
  readonly field?: number;
  readonly connect?: ScQueryConnect;
  readonly operation: number;
  readonly color?: ScDBQueryColorItem | undefined;
  readonly value: string;
  readonly original?: ScQueryParamEntry;
}

/** Data and filter options for the independent dialog draft. */
export interface ScFilterOptions {
  readonly header: boolean;
  readonly caseSensitive: boolean;
  readonly regexp: boolean;
  readonly unique: boolean;
  readonly copy: boolean;
  readonly destination: string;
  readonly persistent: boolean;
}

/** Provides the original Standard Filter options, field choices and accepted query parameter. */
export class ScFilterDlg {
  readonly fields: readonly { col: number; header: string }[];
  readonly rows: readonly ScFilterRow[];
  readonly options: ScFilterOptions;
  readonly destinations: readonly { name: string; address: string }[];
  private readonly colors = new Map<string, ScDBQueryColorItem[]>();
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
            const color = item && isQueryColorItem(item) ? item : undefined;
            return {
              field: entry.nField,
              connect: entry.eConnect,
              operation: color
                ? color.type === "text-color"
                  ? FONT_COLOR
                  : BACKGROUND_COLOR
                : entry.eOp,
              color,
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
      copy: !source.bInplace,
      destination: source.bInplace
        ? ""
        : this.FormatDestination(new ScAddress(source.nDestCol, source.nDestRow, source.nDestTab)),
      persistent: true,
    };
    const destinations: { name: string; address: string }[] = [];
    for (const name of doc.GetRangeName() ?? []) {
      const range = new ScRange();
      if (name.IsReference(range) && range.IsValid())
        destinations.push({
          name: name.name,
          address: this.FormatDestination(range.aStart),
        });
    }
    for (const data of doc.GetDBCollection().getNamedDBs())
      destinations.push({
        name: data.GetName(),
        address: this.FormatDestination(data.GetArea().aStart),
      });
    this.destinations = destinations;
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
      const { text, empty } = GetFilterValue(doc, position, true);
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

  /** Lists the original colors in a field for the Standard Filter combo. @param field - Worksheet column. @param header - Whether the first row is a label. @param type - Filter color family. @returns Color choices. */
  UpdateColorList(
    field: number,
    header: boolean,
    type: ScDBQueryColorItem["type"],
  ): readonly ScDBQueryColorItem[] {
    const key = [field, header].join(":");
    let colors = this.colors.get(key);
    if (!colors) {
      const source = this.source;
      colors = GetFilterColors(
        this.doc,
        new ScAddress(field, source.nRow1 + Number(header), source.nTab),
        source.nRow2,
      );
      this.colors.set(key, colors);
    }
    return colors.filter(
      /** Narrows the color list to the selected condition family. @param item - Source color. @returns Whether shown. */ (
        item,
      ) => item.type === type,
    );
  }

  /** Formats the picked first cell as an absolute sheet-qualified reference. @param position - Destination cell. @returns Native address spelling. */
  FormatDestination(position: ScAddress): string {
    const value = position.Format(
      ScRefFlags.ADDR_ABS_3D,
      this.doc,
      new ScAddress.Details(this.doc.GetAddressConvention()),
    );
    try {
      return text(value);
    } finally {
      value.dispose();
    }
  }

  /** Checks the original destination input, which validates its first range endpoint. @param value - Entered reference. @returns Whether the address is valid. */
  VerifyPosStr(value: string): boolean {
    return this.ParseDestination(value.split(":", 1)[0] ?? "") !== undefined;
  }

  /** Parses a single destination through native Calc address syntax. @param value - Text input. @returns Destination or undefined. */
  private ParseDestination(value: string): ScAddress | undefined {
    const position = new ScAddress();
    const spelling = unicode(value);
    try {
      return position.Parse(
        spelling,
        this.doc,
        new ScAddress.Details(this.doc.GetAddressConvention()),
      ) & ScRefFlags.VALID
        ? position
        : undefined;
    } finally {
      spelling.dispose();
    }
  }

  /** Returns the original query result after acceptance. @param rows - Ordered active draft rows. @param options - Accepted user options. @returns Independent query parameter. */
  GetOutputItem(rows: readonly ScFilterRow[], options: ScFilterOptions): ScQueryParam {
    const result = this.source.Clone();
    result.entries.length = 0;
    for (const row of rows) {
      if (row.field === undefined) break;
      result.entries.push(this.GetQueryEntry(row, row.field));
    }
    result.bByRow = true;
    const destination = options.copy ? this.ParseDestination(options.destination) : undefined;
    result.bInplace = !destination;
    result.bHasHeader = this.areaLabel ? this.source.bHasHeader : options.header;
    result.bCaseSens = options.caseSensitive;
    result.bDuplicate = !options.unique;
    result.eSearchType = options.regexp
      ? SearchParam.SearchType.Regexp
      : SearchParam.SearchType.Normal;
    result.bDestPers = options.persistent;
    result.nDestTab = destination?.Tab() ?? 0;
    result.nDestCol = destination?.Col() ?? 0;
    result.nDestRow = destination?.Row() ?? 0;
    return result;
  }

  /** Uses the workbook number formatter for the native criterion typing. @param row - Draft condition. @param field - Bound worksheet column. @returns Filter criterion. */
  private GetQueryEntry(row: ScFilterRow, field: number): ScQueryParamEntry {
    const connect = row.connect ?? ScQueryConnect.SC_AND;
    if (row.original) return { ...row.original, nField: field, eConnect: connect };
    const colorType = GetFilterColorType(row.operation);
    const base = {
      eConnect: connect,
      eOp: colorType ? ScQueryOp.SC_EQUAL : row.operation,
      nField: field,
    };
    if (colorType && row.color?.type === colorType) {
      const value = new Color(row.color.value.toUInt32() & 0xffffff);
      return { ...base, items: [{ type: colorType, value }] };
    }
    if (row.value === FILTER_EMPTY || row.value === FILTER_NOT_EMPTY)
      return { ...base, eOp: ScQueryOp.SC_EQUAL, empty: row.value === FILTER_EMPTY, items: [] };
    const formatted = PrepareDateQuery(this.doc, row.value);
    return {
      ...base,
      items: [
        formatted?.dateOnly
          ? { type: "date", value: row.value }
          : formatted
            ? { type: "number", value: formatted.value, lexical: row.value }
            : { type: "string", value: row.value },
      ],
    };
  }
}
