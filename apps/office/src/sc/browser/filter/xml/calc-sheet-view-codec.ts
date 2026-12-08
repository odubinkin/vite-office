/** @fileoverview Worker transport for detached Calc worksheet view settings. */
import type { ScDocument } from "../../../inc/document";
import {
  setSheetTabSelected,
  isSheetPaneLayout,
  setSheetPaneLayout,
  setSheetZoom,
  isSheetZoom,
  type SheetZoomSettings,
  type SheetPaneLayout,
  setSheetCursor,
} from "../../../source/core/data/document.sheet-visibility";

/** Preserved native properties of a single worksheet view. */
export interface CalcSheetViewRecord {
  readonly showGrid?: boolean;
  readonly tabSelected?: boolean;
  readonly cursor?: readonly [column: number, row: number];
  readonly panes?: SheetPaneLayout;
  readonly zoom?: SheetZoomSettings;
}

/** Installs the original detached sheet view values on the worker-returned document. @param document - Target workbook. @param tab - Sheet index. @param sheet - Worker view settings. @returns Nothing. */
export function decodeCalcSheetView(
  document: ScDocument,
  tab: number,
  sheet: CalcSheetViewRecord,
): void {
  if (typeof sheet.showGrid === "boolean") document.SetSheetShowGrid(tab, sheet.showGrid);
  if (typeof sheet.tabSelected === "boolean") setSheetTabSelected(document, tab, sheet.tabSelected);
  if (Array.isArray(sheet.cursor)) setSheetCursor(document, tab, sheet.cursor[0], sheet.cursor[1]);
  if (sheet.zoom !== undefined) {
    if (!sheet.zoom || !isSheetZoom(sheet.zoom)) throw new Error("Invalid Calc sheet zoom.");
    setSheetZoom(document, tab, sheet.zoom);
  }
  if (sheet.panes !== undefined) {
    if (!sheet.panes || !isSheetPaneLayout(document, sheet.panes))
      throw new Error("Calc worker sheet pane layout is invalid.");
    setSheetPaneLayout(document, tab, sheet.panes);
  }
}
