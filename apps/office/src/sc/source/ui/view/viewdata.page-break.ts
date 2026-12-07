/** @fileoverview Native primary view's Page Break Preview state during detached document transport. */
import type { ScDocument } from "../../../inc/document";

const pageBreakPreviews = new WeakSet<ScDocument>();

/** Reads the primary view's persisted mode before a view shell is attached. @param document - Workbook owning the view settings. @returns Whether to show Page Break Preview. */
export function GetDocumentPageBreakPreview(document: ScDocument): boolean {
  return pageBreakPreviews.has(document);
}

/** Stores the original primary view option independently of sheet contents. @param document - Workbook owning the view settings. @param enabled - Page Break Preview mode. @returns Nothing. */
export function SetDocumentPageBreakPreview(document: ScDocument, enabled: boolean): void {
  if (enabled) pageBreakPreviews.add(document);
  else pageBreakPreviews.delete(document);
}
