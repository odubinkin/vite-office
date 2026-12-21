/** @fileoverview Native named and anonymous Calc database range data and ownership. */
import { STR_DB_GLOBAL_NONAME } from "../../../inc/globalnames";
import { STR_DB_LOCAL_NONAME } from "../../../inc/globalnames";
import { ScRange, type ScAddress } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { GetCollator } from "./queryentry";
import { ScQueryParam } from "./queryparam";
import { ScSortParam } from "../data/sortparam";
import { ScSubTotalParam } from "../data/subtotalparam";
import type { RefUpdateContext } from "../../../inc/refupdatecontext";
import { ScRefUpdate, ScRefUpdateRes } from "../inc/refupdat";

/** Native scope discriminator for the three distinct database range containers. */
export enum ScDBRangeType {
  GlobalNamed,
  GlobalAnonymous,
  SheetAnonymous,
}

/** Original cursor lookup distinguishes the whole area and its top-left cell. */
export enum ScDBDataPortion {
  AREA,
  TOP_LEFT,
}

/** Owns a database range, the source flags and the native query descriptor. */
export class ScDBData {
  private readonly aUpper: string;
  private readonly area: ScRange;
  private query = new ScQueryParam();
  private readonly sort = new ScSortParam();
  private readonly subtotal = new ScSubTotalParam();
  private advancedSource: ScRange | null = null;
  private nIndex = 0;
  private bAutoFilter = false;
  private bKeepFmt = false;
  private bDoSize = false;
  private bStripData = false;
  private bDBSelection = false;
  private bModified = false;

  /** Creates the original range with its orientation and header flags. @param name - Database name. @param range - Area. @param byRow - Row-oriented data. @param hasHeader - Header flag. @param hasTotals - Totals flag. @returns The initialized ScDBData instance. */
  constructor(
    private readonly name: string,
    range: ScRange,
    private byRow = true,
    private hasHeader = true,
    private hasTotals = false,
  ) {
    this.aUpper = name.toUpperCase();
    this.area = new ScRange(range);
    this.area.SetTab(range.aStart.Tab());
  }

  /** Publishes the database range name. @returns Original name. */
  GetName(): string {
    return this.name;
  }

  /** Publishes the original lookup key. @returns Uppercase name. */
  GetUpperName(): string {
    return this.aUpper;
  }

  /** Indicates whether the native database range reference changed. @returns Modification state. */
  IsModified(): boolean {
    return this.bModified;
  }

  /** Tracks the effect of a reference update on the original database range. @param modified - Native reference-update result. @returns Nothing. */
  SetModified(modified: boolean): void {
    this.bModified = modified;
  }

  /** Writes the owned area into the requested range. @param output - Optional destination. @returns The copied range. */
  GetArea(output = new ScRange()): ScRange {
    return output.assign(this.area);
  }

  /** Copies the live source descriptors and index into a detached database definition. @param name - Optional replacement name for a copied sheet range. @returns Owned copy. */
  Clone(name = this.name): ScDBData {
    const result = new ScDBData(name, this.area, this.byRow, this.hasHeader, this.hasTotals);
    result.query = this.query.Clone();
    result.sort.assign(this.sort);
    result.subtotal.assign(this.subtotal);
    result.SetAdvancedQuerySource(this.advancedSource);
    result.nIndex = this.nIndex;
    result.bAutoFilter = this.bAutoFilter;
    result.bKeepFmt = this.bKeepFmt;
    result.bDoSize = this.bDoSize;
    result.bStripData = this.bStripData;
    result.bDBSelection = this.bDBSelection;
    result.bModified = this.bModified;
    return result;
  }

