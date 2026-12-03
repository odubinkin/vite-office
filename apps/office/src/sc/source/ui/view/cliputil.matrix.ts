/** @fileoverview ScClipUtil's original ordinary and special matrix clipboard branches. */
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange } from "../../../inc/address";
import { ScClipParam } from "../../../inc/clipparam";
import { ScDocument, ScDocumentMode } from "../../../inc/document";
import { InsertDeleteFlags as F, ScPasteFunc } from "../../../inc/global";
import { scPasteResourcesEnglish as R } from "../../../inc/globstr";
import { ScMarkData } from "../../../inc/markdata";
import { ScRangeList } from "../../../inc/rangelst";
import type { ScTokenArray } from "../../../inc/tokenarray";
import { CopyStaticToDocument } from "../../core/data/document.static-copy";
import type { ScDocShell } from "../docshell/docsh";
import { ScEditableTester } from "../docshell/editable";
import { FindOverlappingMatrices } from "./viewfun3.matrix-copy";
import { calcCellClipboardFlags } from "./viewfun3.transfer";
import type { ScViewFunc } from "./viewfunc";
import { ScViewUtil } from "./viewutil";

/** A matrix source with its translated destination and its original relative tokens. */
interface OriginMatrix {
  readonly range: ScRange;
  readonly tokens: ScTokenArray;
}

/** The preflighted source-specific operation for pasting a clip with matrix origins. */
export interface OriginMatrixPaste {
  readonly originalDestination: ScRange;
  readonly matrices: readonly OriginMatrix[];
  readonly clear: ScRangeList;
  readonly replaceContents: boolean;
}

/** Creates a temporary owned clipboard for only the original values selected by the user. @param clip - Matrix clipboard. @returns Static clipboard or undefined for normal clips. */
export function CreateMatrixPasteSpecialClip(clip: ScDocument): ScDocument | undefined {
  const parameter = clip.GetClipParam();
  if (parameter.maMatrixRanges.empty() && parameter.maOriginMatrixRanges.empty()) return undefined;
  const range = parameter.maOriginalRange;
  const result = new ScDocument(ScDocumentMode.SCDOCMODE_CLIP);
  try {
    result.ResetClip(clip, range.aStart.Tab());
    CopyStaticToDocument(clip, range, result);
    result.SetClipArea(range);
    return result;
  } catch (error) {
    result.Dispose();
    throw error;
  }
}

/** Translates a single-sheet rectangle relative to its original start position. @param range - Source rectangle. @param original - Original source origin. @param destination - Destination cursor. @returns Translated rectangle. */
function Translate(range: ScRange, original: ScAddress, destination: ScAddress): ScRange {
  const [left, top, , right, bottom] = range.GetVars();
  const x = destination.Col() - original.Col();
  const y = destination.Row() - original.Row();
  const tab = destination.Tab();
  return new ScRange(left + x, top + y, tab, right + x, bottom + y, tab);
}

/** Checks the source overwrite-warning strips outside the visible selection. @param doc - Destination workbook. @param original - Original destination rectangle. @param range - Expanded destination. @returns Whether a checked extension contains data. */
function HasOccupiedExtension(doc: ScDocument, original: ScRange, range: ScRange): boolean {
  const [left, top, tab, right, bottom] = range.GetVars();
  const endCol = original.aEnd.Col();
  const endRow = original.aEnd.Row();
  return (
    (right > endCol && !doc.IsBlockEmpty(Math.max(left, endCol + 1), top, right, bottom, tab)) ||
    (bottom > endRow &&
      !doc.IsBlockEmpty(left, Math.max(top, endRow + 1), Math.min(right, endCol), bottom, tab))
  );
}

/** Checks all expanded origins before requesting overwrite confirmation. @param view - Worksheet at the current cursor. @param clip - Owned matrix clipboard. @returns A valid paste plan. */
export function PrepareOriginMatrixPaste(
  view: ScViewFunc,
  clip: ScDocument,
): OriginMatrixPaste | undefined {
  const parameter = clip.GetClipParam();
  const data = view.GetViewData();
  const doc = data.GetDocument();
  const tab = data.CurrentTabForData();
  const pos = new ScAddress(data.GetCurX(), data.GetCurY(), tab);
  const original = parameter.maOriginalRange;
  const originalDestination = Translate(original, original.aStart, pos);
  const matrices: OriginMatrix[] = [];
  const clear = new ScRangeList();
  const [left, top, , right, bottom] = originalDestination.GetVars();
  if (!doc.ValidColRow(right, bottom)) {
    view.ErrorMessage(R.STR_PASTE_FULL);
    return undefined;
  }
  if (ScViewUtil.HasFiltered(originalDestination, doc)) return undefined;
  let replaceContents = !doc.IsBlockEmpty(left, top, right, bottom, tab);
  for (const source of parameter.maOriginMatrixRanges) {
    const range = Translate(source, original.aStart, pos);
    const [left, top, , right, bottom] = range.GetVars();
    if (!doc.ValidColRow(right, bottom)) {
      view.ErrorMessage(R.STR_PASTE_FULL);
      return undefined;
    }
    if (ScViewUtil.HasFiltered(range, doc)) return undefined;
    for (const existing of FindOverlappingMatrices(doc, range)) {
      if (!range.Contains(existing)) {
        view.ErrorMessage(R.STR_MATRIXFRAGMENTERR);
        return undefined;
      }
      if (!clear.Contains(existing)) clear.push_back(existing);
    }
    const tester = ScEditableTester.CreateAndTestBlock(doc, tab, left, top, right, bottom, true);
    if (!tester.IsEditable()) {
      view.ErrorMessage(tester.GetMessageId());
      return undefined;
    }
    const tokens = clip.GetFormulaCell(source.aStart)?.GetCode();
    if (tokens) matrices.push({ range, tokens });
    replaceContents ||= HasOccupiedExtension(doc, originalDestination, range);
  }
  return { originalDestination, matrices, clear, replaceContents };
}

