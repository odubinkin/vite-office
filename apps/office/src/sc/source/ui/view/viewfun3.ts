/** @fileoverview Native PasteFromClip copy orchestration for active normal sheets with single clipboard ranges and enabled Undo. The native disjoint-target path shares its history flags and clipboard owner. */
import type { ScViewFunc } from "./viewfunc";
import { ScDocument, ScDocumentMode } from "../../../inc/document";
import { ScRange, type ScAddress } from "../../../inc/address";
import { ScRangeList } from "../../../inc/rangelst";
import { HasAttrFlags, InsertDeleteFlags as F, ScPasteFunc, InsCellCmd } from "../../../inc/global";
import { scPasteResourcesEnglish as R } from "../../../inc/globstr";
import { ScEditableTester } from "../inc/editable";
import { IsClipboardPasteMask } from "../../../inc/clipcontext";
import { CreateMixDocument, MixDocument } from "../../core/data/document.mix";
import { TransposeClip } from "../../core/data/document.transpose";
import { ScRefUndoData } from "../undo/refundo";
import { ScUndoPaste, ScUndoPasteOptions } from "../undo/undoblk";
import { AdjustBlockHeight } from "./viewfun2";
import { PasteMultiRangesFromClip } from "./viewfun3.multisource";
import { PasteFromClipToMultiRanges } from "./viewfun3.multirange";
import type { PasteCellShift } from "../miscdlgs/inscodlg";
import { PasteWithCellShift } from "./viewfun3.shift";
import { GetSingleRangePasteTarget } from "./viewfun3.target";
import { ScDocAttrIterator } from "../../../inc/dociter";
import { ATTR_MERGE, ATTR_MERGE_FLAG } from "../../../inc/scitems";
import type { ScMergeAttr, ScMergeFlagAttr } from "../../../inc/attrib";
import { CopyTabToClip } from "./viewfun3.transfer";
/** Original default-content PasteFromClip through real marks,clipboard,snapshots and history. Enabled Undo and the active normal view are current construction invariants;no fake native service supplies those defaults. Physical paint/OLE/UNO publication is projected by the shell's browser notification. @param this - Actual view. @param flags - Native paste flags. @param clip - Actual clipboard or null. @param operation - Optional arithmetic operation. @param skipEmpty - Native defaultfalse. @param transpose - Native defaultfalse. @param asLink - Native defaultfalse. @param move - Native defaultINS_NONE. @param undoExtra - Native defaultNONE. @param allowDialogs - Native defaultfalse. @param largerConfirmed - Browser continuation after the native larger-clipboard question. @returns Whether pasted. */
export function PasteFromClip(
  this: ScViewFunc,
  flags: F,
  clip: ScDocument | null,
  operation = ScPasteFunc.NONE,
  skipEmpty = false,
  transpose = false,
  asLink = false,
  move = InsCellCmd.INS_NONE,
  undoExtra = F.NONE,
  allowDialogs = false,
  largerConfirmed = false,
): boolean {
  if (!clip) return false;
  const data = this.GetViewData();
  if (data.SelectionForbidsPaste(clip)) return false;
  if (
    !IsClipboardPasteMask(flags) ||
    (undoExtra !== F.NONE && undoExtra !== F.ATTRIB) ||
    (move !== InsCellCmd.INS_NONE &&
      move !== InsCellCmd.INS_CELLSDOWN &&
      move !== InsCellCmd.INS_CELLSRIGHT) ||
    allowDialogs
  )
    throw Error("Nondefault native paste services are not implemented");
  const transposeFlags = flags;
  const parameter = clip.GetClipParam();
  if (!clip.IsClipboard()) throw Error("Native paste requires a clipboard document");
  // Undo saves complete contents and attributes when the paste affects them.
  const formats = (flags | undoExtra) & F.ATTRIB ? F.ATTRIB : F.NONE;
  const contents = flags & F.CONTENTS ? F.CONTENTS : F.NONE;
  const undoFlags = (contents | formats | F.NOCAPTIONS) as F;
  if (parameter.isMultiRange())
    return PasteMultiRangesFromClip.call(
      this,
      flags,
      clip,
      skipEmpty,
      transpose,
      undoFlags,
      operation,
      asLink,
      transposeFlags,
      move,
    );
  if (data.GetMarkData().IsMultiMarked()) {
    if (move !== InsCellCmd.INS_NONE) {
      this.ErrorMessage(R.STR_MSSG_PASTEFROMCLIP_0);
      return false;
    }
    return PasteFromClipToMultiRanges.call(
      this,
      flags,
      clip,
      skipEmpty,
      transpose,
      undoFlags,
      operation,
      asLink,
    );
  }
  if (parameter.mbCutMode) {
    if (
      transpose ||
      skipEmpty ||
      [...data.GetMarkData()].length !== 1 ||
      flags !== (F.CONTENTS | F.ATTRIB)
    )
      return false;
    const destination = new ScRange();
    data.GetSimpleArea(destination);
    const source = parameter.getWholeRange();
    if (
      destination.aEnd.Col() - destination.aStart.Col() > source.aEnd.Col() - source.aStart.Col() ||
      destination.aEnd.Row() - destination.aStart.Row() > source.aEnd.Row() - source.aStart.Row()
    )
      return false;
  }
  if (!transpose)
    return PastePrepared.call(
      this,
      flags,
      clip,
      skipEmpty,
      false,
      undoFlags,
      largerConfirmed,
      operation,
      asLink,
      move,
    );

  const range = parameter.getWholeRange();
  const columns = range.aEnd.Col() - range.aStart.Col();
  const rows = range.aEnd.Row() - range.aStart.Row();
  if (!clip.ValidCol(range.aStart.Col() + rows) || !clip.ValidRow(range.aStart.Row() + columns)) {
    this.ErrorMessage(R.STR_PASTE_FULL);
    return false;
  }
  const transformed = new ScDocument(ScDocumentMode.SCDOCMODE_CLIP);
  try {
    TransposeClip.call(clip, transformed, transposeFlags, asLink, false);
    return PastePrepared.call(
      this,
      flags,
      transformed,
      skipEmpty,
      true,
      undoFlags,
      largerConfirmed,
      operation,
      asLink,
      move,
    );
  } finally {
    transformed.Dispose();
  }
}

