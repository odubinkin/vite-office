/** @fileoverview Native ScTable simple fill over an edge strip and its destination. */
import { SfxHintId } from "../../../../svl/inc/hint";
import { ScAddress, ScRange } from "../../../inc/address";
import type { ScCondFormatItem } from "../../../inc/attrib";
import { CellTextAttr } from "../../../inc/celltextattr";
import { RowSpan } from "../../../inc/columnspanset";
import { type ScFormulaCell, ScMatrixMode } from "../../../inc/formulacell";
import { EndListeningContext, StartListeningContext } from "../../../inc/listenercontext";
import { CellType, FillDir, InsertDeleteFlags } from "../../../inc/global";
import { ScRangeList } from "../../../inc/rangelst";
import { ColumnBlockPositionSet } from "../../../inc/mtvelements";
import { ATTR_CONDITIONAL } from "../../../inc/scitems";
import { ScCellValue } from "./cellvalue";
import { CellAttributeHolder, type ScPatternAttr } from "./patattr";
import type { ScTable } from "./table";

/** Inclusive visible range along the chosen fill axis. */
type AxisRun = readonly [first: number, last: number];

/** Lists the native visible spans of one axis inside a fill destination. @param table - Sheet. @param vertical - Whether the coordinates denote rows. @param first - First destination coordinate. @param last - Last destination coordinate. @returns Ordered visible spans. */
function visibleRuns(table: ScTable, vertical: boolean, first: number, last: number): AxisRun[] {
  const runs: AxisRun[] = [];
  const end: [number] = [first];
  for (let position = first; position <= last; position = end[0] + 1) {
    const hidden = vertical
      ? table.RowHidden(position, undefined, end)
      : table.ColHidden(position, undefined, end);
    if (!hidden) runs.push([position, Math.min(last, end[0])]);
  }
  return runs;
}

/** Compares visible axis spans with the requested whole axis. @param runs - Visible spans. @param first - Span start. @param last - Span end. @returns Whether any coordinate is hidden. */
function hasHidden(runs: readonly AxisRun[], first: number, last: number): boolean {
  return runs.length !== 1 || runs[0]?.[0] !== first || runs[0][1] !== last;
}

/** Applies the original IsDataFiltered visibility rule to both axes. @param table - Worksheet. @param left - First column. @param top - First row. @param right - Last column. @param bottom - Last row. @returns Whether any coordinate is hidden. */
export function HasHiddenFillCells(
  table: ScTable,
  left: number,
  top: number,
  right: number,
  bottom: number,
): boolean {
  const end: [number] = [top];
  if (table.RowHidden(top, undefined, end) || end[0] < bottom) return true;
  end[0] = left;
  return table.ColHidden(left, undefined, end) || end[0] < right;
}

/** Assigns the complete source pattern and extends its conditional format ranges. @param table - Sheet. @param tab - Sheet index. @param column - Destination column. @param first - Destination first row. @param last - Destination last row. @param pattern - Source pattern. @returns Nothing. */
export function SetPatternAreaCondFormat(
  table: ScTable,
  tab: number,
  column: number,
  first: number,
  last: number,
  pattern: ScPatternAttr,
): void {
  const currentEnd: [number] = [first];
  const current = table.GetColumnData(column).GetPatternRange([first], currentEnd, first);
  if (current !== pattern || currentEnd[0] < last) {
    const holder = new CellAttributeHolder(pattern);
    try {
      table.CreateColumnIfNotExists(column).SetPatternArea(first, last, holder);
    } finally {
      holder.Dispose();
    }
  }
  ExtendFillConditionalFormats(table, new ScRange(column, first, tab, column, last, tab), pattern);
}

/** Adds the filled positions to the original conditional formats in a copied pattern. @param table - Destination sheet. @param range - Newly painted positions. @param pattern - Source pattern. @returns Nothing. */
export function ExtendFillConditionalFormats(
  table: ScTable,
  range: ScRange,
  pattern: ScPatternAttr,
): void {
  const keys = (pattern.GetItem(ATTR_CONDITIONAL) as ScCondFormatItem).GetCondFormatData();
  for (const key of keys) {
    const format = table.GetCondFormList().GetFormat(key);
    if (!format) continue;
    const ranges = new ScRangeList(format.GetRange());
    ranges.Join(range);
    format.SetRange(ranges);
  }
}

/** Writes one source cell through the native content owner, updating relative formula addresses. @param table - Sheet. @param source - Owned copy of the source cell. @param dest - Destination coordinate. @returns Nothing. */
export function FillSeriesSimple(table: ScTable, source: ScCellValue, dest: ScAddress): void {
  const col = dest.Col();
  const row = dest.Row();
  switch (source.getType()) {
    case CellType.CELLTYPE_VALUE:
      table.SetValue(col, row, source.getDouble());
      break;
    case CellType.CELLTYPE_STRING:
      table.SetRawString(col, row, source.getSharedString());
      break;
    case CellType.CELLTYPE_EDIT:
      table.SetEditText(col, row, source.getEditText()?.Clone() ?? null);
      break;
    case CellType.CELLTYPE_FORMULA: {
      const formula = source.getFormula();
      if (formula) table.SetFormulaCell(col, row, formula.Clone(dest));
      break;
    }
  }
}

