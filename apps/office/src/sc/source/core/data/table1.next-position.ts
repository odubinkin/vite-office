/** @fileoverview Calc sheet traversal for Tab and Enter from table1.cxx. */
import { SC_TABSTART_NONE } from "../../../inc/address";
import type { ScProtectionAttr } from "../../../inc/attrib";
import { HasAttrFlags } from "../../../inc/global";
import type { ScMarkData } from "../../../inc/markdata";
import { ATTR_PROTECTION } from "../../../inc/scitems";
import type { ScTable } from "./table";

/** Inclusive source traversal limits. */
interface TraversalBounds {
  readonly left: number;
  readonly top: number;
  readonly right: number;
  readonly bottom: number;
}

/** Source sheet traversal inside marked or printable form bounds. @param table - Active table. @param col - Column input and output. @param row - Row input and output. @param dx - Horizontal direction. @param dy - Vertical direction. @param marked - Restrict to the copied marks. @param unlocked - Restrict to unlocked cells when protected. @param marks - Worksheet marks converted to multi marks. @param tabStart - Remembered starting column. @returns Nothing. */
export function GetNextTablePosition(
  table: ScTable,
  col: [number],
  row: [number],
  dx: number,
  dy: number,
  marked: boolean,
  unlocked: boolean,
  marks: ScMarkData,
  tabStart: number,
): void {
  const doc = table.GetDoc();
  const protectedSheet = table.IsProtected();
  unlocked = unlocked && protectedSheet;
  let x = col[0] + dx,
    y = row[0] + dy;

  if (!marked && !unlocked) {
    if (doc.ValidColRow(x, y)) {
      col[0] = x;
      row[0] = y;
    }
    if (tabStart !== SC_TABSTART_NONE) col[0] = tabStart;
    return;
  }

  let bounds: TraversalBounds;
  if (marked) {
    const area = marks.IsMarked() ? marks.GetMarkArea() : marks.GetMultiMarkArea();
    bounds = {
      left: area.aStart.Col(),
      top: area.aStart.Row(),
      right: area.aEnd.Col(),
      bottom: area.aEnd.Row(),
    };
  } else {
    const lastCol: [number] = [col[0]],
      lastRow: [number] = [row[0]];
    table.GetPrintArea(lastCol, lastRow);
    bounds = {
      left: 0,
      top: 0,
      right: Math.min(doc.MaxCol(), lastCol[0] + 42),
      bottom: Math.min(doc.MaxRow(), lastRow[0] + 42),
    };
  }

  if (dy) {
    const up = dy < 0;
    if (marked) y = marks.GetNextMarked(x, y, up);
    if (tabStart !== SC_TABSTART_NONE) {
      dx = dy;
      x = tabStart;
    } else {
      const next = findVertical(table, x, y, dy, bounds, marked, protectedSheet, marks);
      if (!next) return;
      [x, y] = next;
    }
  }

  if (dx) {
    const next = findHorizontal(table, x, y, dx < 0 ? -1 : 1, bounds, marked, unlocked, marks);
    if (!next) return;
    [x, y] = next;
  }
  if (doc.ValidColRow(x, y)) {
    col[0] = x;
    row[0] = y;
  }
}

/** Finds the next vertical position and wraps through visible columns. @param table - Active sheet. @param col - Initial column. @param row - Initial row. @param delta - Row direction. @param bounds - Traversal bounds. @param marked - Restrict to marks. @param protectedSheet - Test source cell protection in the vertical walk. @param marks - Native marks. @returns Found position or no move. */
function findVertical(
  table: ScTable,
  col: number,
  row: number,
  delta: number,
  bounds: TraversalBounds,
  marked: boolean,
  protectedSheet: boolean,
  marks: ScMarkData,
): [number, number] | undefined {
  const step = delta < 0 ? -1 : 1;
  const doc = table.GetDoc();
  const first: [number] = [0],
    last: [number] = [0];
  let wraps = 0;
  for (;;) {
    const column = table.GetColumnData(col);
    while (doc.ValidRow(row)) {
      // ScTable::SkipRow checks protection before visibility. A protected run
      // cannot yield a destination, even if it contains a different hidden span.
      const locked = protectedSheet && table.HasAttrib(col, row, col, row, HasAttrFlags.Protected);
      if (locked && row > bounds.bottom) row = step < 0 ? bounds.bottom : doc.MaxRow() + delta;
      else if (!locked && table.RowHidden(row, first, last)) {
        row = Math.abs(delta) === 1 ? (step < 0 ? first[0] - 1 : last[0] + 1) : row + delta;
      } else if (locked || table.HasAttrib(col, row, col, row, HasAttrFlags.Overlapped)) {
        // Both lock and merge flags are constant throughout an attribute run.
        if (Math.abs(delta) === 1 && column.GetPatternRange(first, last, row))
          row = step < 0 ? first[0] - 1 : last[0] + 1;
        else row += delta;
      } else break;
      if (marked) row = marks.GetNextMarked(col, row, step < 0);
    }

    if (row >= bounds.top && row <= bounds.bottom) return [col, row];
    col += step;
    if (col >= bounds.left && col <= bounds.right && table.ColHidden(col, first, last))
      col = (step < 0 ? first[0] : last[0]) + step;
    if (col < bounds.left || col > bounds.right) {
      if (++wraps >= 2) return undefined;
      col = col < bounds.left ? bounds.right : bounds.left;
    }
    row = row < bounds.top ? bounds.bottom : bounds.top;
    if (marked) row = marks.GetNextMarked(col, row, step < 0);
  }
}