  /** Moves the area and shifts the absolute descriptor fields that still fit the new area. @param range - Replacement area. @param updateCol - Native filter field edit boundary. @returns Nothing. */
  MoveTo(range: ScRange, updateCol = -1): void {
    const columns = range.aStart.Col() - this.area.aStart.Col();
    const rows = range.aStart.Row() - this.area.aStart.Row();
    const lastColumn = range.aEnd.Col();
    const endDelta = lastColumn - this.area.aEnd.Col();
    const sortLast = this.byRow ? lastColumn : range.aEnd.Row();
    for (const key of this.sort.maKeyState) {
      key.nField += this.byRow ? columns : rows;
      if (key.nField > sortLast) {
        key.nField = 0;
        key.bDoSort = false;
      }
    }
    const remapped = this.query.entries.flatMap(
      /** Shifts the active filter criteria. @param entry - Filter criterion. @returns Criteria that stay in bounds. */ (
        entry,
      ) => {
        let nField = entry.nField + columns;
        if (updateCol !== -1) {
          updateCol += columns;
          if (nField >= updateCol) nField += endDelta;
          else if (nField >= updateCol + endDelta) return [];
        }
        return nField <= lastColumn ? [{ ...entry, nField }] : [];
      },
    );
    this.query.entries.splice(0, this.query.entries.length, ...remapped);
    for (const group of this.subtotal.aGroups) {
      group.nField += columns;
      if (group.nField > lastColumn) {
        group.nField = 0;
        group.bActive = false;
      }
    }
    this.SetArea(range);
  }

  /** Updates owned database bounds and advanced criteria before formulas resolve this range. @param context - Structural edit. @returns Whether the database range was invalidated. */
  UpdateReference(context: RefUpdateContext): boolean {
    const {
      mrDoc: doc,
      meMode: mode,
      maRange: shifted,
      mnColDelta: dx,
      mnRowDelta: dy,
      mnTabDelta: dz,
    } = context;
    const coordinates = shifted.GetVars();
    const [result, left, top, tab, right, bottom, lastTab] = ScRefUpdate.Update(
      doc,
      mode,
      ...coordinates,
      dx,
      dy,
      dz,
      ...this.area.GetVars(),
    );
    let changed = result !== ScRefUpdateRes.UR_NOTHING;
    if (changed && result !== ScRefUpdateRes.UR_INVALID) {
      const differentEdges = left - this.area.aStart.Col() !== right - this.area.aEnd.Col();
      this.MoveTo(
        new ScRange(left, top, tab, right, bottom, lastTab),
        this.HasAutoFilter() && differentEdges ? shifted.aStart.Col() : -1,
      );
    }
    if (this.advancedSource) {
      const [status, x1, y1, t1, x2, y2, t2] = ScRefUpdate.Update(
        doc,
        mode,
        ...coordinates,
        dx,
        dy,
        dz,
        ...this.advancedSource.GetVars(),
      );
      if (status !== ScRefUpdateRes.UR_NOTHING) {
        this.advancedSource.aStart.Set(x1, y1, t1);
        this.advancedSource.aEnd.Set(x2, y2, t2);
        changed = true;
      }
    }
    this.SetModified(changed);
    return result === ScRefUpdateRes.UR_INVALID;
  }

  /** Replaces database bounds without moving the stored query fields. @param range - New worksheet rectangle. @returns Nothing. */
  SetArea(range: ScRange): void {
    this.area.assign(range);
    this.area.SetTab(range.aStart.Tab());
  }

  /** Extends a sheet anonymous query source downward while preserving its explicitly selected bounds. @param doc - Workbook data source. @returns Nothing. */
  ExtendDataArea(doc: ScDocument): void {
    if (this.hasTotals || this.GetName() !== STR_DB_LOCAL_NONAME) return;
    const { aStart, aEnd } = this.area;
    const firstCol: [number] = [aStart.Col()];
    const firstRow: [number] = [aStart.Row()];
    const lastCol: [number] = [aEnd.Col()];
    const oldLast = aEnd.Row();
    const lastRow: [number] = [oldLast];
    doc.GetDataArea(aStart.Tab(), firstCol, firstRow, lastCol, lastRow, false, true);
    this.SetArea(
      new ScRange(
        firstCol[0],
        firstRow[0],
        aStart.Tab(),
        lastCol[0],
        oldLast < doc.MaxRow() ? Math.max(oldLast, lastRow[0]) : lastRow[0],
        aStart.Tab(),
      ),
    );
  }

