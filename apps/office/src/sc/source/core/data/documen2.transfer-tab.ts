/** @fileoverview Original ScDocument::TransferTab copy stage for an existing destination sheet. */
import { ScRange } from "../../../inc/address";
import { CopyToDocContext } from "../../../inc/clipcontext";
import type { ScDocument } from "../../../inc/document";
import { InsertDeleteFlags, ScCloneFlags, UpdateRefMode } from "../../../inc/global";
import { RefUpdateContext, SetFormulaDirtyContext } from "../../../inc/refupdatecontext";
import { AutoCalcSwitch } from "../../../inc/scopetools";
import { CopyUsedNames } from "./document10.copy-names";
import { NumFmtMergeHandler } from "./document.clipboard";

/** Copies an external worksheet to a sheet already inserted by the view. @param this - Receiving workbook. @param source - Original workbook. @param sourceTab - Source sheet index. @param targetTab - Destination sheet. @param resultsOnly - Copies formula results in value-link mode. @returns Whether transferred. */
export function TransferTab(
  this: ScDocument,
  source: ScDocument,
  sourceTab: number,
  targetTab: number,
  resultsOnly = false,
): boolean {
  const from = source.FetchTable(sourceTab);
  const to = this.FetchTable(targetTab);
  if (!from || !to) return false;

  const right = Math.min(source.MaxCol(), this.MaxCol());
  const bottom = Math.min(source.MaxRow(), this.MaxRow());
  const area = new ScRange(0, 0, targetTab, right, bottom, targetTab);
  const calc = new AutoCalcSwitch(this, false);
  const noListening = this.GetNoListening();
  const sourceCalc = resultsOnly ? new AutoCalcSwitch(source, true) : undefined;
  let formats: NumFmtMergeHandler | undefined;
  try {
    this.SetNoListening(true);
    to.DeleteArea(0, 0, this.MaxCol(), this.MaxRow(), InsertDeleteFlags.ALL);
    formats = new NumFmtMergeHandler(this, source);
    if (!resultsOnly) CopyUsedNames(source, sourceTab, this, targetTab);
    const context = new CopyToDocContext(this);
    context.setStartListening(false);
    from.CopyToTable(
      context,
      0,
      0,
      right,
      bottom,
      resultsOnly ? InsertDeleteFlags.ALL & ~InsertDeleteFlags.FORMULA : InsertDeleteFlags.ALL,
      false,
      to,
      null,
      false,
      true,
      ScCloneFlags.Default,
      true,
    );
    to.SetTabBgColor(from.GetTabBgColor());
    /** Reanchors a print range at its receiving tab. @param original - Source range. @returns Copied sheet range. */
    function reanchor(original: ScRange): ScRange {
      const range = new ScRange(original);
      range.aStart.SetTab(targetTab);
      range.aEnd.SetTab(targetTab);
      return range;
    }
    const columns = from.GetRepeatColRange();
    const rows = from.GetRepeatRowRange();
    if (columns) to.SetRepeatColRange(reanchor(columns));
    if (rows) to.SetRepeatRowRange(reanchor(rows));
    if (from.IsPrintEntireSheet()) to.SetPrintEntireSheet();
    else {
      to.ClearPrintRanges();
      for (let index = 0; index < from.GetPrintRangeCount(); index++) {
        const range = from.GetPrintRange(index);
        if (range) to.AddPrintRange(reanchor(range));
      }
    }
    const references = new RefUpdateContext(this);
    references.meMode = UpdateRefMode.URM_COPY;
    references.maRange.assign(area);
    references.mnTabDelta = targetTab - sourceTab;
    if (!resultsOnly) to.UpdateReference(references);
  } finally {
    formats?.Dispose();
    sourceCalc?.Dispose();
    this.SetNoListening(noListening);
    calc.Dispose();
  }
  if (!noListening) this.StartAllListeners(area);
  this.SetAllFormulasDirty(new SetFormulaDirtyContext());
  return true;
}
