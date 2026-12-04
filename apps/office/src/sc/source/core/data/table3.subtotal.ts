/** @fileoverview Original Calc subtotal removal, group boundaries and generated result rows. */
import { OpCode } from "../../../../formula/inc/opcode";
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { SfxItemState } from "../../../../svl/source/items/itemset";
import { getSystemCharClass } from "../../../../unotools/source/misc/syslocale";
import { ScAddress, ScRange } from "../../../inc/address";
import { FillDir, ScSubTotalFunc } from "../../../inc/global";
import { ProcessFormula } from "../../../inc/mtvcellfunc";
import { ATTR_LANGUAGE_FORMAT, ATTR_VALUE_FORMAT } from "../../../inc/scitems";
import { ScComplexRefData } from "../tool/refdata";
import { ScTokenArray } from "../tool/token";
import { ScFormulaCell } from "./formulacell";
import { CellAttributeHolder, ScPatternAttr } from "./patattr";
import type { ScSubTotalParam } from "./subtotalparam";
import { GetEmptyLinesInBlock } from "./table1.fill";
import { DBShowRows } from "./table3.query";
import type { ScTable } from "./table";

const resultLabels: readonly (readonly [string, string])[] = [
  ["(empty)", "(empty)"],
  ["Average", "Grand Average"],
  ["Count", "Grand Count"],
  ["Count", "Grand Count"],
  ["Max", "Grand Max"],
  ["Min", "Grand Min"],
  ["Product", "Grand Product"],
  ["StDev", "Grand StdDev"],
  ["StDev", "Grand StdDev"],
  ["Sum", "Grand Sum"],
  ["Var", "Grand Var"],
  ["Var", "Grand Var"],
];

/** Deferred formula coordinates for the original subtotal group row. */
interface RowEntry {
  group: number;
  start: number;
  destination: number;
  formulaStart: number;
  formulaEnd: number;
}

/** Visits the actual formula cells that mark generated subtotal rows. @param table - Sheet. @param param - Bounds including the header. @returns Distinct native subtotal rows. */
function GetSubtotalRows(table: ScTable, param: ScSubTotalParam): Set<number> {
  const rows = new Set<number>();
  const first = param.nRow1 + 1;
  if (first > param.nRow2) return rows;
  for (let col = param.nCol1; col <= table.ClampToAllocatedColumns(param.nCol2); col++) {
    const store = table.FetchColumn(col)?.GetCellStore();
    if (!store) continue;
    ProcessFormula(
      store.begin(),
      store,
      first,
      param.nRow2,
      /** Records formula rows, leaving unrelated formula cells alone. @param row - Worksheet row. @param formula - Actual formula. @returns Nothing. */
      (row, formula) => {
        if (formula.IsSubTotal()) rows.add(row);
      },
    );
  }
  return rows;
}

/** Checks for handwritten data outside the database on rows the source command would delete. @param table - Sheet. @param param - Marked subtotal range. @returns Whether confirmation is needed. */
export function TestRemoveSubTotals(table: ScTable, param: ScSubTotalParam): boolean {
  const last = table.GetDoc().MaxCol();
  for (const row of GetSubtotalRows(table, param)) {
    if (param.nCol1 > 0 && !table.IsBlockEmpty(0, row, param.nCol1 - 1, row)) return true;
    if (param.nCol2 < last && !table.IsBlockEmpty(param.nCol2 + 1, row, last, row)) return true;
  }
  return false;
}

/** Removes existing worksheet subtotal rows in original descending order. @param table - Sheet. @param tab - Sheet number. @param param - Mutable subtotal bounds. @returns Nothing. */
export function RemoveSubTotals(table: ScTable, tab: number, param: ScSubTotalParam): void {
  const doc = table.GetDoc();
  const rows = [...GetSubtotalRows(table, param)].sort(
    /** Preserves indices by deleting from the last row backward. @param left - Original row. @param right - Original row. @returns Descending order. */
    (left, right) => right - left,
  );
  for (const row of rows) {
    table.RemoveRowBreak(row + 1, false, true);
    doc.DeleteRow(0, tab, doc.MaxCol(), tab, row, 1);
  }
  param.nRow2 -= rows.length;
}

/** Reads the group label and its original case-comparison spelling. @param table - Sheet. @param tab - Sheet number. @param col - Field. @param row - Row. @param caseSensitive - Original comparison setting. @returns Original display text and comparison key. */
function GetGroupLabel(
  table: ScTable,
  tab: number,
  col: number,
  row: number,
  caseSensitive: boolean,
): readonly [string, string] {
  const value = table.GetDoc().GetString(col, row, tab);
  try {
    const original = text(value);
    if (caseSensitive) return [original, original];
    const upper = getSystemCharClass().uppercase(value);
    try {
      return [original, text(upper)];
    } finally {
      upper.dispose();
    }
  } finally {
    value.dispose();
  }
}

