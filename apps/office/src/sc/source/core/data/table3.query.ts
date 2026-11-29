/** @fileoverview Native sheet query evaluation and compressed AutoFilter row runs. */
import { SearchParam } from "../../../../unotools/source/i18n/textsearch";
import { ScAddress, ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { isQueryColorItem, type ScQueryParam } from "../tool/queryparam";

import { PrepareQuery } from "./table3.topten";
import { GetFilterValue, ScQueryEvaluator, ScQueryFilterSearch } from "./queryevaluator";

/** Identifies the represented in-place comparison descriptors. @param query - Database query. @returns Whether rows can be evaluated. */
export function CanQuery(query: ScQueryParam): boolean {
  return (
    query.bByRow &&
    (query.eSearchType === SearchParam.SearchType.Normal ||
      query.eSearchType === SearchParam.SearchType.Regexp ||
      query.eSearchType === SearchParam.SearchType.Wildcard) &&
    query.entries.every(
      /** Admits normal comparison and string criteria. @param entry - Criterion. @returns Whether it can be evaluated. */ (
        entry,
      ) =>
        entry.items.every(
          /** Admits numeric and text list values. @param item - Query item. @returns Whether supported. */ (
            item,
          ) =>
            item.type === "number" ||
            item.type === "string" ||
            item.type === "date" ||
            isQueryColorItem(item),
        ),
    )
  );
}

/** Applies native query visibility in contiguous runs, leaving the header outside the query. @param doc - Workbook. @param query - Accepted descriptor. @returns Whether the sheet could be filtered. */
export function Query(doc: ScDocument, query: ScQueryParam): boolean {
  if (!query.bInplace || !CanQuery(query)) return false;
  const table = doc.FetchTable(query.nTab);
  if (!table) return false;
  const first = query.nRow1 + Number(query.bHasHeader);
  const last = query.nRow2;

  /** Writes the same filtered and hidden flags as DBShowRows. @param start - First row. @param end - Last row. @param visible - Query result. @returns Nothing. */
  function flush(start: number, end: number, visible: boolean): void {
    if (start > end) return;
    const changed = table?.SetRowHidden(start, end, !visible);
    table?.getFilterData().setRowFiltered(start, end, !visible);
    if (changed)
      doc
        .GetChartListenerCollection()
        ?.SetRangeDirty(new ScRange(0, start, query.nTab, doc.MaxCol(), end, query.nTab));
  }

  if (!query.entries.length && query.bDuplicate) flush(first, last, true);
  else {
    let start = first;
    let visible = true;
    const matches = CreateQueryPredicate(doc, query);
    for (let row = first; row <= last; row++) {
      const result = matches(row);
      if (result === visible) continue;
      flush(start, row - 1, visible);
      start = row;
      visible = result;
    }
    flush(start, last, visible);
  }
  table.SetStreamValid(false);
  table.InvalidatePageBreaks();
  return true;
}

/** Prepares the original query predicate and duplicate state for worksheet visibility or copied output. @param doc - Workbook. @param query - Original query. @returns Sequential row evaluator. */
export function CreateQueryPredicate(
  doc: ScDocument,
  query: ScQueryParam,
): (row: number) => boolean {
  const prepared = PrepareQuery(doc, query);
  const search = new ScQueryFilterSearch(doc, prepared);
  const seen = query.bDuplicate ? undefined : new Set<string>();
  return /** Tests one row in original query order. @param row - Source row. @returns Whether retained. */ (
    row,
  ) => {
    const valid =
      (query.bHasTotals && row === query.nRow2) ||
      ScQueryEvaluator.ValidQuery(doc, prepared, row, undefined, search);
    if (!valid || !seen) return valid;
    const values: string[] = [];
    for (let col = query.nCol1; col <= query.nCol2; col++)
      values.push(GetFilterValue(doc, new ScAddress(col, row, query.nTab)).text);
    const key = values.join("\u0001");
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  };
}
