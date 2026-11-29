/** @fileoverview Original table2.cxx default-content clipboard dispatch over real contiguous columns. */
import { CopyCellNotesToDocument } from "./column2";
import type { EditTextObject } from "../../../../editeng/inc/editobj";
import type { SfxHintId } from "../../../../svl/inc/hint";
import type { SharedStringConstReference } from "../../../../svl/inc/sharedstring";
import { ScRangeList } from "../../../inc/rangelst";
import { ScRange } from "../../../inc/address";
import { CRFlags, HasAttrFlags, STD_COL_WIDTH } from "../../../inc/global";
import { ScMultiSelIter } from "../../../inc/markmulti";
import { ScMF } from "../../../inc/attrib";
import { ScAttrEntry } from "../../../inc/attarray";
import { ScMergeAttr } from "../../../inc/attrib";
import type { CopyFromClipContext, CopyToDocContext } from "../../../inc/clipcontext";
import type { ScColumn } from "../../../inc/column";
import type { StartListeningContext } from "../../../inc/listenercontext";
import type { OUStringConstReference } from "../../../../sal/inc/rtl/ustring";
import type { ScSetStringParam } from "../../../inc/stringutil";
import type { ScPatternStyleReference } from "../../../inc/patattr";

/** Applies the source named style to marked attribute runs with native default-column allocation. @param this - Actual sheet. @param style - Native style. @param marks - Marked areas. @returns Nothing. */
export function ApplySelectionStyle(
  this: ScTable,
  style: ScPatternStyleReference,
  marks: ScMarkData,
): void {
  this["ApplyWithAllocation"](
    marks,
    /** Applies to the allocated column or the shared default tail. @param column - Attribute owner. @param first - First row. @param last - Last row. @returns Nothing. */
    (column, first, last) => column.ApplyStyleArea(first, last, style),
  );
  this.SetStreamValid(false);
}

/** Reads uniform styles from the allocated part of a simple area. @param this - Actual sheet. @param firstCol - First column. @param firstRow - First row. @param lastCol - Last column. @param lastRow - Last row. @returns Uniform style, null for mixed, or undefined for no allocated cells. */
export function GetAreaStyle(
  this: ScTable,
  firstCol: number,
  firstRow: number,
  lastCol: number,
  lastRow: number,
): ScPatternStyleReference | null | undefined {
  let style: ScPatternStyleReference | undefined;
  const last = this.ClampToAllocatedColumns(lastCol);
  for (let col = firstCol; col <= last; col++) {
    const next = this.FetchColumn(col)?.GetAreaStyle(firstRow, lastRow);
    if (next === undefined) continue;
    if (!next || (style && style !== next)) return null;
    style = next;
  }
  return style;
}

/** Reads uniform styles from the actual disjoint marked runs. @param this - Actual sheet. @param marks - Original mark data. @returns Uniform style, null for mixed, or undefined for no allocated cells. */
export function GetSelectionStyle(
  this: ScTable,
  marks: ScMarkData,
): ScPatternStyleReference | null | undefined {
  let style: ScPatternStyleReference | undefined;
  for (let col = 0; col < this.GetAllocatedColumnsCount(); col++) {
    if (!marks.HasMultiMarks(col)) continue;
    const next = this.FetchColumn(col)?.GetSelectionStyle(marks);
    if (next === undefined) continue;
    if (!next || (style && style !== next)) return null;
    style = next;
  }
  return style;
}

/** Finds the last column with stored width, flags or hidden geometry. @param this - Native sheet. @returns Last changed column. */
export function GetLastChangedColFlagsWidth(this: ScTable): number {
  const flags = this["mpColFlags"];
  if (!flags) return 0;
  for (let column = this.GetDoc().MaxCol(); column > 0;) {
    const width = this.GetColWidthRange(column);
    const flagRun = flags.GetRangeData(column);
    const firstHidden: [number] = [0];
    if (
      width.maValue !== STD_COL_WIDTH ||
      flagRun.maValue & CRFlags.All ||
      this.ColHidden(column, firstHidden)
    )
      return column;
    column = Math.max(width.mnRow1, flagRun.mnRow1, firstHidden[0]) - 1;
  }
  return 0;
}
/** Original SetString validates both coordinates and forwards the document convention to the actual column. @param this - Sheet. @param col - Column. @param row - Row. @param tab - Source sheet parameter. @param value - Input. @param parameter - Optional source policy. @returns Whether parsing overwrote the format. */
export function SetString(
  this: ScTable,
  col: number,
  row: number,
  tab: number,
  value: OUStringConstReference,
  parameter: ScSetStringParam | null = null,
): boolean {
  if (!this.GetDoc().ValidColRow(col, row)) return false;
  return this.CreateColumnIfNotExists(col).SetString(
    row,
    tab,
    value,
    this.GetDoc().GetAddressConvention(),
    parameter,
  );
}

