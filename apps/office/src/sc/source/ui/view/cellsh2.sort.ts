/** @fileoverview Source Calc quick-sort command and range-warning preparation. */
import { ScAddress, ScRange } from "../../../inc/address";
import { FillDir } from "../../../inc/global";
import { GetEmptyLinesInBlock } from "../../core/data/table1.fill";
import {
  ScSortKeyState,
  ScSortNumberBehavior,
  SortOrderType,
  type ScSortParam,
} from "../../core/data/sortparam";
import { GetContiguousDataArea, GetDBData, type ScMakeDBRange } from "../docshell/docsh5.dbdata";
import { HasColHeader } from "./dbfunc.autofilter";
import { ScMarkType, type ScViewData } from "./viewdata";
import type { ScViewFunc } from "./viewfunc";

export const SID_SORT_DESCENDING = 26351;
export const SID_SORT_ASCENDING = 26352;
export const SID_SHUFFLE = 26357;

/** Selection made by the original Sort Range warning. */
export interface ScQuickSortRange extends ScMakeDBRange {
  readonly area: ScRange;
  readonly expanded: ScRange | undefined;
}

/** Returns the original command state for sorting. @param data - Active native view. @returns Whether quick sort is enabled. */
export function CanQuickSort(data: ScViewData): boolean {
  return (
    !data.GetDocument().GetChangeTrack() &&
    (data.GetSimpleArea(new ScRange()) & ScMarkType.SC_MARK_SIMPLE) === ScMarkType.SC_MARK_SIMPLE
  );
}

/** Resolves and marks the database owner, then computes the source warning range. @param view - Active Calc view. @returns Database and optional extended rectangle. */
export function GetQuickSortRange(view: ScViewFunc): ScQuickSortRange {
  const data = view.GetViewData();
  const doc = data.GetDocument();
  const tab = data.CurrentTabForData();
  const table = doc.FetchTable(tab);
  const marked = new ScRange();
  data.GetSimpleArea(marked);
  const source = GetDBData(doc, marked);
  const area = source.database.GetArea();
  view.MarkRange(area, false);
  const [left, top, , right, bottom] = area.GetVars();
  let seed = area;
  if (bottom === doc.MaxRow() && table) {
    const direction = top !== bottom || left === right ? FillDir.FILL_TO_TOP : FillDir.FILL_TO_LEFT;
    const first = Math.min(bottom, top + GetEmptyLinesInBlock(table, area, direction));
    seed = new ScRange(left, first, tab, right, bottom, tab);
  } else if (area.aStart.equals(area.aEnd)) {
    seed = new ScRange(new ScAddress(data.GetCurX(), data.GetCurY(), tab));
  }
  const extension = GetContiguousDataArea(doc, seed);
  const needsWarning =
    (left === right && extension.aStart.Col() !== extension.aEnd.Col()) ||
    (top === bottom && extension.aStart.Row() !== extension.aEnd.Row());
  return { ...source, area, expanded: needsWarning ? extension : undefined };
}

/** Applies the original one-key quick-sort overrides. @param view - Native sheet view. @param source - Resolved range. @param ascending - Quick command direction. @returns Owned sort descriptor. */
export function GetQuickSortParam(
  view: ScViewFunc,
  source: ScQuickSortRange,
  ascending: boolean,
): ScSortParam {
  const data = view.GetViewData();
  const param = source.database.GetSortParam();
  param.nSourceTab = data.CurrentTabForData();
  param.bHasHeader = HasColHeader(data.GetDocument(), source.database.GetArea());
  param.bByRow = true;
  param.bCaseSens = false;
  param.eSortNumberBehavior = ScSortNumberBehavior.ALPHA_NUMERIC;
  param.aDataAreaExtras.mbCellNotes = false;
  param.aDataAreaExtras.mbCellDrawObjects = true;
  param.aDataAreaExtras.mbCellFormats = true;
  param.bInplace = true;
  for (const key of param.maKeyState.slice(1)) key.bDoSort = false;
  const key = (param.maKeyState[0] ??= new ScSortKeyState());
  key.bDoSort = true;
  key.nField = Math.max(param.nCol1, Math.min(data.GetCurX(), param.nCol2));
  key.bAscending = ascending;
  return param;
}

/** Reads the original database sort options and overrides the shuffle fields only. @param view - Native sheet view. @param source - Resolved database range. @returns Owned shuffle descriptor. */
export function GetShuffleParam(view: ScViewFunc, source: ScQuickSortRange): ScSortParam {
  const data = view.GetViewData();
  const param = source.database.GetSortParam();
  param.nSourceTab = data.CurrentTabForData();
  param.bHasHeader = HasColHeader(data.GetDocument(), source.database.GetArea());
  param.bByRow = true;
  param.meSortOrderType = SortOrderType.Random;
  return param;
}
