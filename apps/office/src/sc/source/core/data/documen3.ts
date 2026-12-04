/** @fileoverview Original documen3.cxx document grammar projection and copy-reference traversal;with exact range-name lookup. */
import { UpdateRefAreaLinks } from "./documen8.arealink";
import { Color, COL_AUTO } from "../../../../tools/inc/color";
import { ScAddress, ScRange } from "../../../inc/address";
import type { ScUserList } from "../../../inc/userlist";
import type { ScRangeList } from "../../../inc/rangelst";
import type { ScRangeData } from "../tool/rangenam";
import type { ScDocument } from "../../../inc/document";
import type { ScTableProtection } from "./tabprotection";
import { FillSimple as FillTableSimple } from "./table4";
import { FillAuto as FillTableAuto } from "./table4.fill-auto";
import { FillSeries as FillTableSeries } from "./table4.fill-series";
import type { RefUpdateContext } from "../../../inc/refupdatecontext";
import {
  CellType,
  FillCmd,
  FillDir,
  type FillSeriesOptions,
  ScLinkMode,
  type ScScenarioFlags,
  UpdateRefMode,
} from "../../../inc/global";
import { FormulaGrammar, type AddressConvention } from "../../../../formula/inc/grammar";
import { OUString, type OUStringConstReference } from "../../../../sal/inc/rtl/ustring";
import { OUStringBuffer } from "../../../../sal/inc/rtl/ustrbuf";
import { ScMF, type ScMergeAttr, type ScMergeFlagAttr } from "../../../inc/attrib";
import {
  ATTR_HOR_JUSTIFY,
  ATTR_MERGE,
  ATTR_MERGE_FLAG,
  ATTR_VER_JUSTIFY,
  ATTR_VALIDDATA,
} from "../../../inc/scitems";
import { ScCellValue } from "../../../inc/cellvalue";
import { ScCellFormat } from "../tool/cellform";
import { GetMergeFlags } from "./document10";
import { SvxHorJustifyItem, SvxVerJustifyItem } from "../../../../editeng/inc/justifyitem";
import { SvxCellHorJustify, SvxCellVerJustify } from "../../../../editeng/inc/svxenum";
import type { ScMarkData } from "../../../inc/markdata";
import type { ScPatternStyleReference } from "../../../inc/patattr";
import { GetCollator } from "../tool/queryentry";
import { GetDataEntries as GetColumnDataEntries, HasStringCells } from "./column3.entries";
import type { SfxUInt32Item } from "../../../../svl/inc/intitem";
import type { ScValidationData, ScValidationListEntry } from "./validat";
import { TableValidationVisibility } from "./validat.list";
import { text } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { GetString as GetEditString } from "../tool/editutil";
import { ScHorizontalCellIterator } from "./dociter";

/** Reads the document-owned rule through the effective cell pattern. @param doc - Workbook. @param pos - Cursor. @returns Borrowed rule. */
export function GetCellValidation(doc: ScDocument, pos: ScAddress): ScValidationData | undefined {
  const item = doc.GetPattern(pos)?.GetItem(ATTR_VALIDDATA) as SfxUInt32Item | undefined;
  return doc.GetValidationEntry(item?.GetValue() ?? 0);
}

/** Collects the typed validation entries at the original cursor. @param this - Workbook. @param pos - Validated cell. @returns Validation entries. */
export function GetValidationDataEntries(
  this: ScDocument,
  pos: ScAddress,
): ScValidationListEntry[] {
  return GetValidationEntries(this, pos) ?? [];
}

/** Reads a produced native list, including an empty list, distinct from no list. @param doc - Workbook. @param pos - Cursor position. @returns Produced list or absence. */
function GetValidationEntries(
  doc: ScDocument,
  pos: ScAddress,
): ScValidationListEntry[] | undefined {
  const entries: ScValidationListEntry[] = [];
  const rule = GetCellValidation(doc, pos);
  if (!rule?.FillSelectionList(entries, pos)) return undefined;
  if (rule.GetListType() === TableValidationVisibility.SortedAscending) {
    const numbers = new Set<number>();
    const strings = new Set<string>();
    const distinct: ScValidationListEntry[] = [];
    for (const entry of entries) {
      if (entry.value === undefined) {
        if (strings.has(entry.input)) continue;
        strings.add(entry.input);
      } else {
        if (numbers.has(entry.value)) continue;
        numbers.add(entry.value);
      }
      distinct.push(entry);
    }
    const collator = GetCollator(false);
    return distinct.sort(
      /** Orders numbers before case-sensitive text. @param left - First value. @param right - Second value. @returns Comparator result. */
      (left, right) =>
        left.value === undefined
          ? right.value === undefined
            ? collator.compare(left.input, right.input)
            : 1
          : right.value === undefined
            ? -1
            : left.value - right.value,
    );
  }
  return entries;
}