/** Finds the next unlocked row using the actual column attribute runs. @param table - Active sheet. @param col - Column. @param row - Start row. @param step - Direction. @returns First unlocked row or an out-of-sheet sentinel. */
function nextUnprotected(table: ScTable, col: number, row: number, step: 1 | -1): number {
  const doc = table.GetDoc();
  const column = table.GetColumnData(col);
  const first: [number] = [0],
    last: [number] = [doc.MaxRow()];
  while (doc.ValidRow(row)) {
    const pattern = column.GetPatternRange(first, last, row);
    const protection = pattern?.GetItem(ATTR_PROTECTION) as ScProtectionAttr | undefined;
    if (!protection?.GetProtection() && !protection?.GetHideCell()) break;
    row = (step < 0 ? first[0] : last[0]) + step;
  }
  return row;
}

/** Checks the native horizontal source candidate. @param table - Active sheet. @param col - Candidate column. @param row - Candidate row. @param marked - Restrict to marks. @param unlocked - Restrict to unlocked cells. @param marks - Native marks. @returns Whether the candidate can be used. */
function validNextPosition(
  table: ScTable,
  col: number,
  row: number,
  marked: boolean,
  unlocked: boolean,
  marks: ScMarkData,
): boolean {
  return (
    table.GetDoc().ValidColRow(col, row) &&
    !(marked && !marks.IsCellMarked(col, row)) &&
    !table.HasAttrib(col, row, col, row, HasAttrFlags.Overlapped) &&
    !(unlocked && table.HasAttrib(col, row, col, row, HasAttrFlags.Protected)) &&
    !table.RowHidden(row) &&
    !table.ColHidden(col)
  );
}

/** Walks directional row candidates from each column, preserving native wrap and tie order. @param table - Active sheet. @param col - Initial column. @param row - Initial row. @param step - Direction. @param bounds - Traversal limits. @param marked - Restrict to marks. @param unlocked - Restrict to unlocked cells. @param marks - Native marks. @returns Next position or no move. */
function findHorizontal(
  table: ScTable,
  col: number,
  row: number,
  step: 1 | -1,
  bounds: TraversalBounds,
  marked: boolean,
  unlocked: boolean,
  marks: ScMarkData,
): [number, number] | undefined {
  const { left, right, top, bottom } = bounds;
  if (col < left) {
    col = right;
    row = row <= top ? bottom : row - 1;
  }
  if (col > right) {
    col = left;
    row = row >= bottom ? top : row + 1;
  }
  const first: [number] = [0],
    last: [number] = [0];
  const backwards = step < 0;
  const start = backwards ? right : left;
  const limit = backwards ? top : bottom;

  // Finish the current row before querying other rows. A hidden segment
  // cannot supply a target in any row of the selection.
  for (let x = col; x >= left && x <= right; x += step) {
    if (table.ColHidden(x, first, last)) x = backwards ? first[0] : last[0];
    else if (validNextPosition(table, x, row, marked, unlocked, marks)) return [x, row];
  }

  // ScTable::GetNextPos chooses the nearest candidate row, preferring the
  // first column in travel order on ties. Reduce once per visible column
  // instead of re-scanning all columns after each rejected candidate.
  for (const from of [row + step, backwards ? bottom : top]) {
    if ((from - limit) * step > 0) continue;
    let best: [number, number] | undefined;
    for (let x = start; x >= left && x <= right; x += step) {
      if (table.ColHidden(x, first, last)) {
        x = backwards ? first[0] : last[0];
        continue;
      }
      const end = best ? best[1] - step : limit;
      let y = from;
      while ((y - end) * step <= 0) {
        if (marked) y = marks.GetNextMarked(x, y, backwards);
        if (unlocked) y = nextUnprotected(table, x, y, step);
        if ((y - end) * step > 0) break;
        if (table.RowHidden(y, first, last)) {
          y = (backwards ? first[0] : last[0]) + step;
          continue;
        }
        // An unlocked candidate can fall outside the marks. Only skip a
        // whole pattern when the merge flag itself excludes every row.
        if (table.HasAttrib(x, y, x, y, HasAttrFlags.Overlapped)) {
          const pattern = table.GetColumnData(x).GetPatternRange(first, last, y);
          y = (pattern ? (backwards ? first[0] : last[0]) : y) + step;
          continue;
        }
        if (!marked || marks.IsCellMarked(x, y)) {
          if (y === from) return [x, y];
          best = [x, y];
          break;
        }
        y += step;
      }
    }
    if (best) return best;
  }
  return undefined;
}
