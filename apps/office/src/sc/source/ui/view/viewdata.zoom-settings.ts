/** @fileoverview Native Calc per-sheet and global zoom view properties. */
import { zoomPercentFromFraction } from "../../../../sfx2/inc/zoomitem";
import type {
  ViewItem,
  ViewSettings,
} from "../../../../xmloff/source/core/DocumentSettingsContext";
import {
  defaultSheetZoom,
  isSheetZoom,
  type SheetZoomSettings,
} from "../../core/data/document.sheet-visibility";

/** Reads the original zoom properties and uses native defaults when a field is absent. @param items - Source view settings. @returns Explicit zoom if any recognized field is present. */
export function ReadZoomSettings(items: ViewSettings[number]): SheetZoomSettings | undefined {
  const result = { ...defaultSheetZoom };
  let present = false;
  for (const [name, value, type] of items) {
    if (typeof value !== "number" || !Number.isInteger(value)) continue;
    if (name === "ZoomType" && type === "short") result.type = value;
    else if (name === "ZoomValue" && type === undefined) result.value = value;
    else if (name === "PageViewZoomValue" && type === undefined) result.pageValue = value;
    else continue;
    present = true;
  }
  return present && isSheetZoom(result) ? result : undefined;
}

/** Writes the original short type and integer percentages. @param zoom - Zoom settings. @returns Named settings. */
export function WriteZoomSettings(zoom: SheetZoomSettings): readonly ViewItem[] {
  return [
    ["ZoomType", zoom.type, "short"],
    ["ZoomValue", zoomPercentFromFraction(zoom.value)],
    ["PageViewZoomValue", zoomPercentFromFraction(zoom.pageValue)],
  ];
}
