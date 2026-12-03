/** @fileoverview Transfers the primary Calc view's formula bar height through detached document loading and saving. */
import type { ScDocument } from "../../../inc/document";

/** Native lower and upper bounds of ScViewData::SetFormulaBarLines. */
export const FORMULA_BAR_MIN_LINES = 1,
  FORMULA_BAR_MAX_LINES = 25;

const formulaBarLines = new WeakMap<ScDocument, number>();

/** Reads the detached primary view value. @param document - Workbook owning the view settings. @returns Visible lines. */
export function GetDocumentFormulaBarLines(document: ScDocument): number {
  return formulaBarLines.get(document) ?? FORMULA_BAR_MIN_LINES;
}

/** Records the primary view value for transport. @param document - Workbook owning the view settings. @param lines - Requested height in lines. @returns Effective native height. */
export function SetDocumentFormulaBarLines(document: ScDocument, lines: number): number {
  const height = Number.isFinite(lines)
    ? Math.max(FORMULA_BAR_MIN_LINES, Math.min(Math.trunc(lines), FORMULA_BAR_MAX_LINES))
    : FORMULA_BAR_MIN_LINES;
  formulaBarLines.set(document, height);
  return height;
}