/** Tests native selection-list availability from validation or whole-column text. @param this - Workbook. @param pos - Cursor cell. @returns Whether selection data is available. */
export function HasSelectionData(this: ScDocument, pos: ScAddress): boolean {
  if (GetCellValidation(this, pos)?.HasSelectionList()) return true;
  const column = this.FetchTable(pos.Tab())?.FetchColumn(pos.Col());
  return column ? HasStringCells(column) : false;
}

/** Returns either native validation results or the original column text candidates. @param this - Workbook. @param pos - Cursor cell. @param validation - Consult the cell validation first. @returns Native selection entries. */
export function GetDataEntries(
  this: ScDocument,
  pos: ScAddress,
  validation = false,
): ScValidationListEntry[] {
  const entries = validation ? GetValidationEntries(this, pos) : undefined;
  if (entries) return entries;
  const column = this.FetchTable(pos.Tab())?.FetchColumn(pos.Col());
  return column
    ? GetColumnDataEntries(column, pos.Row()).map(
        /** Projects one textual value into the native typed list. @param input - Source text. @returns Entry. */
        (input) => ({ input }),
      )
    : [];
}

/** Sets the document's scenario marker on an existing sheet. @param this - Workbook. @param tab - Sheet index. @param scenario - Original marker. @returns Nothing. */
export function SetScenario(this: ScDocument, tab: number, scenario: boolean): void {
  this.FetchTable(tab)?.SetScenario(scenario);
}

/** Reports whether a sheet owns a scenario. @param this - Workbook. @param tab - Sheet index. @returns Scenario state. */
export function IsScenario(this: ScDocument, tab: number): boolean {
  return this.FetchTable(tab)?.IsScenario() ?? false;
}

/** Assigns scenario values through the original document boundary. @param this - Workbook. @param tab - Scenario sheet. @param comment - Description. @param color - Border color. @param flags - Native option bits. @returns Nothing. */
export function SetScenarioData(
  this: ScDocument,
  tab: number,
  comment: string,
  color: Color,
  flags: ScScenarioFlags,
): void {
  const table = this.FetchTable(tab);
  if (table?.IsScenario()) table.SetScenarioData(comment, color, flags);
}

/** Assigns the original active flag on an existing sheet. @param this - Workbook. @param tab - Sheet index. @param active - Active scenario. @returns Nothing. */
export function SetActiveScenario(this: ScDocument, tab: number, active: boolean): void {
  this.FetchTable(tab)?.SetActiveScenario(active);
}

/** Applies a named style across the original selected workbook sheets. @param this - Actual workbook. @param style - Native cell style. @param marks - Actual selection. @returns Nothing. */
export function ApplySelectionStyle(
  this: ScDocument,
  style: ScPatternStyleReference,
  marks: ScMarkData,
): void {
  const simple = marks.IsMarked() && !marks.IsMultiMarked();
  const area = simple ? marks.GetMarkArea() : undefined;
  for (const tab of marks) {
    if (tab >= this.GetTableCount()) break;
    if (area) {
      this.ApplyStyleAreaTab(
        area.aStart.Col(),
        area.aStart.Row(),
        area.aEnd.Col(),
        area.aEnd.Row(),
        tab,
        style,
      );
    } else this.FetchTable(tab)?.ApplySelectionStyle(style, marks);
  }
}

