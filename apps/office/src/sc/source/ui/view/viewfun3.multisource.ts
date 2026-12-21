/** @fileoverview Original Calc paste of sparse aligned clipboard source blocks. */
import type { PasteCellShift } from "../miscdlgs/inscodlg";
import { PasteWithCellShift } from "./viewfun3.shift";
import { ScAddress, ScRange } from "../../../inc/address";
import { ScDocument, ScDocumentMode } from "../../../inc/document";
import { InsCellCmd, InsertDeleteFlags as F, ScPasteFunc } from "../../../inc/global";
import { scPasteResourcesEnglish as R } from "../../../inc/globstr";
import { ScMarkData } from "../../../inc/markdata";
import { ScRangeList } from "../../../inc/rangelst";
import { TransposeClip } from "../../core/data/document.transpose";
import { ScEditableTester } from "../inc/editable";
import { ScUndoPaste, ScUndoPasteOptions } from "../undo/undoblk";
import { CreateMixDocument, MixDocument } from "../../core/data/document.mix";
import { AdjustBlockHeight } from "./viewfun2";
import type { ScViewFunc } from "./viewfunc";
import { ScViewUtil } from "./viewutil";

/** Original compact destination and its selected sheets. */
interface MultiSourcePasteTarget {
  readonly position: ScAddress;
  readonly range: ScRange;
  readonly marks: ScMarkData;
}

/** Computes the original packed destination at the cursor, independently of the previous marked rectangle. @param view - Worksheet. @param clip - Aligned source clipboard. @param transpose - Whether paste rotates the packed dimensions. @returns Admitted paste destination. */
export function GetMultiSourcePasteTarget(
  view: ScViewFunc,
  clip: ScDocument,
  transpose: boolean,
): MultiSourcePasteTarget | undefined {
  const data = view.GetViewData();
  const doc = data.GetDocument();
  const marks = new ScMarkData(data.GetMarkData());
  const position = new ScAddress(data.GetCurX(), data.GetCurY(), data.CurrentTabForData());
  const parameter = clip.GetClipParam();
  const cols = parameter.getPasteColSize();
  const rows = parameter.getPasteRowSize(clip, false);
  if (cols <= 0 || rows <= 0) return undefined;
  const left = position.Col();
  const top = position.Row();
  const right = left + (transpose ? rows : cols) - 1;
  const bottom = top + (transpose ? cols : rows) - 1;
  if (!doc.ValidColRow(right, bottom)) {
    view.ErrorMessage(R.STR_PASTE_FULL);
    return undefined;
  }
  const first = marks.GetFirstSelected();
  const range = new ScRange(left, top, first, right, bottom, marks.GetLastSelected());
  if (
    ScViewUtil.HasFiltered(range, doc) &&
    !ScViewUtil.FitToUnfilteredRows(range, doc, transpose ? cols : rows)
  )
    return undefined;

  const selected = data.GetMultiArea();
  for (const original of selected) {
    const [x1, y1, , x2, y2] = original.GetVars();
    const tester = ScEditableTester.CreateAndTestSelectedBlock(doc, x1, y1, x2, y2, marks);
    if (!tester.IsEditable()) {
      view.ErrorMessage(tester.GetMessageId());
      return undefined;
    }
  }
  marks.ResetMark();
  marks.SetMarkArea(range);
  return { position, range, marks };
}

