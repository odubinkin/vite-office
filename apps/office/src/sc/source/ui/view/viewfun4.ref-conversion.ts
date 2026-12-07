/** @fileoverview Original Calc reference conversion in the worksheet selection. */
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { SfxHintId } from "../../../../svl/inc/hint";
import { ScAddress, ScRange } from "../../../inc/address";
import { ScDocument, ScDocumentMode } from "../../../inc/document";
import { STR_ERR_NOREF } from "../../../inc/globstr";
import { ScHorizontalCellIterator } from "../../../inc/dociter";
import { ScFormulaCell, ScMatrixMode } from "../../../inc/formulacell";
import type { ScMarkData } from "../../../inc/markdata";
import { ScRefFinder } from "../../core/tool/reffind";
import type { ScDocShell } from "../docshell/docsh";
import { ScEditableTester } from "../docshell/editable";
import { CopyRefConversionBlock, ScUndoRefConversion } from "../undo/undoblk.ref-conversion";
import type { ScViewData } from "./viewdata";

/** Takes a native history document over the selected sheets. @param doc - Active document. @param range - Original block. @param marks - Active selection. @returns Owned snapshot. */
function snapshot(doc: ScDocument, range: ScRange, marks: ScMarkData): ScDocument {
  const copy = new ScDocument(ScDocumentMode.SCDOCMODE_UNDO);
  try {
    copy.InitUndoSelected(doc, marks);
    CopyRefConversionBlock(doc, copy, range, marks);
    return copy;
  } catch (error) {
    copy.Dispose();
    throw error;
  }
}

/** Converts the existing formula cells and leaves matrix continuation cells in place. @param doc - Active workbook. @param tab - Selected tab. @param range - Selected coordinates. @returns Whether an address changed. */
function convertRange(doc: ScDocument, tab: number, range: ScRange): boolean {
  const { aStart, aEnd } = range;
  const cells = new ScHorizontalCellIterator(
    doc,
    tab,
    aStart.Col(),
    aStart.Row(),
    aEnd.Col(),
    aEnd.Row(),
  );
  const grammar = doc.GetGrammar();
  const col: [number] = [0],
    row: [number] = [0];
  const updates: ScFormulaCell[] = [];
  for (let value = cells.GetNext(col, row); value; value = cells.GetNext(col, row)) {
    const original = value.getFormula();
    if (!original) continue;
    const matrix = original.GetMatrixFlag();
    if (matrix === ScMatrixMode.Reference) continue;
    const code = original.GetFormula(grammar);
    let formula: string;
    try {
      formula = text(code);
    } finally {
      code.dispose();
    }
    if (matrix === ScMatrixMode.Formula) formula = formula.slice(1, -1);
    const finder = new ScRefFinder(formula, original.aPos, doc, doc.GetAddressConvention());
    finder.ToggleRel(0, formula.length);
    if (!finder.GetFound()) continue;
    const source = unicode(finder.GetText());
    try {
      const replacement = new ScFormulaCell(doc, original.aPos, source, grammar, matrix);
      const dimensions = original.GetMatColsRows();
      if (dimensions) replacement.SetMatColsRows(...dimensions);
      updates.push(replacement);
    } finally {
      source.dispose();
    }
  }
  for (const replacement of updates) doc.SetFormulaCell(replacement.aPos, replacement);
  return updates.length !== 0;
}

/** Converts native formula references in the active sheet selection and records one Input action. @param data - Active worksheet view data. @param shell - Workbook shell. @returns Whether the selection was admitted. */
export function DoRefConversion(data: ScViewData, shell: ScDocShell): boolean {
  const doc = shell.GetDocument();
  const marks = data.GetMarkData();
  marks.MarkToSimple();
  const range = new ScRange(
    marks.IsMultiMarked()
      ? marks.GetMultiMarkArea()
      : marks.IsMarked()
        ? marks.GetMarkArea()
        : new ScAddress(data.GetCurX(), data.GetCurY(), data.GetTabNumber()),
  );
  const { aStart, aEnd } = range;
  const tester = ScEditableTester.CreateAndTestSelectedBlock(
    doc,
    aStart.Col(),
    aStart.Row(),
    aEnd.Col(),
    aEnd.Row(),
    marks,
  );
  if (!tester.IsEditable()) {
    shell.ErrorMessage(tester.GetMessageId());
    return false;
  }

  const history = shell.GetUndoManager();
  const undo = history.GetMaxUndoActionCount() > 0 ? snapshot(doc, range, marks) : undefined;
  const ranges = data.GetMultiArea();
  let found = false;
  try {
    for (const tab of marks) {
      for (const selection of ranges) if (convertRange(doc, tab, selection)) found = true;
      const painted = new ScRange(range);
      painted.SetTab(tab);
      doc.BroadcastCells(painted, SfxHintId.ScDataChanged);
    }
    if (undo)
      history.AddUndoAction(
        new ScUndoRefConversion(range, marks, undo, snapshot(doc, range, marks)),
      );
  } catch (error) {
    if (undo) {
      try {
        CopyRefConversionBlock(undo, doc, range, marks);
      } finally {
        undo.Dispose();
      }
    }
    throw error;
  }
  shell.SetDocumentModified();
  if (!found) shell.ErrorMessage(STR_ERR_NOREF);
  return true;
}
