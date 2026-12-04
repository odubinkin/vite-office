/** @fileoverview Native traversal of formula cells during Calc area growth. */
import type { ScRange } from "../../../inc/address";
import { ProcessFormula } from "../../../inc/mtvcellfunc";
import { SharedFormulaUtil } from "../../../inc/sharedformula";
import type { ScColumn } from "./column";

/** Updates each formula at its own position, preserving native shared formula boundaries. @param this - Allocated column. @param area - Growth source. @param x - Added columns. @param y - Added rows. @returns Nothing. */
export function UpdateGrow(this: ScColumn, area: ScRange, x: number, y: number): void {
  const cells = this.GetCellStore();
  ProcessFormula(
    cells,
    /** Detaches the shared code before adjusting one origin and rejoins equivalent neighbors. @param row - Formula row. @param cell - Actual formula owner. @returns Nothing. */
    (row, cell) => {
      const position = cells.position(row);
      SharedFormulaUtil.unshareFormulaCell(position, cell);
      cell.UpdateGrow(area, x, y);
      this.JoinNewFormulaCell(position, cell);
    },
  );
}