/** Original table2 StartListeners visits all allocated columns or the source context's selected subset. @param this - Sheet. @param context - Listening context. @param all - Include every formula. @returns Nothing. */
export function StartListeners(this: ScTable, context: StartListeningContext, all: boolean): void {
  const selected = context.getColumnSet();
  if (!selected) {
    for (let col = 0; col < this["aCol"].length; col++)
      (this["aCol"][col] as ScColumn).StartListeners(context, all);
  } else if (selected.hasTab(this["nTab"])) {
    const columns: number[] = [];
    selected.getColumns(this["nTab"], columns);
    for (const col of columns)
      if (col >= 0 && col < this["aCol"].length)
        (this["aCol"][col] as ScColumn).StartListeners(context, all);
  }
}
import type { ColumnSpanSet } from "../../../inc/columnspanset";
import { ScBitMaskCompressedArray } from "../../../inc/compressedarray";
import {
  ScCondDateFormatEntry,
  ScConditionalFormat,
  ScConditionalFormatList,
} from "../../../inc/conditio";
import type { ScDocument } from "../../../inc/document";
import { InsertDeleteFlags, ScCloneFlags, UpdateRefMode } from "../../../inc/global";
import { ScMarkData } from "../../../inc/markdata";
import type { ScPatternAttr } from "../../../inc/patattr";
import { RefUpdateContext } from "../../../inc/refupdatecontext";
import { ATTR_MERGE } from "../../../inc/scitems";
import { AutoCalcSwitch, DelayFormulaGroupingSwitch } from "../../../inc/scopetools";
import type { ScTable } from "../../../inc/table";
import { MatrixEdge } from "../../../inc/types";
import type { SvxBorderLine } from "../../../../editeng/source/items/borderline";
import type { SvxBoxInfoItem, SvxBoxItem } from "../../../../editeng/source/items/frmitems";
import type { ScLineFlags } from "../../../inc/attarray";
import { ATTR_MERGE_FLAG } from "../../../inc/scitems";
import { type ScMergeFlagAttr } from "./attrib";
/** Returns the data-only extent consumed by the native text exporter. @param this - Table. @param endCol - Last column. @param endRow - Last row. @returns Whether data exists. */
export function GetCellArea(this: ScTable, endCol: [number], endRow: [number]): boolean {
  this.GetLastDataPos(endCol, endRow);
  return this["aCol"].some(
    /** Computes the column result. @param column - Column. @returns The computed result. */ (
      column,
    ) => !column.IsEmptyData(),
  );
}
/** Original owned edit-cell setter destroys rejected arguments and accepts null at valid coordinates. @param this - Table. @param col - Column. @param row - Row. @param value - Transferred nullable object. @returns Whether coordinates are valid. */
export function SetEditText(
  this: ScTable,
  col: number,
  row: number,
  value: EditTextObject | null,
): boolean {
  if (!this.GetDoc().ValidColRow(col, row)) {
    value?.dispose();
    return false;
  }
  this.CreateColumnIfNotExists(col).SetEditText(row, value);
  return true;
}
/** Writes a shared string at a valid cell. @param this - Table. @param col - Column. @param row - Row. @param value - Shared string. @returns Nothing. */
export function SetRawString(
  this: ScTable,
  col: number,
  row: number,
  value: SharedStringConstReference,
): void {
  if (this["rDocument"].ValidColRow(col, row))
    this.CreateColumnIfNotExists(col).SetRawString(row, value);
}
/** Original validated general clipboard rectangle;CONTENTS preserves destination attributes and row/column geometry. @param this - Actual destination sheet. @param context - Native paste context. @param col1 - First destination column. @param row1 - First destination row. @param col2 - Last destination column. @param row2 - Last destination row. @param dx - Source-to-destination column displacement. @param dy - Source-to-destination row displacement. @param source - Actual clipboard sheet. @returns Nothing. */
export function CopyFromClip(
  this: ScTable,
  context: CopyFromClipContext,
  col1: number,
  row1: number,
  col2: number,
  row2: number,
  dx: number,
  dy: number,
  source: ScTable,
): void {
  col2 = Math.min(col2, this["rDocument"].MaxCol());
  row2 = Math.min(row2, this["rDocument"].MaxRow());
  if (!this["rDocument"].ValidColRow(col1, row1) || !this["rDocument"].ValidColRow(col2, row2))
    return;
  this.CreateColumnIfNotExists(col2);
  for (let col = col1; col <= col2; ++col) {
    const sourceColumn = source.CreateColumnIfNotExists(col - dx);
    (this["aCol"][col] as ScColumn).CopyFromClip(context, row1, row2, dy, sourceColumn);
  }
  if (context.getInsertFlag() & InsertDeleteFlags.ATTRIB)
    this.CopyConditionalFormat(col1, row1, col2, row2, dx, dy, source);
}

/** Original allocated-column clipping for deferred clipboard dirty processing. @param this - Actual sheet. @param col1 - First column. @param row1 - First row. @param col2 - Last column. @param row2 - Last row. @param spans - Deferred changes. @returns Nothing. */
export function SetDirtyFromClip(
  this: ScTable,
  col1: number,
  row1: number,
  col2: number,
  row2: number,
  spans: ColumnSpanSet,
): void {
  col2 = Math.min(col2, this["aCol"].length - 1, this["rDocument"].MaxCol());
  row2 = Math.min(row2, this["rDocument"].MaxRow());
  if (this["rDocument"].ValidColRow(col1, row1) && this["rDocument"].ValidColRow(col2, row2))
    for (let col = col1; col <= col2; ++col)
      (this["aCol"][col] as ScColumn).SetDirtyFromClip(row1, row2, spans);
}
/** Original per-table sparse broadcaster delivery suppresses auto calc for the whole column walk. @param this - Actual sheet. @param col1 - First column. @param row1 - First row. @param col2 - Last column. @param row2 - Last row. @param id - Hint ID. @returns Whether delivered. */
export function BroadcastBroadcasters(
  this: ScTable,
  col1: number,
  row1: number,
  col2: number,
  row2: number,
  id: SfxHintId,
): boolean {
  const autoCalc = new AutoCalcSwitch(this["rDocument"], false);
  let delivered = false;
  try {
    col2 = this.ClampToAllocatedColumns(col2);
    for (let col = col1; col <= col2; ++col)
      delivered =
        (this["aCol"][col] as ScColumn).BroadcastBroadcasters(row1, row2, id) || delivered;
    return delivered;
  } finally {
    autoCalc.Dispose();
  }
}

