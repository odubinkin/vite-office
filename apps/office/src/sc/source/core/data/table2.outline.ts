/** @fileoverview Native automatic outline discovery from sparse worksheet formula cells. */
import type { ScRange } from "../../../inc/address";
import type { ScTable } from "../../../inc/table";
import { ScHorizontalCellIterator } from "./dociter";

/** Finds same-axis references on one side of each formula and inserts the first accepted group per row or column. @param this - Source worksheet. @param range - Formula search bounds. @returns Nothing. */
export function DoAutoOutline(this: ScTable, range: ScRange): void {
  const outline = this.StartOutlineTable();
  const [firstCol, firstRow, tab, lastCol, lastRow] = range.GetVars();
  const document = this.GetDoc();
  const row: [number] = [firstRow];
  const col: [number] = [firstCol];
  const rows = outline.GetRowArray();
  const columns = outline.GetColArray();
  const scan = new ScHorizontalCellIterator(document, tab, firstCol, firstRow, lastCol, lastRow);
  let foundRow = -1;
  let cell;
  while ((cell = scan.GetNext(col, row))) {
    if (row[0] === foundRow) continue;
    const reference = cell.getFormula()?.HasRefListExpressibleAsOneReference();
    if (!reference) continue;
    const [c1, r1, t1, c2, r2, t2] = reference.GetVars();
    if (
      c1 === col[0] &&
      c2 === col[0] &&
      t1 === tab &&
      t2 === tab &&
      Math.sign(r1 - row[0]) === Math.sign(r2 - row[0]) &&
      rows.Insert(r1, r2)
    )
      foundRow = row[0];
  }
  for (let column = firstCol; column <= this.ClampToAllocatedColumns(lastCol); column++) {
    const scanColumn = new ScHorizontalCellIterator(
      document,
      tab,
      column,
      firstRow,
      column,
      lastRow,
    );
    while ((cell = scanColumn.GetNext(col, row))) {
      const reference = cell.getFormula()?.HasRefListExpressibleAsOneReference();
      if (!reference) continue;
      const [c1, r1, t1, c2, r2, t2] = reference.GetVars();
      if (
        r1 === row[0] &&
        r2 === row[0] &&
        t1 === tab &&
        t2 === tab &&
        Math.sign(c1 - column) === Math.sign(c2 - column) &&
        columns.Insert(c1, c2)
      )
        break;
    }
  }
}
