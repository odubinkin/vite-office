/** @fileoverview Tab-specific reference owners retained by the native sheet deletion undo. */
import type { ScDocument } from "../../../inc/document";
import type { ScValidationData } from "../../core/data/validat";
import type { ScDBData, ScDBCollection } from "../../core/tool/dbdata";
import type { ScRangePairList } from "../../core/tool/rangelst";
import { CloneRangeNameMap, type ScRangeName } from "../../core/tool/rangenam";

/** Stores native reference definitions independently of the saved worksheet contents. */
export class ScTabRefUndoData {
  private readonly names: Map<number, ScRangeName>;
  private readonly databases: ScDBCollection;
  private readonly anonymous = new Map<number, ScDBData>();
  private readonly columns: ScRangePairList;
  private readonly rows: ScRangePairList;
  private readonly validation: ScValidationData[] = [];

  /** Snapshots the reference owners of the original tab set. @param doc - Original workbook. @returns Independent state. */
  constructor(doc: ScDocument) {
    this.names = CloneRangeNameMap(doc);
    this.databases = doc.GetDBCollection().Clone();
    this.columns = doc.GetColNameRanges().Clone();
    this.rows = doc.GetRowNameRanges().Clone();
    for (const rule of doc.GetValidationList() ?? []) this.validation.push(rule.Clone(doc));
    for (let tab = 0; tab < doc.GetTableCount(); tab++) {
      const range = doc.GetAnonymousDBData(tab);
      if (range) this.anonymous.set(tab, range.Clone());
    }
  }

  /** Restores original token owners after the tab has been reinserted. @param doc - Target workbook. @returns Nothing. */
  Restore(doc: ScDocument): void {
    for (const [tab, names] of this.names) doc.GetRangeName(tab)?.Assign(names);
    doc.GetDBCollection().Assign(this.databases);
    doc.GetColNameRanges().assign(this.columns);
    doc.GetRowNameRanges().assign(this.rows);
    doc.GetValidationList()?.Assign(doc, this.validation);
    for (const [tab, range] of this.anonymous)
      doc.FetchTable(tab)?.SetAnonymousDBData(range.Clone());
  }

  /** Releases the detached native token and range owners. @returns Nothing. */
  Dispose(): void {
    for (const names of this.names.values()) names.clear();
    this.databases.clear();
    for (const range of this.anonymous.values()) range.Dispose();
    for (const rule of this.validation) rule.Dispose();
  }
}
