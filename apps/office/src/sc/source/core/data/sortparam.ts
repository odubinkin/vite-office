/** @fileoverview Native Calc sort parameter values consumed by the database range and ODS filter. */
import type { ScSubTotalParam } from "./subtotalparam";
import type { ScRange } from "../../../inc/address";
import { LANGUAGE_SYSTEM } from "../../../../i18nlangtag/inc/lang";
import { LanguageTag } from "../../../../i18nlangtag/inc/languagetag";

/** Original ODF embedded-number behavior. */
export enum ScSortNumberBehavior {
  ALPHA_NUMERIC,
  DOUBLE,
  INTEGER,
}

/** Original ordered or random worksheet permutation. */
export enum SortOrderType {
  Ordered,
  Random,
}

/** Original individual sort key, with an absolute field on the native range axis. */
export class ScSortKeyState {
  public nField = 0;
  public bDoSort = false;
  public bAscending = true;
}

/** Original options attached to data moved or copied by the sort. */
export class ScDataAreaExtras {
  public mbCellNotes = false;
  public mbCellDrawObjects = false;
  public mbCellFormats = false;
}

/** Native sort descriptor, including original Clear defaults relevant to XML. */
export class ScSortParam {
  public nCol1 = 0;
  public nRow1 = 0;
  public nCol2 = 0;
  public nRow2 = 0;
  public nSourceTab = 0;
  public readonly aDataAreaExtras = new ScDataAreaExtras();
  public nUserIndex = 0;
  public bHasHeader = false;
  public bByRow = true;
  public bCaseSens = false;
  public eSortNumberBehavior = ScSortNumberBehavior.ALPHA_NUMERIC;
  public bUserDef = false;
  public bInplace = true;
  public nDestTab = 0;
  public nDestCol = 0;
  public nDestRow = 0;
  public maKeyState = [new ScSortKeyState(), new ScSortKeyState(), new ScSortKeyState()];
  public readonly aCollatorLocale = LanguageTag.convertToLocale(LANGUAGE_SYSTEM, false);
  public aCollatorAlgorithm = "";
  public nCompatHeader = 2;
  public meSortOrderType = SortOrderType.Ordered;

  /** Initializes the original data area inclusion flags. @returns A default sort descriptor. */
  public constructor() {
    this.aDataAreaExtras.mbCellDrawObjects = true;
    this.aDataAreaExtras.mbCellFormats = true;
  }

  /** Builds the native subtotal sort with grouping keys before the prior nonduplicate keys. @param subtotal - Original subtotal operation. @param prior - Previous database sort. @param tab - Operation sheet. @returns Owned sort descriptor. */
  static FromSubTotals(subtotal: ScSubTotalParam, prior: ScSortParam, tab: number): ScSortParam {
    const result = new ScSortParam();
    result.nCol1 = subtotal.nCol1;
    result.nRow1 = subtotal.nRow1;
    result.nCol2 = subtotal.nCol2;
    result.nRow2 = subtotal.nRow2;
    result.nSourceTab = tab;
    result.bHasHeader = true;
    result.bCaseSens = subtotal.bCaseSens;
    result.nUserIndex = subtotal.nUserIndex;
    result.bUserDef = subtotal.bUserDef;
    result.eSortNumberBehavior = prior.eSortNumberBehavior;
    result.aCollatorLocale.assign(prior.aCollatorLocale);
    result.aCollatorAlgorithm = prior.aCollatorAlgorithm;
    result.nCompatHeader = prior.nCompatHeader;
    Object.assign(result.aDataAreaExtras, prior.aDataAreaExtras);
    result.aDataAreaExtras.mbCellFormats = subtotal.bIncludePattern;
    const keys: ScSortKeyState[] = [];
    if (subtotal.bDoSort)
      for (const group of subtotal.aGroups)
        if (group.bActive)
          keys.push(
            Object.assign(new ScSortKeyState(), {
              bDoSort: true,
              nField: group.nField,
              bAscending: subtotal.bAscending,
            }),
          );
    const fields = new Set(
      keys.map(
        /** Records subtotal field identities already used. @param key - Active field. @returns Native field. */
        (key) => key.nField,
      ),
    );
    for (const key of prior.maKeyState) {
      if (!key.bDoSort || fields.has(key.nField)) continue;
      fields.add(key.nField);
      keys.push(Object.assign(new ScSortKeyState(), key));
    }
    result.maKeyState = keys;
    return result;
  }

