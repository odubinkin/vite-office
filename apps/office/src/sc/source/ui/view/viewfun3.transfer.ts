/** @fileoverview Source Calc clipboard document and plain text transfer for worksheet selections. */
import { text } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange } from "../../../inc/address";
import { ScClipParam } from "../../../inc/clipparam";
import { ScHorizontalCellIterator } from "../../../inc/dociter";
import { ScDocument, ScDocumentMode } from "../../../inc/document";
import type { ScFormulaCell } from "../../../inc/formulacell";
import { InsertDeleteFlags } from "../../../inc/global";
import { scMergeResourcesEnglish, scPasteResourcesEnglish } from "../../../inc/globstr";
import { ScCellFormat } from "../../core/tool/cellform";
import { ScAsciiOptions } from "../dbgui/asciiopt";
import { ScImportExport } from "../docshell/impex";
import type { ScViewData } from "../inc/viewdata";
import { ScMarkType } from "../inc/viewdata";
import type { ScViewFunc } from "./viewfunc";
import { CreateMatrixCopyParam, RestoreMatrixCopyRange } from "./viewfun3.matrix-copy";

/** Native flags represented by the default clipboard cell copy. */
export const calcCellClipboardFlags = (InsertDeleteFlags.CONTENTS |
  InsertDeleteFlags.ATTRIB) as InsertDeleteFlags;

/** Captures the source cells without moving the cursor or changing the live sheet. @param view - Active view. @param cut - Original cut mode. @returns Owned clipboard document, or no supported selection. */
export function CopyToClipSingleRange(view: ScViewData, cut = false): ScDocument | undefined {
  const range = new ScRange();
  const type = view.GetSimpleArea(range);
  if (type !== ScMarkType.SC_MARK_SIMPLE && type !== ScMarkType.SC_MARK_SIMPLE_FILTERED)
    return undefined;
  const doc = view.GetDocument();
  const tab = view.CurrentTabForData();
  range.aStart.SetTab(tab);
  range.aEnd.SetTab(tab);
  const parameter = CreateMatrixCopyParam(doc, range, view.GetMarkData(), cut);
  const copyRange = parameter.getWholeRange();
  const clip = new ScDocument(ScDocumentMode.SCDOCMODE_CLIP);
  try {
    clip.ResetClip(doc, tab);
    CopyRangeToClipboard(doc, clip, copyRange);
    CopyClipboardFilteredRows(doc, clip, tab, 0, copyRange.aEnd.Row());
    RestoreMatrixCopyRange(parameter);
    clip.SetClipParam(parameter);
    clip.ExtendMergeRange(copyRange, true);
    return clip;
  } catch (error) {
    clip.Dispose();
    throw error;
  }
}

/** Prepares the original one-sheet clip for link paste without changing the live workbook selection. @param doc - Source workbook. @param clip - Owned native clipboard. @param range - Source rectangle. @returns Nothing. */
export function CopyTabToClip(doc: ScDocument, clip: ScDocument, range: ScRange): void {
  const tab = range.aStart.Tab();
  clip.ResetClip(doc, tab);
  clip.SetGrammar(doc.GetGrammar());
  clip.SetClipParam(new ScClipParam(range));
  CopyRangeToClipboard(doc, clip, range);
  CopyClipboardFilteredRows(doc, clip, tab, 0, range.aEnd.Row());
}

/** Copies one source rectangle with the native clipboard cell masks and cached formula results. @param doc - Source workbook. @param clip - Prepared clipboard storage. @param range - Single-sheet rectangle. @returns Nothing. */
export function CopyRangeToClipboard(doc: ScDocument, clip: ScDocument, range: ScRange): void {
  const tab = range.aStart.Tab();
  if (doc.GetAutoCalc()) {
    const cells = new ScHorizontalCellIterator(
      doc,
      tab,
      range.aStart.Col(),
      range.aStart.Row(),
      range.aEnd.Col(),
      range.aEnd.Row(),
    );
    const col: [number] = [0],
      row: [number] = [0];
    const formulas: ScFormulaCell[] = [];
    for (let cell = cells.GetNext(col, row); cell; cell = cells.GetNext(col, row)) {
      const formula = cell.getFormula();
      if (formula) formulas.push(formula);
    }
    // Formula interpretation can resize a spill range. Finish traversal before doing it.
    for (const formula of formulas) if (formula.GetDirty()) formula.Interpret();
    for (const formula of formulas) formula.GetErrCode();
  }
  doc.CopyToDocument(range, calcCellClipboardFlags, false, clip);
  if (doc.IsTabProtected(tab)) clip.FetchTable(tab)?.RemoveProtected(range);
}

