/** @fileoverview Original Calc clipboard cell and attribute transposition in table2.cxx. */
import type { NoteEntry } from "../../../inc/postit";
import { SvxBoxItem, SvxBoxItemLine } from "../../../../editeng/source/items/frmitems";
import { SfxItemState } from "../../../../svl/inc/itemset";
import { CreateClipboardLink } from "./clipboard.link";
import { ParseBlock } from "../../../inc/mtvfunctions";
import { element_type_empty } from "../../../inc/mtvelements";
import { ScAddress, type ScRange } from "../../../inc/address";
import { CellType, InsertDeleteFlags } from "../../../inc/global";
import { ATTR_BORDER, ATTR_MERGE, ATTR_MERGE_FLAG } from "../../../inc/scitems";
import { ScMergeAttr, ScMergeFlagAttr, ScMF } from "../../../inc/attrib";
import type { ScColumn } from "../../../inc/column";
import { ScFormulaCell, ScMatrixMode } from "../../../inc/formulacell";
import { ScHorizontalCellIterator } from "../../../inc/dociter";
import { CellAttributeHolder, ScPatternAttr } from "../../../inc/patattr";
import type { ScTable } from "../../../inc/table";

const rotatedEdges = [
  [SvxBoxItemLine.TOP, SvxBoxItemLine.LEFT],
  [SvxBoxItemLine.LEFT, SvxBoxItemLine.TOP],
  [SvxBoxItemLine.BOTTOM, SvxBoxItemLine.RIGHT],
  [SvxBoxItemLine.RIGHT, SvxBoxItemLine.BOTTOM],
] as const;

/** Rotates hard borders and merge dimensions and clears the original overlap flags. @param pattern - Source cell pattern. @param maxWidth - Original remaining column span. @param maxHeight - Original remaining row span. @returns Owned replacement when a change is needed. */
function TransposePattern(
  pattern: ScPatternAttr,
  maxWidth: number,
  maxHeight: number,
): ScPatternAttr | undefined {
  const set = pattern.GetItemSet();
  if (
    [ATTR_BORDER, ATTR_MERGE, ATTR_MERGE_FLAG].every(
      /** Checks whether a transpose-sensitive native item falls back to its default. @param which - Native item identifier. @returns Whether the current item is unset. */ (
        which,
      ) => set.GetItemState(which, false) === SfxItemState.DEFAULT,
    )
  )
    return undefined;
  const border = pattern.GetItem(ATTR_BORDER) as SvxBoxItem;
  const merge = pattern.GetItem(ATTR_MERGE) as ScMergeAttr;
  const flags = pattern.GetItem(ATTR_MERGE_FLAG) as ScMergeFlagAttr;
  const hasBorder = border.GetTop() || border.GetBottom() || border.GetLeft() || border.GetRight();
  if (!hasBorder && !merge.IsMerged() && !flags.IsOverlapped()) return undefined;
  const rotated = new ScPatternAttr(pattern);
  if (hasBorder) {
    const box = new SvxBoxItem(ATTR_BORDER);
    for (const [from, to] of rotatedEdges) {
      box.SetLine(border.GetLine(from), to);
      box.SetDistance(border.GetDistance(from), to);
    }
    rotated.ItemSetPut(box);
  }
  if (merge.IsMerged())
    rotated.ItemSetPut(
      new ScMergeAttr(
        Math.min(merge.GetRowMerge(), maxWidth),
        Math.min(merge.GetColMerge(), maxHeight),
      ),
    );
  if (flags.IsOverlapped()) {
    const other = flags.GetValue() & ~(ScMF.Hor | ScMF.Ver);
    if (other) rotated.ItemSetPut(new ScMergeFlagAttr(other));
    else rotated.ItemSetClearItem(ATTR_MERGE_FLAG);
  }
  return rotated;
}

/** Maps one stored source row to the next visible transposed column. @param table - Source sheet. @param tab - Sheet index. @param first - Original starting row. @param row - Source row. @param includeFiltered - Whether to retain filtered rows. @returns Offset or undefined for a filtered row. */
function TransposedColumnOffset(
  table: ScTable,
  tab: number,
  first: number,
  row: number,
  includeFiltered: boolean,
): number | undefined {
  if (includeFiltered) return row - first;
  const doc = table.GetDoc();
  if (doc.RowFiltered(row, tab)) return undefined;
  return row === first ? 0 : doc.CountNonFilteredRows(first, row - 1, tab);
}

/** Transposes nondefault attribute runs, applying the source border permutation. @param column - Source column. @param target - Target clipboard sheet. @param range - Original rectangle. @param source - Source sheet. @param startRow - Combined source row. @param offset - Packed previous rows. @param includeFiltered - Whether to retain filtered rows. @returns Nothing. */
function TransposeColPatterns(
  column: ScColumn,
  target: ScTable,
  range: ScRange,
  source: ScTable,
  startRow: number,
  offset: number,
  includeFiltered: boolean,
): void {
  const first = range.aStart;
  const end = range.aEnd.Row();
  const row = startRow + column.GetCol() - first.Col();
  const defaultPattern = column.GetDoc().getCellAttributeHelper().getDefaultCellAttribute();
  const runStart: [number] = [0];
  const runEnd: [number] = [0];
  for (let start = first.Row(); start <= end; start = runEnd[0] + 1) {
    const pattern = column.GetPatternRange(runStart, runEnd, start);
    if (!pattern) return;
    if (pattern === defaultPattern) continue;
    const last = Math.min(end, runEnd[0]);
    const doc = source.GetDoc();
    const rotated = TransposePattern(
      pattern,
      doc.MaxCol() + 1 - (last - first.Row()),
      doc.MaxRow() + 1 - (column.GetCol() - first.Col()),
    );
    const holder = new CellAttributeHolder(rotated ?? pattern, rotated !== undefined);
    try {
      for (let from = start; from <= last; ++from) {
        const col = TransposedColumnOffset(
          source,
          target["nTab"],
          first.Row(),
          from,
          includeFiltered,
        );
        if (col !== undefined) target.SetPattern(first.Col() + offset + col, row, holder);
      }
    } finally {
      holder.Dispose();
    }
  }
}

