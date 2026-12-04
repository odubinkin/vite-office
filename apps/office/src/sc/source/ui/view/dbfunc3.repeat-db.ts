/** @fileoverview Native repetition of a database range's stored Calc operations. */
import { ScAddress, ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { CreateQueryParam } from "../../core/data/table3.criteria";
import type { ScDBData } from "../../core/tool/dbdata";
import { ScDBDocFunc } from "../docshell/dbdocfun";
import { FindDBData } from "../docshell/docsh5.dbdata";
import type { ScDocShell } from "../docshell/docsh";
import { QueryOperation } from "../operation/QueryOperation";
import { SubTotalsOperation } from "../operation/SubTotalsOperation";
import { ApplyStoredQuery } from "../../core/data/table3.query";
import { ScUndoRepeatDB } from "../undo/undodat.repeat-db";
import type { ScViewData } from "./viewdata";

/** Resulting source and temporarily selected copy ranges after Refresh Range. */
export interface ScRepeatDBResult {
  readonly area: ScRange;
  readonly selected: ScRange;
}

/** Finds the existing database range without creating one in the command state path. @param data - Source worksheet. @returns Borrowed native database, if present. */
export function GetDBRangeForRefresh(data: ScViewData): ScDBData | null {
  const range = new ScRange();
  data.GetSimpleArea(range);
  return FindDBData(data.GetDocument(), range);
}

/** Tests the original local refresh requirements for the active selection. @param data - Source worksheet. @returns Whether the command is enabled. */
export function CanRefreshDBRange(data: ScViewData): boolean {
  if (data.GetDocument().GetChangeTrack()) return false;
  const database = GetDBRangeForRefresh(data);
  return (
    !!database &&
    (database.HasQueryParam() || database.HasSortParam() || database.HasSubTotalParam())
  );
}

/** Finds the original database again from its saved coordinates. @param doc - Live document. @param area - Original range. @returns Native database owner. */
function GetSource(doc: ScDocument, area: ScRange): ScDBData | null {
  const [left, top, tab, right, bottom] = area.GetVars();
  return doc.GetDBCollection().GetDBAtArea(tab, left, top, right, bottom);
}

/** Runs native repeat operations, pausing only for the original outside-range deletion question. @param shell - Live workbook. @param database - Bound database range. @param cursor - Original active cursor. @param record - Whether to record the original refresh action. @returns Source and selected range after applying stored operations. */
export function* RepeatDB(
  shell: ScDocShell,
  database: ScDBData,
  cursor: ScAddress,
  record = true,
): Generator<void, ScRepeatDBResult, boolean> {
  const doc = shell.GetDocument();
  const area = database.GetArea();
  const tab = area.aStart.Tab();
  const original = database.GetSubTotalParam();
  const sort = database.HasSortParam();
  const query = database.HasQueryParam();
  const subtotal = original.aGroups[0]?.bActive && !original.bRemoveOnly;
  if (!sort && !query && !subtotal) {
    shell.ErrorMessage("No operations to execute");
    return { area, selected: area };
  }
  const decisions: boolean[] = [];
  const undo = record
    ? new ScUndoRepeatDB(
        doc,
        cursor,
        area,
        /** Replays the original descriptor and confirmed choices after undo. @param current - Live shell. @returns Updated worksheet area. */
        (current) => {
          const source = GetSource(current.GetDocument(), area);
          if (!source) return;
          const replay = RepeatDB(current, source, cursor, false);
          let next = replay.next();
          let index = 0;
          while (!next.done) next = replay.next(decisions[index++] ?? false);
          return next.value;
        },
      )
    : undefined;
  let recorded = false;
  try {
    if (sort && subtotal) {
      original.bRemoveOnly = true;
      const remove = new SubTotalsOperation(shell, tab, original, undefined, false);
      if (!remove.NeedsRemoveConfirmation()) remove.Run();
      else {
        const accepted = yield;
        decisions.push(accepted);
        if (accepted) remove.Run();
      }
    }

    let selected = database.GetArea();
    if (sort) {
      const param = database.GetSortParam();
      param.nSourceTab = tab;
      try {
        if (new ScDBDocFunc(shell).SortTab(param, false) && !param.bInplace)
          selected = new ScRange(
            param.nDestCol,
            param.nDestRow,
            param.nDestTab,
            param.nDestCol + param.nCol2 - param.nCol1,
            param.nDestRow + param.nRow2 - param.nRow1,
            param.nDestTab,
          );
      } finally {
        param.Dispose();
      }
    }

    if (query) {
      const param = database.GetQueryParam();
      const criteria = database.GetAdvancedQuerySource();
      if (criteria) CreateQueryParam(doc, database.GetArea(), criteria, param);
      if (param.bInplace) ApplyStoredQuery(doc, database, param, criteria);
      else {
        const filter = new QueryOperation(shell, param, criteria);
        if (filter.CanCopy()) {
          const result = filter.Run(database, false);
          if (result.aStart.Tab() === tab) selected = result;
        }
      }
    }

    if (subtotal) {
      const params = database.GetSubTotalParam();
      params.bRemoveOnly = false;
      const generate = new SubTotalsOperation(shell, tab, params, undefined, false);
      let accepted = true;
      if (generate.NeedsRemoveConfirmation()) {
        accepted = yield;
        decisions.push(accepted);
      }
      if (accepted) selected = generate.Run() ?? selected;
    }

    const result = { area: database.GetArea(), selected };
    if (undo) {
      undo.SetOutput(result);
      shell.GetUndoManager().AddUndoAction(undo);
      recorded = true;
      shell.SetDocumentModified();
    }
    return result;
  } finally {
    if (!recorded) undo?.Dispose();
  }
}

/** Refreshes the local descriptor selected by a Repeat command. @param data - Native worksheet view. @returns Active cursor at the database. */
export function GetRefreshCursor(data: ScViewData): ScAddress {
  return new ScAddress(data.GetCurX(), data.GetCurY(), data.CurrentTabForData());
}