/** Original conditional-format attribute traversal allocates only the actual covered columns. @param this - Destination sheet. @param ranges - Native ranges. @param index - Format key. @returns Nothing. */
export function AddCondFormatData(
  this: ScTable,
  ranges: import("../../../inc/rangelst").ScRangeList,
  index: number,
): void {
  for (const range of ranges)
    for (let col = range.aStart.Col(); col <= range.aEnd.Col(); ++col)
      this.CreateColumnIfNotExists(col).AddCondFormat(range.aStart.Row(), range.aEnd.Row(), index);
}

/** Original conditional-index removal clamps to allocated columns without creating storage. @param this - Destination sheet. @param ranges - Native ranges. @param index - Key,or zero for all. @returns Nothing. */
export function RemoveCondFormatData(
  this: ScTable,
  ranges: import("../../../inc/rangelst").ScRangeList,
  index: number,
): void {
  for (const range of ranges) {
    const last = this.ClampToAllocatedColumns(range.aEnd.Col());
    for (let col = range.aStart.Col(); col <= last; ++col)
      (this["aCol"][col] as ScColumn).RemoveCondFormat(range.aStart.Row(), range.aEnd.Row(), index);
  }
}

/** Original table2 Undo traverses all allocated columns and restores full-axis geometry. Sheet-local names are outside the represented kernel. @param this - Actual Undo sheet. @param context - Destination copy context. @param col1 - First edited column. @param row1 - First edited row. @param col2 - Last edited column. @param row2 - Last edited row. @param flags - Original copy flags. @param marked - Original mark argument. @param target - Actual destination. @returns Nothing. */
export function UndoToTable(
  this: ScTable,
  context: CopyToDocContext,
  col1: number,
  row1: number,
  col2: number,
  row2: number,
  flags: InsertDeleteFlags,
  marked: boolean,
  target: ScTable,
): void {
  const doc = this["rDocument"];
  if (!(doc.ValidColRow(col1, row1) && doc.ValidColRow(col2, row2))) return;
  const width =
    row1 === 0 &&
    row2 === doc.MaxRow() &&
    this["mpColWidth"] !== null &&
    target["mpColWidth"] !== null;
  const height =
    col1 === 0 &&
    col2 === doc.MaxCol() &&
    this["mpRowHeights"] !== null &&
    target["mpRowHeights"] !== null;
  for (let col = 0; col < this["aCol"].length; ++col) {
    const destination = target.CreateColumnIfNotExists(col),
      source = this["aCol"][col] as ScColumn;
    if (col >= col1 && col <= col2)
      source.UndoToColumn(context, row1, row2, flags, marked, destination);
    else
      source.CopyToColumn(context, 0, doc.MaxRow(), InsertDeleteFlags.FORMULA, false, destination);
  }
  if (flags & InsertDeleteFlags.ATTRIB)
    target.SetCondFormList(
      (this["mpCondFormatList"] as NonNullable<ScTable["mpCondFormatList"]>).Clone(
        target["rDocument"],
      ),
    );
  if (!(width || height)) return;
  if (width) {
    const destination = target["mpColWidth"] as NonNullable<ScTable["mpColWidth"]>;
    destination.CopyFrom(this["mpColWidth"] as NonNullable<ScTable["mpColWidth"]>, col1, col2);
    target.SetColManualBreaks(new Set(this["maColManualBreaks"]));
  }
  if (height) {
    target.CopyRowHeight(this, row1, row2, 0);
    target.SetRowManualBreaks(new Set(this["maRowManualBreaks"]));
  }
}

/** Original table2 scalar and range row-height definitions on this actual sheet. @param this - Sheet. @param first - Scalar or first row. @param second - Scalar hidden policy or last row. @param hidden - Range hidden policy. @returns Twips. */
export function GetRowHeight(
  this: ScTable,
  first: number,
  second: boolean | number,
  hidden: boolean,
): number {
  const doc = this.GetDoc(),
    heights = this["mpRowHeights"];
  if (typeof second === "boolean") {
    if (!doc.ValidRow(first) || !heights) return this.GetOptimalMinRowHeight();
    return second && this.RowHidden(first) ? 0 : heights.getValue(first);
  }
  if (!doc.ValidRow(first) || !doc.ValidRow(second) || !heights)
    return (second - first + 1) * this.GetOptimalMinRowHeight();
  let height = 0,
    row = first;
  while (row <= second) {
    const end: [number] = [-1];
    if (!(this.RowHidden(row, undefined, end) && hidden)) {
      if (end[0] > second) end[0] = second;
      height += Number(heights.getSumValue(row, end[0]));
    }
    row = end[0] + 1;
  }
  return height;
}

