/** @fileoverview Source column-fragment swapping and formula positions used by column sorts. */
import type {
  ContainerEvent,
  multi_type_vector,
} from "../../../../external/mdds/include/mdds/multi_type_vector/soa/main";
import { ScAddress } from "../../../inc/address";
import { CellNoteStoreType, CellStoreType, CellTextAttrStoreType } from "../../../inc/mtvelements";
import { ProcessFormula } from "../../../inc/mtvcellfunc";
import type { ScColumn } from "./column";
import { CellAttributeHolder } from "./patattr";

/** Swaps the same row interval between two native typed stores. @param first - First row. @param last - Last row. @param column - First store. @param other - Second store. @param spare - Empty temporary store using the same Calc element traits. @returns Nothing. */
function SwapStores<E extends ContainerEvent>(
  first: number,
  last: number,
  column: multi_type_vector<E>,
  other: multi_type_vector<E>,
  spare: multi_type_vector<E>,
): void {
  try {
    column.transfer(first, last, spare, 0);
    other.transfer(first, last, column, first);
    spare.transfer(0, last - first, other, first);
  } finally {
    spare.dispose();
  }
}

/** Swaps the original cell, text attribute, note and optionally pattern owners over a row fragment. @param column - First column. @param other - Second column. @param first - First row. @param last - Last row. @param formats - Whether pattern owners travel. @returns Nothing. */
export function Swap(
  column: ScColumn,
  other: ScColumn,
  first: number,
  last: number,
  formats: boolean,
): void {
  const count = last - first + 1;
  SwapStores(first, last, column.GetCellStore(), other.GetCellStore(), new CellStoreType(count));
  SwapStores(
    first,
    last,
    column["maCellTextAttrs"],
    other["maCellTextAttrs"],
    new CellTextAttrStoreType(count),
  );
  SwapStores(
    first,
    last,
    column["maCellNotes"],
    other["maCellNotes"],
    new CellNoteStoreType(count),
  );
  if (!formats) return;
  for (let row = first; row <= last;) {
    const a: [number] = [row];
    const b: [number] = [row];
    const start: [number] = [row];
    const left = column.GetPatternRange(start, a, row);
    const right = other.GetPatternRange(start, b, row);
    const end = Math.min(last, a[0], b[0]);
    if (left !== right) {
      const saved = new CellAttributeHolder(left);
      const next = new CellAttributeHolder(right);
      try {
        column["pAttrArray"].SetPatternArea(row, end, next);
        other["pAttrArray"].SetPatternArea(row, end, saved);
      } finally {
        saved.Dispose();
        next.Dispose();
      }
    }
    row = end + 1;
  }
}

/** Resets moved formula anchors and adjusts shared code once at the group header. @param column - Destination column. @param first - First row. @param last - Last row. @returns Nothing. */
export function ResetFormulaCellPositions(column: ScColumn, first: number, last: number): void {
  const store = column.GetCellStore();
  ProcessFormula(
    store.begin(),
    store,
    first,
    last,
    /** Rebases each moved formula and the unique operands owned by its group. @param row - Actual row. @param cell - Moved formula. @returns Nothing. */
    (row, cell) => {
      const old = new ScAddress(cell.aPos);
      cell.aPos.SetCol(column.GetCol());
      cell.aPos.SetRow(row);
      if (!cell.IsShared() || cell.IsSharedTop())
        cell.GetCode().AdjustReferenceOnMovedOriginIfOtherSheet(old, cell.aPos);
    },
  );
}
