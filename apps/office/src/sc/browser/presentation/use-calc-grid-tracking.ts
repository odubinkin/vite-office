/** @fileoverview Native wheel and viewport tracking for the browser worksheet client. */
import { useEffect, useLayoutEffect, type RefObject } from "react";
import type { CalcViewController } from "../controller/calc-view-controller";
import { calcGridInlineOffset, calcGridInsets, calcGridScrollX } from "./calc-grid-axis";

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
      /** Routes wheel deltas according to the pointer's left/right and top/bottom pair. @param event - Browser wheel event. @returns Nothing. */
      function wheel(event: WheelEvent): void {
        if (event.ctrlKey) {
          if (client.closest("[inert]")) return;
          if (event.deltaY) controller.zoom.Step(event.deltaY < 0);
          event.preventDefault();
          return;
        }
        const viewport = controller.viewport;
        const outline = (event.target as Element).closest("[data-calc-outline]");
        if (!viewport.splitColumns && !viewport.splitRows && !outline) return;
        const bounds = client.getBoundingClientRect();
        const inset = calcGridInsets(controller.viewData, viewport.rowHeight);
        const x = calcGridInlineOffset(client, event.clientX) - inset.left;
        const y = event.clientY - bounds.top - inset.top;
        const leadingX = !!viewport.splitColumns && x < viewport.splitColumns.pixels;
        const leadingY = !!viewport.splitRows && y < viewport.splitRows.pixels;
        const modeX = event.deltaMode === 2 ? client.clientWidth : event.deltaMode === 1 ? 16 : 1;
        const modeY = event.deltaMode === 2 ? client.clientHeight : event.deltaMode === 1 ? 16 : 1;
        const dx = (event.shiftKey && !event.deltaX ? event.deltaY : event.deltaX) * modeX;
        const dy = event.shiftKey ? 0 : event.deltaY * modeY;
        const offsets = controller.ScrollPaneWheel(
          calcGridScrollX(client, client.scrollLeft),
          client.scrollTop,
          client.clientWidth,
          client.clientHeight,
          calcGridScrollX(client, dx),
          dy,
          leadingX,
          leadingY,
        );
        client.scrollLeft = calcGridScrollX(client, offsets.left);
        client.scrollTop = offsets.top;
        event.preventDefault();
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