/** Original table2 full copy dispatch for represented native cells,attributes and geometry. Names, database ranges, outlines and sparklines remain outside this port. @param this - Actual source. @param context - Destination context. @param col1 - First column. @param row1 - First row. @param col2 - Last column. @param row2 - Last row. @param flags - Native mask. @param marked - Restrict actual multi marks. @param target - Actual target. @param marks - Optional original marks. @param asLink - Link policy. @param colRowFlags - Geometry policy. @param cloneFlags - Clone policy. @param copyCaptions - Whether to restore notes after the cell copy. @returns Nothing. */
export function CopyToTable(
  this: ScTable,
  context: CopyToDocContext,
  col1: number,
  row1: number,
  col2: number,
  row2: number,
  flags: InsertDeleteFlags,
  marked: boolean,
  target: ScTable,
  marks: ScMarkData | null,
  asLink: boolean,
  colRowFlags: boolean,
  cloneFlags: ScCloneFlags,
  copyCaptions: boolean,
): void {
  const doc = this.GetDoc();
  if (!doc.ValidColRow(col1, row1) || !doc.ValidColRow(col2, row2)) return;
  const toUndo = target.GetDoc().IsUndo(),
    fromUndo = doc.IsUndo();
  if (toUndo && flags & InsertDeleteFlags.ATTRIB && col2 >= this.GetAllocatedColumnsCount())
    this["aDefaultColData"]["pAttrArray"].CopyArea(
      row1,
      row2,
      0,
      target["aDefaultColData"]["pAttrArray"],
    );
  if (flags !== InsertDeleteFlags.NONE) {
    const temporary = flags & ~(InsertDeleteFlags.NOTE | InsertDeleteFlags.ADDNOTES),
      grouping = new DelayFormulaGroupingSwitch(target.GetDoc(), true);
    try {
      target.CreateColumnIfNotExists(this.ClampToAllocatedColumns(col2));
      for (let col = col1; col <= this.ClampToAllocatedColumns(col2); ++col)
        (this["aCol"][col] as ScColumn).CopyToColumn(
          context,
          row1,
          row2,
          toUndo ? flags : temporary,
          marked,
          target.CreateColumnIfNotExists(col),
          marks,
          asLink,
          cloneFlags,
        );
      if (fromUndo && flags & InsertDeleteFlags.ATTRIB && col2 >= this.GetAllocatedColumnsCount()) {
        const defaults = this["aDefaultColData"]["pAttrArray"];
        defaults.CopyArea(row1, row2, 0, target["aDefaultColData"]["pAttrArray"]);
        const last = target.ClampToAllocatedColumns(col2);
        for (let col = this.GetAllocatedColumnsCount(); col <= last; ++col)
          defaults.CopyArea(row1, row2, 0, (target["aCol"][col] as ScColumn)["pAttrArray"]);
      }
    } finally {
      grouping.Dispose();
    }
  }
  if (!colRowFlags) return;
  if (toUndo && flags & InsertDeleteFlags.ATTRIB)
    target.SetCondFormList(
      (this["mpCondFormatList"] as ScConditionalFormatList).Clone(target.GetDoc()),
    );
  const charts = target.GetDoc().GetChartListenerCollection();
  let changed = false;
  if (row1 === 0 && row2 === doc.MaxRow() && this["mpColWidth"] && target["mpColWidth"]) {
    const targetWidth = target["mpColWidth"].begin().add(col1),
      sourceWidth = this["mpColWidth"].begin().add(col1);
    target["mpColWidth"].CopyFrom(this["mpColWidth"], col1, col2);
    (target["mpColFlags"] as ScBitMaskCompressedArray).CopyFrom(
      this["mpColFlags"] as ScBitMaskCompressedArray,
      col1,
      col2,
    );
    for (let col = col1; col <= col2; ++col) {
      const hidden = this.ColHidden(col),
        hiddenChange = target.ColHidden(col) !== hidden,
        widthChange = hiddenChange || targetWidth.getValue() !== sourceWidth.getValue();
      target.SetColHidden(col, col, hidden);
      if (hiddenChange && charts)
        charts.SetRangeDirty(new ScRange(col, 0, this["nTab"], col, doc.MaxRow(), this["nTab"]));
      if (widthChange) changed = true;
      targetWidth.increment();
      sourceWidth.increment();
    }
    target.SetColManualBreaks(new Set(this["maColManualBreaks"]));
  }
  if (col1 === 0 && col2 === doc.MaxCol() && this["mpRowHeights"] && target["mpRowHeights"]) {
    if (target.GetRowHeight(row1, row2) !== this.GetRowHeight(row1, row2)) changed = true;
    target.CopyRowHeight(this, row1, row2, 0);
    (target["pRowFlags"] as ScBitMaskCompressedArray).CopyFrom(
      this["pRowFlags"] as ScBitMaskCompressedArray,
      row1,
      row2,
    );
    for (let row = row1; row <= row2; ++row) {
      const last: [number] = [0],
        hidden = this.RowHidden(row, undefined, last);
      if (last[0] >= row2) last[0] = row2;
      const hiddenChanged = target.SetRowHidden(row, last[0], hidden);
      if (hiddenChanged && charts)
        charts.SetRangeDirty(
          new ScRange(0, row, this["nTab"], doc.MaxCol(), last[0], this["nTab"]),
        );
      if (hiddenChanged) changed = true;
      row = last[0];
    }
    for (let row = row1; row <= row2; ++row) {
      const last: [number] = [0],
        filtered = this.getFilterData().rowFiltered(row, undefined, last);
      if (last[0] >= row2) last[0] = row2;
      target.getFilterData().setRowFiltered(row, last[0], filtered);
      row = last[0];
    }
    target.SetRowManualBreaks(new Set(this["maRowManualBreaks"]));
  }
  if (changed) target.InvalidatePageBreaks();
  if (flags & InsertDeleteFlags.ATTRIB) {
    (target["mpCondFormatList"] as ScConditionalFormatList).DeleteArea(col1, row1, col2, row2);
    target.CopyConditionalFormat(col1, row1, col2, row2, 0, 0, this);
  }
  if (!toUndo && copyCaptions && flags & (InsertDeleteFlags.NOTE | InsertDeleteFlags.ADDNOTES))
    CopyCaptionsToTable.call(this, col1, row1, col2, row2, target);
}

/** Restores note captions after the ordinary table copy, independently of scalar values. @param this - Source table. @param col1 - First column. @param row1 - First row. @param col2 - Last column. @param row2 - Last row. @param target - Destination table. @returns Nothing. */
export function CopyCaptionsToTable(
  this: ScTable,
  col1: number,
  row1: number,
  col2: number,
  row2: number,
  target: ScTable,
): void {
  const last = this.ClampToAllocatedColumns(col2);
  for (let col = col1; col <= last; col++)
    CopyCellNotesToDocument.call(
      this["aCol"][col] as ScColumn,
      row1,
      row2,
      target.CreateColumnIfNotExists(col),
    );
  target.SetStreamValid(false);
}

