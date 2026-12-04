/** @fileoverview Original ScDocShell consolidation transaction from docsh5.cxx. */
import { text } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { SfxHintId } from "../../../../svl/inc/hint";
import { ScAddress, ScRange } from "../../../inc/address";
import { InsertDeleteFlags as F } from "../../../inc/global";
import { AutoCalcSwitch } from "../../../inc/scopetools";
import type { ScConsolidateParam } from "../../core/data/global2";
import { TestInsertRow } from "../../core/data/table2.rows";
import { ScConsData } from "../../core/tool/consoli";
import { ScDBDataPortion } from "../../core/tool/dbdata";
import { ScUndoConsolidate } from "../undo/undodat.consolidate";
import type { ScDocShell } from "./docsh";

/** Collects all source data before updating the original output range and undo history. @param this - Document shell. @param param - Typed consolidation parameters. @param record - Whether to record history. @returns Whether output was executed. */
export function DoConsolidate(
  this: ScDocShell,
  param: Readonly<ScConsolidateParam>,
  record = true,
): boolean {
  const { nCol, nRow, nTab, bByCol, bByRow, bReferenceData, pDataAreas } = param;
  const doc = this.GetDocument();
  const sheet = doc.FetchTable(nTab);
  if (!sheet || !doc.ValidCol(nCol) || !doc.ValidRow(nRow)) return false;
  let cols = 0,
    rows = 0;
  for (const area of pDataAreas) {
    cols = Math.max(cols, area.nColEnd - area.nColStart + 1);
    rows = Math.max(rows, area.nRowEnd - area.nRowStart + 1);
    if (bReferenceData && area.nTab === nTab && area.nRowEnd >= nRow) {
      this.ErrorMessage("References can not be inserted above the source data.");
      return false;
    }
  }
  const data = new ScConsData(cols, rows, param);
  if (bByCol || bByRow) for (const area of pDataAreas) data.AddFields(doc, area);
  const collection = doc.GetDBCollection();
  for (const area of pDataAreas) {
    data.AddData(doc, area);
    const database = collection.GetDBAtArea(
      area.nTab,
      area.nColStart,
      area.nRowStart,
      area.nColEnd,
      area.nRowEnd,
    );
    const source = doc.FetchTable(area.nTab);
    data.AddName(database?.GetName() ?? (source ? text(source.GetName()) : ""));
  }
  [cols, rows] = data.GetSize();
  const insertCount = data.GetInsertCount();
  const right = nCol + cols - 1;
  const bottom = nRow + rows - 1;
  if (
    (cols && !doc.ValidCol(right + Number(bByRow))) ||
    (rows && !doc.ValidRow(bottom + Number(bByCol) + insertCount)) ||
    (insertCount && !TestInsertRow.call(sheet, 0, doc.MaxCol(), nRow + Number(bByCol), insertCount))
  ) {
    this.ErrorMessage("The consolidation results do not fit on the sheet.");
    return false;
  }
  const previous = collection.GetDBAtCursor(
    new ScAddress(nCol, nRow, nTab),
    ScDBDataPortion.TOP_LEFT,
  );
  const oldRange = previous?.GetArea();
  const history = this.GetUndoManager();
  if (record && cols > 0 && rows > 0 && history.GetMaxUndoActionCount() > 0) {
    const area = new ScRange(
      nCol,
      nRow,
      nTab,
      right + Number(bByCol),
      bottom + Number(bByRow),
      nTab,
    );
    history.AddUndoAction(new ScUndoConsolidate(doc, area, param, insertCount, previous));
  }
  const calc = new AutoCalcSwitch(doc, false);
  try {
    if (oldRange && previous) {
      const [left, top, , lastCol, lastRow] = oldRange.GetVars();
      sheet.DeleteArea(left, top, lastCol, lastRow, F.CONTENTS);
      previous.SetArea(new ScRange(nCol, nRow, nTab, right, bottom, nTab));
      previous.SetHeader(bByRow);
    }
    data.OutputToDocument(doc);
    if (cols > 0 && rows > 0)
      doc.BroadcastCells(
        new ScRange(
          nCol,
          nRow,
          nTab,
          right + Number(bByRow),
          bottom + Number(bByCol) + insertCount,
          nTab,
        ),
        SfxHintId.ScDataChanged,
      );
  } finally {
    calc.Dispose();
  }
  sheet.SetStreamValid(false);
  this.ResolveSpilledOutputs();
  this.SetDocumentModified();
  return true;
}
