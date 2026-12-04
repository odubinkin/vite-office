/** @fileoverview Original column4.cxx group-listening block handler,including partial-span backtracking and excess-member teardown. */
import { ScCellFormat } from "../tool/cellform";
import { ScRefCellValue } from "../../../inc/cellvalue";
import { CellAttributeHolder, type ScPatternAttr } from "../../../inc/patattr";
import { ScRange } from "../../../inc/address";
import type { ScRangeList } from "../../../inc/rangelst";
import type { ScCondFormatItem, ScProtectionAttr } from "../../../inc/attrib";
import { ATTR_CONDITIONAL, ATTR_PROTECTION } from "../../../inc/scitems";
import { SvtScriptType } from "../../../../svl/inc/languageoptions";
import { element_type_empty } from "../../../../external/mdds/include/mdds/multi_type_vector/types";
import { element_type_celltextattr, celltextattr_block } from "../../../inc/mtvelements";
import type { Color } from "../../../../tools/inc/color";

import {
  ParseBlock,
  ProcessBlock,
  type BlockFunction,
  type CellStoreNode,
} from "../../../inc/mtvfunctions";
import {
  formula_block,
  element_type_formula,
  element_type_numeric,
  element_type_string,
  element_type_edittext,
} from "../../../inc/mtvelements";
import type { base_element_block } from "../../../../external/mdds/include/mdds/multi_type_vector/types";
import { ScFormulaCell, ScFormulaCellGroup, ScMatrixMode } from "../../../inc/formulacell";
import { IsClipboardPasteMask, type CopyFromClipContext } from "../../../inc/clipcontext";
import { CellType, InsertDeleteFlags } from "../../../inc/global";
import { MultiDataCellState } from "../../../inc/types";
import { GetClipNonEmptySpans } from "./column3.clip";
import { RowSpan, type ColumnSpanSet } from "../../../inc/columnspanset";
import { string_element_callbacks } from "../../../inc/mtvelements";
import { double_element_callbacks } from "../../../../external/mdds/include/mdds/multi_type_vector/standard_element_blocks";
import { ScAddress } from "../../../inc/address";
import { CellTextAttr } from "../../../inc/celltextattr";
import {
  type CellStoreType,
  type CellTextAttrStoreType,
  ColumnBlockPosition,
  formula_element_callbacks,
  celltextattr_element_callbacks,
} from "../../../inc/mtvelements";
import {
  delayed_delete_vector,
  delayed_delete_vector_iterator,
} from "../../../../external/mdds/include/mdds/multi_type_vector/delayed_delete_vector";
import type { ScColumn } from "../../../inc/column";
import { SfxHintId } from "../../../../svl/inc/hint";
import { DeleteCells, StartListeners } from "./column3";
import { SharedFormulaUtil } from "../../../inc/sharedformula";
import { EndListeningContext, StartListeningContext } from "../../../inc/listenercontext";

