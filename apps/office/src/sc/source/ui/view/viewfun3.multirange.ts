/** @fileoverview Native single-source paste over multiple marked destination ranges. */
import { ScDocument, ScDocumentMode } from "../../../inc/document";
import { ScRangeList } from "../../../inc/rangelst";
import { ScMarkData } from "../../../inc/markdata";
import { InsertDeleteFlags as F, ScPasteFunc } from "../../../inc/global";
import { scPasteResourcesEnglish as R } from "../../../inc/globstr";
import { ScEditableTester } from "../inc/editable";
import { ScUndoPaste, ScUndoPasteOptions } from "../undo/undoblk";
import type { ScViewFunc } from "./viewfunc";
import { CreateMixDocument, MixDocument } from "../../core/data/document.mix";
import { AdjustBlockHeight } from "./viewfun2";
import { CheckDestRanges } from "./cliputil.ranges";

/** Original resolved working marks and disjoint target blocks. */
interface MultiRangePasteTarget {
  readonly marks: ScMarkData;
  readonly ranges: ScRangeList;
}

/** Resolves native destination marks and validates every block before prompting or changing the document. @param view - Current worksheet. @param clip - Source clipboard document. @param transpose - Whether transpose was requested. @returns Checked targets when admitted. */
export function GetMultiRangePasteTargets(
  view: ScViewFunc,
  clip: ScDocument,
  transpose: boolean,
): MultiRangePasteTarget | undefined {
  const parameter = clip.GetClipParam();
  if (transpose || parameter.mbCutMode) {
    view.ErrorMessage(R.STR_MSSG_PASTEFROMCLIP_0);
    return undefined;
  }
  const data = view.GetViewData();
  const doc = data.GetDocument();
  const source = parameter.getWholeRange();
  const [left, top, , right, bottom] = source.GetVars();
  if (!doc.ValidColRow(data.GetCurX() + right - left, data.GetCurY() + bottom - top)) {
    view.ErrorMessage(R.STR_PASTE_FULL);
    return undefined;
  }

  const marks = new ScMarkData(data.GetMarkData());
  marks.MarkToSimple();
  const ranges = new ScRangeList();
  marks.FillRangeListWithMarks(ranges, false);
  if (ranges.empty() || !CheckDestRanges(doc, source, marks, ranges)) {
    view.ErrorMessage(R.STR_MSSG_PASTEFROMCLIP_0);
    return undefined;
  }

  const tester = ScEditableTester.CreateAndTestSelection(doc, marks);
  if (!tester.IsEditable()) {
    view.ErrorMessage(tester.GetMessageId());
    return undefined;
  }
  return { marks, ranges };
}

/** Replays a single copied range at each destination and records one native paste action. @param this - Worksheet view. @param flags - Clipboard payload mask. @param clip - Actual clipboard. @param skipEmpty - Preserves destination cells under empty source cells. @param transpose - Whether transpose was requested. @param undoFlags - Normalized clipboard snapshot mask. @param operation - Native arithmetic command. @param asLink - Original option retained for history. @returns Original return value, false even after a successful edit. */
export function PasteFromClipToMultiRanges(
  this: ScViewFunc,
  flags: F,
  clip: ScDocument,
  skipEmpty: boolean,
  transpose: boolean,
  undoFlags: F,
  operation = ScPasteFunc.NONE,
  asLink = false,
): false {
  const targets = GetMultiRangePasteTargets(this, clip, transpose);
  if (!targets) return false;
  const { marks, ranges } = targets;
  const shell = this["shell"];
  const doc = shell.GetDocument();
  const manager = shell.GetUndoManager();
  const undo = new ScDocument(ScDocumentMode.SCDOCMODE_UNDO);
  let owned = false;
  let mix: ScDocument | undefined;
  try {
    undo.InitUndoSelected(doc, marks);
    for (const range of ranges) doc.CopyToDocument(range, undoFlags, false, undo, marks);
    mix = CreateMixDocument(doc, flags, operation, ranges, marks);
    for (const range of ranges)
      doc.CopyFromClip(range, marks, flags, null, clip, false, false, true, skipEmpty);

    if (mix) for (const range of ranges) MixDocument(doc, range, operation, skipEmpty, mix);

    for (const span of marks.GetMarkedRowSpans())
      AdjustBlockHeight(doc, marks, span.mnStart, span.mnEnd);

    const options = new ScUndoPasteOptions();
    options.nFunction = operation;
    options.bAsLink = asLink;
    options.bSkipEmptyCells = skipEmpty;
    manager.EnterListAction("Copy");
    try {
      manager.AddUndoAction(
        new ScUndoPaste(
          shell,
          ranges,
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
    return false;
  } finally {
    mix?.Dispose();
    if (!owned) undo.Dispose();
  }
}
