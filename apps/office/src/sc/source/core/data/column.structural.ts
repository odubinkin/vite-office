/** @fileoverview Original vertical row operations on the represented ScColumn stores. */
import { ScAddress } from "../../../inc/address";
import type { EndListeningContext } from "../../../inc/listenercontext";
import { SfxHintId } from "../../../../svl/inc/hint";
import { BroadcastCells } from "./column3";
import { ProcessFormula } from "../../../inc/mtvcellfunc";
import { element_type_empty } from "../../../inc/mtvelements";
import { SharedFormulaUtil } from "../../../inc/sharedformula";
import { AutoCalcSwitch } from "../tool/scopetools";
import type { ScColumn } from "./column";

/** ScColumn::InsertRow shifts real owned stores. Document reference update prepares the moved formula positions and groups. @param this - Actual column. @param first - First inserted row. @param count - Inserted row count. @returns Nothing. */
export function InsertRow(this: ScColumn, first: number, count: number): void {
  this["pAttrArray"].InsertRow(first, count);
  const rows = this.GetDoc().GetMaxRowCount();
  for (const store of [
    this["maCellNotes"],
    this["maBroadcasters"],
    this["maCellTextAttrs"],
    this["maCells"],
  ]) {
    store.insert_empty(first, count);
    store.resize(rows);
  }
}

/** ScColumn::DeleteRow shifts the surviving stores, resets physical formula positions and reports a newly joined boundary. The document owns reference and listener updates. @param this - Actual column. @param first - First deleted row. @param count - Deleted row count. @param groups - Optional joined group positions. @returns Nothing. */
export function DeleteRow(
  this: ScColumn,
  first: number,
  count: number,
  groups: ScAddress[] | null,
): void {
  this["pAttrArray"].DeleteRow(first, count);
  const doc = this.GetDoc(),
    rows = doc.GetMaxRowCount(),
    last = first + count - 1;
  for (const store of [this["maBroadcasters"], this["maCellNotes"]]) {
    store.erase(first, last);
    store.resize(rows);
  }
  const cells = this["maCells"];
  const block = cells.position(first).first.get();
  if (block.type === element_type_empty && block.position + block.size === rows) return;

  const autoCalc = new AutoCalcSwitch(doc, false);
  try {
    cells.erase(first, last);
    cells.resize(rows);
    const position = cells.position(first);
    ProcessFormula(
      position.first,
      cells,
      first,
      doc.MaxRow(),
      /** Original ShiftFormulaPosHandler. @param row - Physical row after deletion. @param cell - Actual stored formula. @returns Nothing. */
      (row, cell) => cell.aPos.SetRow(row),
    );
    if (SharedFormulaUtil.joinFormulaCellAbove(position))
      groups?.push(new ScAddress(this["nCol"], first, this["nTab"]));
    this["maCellTextAttrs"].erase(first, last);
    this["maCellTextAttrs"].resize(rows);
  } finally {
    autoCalc.Dispose();
  }
}

/** Ends native listening on the surviving formula or its whole joined group. @param this - Actual column. @param context - Shared end-listening owner. @param row - Member row. @returns Nothing. */
export function EndListeningGroup(this: ScColumn, context: EndListeningContext, row: number): void {
  const cell = this.GetFormulaCell(row);
  if (!cell) return;
  if (!cell.IsShared()) {
    cell.EndListeningTo(context);
    return;
  }
  const first = cell.GetSharedTopRow();
  const cells = this.GetCellStore();
  ProcessFormula(
    cells.position(first).first,
    cells,
    first,
    first + cell.GetSharedLength() - 1,
    /** Ends one actual group member's listeners. @param position - Store row. @param member - Formula. @returns Nothing. */
    (position, member) => {
      void position;
      member.EndListeningTo(context);
    },
  );
}

/** Broadcasts dirty reference-position-sensitive formulas after all structural listeners restart. @param this - Actual column. @returns Nothing. */
export function BroadcastRecalcOnRefMove(this: ScColumn): void {
  const calc = new AutoCalcSwitch(this.GetDoc(), false);
  try {
    const rows: number[] = [];
    ProcessFormula(
      this.GetCellStore(),
      /** Collects affected existing formulas before any broadcast. @param row - Store row. @param cell - Formula. @returns Nothing. */
      (row, cell) => {
        if (cell.GetDirty() && cell.GetCode().IsRecalcModeOnRefMove()) rows.push(row);
      },
    );
    BroadcastCells.call(this, rows, SfxHintId.ScDataChanged);
  } finally {
    calc.Dispose();
  }
}