/** Applies the original Result style and removes directly assigned numeric formatting when needed. @param table - Worksheet. @param col - Result column. @param row - Result row. @param clearFormat - Whether this field owns the aggregate formula. @returns Nothing. */
function ApplyResultStyle(table: ScTable, col: number, row: number, clearFormat = false): void {
  const current = table.GetPattern(col, row);
  if (!current) return;
  const style = table.GetDoc().GetStyleSheetPool()?.EnsureStandardCellStyle("Result") ?? null;
  const pattern = new ScPatternAttr(current);
  if (style) pattern.SetStyleSheet(style);
  if (
    clearFormat &&
    pattern.GetItemSet().GetItemState(ATTR_VALUE_FORMAT, false) === SfxItemState.SET
  ) {
    pattern.ItemSetClearItem(ATTR_VALUE_FORMAT);
    pattern.ItemSetClearItem(ATTR_LANGUAGE_FORMAT);
  }
  const holder = new CellAttributeHolder(pattern, true);
  try {
    table.SetPattern(col, row, holder);
  } finally {
    holder.Dispose();
  }
}

/** Adds original subtotal formulas from deferred absolute row references. @param table - Native worksheet. @param tab - Sheet index. @param param - Original criteria and formatting options. @param entries - Result formula rows after all row shifts. @returns Nothing. */
function InsertResultFormulas(
  table: ScTable,
  tab: number,
  param: ScSubTotalParam,
  entries: readonly RowEntry[],
): void {
  const doc = table.GetDoc();
  for (const entry of entries) {
    const group = param.aGroups[entry.group];
    if (!group) continue;
    for (const [field, fn] of group.pSubTotals) {
      const reference = new ScComplexRefData();
      reference.InitRange(field, entry.formulaStart, tab, field, entry.formulaEnd, tab);
      const code = new ScTokenArray(doc);
      code.AddOpCode(OpCode.ocSubTotal);
      code.AddOpCode(OpCode.ocOpen);
      code.AddDouble(fn);
      code.AddOpCode(OpCode.ocSep);
      code.AddDoubleReference(reference);
      code.AddOpCode(OpCode.ocClose);
      const cell = new ScFormulaCell(doc, new ScAddress(field, entry.destination, tab), code);
      if (param.bIncludePattern) cell.SetNeedNumberFormat(true);
      table.SetFormulaCell(field, entry.destination, cell);
      if (field !== group.nField) ApplyResultStyle(table, field, entry.destination, true);
    }
  }
}

/** Inserts the original grand-total rows and updates deferred coordinates for a summary above. @param table - Worksheet. @param tab - Sheet number. @param param - Original subtotal settings. @param levels - Active contiguous group count. @param entries - Existing deferred group formula rows. @param last - Last data row with inserted group results. @returns Last result row and insertion status. */
function InsertGrandTotals(
  table: ScTable,
  tab: number,
  param: ScSubTotalParam,
  levels: number,
  entries: RowEntry[],
  last: number,
): readonly [number, boolean] {
  const first = entries[0];
  if (!first) return [last, true];
  const doc = table.GetDoc();
  let endRow = 0;
  let endFormula = 0;
  for (const entry of entries) {
    if (!param.bSummaryBelow) {
      entry.destination += levels;
      entry.formulaEnd += levels;
      entry.formulaStart += levels - entry.group;
      entry.start += levels;
    }
    endRow = Math.max(endRow, entry.destination);
    endFormula = endFormula < entry.formulaEnd ? entry.formulaEnd : endRow;
  }
  const start = first.start;
  const startFormula = first.formulaStart;
  let inserted = true;
  for (let level = levels - 1; level >= 0; level--) {
    const group = param.aGroups[level];
    const fn = group?.pSubTotals[0]?.[1];
    if (!group || fn === undefined) continue;
    const above = start - level - 1;
    const destination = param.bSummaryBelow ? ++endRow : above;
    const entry = {
      group: level,
      start: param.bSummaryBelow ? start : above,
      destination,
      formulaStart: param.bSummaryBelow ? startFormula : startFormula - level - 1,
      formulaEnd: endFormula,
    };
    if (param.bSummaryBelow) endFormula++;
    inserted = doc.InsertRow(0, tab, doc.MaxCol(), tab, destination, 1);
    if (inserted) {
      entries.push(entry);
      last++;
      DBShowRows(table, tab, destination, destination, true);
      SetResultLabel(table, tab, group.nField, destination, resultLabels[fn]?.[1] ?? "(empty)");
    }
  }
  return [last, inserted];
}

