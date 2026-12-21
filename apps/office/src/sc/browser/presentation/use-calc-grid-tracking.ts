/** @fileoverview Native wheel and viewport tracking for the browser worksheet client. */
import { useEffect, useLayoutEffect, type RefObject } from "react";
import type { CalcViewController } from "../controller/calc-view-controller";
import { CellsAt } from "../../source/ui/view/viewdata.page";
import { columnPixels } from "./column-geometry";
import { rowPixels } from "./row-geometry";
import { calcGridInlineOffset, calcGridInsets, calcGridScrollX } from "./calc-grid-axis";

/** Applies logical scroll to the selected pane axes and mirrors the trailing DOM track. @param client - Browser grid. @param controller - Native view controller. @param dx - Logical horizontal delta. @param dy - Vertical delta. @param leadingX - Use the normal leading column pane. @param leadingY - Use the normal leading row pane. @returns Nothing. */
export function scrollCalcGridPanes(
  client: HTMLDivElement,
  controller: CalcViewController,
  dx: number,
  dy: number,
  leadingX: boolean,
  leadingY: boolean,
): void {
  const offsets = controller.ScrollPaneWheel(
    calcGridScrollX(client, client.scrollLeft),
    client.scrollTop,
    client.clientWidth,
    client.clientHeight,
    dx,
    dy,
    leadingX,
    leadingY,
  );
  client.scrollLeft = calcGridScrollX(client, offsets.left);
  client.scrollTop = offsets.top;
}

/** Converts discrete wheel steps to actual sheet pixels using the pane under the pointer.
 * @param controller - Active worksheet.
 * @param delta - Whole lines or pages.
 * @param horizontal - Column axis.
 * @param leading - Scroll the first normal split pane.
 * @param page - Use complete cells fitting the pane.
 * @returns Logical pixel distance to the new cell boundary.
 */
export function calcWheelDistance(
  controller: CalcViewController,
  delta: number,
  horizontal: boolean,
  leading: boolean,
  page: boolean,
): number {
  if (!delta) return 0;
  const { viewData: view, viewport } = controller;
  const doc = view.GetDocument();
  const table = doc.FetchTable(view.CurrentTabForData());
  if (!table) return 0;
  const split = leading ? (horizontal ? viewport.splitColumns : viewport.splitRows) : undefined;
  const size = split?.pixels ?? (horizontal ? viewport.bodyWidth : viewport.bodyHeight) ?? 0;
  const first = split?.first ?? (horizontal ? viewport.firstColumn : viewport.firstRow);
  const offset = split?.displacement ?? (horizontal ? viewport.columnOffset : viewport.rowOffset);
  const direction = delta > 0 ? 1 : -1;
  const step = page ? Math.max(1, CellsAt(view, first, direction, size, horizontal)) : 1;
  const maximum = horizontal ? doc.MaxCol() : doc.MaxRow();
  let target = Math.min(maximum, Math.max(0, first + delta * step));
  const from: [number] = [0],
    to: [number] = [maximum];
  if (horizontal ? table.ColHidden(target, from, to) : table.RowHidden(target, from, to)) {
    target = direction > 0 ? Math.min(maximum, to[0] + 1) : Math.max(0, from[0] - 1);
  }
  const pixels = horizontal ? columnPixels : rowPixels;
  return (
    direction *
      pixels(
        table,
        Math.min(first, target),
        Math.max(first, target) - 1,
        view.GetZoomedPixelsPerTwip(),
      ) -
    offset
  );
}