/** Transposes actual clipboard source rows into absolute worksheet references. @param source - Clipboard source column. @param table - Source sheet. @param target - Transposed sheet. @param range - Source area. @param startRow - Combined first row. @param offset - Packed preceding rows. @param includeFiltered - Whether to retain filtered rows. @param linkEmpty - Whether the native All mask is used. @returns Nothing. */
function TransposeLinkColumn(
  source: ScColumn,
  table: ScTable,
  target: ScTable,
  range: ScRange,
  startRow: number,
  offset: number,
  includeFiltered: boolean,
  linkEmpty: boolean,
): void {
  const first = range.aStart;
  const tab = target["nTab"];
  const doc = target.GetDoc();
  const y = startRow + source.GetCol() - first.Col();
  const store = source.GetCellStore();
  ParseBlock(
    store.cbegin(),
    store,
    {
      /** Transfers an occupied block or the original All-mode empty block. @param node - Actual source run. @param local - Start inside run. @param length - Run length after clipping. @returns Nothing. */
      call(node, local, length) {
        const empty = node.type === element_type_empty;
        if (empty && !linkEmpty) return;
        const top = node.position + local;
        for (let row = top; row < top + length; ++row) {
          const column = TransposedColumnOffset(table, tab, first.Row(), row, includeFiltered);
          if (column === undefined) continue;
          // The native empty-run overload uses the run start rather than its current row.
          const sourceRow = empty ? top : row;
          const x = first.Col() + offset + column + sourceRow - row;
          if (!doc.ValidColRow(x, y)) continue;
          const address = new ScAddress(source.GetCol(), sourceRow, tab);
          target.SetFormulaCell(x, y, CreateClipboardLink(doc, address, new ScAddress(x, y, tab)));
        }
      },
    },
    first.Row(),
    range.aEnd.Row(),
  );
}

/** Transposes the source sheet's stored cells and patterns at the original clip origin. @param source - Source clipboard table. @param target - Temporary clipboard table. @param range - Original rectangle. @param flags - Native insertion mask. @param startRow - Combined source row. @param offset - Packed previous rows. @param includeFiltered - Whether to retain filtered rows. @param asLink - Whether to install absolute source references. @returns Nothing. */
export function TransposeTableClip(
  source: ScTable,
  target: ScTable,
  range: ScRange,
  flags: InsertDeleteFlags,
  startRow = range.aStart.Row(),
  offset = 0,
  includeFiltered = true,
  asLink = false,
): void {
  const doc = target.GetDoc();
  const { aStart, aEnd } = range;
  const tab = target["nTab"];
  const end = source.ClampToAllocatedColumns(aEnd.Col());
  if (asLink) {
    for (let col = aStart.Col(); col <= end; ++col) {
      const column = source.FetchColumn(col);
      if (column)
        TransposeLinkColumn(
          column,
          source,
          target,
          range,
          startRow,
          offset,
          includeFiltered,
          flags === InsertDeleteFlags.ALL,
        );
    }
  } else {
    const cells = new ScHorizontalCellIterator(
      source.GetDoc(),
      tab,
      aStart.Col(),
      aStart.Row(),
      aEnd.Col(),
      aEnd.Row(),
    );
    const col: [number] = [0];
    const row: [number] = [0];
    for (let cell = cells.GetNext(col, row); cell; cell = cells.GetNext(col, row)) {
      const column = TransposedColumnOffset(source, tab, aStart.Row(), row[0], includeFiltered);
      if (column === undefined) continue;
      const x = aStart.Col() + offset + column;
      const y = startRow + col[0] - aStart.Col();
      switch (cell.getType()) {
        case CellType.CELLTYPE_VALUE:
          target.SetValue(x, y, cell.getDouble());
          break;
        case CellType.CELLTYPE_STRING: {
          const string = cell.getSharedString();
          if (string) target.SetRawString(x, y, string);
          break;
        }
        case CellType.CELLTYPE_EDIT:
          target.SetEditText(x, y, cell.getEditText()?.Clone() ?? null);
          break;
        case CellType.CELLTYPE_FORMULA: {
          const formula = cell.getFormula();
          if (!formula) break;
          if (formula.GetMatrixFlag() !== ScMatrixMode.NONE)
            throw Error("Transposition of matrix clipboard cells is not implemented");
          const rotated = new ScFormulaCell(formula, doc, new ScAddress(x, y, tab));
          rotated.TransposeReference();
          target.SetFormulaCell(x, y, rotated);
          break;
        }
      }
    }
  }
  if (flags & InsertDeleteFlags.NOTE) {
    const notes: NoteEntry[] = [];
    source.GetNotesInRange(range, notes);
    for (const { maPos, mpNote } of notes) {
      const col = TransposedColumnOffset(source, tab, aStart.Row(), maPos.Row(), includeFiltered);
      if (col !== undefined)
        target.SetNote(
          aStart.Col() + offset + col,
          startRow + maPos.Col() - aStart.Col(),
          mpNote.Clone(),
        );
    }
  }
  if (flags & InsertDeleteFlags.ATTRIB) {
    for (let col = aStart.Col(); col <= end; ++col) {
      const column = source.FetchColumn(col);
      if (column)
        TransposeColPatterns(column, target, range, source, startRow, offset, includeFiltered);
    }
  }
}