/** Original deduplication for represented date/empty entries. Date IsEqual is native false;empty entries are not range-dependent. Color-scale,databar and icon-set entry owners are unported. @param doc - Target owner. @param old - Existing format. @param incoming - Real copied format. @param tab - Destination sheet. @returns Deduplicated. */
function CheckAndDeduplicateCondFormat(
  doc: ScDocument,
  old: ScConditionalFormat | null,
  incoming: ScConditionalFormat,
  tab: number,
): boolean {
  if (!old) return false;
  if (old.EqualEntries(incoming, true)) {
    const ranges = incoming.GetRange(),
      destination = old.GetRangeList();
    for (const range of ranges) destination.Join(range);
    doc.AddCondFormatData(ranges, tab, old.GetKey());
    return true;
  }
  return false;
}
/** Original conditional-format intersection,clone,reference relocation,key allocation and style dispatch. Current concrete entries are native date entries;range-dependent visual entry families remain unported. @param this - Destination sheet. @param col1 - First column. @param row1 - First row. @param col2 - Last column. @param row2 - Last row. @param dx - Column displacement. @param dy - Row displacement. @param source - Actual source sheet. @returns Nothing. */
export function CopyConditionalFormat(
  this: ScTable,
  col1: number,
  row1: number,
  col2: number,
  row2: number,
  dx: number,
  dy: number,
  source: ScTable,
): void {
  const doc = this.GetDoc(),
    tab = this["nTab"],
    sourceTab = source["nTab"],
    oldRange = new ScRange(col1 - dx, row1 - dy, sourceTab, col2 - dx, row2 - dy, sourceTab),
    newRange = new ScRange(col1, row1, tab, col2, row2, tab),
    undo = doc.IsUndo() || source.GetDoc().IsUndo(),
    same = doc.GetStyleSheetPool() === source.GetDoc().GetStyleSheetPool(),
    destination = this["mpCondFormatList"] as ScConditionalFormatList;
  for (const format of source["mpCondFormatList"] as ScConditionalFormatList) {
    const ranges = format.GetRange();
    if (!ranges.Intersects(oldRange)) continue;
    const intersection = ranges.GetIntersectedRange(oldRange),
      incoming = format.Clone(doc);
    let retained = false;
    try {
      incoming.SetRange(intersection);
      const context = new RefUpdateContext(doc);
      context.meMode = UpdateRefMode.URM_COPY;
      context.maRange.assign(newRange);
      context.mnColDelta = dx;
      context.mnRowDelta = dy;
      context.mnTabDelta = tab - sourceTab;
      incoming.UpdateReference(context, true);
      if (
        !undo &&
        same &&
        sourceTab === tab &&
        CheckAndDeduplicateCondFormat(doc, destination.GetFormat(format.GetKey()), incoming, tab)
      )
        continue;
      let max = 0,
        duplicate = false;
      for (const existing of destination) {
        if (!undo && CheckAndDeduplicateCondFormat(doc, existing, incoming, tab)) {
          duplicate = true;
          break;
        }
        if (existing.GetKey() > max) max = existing.GetKey();
      }
      if (duplicate) continue;
      incoming.SetKey(max + 1);
      destination.InsertNew(incoming);
      retained = true;
      if (!same)
        for (let index = 0; index < incoming.size(); ++index) {
          const entry = incoming.GetEntry(index) as ScCondDateFormatEntry,
            name = entry.GetStyleName();
          if (!name.isEmpty())
            throw Error("Foreign conditional-format styles require native style-pool copying");
        }
      doc.AddCondFormatData(incoming.GetRange(), tab, incoming.GetKey());
    } finally {
      if (!retained) incoming.Dispose();
    }
  }
}

/** Original table2 merge extension,including allocated-column clamp and default-column invariant. The native inline ScColumn delegate is erased directly to its actual attribute-array owner. @param this - Actual sheet. @param firstCol - First column. @param firstRow - First row. @param lastCol - Extended column output. @param lastRow - Extended row output. @param refresh - Native defaultfalse. @returns Whether a merge was found. */
export function ExtendMerge(
  this: ScTable,
  firstCol: number,
  firstRow: number,
  lastCol: [number],
  lastRow: [number],
  refresh = false,
): boolean {
  const doc = this.GetDoc();
  if (!doc.ValidCol(firstCol) || !doc.ValidCol(lastCol[0])) return false;
  if (
    lastCol[0] >= this.GetAllocatedColumnsCount() &&
    (
      (this.GetDefaultColumnData().GetPattern(firstRow) as ScPatternAttr).GetItem(
        ATTR_MERGE,
      ) as ScMergeAttr
    ).IsMerged()
  )
    throw Error("Merged default-column assertion");
  let found = false;
  const endCol = this.ClampToAllocatedColumns(lastCol[0]),
    endRow = lastRow[0];
  for (let col = firstCol; col <= endCol; ++col)
    found =
      (this.FetchColumn(col) as ScColumn)["pAttrArray"].ExtendMerge(
        col,
        firstRow,
        endRow,
        lastCol,
        lastRow,
        refresh,
      ) || found;
  return found;
}