/** Applies the source-ready clipboard through the original paste transaction. @param this - Active view. @param flags - Native insertion flags. @param clip - Prepared clipboard. @param skipEmpty - Preserve destination cells under empty source cells. @param transpose - Original transposition flag for Undo. @param undoFlags - Normalized clipboard snapshot mask. @param largerConfirmed - Whether the host accepted a larger source. @param operation - Native arithmetic command. @param asLink - Native reference mode. @param move - Original structural direction. @returns Whether pasted. */
function PastePrepared(
  this: ScViewFunc,
  flags: F,
  clip: ScDocument,
  skipEmpty: boolean,
  transpose: boolean,
  undoFlags: F,
  largerConfirmed: boolean,
  operation: ScPasteFunc,
  asLink: boolean,
  move: PasteCellShift,
): boolean {
  const target = GetSingleRangePasteTarget(this.GetViewData(), clip, false, asLink, move);
  if (!target) return false;
  if (target.needsConfirmation && !largerConfirmed)
    throw Error("Native larger-clipboard confirmation dialog was not accepted");
  if (target.error) {
    this.ErrorMessage(target.error);
    return false;
  }
  return PasteWithCellShift(
    this,
    clip,
    target.range,
    target.marks,
    move,
    /** Runs the remaining native paste phases after any structural insertion. @returns Whether pasted. */
    () =>
      PasteIntoSingleRange.call(
        this,
        target,
        flags,
        clip,
        skipEmpty,
        transpose,
        undoFlags,
        operation,
        asLink,
        move,
      ),
  );
}

