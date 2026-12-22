/** @fileoverview Native SetOptimalHeightsToRows reducer over actual compressed row flags and calculated heights; drawing services remain unported. */
import { GetFirstVisibleAttr } from "./attarray.visible";
import type { NoteEntry } from "../../../inc/postit";
import type { ScPrintSaverTab } from "../tool/prnsave";
import { ScRefUpdate, ScRefUpdateRes } from "../inc/refupdat";
import { RangeDataType } from "../tool/rangenam";
import { ScOutlineTable } from "./olinetab";
import { Color } from "../../../../tools/inc/color";
import type { RowHeightContext } from "../../../inc/rowheightcontext";
import type { ScBitMaskCompressedArray } from "../../../inc/compressedarray";
import type { ScConditionalFormat } from "../../../inc/conditio";
import type { ScColumn } from "../../../inc/column";
import type { ScTable } from "../../../inc/table";
import type { ScDocument } from "../../../inc/document";
import type { RefUpdateContext } from "../../../inc/refupdatecontext";
import { ScAddress, ScRange } from "../../../inc/address";
import { type ScLinkMode, UpdateRefMode } from "../../../inc/global";
import { CRFlags } from "../../../inc/global";
import type { OUStringConstReference } from "../../../../sal/inc/rtl/ustring";
import { ScHorizontalCellIterator } from "./dociter";
import type { ScPatternAttr } from "../../../inc/patattr";
import { ATTR_FONT_HEIGHT } from "../../../inc/scitems";
import { lcl_GetAttribHeight, supportsStandardRowHeight } from "./column2";

/** Updates the native source fields and invalidates the sheet stream. @param this - Linked sheet. @param mode - Native mode. @param doc - Source workbook. @param filter - Native filter. @param options - Filter options. @param tab - Name in the source workbook. @param delay - Refresh seconds. @returns Nothing. */
export function SetLink(
  this: ScTable,
  mode: ScLinkMode,
  doc: OUStringConstReference,
  filter: OUStringConstReference,
  options: OUStringConstReference,
  tab: OUStringConstReference,
  delay: number,
): void {
  this["nLinkMode"] = mode;
  this["aLinkDoc"].assign(doc);
  this["aLinkFlt"].assign(filter);
  this["aLinkOpt"].assign(options);
  this["aLinkTab"].assign(tab);
  this["nLinkRefreshDelay"] = delay;
  this.SetStreamValid(false);
}

/** Shrinks the source rectangle to actual cell data, with optional sticky leading edges. @param this - Native sheet. @param shrunk - Whether the input bounds changed. @param startCol - First column. @param startRow - First row. @param endCol - Last column. @param endRow - Last row. @param columnsOnly - Preserve row bounds after clamping. @param stickyTopRow - Keep the leading row. @param stickyLeftCol - Keep the leading column. @returns Whether the adjusted area contains data. */
export function ShrinkToUsedDataArea(
  this: ScTable,
  shrunk: [boolean],
  startCol: [number],
  startRow: [number],
  endCol: [number],
  endRow: [number],
  columnsOnly: boolean,
  stickyTopRow: boolean,
  stickyLeftCol: boolean,
): boolean {
  const doc = this.GetDoc();
  const lastAllocated = this.GetAllocatedColumnsCount() - 1;
  shrunk[0] = false;
  if (lastAllocated < 0) return false;
  startCol[0] = Math.min(startCol[0], lastAllocated);
  if (startCol[0] > endCol[0]) [startCol[0], endCol[0]] = [endCol[0], startCol[0]];
  if (startRow[0] > endRow[0]) [startRow[0], endRow[0]] = [endRow[0], startRow[0]];
  const left = Math.max(0, startCol[0]);
  const top = Math.max(0, startRow[0]);
  const right = Math.min(endCol[0], lastAllocated);
  const bottom = Math.min(endRow[0], doc.MaxRow());
  shrunk[0] =
    left !== startCol[0] || top !== startRow[0] || right !== endCol[0] || bottom !== endRow[0];
  [startCol[0], startRow[0], endCol[0], endRow[0]] = [left, top, right, bottom];

  while (
    startCol[0] < endCol[0] &&
    this.IsBlockEmpty(endCol[0], startRow[0], endCol[0], endRow[0])
  ) {
    endCol[0]--;
    shrunk[0] = true;
  }
  if (!stickyLeftCol) {
    while (
      startCol[0] < endCol[0] &&
      this.IsBlockEmpty(startCol[0], startRow[0], startCol[0], endRow[0])
    ) {
      startCol[0]++;
      shrunk[0] = true;
    }
  }
  if (!columnsOnly && startRow[0] < endRow[0]) {
    const lastData = this.GetLastDataRow(startCol[0], endCol[0], endRow[0]);
    if (lastData >= 0 && lastData < endRow[0]) {
      endRow[0] = Math.max(startRow[0], lastData);
      shrunk[0] = true;
    }
    if (!stickyTopRow && startRow[0] < endRow[0]) {
      const cells = new ScHorizontalCellIterator(
        doc,
        this["nTab"],
        startCol[0],
        startRow[0],
        endCol[0],
        endRow[0],
      );
      const first: [number] = [startRow[0]];
      const next = cells.GetPos([0], first) ? first[0] : endRow[0];
      shrunk[0] ||= startRow[0] !== next;
      startRow[0] = next;
    }
  }
  return (
    startCol[0] !== endCol[0] ||
    (!columnsOnly && startRow[0] !== endRow[0]) ||
    !this.IsBlockEmpty(startCol[0], startRow[0], endCol[0], endRow[0])
  );
}