/** Reads the common source style across both native mark representations, including filtered rows. @param this - Workbook. @param marks - Actual selection. @returns Uniform style or null. */
export function GetSelectionStyle(
  this: ScDocument,
  marks: ScMarkData,
): ScPatternStyleReference | null {
  const count = this.GetTableCount();
  let style: ScPatternStyleReference | undefined;
  if (marks.IsMultiMarked()) {
    for (const tab of marks) {
      if (tab >= count) break;
      const next = this.FetchTable(tab)?.GetSelectionStyle(marks);
      if (next === undefined) continue;
      if (!next || (style && style !== next)) return null;
      style = next;
    }
  }
  if (marks.IsMarked()) {
    const { aStart, aEnd } = marks.GetMarkArea();
    for (let tab = aStart.Tab(); tab <= aEnd.Tab() && tab < count; tab++) {
      if (!marks.GetTableSelect(tab)) continue;
      const next = this.FetchTable(tab)?.GetAreaStyle(
        aStart.Col(),
        aStart.Row(),
        aEnd.Col(),
        aEnd.Row(),
      );
      if (next === undefined) continue;
      if (!next || (style && style !== next)) return null;
      style = next;
    }
  }
  return style ?? null;
}

/** Applies the source merge-and-center format to the origin cell. @param document - Actual workbook. @param anchor - Merge origin. @returns Nothing. */
export function ApplyMergeAlignment(document: ScDocument, anchor: ScAddress): void {
  const horizontal = new SvxHorJustifyItem(SvxCellHorJustify.Center, ATTR_HOR_JUSTIFY);
  const vertical = new SvxVerJustifyItem(SvxCellVerJustify.Center, ATTR_VER_JUSTIFY);
  try {
    document.ApplyAttr(anchor.Col(), anchor.Row(), anchor.Tab(), horizontal);
    document.ApplyAttr(anchor.Col(), anchor.Row(), anchor.Tab(), vertical);
  } finally {
    horizontal.Dispose();
    vertical.Dispose();
  }
}

/** Resolves the native display string after interpreting a formula with an inherited format. @param document - Actual workbook. @param position - Source cell. @returns Owned cell display string. */
function GetString(document: ScDocument, position: ScAddress): OUString {
  const cell = document.GetRefCellValue(position);
  if (cell.isEmpty()) return new OUString();
  cell.getFormula()?.GetErrCode();
  const context = document.GetNonThreadedContext();
  const format = document.GetPattern(position)?.GetNumberFormat(context) ?? 0;
  return ScCellFormat.GetString(cell, format, [null], context, document);
}

/** Joins displayed cell contents in source row order and preserves the first rich-text cell when the anchor is empty. @param this - Actual workbook. @param startCol - First column. @param startRow - First row. @param endCol - Last column. @param endRow - Last row. @param tab - Source sheet. @returns Nothing. */
export function DoMergeContents(
  this: ScDocument,
  startCol: number,
  startRow: number,
  endCol: number,
  endRow: number,
  tab: number,
): void {
  const anchor = new ScAddress(startCol, startRow, tab),
    total = new OUStringBuffer(),
    empty = new OUString();
  let rich = new ScCellValue();
  try {
    for (let row = startRow; row <= endRow; row++) {
      for (let col = startCol; col <= endCol; col++) {
        const position = new ScAddress(col, row, tab);
        const value = GetString(this, position);
        try {
          if (value.getLength()) {
            if (total.getLength()) total.appendUtf32(0x20);
            total.append(value);
            if (rich.isEmpty() && this.GetCellType(position) === CellType.CELLTYPE_EDIT)
              rich = new ScCellValue(this.GetRefCellValue(position));
          }
        } finally {
          value.dispose();
        }
        if (col !== startCol || row !== startRow) this.SetString(position, empty);
      }
    }
    const anchorText = GetString(this, anchor);
    const replace = rich.isEmpty() || anchorText.getLength() !== 0;
    anchorText.dispose();
    if (replace) {
      const value = total.makeStringAndClear();
      try {
        this.SetString(anchor, value);
      } finally {
        value.dispose();
      }
    } else rich.release(this, anchor);
  } finally {
    rich.clear();
    empty.dispose();
    total.dispose();
  }
}

/** Clears covered contents using the original string setter and leaves the anchor alone. @param this - Actual workbook. @param startCol - First column. @param startRow - First row. @param endCol - Last column. @param endRow - Last row. @param tab - Source sheet. @returns Nothing. */
export function DoEmptyBlock(
  this: ScDocument,
  startCol: number,
  startRow: number,
  endCol: number,
  endRow: number,
  tab: number,
): void {
  const empty = new OUString();
  try {
    for (let row = startRow; row <= endRow; row++)
      for (let col = startCol; col <= endCol; col++)
        if (col !== startCol || row !== startRow) this.SetString(col, row, tab, empty);
  } finally {
    empty.dispose();
  }
}

