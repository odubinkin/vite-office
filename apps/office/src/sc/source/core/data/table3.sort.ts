/** @fileoverview Original Calc stable in-place row sorting and reordering. */
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { LanguageTag } from "../../../../i18nlangtag/inc/languagetag";
import { text } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { SfxHintId } from "../../../../svl/inc/hint";
import { ScAddress, type ScRange } from "../../../inc/address";
import { CellType } from "../../../inc/global";
import { AutoCalcSwitch } from "../../../inc/scopetools";
import { GetCollator } from "../tool/queryentry";
import type { ScUserList } from "../tool/userlist";
import { ReorderByRow } from "./column3.sort";
import { SetDirtyIncludingEmptyCells } from "./document10";
import type { ScDocument } from "./document";
import { ReorderParam, type ScSortParam } from "./sortparam";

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

/** Creates the original alpha-numeric text comparer using the list or locale selected by the descriptor. @param param - Active descriptor. @param lists - Application lists. @returns Text comparer. */
function GetTextComparer(param: ScSortParam, lists?: ScUserList): (a: string, b: string) => number {
  if (param.bUserDef) {
    const list = lists?.At(param.nUserIndex);
    if (list) return (param.bCaseSens ? list.Compare : list.ICompare).bind(list);
    return CompareUnlisted;
  }

  if (param.aCollatorLocale.Language.isEmpty()) return GetCollator(!param.bCaseSens).compare;
  const tag = new LanguageTag(param.aCollatorLocale);
  try {
    return new Intl.Collator(text(tag.getBcp47()), {
      sensitivity: param.bCaseSens ? "variant" : "accent",
    }).compare;
  } finally {
    tag.dispose();
  }
}

/** Builds the source stable row permutation before the worksheet is changed. @param doc - Document owning the key cells. @param range - Effective data rectangle. @param param - Original sort settings. @param keepQuery - Carry row visibility. @param lists - Configured user lists. @returns Stable permutation. */
export function CreateReorderParam(
  doc: ScDocument,
  range: ScRange,
  param: ScSortParam,
  keepQuery: boolean,
  lists?: ScUserList,
): ReorderParam {
  const { aStart, aEnd } = range;
  const keys = param.maKeyState.filter(
    /** Includes active native keys in their source order. @param key - Sort key. @returns Whether the key is active. */
    (key) => key.bDoSort,
  );
  const compareText = GetTextComparer(param, lists);
  const rows = [];
  for (let row = aStart.Row(); row <= aEnd.Row(); row++) {
    const values = keys.map(
      /** Reads each active field at the original row. @param key - Sort key. @returns Cell comparison value. */
      (key) => GetSortValue(doc, new ScAddress(key.nField, row, aStart.Tab())),
    );
    rows.push({ row, values });
  }
  rows.sort(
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
      return left.row - right.row;
    },
  );
  return new ReorderParam(
    range,
    rows.map(
      /** Stores the source index used by reorder and undo. @param entry - Sorted row. @returns Source row. */
      (entry) => entry.row,
    ),
    param.bHasHeader,
    keepQuery,
    param.aDataAreaExtras.mbCellFormats,
  );
}

/** Reorders the original row slice, keeping references from other cells anchored to worksheet coordinates. @param this - Document. @param order - Stable or inverted permutation. @returns Nothing. */
export function Reorder(this: ScDocument, order: ReorderParam): void {
  const { maSortRange, maOrderIndices } = order;
  const { aStart, aEnd } = maSortRange;
  const tab = aStart.Tab();
  const table = this.FetchTable(tab);
  if (
    !table ||
    !maOrderIndices.some(
      /** Checks for an actual row move. @param row - Source row. @param offset - Destination offset. @returns Whether the row moves. */
      (row, offset) => row !== aStart.Row() + offset,
    )
  )
    return;
  const autoCalc = new AutoCalcSwitch(this, false);
  try {
    for (let col = aStart.Col(); col <= table.ClampToAllocatedColumns(aEnd.Col()); col++) {
      const column = table.FetchColumn(col);
      if (column) ReorderByRow(column, order);
    }
    if (order.mbKeepQuery) {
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

/** Executes the stable native row sort and returns its history permutation. @param this - Source workbook. @param range - Effective data range. @param param - Sort parameters. @param keepQuery - Whether row visibility travels. @param lists - Application custom lists. @returns Applied permutation. */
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