/** Allocates the original next key before taking ownership. @param this - Native sheet. @param format - Owned conditional format. @returns Assigned key. */
export function AddCondFormat(this: ScTable, format: ScConditionalFormat): number {
  const list = this.GetCondFormList();
  format.SetKey(list.getMaxKey() + 1);
  list.InsertNew(format);
  return format.GetKey();
}

/** Reports the native sheet visibility flag. @param this - Actual sheet. @returns Sheet visibility. */
export function IsVisible(this: ScTable): boolean {
  return this["bVisible"];
}

/** Changes visibility and invalidates the sheet stream when the flag changes. @param this - Actual sheet. @param visible - New visibility. @returns Nothing. */
export function SetVisible(this: ScTable, visible: boolean): void {
  if (this["bVisible"] !== visible) this.SetStreamValid(false);
  this["bVisible"] = visible;
}

/** Returns the original sheet color by value. @param this - Actual sheet. @returns Independent color. */
export function GetTabBgColor(this: ScTable): Color {
  return new Color(this["aTabBgColor"]);
}

/** Updates the original tab color and invalidates the sheet stream when it changes. @param this - Actual sheet. @param color - Tab color or automatic. @returns Nothing. */
export function SetTabBgColor(this: ScTable, color: Readonly<Color>): void {
  if (this["aTabBgColor"].equals(color)) return;
  this["aTabBgColor"] = new Color(color);
  this.SetStreamValid(false);
}

/** Borrows the ordered sheet areas for filter iteration. @param table - Native sheet. @returns Read-only area sequence. */
export function GetPrintRanges(table: ScTable): readonly ScRange[] {
  return table["aPrintRanges"];
}

/** Returns the original UInt16 count. @param this - Native sheet. @returns Area count. */
export function GetPrintRangeCount(this: ScTable): number {
  return this["aPrintRanges"].length;
}

/** Borrows the selected print area. @param this - Native sheet. @param index - Area index. @returns Area or undefined. */
export function GetPrintRange(this: ScTable, index: number): Readonly<ScRange> | undefined {
  return this["aPrintRanges"][index];
}

/** Tests whether the entire sheet is selected for printing. @param this - Native sheet. @returns Whole-sheet selection. */
export function IsPrintEntireSheet(this: ScTable): boolean {
  return this["bPrintEntireSheet"];
}

/** Copies the optional repeat interval on the original column axis. @param this - Native sheet. @returns Columns or undefined. */
export function GetRepeatColRange(this: ScTable): ScRange | undefined {
  return this["moRepeatColRange"] && new ScRange(this["moRepeatColRange"]);
}

/** Copies the optional repeat interval on the original row axis. @param this - Native sheet. @returns Rows or undefined. */
export function GetRepeatRowRange(this: ScTable): ScRange | undefined {
  return this["moRepeatRowRange"] && new ScRange(this["moRepeatRowRange"]);
}