  /** Sets the original database orientation. @param flag - Row-oriented data. @returns Nothing. */
  SetByRow(flag: boolean): void {
    this.byRow = flag;
  }
  /** Reads the original column header flag. @returns Whether the range has a header. */
  HasHeader(): boolean {
    return this.hasHeader;
  }
  /** Updates the source column label flag. @param flag - Whether labels are present. @returns Nothing. */
  SetHeader(flag: boolean): void {
    this.hasHeader = flag;
  }
  /** Updates the source totals row flag. @param flag - Whether a totals row is present. @returns Nothing. */
  SetTotals(flag: boolean): void {
    this.hasTotals = flag;
  }
  /** Lists the native descriptors already associated with the range. @returns Localized operation names. */
  GetOperations(): string {
    const operations = [];
    if (this.query.entries.length) operations.push("Filter");
    if (this.sort.maKeyState[0]?.bDoSort) operations.push("Sort");
    if (this.subtotal.aGroups[0]?.bActive && !this.subtotal.bRemoveOnly)
      operations.push("Subtotals");
    return operations.join(", ") || "None";
  }

  /** Publishes the container-assigned index. @returns Formula token index. */
  GetIndex(): number {
    return this.nIndex;
  }

  /** Sets the original unsigned16 index. @param index - Formula token index. @returns Nothing. */
  SetIndex(index: number): void {
    this.nIndex = index & 0xffff;
  }

  /** Publishes copied native query data with the owning area. @returns Independent query. */
  GetQueryParam(): ScQueryParam {
    const copy = this.query.Clone();
    copy.bByRow = this.byRow;
    copy.bHasHeader = this.hasHeader;
    copy.bHasTotals = this.hasTotals;
    copy.nTab = this.area.aStart.Tab();
    copy.nCol1 = this.area.aStart.Col();
    copy.nRow1 = this.area.aStart.Row();
    copy.nCol2 = this.area.aEnd.Col();
    copy.nRow2 = this.area.aEnd.Row();
    return copy;
  }

  /** Stores independent query data. @param query - Source query. @returns Nothing. */
  SetQueryParam(query: ScQueryParam): void {
    this.query = query.Clone();
    this.advancedSource = null;
  }

  /** Checks whether the range retains active native filter entries. @returns Whether query criteria exist. */
  HasQueryParam(): boolean {
    return this.query.entries.length !== 0;
  }

  /** Checks the header field without cloning a potentially large list of selected values for every visible button. @param column - Absolute column. @returns Whether the query filters this column in place. */
  HasInPlaceQueryForField(column: number): boolean {
    return (
      this.query.bInplace &&
      this.query.entries.some(
        /** Includes every query operator. @param entry - Active criterion. @returns Field match. */ (
          entry,
        ) => entry.nField === column,
      )
    );
  }

  /** Checks the first native key used by Refresh Range. @returns Whether an ordered criterion is active. */
  HasSortParam(): boolean {
    return this.sort.maKeyState[0]?.bDoSort ?? false;
  }

  /** Checks the first native subtotal group used by Refresh Range. @returns Whether the group is active. */
  HasSubTotalParam(): boolean {
    return this.subtotal.aGroups[0]?.bActive ?? false;
  }

  /** Copies native sort data and rebinds it to the parent range. @param output - Optional destination. @returns Independent sort parameter. */
  GetSortParam(output = new ScSortParam()): ScSortParam {
    output.assign(this.sort);
    output.nCol1 = this.area.aStart.Col();
    output.nRow1 = this.area.aStart.Row();
    output.nCol2 = this.area.aEnd.Col();
    output.nRow2 = this.area.aEnd.Row();
    output.bByRow = this.byRow;
    output.bHasHeader = this.hasHeader;
    return output;
  }

  /** Stores independent sort data and adopts its range orientation. @param sort - Source parameter. @returns Nothing. */
  SetSortParam(sort: ScSortParam): void {
    this.sort.assign(sort);
    this.byRow = sort.bByRow;
  }

  /** Copies native subtotal options using the source range owned by this database definition. @param output - Optional destination. @returns Independent subtotal parameter. */
  GetSubTotalParam(output = new ScSubTotalParam()): ScSubTotalParam {
    output.assign(this.subtotal);
    output.nCol1 = this.area.aStart.Col();
    output.nRow1 = this.area.aStart.Row();
    output.nCol2 = this.area.aEnd.Col();
    output.nRow2 = this.area.aEnd.Row();
    return output;
  }

