/** @fileoverview ScViewFunc rectangular clipboard destination geometry and filtered marks. */
import { InsCellCmd } from "../../../inc/global";
import type { PasteCellShift } from "../miscdlgs/inscodlg";
import { ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { scPasteResourcesEnglish as R } from "../../../inc/globstr";
import { ScMarkData } from "../../../inc/markdata";
import { ScRangeList } from "../../../inc/rangelst";
import { ScMarkType, type ScViewData } from "../inc/viewdata";
import { ScViewUtil } from "./viewutil";

/** Native display and Undo rectangle, with separate sparse destination marks for the copy. */
interface SingleRangePasteTarget {
  readonly range: ScRange;
  readonly marks: ScMarkData;
  readonly destinations: ScRangeList | null;
  readonly needsConfirmation: boolean;
  readonly error?: string;
}

/** Computes the original clipboard destination and any required larger-source confirmation. @param data - Worksheet view. @param clip - Clipboard source. @param transpose - Whether the caller is previewing transposed clipboard dimensions. @param asLink - Native reference mode. @param move - Native shift mode. @returns Destination range, working marks and filtered row runs. */
export function GetSingleRangePasteTarget(
  data: ScViewData,
  clip: ScDocument,
  transpose = false,
  asLink = false,
  move: PasteCellShift = InsCellCmd.INS_NONE,
): SingleRangePasteTarget | undefined {
  const doc = data.GetDocument();
  const activeMarks = data.GetMarkData();
  const marks = new ScMarkData(activeMarks);
  const range = new ScRange();
  const type = data.GetSimpleArea(range, marks);
  if (type !== ScMarkType.SC_MARK_SIMPLE && type !== ScMarkType.SC_MARK_SIMPLE_FILTERED)
    return undefined;

  const cols: [number] = [0],
    rows: [number] = [0];
  clip.GetClipArea(transpose ? rows : cols, transpose ? cols : rows, clip.GetClipParam().mbCutMode);
  const width = cols[0],
    height = rows[0];
  let filtered = type === ScMarkType.SC_MARK_SIMPLE_FILTERED;
  let needsConfirmation = false;
  let error: string | undefined;
  const fragments = new ScRangeList();

  if (filtered && (asLink || move !== InsCellCmd.INS_NONE))
    return {
      range,
      marks,
      destinations: null,
      needsConfirmation,
      error: R.STR_MSSG_PASTEFROMCLIP_0,
    };
  if (!activeMarks.IsMarked()) {
    const col = data.GetCurX(),
      row = data.GetCurY(),
      tab = data.CurrentTabForData();
    range.assign(new ScRange(col, row, tab, col + width, row + height, tab));
    if (ScViewUtil.HasFiltered(range, doc)) {
      filtered = true;
      if (!ScViewUtil.FitToUnfilteredRows(range, doc, height + 1))
        error = R.STR_MSSG_PASTEFROMCLIP_0;
    }
    marks.SetMarkArea(range);
  } else {
    const expanded = new ScRange(marks.GetMarkArea());
    if (expanded.aEnd.Col() - expanded.aStart.Col() < width) {
      expanded.aEnd.SetCol(expanded.aStart.Col() + width);
      marks.SetMarkArea(expanded);
    }
  }

  let visibleRows = range.aEnd.Row() - range.aStart.Row() + 1;
  if (filtered && !error) {
    ScViewUtil.UnmarkFiltered(marks, doc);
    marks.FillRangeListWithMarks(fragments, false);
    visibleRows = 0;
    for (const visible of fragments) visibleRows += visible.aEnd.Row() - visible.aStart.Row() + 1;
  }

  if (!error && (marks.IsMarked() || filtered)) {
    const extraCols = range.aEnd.Col() - range.aStart.Col();
    const extraRows = range.aEnd.Row() - range.aStart.Row();
    needsConfirmation =
      (extraCols !== 0 && extraCols < width) ||
      (extraRows !== 0 && extraRows < height) ||
      (filtered && visibleRows < height + 1);
    if (extraCols <= width) range.aEnd.SetCol(range.aStart.Col() + width);
    if (extraRows <= height) {
      const bottom = range.aStart.Row() + height;
      if (filtered || bottom > range.aEnd.Row()) {
        range.aEnd.SetRow(bottom);
        if (filtered || ScViewUtil.HasFiltered(range, doc)) {
          filtered = true;
          if (!ScViewUtil.FitToUnfilteredRows(range, doc, height + 1)) error = R.STR_PASTE_FULL;
        }
        marks.SetMarkArea(range);
        if (filtered && !error) {
          ScViewUtil.UnmarkFiltered(marks, doc);
          marks.FillRangeListWithMarks(fragments, true);
        }
      } else range.aEnd.SetRow(bottom);
    }
  }
  if (!error && !doc.ValidColRow(range.aEnd.Col(), range.aEnd.Row())) error = R.STR_PASTE_FULL;

  return {
    range,
    marks,
    destinations: filtered ? fragments : null,
    needsConfirmation,
    ...(error ? { error } : {}),
  };
}
