/** @fileoverview Native disjoint-source clipboard assembly and shared copy completion. */
import { SfxHintId } from "../../../../svl/inc/hint";
import { MAXTAB, type ScAddress, type ScRange } from "../../../inc/address";
import { CopyFromClipContext } from "../../../inc/clipcontext";
import { ColumnSpanSet } from "../../../inc/columnspanset";
import type { ScDocument } from "../../../inc/document";
import { InsertDeleteFlags } from "../../../inc/global";
import type { ScMarkData } from "../../../inc/markdata";
import { AutoCalcSwitch } from "../../../inc/scopetools";
import { ScBulkBroadcast } from "../inc/bcaslot";
import { BroadcastAction } from "./documen7";
import { ScClipParam } from "./clipparam";

/** Original getMarkedTableRange sentinel/default and ascending selected-sheet traversal. @param doc - Actual document. @param marks - Actual marks. @returns First and last populated selected sheets. */
export function getMarkedTableRange(doc: ScDocument, marks: ScMarkData): [number, number] {
  let first = MAXTAB,
    last = 0;
  for (const tab of marks.GetSelectedTabs()) {
    if (tab >= doc.GetTableCount()) break;
    if (!doc.FetchTable(tab)) continue;
    if (tab < first) first = tab;
    last = tab;
  }
  return [first, last];
}
/** Original nested formatter-merge scope on the actual document. Only the genuine same-formatter branch is admitted;foreign formatter merging has no dummy exchange map. */
export class NumFmtMergeHandler {
  /** Runs original formatter queries before their identity check. @param doc - Actual destination. @param source - Clipboard source. @returns Scope. */
  constructor(
    private readonly doc: ScDocument,
    source: ScDocument,
  ) {
    const own = doc.GetFormatTable(),
      other = source.GetFormatTable();
    if (other !== own) throw Error("Foreign number-formatter merging is not implemented");
  }
  /** Original destructor clears the borrowed exchange-table pointer. @returns Nothing. */
  Dispose(): void {
    this.doc["pFormatExchangeList"] = null;
  }
}

/** Starts inserted formula listeners and broadcasts the real cell changes after storage is settled. @param doc - Destination workbook. @param context - Active copy context. @param range - Destination geometry. @param marks - Selected sheets. @param spans - Accumulated broadcasts. @returns Nothing. */
export function CompleteClipboardCopy(
  doc: ScDocument,
  context: CopyFromClipContext,
  range: ScRange,
  marks: ScMarkData,
  spans: ColumnSpanSet,
): void {
  const [left, top, , right, bottom] = range.GetVars();
  const flags = context.getInsertFlag();
  if (flags & InsertDeleteFlags.CONTENTS)
    for (const tab of marks.GetSelectedTabs())
      context.setListeningFormulaSpans(tab, left, top, right, bottom);
  context.startListeningFormulas();
  const bulk = new ScBulkBroadcast(doc.GetBASM(), SfxHintId.ScDataChanged);
  try {
    doc.SetDirtyFromClip(left, top, right, bottom, marks, flags, spans);
    spans.executeColumnAction(doc, new BroadcastAction(doc));
  } finally {
    bulk.Dispose();
  }
}

/** Packs the original sparse source ranges into one contiguous worksheet block. @param this - Destination workbook. @param position - Native paste cursor. @param marks - Worksheet selection and destination range. @param flags - Clipboard insertion flags. @param clip - Original clipboard document. @param includeFiltered - Retains filtered source rows when requested. @param skipEmpty - Preserves old cells under empty source cells. @param asLink - Inserts source references. @returns Nothing. */
export function CopyMultiRangeFromClip(
  this: ScDocument,
  position: ScAddress,
  marks: ScMarkData,
  flags: InsertDeleteFlags,
  clip: ScDocument,
  includeFiltered = false,
  skipEmpty = false,
  asLink = false,
): void {
  if (this.IsClipboard() || !clip.IsClipboard() || !clip.GetTableCount()) return;
  const parameter = clip.GetClipParam();
  const autoCalc = new AutoCalcSwitch(this, false);
  let merge: NumFmtMergeHandler | undefined;
  let context: CopyFromClipContext | undefined;
  const spans = new ColumnSpanSet();
  let left = position.Col();
  let top = position.Row();
  try {
    merge = new NumFmtMergeHandler(this, clip);
    this.SetInsertingFromOtherDoc(true);
    try {
      if (!skipEmpty) {
        const right = left + parameter.getPasteColSize() - 1;
        const bottom = top + parameter.getPasteRowSize(clip, includeFiltered) - 1;
        this.DeleteArea(left, top, right, bottom, marks, InsertDeleteFlags.CONTENTS, false, spans);
      }
      context = new CopyFromClipContext(this, null, clip, flags, asLink, skipEmpty);
      context.setTabRange(...getMarkedTableRange(this, marks));
      for (const range of parameter.maRanges) {
        const [startCol, startRow, , endCol, endRow] = range.GetVars();
        const width = endCol - startCol + 1;
        let height = endRow - startRow + 1;
        const right = left + width - 1;
        const bottom = top + height - 1;
        const dx = left - startCol;
        if (includeFiltered)
          this.CopyBlockFromClip(context, left, top, right, bottom, marks, dx, top - startRow);
        else
          height -= this.CopyNonFilteredFromClip(
            context,
            left,
            top,
            right,
            bottom,
            marks,
            dx,
            [startRow],
            endRow,
          );
        if (parameter.meDirection === ScClipParam.Row) top += height;
        if (parameter.meDirection === ScClipParam.Column) left += width;
      }
    } finally {
      this.SetInsertingFromOtherDoc(false);
    }
    CompleteClipboardCopy(this, context, marks.GetMarkArea(), marks, spans);
    parameter.mbCutMode = false;
  } finally {
    context?.Dispose();
    merge?.Dispose();
    autoCalc.Dispose();
  }
}
