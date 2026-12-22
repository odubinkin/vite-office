/** @fileoverview Browser window tracking for native Calc selected-block drag and drop. */
import { useLayoutEffect, useRef, useState, type PointerEvent } from "react";
import { useWindowTracking } from "../../../vcl/browser/use-window-tracking";
import { ScAddress } from "../../inc/address";
import type { ScViewData } from "../../source/ui/inc/viewdata";
import {
  AcceptPrivateDrop,
  type ScDropAction,
  type ScPrivateDrop,
} from "../../source/ui/view/gridwin.drag-drop";
import type { ScCellDragSource } from "../../source/ui/view/select";
import type { CalcPaintBand } from "./calc-grid-axis";
import {
  type CalcDragPan,
  calcGridBodyPoint,
  measureCalcGridPointer,
  type CalcGridPointerGeometry,
} from "./calc-grid-pointer";

/** Native selection and drop callbacks borrowed from the mounted Calc view. */
export interface ScBlockDragBindings {
  readonly begin: (position: ScAddress) => ScCellDragSource | undefined;
  readonly pan: CalcDragPan;
  readonly drop: (source: ScCellDragSource, drop: ScPrivateDrop) => void;
}

/** Browser client coordinates and platform drag modifier state. */
type BlockDragPointer = Pick<
  globalThis.PointerEvent,
  "clientX" | "clientY" | "ctrlKey" | "metaKey" | "shiftKey" | "altKey"
>;

const dragThreshold = 4;
const dropScrollSensitive = 20;

/** Applies the native DropScroll sensitive edge in client pixels. @param position - Client position. @param extent - Whole body size. @param band - Pane under the pointer. @param maximum - Last worksheet index. @returns Logical step. */
function dropScrollDirection(
  position: number,
  extent: number,
  band: CalcPaintBand,
  maximum: number,
): number {
  // Fixed bands have no scroll origin of their own.
  if (band.leading && band.clipEnd === undefined) return 0;
  const end = band.clipEnd ?? extent;
  if (end - band.clipStart <= dropScrollSensitive * 3) return 0;
  if (position < band.clipStart + dropScrollSensitive) return band.first > 0 ? -1 : 0;
  return band.first < maximum && position >= end - dropScrollSensitive ? 1 : 0;
}