/** Counts occupied typed blocks until the source result becomes multiple. @param this - Actual column. @param first - First row. @param last - Last row. @param firstData - Output row for a data cell. @returns Source occupancy state. */
export function HasDataCellsInRange(
  this: ScColumn,
  first: number,
  last: number,
  firstData: [number],
): number {
  const store = this.GetCellStore(),
    start = store.cposition(first);
  const { Empty, HasOneCell, HasMultipleCells } = MultiDataCellState.StateType;
  let row = first,
    offset = start.second,
    state: number = Empty;
  for (const it = start.first; !it.equals(store.cend()) && row <= last; it.increment()) {
    const block = it.get();
    const count = block.size - offset;
    if (block.type !== element_type_empty) {
      if (Math.min(count, last - row + 1) > 1) {
        firstData[0] = row;
        return HasMultipleCells;
      }
      if (state === HasOneCell) return HasMultipleCells;
      firstData[0] = row;
      state = HasOneCell;
    }
    row += count;
    offset = 0;
  }
  return state;
}
/** Reads the native cell discriminator from the actual typed block. @param this - Column. @param row - Row. @returns Cell type. */
export function GetCellType(this: ScColumn, row: number): CellType {
  const kind = this.GetCellStore().get_type(row);
  return kind === element_type_numeric
    ? CellType.CELLTYPE_VALUE
    : kind === element_type_string
      ? CellType.CELLTYPE_STRING
      : kind === element_type_edittext
        ? CellType.CELLTYPE_EDIT
        : kind === element_type_formula
          ? CellType.CELLTYPE_FORMULA
          : CellType.CELLTYPE_NONE;
}
/** Original handler subscribes actual groups without replacing areas with per-cell listeners. */
export class StartListeningFormulaCellsHandler implements BlockFunction {
  private mnStartRow = -1;
  /** Borrows actual contexts. @param start - Start context. @param end - End context. @returns Handler. */
  constructor(
    private readonly start: StartListeningContext,
    private readonly end: EndListeningContext,
  ) {}
  /** Original partial-block span may begin/end within a group. @param node - Actual store node. @param offset - Native offset. @param size - Native span count. @returns Nothing. */
  call(node: CellStoreNode, offset: number, size: number): void {
    if (node.type !== element_type_formula) return;
    this.mnStartRow = node.position + offset;
    const data = node.data as base_element_block;
    let index = offset;
    const first = formula_block.at(data, index) as ScFormulaCell;
    if (first.IsShared() && !first.IsSharedTop()) {
      const back = first.aPos.Row() - first.GetSharedTopRow();
      if (back > 0) {
        if (back > offset) throw new Error("Shared top precedes formula block.");
        index -= back;
        for (let extra = index; extra < offset; extra++)
          (formula_block.at(data, extra) as ScFormulaCell).EndListeningTo(this.end);
        this.mnStartRow -= back;
      }
    }
    for (; index < offset + size; index++) {
      const cell = formula_block.at(data, index) as ScFormulaCell;
      if (!cell.IsSharedTop()) {
        if (cell.IsShared()) throw new Error("Expected singleton or shared top.");
        cell.StartListeningTo(this.start);
        continue;
      }
      const groupEnd = index - offset + cell.GetSharedLength();
      if (groupEnd > size) {
        const excess = groupEnd - size,
          end = index + cell.GetSharedLength();
        for (let extra = end - excess; extra < end; extra++)
          (formula_block.at(data, extra) as ScFormulaCell).EndListeningTo(this.end);
        SharedFormulaUtil.startListeningAsGroup(
          this.start,
          formula_block.data(data).advance(index),
        );
        index = offset + size - 1;
      } else {
        SharedFormulaUtil.startListeningAsGroup(
          this.start,
          formula_block.data(data).advance(index),
        );
        index += cell.GetSharedLength() - 1;
      }
    }
  }
}
/** Original whole-column block count avoids scanning absent formulas. @param this - Actual column. @param start - Start context. @param end - End context. @param first - First row. @param last - Last row. @returns Nothing. */
export function StartListeningFormulaCells(
  this: ScColumn,
  start: StartListeningContext,
  end: EndListeningContext,
  first: number,
  last: number,
): void {
  if (!this.HasFormulaCell()) return;
  const cells = this.GetCellStore();
  ProcessBlock(
    cells.begin(),
    cells,
    new StartListeningFormulaCellsHandler(start, end),
    first,
    last,
  );
}

