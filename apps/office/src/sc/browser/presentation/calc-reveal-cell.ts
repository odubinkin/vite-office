/** @fileoverview Reveals the original Calc cursor and selection endpoints in scaled grid geometry. */
import type { ScTable } from "../../inc/table";
import type { CalcViewController } from "../controller/calc-view-controller";
import { CALC_SPLIT_HANDLE_SIZE, calcGridInsets, calcGridScrollX } from "./calc-grid-axis";
import { columnAtPixel, columnPixels } from "./column-geometry";
import { rowAtPixel, rowPixels } from "./row-geometry";

/** Reveals the original cursor or selection endpoint in the owning grid. @param root - Mounted workbench. @param controller - Native view controller. @param column - Native column. @param row - Native row. @param kind - Pointer surface. @param pane - Capturing grid window. @returns Nothing. */
export function revealCell(
  root: HTMLElement | null,
  controller: CalcViewController,
  column: number,
  row: number,
  kind: "cell" | "column" | "row",
  pane = controller.viewData.GetActivePart(),
): void {
  const client = root?.querySelector<HTMLDivElement>('[role="grid"]'),
    viewport = controller.viewport;
  const view = controller.viewData;
  const doc = view.GetDocument();
  const factor = view.GetZoomedPixelsPerTwip();
  if (!client?.clientWidth || !client.clientHeight) return;
  const table = doc.FetchTable(view.GetTabNumber()) as ScTable;
  const { left: insetLeft, top: insetTop } = calcGridInsets(view, viewport.rowHeight);
  const splitX = pane & 1 ? undefined : viewport.splitColumns;
  const splitY = pane & 2 ? undefined : viewport.splitRows;
  const left =
    columnPixels(table, 0, (splitX?.first ?? viewport.firstColumn) - 1, factor) +
    (splitX?.displacement ?? viewport.columnOffset);
  const top =
    rowPixels(table, 0, (splitY?.first ?? viewport.firstRow) - 1, factor) +
    (splitY?.displacement ?? viewport.rowOffset);
  const bodyWidth =
    splitX?.pixels ??
    client.clientWidth -
      insetLeft -
      (viewport.frozenColumns?.pixels ??
        (viewport.splitColumns ? viewport.splitColumns.pixels + CALC_SPLIT_HANDLE_SIZE : 0));
  const bodyHeight =
    splitY?.pixels ??
    client.clientHeight -
      insetTop -
      (viewport.frozenRows?.pixels ??
        (viewport.splitRows ? viewport.splitRows.pixels + CALC_SPLIT_HANDLE_SIZE : 0));
  const x = columnPixels(table, 0, column - 1, factor),
    right = columnPixels(table, 0, column, factor);
  const y = rowPixels(table, 0, row - 1, factor),
    bottom = rowPixels(table, 0, row, factor);
  const scrollX =
    kind !== "row" &&
    column > (viewport.frozenColumns?.last ?? -1) &&
    (x < left || right > left + bodyWidth);
  const scrollY =
    kind !== "column" &&
    row > (viewport.frozenRows?.last ?? -1) &&
    (y < top || bottom > top + bodyHeight);
  if (!scrollX && !scrollY) return;
  // Align on a cell boundary before mapping to the integer DOM track. Both
  // normal and trailing panes need the same SC_FOLLOW_LINE origin.
  const firstColumn =
    x < left
      ? column
      : Math.min(
          column,
          columnAtPixel(table, Math.max(0, right - bodyWidth - 1), doc.MaxCol(), factor) + 1,
        );
  const firstRow =
    y < top
      ? row
      : Math.min(
          row,
          rowAtPixel(table, Math.max(0, bottom - bodyHeight - 1), doc.MaxRow(), factor) + 1,
        );
  const offsets = controller.ScrollPaneWheel(
    calcGridScrollX(client, client.scrollLeft),
    client.scrollTop,
    client.clientWidth,
    client.clientHeight,
    scrollX ? columnPixels(table, 0, firstColumn - 1, factor) - left : 0,
    scrollY ? rowPixels(table, 0, firstRow - 1, factor) - top : 0,
    !!splitX,
    !!splitY,
  );
  if (scrollX && !splitX) client.scrollLeft = calcGridScrollX(client, offsets.left);
  if (scrollY && !splitY) client.scrollTop = offsets.top;
}