/** Applies the original merge span and coverage to the actual sheet. @param this - Actual workbook. @param startCol - First column. @param startRow - First row. @param endCol - Last column. @param endRow - Last row. @param tab - Source sheet. @returns Nothing. */
export function DoMerge(
  this: ScDocument,
  startCol: number,
  startRow: number,
  endCol: number,
  endRow: number,
  tab: number,
): void {
  this.FetchTable(tab)?.SetMergedCells(startCol, startRow, endCol, endRow);
}

/** Clears the native overlap flags and restores the pool's span default. @param this - Actual workbook. @param col - Anchor column. @param row - Anchor row. @param tab - Sheet. @returns Nothing. */
export function RemoveMerge(this: ScDocument, col: number, row: number, tab: number): void {
  const attr = this.GetPattern(new ScAddress(col, row, tab))?.GetItem(ATTR_MERGE) as
    ScMergeAttr | undefined;
  const defaultItem = this.GetPool()?.GetUserOrPoolDefaultItem(ATTR_MERGE);
  if (!attr?.IsMerged() || !defaultItem) return;
  this.RemoveFlagsTab(
    col,
    row,
    col + attr.GetColMerge() - 1,
    row + attr.GetRowMerge() - 1,
    tab,
    ScMF.Hor | ScMF.Ver,
  );
  this.ApplyAttr(col, row, tab, defaultItem);
}

/** Resolves the merge anchor by walking horizontal flags followed by vertical flag runs. @param this - Document. @param col - Column. @param row - Row. @param tab - Sheet. @returns Anchor coordinates. */
export function SkipOverlapped(
  this: ScDocument,
  col: number,
  row: number,
  tab: number,
): [number, number] {
  while (GetMergeFlags.call(this, col, row, tab)?.IsHorOverlapped()) --col;
  const column = this.FetchTable(tab)?.FetchColumn(col);
  const first: [number] = [row],
    last: [number] = [row];
  while (column && row >= 0) {
    const pattern = column.GetPatternRange(first, last, row);
    if (!(pattern?.GetItem(ATTR_MERGE_FLAG) as ScMergeFlagAttr | undefined)?.IsVerOverlapped())
      break;
    row = first[0] - 1;
  }
  return [col, row];
}
/** Returns the native sheet color with the original missing-sheet default. @param this - Workbook. @param tab - Sheet index. @returns Tab color. */
export function GetTabBgColor(this: ScDocument, tab: number): Color {
  return this.FetchTable(tab)?.GetTabBgColor() ?? new Color(COL_AUTO);
}

/** Dispatches tab color to its sheet. @param this - Workbook. @param tab - Sheet index. @param color - Tab color. @returns Nothing. */
export function SetTabBgColor(this: ScDocument, tab: number, color: Readonly<Color>): void {
  this.FetchTable(tab)?.SetTabBgColor(color);
}

/** Checks whether the sheet has the original automatic color. @param this - Workbook. @param tab - Sheet index. @returns Whether the tab uses the default. */
export function IsDefaultTabBgColor(this: ScDocument, tab: number): boolean {
  return this.GetTabBgColor(tab).equals(COL_AUTO);
}