  /** Stores the original independent subtotal groups and options. @param subtotal - Source parameter. @returns Nothing. */
  SetSubTotalParam(subtotal: ScSubTotalParam): void {
    this.subtotal.assign(subtotal);
  }

  /** Borrows the optional advanced source as an independent range. @returns Source area. */
  GetAdvancedQuerySource(): ScRange | null {
    return this.advancedSource && new ScRange(this.advancedSource);
  }

  /** Sets the advanced filter source. @param source - Optional source. @returns Nothing. */
  SetAdvancedQuerySource(source: ScRange | null): void {
    this.advancedSource = source && new ScRange(source);
  }

  /** Reads auto-filter button visibility. @returns Flag. */
  HasAutoFilter(): boolean {
    return this.bAutoFilter;
  }
  /** Sets auto-filter button visibility. @param flag - Source flag. @returns Nothing. */
  SetAutoFilter(flag: boolean): void {
    this.bAutoFilter = flag;
  }
  /** Reads the original format retention flag. @returns Flag. */
  IsKeepFmt(): boolean {
    return this.bKeepFmt;
  }
  /** Sets format retention. @param flag - Source flag. @returns Nothing. */
  SetKeepFmt(flag: boolean): void {
    this.bKeepFmt = flag;
  }
  /** Reads whether the range can grow or shrink by moving cells. @returns Flag. */
  IsDoSize(): boolean {
    return this.bDoSize;
  }
  /** Sets the move-on-size flag. @param flag - Source flag. @returns Nothing. */
  SetDoSize(flag: boolean): void {
    this.bDoSize = flag;
  }
  /** Reads whether export suppresses transient database data. @returns Flag. */
  IsStripData(): boolean {
    return this.bStripData;
  }
  /** Sets the transient database data flag. @param flag - Source flag. @returns Nothing. */
  SetStripData(flag: boolean): void {
    this.bStripData = flag;
  }
  /** Reads the import selection flag. @returns Flag. */
  HasImportSelection(): boolean {
    return this.bDBSelection;
  }
  /** Sets the import selection flag. @param flag - Source flag. @returns Nothing. */
  SetImportSelection(flag: boolean): void {
    this.bDBSelection = flag;
  }
  /** Releases owned descriptor resources when the containing native range is discarded. @returns Nothing. */
  Dispose(): void {
    this.sort.Dispose();
  }
}

/** Native named database ranges, ordered by the original uppercase collation. */
class NamedDBs {
  private readonly ranges: ScDBData[] = [];
  private nEntryIndex = 1;

  /** Adopts a new range and assigns an index even if its name is rejected. @param range - Candidate definition. @returns Whether inserted. */
  insert(range: ScDBData): boolean {
    if (!range.GetIndex()) range.SetIndex(this.nEntryIndex++);
    const compare = GetCollator().compare;
    const key = range.GetUpperName();
    let first = 0;
    let last = this.ranges.length;
    while (first < last) {
      const mid = (first + last) >>> 1;
      const candidate = this.ranges[mid] as ScDBData;
      if (compare(candidate.GetUpperName(), key) < 0) first = mid + 1;
      else last = mid;
    }
    const at = this.ranges[first];
    if (at && compare(at.GetUpperName(), key) === 0) return false;
    this.ranges.splice(first, 0, range);
    return true;
  }

  /** Finds the original uppercase query identity. @param name - Uppercase name. @returns Definition or null. */
  findByUpperName(name: string): ScDBData | null {
    return (
      this.ranges.find(
        /** Checks the original uppercase identity. @param entry - Database range. @returns Match. */
        (entry) => entry.GetUpperName() === name,
      ) ?? null
    );
  }

  /** Resolves a compiled database range index. @param index - Native index. @returns Definition or null. */
  findByIndex(index: number): ScDBData | null {
    return (
      this.ranges.find(
        /** Checks the owned index. @param entry - Database range. @returns Match. */
        (entry) => entry.GetIndex() === index,
      ) ?? null
    );
  }