/** Applies the completed target through the native clipboard, attributes and undo phases. @param this - Active worksheet. @param target - Validated destination range and marks. @param flags - Copy flags. @param clip - Prepared clipboard. @param skipEmpty - Whether to preserve destination cells. @param transpose - Original transpose choice. @param undoFlags - History copy mask. @param operation - Arithmetic. @param asLink - Reference mode. @param move - Structural shift for Repeat. @returns Whether pasted. */
function PasteIntoSingleRange(
  this: ScViewFunc,
  target: NonNullable<ReturnType<typeof GetSingleRangePasteTarget>>,
  flags: F,
  clip: ScDocument,
  skipEmpty: boolean,
  transpose: boolean,
  undoFlags: F,
  operation: ScPasteFunc,
  asLink: boolean,
  move: PasteCellShift,
): boolean {
  const { range: user, marks: filteredMark, destinations } = target;
  const [startCol, startRow, startTab, endCol, endRow, endTab] = user.GetVars();
  const data = this.GetViewData();
  const doc = data.GetDocument(),
    marks = data.GetMarkData(),
    shell = this["shell"];
  const manager = shell.GetUndoManager();
  const clipX: [number] = [0],
    clipY: [number] = [0];
  clip.GetClipArea(clipX, clipY, true);
  const clipStartX: [number] = [0],
    clipStartY: [number] = [0];
  clip.GetClipStart(clipStartX, clipStartY);
  const undoEndCol: [number] = [clipStartX[0] + clipX[0]],
    undoEndRow: [number] = [clipStartY[0] + clipY[0]];
  let clipOver = false;
  for (let tab = 0; tab < clip.GetTableCount(); ++tab)
    if (clip.FetchTable(tab))
      clipOver =
        clip.ExtendMerge(clipStartX[0], clipStartY[0], undoEndCol, undoEndRow, tab) || clipOver;
  undoEndCol[0] += endCol - clipStartX[0] - clipX[0];
  undoEndRow[0] += endRow - clipStartY[0] - clipY[0];
  if (undoEndCol[0] > clip.MaxCol() || undoEndRow[0] > clip.MaxRow()) {
    this.ErrorMessage(R.STR_PASTE_FULL);
    return false;
  }
  doc.ExtendMergeSel(startCol, startRow, undoEndCol, undoEndRow, filteredMark);
  const tester = ScEditableTester.CreateAndTestBlock(
    doc,
    startTab,
    startCol,
    startRow,
    undoEndCol[0],
    undoEndRow[0],
  );
  if (!tester.IsEditable()) {
    this.ErrorMessage(tester.GetMessageId());
    return false;
  }
  const colInfo = startRow === 0 && endRow === doc.MaxRow(),
    rowInfo = startCol === 0 && endCol === doc.MaxCol();
  const undo = new ScDocument(ScDocumentMode.SCDOCMODE_UNDO);
  const cut = clip.GetClipParam().mbCutMode;
  const referenceUndo = cut ? new ScRefUndoData(doc) : null;
  let actionOwnsUndo = false;
  let mix: ScDocument | undefined;
  manager.EnterListAction(cut ? "Move" : "Copy");
  try {
    if (clipOver) {
      const right = undoEndCol[0],
        bottom = undoEndRow[0];
      let overlap = false;
      for (const tab of filteredMark) {
        if (
          doc.HasAttrib(
            new ScRange(startCol, startRow, tab, right, bottom, tab),
            HasAttrFlags.Overlapped,
          )
        ) {
          overlap = true;
          break;
        }
      }
      const table = overlap ? doc.FetchTable(startTab) : undefined;
      if (table) {
        const iter = new ScDocAttrIterator(table, right, bottom, startCol, startRow);
        for (let run = iter.GetNext(); run; run = iter.GetNext()) {
          const pattern = run.pattern;
          if (!pattern) continue;
          const merge = pattern.GetItem(ATTR_MERGE) as ScMergeAttr;
          const flags = pattern.GetItem(ATTR_MERGE_FLAG) as ScMergeFlagAttr;
          if (!merge.IsMerged() && !flags.IsOverlapped()) continue;
          const range = new ScRange(run.column, run.first, startTab);
          doc.ExtendOverlapped(range);
          doc.ExtendMergeRange(range, true);
          shell.GetDocFunc().UnmergeCells(range, true);
        }
      }
    }
    undo.InitUndoSelected(doc, filteredMark, colInfo, rowInfo);
    doc.CopyToDocument(
      startCol,
      startRow,
      0,
      undoEndCol[0],
      undoEndRow[0],
      doc.GetTableCount() - 1,
      undoFlags,
      false,
      undo,
    );
    mix = CreateMixDocument(doc, flags, operation, user);
    this.DoneBlockMode();
    this.InitOwnBlockMode(user);
    marks.SetMarkArea(user);
    const keepEmpty = operation === ScPasteFunc.NONE && skipEmpty;
    const transposedLink = asLink && transpose;
    const copyFlags = transposedLink
      ? (flags & F.CONTENTS ? F.CONTENTS : F.NONE) | (flags & F.ATTRIB)
      : flags;
    doc.CopyFromClip(
      user,
      filteredMark,
      copyFlags,
      referenceUndo?.original ?? null,
      clip,
      true,
      asLink && !transpose,
      cut || transposedLink,
      keepEmpty && !transposedLink,
      asLink ? null : destinations,
    );
    // ScViewFunc::PasteFromClip removes merges after skipping filtered source
    // rows. The paste action already owns the destination's undo snapshot.
    if (!cut && clip.HasClipFilteredRows()) shell.GetDocFunc().UnmergeCells(user, false);
    if (mix) MixDocument(doc, user, operation, keepEmpty, mix);
    referenceUndo?.CaptureMovedReferences(doc);
    const refreshedCol: [number] = [endCol],
      refreshedRow: [number] = [endRow];
    doc.ExtendMergeSel(startCol, startRow, refreshedCol, refreshedRow, filteredMark, true);
    AdjustBlockHeight(doc, marks, startRow, refreshedRow[0]);
    const options = new ScUndoPasteOptions();
    options.nFunction = operation;
    options.bSkipEmptyCells = keepEmpty;
    options.bTranspose = transpose;
    options.bAsLink = asLink;
    options.eMoveMode = move;
    const action = new ScUndoPaste(
      shell,
      new ScRangeList(
        new ScRange(startCol, startRow, startTab, undoEndCol[0], undoEndRow[0], endTab),
      ),
      filteredMark,
      undo,
      null,
      (flags | undoFlags) as F,
      referenceUndo,
      false,
      options,
    );
    manager.AddUndoAction(action);
    actionOwnsUndo = true;
  } finally {
    mix?.Dispose();
    if (!actionOwnsUndo) {
      undo.Dispose();
      referenceUndo?.Dispose();
    }
    manager.LeaveListAction();
  }
  shell.SetDocumentModified();
  return true;
}