/** Copies a filtered or contiguous formula column using the actual shared-group span owner. @param table - Sheet. @param tab - Native tab. @param col - Destination column. @param source - Borrowed original formula. @param runs - Visible destination spans. @returns Nothing. */
function FillFormulaVertical(
  table: ScTable,
  tab: number,
  col: number,
  source: ScFormulaCell,
  runs: readonly AxisRun[],
): void {
  const first = runs[0];
  const last = runs.at(-1);
  if (!first || !last) return;
  const column = table.CreateColumnIfNotExists(col);
  const doc = table.GetDoc();
  const deleteFlags =
    InsertDeleteFlags.VALUE |
    InsertDeleteFlags.DATETIME |
    InsertDeleteFlags.STRING |
    InsertDeleteFlags.FORMULA |
    InsertDeleteFlags.OUTLINE;
  for (const [top, bottom] of runs) column.DeleteArea(top, bottom, deleteFlags, false);
  column.CloneFormulaCell(
    source,
    new CellTextAttr(),
    runs.map(
      /** Preserves one formula group span per visible row interval. @param run - Visible rows. @returns Native extent. */
      ([top, bottom]) => new RowSpan(top, bottom),
    ),
  );
  const positions = new ColumnBlockPositionSet(doc);
  const start = new StartListeningContext(doc, positions);
  const end = new EndListeningContext(doc, positions);
  const startRow: [number] = [first[0]];
  const endRow: [number] = [last[1]];
  column.EndListeningFormulaCells(end, first[0], last[1], startRow, endRow);
  column.StartListeningFormulaCells(start, end, startRow[0], endRow[0]);
  for (const [top, bottom] of runs) {
    for (let row = top; row <= bottom; row++) column.GetFormulaCell(row)?.SetDirty();
    doc.BroadcastCells(new ScRange(col, top, tab, col, bottom, tab), SfxHintId.ScDataChanged);
  }
}

/** Implements the source FillSeries branch for FILL_SIMPLE. @param table - Sheet. @param tab - Sheet index. @param source - One-row or one-column source strip. @param range - Destination excluding the source. @param direction - Native fill direction. @returns Nothing. */
export function FillSimple(
  table: ScTable,
  tab: number,
  source: ScRange,
  range: ScRange,
  direction: FillDir,
): void {
  const { aStart, aEnd } = range;
  const left = aStart.Col();
  const top = aStart.Row();
  const right = aEnd.Col();
  const bottom = aEnd.Row();
  const rows = visibleRuns(table, true, top, bottom);
  const columns = visibleRuns(table, false, left, right);
  const entire = !hasHidden(rows, top, bottom) && !hasHidden(columns, left, right);
  if (entire) table.DeleteArea(left, top, right, bottom, InsertDeleteFlags.AUTOFILL);

  if (direction === FillDir.FILL_TO_BOTTOM || direction === FillDir.FILL_TO_TOP) {
    const sourceRow = source.aStart.Row();
    for (let col = left; col <= right; col++) {
      const cell = new ScCellValue(table.GetRefCellValue(col, sourceRow));
      try {
        const attributes = table.GetPattern(col, sourceRow);
        for (const [first, last] of rows)
          if (attributes) SetPatternAreaCondFormat(table, tab, col, first, last, attributes);
        if (cell.isEmpty()) continue;
        const formula = cell.getType() === CellType.CELLTYPE_FORMULA ? cell.getFormula() : null;
        if (formula?.GetMatrixFlag() === ScMatrixMode.NONE)
          FillFormulaVertical(table, tab, col, formula, rows);
        else {
          for (const [first, last] of rows)
            for (let row = first; row <= last; row++)
              FillSeriesSimple(table, cell, new ScAddress(col, row, tab));
        }
      } finally {
        cell.clear();
      }
    }
  } else {
    const sourceColumn = source.aStart.Col();
    for (let row = top; row <= bottom; row++) {
      const cell = new ScCellValue(table.GetRefCellValue(sourceColumn, row));
      try {
        const attributes = table.GetPattern(sourceColumn, row);
        for (const [first, last] of columns) {
          for (let col = first; col <= last; col++) {
            if (attributes) SetPatternAreaCondFormat(table, tab, col, row, row, attributes);
            if (!cell.isEmpty()) FillSeriesSimple(table, cell, new ScAddress(col, row, tab));
          }
        }
      } finally {
        cell.clear();
      }
    }
  }
}
