/** @fileoverview Original Calc stable in-place worksheet sorting and reordering. */
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { LanguageTag } from "../../../../i18nlangtag/inc/languagetag";
import { text } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { SfxHintId } from "../../../../svl/inc/hint";
import { ScAddress, type ScRange } from "../../../inc/address";
import { CellType } from "../../../inc/global";
import { AutoCalcSwitch } from "../../../inc/scopetools";
import {
  getNumDecimalSep,
  getNumThousandSep,
} from "../../../../unotools/source/i18n/localedatawrapper";
import { getSystemLocale } from "../../../../unotools/source/misc/syslocale";
import type { ScUserList } from "../tool/userlist";
import { ReorderByRow } from "./column3.sort";
import { ReorderByColumn } from "./table3.sort-columns";
import { SetDirtyIncludingEmptyCells } from "./document10";
import type { ScDocument } from "./document";
import { ReorderParam, ScSortNumberBehavior, SortOrderType, type ScSortParam } from "./sortparam";
import { GetSortCollation } from "./sortcollator";
import { CompareNatural } from "./table3.natural-sort";

const sortError = Symbol("Formula error");
/** Original comparison classes. Empty cells stay last in either direction. */
type SortValue = number | string | typeof sortError | undefined;

/** Reads the source sort value from its real cell owner. @param doc - Worksheet document. @param position - Sort key cell. @returns Typed comparison value. */
function GetSortValue(doc: ScDocument, position: ScAddress): SortValue {
  const cell = doc.GetRefCellValue(position);
  if (cell.isEmpty()) return undefined;
  const formula = cell.getFormula();
  if (formula && formula.GetErrCode() !== FormulaError.NONE) return sortError;
  if (formula?.IsValue()) return formula.GetValue();
  if (cell.getType() === CellType.CELLTYPE_VALUE) return cell.getDouble();
  const shared = cell.getSharedString();
  if (shared) return text(shared.getString());
  const formatted = doc.GetString(position);
  try {
    return text(formatted);
  } finally {
    formatted.dispose();
  }
}

/** Treats string keys as equal when their selected custom list is missing. @returns Tie. */
function CompareUnlisted(): number {
  return 0;
}

/** Builds the source locale or custom-list comparison with the selected numeric mode. @param param - Active descriptor. @param lists - Application lists. @returns Text comparer. */
function GetTextComparer(param: ScSortParam, lists?: ScUserList): (a: string, b: string) => number {
  const list = param.bUserDef ? lists?.At(param.nUserIndex) : undefined;
  if (param.bUserDef && !list) return CompareUnlisted;

  const system = param.aCollatorLocale.Language.isEmpty() ? getSystemLocale() : undefined;
  const locale = system ?? param.aCollatorLocale;
  const tag = new LanguageTag(locale);
  try {
    let compare: (a: string, b: string) => number;
    if (list) compare = (param.bCaseSens ? list.Compare : list.ICompare).bind(list);
    else {
      const spelling = text(tag.getBcp47());
      const collation = GetSortCollation(param.aCollatorAlgorithm);
      compare = new Intl.Collator(spelling, {
        sensitivity: param.bCaseSens ? "variant" : "accent",
        ...(collation ? { collation } : {}),
      }).compare;
    }
    if (param.eSortNumberBehavior === ScSortNumberBehavior.ALPHA_NUMERIC) return compare;
    const decimal = getNumDecimalSep(locale);
    const grouping = getNumThousandSep(locale);
    try {
      const decimalUnit = decimal.charAt(0);
      const groupingUnit = grouping.isEmpty() ? 0 : grouping.charAt(0);
      const integer = param.eSortNumberBehavior === ScSortNumberBehavior.INTEGER;
      /** Compares numeric tokens in their locale spelling. @param a - First sort key. @param b - Second sort key. @returns Comparison. */
      function compareNatural(a: string, b: string): number {
        return CompareNatural(a, b, compare, decimalUnit, groupingUnit, integer);
      }
      return compareNatural;
    } finally {
      decimal.dispose();
      grouping.dispose();
    }
  } finally {
    tag.dispose();
    system?.dispose();
  }
}

/** Shuffles the original row or column indices via the native sort permutation. @param start - First position. @param end - Last position. @param byRow - Original row orientation. @returns Shuffled source indices. */
function ShuffleIndices(start: number, end: number, byRow: boolean): number[] {
  const order = Array.from(
    { length: end - start + 1 },
    /** Initializes the original source index. @param _value - Uninitialized entry. @param index - Relative position. @returns Absolute source position. */
    (_value, index) => start + index,
  );
  const last = end - start;
  if (byRow && last > 255)
    for (let i = 0; i + 4 <= last; i += 4) {
      const other = Math.floor(Math.random() * last);
      [order[i], order[other]] = [order[other] as number, order[i] as number];
    }
  for (let i = last; i > 0; i--) {
    const other = Math.floor(Math.random() * (i + 1));
    [order[i], order[other]] = [order[other] as number, order[i] as number];
  }
  return order;
}

