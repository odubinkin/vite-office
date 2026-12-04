/** @fileoverview Native ScColumn horizontal ownership moves for worksheet shift operations. */
import { SfxHintId } from "../../../../svl/inc/hint";
import { ScAddress } from "../../../inc/address";
import type { ScMergeFlagAttr } from "../../../inc/attrib";
import { ScHint } from "../../../inc/brdcst";
import { element_type_empty } from "../../../inc/mtvelements";
import { ProcessFormula } from "../../../inc/mtvcellfunc";
import { ATTR_MERGE_FLAG } from "../../../inc/scitems";
import { SharedFormulaUtil } from "../../../inc/sharedformula";
import type { ScColumn } from "./column";

/** Denies a pushed-out occupied or horizontally covered row interval. @param this - Real column. @param first - First row. @param last - Last row. @returns Whether the interval can be discarded. */
export function TestInsertCol(this: ScColumn, first: number, last: number): boolean {
  if (!this.IsEmptyData(first, last)) return false;
  for (let row = first; row <= last;) {
    const begin: [number] = [row],
      end: [number] = [last];
    const pattern = this.GetPatternRange(begin, end, row);
    const flags = pattern?.GetItem(ATTR_MERGE_FLAG) as ScMergeFlagAttr | undefined;
    if (flags?.IsHorOverlapped()) return false;
    row = end[0] + 1;
  }
  return true;
}

/** Exchanges whole owned column stores and rebinds the native position and block events. @param this - First real column. @param other - Second real column on the same sheet. @returns Nothing. */
export function SwapCol(this: ScColumn, other: ScColumn): void {
  this["maBroadcasters"].swap(other["maBroadcasters"]);
  this["maCells"].swap(other["maCells"]);
  this["maCellTextAttrs"].swap(other["maCellTextAttrs"]);
  this["maCellNotes"].swap(other["maCellNotes"]);
  this["maCells"].event_handler().swap(other["maCells"].event_handler());
  this["maCellNotes"].event_handler().swap(other["maCellNotes"].event_handler());
  [this.mnBlkCountFormula, other.mnBlkCountFormula] = [
    other.mnBlkCountFormula,
    this.mnBlkCountFormula,
  ];
  [this.mnBlkCountCellNotes, other.mnBlkCountCellNotes] = [
    other.mnBlkCountCellNotes,
    this.mnBlkCountCellNotes,
  ];

  [this["pAttrArray"], other["pAttrArray"]] = [other["pAttrArray"], this["pAttrArray"]];
  for (const column of [this, other]) {
    column["pAttrArray"].SetCol(column["nCol"]);
    ProcessFormula(
      column["maCells"],
      /** Resets each transferred formula to its actual owning column. @param row - Store row. @param cell - Actual formula. @returns Nothing. */
      (row, cell) => {
        void row;
        cell.aPos.SetCol(column["nCol"]);
      },
    );
  }
}

/** Transfers a selected row interval with listeners, formulas, text attributes and notes. @param this - Source column. @param first - First moved row. @param last - Last moved row. @param other - Destination column. @returns Nothing. */
export function MoveTo(this: ScColumn, first: number, last: number, other: ScColumn): void {
  const doc = this.GetDoc();
  const cells = this.GetCellStore(),
    target = other.GetCellStore();
  this["pAttrArray"].CopyArea(first, last, 0, other["pAttrArray"]);
  this["pAttrArray"].DeleteArea(first, last);

  const spans: [number, number][] = [];
  const iter = cells.position(first).first;
  for (; !iter.equals(cells.end()); iter.increment()) {
    const block = iter.get();
    if (block.position > last) break;
    if (block.type !== element_type_empty)
      spans.push([
        Math.max(first, block.position),
        Math.min(last, block.position + block.size - 1),
      ]);
  }
  const below = last + 1;
  for (const store of [cells, target]) {
    SharedFormulaUtil.splitFormulaCellGroup(store.position(first));
    if (doc.ValidRow(below)) SharedFormulaUtil.splitFormulaCellGroup(store.position(below));
  }
  this["maBroadcasters"].transfer(first, last, other["maBroadcasters"], first);
  cells.transfer(first, last, target, first);
  this["maCellTextAttrs"].transfer(first, last, other["maCellTextAttrs"], first);
  this["maCellNotes"].transfer(first, last, other["maCellNotes"], first);

  for (const row of [first, below]) {
    if (!doc.ValidRow(row) || !SharedFormulaUtil.joinFormulaCellAbove(target.position(row)))
      continue;
    other.SetNeedsListeningGroup(row);
  }

  const machine = doc.GetBASM();
  if (!machine) return;
  const address = new ScAddress(this["nCol"], first, this["nTab"]);
  const hint = new ScHint(SfxHintId.ScDataChanged, address);
  for (const [start, end] of spans)
    for (let row = start; row <= end; ++row) {
      hint.SetAddressRow(row);
      if (machine.AreaBroadcast(hint)) doc.TrackFormulas(hint.GetId());
    }
}
