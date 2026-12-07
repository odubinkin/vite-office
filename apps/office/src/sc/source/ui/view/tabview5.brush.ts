/** @fileoverview Original Calc tab-view ownership of the format paintbrush document. */
import type { ScDocument } from "../../../inc/document";
import type { ScTabView } from "./tabview3";

/** Replaces the owned view clipboard and records whether it survives application. @param this - Native tab view. @param document - New clip, or undefined on reset. @param locked - Keep for subsequent worksheet gestures. @returns Nothing. */
export function SetBrushDocument(
  this: ScTabView,
  document: ScDocument | undefined,
  locked: boolean,
): void {
  if (document !== this["pBrushDocument"]) {
    this["pBrushDocument"]?.Dispose();
    this["pBrushDocument"] = document;
  }
  this["bLockPaintBrush"] = locked;
}
