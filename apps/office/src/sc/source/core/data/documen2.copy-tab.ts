/** @fileoverview Native in-document sheet copying, separate from cross-document TransferTab. */
import { text } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { ScHorizontalCellIterator } from "../../../inc/dociter";
import { InsertDeleteFlags, UpdateRefMode } from "../../../inc/global";
import { RefUpdateContext, SetFormulaDirtyContext } from "../../../inc/refupdatecontext";
import { AutoCalcSwitch } from "../../../inc/scopetools";
import { AdjustRelativeTabRefs } from "../tool/token.tab";
import { CopySheetLocalNames } from "./document10.local-copy-names";
import { CreateValidTabName } from "./document.sheet-names";
import { DeleteTabsWithReferences, InsertTabsWithReferences } from "./documen2.scenario";
import { CopyTableContents } from "./TableContentCopier";

/** Copies a whole native sheet after inserting and updating the original reference owners. @param doc - Workbook. @param original - Source tab before insertion. @param target - Destination tab. @returns Whether copied. */
export function CopyTab(doc: ScDocument, original: number, target: number): boolean {
  const base = doc.FetchTable(original);
  if (!base) return false;
  const name = CreateValidTabName(doc, text(base.GetName()));
  const auto = new AutoCalcSwitch(doc, false);
  const listening = doc.GetNoListening();
  try {
    doc.SetNoListening(true);
    if (!InsertTabsWithReferences(doc, target, [name])) return false;
    const copy = doc.FetchTable(target);
    if (!copy) return false;
    const source = original + Number(target <= original);
    try {
      const adjustNames = CopySheetLocalNames(doc, source, target);
      doc.GetDBCollection().CopyToTable(source, target);
      CopyTableContents(doc, base, copy, target, null, InsertDeleteFlags.ALL);
      const context = new RefUpdateContext(doc);
      context.meMode = UpdateRefMode.URM_COPY;
      context.maRange.assign(new ScRange(0, 0, target, doc.MaxCol(), doc.MaxRow(), target));
      context.mnTabDelta = target - source;
      copy.UpdateReference(context);
      copy.drawPage.RestoreDetective({
        arrows: base.drawPage.GetDetectiveArrows(),
        circles: base.drawPage.GetValidationCircles(),
      });
      if (base.IsProtected()) copy.SetProtection(base.GetProtection()?.Clone());
      const cells = new ScHorizontalCellIterator(doc, target, 0, 0, doc.MaxCol(), doc.MaxRow());
      const column: [number] = [0],
        row: [number] = [0];
      for (let cell = cells.GetNext(column, row); cell; cell = cells.GetNext(column, row)) {
        const formula = cell.getFormula();
        if (!formula) continue;
        const code = formula.GetCode();
        AdjustRelativeTabRefs(code, source, target);
        if (adjustNames(code)) formula.SetCompile(true);
        formula.CompileTokenArray(true);
      }
      doc.SetAllFormulasDirty(new SetFormulaDirtyContext());
      return true;
    } catch (error) {
      DeleteTabsWithReferences(doc, [target]);
      throw error;
    }
  } finally {
    doc.SetNoListening(listening);
    if (!listening) doc.StartAllListeners();
    auto.Dispose();
  }
}
