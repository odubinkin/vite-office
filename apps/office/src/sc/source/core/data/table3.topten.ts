/** @fileoverview Native ScTable::TopTenQuery threshold preparation for numeric query ranges. */
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { ScQueryOp } from "../../../inc/global";
import type { ScDBQueryItem, ScQueryParam, ScQueryParamEntry } from "../tool/queryparam";
import { GetFilterValue } from "./queryevaluator";

/** Converts ranked queries to inclusive thresholds on an independent evaluation copy. @param doc - Workbook. @param source - Original query descriptor. @returns Query with transient numeric thresholds. */
export function PrepareQuery(doc: ScDocument, source: ScQueryParam): ScQueryParam {
  if (
    !source.entries.some(
      /** Detects a native ranked comparison. @param entry - Query row. @returns Whether a threshold must be calculated. */ (
        entry,
      ) => IsRanked(entry.eOp),
    )
  )
    return source;
  const query = source.Clone();
  for (const [index, entry] of query.entries.entries()) {
    if (IsRanked(entry.eOp) && entry.items[0])
      query.entries[index] = TopTenQuery(doc, query, entry, entry.items[0]);
  }
  return query;
}

/** Returns whether the operation uses a sorted numeric threshold. @param op - Query operator. @returns Ranked operator. */
function IsRanked(op: ScQueryOp): boolean {
  return op >= ScQueryOp.SC_TOPVAL && op <= ScQueryOp.SC_BOTPERC;
}

/** Calculates the original ranked offset without rearranging the worksheet's rows. @param doc - Workbook. @param query - Source bounds. @param entry - Ranked criterion. @param item - Original requested rank. @returns Inclusive comparison with threshold. */
function TopTenQuery(
  doc: ScDocument,
  query: ScQueryParam,
  entry: ScQueryParamEntry,
  item: ScDBQueryItem,
): ScQueryParamEntry {
  const values: number[] = [];
  const position = new ScAddress(entry.nField, query.nRow1, query.nTab);
  for (let row = query.nRow1 + Number(query.bHasHeader); row <= query.nRow2; row++) {
    position.SetRow(row);
    const value = GetFilterValue(doc, position).value;
    if (value !== undefined) values.push(value);
  }
  values.sort(
    /** Sorts the numeric prefix of the native sort array. @param left - Candidate. @param right - Candidate. @returns Ascending order. */ (
      left,
      right,
    ) => left - right,
  );
  const count = values.length;
  const rank = Math.max(1, Math.trunc(GetRank(doc, item)));
  const percent = Math.floor((count * Math.min(rank, 100)) / 100);
  const last = count - 1;
  const { SC_TOPVAL, SC_BOTVAL, SC_TOPPERC, SC_BOTPERC, SC_GREATER_EQUAL, SC_LESS_EQUAL } =
    ScQueryOp;
  const bottom = entry.eOp === SC_BOTVAL || entry.eOp === SC_BOTPERC;
  const offset = {
    [SC_TOPVAL]: Math.max(0, count - rank),
    [SC_BOTVAL]: Math.min(rank - 1, last),
    [SC_TOPPERC]: Math.min(count - percent, last),
    [SC_BOTPERC]: Math.min(percent, last),
  }[entry.eOp as typeof SC_TOPVAL | typeof SC_BOTVAL | typeof SC_TOPPERC | typeof SC_BOTPERC];
  return {
    ...entry,
    eOp: count && bottom ? SC_LESS_EQUAL : SC_GREATER_EQUAL,
    items: [{ type: "number", value: values[offset] ?? 0 }, ...entry.items.slice(1)],
  };
}

/** Parses the rank with the source formatter, using ten for nonnumeric criteria. @param doc - Workbook. @param item - Query item. @returns Count or percentage. */
function GetRank(doc: ScDocument, item: ScDBQueryItem): number {
  if (item.type === "number") return item.value;
  if (item.type !== "string" && item.type !== "date") return 10;
  const value = unicode(item.value);
  try {
    const number: [number] = [0];
    return doc.GetNonThreadedContext().NFIsNumberFormat(value, [0], number) ? number[0] : 10;
  } finally {
    value.dispose();
  }
}
