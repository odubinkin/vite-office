/** @fileoverview Worksheet header and cell gestures shared by Calc reference dialogs. */
import { type ScAddress, ScRange } from "../../inc/address";
import type { ScDocument } from "../../inc/document";
import type { ScPrintReferenceInput } from "./ScPrintAreasDlg";

/** Initial sheet hit for a reference gesture. */
export interface ReferenceAnchor {
  readonly position: ScAddress;
  readonly kind: Parameters<ScPrintReferenceInput["Start"]>[1];
}

/** Extends a reference to the document bounds along the selected axis. @param doc - Workbook. @param first - Initial hit. @param position - Latest hit. @returns Ordered sheet range. */
export function referenceRange(
  doc: ScDocument,
  first: ReferenceAnchor,
  position: ScAddress,
): ScRange {
  const rows = first.kind === "row" || first.kind === "all";
  const columns = first.kind === "column" || first.kind === "all";
  const range = new ScRange(
    rows ? 0 : first.position.Col(),
    columns ? 0 : first.position.Row(),
    first.position.Tab(),
    rows ? doc.MaxCol() : position.Col(),
    columns ? doc.MaxRow() : position.Row(),
    position.Tab(),
  );
  range.PutInOrder();
  return range;
}