/** Returns the area of a valid worksheet rectangle, or zero for an empty intersection. @param range - Worksheet rectangle. @returns Cell count. */
function CountCells(range: ScRange): number {
  const [left, top, , right, bottom] = range.GetVars();
  return range.IsValid() ? (right - left + 1) * (bottom - top + 1) : 0;
}

/** Copies the selection and removes tracked matrix members from its temporary paste payload. @param clip - Owned clipboard. @param range - Exposed original clipboard range. @returns Owned clipboard, or no remaining cells outside the matrix ranges. */
export function CreateNonMatrixPasteClip(clip: ScDocument, range: ScRange): ScDocument | undefined {
  const parameter = clip.GetClipParam();
  const intersections: ScRange[] = [];
  let removed = 0;
  for (const source of [...parameter.maOriginMatrixRanges, ...parameter.maMatrixRanges]) {
    const overlap = range.Intersection(source);
    if (!overlap.IsValid()) continue;
    intersections.push(overlap);
    removed += CountCells(overlap);
  }
  if (removed >= CountCells(range)) return undefined;
  const tab = range.aStart.Tab();
  const result = new ScDocument(ScDocumentMode.SCDOCMODE_CLIP);
  try {
    result.ResetClip(clip, tab);
    clip.CopyToDocument(range, calcCellClipboardFlags, false, result);
    const table = result.FetchTable(tab);
    for (const intersection of intersections) {
      const [left, top, , right, bottom] = intersection.GetVars();
      table?.DeleteArea(left, top, right, bottom, F.ALL);
    }
    result.SetClipParam(new ScClipParam(range));
    return result;
  } catch (error) {
    result.Dispose();
    throw error;
  }
}

/** Runs origin paste, including replacement of complete destination matrices, as one native list action. @param view - Worksheet. @param shell - Document shell. @param clip - Original clip. @param plan - Accepted target rectangles. @returns Whether the operation changed the workbook. */
export function PasteOriginMatrices(
  view: ScViewFunc,
  shell: ScDocShell,
  clip: ScDocument,
  plan: OriginMatrixPaste,
): boolean {
  const doc = shell.GetDocument();
  const marks = new ScMarkData(doc.GetSheetLimits());
  marks.SelectOneTable(plan.originalDestination.aStart.Tab());
  const operations = shell.GetDocFunc();
  const manager = shell.GetUndoManager();
  const remainder = CreateNonMatrixPasteClip(clip, clip.GetClipParam().maOriginalRange);
  const input = unicode("");
  try {
    return shell.RunDocumentEditGroup(
      /** Applies clears, non-matrix cells and reconstructed formulas with one history owner. @returns Whether anything was pasted. */ () => {
        manager.EnterListAction("Copy");
        try {
          for (const range of plan.clear) {
            marks.SetMarkArea(range);
            if (!operations.DeleteContents(marks, F.ALL, true, true)) return false;
          }
          if (remainder) {
            view.MarkRange(plan.originalDestination, false);
            if (!view.PasteFromClip(calcCellClipboardFlags, remainder, ScPasteFunc.NONE, true))
              return false;
          }
          for (const { range, tokens } of plan.matrices) {
            marks.SetMarkArea(range);
            if (!operations.EnterMatrix(range, marks, input, doc.GetGrammar(), false, tokens))
              return false;
          }
          const { aStart } = plan.originalDestination;
          view.SetCursor(aStart.Col(), aStart.Row());
          view.MarkRange(plan.originalDestination, false);
          return remainder !== undefined || plan.matrices.length > 0;
        } finally {
          manager.LeaveListAction();
        }
      },
    );
  } finally {
    input.dispose();
    remainder?.Dispose();
  }
}