/** Updates the original column title range and invalidates cached layout. @param this - Native sheet. @param range - Repeated columns, or undefined. @returns Nothing. */
export function SetRepeatColRange(this: ScTable, range?: ScRange): void {
  this["moRepeatColRange"] = range && new ScRange(range);
  this.SetStreamValid(false);
  this.InvalidatePageBreaks();
}

/** Updates the original row title range and invalidates cached layout. @param this - Native sheet. @param range - Repeated rows, or undefined. @returns Nothing. */
export function SetRepeatRowRange(this: ScTable, range?: ScRange): void {
  this["moRepeatRowRange"] = range && new ScRange(range);
  this.SetStreamValid(false);
  this.InvalidatePageBreaks();
}

/** Clears explicit and whole-sheet print selection. @param this - Native sheet. @returns Nothing. */
export function ClearPrintRanges(this: ScTable): void {
  this["aPrintRanges"].length = 0;
  this["bPrintEntireSheet"] = false;
  this.SetStreamValid(false);
  this.InvalidatePageBreaks();
}

/** Removes the sheet-local names that also designate print areas. @param this - Native sheet. @returns Nothing. */
export function ClearPrintNamedRanges(this: ScTable): void {
  const names = this.GetRangeName();
  for (const entry of names) if (entry.type & RangeDataType.PrintArea) names.erase(entry);
}

/** Enables the original exclusive whole-sheet print selection. @param this - Native sheet. @returns Nothing. */
export function SetPrintEntireSheet(this: ScTable): void {
  if (!this.IsPrintEntireSheet()) {
    this.ClearPrintRanges();
    this["bPrintEntireSheet"] = true;
  }
}

/** Appends an explicit print area within the native UInt16 limit. @param this - Native sheet. @param range - Print area. @returns Nothing. */
export function AddPrintRange(this: ScTable, range: ScRange): void {
  this["bPrintEntireSheet"] = false;
  if (this.GetPrintRangeCount() < 0xffff) this["aPrintRanges"].push(new ScRange(range));
  this.SetStreamValid(false);
  this.InvalidatePageBreaks();
}
/** Copies an original sheet's print data into its workbook snapshot entry. @param this - Native sheet. @param saver - Sheet snapshot. @returns Nothing. */
export function FillPrintSaver(this: ScTable, saver: ScPrintSaverTab): void {
  saver.SetAreas(
    this["aPrintRanges"].map(
      /** Copies each original range before replacing the stored print area collection. @param range - Original range. @returns Independent range copy. */ (
        range,
      ) => new ScRange(range),
    ),
    this.IsPrintEntireSheet(),
  );
  saver.SetRepeat(this.GetRepeatColRange(), this.GetRepeatRowRange());
}

/** Restores an original sheet's print data and clears page layout caches. @param this - Native sheet. @param saver - Sheet snapshot. @returns Nothing. */
export function RestorePrintRanges(this: ScTable, saver: ScPrintSaverTab): void {
  this["aPrintRanges"].length = 0;
  for (const range of saver.ranges) this["aPrintRanges"].push(new ScRange(range));
  this["bPrintEntireSheet"] = saver.entire;
  this.SetRepeatColRange(saver.columns);
  this.SetRepeatRowRange(saver.rows);
}

/** Applies native grouping, manual/force flags and extra-height semantics. @param context - Shared calculation. @param apply - Actual sheet height mutation. @param flags - Row flags. @param first - First row. @param last - Last row. @param api - Allow interactive single-row shrinking. @returns Whether geometry changed. */
export function SetOptimalHeightsToRows(
  context: RowHeightContext,
  apply: (first: number, last: number, height: number, api: boolean) => boolean,
  flags: ScBitMaskCompressedArray,
  first: number,
  last: number,
  api: boolean,
): boolean {
  let changed = false,
    start = 0,
    end = 0,
    previous = 0;
  const extra = context.getExtraHeight(),
    heights = context.getHeightArray();
  for (let row = first; row <= last;) {
    const region = flags.GetRangeData(row),
      stop = Math.min(last, region.mnRow2);
    const automatic = !(region.maValue & CRFlags.ManualSize);
    if (automatic || context.isForceAutoSize()) {
      if (extra) {
        if (automatic) flags.SetValue(row, stop, region.maValue | CRFlags.ManualSize);
      } else if (!automatic) flags.SetValue(row, stop, region.maValue & ~CRFlags.ManualSize);
      for (let inner = row; inner <= stop; inner++) {
        if (previous) {
          const run = heights.GetRangeData(inner);
          if (run.maValue + extra === previous) {
            end = Math.min(stop, run.mnRow2);
            inner = run.mnRow2;
          } else {
            changed = apply(start, end, previous, api) || changed;
            previous = 0;
          }
        }
        if (!previous) {
          previous = (heights.GetValue(inner) + extra) & 0xffff;
          start = inner;
          end = inner;
        }
      }
    } else {
      if (previous) changed = apply(start, end, previous, api) || changed;
      previous = 0;
    }
    row = stop + 1;
  }
  if (previous) changed = apply(start, end, previous, api) || changed;
  return changed;
}

