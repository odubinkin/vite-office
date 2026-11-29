/** @fileoverview Original ScTable::CopyData cell and pattern copying for query output. */
import { ScAddress, ScRange } from "../../../inc/address";
import { ScCellValue } from "../../../inc/cellvalue";
import type { ScDocument } from "../../../inc/document";
import { UpdateRefMode } from "../../../inc/global";
import { CellAttributeHolder } from "./patattr";
import { RefUpdateContext } from "./refupdatecontext";

/** Copies one query result row using original cell variants and native relative formula references. @param doc - Workbook. @param source - First source cell. @param lastCol - Last source column. @param target - First destination cell. @returns Nothing. */
export function CopyData(
  doc: ScDocument,
  source: ScAddress,
  lastCol: number,
  target: ScAddress,
): void {
  const from = new ScAddress(source);
  const to = new ScAddress(target);
  const context = new RefUpdateContext(doc);
  context.meMode = UpdateRefMode.URM_COPY;
  context.mnColDelta = target.Col() - source.Col();
  context.mnRowDelta = target.Row() - source.Row();
  context.mnTabDelta = target.Tab() - source.Tab();
  context.maRange.assign(
    new ScRange(target, new ScAddress(lastCol + context.mnColDelta, target.Row(), target.Tab())),
  );
  for (let col = source.Col(); col <= lastCol; col++) {
    from.SetCol(col);
    to.SetCol(col + context.mnColDelta);
    const cell = doc.GetRefCellValue(from);
    const formula = cell.getFormula();
    const pattern = new CellAttributeHolder(doc.GetPattern(from));
    try {
      if (formula) {
        const copy = formula.Clone(to);
        copy.UpdateReference(context);
        doc.SetFormulaCell(to, copy);
      } else new ScCellValue(cell).release(doc, to);
      doc.SetPattern(to.Col(), to.Row(), to.Tab(), pattern);
    } finally {
      pattern.Dispose();
    }
  }
}
