/** @fileoverview Declares native table mouse classification from Writer fesh.hxx. */
/** Source table pointer kinds in native selection admission order. */
export enum SwTab {
  COL_NONE,
  COL_HORI,
  COL_VERT,
  ROW_HORI,
  ROW_VERT,
  SEL_HORI,
  SEL_HORI_RTL,
  ROWSEL_HORI,
  ROWSEL_HORI_RTL,
  COLSEL_HORI,
  SEL_VERT,
  ROWSEL_VERT,
  COLSEL_VERT,
}
/** Physical device point supplied by the platform window. */
export interface SwTableMousePoint {
  readonly x: number;
  readonly y: number;
}

/** Classifies enhanced selection along the logical row and column axes. @param row - Row edge. @param column - Column edge. @param vertical - Vertical layout. @param rtl - Right-to-left layout. @returns Native table hit. */
export function tableSelectionKind(
  row: boolean,
  column: boolean,
  vertical = false,
  rtl = false,
): SwTab {
  if (vertical) return row ? (column ? SwTab.SEL_VERT : SwTab.ROWSEL_VERT) : SwTab.COLSEL_VERT;
  if (!row) return SwTab.COLSEL_HORI;
  if (column) return rtl ? SwTab.SEL_HORI_RTL : SwTab.SEL_HORI;
  return rtl ? SwTab.ROWSEL_HORI_RTL : SwTab.ROWSEL_HORI;
}