/** Original document grammar-to-reference-convention projection. @param this - Actual document owner. @returns Stored grammar's reference convention. */
export function GetAddressConvention(this: ScDocument): AddressConvention {
  return FormulaGrammar.extractRefConvention(this.GetGrammar()) as AddressConvention;
}
/** Resolves an exact local name before consulting the global scope. @param this - Workbook. @param block - Selected block. @returns Definition and its scope. */
export function GetRangeAtBlock(
  this: ScDocument,
  block: ScRange,
): { readonly data: ScRangeData; readonly sheetLocal: boolean } | undefined {
  if (block.aStart.Tab() === block.aEnd.Tab()) {
    const data = this.GetRangeName(block.aStart.Tab())?.findByRange(block);
    if (data) return { data, sheetLocal: true };
  }
  const data = this.GetRangeName()?.findByRange(block);
  return data && { data, sheetLocal: false };
}
/** Original valid-range check, metadata update order and sparse sheet traversal. @param this - Actual native owner. @param context - Native context. @param undo - Optional actual undo document. @param includeDraw - Original default true. @param updateNoteCaptionPos - Original default true. @returns Nothing. */
export function UpdateReference(
  this: ScDocument,
  context: RefUpdateContext,
  undo: ScDocument | null = null,
  includeDraw = true,
  updateNoteCaptionPos = true,
): void {
  const {
    meMode: mode,
    maRange: shifted,
    mnColDelta: dx,
    mnRowDelta: dy,
    mnTabDelta: dz,
  } = context;
  const shift = mode === UpdateRefMode.URM_INSDEL;
  const virtualStrip =
    shift &&
    ((dx < 0 &&
      shifted.aStart.Col() === this.GetMaxColCount() &&
      shifted.aEnd.Col() === this.GetMaxColCount()) ||
      (dy < 0 &&
        shifted.aStart.Row() === this.GetMaxRowCount() &&
        shifted.aEnd.Row() === this.GetMaxRowCount()));
  if (!this.GetSheetLimits().ValidRange(shifted) && !virtualStrip) return;
  const copy = mode === UpdateRefMode.URM_COPY;
  if (!copy && !shift && mode !== UpdateRefMode.URM_MOVE)
    throw new Error("Unsupported document reference update mode");
  const first = copy ? shifted.aStart.Tab() : 0;
  const last = Math.min(
    copy ? shifted.aEnd.Tab() : this.GetTableCount() - 1,
    this.GetTableCount() - 1,
  );
  if (!copy) {
    this.GetColNameRanges().UpdateReference(mode, this, shifted, dx, dy, dz);
    this.GetRowNameRanges().UpdateReference(mode, this, shifted, dx, dy, dz);
    this.GetDBCollection().UpdateReference(context);
    this.GetRangeName()?.UpdateReference(context);
    UpdateRefAreaLinks(this, context);
    this.GetValidationList()?.UpdateReference(context);
    this.GetDetOpList()?.UpdateReference(this, mode, shifted, dx, dy, dz);
  }
  for (let tab = first; tab <= last; ++tab)
    this.FetchTable(tab)?.UpdateReference(context, undo, includeDraw, updateNoteCaptionPos);
}

import { SfxBroadcaster } from "../../../../svl/source/notify/SfxBroadcaster";
import type { SfxListener } from "../../../../svl/source/notify/lstner";
/** Original lazy UNO broadcaster creation and actual registration. @param this - Actual document. @param listener - Native listener. @returns Nothing. */
export function AddUnoObject(this: ScDocument, listener: SfxListener): void {
  if (this["pUnoBroadcaster"] === null) this["pUnoBroadcaster"] = new SfxBroadcaster();
  listener.StartListening(this["pUnoBroadcaster"]);
}
/** Original serial/no-active-BroadcastUno removal. Active finalizer/broadcast waiting remains outside the admitted owner domain. @param this - Actual document. @param listener - Native listener. @returns Nothing. */
export function RemoveUnoObject(this: ScDocument, listener: SfxListener): void {
  if (this["pUnoBroadcaster"] !== null) listener.EndListening(this["pUnoBroadcaster"]);
}
/** Original document language scalar field reads. @param this - Actual document. @param latin - Latin output. @param cjk - CJK output. @param ctl - CTL output. @returns Nothing. */
export function GetLanguage(this: ScDocument, latin: [number], cjk: [number], ctl: [number]): void {
  latin[0] = this["languageFields"].eLanguage;
  cjk[0] = this["languageFields"].eCjkLanguage;
  ctl[0] = this["languageFields"].eCtlLanguage;
}

/** Queries original unlocked ranges on one sheet. @param this - Workbook. @param ranges - Output owner. @param tab - Sheet. @returns Nothing. */
export function GetUnprotectedCells(this: ScDocument, ranges: ScRangeList, tab: number): void {
  this.FetchTable(tab)?.GetUnprotectedCells(ranges);
}

/** Tests whether the given tab is protected. @param this - Workbook. @param tab - Sheet index. @returns Protection state. */
export function IsTabProtected(this: ScDocument, tab: number): boolean {
  return this.FetchTable(tab)?.IsProtected() ?? false;
}

/** Gets protection from the native sheet. @param this - Workbook. @param tab - Sheet index. @returns Borrowed protection. */
export function GetTabProtection(
  this: ScDocument,
  tab: number,
): Readonly<ScTableProtection> | undefined {
  return this.FetchTable(tab)?.GetProtection();
}