/** Original CloneFormulaCell span insertion creates one real shared code owner per shareable span,then joins its boundaries. @param this - Destination column. @param args - Original block/source/metadata/spans or source/metadata/spans overload. @returns Nothing. */
export function CloneFormulaCell(
  this: ScColumn,
  ...args:
    | [ScFormulaCell, CellTextAttr, readonly RowSpan[]]
    | [ColumnBlockPosition, ScFormulaCell, CellTextAttr, readonly RowSpan[]]
): void {
  const hinted = args[0] instanceof ColumnBlockPosition,
    block = hinted ? (args[0] as ColumnBlockPosition) : undefined,
    source = args[hinted ? 1 : 0] as ScFormulaCell,
    attr = args[hinted ? 2 : 1] as CellTextAttr,
    spans = args[hinted ? 3 : 2] as readonly RowSpan[];
  if (source.GetMatrixFlag() !== ScMatrixMode.NONE)
    throw new Error("Matrix clipboard cloning is not implemented");
  const position = block ?? new ColumnBlockPosition();
  if (!block) this.InitBlockPosition(position);
  const doc = this.GetDoc();
  for (const span of spans) {
    const length = span.mnRow2 - span.mnRow1 + 1;
    if (length <= 0) throw new Error("Formula clone span must be nonempty");
    const formulas: ScFormulaCell[] = [],
      first = new ScAddress(this.GetCol(), span.mnRow1, this.GetTab());
    if (length === 1 || !source.GetCode().IsShareable()) {
      for (let index = 0; index < length; ++index) {
        formulas.push(new ScFormulaCell(source, doc, first));
        first.IncRow();
      }
    } else {
      const group = new ScFormulaCellGroup();
      group.setCode(source.GetCode());
      group.compileCode(doc, first, doc.GetGrammar());
      for (let index = 0; index < length; ++index) {
        const cell = new ScFormulaCell(doc, first, group, doc.GetGrammar());
        if (index === 0) {
          group.mpTopCell = cell;
          group.mnLength = length;
        }
        formulas.push(cell);
        first.IncRow();
      }
    }
    const storage = { values: formulas, size: length };
    position.miCellPos = this["maCells"].set(
      position.miCellPos as ReturnType<CellStoreType["begin"]>,
      span.mnRow1,
      new delayed_delete_vector_iterator(storage, 0),
      new delayed_delete_vector_iterator(storage, length),
      formula_element_callbacks,
    );
    let cellPosition = this["maCells"].position(position.miCellPos, span.mnRow1);
    this.JoinNewFormulaCell(cellPosition, this.GetFormulaCell(span.mnRow1) as ScFormulaCell);
    cellPosition = this["maCells"].position(cellPosition.first, span.mnRow2);
    this.JoinNewFormulaCell(cellPosition, this.GetFormulaCell(span.mnRow2) as ScFormulaCell);
    const attrs = {
      values: Array.from(
        { length },
        /** Copies native text metadata by value. @returns Metadata. */ () =>
          new CellTextAttr(attr),
      ),
      size: length,
    };
    position.miCellTextAttrPos = this["maCellTextAttrs"].set(
      position.miCellTextAttrPos as ReturnType<CellTextAttrStoreType["begin"]>,
      span.mnRow1,
      new delayed_delete_vector_iterator(attrs, 0),
      new delayed_delete_vector_iterator(attrs, length),
      celltextattr_element_callbacks,
    );
  }
}

