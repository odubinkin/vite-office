/** @fileoverview Original vertical row operations on the represented ScColumn stores. */
import { ScAddress } from "../../../inc/address";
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