/** Original HasBlockMatrixFragment visit order for the admitted ordinary-cell profile. Real column queries return Nothing or reject unported matrix geometry,so positive edge tests are erased under that invariant. @param this - Actual table. @param col1 - First column. @param row1 - First row. @param col2 - Last column. @param row2 - Last row. @param noMatrix - Original defaultfalse. @returns No actual fragment in the admitted nonmatrix profile. */
export function HasBlockMatrixFragment(
  this: ScTable,
  col1: number,
  row1: number,
  col2: number,
  row2: number,
  noMatrix = false,
): boolean {
  if (!this.IsColValid(col1)) return false;
  const last = Math.min(col2, this.GetAllocatedColumnsCount() - 1);
  if (col1 === last)
    (this.FetchColumn(col1) as ScColumn).GetBlockMatrixEdges(
      row1,
      row2,
      MatrixEdge.Left | MatrixEdge.Right,
      noMatrix,
    );
  else {
    (this.FetchColumn(col1) as ScColumn).GetBlockMatrixEdges(row1, row2, MatrixEdge.Left, noMatrix);
    (this.FetchColumn(last) as ScColumn).GetBlockMatrixEdges(
      row1,
      row2,
      MatrixEdge.Right,
      noMatrix,
    );
  }
  if (noMatrix) {
    for (let col = col1; col <= last; ++col)
      (this.FetchColumn(col) as ScColumn).GetBlockMatrixEdges(
        row1,
        row2,
        MatrixEdge.Nothing,
        noMatrix,
      );
  } else if (row1 === row2) {
    for (let col = col1; col <= last; ++col)
      (this.FetchColumn(col) as ScColumn).GetBlockMatrixEdges(
        row1,
        row1,
        MatrixEdge.Bottom | MatrixEdge.Top,
        noMatrix,
      );
  } else {
    for (let edge = 0; edge < 2; ++edge)
      for (let col = col1; col <= last; ++col)
        (this.FetchColumn(col) as ScColumn).GetBlockMatrixEdges(
          edge === 0 ? row1 : row2,
          edge === 0 ? row1 : row2,
          edge === 0 ? MatrixEdge.Top : MatrixEdge.Bottom,
          noMatrix,
        );
  }
  return false;
}
/** Implements the original protection and matrix checks for ordinary sheets. @param this - Actual table. @param col1 - First column. @param row1 - First row. @param col2 - Last column. @param row2 - Last row. @param onlyMatrix - Optional output. @param noMatrix - Original default false. @returns Block editability. */
export function IsBlockEditable(
  this: ScTable,
  col1: number,
  row1: number,
  col2: number,
  row2: number,
  onlyMatrix: [boolean] | null = null,
  noMatrix = false,
): boolean {
  if (!this.GetDoc().ValidColRow(col2, row2)) {
    if (onlyMatrix) onlyMatrix[0] = false;
    return false;
  }
  const protection = this.GetProtection();
  if (protection?.isProtected() && this.HasAttrib(col1, row1, col2, row2, HasAttrFlags.Protected)) {
    const tab = this["nTab"];
    if (!protection.isBlockEditable(new ScRange(col1, row1, tab, col2, row2, tab))) {
      if (onlyMatrix) onlyMatrix[0] = false;
      return false;
    }
  }
  const matrix = this.HasBlockMatrixFragment(col1, row1, col2, row2, noMatrix);
  if (onlyMatrix) onlyMatrix[0] = matrix;
  return !matrix;
}

/** Original table2 ApplyFlags rectangle traversal. @param this - Actual table. @param col1 - First column. @param row1 - First row. @param col2 - Last column. @param row2 - Last row. @param flags - Native flags. @returns Whether changed. */
export function ApplyFlags(
  this: ScTable,
  col1: number,
  row1: number,
  col2: number,
  row2: number,
  flags: ScMF,
): boolean {
  const doc = this.GetDoc();
  if (!doc.ValidColRow(col1, row1) || !doc.ValidColRow(col2, row2)) return false;
  let changed = false;
  for (let col = col1; col <= col2; ++col)
    changed = this.CreateColumnIfNotExists(col).ApplyFlags(row1, row2, flags) || changed;
  return changed;
}

/** Original table2 RemoveFlags rectangle traversal. @param this - Actual table. @param col1 - First column. @param row1 - First row. @param col2 - Last column. @param row2 - Last row. @param flags - Native flags. @returns Whether changed. */
export function RemoveFlags(
  this: ScTable,
  col1: number,
  row1: number,
  col2: number,
  row2: number,
  flags: ScMF,
): boolean {
  const doc = this.GetDoc();
  if (!doc.ValidColRow(col1, row1) || !doc.ValidColRow(col2, row2)) return false;
  let changed = false;
  col2 = this.ClampToAllocatedColumns(col2);
  for (let col = col1; col <= col2; ++col)
    changed = (this.FetchColumn(col) as ScColumn).RemoveFlags(row1, row2, flags) || changed;
  return changed;
}

/** Original preallocated-column format compatibility dispatch. @param this - Actual table. @param range - Destination range. @param pattern - Format delta. @param type - New category. @returns Nothing. */
export function ApplyPatternIfNumberformatIncompatible(
  this: ScTable,
  range: ScRange,
  pattern: ScPatternAttr,
  type: number,
): void {
  for (let col = range.aStart.Col(); col <= range.aEnd.Col(); ++col)
    (this.FetchColumn(col) as ScColumn).ApplyPatternIfNumberformatIncompatible(
      range,
      pattern,
      type,
    );
}

/** Reads single-cell or uniform row-span format through the actual column. @param this - Sheet. @param col - Column. @param first - Row or first row. @param last - Optional last row. @returns Native format key. */
export function GetNumberFormat(this: ScTable, col: number, first: number, last?: number): number {
  const doc = this["rDocument"];
  if (!doc.ValidColRow(col, first)) return 0;
  const column = this.GetColumnData(col);
  if (last === undefined) return column.GetNumberFormat(doc.GetNonThreadedContext(), first);
  return doc.ValidColRow(col, last) ? column.GetNumberFormatRange(first, last) : 0;
}

/** Original table2.cxx validated single-cell format assignment. @param this - Actual sheet. @param col - Column. @param row - Row. @param key - Formatter key. @returns Nothing. */
export function SetNumberFormat(this: ScTable, col: number, row: number, key: number): void {
  if (!this.GetDoc().ValidColRow(col, row)) return;
  this.CreateColumnIfNotExists(col).SetNumberFormat(row, key);
}