/** Original single-row repetition into cleared typed stores;default CONTENTS preserves destination patterns. @param this - Destination column. @param context - Actual paste context. @param row1 - First row. @param row2 - Last row. @param offset - Source column offset. @returns Nothing. */
export function CopyOneCellFromClip(
  this: ScColumn,
  context: CopyFromClipContext,
  row1: number,
  row2: number,
  offset: number,
): void {
  if (row1 > row2) throw new Error("Clipboard row span is reversed");
  const block = context.getBlockPosition(this.GetTab(), this.GetCol());
  if (!block) return;
  const source = context.getSingleCell(offset),
    attr = context.getSingleCellAttr(offset),
    length = row2 - row1 + 1;
  const pattern = context.getSingleCellPattern(offset);
  if (
    context.getInsertFlag() & InsertDeleteFlags.ATTRIB &&
    pattern &&
    (!context.isSkipEmptyCells() || source.getType() !== CellType.CELLTYPE_NONE)
  ) {
    const holder = new CellAttributeHolder(pattern);
    try {
      this["pAttrArray"].SetPatternArea(row1, row2, holder);
    } finally {
      holder.Dispose();
    }
  }
  const note = context.getSingleCellNote(offset);
  if (note && context.isCloneNotes())
    for (let row = row1; row <= row2; ++row) this.SetCellNote(row, note.Clone());
  if (source.getType() === CellType.CELLTYPE_FORMULA) {
    this.CloneFormulaCell(block, source.getFormula() as ScFormulaCell, attr, [
      new RowSpan(row1, row2),
    ]);
    return;
  }
  if (source.getType() === CellType.CELLTYPE_NONE) return;
  if (source.getType() === CellType.CELLTYPE_EDIT) {
    const value = source.getEditText();
    if (!value) return;
    for (let row = row1; row <= row2; ++row) this.SetEditText(row, value.Clone());
    this.InitBlockPosition(block);
  } else if (source.getType() === CellType.CELLTYPE_VALUE) {
    const storage = { values: Array<number>(length).fill(source.getDouble()), size: length };
    block.miCellPos = this["maCells"].set(
      block.miCellPos as ReturnType<CellStoreType["begin"]>,
      row1,
      new delayed_delete_vector_iterator(storage, 0),
      new delayed_delete_vector_iterator(storage, length),
      double_element_callbacks,
    );
  } else {
    const samePool = context.getClipDoc().GetPool() === this.GetDoc().GetPool(),
      interned = samePool
        ? null
        : this.GetDoc().GetSharedStringPool().intern(source.getSharedString().getString()),
      str = interned ?? source.getSharedString();
    const storage = {
      values: Array.from(
        { length },
        /** Borrows the source vector element until storage copies it. @returns Shared string. */ () =>
          str,
      ),
      size: length,
    };
    try {
      block.miCellPos = this["maCells"].set(
        block.miCellPos as ReturnType<CellStoreType["begin"]>,
        row1,
        new delayed_delete_vector_iterator(storage, 0),
        new delayed_delete_vector_iterator(storage, length),
        string_element_callbacks,
      );
    } finally {
      interned?.dispose();
    }
  }
  const attrs = {
    values: Array.from(
      { length },
      /** Copies native text metadata by value. @returns Metadata. */ () => new CellTextAttr(attr),
    ),
    size: length,
  };
  block.miCellTextAttrPos = this["maCellTextAttrs"].set(
    block.miCellTextAttrPos as ReturnType<CellTextAttrStoreType["begin"]>,
    row1,
    new delayed_delete_vector_iterator(attrs, 0),
    new delayed_delete_vector_iterator(attrs, length),
    celltextattr_element_callbacks,
  );
}