/** Original table1 copy-reference traversal over allocated columns;drawing,names,printing and validation owners remain unrepresented. @param this - Actual native owner. @param context - Native context. @param undo - Undo document. @param includeDraw - Original default. @param updateNoteCaptionPos - Original default. @returns Nothing. */
export function UpdateReference(
  this: ScTable,
  context: RefUpdateContext,
  undo: ScDocument | null = null,
  includeDraw = true,
  updateNoteCaptionPos = true,
): void {
  void includeDraw;
  void updateNoteCaptionPos;
  const {
    meMode: mode,
    maRange: shifted,
    mnColDelta: dx,
    mnRowDelta: dy,
    mnTabDelta: dz,
  } = context;
  const copy = mode === UpdateRefMode.URM_COPY;
  if (!copy && mode !== UpdateRefMode.URM_MOVE && mode !== UpdateRefMode.URM_INSDEL)
    throw new Error("Unsupported table reference update mode");
  const doc = this.GetDoc(),
    tab = this["nTab"];
  this.GetRangeName().UpdateReference(context, tab);
  const first = copy ? Math.max(0, shifted.aStart.Col()) : 0;
  const last = Math.min(
    copy ? shifted.aEnd.Col() : doc.MaxCol(),
    this.GetAllocatedColumnsCount() - 1,
  );
  let updated = false;
  for (let col = first; col <= last; ++col)
    updated = (this["aCol"][col] as ScColumn).UpdateReference(context, undo) || updated;
  if (!copy && dy < 0) this.GetDefaultColumnData().DeleteRow(shifted.aStart.Row() + dy, -dy);

  if (shifted.aStart.Tab() <= tab && tab <= shifted.aEnd.Tab() && dz === 0) {
    let printChanged = false;
    for (const range of [
      ...this["aPrintRanges"],
      this["moRepeatColRange"],
      this["moRepeatRowRange"],
    ]) {
      if (!range) continue;
      const [result, left, top, , right, bottom] = ScRefUpdate.Update(
        doc,
        mode,
        shifted.aStart.Col(),
        shifted.aStart.Row(),
        tab,
        shifted.aEnd.Col(),
        shifted.aEnd.Row(),
        tab,
        dx,
        dy,
        0,
        range.aStart.Col(),
        range.aStart.Row(),
        tab,
        range.aEnd.Col(),
        range.aEnd.Row(),
        tab,
      );
      if (result === ScRefUpdateRes.UR_NOTHING) continue;
      range.aStart.Set(left, top, 0);
      range.aEnd.Set(right, bottom, 0);
      printChanged = true;
    }
    if (printChanged && this.GetPrintRangeCount() <= 1) this.InvalidatePageBreaks();
  }
  if (updated) this.SetStreamValid(false);
  this["mpCondFormatList"]?.UpdateReference(context);
  this["pTabProtection"]?.updateReference(context);
}

/** Original stream validity short circuit and lock/default ordering. @param this - Actual sheet. @param value - New state. @param ignoreLock - Resolved native argument. @returns Nothing. */
export function SetStreamValid(this: ScTable, value: boolean, ignoreLock = false): void {
  if (!this["bStreamValid"] && !value) return;
  if (ignoreLock || !this["rDocument"].IsStreamValidLocked()) this["bStreamValid"] = value;
}