/** Original ref-counted entry vector copy, preserving endpoints and distinct holder ownership. @param entries - Borrowed original vector. @returns Owned copy. */
function duplicateScAttrEntries(entries: readonly ScAttrEntry[]): ScAttrEntry[] {
  return entries.map(
    /** Original implicit value copy. @param entry - Borrowed value. @returns Copy. */ (entry) =>
      new ScAttrEntry(entry),
  );
}
/** Original whole-column import attributes, including sparse default-column storage and non-normalized reverse ranges. @param this - Actual sheet. @param first - First column. @param last - Last column. @param entries - Owned vector, moved only on admitted paths. @returns Nothing. */
export function SetAttrEntries(
  this: ScTable,
  first: number,
  last: number,
  entries: ScAttrEntry[],
): void {
  const document = this.GetDoc(),
    columns = this["aCol"];
  if (!document.ValidCol(first) || !document.ValidCol(last)) return;
  if (last === document.MaxCol()) {
    if (first < columns.length) {
      last = columns.length - 1;
      for (let col = first; col <= last; ++col)
        (columns[col] as ScColumn).SetAttrEntries(duplicateScAttrEntries(entries));
      this["aDefaultColData"].SetAttrEntries(entries);
    } else {
      this.CreateColumnIfNotExists(first - 1);
      this["aDefaultColData"].SetAttrEntries(entries);
    }
  } else {
    this.CreateColumnIfNotExists(last);
    for (let col = first; col < last; ++col)
      (columns[col] as ScColumn).SetAttrEntries(duplicateScAttrEntries(entries));
    (columns[last] as ScColumn).SetAttrEntries(entries);
  }
}
/** Original import merge anchor followed by horizontal/vertical overlap flags; no editing operation or cell deletion. @param this - Actual sheet. @param col1 - Start column. @param row1 - Start row. @param col2 - End column. @param row2 - End row. @returns Nothing. */
export function SetMergedCells(
  this: ScTable,
  col1: number,
  row1: number,
  col2: number,
  row2: number,
): void {
  const item = new ScMergeAttr(col2 - col1 + 1, row2 - row1 + 1);
  try {
    this.ApplyAttr(col1, row1, item);
  } finally {
    item.Dispose();
  }
  if (col1 < col2) this.ApplyFlags(col1 + 1, row1, col2, row2, ScMF.Hor);
  if (row1 < row2) this.ApplyFlags(col1, row1 + 1, col1, row2, ScMF.Ver);
  if (col1 < col2 && row1 < row2)
    this.ApplyFlags(col1 + 1, row1 + 1, col2, row2, ScMF.Hor | ScMF.Ver);
}

/** Tests each multi-marked span without including cells between the marks. @param sheet - Sheet to query. @param marks - Native selection. @returns Whether a selected span contains a protected cell. */
function hasProtectedSelection(sheet: ScTable, marks: ScMarkData): boolean {
  for (const span of marks.GetMarkedColSpans()) {
    for (let col = span.mnStart; col <= span.mnEnd; ++col) {
      const column = sheet.GetColumnData(col);
      const rows = new ScMultiSelIter(marks.GetMultiSelData(), col);
      for (
        let [found, first, last] = rows.Next(0, 0);
        found;
        [found, first, last] = rows.Next(0, 0)
      ) {
        if (column.HasAttrib(first, last, HasAttrFlags.Protected)) return true;
      }
    }
  }
  return false;
}

/** Tests the marked cells in a normal sheet using the source enhanced exception rule. @param this - Sheet. @param marks - Native selection. @param onlyMatrix - Optional matrix-only failure result. @returns Whether the selection is editable. */
export function IsSelectionEditable(
  this: ScTable,
  marks: ScMarkData,
  onlyMatrix: [boolean] | null = null,
): boolean {
  if (onlyMatrix) onlyMatrix[0] = false;
  if (!marks.IsMultiMarked()) return true;
  const ranges = marks.GetMarkedRanges();
  const protection = this.GetProtection();
  if (
    protection?.isProtected() &&
    hasProtectedSelection(this, marks) &&
    !protection.isSelectionEditable(ranges)
  )
    return false;

  // Ordinary formula blocks are supported. The actual column scan rejects unported matrix cells.
  const tab = this["nTab"];
  for (const { aStart, aEnd } of ranges) {
    if (aStart.Tab() > tab || aEnd.Tab() < tab) continue;
    const last = Math.min(aEnd.Col(), this.GetAllocatedColumnsCount() - 1);
    for (let col = aStart.Col(); col <= last; ++col)
      this.FetchColumn(col)?.GetBlockMatrixEdges(
        aStart.Row(),
        aEnd.Row(),
        MatrixEdge.Nothing,
        true,
      );
  }
  return true;
}

/** Visits only allocated native columns when building the unlocked ranges. @param this - Sheet. @param ranges - Output. @returns Nothing. */
export function GetUnprotectedCells(this: ScTable, ranges: ScRangeList): void {
  for (let col = 0; col < this.GetAllocatedColumnsCount(); col++)
    this.FetchColumn(col)?.GetUnprotectedCells(0, this["rDocument"].MaxRow(), ranges);
}

/** Strips protected contents from the clipboard sheet in the copied range. @param this - Clipboard sheet. @param range - Original copy area. @returns Nothing. */
export function RemoveProtected(this: ScTable, range: ScRange): void {
  const { aStart, aEnd } = range;
  const last = this.ClampToAllocatedColumns(aEnd.Col());
  for (let col = aStart.Col(); col <= last; col++)
    this.FetchColumn(col)?.RemoveProtected(aStart.Row(), aEnd.Row());
}