/** Native pre-paste deletion clears selected note and cell data and records broadcasts and surviving formula extents. @param this - Actual column. @param context - Native paste context. @param clipColumn - Actual source column. @param broadcasts - Deferred changed spans. @returns Nothing. */
export function DeleteBeforeCopyFromClip(
  this: ScColumn,
  context: CopyFromClipContext,
  clipColumn: ScColumn,
  broadcasts: ColumnSpanSet,
): void {
  const range = context.getDestRange(),
    doc = this.GetDoc();
  if (!doc.ValidRow(range.mnRow1) || !doc.ValidRow(range.mnRow2)) return;
  const position = context.getBlockPosition(this.GetTab(), this.GetCol());
  if (!position) return;
  const flags = context.getDeleteFlag();
  if (!IsClipboardPasteMask(flags))
    throw new Error("Nondefault pre-paste deletion is not implemented");
  if (!(flags & InsertDeleteFlags.CONTENTS)) return;
  /** Clears a destination span and records its original broadcast and listener spans. @param first - First row. @param last - Last row. @returns Nothing. */
  const remove =
    /** Deletes one contiguous run of cells using the column's native deletion path. @param first - First affected row. @param last - Last affected row. @returns Nothing. */ (
      first: number,
      last: number,
    ): void => {
      const result = this.DeleteCells(position, first, last, flags);
      broadcasts.set(doc, this.GetTab(), this.GetCol(), result.aDeletedRows, true);
      for (const [start, end] of result.aFormulaRanges)
        context.setListeningFormulaSpans(this.GetTab(), this.GetCol(), start, this.GetCol(), end);
      if (flags & InsertDeleteFlags.NOTE) {
        position.miCellNotePos = this["maCellNotes"].begin();
        this.DeleteCellNotes(position, first, last);
      }
    };
  if (!context.isSkipEmptyCells()) {
    remove(range.mnRow1, range.mnRow2);
    return;
  }
  const source = context.getClipDoc().GetClipParam().getWholeRange();
  const startRow = source.aStart.Row(),
    endRow = source.aEnd.Row();
  const spans = GetClipNonEmptySpans(clipColumn, startRow, endRow);
  if (!spans.length) return;
  for (let dy = range.mnRow1 - startRow; startRow + dy <= range.mnRow2; dy += endRow - startRow + 1)
    for (const { mnRow1, mnRow2 } of spans) {
      const first = mnRow1 + dy;
      if (first <= range.mnRow2) remove(first, Math.min(range.mnRow2, mnRow2 + dy));
    }
}

/** Original block handler ends whole intersected groups and retains source output sentinel behavior. */
export class EndListeningFormulaCellsHandler implements BlockFunction {
  private mnStartRow = -1;
  private mnEndRow = -1;
  /** Borrows the actual teardown context. @param mrEndCxt - Actual end-listening context. @returns Handler. */
  constructor(private readonly mrEndCxt: EndListeningContext) {}
  /** Original singleton/group traversal backtracks the first group and tears down excess end members. @param node - Actual store block. @param offset - First requested member. @param size - Requested count. @returns Nothing. */
  call(node: CellStoreNode, offset: number, size: number): void {
    if (node.type !== element_type_formula) return;
    this.mnStartRow = node.position + offset;
    const data = node.data as base_element_block;
    let index = offset;
    const first = formula_block.at(data, index) as ScFormulaCell;
    if (first.IsShared() && !first.IsSharedTop()) {
      const back = Math.max(0, first.aPos.Row() - first.GetSharedTopRow());
      index -= back;
      this.mnStartRow -= back;
    }
    for (; index < offset + size; ++index) {
      const cell = formula_block.at(data, index) as ScFormulaCell;
      if (!cell.IsSharedTop()) {
        cell.EndListeningTo(this.mrEndCxt);
        continue;
      }
      const endGroup = index - offset + cell.GetSharedLength();
      this.mnEndRow = node.position + offset + endGroup - 1;
      for (let member = index; member < index + cell.GetSharedLength(); ++member)
        (formula_block.at(data, member) as ScFormulaCell).EndListeningTo(this.mrEndCxt);
      if (endGroup > size) index = offset + size - 1;
      else index += cell.GetSharedLength() - 1;
    }
  }
  /** Original last visited block's start output. @returns Row or minus one. */
  getStartRow(): number {
    return this.mnStartRow;
  }
  /** Original last visited group's end output;singletons do not assign it. @returns Row or minus one. */
  getEndRow(): number {
    return this.mnEndRow;
  }
}
/** Original column4 group-aware end listening;an entirely formula-free column leaves output arguments untouched. @param this - Actual column. @param context - Actual teardown owner. @param first - First row. @param last - Last row. @param startRow - Optional native output. @param endRow - Optional native output. @returns Nothing. */
export function EndListeningFormulaCells(
  this: ScColumn,
  context: EndListeningContext,
  first: number,
  last: number,
  startRow: [number] | null = null,
  endRow: [number] | null = null,
): void {
  if (!this.HasFormulaCell()) return;
  const action = new EndListeningFormulaCellsHandler(context),
    cells = this.GetCellStore();
  ProcessBlock(cells.begin(), cells, action, first, last);
  if (startRow) startRow[0] = action.getStartRow();
  if (endRow) endRow[0] = action.getEndRow();
}