/** Borrows window tracking and latest pane geometry through the original marked-area wait and drag lifetime. @param gridRef - Mounted worksheet client. @param view - Actual view data. @param geometry - Current measured panel. @param bindings - Native selection callbacks. @param enabled - Gesture admission. @returns Drag start, cursor and accepted drop frame. */
export function useScBlockDrag(
  gridRef: Readonly<{ current: HTMLDivElement | null }>,
  view: ScViewData,
  geometry: CalcGridPointerGeometry,
  bindings: ScBlockDragBindings | undefined,
  enabled: boolean,
) {
  const tracking = useWindowTracking(enabled, view);
  const latest = useRef(geometry);
  const [preview, setPreview] = useState<{ drop?: ScPrivateDrop; cursor: string }>();
  useLayoutEffect(
    /** Retains the current pane origins while native DropScroll changes them. @returns Nothing. */ () => {
      latest.current = geometry;
    },
    [geometry],
  );

  /** Waits for a true drag while keeping the marked block on a possible interior click. @param event - Original pointer press. @param position - Pressed worksheet cell. @param select - Normal selection on mouseup without a drag. @returns Whether this gesture was admitted. */
  function begin(
    event: PointerEvent<HTMLElement>,
    position: ScAddress,
    select: () => void,
  ): boolean {
    if (!enabled || !bindings || event.altKey || event.shiftKey || event.metaKey || event.ctrlKey)
      return false;
    const source = bindings.begin(position);
    if (!source) return false;
    const actions = bindings;
    const dragSource = source;
    const startX = event.clientX;
    const startY = event.clientY;
    const tab = position.Tab();
    let active = false;
    let latestPointer: BlockDragPointer | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const doc = view.GetDocument();
    const [left, top, , right, bottom] = source.range.GetVars();
    const wholeSheet = left === 0 && top === 0 && right === doc.MaxCol() && bottom === doc.MaxRow();

    /** Scrolls the pane before resolving AcceptPrivateDrop, as in ScGridWindow::AcceptDrop.
     * @param pointer - Current pointer.
     * @param grid - Worksheet client.
     * @param scroll - Only drag motion repeats DropScroll.
     * @returns Admitted frame, or no destination outside a worksheet pane.
     */
    function destination(pointer: BlockDragPointer, grid: HTMLDivElement, scroll: boolean) {
      if (view.CurrentTabForData() !== tab) return;
      const geometry = latest.current;
      const { x, y, width, height } = calcGridBodyPoint(grid, pointer, geometry);
      if (x < 0 || y < 0 || x >= width || y >= height) return;
      const column = geometry.xAxis.BandAt(x);
      const row = geometry.yAxis.BandAt(y);
      if (x >= (column.clipEnd ?? width) || y >= (row.clipEnd ?? height)) return;
      let axes;
      if (scroll && !wholeSheet) {
        const dx = dropScrollDirection(x, width, column, doc.MaxCol());
        const dy = dropScrollDirection(y, height, row, doc.MaxRow());
        if (dx || dy) {
          axes = actions.pan(grid, dx, dy, column.leading, row.leading);
          timer = setTimeout(
            /** Repeats the accepted drag while the pointer remains at the pane edge. @returns Nothing. */ () =>
              movePointer(pointer),
            150,
          );
        }
      }
      const measurement = measureCalcGridPointer(
        grid,
        pointer,
        axes ? { ...geometry, ...axes } : geometry,
        view,
      );
      const primary = pointer.ctrlKey || pointer.metaKey;
      const action: ScDropAction =
        primary && pointer.shiftKey ? "link" : primary || !dragSource.moveAllowed ? "copy" : "move";
      const point = new ScAddress(measurement.point.column, measurement.point.row, tab);
      return AcceptPrivateDrop(doc, dragSource, point, action, pointer.altKey);
    }

    /** Paints admitted drop geometry and repeats native scrolling near the client edges. @param pointer - Actual window motion. @returns Nothing. */
    function movePointer(pointer: BlockDragPointer): void {
      clearTimeout(timer);
      latestPointer = pointer;
      if (
        !active &&
        Math.max(Math.abs(pointer.clientX - startX), Math.abs(pointer.clientY - startY)) <
          dragThreshold
      )
        return;
      active = true;
      const grid = gridRef.current;
      if (!grid) return;
      const target = destination(pointer, grid, true);
      setPreview({
        ...(target ? { drop: target } : {}),
        cursor: !target ? "not-allowed" : target.action === "link" ? "alias" : target.action,
      });
    }

    return Boolean(
      tracking.StartTracking(event, {
        /** The source waits without changing selection until motion crosses the drag threshold. @returns Nothing. */
        onStart: () => {},
        onMove: movePointer,
        /** Updates the applied drop mode even when the pointer is still. @param event - Modifier transition. @returns Nothing. */
        onModifierChange: (event) => {
          if (!active || !latestPointer) return;
          movePointer({
            clientX: latestPointer.clientX,
            clientY: latestPointer.clientY,
            altKey: event.altKey,
            ctrlKey: event.ctrlKey,
            metaKey: event.metaKey,
            shiftKey: event.shiftKey,
          });
        },
        /** Accepts the last pointer action only after actual dragging. @param cancelled - Window cancellation. @param pointer - Last pointer. @returns Nothing. */
        onEnd: (cancelled, pointer) => {
          clearTimeout(timer);
          setPreview(undefined);
          if (cancelled || !pointer) return;
          const grid = gridRef.current;
          if (!grid) return;
          if (
            !active &&
            Math.max(Math.abs(pointer.clientX - startX), Math.abs(pointer.clientY - startY)) <
              dragThreshold
          ) {
            select();
            return;
          }
          const target = destination(pointer, grid, false);
          if (target) actions.drop(dragSource, target);
        },
      }),
    );
  }
  return { begin, preview };
}