/** Passes protection to the native sheet. @param this - Workbook. @param tab - Sheet index. @param protection - State to copy or clear. @returns Nothing. */
export function SetTabProtection(
  this: ScDocument,
  tab: number,
  protection?: ScTableProtection,
): void {
  this.FetchTable(tab)?.SetProtection(protection);
}

/** Reports the native linked state of a sheet. @param this - Workbook. @param tab - Native sheet index. @returns Whether linked. */
export function IsLinked(this: ScDocument, tab: number): boolean {
  return this.FetchTable(tab)?.IsLinked() ?? false;
}

/** Queries the original sheet link mode. @param this - Workbook. @param tab - Native sheet index. @returns Link mode or none. */
export function GetLinkMode(this: ScDocument, tab: number): ScLinkMode {
  return this.FetchTable(tab)?.GetLinkMode() ?? ScLinkMode.NONE;
}

/** Copies the external file URL. @param this - Workbook. @param tab - Native sheet index. @returns Owned URL. */
export function GetLinkDoc(this: ScDocument, tab: number): OUString {
  const table = this.FetchTable(tab);
  return table ? new OUString(table.GetLinkDoc()) : new OUString();
}

/** Copies the external file filter name. @param this - Workbook. @param tab - Native sheet index. @returns Owned filter name. */
export function GetLinkFlt(this: ScDocument, tab: number): OUString {
  const table = this.FetchTable(tab);
  return table ? new OUString(table.GetLinkFlt()) : new OUString();
}

/** Copies the external file filter options. @param this - Workbook. @param tab - Native sheet index. @returns Owned options. */
export function GetLinkOpt(this: ScDocument, tab: number): OUString {
  const table = this.FetchTable(tab);
  return table ? new OUString(table.GetLinkOpt()) : new OUString();
}

/** Copies the name of the external sheet. @param this - Workbook. @param tab - Native sheet index. @returns Owned source name. */
export function GetLinkTab(this: ScDocument, tab: number): OUString {
  const table = this.FetchTable(tab);
  return table ? new OUString(table.GetLinkTab()) : new OUString();
}

/** Returns the original refresh delay. @param this - Workbook. @param tab - Native sheet index. @returns Seconds. */
export function GetLinkRefreshDelay(this: ScDocument, tab: number): number {
  return this.FetchTable(tab)?.GetLinkRefreshDelay() ?? 0;
}

/** Sets link values on the canonical sheet. @param this - Workbook. @param sheet - Actual sheet index. @param mode - Native link mode. @param doc - File URL. @param filter - Native filter. @param options - Filter options. @param tab - Source sheet name. @param delay - Refresh seconds. @returns Nothing. */
export function SetLink(
  this: ScDocument,
  sheet: number,
  mode: ScLinkMode,
  doc: OUStringConstReference,
  filter: OUStringConstReference,
  options: OUStringConstReference,
  tab: OUStringConstReference,
  delay: number,
): void {
  this.FetchTable(sheet)?.SetLink(mode, doc, filter, options, tab, delay);
}

/** Dispatches automatic grouping to the source sheet. @param this - Workbook document. @param range - Source worksheet bounds. @returns Nothing. */
export function DoAutoOutline(this: ScDocument, range: ScRange): void {
  this.FetchTable(range.aStart.Tab())?.DoAutoOutline(range);
}

/** Original formula candidate categories in the native typed-set sort order. */
export enum ScFormulaEntryType {
  Recent = 1,
  Function,
  Name,
  DbName,
  Header,
}

/** Original workbook name participating in formula completion. */
export interface ScFormulaEntry {
  readonly name: string;
  readonly type: ScFormulaEntryType;
}

/** Reads textual cells in the original labeled header rectangle. @param doc - Workbook owner. @param range - Header range. @param names - Current header candidates. @returns Nothing. */
function CollectHeaderLabels(doc: ScDocument, range: ScRange, names: Set<string>): void {
  const { aStart: first, aEnd: last } = range;
  const col: [number] = [0],
    row: [number] = [0];
  for (let tab = first.Tab(); tab <= last.Tab() && tab < doc.GetTableCount(); tab++) {
    if (!doc.FetchTable(tab)) continue;
    const iterator = new ScHorizontalCellIterator(
      doc,
      tab,
      first.Col(),
      first.Row(),
      last.Col(),
      last.Row(),
    );
    for (let cell = iterator.GetNext(col, row); cell; cell = iterator.GetNext(col, row)) {
      if (!cell.hasString()) continue;
      const shared = cell.getSharedString() ?? cell.getFormula()?.GetString();
      if (shared) {
        names.add(text(shared.getString()));
        continue;
      }
      const edit = cell.getEditText();
      if (!edit) continue;
      const value = GetEditString(edit, doc);
      try {
        names.add(text(value));
      } finally {
        value.dispose();
      }
    }
  }
}