  /** Erases the selected definition while retaining the monotonic name index. @param entry - Actual owned range. @returns Whether erased. */
  erase(entry: ScDBData): boolean {
    const index = this.ranges.indexOf(entry);
    if (index < 0) return false;
    this.ranges.splice(index, 1);
    entry.Dispose();
    return true;
  }

  /** Borrows the ordered contents. @returns Native iterator. */
  [Symbol.iterator](): IterableIterator<ScDBData> {
    return this.ranges.values();
  }

  /** Reads the next native index for detached document transfer. @returns Next index. */
  GetNextIndex(): number {
    return this.nEntryIndex;
  }

  /** Restores the native index counter with the document. @param index - Snapshot index. @returns Nothing. */
  SetNextIndex(index: number): void {
    this.nEntryIndex = index;
  }

  /** Releases the named ranges. @returns Nothing. */
  clear(): void {
    for (const range of this.ranges) range.Dispose();
    this.ranges.length = 0;
  }
}

/** Native anonymous database ranges in insertion order. */
class AnonDBs {
  private readonly ranges: ScDBData[] = [];

  /** Gets or creates the native document-wide anonymous database for an exact range. @param area - Original data rectangle. @returns Database range. */
  getByRange(area: ScRange): ScDBData {
    for (const entry of this.ranges) if (entry.GetArea().equals(area)) return entry;
    const entry = new ScDBData(STR_DB_GLOBAL_NONAME, area);
    this.insert(entry);
    return entry;
  }

  /** Adopts an anonymous definition. @param range - Range data. @returns Nothing. */
  insert(range: ScDBData): void {
    this.ranges.push(range);
  }

  /** Removes a global anonymous range whose sheet was deleted. @param range - Actual descriptor. @returns Nothing. */
  erase(range: ScDBData): void {
    const index = this.ranges.indexOf(range);
    if (index < 0) return;
    this.ranges.splice(index, 1);
    range.Dispose();
  }

  /** Borrows the ordered contents. @returns Native iterator. */
  [Symbol.iterator](): IterableIterator<ScDBData> {
    return this.ranges.values();
  }

  /** Releases the anonymous ranges. @returns Nothing. */
  clear(): void {
    for (const range of this.ranges) range.Dispose();
    this.ranges.length = 0;
  }
}

/** Document-owned native database range collections. */
export class ScDBCollection {
  private readonly maNamedDBs = new NamedDBs();
  private readonly maAnonDBs = new AnonDBs();

  /** Attaches the collection to its original workbook. @param document - Native document. @returns Collection. */
  public constructor(private readonly document: ScDocument) {}

  /** Updates the native single-tab anonymous range and both document collections. @param context - Structural edit. @returns Nothing. */
  UpdateReference(context: RefUpdateContext): void {
    const { maRange: shifted, mnTabDelta: dz } = context;
    const tab = shifted.aStart.Tab();
    const anonymous = this.document.GetAnonymousDBData(tab);
    if (anonymous && tab === shifted.aEnd.Tab() && dz === 0 && anonymous.UpdateReference(context))
      this.document.SetAnonymousDBData(tab, null);
    for (const ranges of [this.maNamedDBs, this.maAnonDBs])
      for (const entry of [...ranges]) if (entry.UpdateReference(context)) ranges.erase(entry);
  }

  /** Resolves the exact original area in named, sheet-anonymous and global-anonymous order. @param tab - Sheet. @param col1 - First column. @param row1 - First row. @param col2 - Last column. @param row2 - Last row. @returns Borrowed range. */
  public GetDBAtArea(
    tab: number,
    col1: number,
    row1: number,
    col2: number,
    row2: number,
  ): ScDBData | null {
    const area = new ScRange(col1, row1, tab, col2, row2, tab);
    for (const entry of this.maNamedDBs) if (entry.GetArea().equals(area)) return entry;
    const local = this.document.GetAnonymousDBData(tab);
    if (local?.GetArea().equals(area)) return local;
    for (const entry of this.maAnonDBs) if (entry.GetArea().equals(area)) return entry;
    const temporary = this.document.GetAnonymousDBData();
    return temporary?.GetArea().equals(area) ? temporary : null;
  }

