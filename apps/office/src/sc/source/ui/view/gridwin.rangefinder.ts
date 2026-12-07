/** @fileoverview Original Calc RangeFinder corner hit and movement from gridwin.cxx. */
import { ScAddress, ScRange } from "../../../inc/address";
import type { ScRangeFindData } from "../app/rfindlst";

/** Original range finder corner identities. */
export enum RfCorner {
  NONE = 0,
  LEFT_UP = 1,
  RIGHT_UP = 2,
  LEFT_DOWN = 3,
  RIGHT_DOWN = 4,
}

/** Pointed worksheet cell and mirrored logical coordinates relative to its leading corner. */
interface RangeFinderPoint {
  readonly column: number;
  readonly row: number;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

/** Native mousedown data for one reference grip or move operation. */
export interface RangeFinderHit {
  readonly index: number;
  readonly corner: RfCorner;
  readonly offsetColumn: number;
  readonly offsetRow: number;
}

/** Walks source references in paint order from the topmost and checks corners within the pointed cell. @param entries - Visible original reference list. @param tab - Active data sheet. @param point - Current pane point. @returns Native drag identity when a reference contains the pointed cell. */
export function HitRangeFinder(
  entries: readonly ScRangeFindData[],
  tab: number,
  point: RangeFinderPoint,
): RangeFinderHit | undefined {
  const address = new ScAddress(point.column, point.row, tab);
  const left = point.x >= 0 && point.x <= 8;
  const right = point.x >= point.width - 8 && point.x <= point.width;
  const top = point.y >= 0 && point.y <= 8;
  const bottom = point.y >= point.height - 8 && point.y <= point.height;
  for (let index = entries.length - 1; index >= 0; index--) {
    const area = entries[index]?.aRef;
    if (!area?.Contains(address)) continue;
    const { aStart, aEnd } = area;
    let corner = RfCorner.NONE;
    if (left && top && address.equals(aStart)) corner = RfCorner.LEFT_UP;
    else if (right && bottom && address.equals(aEnd)) corner = RfCorner.RIGHT_DOWN;
    else if (right && top && address.equals(new ScAddress(aEnd.Col(), aStart.Row(), aStart.Tab())))
      corner = RfCorner.RIGHT_UP;
    else if (
      left &&
      bottom &&
      address.equals(new ScAddress(aStart.Col(), aEnd.Row(), aStart.Tab()))
    )
      corner = RfCorner.LEFT_DOWN;
    return {
      index,
      corner,
      offsetColumn: point.column - aStart.Col(),
      offsetRow: point.row - aStart.Row(),
    };
  }
  return undefined;
}

/** Moves or resizes the original reference. Source column overflow uses the maximum row in its correction. @param source - Current native reference. @param hit - Original pointer grip. @param column - Current pointed column. @param row - Current pointed row. @param maxCol - Source column limit. @param maxRow - Source row limit. @param release - Whether to put endpoints back in order. @returns Current source range. */
export function RFMouseMove(
  source: ScRange,
  hit: RangeFinderHit,
  column: number,
  row: number,
  maxCol: number,
  maxRow: number,
  release: boolean,
): ScRange {
  const range = new ScRange(source);
  switch (hit.corner) {
    case RfCorner.LEFT_UP:
      range.aStart.SetCol(column);
      range.aStart.SetRow(row);
      break;
    case RfCorner.LEFT_DOWN:
      range.aStart.SetCol(column);
      range.aEnd.SetRow(row);
      break;
    case RfCorner.RIGHT_UP:
      range.aEnd.SetCol(column);
      range.aStart.SetRow(row);
      break;
    case RfCorner.RIGHT_DOWN:
      range.aEnd.SetCol(column);
      range.aEnd.SetRow(row);
      break;
    case RfCorner.NONE: {
      let firstCol = Math.max(0, column - hit.offsetColumn);
      let firstRow = Math.max(0, row - hit.offsetRow);
      let lastCol = firstCol + (source.aEnd.Col() - source.aStart.Col());
      let lastRow = firstRow + (source.aEnd.Row() - source.aStart.Row());
      if (lastCol > maxCol) {
        firstCol -= lastCol - maxRow;
        lastCol = maxCol;
      }
      if (lastRow > maxRow) {
        firstRow -= lastRow - maxRow;
        lastRow = maxRow;
      }
      range.aStart.SetCol(firstCol);
      range.aStart.SetRow(firstRow);
      range.aEnd.SetCol(lastCol);
      range.aEnd.SetRow(lastRow);
      break;
    }
  }
  if (release) range.PutInOrder();
  return range;
}