/** Original table1.cxx connected-area expansion and shrinking. Uses the real uncached HasDataAt overload;native iterator hints only optimize lookup. @param this - Actual sheet. @param firstCol - Start column reference. @param firstRow - Start row reference. @param lastCol - End column reference. @param lastRow - End row reference. @param includeOld - Retain original bounds. @param onlyDown - Change only final row. @returns Nothing. */
export function GetDataArea(
  this: ScTable,
  firstCol: [number],
  firstRow: [number],
  lastCol: [number],
  lastRow: [number],
  includeOld: boolean,
  onlyDown: boolean,
): void {
  firstCol[0] = Math.min(firstCol[0], this["aCol"].length - 1);
  lastCol[0] = Math.min(lastCol[0], this["aCol"].length - 1);
  let left = false,
    right = false,
    top = false,
    bottom = false,
    changed: boolean;
  do {
    changed = false;
    if (!onlyDown) {
      let start = firstRow[0],
        end = lastRow[0];
      if (start > 0) --start;
      if (end < this["rDocument"].MaxRow()) ++end;
      if (
        lastCol[0] < this["aCol"].length - 1 &&
        !(this["aCol"][lastCol[0] + 1] as ScColumn).IsEmptyData(start, end)
      ) {
        ++lastCol[0];
        changed = true;
        right = true;
      }
      if (firstCol[0] > 0 && !(this["aCol"][firstCol[0] - 1] as ScColumn).IsEmptyData(start, end)) {
        --firstCol[0];
        changed = true;
        left = true;
      }
      if (firstRow[0] > 0) {
        let extend = false;
        for (let col = firstCol[0]; col <= lastCol[0] && !extend; col++)
          if ((this["aCol"][col] as ScColumn).HasDataAt(firstRow[0] - 1)) extend = true;
        if (extend) {
          --firstRow[0];
          changed = true;
          top = true;
        }
      }
    }
    if (lastRow[0] < this["rDocument"].MaxRow()) {
      let extend = false;
      for (let col = firstCol[0]; col <= lastCol[0] && !extend; col++)
        if ((this["aCol"][col] as ScColumn).HasDataAt(lastRow[0] + 1)) extend = true;
      if (extend) {
        ++lastRow[0];
        changed = true;
        bottom = true;
      }
    }
  } while (changed);
  if (!includeOld && !onlyDown) {
    if (!left)
      while (
        firstCol[0] < lastCol[0] &&
        firstCol[0] < this["aCol"].length - 1 &&
        (this["aCol"][firstCol[0]] as ScColumn).IsEmptyData(firstRow[0], lastRow[0])
      )
        ++firstCol[0];
    if (!right)
      while (
        lastCol[0] > 0 &&
        firstCol[0] < lastCol[0] &&
        (this["aCol"][lastCol[0]] as ScColumn).IsEmptyData(firstRow[0], lastRow[0])
      )
        --lastCol[0];
    if (!top && firstRow[0] < this["rDocument"].MaxRow() && firstRow[0] < lastRow[0]) {
      let shrink = true;
      do {
        for (let col = firstCol[0]; col <= lastCol[0] && shrink; col++)
          if ((this["aCol"][col] as ScColumn).HasDataAt(firstRow[0])) shrink = false;
        if (shrink) ++firstRow[0];
      } while (shrink && firstRow[0] < this["rDocument"].MaxRow() && firstRow[0] < lastRow[0]);
    }
  }
  if (!includeOld && !bottom && lastRow[0] > 0 && firstRow[0] < lastRow[0]) {
    const last = this.GetLastDataRow(firstCol[0], lastCol[0], lastRow[0]);
    if (last < lastRow[0]) lastRow[0] = Math.max(firstRow[0], last);
  }
}

/** Borrows the sheet's outline. @param this - Source sheet. @returns Allocated outline, if present. */
export function GetOutlineTable(this: ScTable): ScOutlineTable | undefined {
  return this["pOutlineTable"];
}

/** Allocates the original outline lazily. @param this - Source sheet. @returns Outline. */
export function StartOutlineTable(this: ScTable): ScOutlineTable {
  return (this["pOutlineTable"] ??= new ScOutlineTable());
}

/** Replaces or clears the canonical sheet outline. @param this - Source sheet. @param outline - Owned outline. @returns Nothing. */
export function SetOutlineTable(this: ScTable, outline?: ScOutlineTable): void {
  this["pOutlineTable"] = outline;
}