/** Captures aligned row or column source blocks without compacting their native clipboard coordinates. @param view - Active worksheet. @returns Owned clipboard when the source geometry is admitted. */
export function CopyToClipMultiRange(view: ScViewFunc): ScDocument | undefined {
  const data = view.GetViewData();
  const doc = data.GetDocument();
  const marks = data.GetMarkData();
  const ranges = data.GetMultiArea();
  if (ranges.size() < 2) return undefined;
  const parameter = new ScClipParam();
  parameter.maRanges.assign(ranges);
  let previous = ranges.front();
  for (let index = 1; index < ranges.size(); ++index) {
    const current = ranges.at(index);
    const [left, top, , right, bottom] = current.GetVars();
    for (const tab of marks)
      if (doc.FetchTable(tab)?.HasBlockMatrixFragment(left, top, right, bottom)) {
        view.ErrorMessage(scPasteResourcesEnglish.STR_MATRIXFRAGMENTERR);
        return undefined;
      }
    const [prevLeft, prevTop, , prevRight, prevBottom] = previous.GetVars();
    const horizontal = left !== prevLeft;
    const vertical = top !== prevTop;
    if (parameter.meDirection === ScClipParam.Unspecified) {
      if (horizontal) parameter.meDirection = ScClipParam.Column;
      else if (vertical) parameter.meDirection = ScClipParam.Row;
    }
    const column = parameter.meDirection === ScClipParam.Column;
    if (
      (column && (vertical || bottom - top !== prevBottom - prevTop)) ||
      (!column && (horizontal || right - left !== prevRight - prevLeft))
    ) {
      view.ErrorMessage(scMergeResourcesEnglish.STR_NOMULTISELECT);
      return undefined;
    }
    previous = current;
  }

  const clip = new ScDocument(ScDocumentMode.SCDOCMODE_CLIP);
  try {
    clip.ResetClip(doc, marks);
    clip.SetGrammar(doc.GetGrammar());
    const [, top, , , bottom] = parameter.getWholeRange().GetVars();
    for (const tab of marks) {
      if (!clip.FetchTable(tab)) continue;
      for (const range of ranges) {
        const area = new ScRange(range);
        area.aStart.SetTab(tab);
        area.aEnd.SetTab(tab);
        CopyRangeToClipboard(doc, clip, area);
      }
      CopyClipboardFilteredRows(doc, clip, tab, top, bottom);
    }
    clip.SetClipParam(parameter);
    return clip;
  } catch (error) {
    clip.Dispose();
    throw error;
  }
}

/** Copies the source worksheet's filtered runs to the original clipboard coordinates. @param doc - Source workbook. @param clip - Clipboard workbook. @param tab - Source worksheet. @param top - First original row. @param bottom - Last original row. @returns Nothing. */
export function CopyClipboardFilteredRows(
  doc: ScDocument,
  clip: ScDocument,
  tab: number,
  top: number,
  bottom: number,
): void {
  const run: [number] = [top];
  for (let row = top; row <= bottom; row = run[0] + 1)
    if (doc.RowFiltered(row, tab, undefined, run))
      clip.SetRowFiltered(row, Math.min(bottom, run[0]), tab, true);
}