/** Original UpdateScriptTypes/ScriptTypeUpdater consumed path over actual nonempty cells and text-attribute cursors. The typed ParseAllNonEmpty dispatch is erased to this real block walk,without copying or reparsing cell storage. Conditional-result evaluation and CellStorageModified compute/stream caches remain unported. @param this - Actual column. @param first - First row. @param last - Last row. @returns Nothing. */
export function UpdateScriptTypes(this: ScColumn, first: number, last: number): void {
  const doc = this.GetDoc();
  if (!doc.ValidRow(first) || !doc.ValidRow(last) || first > last) return;
  const attrs = this.GetCellAttrStore(),
    cells = this.GetCellStore(),
    context = doc.GetNonThreadedContext(),
    position = new ScAddress(this.GetCol(), 0, this.GetTab());
  let attrCursor = attrs.begin();
  ParseBlock(
    cells.cbegin(),
    cells,
    {
      /** Original nonempty functor dispatch retains each addressed row and cached metadata. @param node - Borrowed cell block. @param offset - First element. @param size - Native run count. @returns Nothing. */
      call: (node, offset, size): void => {
        if (node.type === element_type_empty) return;
        for (let i = offset; i < offset + size; ++i) {
          const row = node.position + i,
            found = attrs.position(attrCursor, row);
          attrCursor = found.first;
          if (attrCursor.get().type !== element_type_celltextattr) continue;
          const attr = celltextattr_block.at(
            attrCursor.get().data as base_element_block,
            found.second,
          );
          if (attr.mnScriptType !== SvtScriptType.UNKNOWN) continue;
          // Every valid row has the actual attr-array default pattern;the source defensive null guard is unreachable in this admitted store invariant.
          const pattern = this.GetPattern(row) as ScPatternAttr;
          if (!(pattern.GetItem(ATTR_CONDITIONAL) as ScCondFormatItem).GetCondFormatData().empty())
            throw Error("Conditional-result script formatting is not implemented");
          position.SetRow(row);
          const cell = new ScRefCellValue(doc, position),
            color: [Color | null] = [null];
          const output = ScCellFormat.GetString(
            cell,
            pattern.GetNumberFormat(context),
            color,
            context,
            doc,
          );
          try {
            attr.mnScriptType = doc.GetStringScriptType(output);
          } finally {
            output.dispose();
          }
        }
      },
    },
    first,
    last,
  );
}

/** Original single-cell group teardown always ends the intersected group's listeners and records surviving boundary positions. @param this - Column. @param context - Actual end context. @param row - Target row. @param groups - Optional source position vector. @returns Nothing. */
export function EndListeningIntersectedGroup(
  this: ScColumn,
  context: EndListeningContext,
  row: number,
  groups: ScAddress[] | null,
): void {
  if (!this.GetDoc().ValidRow(row)) return;
  const position = this.GetCellStore().position(row),
    node = position.first.get();
  if (node.type !== element_type_formula) return;
  const cell = formula_block.at(node.data as base_element_block, position.second) as ScFormulaCell,
    group = cell.GetCellGroup();
  if (!group) return;
  cell.EndListeningTo(context);
  if (groups) {
    if (!cell.IsSharedTop()) groups.push(new ScAddress((group.mpTopCell as ScFormulaCell).aPos));
    const last = cell.GetSharedTopRow() + cell.GetSharedLength() - 1;
    if (row < last) groups.push(new ScAddress(this.GetCol(), last, this.GetTab()));
  }
}
/** Original column4 boundary-group teardown records real top/bottom addresses before deletion splits the groups. @param this - Actual column. @param context - Shared end context. @param first - First row. @param last - Last row. @param groups - Optional native output vector. @returns Nothing. */
export function EndListeningIntersectedGroups(
  this: ScColumn,
  context: EndListeningContext,
  first: number,
  last: number,
  groups: ScAddress[] | null,
): void {
  const cells = this.GetCellStore();
  let position = cells.position(first),
    node = position.first.get();
  if (node.type === element_type_formula) {
    const cell = formula_block.at(
        node.data as base_element_block,
        position.second,
      ) as ScFormulaCell,
      group = cell.GetCellGroup();
    if (group) {
      if (!cell.IsSharedTop()) cell.EndListeningTo(context);
      if (groups) groups.push(new ScAddress((group.mpTopCell as ScFormulaCell).aPos));
    }
  }
  position = cells.position(position.first, last);
  node = position.first.get();
  if (node.type !== element_type_formula) return;
  const cell = formula_block.at(node.data as base_element_block, position.second) as ScFormulaCell,
    group = cell.GetCellGroup();
  if (!group) return;
  if (!cell.IsSharedTop()) cell.EndListeningTo(context);
  if (groups) {
    const address = new ScAddress((group.mpTopCell as ScFormulaCell).aPos);
    address.IncRow(group.mnLength - 1);
    groups.push(address);
  }
}