/** Calculates native standard attribute maxima with allocated row information;unsupported device layout retains imported geometry. @param this - Native sheet. @param context - Shared across selected sheets. @param first - First row. @param last - Last row. @param api - Source UI uses true. @returns Whether heights changed. */
export function SetOptimalHeight(
  this: ScTable,
  context: RowHeightContext,
  first: number,
  last: number,
  api: boolean,
): boolean {
  const patterns: { first: number; last: number; pattern: ScPatternAttr }[] = [];
  const start: [number] = [0],
    end: [number] = [0];
  for (let col = 0; col <= Math.min(this["aCol"].length, this["rDocument"].MaxCol()); col++)
    for (let row = first; row <= last;) {
      const pattern = this.GetColumnData(col).GetPatternRange(start, end, row) as ScPatternAttr;
      if (!context.measureCell && !supportsStandardRowHeight(pattern)) return false;
      patterns.push({ first: row, last: Math.min(last, end[0]), pattern });
      row = end[0] + 1;
    }
  const heights = context.getHeightArray();
  for (const run of patterns) {
    const height = lcl_GetAttribHeight(
      run.pattern,
      ATTR_FONT_HEIGHT,
      this.GetOptimalMinRowHeight(),
    );
    for (let row = run.first; row <= run.last;) {
      const old = heights.GetRangeData(row),
        stop = Math.min(run.last, old.mnRow2);
      if (height > old.maValue) heights.SetValue(row, stop, height);
      row = stop + 1;
    }
  }
  if (context.measureCell) {
    const doc = this.GetDoc();
    const tab = this["nTab"];
    const cells = new ScHorizontalCellIterator(doc, tab, 0, first, doc.MaxCol(), last);
    const col: [number] = [0];
    const row: [number] = [first];
    let cell;
    while ((cell = cells.GetNext(col, row))) {
      if (!context.isForceAutoSize() && this.GetRowFlagsRange(row[0]).maValue & CRFlags.ManualSize)
        continue;
      const address = new ScAddress(col[0], row[0], tab);
      const pattern = doc.GetPattern(address);
      if (!pattern) continue;
      const height = context.measureCell(address, cell, pattern);
      if (height > heights.GetValue(row[0])) heights.SetValue(row[0], Math.min(height, 0xffff));
    }
  }
  return SetOptimalHeightsToRows(
    context,
    /** Mutates actual sheet geometry. @param startRow - First. @param endRow - Last. @param height - Twips. @param fromApi - Shrink policy. @returns Changed. */
    (startRow, endRow, height, fromApi) =>
      this.SetRowHeightRange(startRow, endRow, height, context.getPPTY(), fromApi),
    this["pRowFlags"] as ScBitMaskCompressedArray,
    first,
    last,
    api,
  );
}

/** Original table1 cleanup visits only actual allocated columns. @param this - Native sheet. @returns Nothing. */
export function DeleteEmptyBroadcasters(this: ScTable): void {
  for (const column of this["aCol"]) column.DeleteEmptyBroadcasters();
}

/** Checks the native data-start sources used before asking to delete a sheet. @param table - Actual worksheet. @returns Whether cells, visible attributes or notes exist. */
export function HasDataStart(table: ScTable): boolean {
  for (const column of table["aCol"]) {
    if (!column.IsEmptyData() || GetFirstVisibleAttr(column["pAttrArray"])) return true;
  }
  const notes: NoteEntry[] = [];
  table.GetAllNoteEntries(notes);
  return notes.length > 0;
}

/** Restricts the original sheet area to actual stored cell contents. @param this - Native table. @param range - Mutable area bounded by the caller. @returns Whether data remains after trimming. */
export function GetDataAreaSubrange(this: ScTable, range: ScRange): boolean {
  const first = range.aStart;
  const last = range.aEnd;
  const limit = Math.min(last.Col(), this.GetAllocatedColumnsCount() - 1);
  let firstCol = -1,
    lastCol = -1,
    firstRow = last.Row(),
    lastRow = first.Row();
  for (let col = first.Col(); col <= limit; col++) {
    const start: [number] = [first.Row()],
      end: [number] = [last.Row()];
    if (!this.FetchColumn(col)?.TrimEmptyBlocks(start, end)) continue;
    if (firstCol < 0) firstCol = col;
    lastCol = col;
    firstRow = Math.min(firstRow, start[0]);
    lastRow = Math.max(lastRow, end[0]);
  }
  if (firstCol < 0) return false;
  first.Set(firstCol, firstRow, first.Tab());
  last.Set(lastCol, lastRow, last.Tab());
  return true;
}