  /** Looks up the original database range in native owner order. @param cursor - Document address. @param portion - Whether to require the top-left cell. @returns Borrowed range or null. */
  GetDBAtCursor(cursor: ScAddress, portion = ScDBDataPortion.AREA): ScDBData | null {
    /** Matches the position using the requested native portion. @param entry - Database candidate. @returns Whether its area matches. */
    function matches(entry: ScDBData): boolean {
      const area = entry.GetArea();
      return portion === ScDBDataPortion.TOP_LEFT
        ? area.aStart.equals(cursor)
        : area.Contains(cursor);
    }
    for (const entry of this.maNamedDBs) if (matches(entry)) return entry;
    const local = this.document.GetAnonymousDBData(cursor.Tab());
    if (local && matches(local)) return local;
    for (const entry of this.maAnonDBs) if (matches(entry)) return entry;
    return null;
  }

  /** Finds the first adjacent named area when the cursor lies outside all named ranges. @param cursor - Anchor for database discovery. @returns Borrowed range. */
  GetDBNearCursor(cursor: ScAddress): ScDBData | null {
    let adjacent: ScDBData | null = null;
    for (const entry of this.maNamedDBs) {
      const area = entry.GetArea();
      if (area.Contains(cursor)) return entry;
      const { aStart, aEnd } = area;
      if (
        !adjacent &&
        aStart.Tab() === cursor.Tab() &&
        cursor.Col() + 1 >= aStart.Col() &&
        cursor.Col() <= aEnd.Col() + 1 &&
        cursor.Row() + 1 >= aStart.Row() &&
        cursor.Row() <= aEnd.Row() + 1
      )
        adjacent = entry;
    }
    return adjacent ?? this.document.GetAnonymousDBData(cursor.Tab());
  }

  /** Copies the native named ranges on a source sheet and allocates new formula indices. @param source - Original sheet. @param target - New sheet. @returns Original and copied database indices for scenario copies. */
  CopyToTable(source: number, target: number): Map<number, number> {
    const indices = new Map<number, number>();
    for (const original of [...this.maNamedDBs]) {
      const area = original.GetArea();
      if (area.aStart.Tab() !== source) continue;
      const name = original.GetName();
      const parts = /^(.*_)(-?(?:0|[1-9][0-9]*))$/u.exec(name);
      const prefix = parts?.[1] ?? name + "_";
      let index = Number(parts?.[2] ?? 1);
      if (!Number.isSafeInteger(index) || index >= 2147483647) index = 1;
      let replacement: string;
      do replacement = prefix + ++index;
      while (this.maNamedDBs.findByUpperName(replacement.toUpperCase()));
      const copy = original.Clone(replacement);
      area.aStart.SetTab(target);
      area.aEnd.SetTab(target);
      copy.SetArea(area);
      copy.SetModified(target !== source);
      copy.SetIndex(0);
      if (this.maNamedDBs.insert(copy)) indices.set(original.GetIndex(), copy.GetIndex());
      else copy.Dispose();
    }
    return indices;
  }

  /** Borrows globally named ranges. @returns Native named container. */
  getNamedDBs(): NamedDBs {
    return this.maNamedDBs;
  }

  /** Borrows globally anonymous ranges. @returns Native anonymous container. */
  getAnonDBs(): AnonDBs {
    return this.maAnonDBs;
  }

  /** Creates a detached snapshot tied to the same workbook. @returns Owned collection. */
  Clone(): ScDBCollection {
    const copy = new ScDBCollection(this.document);
    copy.Assign(this);
    return copy;
  }

  /** Replaces named and global anonymous records from a detached collection. @param source - Source range state. @returns Nothing. */
  Assign(source: ScDBCollection): void {
    if (source === this) return;
    this.clear();
    for (const entry of source.maNamedDBs) this.maNamedDBs.insert(entry.Clone());
    for (const entry of source.maAnonDBs) this.maAnonDBs.insert(entry.Clone());
    this.maNamedDBs.SetNextIndex(source.maNamedDBs.GetNextIndex());
  }

  /** Releases contained data at document teardown. @returns Nothing. */
  clear(): void {
    this.maNamedDBs.clear();
    this.maAnonDBs.clear();
  }
}