/** Tracks the browser grid client and its logical worksheet panes. @param root - Workbench root. @param controller - Actual worksheet view controller. @returns Nothing. */
export function useCalcGridTracking(
  root: RefObject<HTMLElement | null>,
  controller: CalcViewController,
): void {
  useLayoutEffect(
    /** Projects a queued viewport position at the DOM boundary. @returns Nothing. */ () => {
      const grid = root.current?.querySelector<HTMLDivElement>('[role="grid"]');
      if (!grid) return;
      const position = controller.TakePageScrollPosition();
      if (!position) return;
      grid.scrollLeft = calcGridScrollX(grid, position.left);
      grid.scrollTop = position.top;
    },
  );
  useEffect(
    /** Tracks concrete browser viewport changes separately from logical sheet rows. @returns Cleanup. */ () => {
      /** Measures the actual grid client before projecting visible cells. @returns Nothing. */
      function measure(): void {
        const client = root.current?.querySelector<HTMLDivElement>('[role="grid"]');
        if (client && client.clientHeight > 0)
          controller.MeasureViewport(
            calcGridScrollX(client, client.scrollLeft),
            client.scrollTop,
            client.clientWidth,
            client.clientHeight,
          );
      }
      measure();
      const grid = root.current?.querySelector<HTMLDivElement>('[role="grid"]');
      if (!grid) return;
      const client: HTMLDivElement = grid,
        wheelTarget = client.parentElement ?? client;
      // VCL accumulates fractional line steps independently for each window and axis.
      const partial = new Map<number, number>();
      /** Routes wheel deltas according to the pointer's left/right and top/bottom pair. @param event - Browser wheel event. @returns Nothing. */
      function wheel(event: WheelEvent): void {
        if (
          event.defaultPrevented ||
          client.closest("[inert]") ||
          !(event.target instanceof Element)
        )
          return;
        if (!client.contains(event.target) && !event.target.closest("[data-calc-outline]")) return;
        if (event.ctrlKey) {
          if (event.deltaY) controller.zoom.Step(event.deltaY < 0);
          event.preventDefault();
          return;
        }
        if (event.target.closest("textarea, [contenteditable=true]")) return;
        const viewport = controller.viewport;
        const bounds = client.getBoundingClientRect();
        const inset = calcGridInsets(controller.viewData, viewport.rowHeight);
        const x = calcGridInlineOffset(client, event.clientX) - inset.left;
        const y = event.clientY - bounds.top - inset.top;
        const leadingX = !!viewport.splitColumns && x < viewport.splitColumns.pixels;
        const leadingY = !!viewport.splitRows && y < viewport.splitRows.pixels;
        // The DOM scrollbars are compressed tracks. Native browser scrolling
        // would multiply small pixel deltas by the sheet-to-track ratio.
        const mode = event.deltaMode;
        const pane = Number(leadingX) + 2 * Number(leadingY);
        /** Accumulates discrete wheel fractions before resolving the pane geometry. @param delta - Browser units. @param horizontal - Column axis. @returns Logical pixels. */
        function distance(delta: number, horizontal: boolean): number {
          if (!delta || mode === 0) return delta;
          const key = 2 * pane + Number(horizontal);
          const lines = delta + (mode === 1 ? (partial.get(key) ?? 0) : 0);
          const steps = Math.trunc(lines);
          if (mode === 1) partial.set(key, lines - steps);
          return calcWheelDistance(
            controller,
            steps,
            horizontal,
            horizontal ? leadingX : leadingY,
            mode === 2,
          );
        }
        const dx =
          viewport.frozenColumns && x < viewport.frozenColumns.pixels
            ? 0
            : distance(
                calcGridScrollX(
                  client,
                  event.shiftKey && !event.deltaX ? event.deltaY : event.deltaX,
                ),
                true,
              );
        const dy =
          event.shiftKey || (viewport.frozenRows && y < viewport.frozenRows.pixels)
            ? 0
            : distance(event.deltaY, false);
        event.preventDefault();
        if (!dx && !dy) return;
        scrollCalcGridPanes(client, controller, dx, dy, leadingX, leadingY);
      }
      wheelTarget.addEventListener("wheel", wheel, { passive: false });
      window.addEventListener("resize", measure);
      return /** Removes the browser viewport listeners. @returns Nothing. */ () => {
        wheelTarget.removeEventListener("wheel", wheel);
        window.removeEventListener("resize", measure);
      };
    },
    [controller, root],
  );
}