/** Renders the original tab-separated text representation, quoting embedded separators and newlines. @param clip - Native transfer data. @param source - Active workbook for displayed values. @returns Portable text. */
export function ExportClipboardText(clip: ScDocument, source: ScDocument): string {
  const parameter = clip.GetClipParam();
  const range = parameter.getWholeRange();
  const { aStart, aEnd } = range;
  if (parameter.isMultiRange()) {
    let tab = 0;
    while (tab < clip.GetTableCount() && !clip.FetchTable(tab)) ++tab;
    aStart.SetTab(tab);
    aEnd.SetTab(tab);
  }
  const lastCol: [number] = [aEnd.Col()],
    lastRow: [number] = [aEnd.Row()];
  if (lastCol[0] === clip.MaxCol() || lastRow[0] === clip.MaxRow()) {
    const dataCol: [number] = [0],
      dataRow: [number] = [0];
    clip.GetCellArea(aStart.Tab(), dataCol, dataRow);
    if (lastCol[0] === clip.MaxCol()) lastCol[0] = Math.max(aStart.Col(), dataCol[0]);
    if (lastRow[0] === clip.MaxRow()) lastRow[0] = Math.max(aStart.Row(), dataRow[0]);
  }
  const rows: string[] = [];
  const position = new ScAddress(aStart);
  for (let row = aStart.Row(); row <= lastRow[0]; ++row) {
    if (!parameter.mbCutMode && clip.RowFiltered(row, aStart.Tab())) continue;
    const fields: string[] = [];
    position.SetRow(row);
    for (let col = aStart.Col(); col <= lastCol[0]; ++col) {
      position.SetCol(col);
      const value = ScCellFormat.GetOutputString(
        source,
        position,
        clip.GetFormulaCell(position)
          ? source.GetRefCellValue(position)
          : clip.GetRefCellValue(position),
      );
      try {
        const field = text(value);
        fields.push(/[\t\r\n"]/.test(field) ? '"' + field.replaceAll('"', '""') + '"' : field);
      } finally {
        value.dispose();
      }
    }
    rows.push(fields.join("\t"));
  }
  return rows.join("\n");
}

/** Supplies the native clipboard defaults before the optional dialog. @param interactive - Whether to use the ClipboardTextImport dialog defaults. @returns Default options. */
export function ClipboardTextOptions(interactive = false): ScAsciiOptions {
  const options = new ScAsciiOptions();
  options.aFieldSeps = "\t";
  options.bEvaluateFormulas = true;
  options.bSkipEmptyCells = interactive;
  options.bDetectSpecialNumber = interactive;
  return options;
}

/** Staged native text import and the source overflow outcome. */
interface ImportedClipboardText {
  readonly clip: ScDocument;
  readonly overflow: boolean;
}

/** Imports a text transfer at its real destination origin before the undoable paste starts. @param doc - Destination workbook. @param origin - Original paste origin. @param value - Clipboard text. @param options - Text import options. @returns Independent clipboard if the imported rectangle is valid. */
export function ImportClipboardText(
  doc: ScDocument,
  origin: ScAddress,
  value: string,
  options: ScAsciiOptions,
): ImportedClipboardText | undefined {
  if (!value) return undefined;
  const clip = new ScDocument(ScDocumentMode.SCDOCMODE_CLIP);
  let attached = false;
  try {
    clip.ResetClip(doc, origin.Tab());
    clip.SetGrammar(doc.GetGrammar());
    const converter = new ScImportExport(clip, origin, doc);
    converter.SetExtOptions(options);
    if (!converter.ImportStream(new TextEncoder().encode(value))) return undefined;
    const [columns, rows] = converter.GetImportedSize();
    if (!columns || !rows) return undefined;
    clip.SetClipArea(
      new ScRange(
        origin.Col(),
        origin.Row(),
        origin.Tab(),
        origin.Col() + columns - 1,
        origin.Row() + rows - 1,
        origin.Tab(),
      ),
    );
    attached = true;
    return { clip, overflow: converter.IsOverflow() };
  } finally {
    if (!attached) clip.Dispose();
  }
}

/** Applies only detected text-import number formats over the existing destination cell styles. @param doc - Target workbook. @param clip - Parsed text at its actual destination coordinates. @returns Nothing. */
export function ApplyImportedNumberFormats(doc: ScDocument, clip: ScDocument): void {
  const { aStart, aEnd } = clip.GetClipParam().getWholeRange();
  const tab = aStart.Tab();
  const cells = new ScHorizontalCellIterator(
    clip,
    tab,
    aStart.Col(),
    aStart.Row(),
    aEnd.Col(),
    aEnd.Row(),
  );
  const col: [number] = [0],
    row: [number] = [0];
  for (let cell = cells.GetNext(col, row); cell; cell = cells.GetNext(col, row)) {
    const position = new ScAddress(col[0], row[0], tab);
    const format = clip.GetPattern(position)?.GetNumberFormat(clip.GetNonThreadedContext()) ?? 0;
    if (format) doc.SetNumberFormat(position, format);
  }
}