/** Original same-worksheet MoveBlockTo through the actual document function and view marks. @param this - Native worksheet view. @param source - Source cell range. @param position - Destination origin. @param cut - Whether this block is moved. @returns Whether the operation completed. */
export function MoveBlockTo(
  this: ScViewFunc,
  source: ScRange,
  position: ScAddress,
  cut: boolean,
): boolean {
  if (!this["shell"].GetDocFunc().MoveBlock(source, position, cut, true, true, true)) return false;
  const [left, top, tab, right, bottom] = source.GetVars();
  const count = cut
    ? bottom - top + 1
    : Math.max(1, this.GetViewData().GetDocument().CountNonFilteredRows(top, bottom, tab));
  this.MarkRange(
    new ScRange(
      position.Col(),
      position.Row(),
      position.Tab(),
      position.Col() + right - left,
      position.Row() + count - 1,
      position.Tab(),
    ),
    false,
  );
  return true;
}

/** Links the original same-document range through native paste as link. @param this - Original worksheet view. @param source - Source rectangle. @param position - Destination origin. @returns Whether the original LinkBlock admitted the drop. */
export function LinkBlock(this: ScViewFunc, source: ScRange, position: ScAddress): boolean {
  const [left, top, tab, right, bottom] = source.GetVars();
  const [column, row, target] = position.GetVars();
  const targetRight = column + right - left;
  const targetBottom = row + bottom - top;
  if (
    target === tab &&
    left <= targetRight &&
    column <= right &&
    top <= targetBottom &&
    row <= bottom
  )
    return false;
  const doc = this.GetViewData().GetDocument();
  const clip = new ScDocument(ScDocumentMode.SCDOCMODE_CLIP);
  try {
    CopyTabToClip(doc, clip, source);
    if (this.GetViewData().CurrentTabForData() !== target) this.SetTabNo(target);
    this.Unmark();
    this.SetCursor(column, row);
    this.PasteFromClip(F.ALL, clip, ScPasteFunc.NONE, false, false, true);
    return true;
  } finally {
    clip.Dispose();
  }
}