/** Reconstructs scenario marks from the canonical column pattern runs. @param this - Native sheet. @returns Native marked ranges. */
export function GetScenarioRanges(this: ScTable): ScRangeList {
  const result = new ScRangeList();
  if (!this["bScenario"]) return result;
  const marks = new ScMarkData(this["rDocument"].GetSheetLimits());
  const start: [number] = [0];
  const end: [number] = [0];
  for (const [col, column] of this["aCol"].entries()) {
    for (let row = 0; row <= this["rDocument"].MaxRow(); row = end[0] + 1) {
      const pattern = column.GetPatternRange(start, end, row);
      if (!pattern) break;
      const flags = pattern.GetItem(ATTR_MERGE_FLAG) as ScMergeFlagAttr;
      if (flags.GetValue() & ScMF.Scenario)
        marks.SetMultiMarkArea(new ScRange(col, start[0], this["nTab"], col, end[0], this["nTab"]));
    }
  }
  marks.FillRangeListWithMarks(result, false);
  return result;
}

/** Original line-style mutation visits allocated columns only. @param this - Native sheet. @param marks - Marks. @param line - Style or absence. @param colorOnly - Color mode. @returns Nothing. */
export function ApplySelectionLineStyle(
  this: ScTable,
  marks: ScMarkData,
  line: SvxBorderLine | undefined,
  colorOnly: boolean,
): void {
  if (colorOnly && !line) return;
  for (const column of this["aCol"]) column.ApplySelectionLineStyle(marks, line, colorOnly);
}

/** Original query clamps its final column to allocated storage before calculating right distances. @param this - Native sheet. @param outer - Outer accumulator. @param inner - Inner accumulator. @param flags - Shared flags. @param firstCol - First column. @param firstRow - First row. @param lastCol - Last column. @param lastRow - Last row. @returns Nothing. */
export function MergeBlockFrame(
  this: ScTable,
  outer: SvxBoxItem,
  inner: SvxBoxInfoItem,
  flags: ScLineFlags,
  firstCol: number,
  firstRow: number,
  lastCol: number,
  lastRow: number,
): void {
  if (
    this["rDocument"].ValidColRow(firstCol, firstRow) &&
    this["rDocument"].ValidColRow(lastCol, lastRow)
  ) {
    if (firstCol > lastCol) [firstCol, lastCol] = [lastCol, firstCol];
    if (firstRow > lastRow) [firstRow, lastRow] = [lastRow, firstRow];
    lastCol = this.ClampToAllocatedColumns(lastCol);
    for (let col = firstCol; col <= lastCol; col++)
      (this["aCol"][col] as ScColumn).MergeBlockFrame(
        outer,
        inner,
        flags,
        firstRow,
        lastRow,
        col === firstCol,
        lastCol - col,
      );
  }
}

/** Original validated block frame allocates through the real last column. @param this - Native sheet. @param outer - Outer lines. @param inner - Inner lines. @param firstCol - First column. @param firstRow - First row. @param lastCol - Last column. @param lastRow - Last row. @returns Nothing. */
export function ApplyBlockFrame(
  this: ScTable,
  outer: SvxBoxItem,
  inner: SvxBoxInfoItem,
  firstCol: number,
  firstRow: number,
  lastCol: number,
  lastRow: number,
): void {
  if (
    this["rDocument"].ValidColRow(firstCol, firstRow) &&
    this["rDocument"].ValidColRow(lastCol, lastRow)
  ) {
    if (firstCol > lastCol) [firstCol, lastCol] = [lastCol, firstCol];
    if (firstRow > lastRow) [firstRow, lastRow] = [lastRow, firstRow];
    this.CreateColumnIfNotExists(lastCol);
    for (let col = firstCol; col <= lastCol; col++)
      (this["aCol"][col] as ScColumn).ApplyBlockFrame(
        outer,
        inner,
        firstRow,
        lastRow,
        col === firstCol,
        lastCol - col,
      );
  }
}

/** Updates only the source manual-size bit. @param this - Native sheet. @param first - First row. @param last - Last row. @param manual - Flag. @returns Nothing. */
export function SetManualHeight(this: ScTable, first: number, last: number, manual: boolean): void {
  if (!this["rDocument"].ValidRow(first) || !this["rDocument"].ValidRow(last) || !this["pRowFlags"])
    return;
  if (manual) this["pRowFlags"].OrValue(first, last, CRFlags.ManualSize);
  else this["pRowFlags"].AndValue(first, last, CRFlags.All & ~CRFlags.ManualSize);
}

/** Source no-drawing-layer pixel-change path, including the interactive single-row shrink heuristic. @param this - Native sheet. @param first - First row. @param last - Last row. @param height - Twips. @param ppty - Pixels per twip. @param api - Allow shrinking a single row. @returns Whether stored geometry changed. */
export function SetRowHeightRange(
  this: ScTable,
  first: number,
  last: number,
  height: number,
  ppty: number,
  api: boolean,
): boolean {
  if (
    !this["rDocument"].ValidRow(first) ||
    !this["rDocument"].ValidRow(last) ||
    !this["mpRowHeights"]
  )
    return false;
  height = height & 0xffff || this.GetOptimalMinRowHeight();
  const pixels = Math.trunc(height * ppty);
  for (let row = first; row <= last;) {
    const run = this.GetRowHeightRange(row),
      oldPixels = Math.trunc(run.mnValue * ppty);
    if (
      run.mnValue !== height &&
      pixels !== oldPixels &&
      (api || last - first > 0 || pixels > oldPixels)
    ) {
      this["mpRowHeights"].setValue(first, last, height);
      return true;
    }
    row = run.mnRow2 + 1;
  }
  return false;
}