/** Writes the native Result label to its grouping field. @param table - Worksheet. @param tab - Sheet number. @param col - Grouping column. @param row - Result row. @param label - Formatted group output. @returns Nothing. */
function SetResultLabel(
  table: ScTable,
  tab: number,
  col: number,
  row: number,
  label: string,
): void {
  const value = unicode(label);
  try {
    table.GetDoc().SetString(col, row, tab, value);
    ApplyResultStyle(table, col, row);
  } finally {
    value.dispose();
  }
}

/** Inserts worksheet subtotal rows and formulas using the original inside-out group iteration. @param table - Native worksheet. @param tab - Sheet index. @param param - Mutable original subtotal descriptor. @returns Whether worksheet rows could be inserted. */
export function DoSubTotals(table: ScTable, tab: number, param: ScSubTotalParam): boolean {
  const doc = table.GetDoc();
  const { nCol1, nCol2, nRow1, aGroups, bSummaryBelow, bCaseSens } = param;
  const first = nRow1 + 1;
  if (first > param.nRow2) return true;
  const source = new ScRange(nCol1, first, tab, nCol2, param.nRow2, tab);
  let last = param.nRow2 - GetEmptyLinesInBlock(table, source, FillDir.FILL_TO_BOTTOM);
  let levels = 0;
  while (aGroups[levels]?.bActive) levels++;
  if (!levels) return true;

  const entries: RowEntry[] = [];
  let inserted = true;
  for (let level = 0; level < levels && inserted; level++) {
    const groupNumber = levels - level - 1;
    const group = aGroups[groupNumber];
    if (!group?.pSubTotals.length) continue;
    const parents = aGroups.slice(0, groupNumber + 1);
    const above = bSummaryBelow ? first : first + level;
    let start = above;
    const initial = parents.map(
      /** Reads the parent labels at the start of this group. @param parent - Group field. @returns Display and comparison labels. */
      (parent) => GetGroupLabel(table, tab, parent.nField, above, bCaseSens),
    );
    let labels = initial;
    let visible = false;
    for (let row = above; row <= last + 1 && inserted; row++) {
      let changed = row > last;
      if (!changed) {
        changed = parents.some(
          /** Detects a parent change while preserving source blank handling. @param parent - Native parent field. @param index - Parent position. @returns Whether its label differs. */
          (parent, index) => {
            const key = GetGroupLabel(table, tab, parent.nField, row, bCaseSens)[1];
            return (!!key || param.bDoSort) && key !== labels[index]?.[1];
          },
        );
        if (changed && levels > 1)
          changed = !entries.some(
            /** Skips previously generated subtotal rows. @param entry - Earlier group result. @returns Whether it occupies the candidate row. */
            (entry) => entry.destination === row,
          );
      }
      if (changed) {
        const destination = bSummaryBelow ? row : start;
        inserted = doc.InsertRow(0, tab, doc.MaxCol(), tab, destination, 1);
        DBShowRows(table, tab, destination, destination, visible);
        if (param.bPagebreak && row < doc.MaxRow() && start !== first && level === 0)
          table.SetRowBreak(start, false, true);
        if (!inserted) break;
        for (const previous of entries) {
          if (destination <= previous.start) previous.start++;
          if (destination <= previous.destination) previous.destination++;
          if (destination <= previous.formulaStart) previous.formulaStart++;
          if (destination <= previous.formulaEnd) previous.formulaEnd++;
        }
        entries.push({
          group: groupNumber,
          start,
          destination,
          formulaStart: bSummaryBelow ? start : start + 1,
          formulaEnd: bSummaryBelow ? row - 1 : row === last + 1 ? row : row - level,
        });
        const fn = group.pSubTotals[0]?.[1] ?? ScSubTotalFunc.NONE;
        const suffix =
          group.pSubTotals.length === 1 ? (resultLabels[fn]?.[0] ?? "(empty)") : "Result";
        SetResultLabel(
          table,
          tab,
          group.nField,
          destination,
          (labels.at(-1)?.[0] || "(empty)") + " " + suffix,
        );
        row++;
        last++;
        start = row;
        labels = parents.map(
          /** Reads labels from the next candidate block. @param parent - Native parent field. @returns Display and comparison labels. */
          (parent) => GetGroupLabel(table, tab, parent.nField, row, bCaseSens),
        );
      }
      visible = !table.getFilterData().rowFiltered(row);
    }
  }

  if (entries.length)
    [last, inserted] = InsertGrandTotals(table, tab, param, levels, entries, last);
  InsertResultFormulas(table, tab, param, entries);
  if (inserted && last >= first)
    table.DoAutoOutline(new ScRange(nCol1, first, tab, nCol2, last, tab));
  param.nRow2 = last;
  return inserted;
}
