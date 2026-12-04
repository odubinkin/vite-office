/** @fileoverview Original ScTable edge occupancy used to find a Fill Series source. */
import type { ScRange } from "../../../inc/address";
import { FillDir } from "../../../inc/global";
import { element_type_empty } from "../../../inc/mtvelements";
import type { ScTable } from "./table";

/** Returns the number of empty rows or columns at the destination edge. @param table - Source sheet. @param area - Original block. @param direction - Fill direction. @returns Empty line count. */
export function GetEmptyLinesInBlock(table: ScTable, area: ScRange, direction: FillDir): number {
  const [left, top, , right, bottom] = area.GetVars();
  const last = table.ClampToAllocatedColumns(right);
  if (direction === FillDir.FILL_TO_BOTTOM || direction === FillDir.FILL_TO_TOP) {
    const forward = direction === FillDir.FILL_TO_BOTTOM;
    let empty = bottom - top + 1;
    for (let col = left; col <= last && empty !== 0; ++col) {
      const column = table.FetchColumn(col);
      if (!column) continue;
      const store = column.GetCellStore();
      const block = store.cposition(forward ? bottom : top).first.get();
      const edge = forward ? bottom - block.position + 1 : block.size + block.position - top;
      empty = block.type === element_type_empty ? Math.min(empty, edge) : 0;
    }
    return empty;
  }

  if (direction === FillDir.FILL_TO_RIGHT) {
    let column = last;
    while (column >= left && table.FetchColumn(column)?.IsEmptyData(top, bottom)) --column;
    return right - Math.max(column, left - 1);
  }
  let column = left;
  while (column <= last && table.FetchColumn(column)?.IsEmptyData(top, bottom)) ++column;
  return column > last ? right - left + 1 : column - left;
}