  /** Copies the native value fields and independently owned locale and keys. @param source - Source descriptor. @returns This descriptor. */
  public assign(source: ScSortParam): this {
    const { aCollatorLocale, aDataAreaExtras, maKeyState, ...scalar } = source;
    Object.assign(this, scalar);
    this.aCollatorLocale.assign(aCollatorLocale);
    Object.assign(this.aDataAreaExtras, aDataAreaExtras);
    this.maKeyState = maKeyState.map(
      /** Copies a key without sharing mutation. @param key - Source key. @returns Independent key. */
      (key) => Object.assign(new ScSortKeyState(), key),
    );
    return this;
  }

  /** Converts a configured copy-result sort to the corresponding in-place destination bounds. @returns Nothing. */
  MoveToDest(): void {
    if (this.bInplace) return;
    const columns = this.nDestCol - this.nCol1;
    const rows = this.nDestRow - this.nRow1;
    this.nCol1 += columns;
    this.nCol2 += columns;
    this.nRow1 += rows;
    this.nRow2 += rows;
    for (const key of this.maKeyState) key.nField += this.bByRow ? columns : rows;
    this.bInplace = true;
  }

  /** Uses the original parameter and contiguous-key equality consumed by ScSortItem. @param other - Sort parameter. @returns Equality. */
  equals(other: ScSortParam): boolean {
    const limit = this.maKeyState.length;
    const last = this.LastComparedKey(limit);
    if (!limit && !other.maKeyState.length) return true;
    if (
      last !== other.LastComparedKey(limit) ||
      !this.aCollatorLocale.equals(other.aCollatorLocale)
    )
      return false;
    const fields = [
      "nCol1",
      "nRow1",
      "nCol2",
      "nRow2",
      "nSourceTab",
      "nUserIndex",
      "bHasHeader",
      "bByRow",
      "bCaseSens",
      "eSortNumberBehavior",
      "meSortOrderType",
      "bUserDef",
      "bInplace",
      "nDestTab",
      "nDestCol",
      "nDestRow",
      "aCollatorAlgorithm",
    ] as const;
    for (const name of fields) if (this[name] !== other[name]) return false;
    const extras = this.aDataAreaExtras;
    for (const name of Object.keys(extras) as (keyof ScDataAreaExtras)[])
      if (extras[name] !== other.aDataAreaExtras[name]) return false;
    for (let i = 0; i <= last; i++) {
      const left = this.maKeyState[i];
      const right = other.maKeyState[i];
      if (left?.nField !== right?.nField || left?.bAscending !== right?.bAscending) return false;
    }
    return true;
  }

  /** Returns the native first inactive key or the last existing key. @param limit - Original comparison bound. @returns Last key position included in equality. */
  private LastComparedKey(limit: number): number {
    let index = 0;
    while (index + 1 < limit && this.maKeyState[index]?.bDoSort) index++;
    return index;
  }

  /** Releases the retained native locale members. @returns Nothing. */
  public Dispose(): void {
    this.aCollatorLocale.dispose();
  }
}

/** Native permutation, storing the original row or column at each destination position. */
export class ReorderParam {
  /** Captures the effective data rectangle and permutation for both history directions. @param maSortRange - Effective range after excluding the header. @param maOrderIndices - Original rows or columns in new order. @param mbHasHeaders - Whether the header was excluded. @param mbKeepQuery - Whether to carry hidden and filtered row flags. @param mbCellFormats - Whether cell formats follow their record. @param mbByRow - Native orientation. @param mbShuffle - Whether this is the native Shuffle action. @returns Reorder descriptor. */
  constructor(
    readonly maSortRange: ScRange,
    readonly maOrderIndices: readonly number[],
    readonly mbHasHeaders: boolean,
    readonly mbKeepQuery: boolean,
    readonly mbCellFormats: boolean,
    readonly mbByRow = true,
    readonly mbShuffle = false,
  ) {}

  /** Returns the inverse permutation for the native undo action. @returns Reverse reorder descriptor. */
  reverse(): ReorderParam {
    const start = this.maSortRange.aStart;
    const first = this.mbByRow ? start.Row() : start.Col();
    const inverse: number[] = [];
    for (const [destination, source] of this.maOrderIndices.entries())
      inverse[source - first] = first + destination;
    return new ReorderParam(
      this.maSortRange,
      inverse,
      this.mbHasHeaders,
      this.mbKeepQuery,
      this.mbCellFormats,
      this.mbByRow,
      this.mbShuffle,
    );
  }
}