/** Joins unlocked attribute runs within the original column span. @param this - Allocated column. @param first - First row. @param last - Last row. @param ranges - Native output. @returns Nothing. */
export function GetUnprotectedCells(
  this: ScColumn,
  first: number,
  last: number,
  ranges: ScRangeList,
): void {
  const start: [number] = [0],
    end: [number] = [0];
  const col = this.GetCol(),
    tab = this.GetTab();
  for (let row = first; row <= last; row = end[0] + 1) {
    const pattern = this.GetPatternRange(start, end, row);
    if (!pattern) break;
    if (!(pattern.GetItem(ATTR_PROTECTION) as ScProtectionAttr).GetProtection())
      ranges.Join(new ScRange(col, row, tab, col, Math.min(last, end[0]), tab));
  }
}

/** Writes a contiguous numeric range through the original ScColumn::SetValues stores. @param column - Target column. @param first - First row. @param values - Numeric replacements. @returns Nothing. */
export function SetValues(column: ScColumn, first: number, values: readonly number[]): void {
  const doc = column.GetDoc();
  const last = first + values.length - 1;
  if (values.length === 0 || !doc.ValidRow(first) || !doc.ValidRow(last)) return;
  const range = new ScRange(
    column.GetCol(),
    first,
    column.GetTab(),
    column.GetCol(),
    last,
    column.GetTab(),
  );
  const survivingGroups: ScAddress[] = [];
  if (!column.IsEmptyData(first, last)) {
    const context = new EndListeningContext(doc);
    EndListeningIntersectedGroups.call(column, context, first, last, survivingGroups);
    context.purgeEmptyBroadcasters();
    const position = new ColumnBlockPosition();
    column.InitBlockPosition(position);
    DeleteCells.call(
      column,
      position,
      first,
      last,
      InsertDeleteFlags.VALUE |
        InsertDeleteFlags.DATETIME |
        InsertDeleteFlags.STRING |
        InsertDeleteFlags.FORMULA,
    );
  }
  const numbers = new delayed_delete_vector(0, values);
  const attrs = celltextattr_block.create_block(values.length);
  try {
    column.GetCellStore().set(first, numbers.begin(), numbers.end(), double_element_callbacks);
    column
      .GetCellAttrStore()
      .set(
        first,
        celltextattr_block.begin(attrs),
        celltextattr_block.end(attrs),
        celltextattr_element_callbacks,
      );
  } finally {
    celltextattr_block.delete_block(attrs);
    numbers.dispose();
  }
  if (survivingGroups.length) {
    for (const address of survivingGroups) column.SetNeedsListeningGroup(address.Row());
    StartListeners.call(column, new StartListeningContext(doc), false);
  }
  doc.BroadcastCells(range, SfxHintId.ScDataChanged);
}
