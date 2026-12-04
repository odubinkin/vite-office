/** @fileoverview Original Data Subtotals range and typed request preparation. */
import { ScRange } from "../../../inc/address";
import { STR_DB_GLOBAL_NONAME } from "../../../inc/globalnames";
import type { ScSubTotalParam } from "../../core/data/subtotalparam";
import { GetContiguousDataArea } from "../docshell/docsh5.dbdata";
import { HasColHeader } from "./dbfunc.autofilter";
import { ScMarkType, type ScViewData } from "./viewdata";
import type { ScViewFunc } from "./viewfunc";

export const SID_SUBTOTALS = 26341;

/** Checks original worksheet selection admission for Data Subtotals. @param data - Active view. @returns Whether a single area is selected. */
export function CanSubTotal(data: ScViewData): boolean {
  const mark = data.GetSimpleArea(new ScRange());
  return (
    (mark === ScMarkType.SC_MARK_SIMPLE || mark === ScMarkType.SC_MARK_SIMPLE_FILTERED) &&
    !data.GetDocument().GetChangeTrack()
  );
}

/** Initiates the original database lookup and initializes the subtotal descriptor. @param view - Worksheet view. @returns Subtotal dialog values. */
export function GetSubTotalData(view: ScViewFunc): ScSubTotalParam {
  const data = view.GetViewData();
  const doc = data.GetDocument();
  const marked = new ScRange();
  data.GetSimpleArea(marked);
  const [col, row, tab, right, bottom] = marked.GetVars();
  const collection = doc.GetDBCollection();
  const located =
    collection.GetDBAtArea(tab, col, row, right, bottom) ??
    collection.GetDBNearCursor(marked.aStart);
  const explicit = !marked.aStart.equals(marked.aEnd);
  const existing =
    located &&
    (!explicit || located.GetArea().equals(marked)) &&
    located.GetName() !== STR_DB_GLOBAL_NONAME
      ? located
      : undefined;
  const marks = data.GetMarkData();
  const area =
    existing?.GetArea() ??
    (marks.IsMarked() || marks.IsMultiMarked() ? marked : GetContiguousDataArea(doc, marked));
  const database = existing ?? collection.getAnonDBs().getByRange(area);
  if (!database.HasHeader()) database.SetHeader(HasColHeader(doc, area));
  view.MarkRange(area, false);
  const subtotal = database.GetSubTotalParam();
  if (!doc.GetTotalsRowBelow(tab)) subtotal.bSummaryBelow = false;
  subtotal.bRemoveOnly = false;
  if (!existing) subtotal.bIncludePattern = true;
  return subtotal;
}