/** Applies the original packed paste and its single native history action. @param this - Worksheet. @param flags - Actual insertion mask. @param clip - Aligned source clipboard. @param skipEmpty - Keeps destination cells opposite empty source cells. @param transpose - Original transpose option. @param undoFlags - Normalized snapshot mask. @param operation - Native arithmetic command. @param asLink - Native reference mode. @param transposeFlags - Original flags before unsupported copy bits are removed. @param move - Original structural mode. @returns Whether the clipboard was applied. */
export function PasteMultiRangesFromClip(
  this: ScViewFunc,
  flags: F,
  clip: ScDocument,
  skipEmpty: boolean,
  transpose: boolean,
  undoFlags: F,
  operation = ScPasteFunc.NONE,
  asLink = false,
  transposeFlags = flags,
  move: PasteCellShift = InsCellCmd.INS_NONE,
): boolean {
  const target = GetMultiSourcePasteTarget(this, clip, transpose);
  if (!target) return false;
  return PasteWithCellShift(
    this,
    clip,
    target.range,
    target.marks,
    move,
    /** Applies the packed source after inserting the fitted rectangle. @returns Whether pasted. */
    () =>
      PastePackedClip.call(
        this,
        target,
        flags,
        clip,
        skipEmpty,
        transpose,
        undoFlags,
        operation,
        asLink,
        transposeFlags,
        move,
      ),
  );
}

/** Runs the native packed clipboard transfer and records its history action. @param this - Active worksheet. @param target - Packed destination. @param flags - Copy flags. @param clip - Source clipboard. @param skipEmpty - Whether to retain existing cells. @param transpose - Whether to rotate. @param undoFlags - Undo copy mask. @param operation - Arithmetic. @param asLink - Reference mode. @param transposeFlags - Original transpose mask. @param move - Shift for repeat. @returns Whether pasted. */
function PastePackedClip(
  this: ScViewFunc,
  target: MultiSourcePasteTarget,
  flags: F,
  clip: ScDocument,
  skipEmpty: boolean,
  transpose: boolean,
  undoFlags: F,
  operation: ScPasteFunc,
  asLink: boolean,
  transposeFlags: F,
  move: PasteCellShift,
): boolean {
  const { position, range, marks } = target;
  const shell = this["shell"];
  const doc = shell.GetDocument();
  const manager = shell.GetUndoManager();
  let transformed: ScDocument | undefined;
  let undo: ScDocument | undefined;
  let owned = false;
  let mix: ScDocument | undefined;
  try {
    if (transpose) {
      transformed = new ScDocument(ScDocumentMode.SCDOCMODE_CLIP);
      TransposeClip.call(clip, transformed, transposeFlags, asLink, false);
    }
    undo = new ScDocument(ScDocumentMode.SCDOCMODE_UNDO);
    undo.InitUndoSelected(
      doc,
      marks,
      false,
      range.aStart.Col() === 0 && range.aEnd.Col() === doc.MaxCol(),
    );
    doc.CopyToDocument(range, undoFlags, false, undo, marks);
    mix = CreateMixDocument(doc, flags, operation, [range], marks);
    if (move === InsCellCmd.INS_NONE) this.MarkRange(range, true);
    const copyFlags = asLink && transpose ? flags | F.FORMULA : flags;
    doc.CopyMultiRangeFromClip(
      position,
      marks,
      copyFlags,
      transformed ?? clip,
      false,
      skipEmpty,
      asLink && !transpose,
    );
    if (mix) MixDocument(doc, range, operation, skipEmpty, mix);
    AdjustBlockHeight(doc, marks, range.aStart.Row(), range.aEnd.Row());

    const options = new ScUndoPasteOptions();
    options.nFunction = operation;
    options.bSkipEmptyCells = skipEmpty;
    options.bTranspose = transpose;
    options.bAsLink = asLink;
    options.eMoveMode = move;
    manager.EnterListAction("Copy");
    try {
      manager.AddUndoAction(
        new ScUndoPaste(
          shell,
          new ScRangeList(range),
          marks,
          undo,
          null,
          (flags | undoFlags) as F,
          null,
          false,
          options,
        ),
      );
      owned = true;
    } finally {
      manager.LeaveListAction();
    }
    shell.ResolveSpilledOutputs();
    shell.SetDocumentModified();
    return true;
  } finally {
    mix?.Dispose();
    transformed?.Dispose();
    if (!owned) undo?.Dispose();
  }
}