/** Collects original workbook-scoped range names, database names, and row or column labels. @param this - Workbook. @returns Formula entries. */
export function GetFormulaEntries(this: ScDocument): ScFormulaEntry[] {
  const entries: ScFormulaEntry[] = [];
  for (const named of this.GetRangeName() ?? [])
    entries.push({ name: named.name, type: ScFormulaEntryType.Name });
  for (const named of this.GetDBCollection().getNamedDBs())
    entries.push({ name: named.GetName(), type: ScFormulaEntryType.DbName });
  const labels = new Set<string>();
  for (const ranges of [this.GetColNameRanges(), this.GetRowNameRanges()])
    for (let i = 0; i < ranges.size(); i++)
      CollectHeaderLabels(this, ranges.at(i).GetRange(0), labels);
  for (const name of labels) entries.push({ name, type: ScFormulaEntryType.Header });
  return entries;
}

/** Sets the initial number in the active source corner when supplied. @param doc - Workbook. @param area - Original fill block or captured source. @param options - Direction and start value. @returns Nothing. */
export function SetFillStart(doc: ScDocument, area: ScRange, options: FillSeriesOptions): void {
  if (options.start === Number.MAX_VALUE) return;
  doc.SetValue(
    new ScAddress(
      options.direction === FillDir.FILL_TO_LEFT ? area.aEnd.Col() : area.aStart.Col(),
      options.direction === FillDir.FILL_TO_TOP ? area.aEnd.Row() : area.aStart.Row(),
      area.aStart.Tab(),
    ),
    options.start,
  );
}

/** Fills the marked sheets with the native Fill command. @param this - Workbook. @param source - Source edge strip. @param marks - Selected sheets and original mark area. @param count - Extent outside source. @param direction - Native direction. @param series - Sequence options if present. @param lists - Active application sort lists. @returns Nothing. */
export function Fill(
  this: ScDocument,
  source: ScRange,
  marks: ScMarkData,
  count: number,
  direction: FillDir,
  series?: FillSeriesOptions,
  lists?: ScUserList,
): void {
  const range = new ScRange(source);
  const edge = new ScRange(source);
  switch (direction) {
    case FillDir.FILL_TO_BOTTOM:
      edge.aEnd.SetRow(edge.aStart.Row());
      range.aStart.IncRow(1);
      range.aEnd.IncRow(count);
      break;
    case FillDir.FILL_TO_RIGHT:
      edge.aEnd.SetCol(edge.aStart.Col());
      range.aStart.IncCol(1);
      range.aEnd.IncCol(count);
      break;
    case FillDir.FILL_TO_TOP:
      edge.aStart.SetRow(edge.aEnd.Row());
      range.aStart.IncRow(-count);
      range.aEnd.IncRow(-1);
      break;
    case FillDir.FILL_TO_LEFT:
      edge.aStart.SetCol(edge.aEnd.Col());
      range.aStart.IncCol(-count);
      range.aEnd.IncCol(-1);
      break;
  }

  const marked = marks.GetMarkArea();
  for (const tab of marks) {
    if (tab >= this.GetTableCount()) break;
    const table = this.FetchTable(tab);
    if (!table) continue;
    if (series?.command === FillCmd.FILL_AUTO)
      FillTableAuto(table, tab, source, count, direction, lists);
    else if (series && series.command !== FillCmd.FILL_SIMPLE)
      FillTableSeries(table, tab, source, count, series);
    else if (range.aStart.Col() <= range.aEnd.Col() && range.aStart.Row() <= range.aEnd.Row())
      FillTableSimple(table, tab, edge, range, direction);
    this.RefreshAutoFilter(
      marked.aStart.Col(),
      marked.aStart.Row(),
      marked.aEnd.Col(),
      marked.aEnd.Row(),
      tab,
    );
  }
}
