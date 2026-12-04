/** @fileoverview Represents native CheckSplitCells admission for actual flat table print geometry from tblsel.cxx. */
import type { SwFEShell } from "./fetab";
import { SwTabFrame } from "../layout/tabfrm";
import { MINLAY } from "../../../inc/swtypes";
import { SwTable, type SwTableBox } from "../table/swtable";
import { RedlineType } from "../../../../svx/inc/ctredlin";
import { IsDeletedTableLine, IsTableHiddenByRedlines } from "../table/swtable-redline";
import { RES_BOXATR_FORMULA, RES_BOXATR_VALUE } from "../../../inc/hintids";
/** Checks native unsigned MINLAY spacing against actual selected column print widths. @param shell - Actual native frame-editing shell. @param divisions - Native unsigned division count. @param search - Exact selection or column expansion. @returns Whether the represented layout admits splitting. */
export function CheckSplitCells(
  shell: SwFEShell,
  divisions: number,
  search: 0 | 2 = SwTable.SEARCH_COL,
): boolean {
  if (!Number.isInteger(divisions) || divisions <= 1) return false;
  const table = shell.IsCursorInTable()?.GetTable();
  if (table === undefined) return false;
  const boxes = shell.GetTableSel(search),
    page = shell.GetDoc().GetPageDesc().GetValue(),
    frame = new SwTabFrame(table),
    upperWidth = page.width - page.leftMargin - page.rightMargin,
    minimum = (divisions * MINLAY) & 0xffff;
  try {
    if (boxes.length === 0 || frame.Format(upperWidth).width <= 0) return false;
    return table.GetTabLines().every(
      /** Checks actual selected boxes without replacing layout/model owners. @param line - Native row. @returns Whether admitted. */
      (line) =>
        line.GetTabBoxes().every(
          /** Tests selected cell print width. @param box - Actual box. @param column - Coordinate. @returns Whether wide enough. */
          (box) => !boxes.includes(box) || frame.GetBoxPrintWidth(box, upperWidth) >= minimum,
        ),
    );
  } finally {
    frame.DestroyImpl();
  }
}

/** Visits table selection in the native column-first, row-second order. @param shell - Active frame-editing shell. @returns Candidate cell owners or absence when neither direction contains data. */
export function GetAutoSumSel(shell: SwFEShell): readonly SwTableBox[] | undefined {
  const active = shell.GetCursor().GetPoint().GetNode().GetTableBox();
  const table = shell.IsCursorInTable()?.GetTable();
  if (!active || !table || IsTableHiddenByRedlines(table)) return undefined;
  const columns = new Set(shell.GetTableSel(SwTable.SEARCH_COL));
  const rows = new Set(shell.GetTableSel(SwTable.SEARCH_ROW));
  const hideRedlines = shell.GetLayout().IsHideRedlines();
  const above: SwTableBox[] = [];
  const left: SwTableBox[] = [];
  for (const line of table.GetTabLines()) {
    if (hideRedlines && IsDeletedTableLine(line)) continue;
    let lastColumnBox: SwTableBox | undefined;
    for (const box of line.GetTabBoxes()) {
      if (hideRedlines && box.GetRedlineType() === RedlineType.Delete) continue;
      if (box === active) {
        // Native checks the previous rows before admitting a prior cell on this line.
        if (EndsWithSumData(above)) {
          if (lastColumnBox) above.push(lastColumnBox);
          return above;
        }
        return EndsWithSumData(left) ? left : undefined;
      }
      if (columns.has(box)) lastColumnBox = box;
      if (rows.has(box)) left.push(box);
    }
    if (lastColumnBox) above.push(lastColumnBox);
  }
  return undefined;
}

/** Tests the nearest nonempty source box without interpreting its displayed text. @param boxes - Native ordered boxes. @returns Whether the direction terminates in a formula or value. */
function EndsWithSumData(boxes: readonly SwTableBox[]): boolean {
  for (let index = boxes.length - 1; index >= 0; --index) {
    const kind = boxes[index]?.IsFormulaOrValueBox();
    if (kind !== 0xffff) return kind === RES_BOXATR_FORMULA || kind === RES_BOXATR_VALUE;
  }
  return false;
}