/** Builds the source stable worksheet permutation before the worksheet is changed. @param doc - Document owning the key cells. @param range - Effective data rectangle. @param param - Original sort settings. @param keepQuery - Carry row visibility. @param lists - Configured user lists. @returns Stable permutation. */
export function CreateReorderParam(
  doc: ScDocument,
  range: ScRange,
  param: ScSortParam,
  keepQuery: boolean,
  lists?: ScUserList,
): ReorderParam {
  const { aStart, aEnd } = range;
  const byRow = param.bByRow;
  const start = byRow ? aStart.Row() : aStart.Col();
  const end = byRow ? aEnd.Row() : aEnd.Col();
  if (param.meSortOrderType === SortOrderType.Random)
    return new ReorderParam(
      range,
      ShuffleIndices(start, end, byRow),
      param.bHasHeader,
      keepQuery,
      param.aDataAreaExtras.mbCellFormats,
      byRow,
      true,
    );
  const keys = param.maKeyState.filter(
    /** Includes active native keys in their source order. @param key - Sort key. @returns Whether the key is active. */
    (key) => key.bDoSort,
  );
  const compareText = GetTextComparer(param, lists);
  const records = [];
  for (let index = start; index <= end; index++) {
    const values = keys.map(
      /** Reads each active field at the original row. @param key - Sort key. @returns Cell comparison value. */
      (key) =>
        GetSortValue(
          doc,
          new ScAddress(byRow ? key.nField : index, byRow ? index : key.nField, aStart.Tab()),
        ),
    );
    records.push({ index, values });
  }
  records.sort(
    /** Compares native typed keys and preserves the original index for equal rows. @param left - First row. @param right - Second row. @returns Sort order. */
    (left, right) => {
      for (const [index, key] of keys.entries()) {
        const a = left.values[index];
        const b = right.values[index];
        if (a === undefined || b === undefined) {
          if (a !== b) return a === undefined ? 1 : -1;
          continue;
        }

        const aError = a === sortError;
        const bError = b === sortError;
        let result = Number(aError) - Number(bError);
        if (!aError && !bError) {
          if (typeof a === "number" && typeof b === "number")
            result = Number(a > b) - Number(a < b);
          else if (typeof a === "string" && typeof b === "string") result = compareText(a, b);
          else result = typeof a === "number" ? -1 : 1;
        }
        if (result) return key.bAscending ? result : -result;
      }
      return left.index - right.index;
    },
  );
  return new ReorderParam(
    range,
    records.map(
      /** Stores the source index used by reorder and undo. @param entry - Sorted row. @returns Source row. */
      (entry) => entry.index,
    ),
    param.bHasHeader,
    keepQuery,
    param.aDataAreaExtras.mbCellFormats,
    byRow,
  );
}

/** Reorders the original row or column slice, keeping references from other cells anchored to worksheet coordinates. @param this - Document. @param order - Stable or inverted permutation. @returns Nothing. */
export function Reorder(this: ScDocument, order: ReorderParam): void {
  const { maSortRange, maOrderIndices } = order;
  const { aStart, aEnd } = maSortRange;
  const tab = aStart.Tab();
  const table = this.FetchTable(tab);
  const first = order.mbByRow ? aStart.Row() : aStart.Col();
  if (
    !table ||
    !maOrderIndices.some(
      /** Checks for an actual row move. @param row - Source row. @param offset - Destination offset. @returns Whether the row moves. */
      (record, offset) => record !== first + offset,
    )
  )
    return;
  const autoCalc = new AutoCalcSwitch(this, false);
  try {
    if (!order.mbByRow) ReorderByColumn(table, order);
    else
      for (let col = aStart.Col(); col <= table.ClampToAllocatedColumns(aEnd.Col()); col++) {
        const column = table.FetchColumn(col);
        if (column) ReorderByRow(column, order);
      }
    if (order.mbByRow && order.mbKeepQuery) {
      const flags = maOrderIndices.map(
        /** Captures the original visibility of each source row. @param row - Original row. @returns Native flags. */
        (row) => [this.RowHidden(row, tab), this.RowFiltered(row, tab)] as const,
      );
      for (const [offset, [hidden, filtered]] of flags.entries()) {
        const row = aStart.Row() + offset;
        this.SetRowHidden(row, row, tab, hidden);
        this.SetRowFiltered(row, row, tab, filtered);
      }
      table.InvalidatePageBreaks();
    }
    table.SetStreamValid(false);
    SetDirtyIncludingEmptyCells.call(this, maSortRange);
    this.BroadcastCells(maSortRange, SfxHintId.ScDataChanged);
  } finally {
    autoCalc.Dispose();
  }
}

/** Executes the stable native worksheet sort and returns its history permutation. @param this - Source workbook. @param range - Effective data range. @param param - Sort parameters. @param keepQuery - Whether row visibility travels. @param lists - Application custom lists. @returns Applied permutation. */
export function Sort(
  this: ScDocument,
  range: ScRange,
  param: ScSortParam,
  keepQuery: boolean,
  lists?: ScUserList,
): ReorderParam {
  const reorder = CreateReorderParam(this, range, param, keepQuery, lists);
  this.Reorder(reorder);
  return reorder;
}
