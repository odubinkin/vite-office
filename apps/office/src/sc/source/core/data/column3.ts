/** @fileoverview Original column3.cxx GroupFormulaCells functor and whole-column regrouping over actual typed storage. */
import { EndListeningIntersectedGroups } from "./column4";
import { CopyAsLink } from "./column.link-copy";
import { CopyCellNotesToDocument } from "./column2";
import { SV_COUNTRY_LANGUAGE_OFFSET } from "../../../../svl/inc/zforlist";
import { delayed_delete_vector_iterator } from "../../../../external/mdds/include/mdds/multi_type_vector/delayed_delete_vector";
import { SvNumberFormatter } from "../../../../svl/source/numbers/zforlist";
import type { SetFormulaDirtyContext } from "../../../inc/refupdatecontext";
import { ScRange } from "../../../inc/address";
import type { SfxPoolItem } from "../../../../svl/inc/poolitem";
import type { ScProtectionAttr } from "../../../inc/attrib";
import { ATTR_PROTECTION } from "../../../inc/scitems";
import { SharedString } from "../../../../svl/inc/sharedstring";
import { string_value_type } from "../../../inc/mtvelements";
import {
  formula_block,
  formula_element_callbacks,
  element_type_formula,
  element_type_numeric,
  element_type_string,
  ColumnBlockPosition,
  numeric_block,
  string_block,
  celltextattr_element_callbacks,
  celltextattr_block,
  type CellStoreType,
  type CellTextAttrStoreType,
} from "../../../inc/mtvelements";
import type { base_element_block } from "../../../../external/mdds/include/mdds/multi_type_vector/types";
import { ScFormulaCell, type ScFormulaCellGroup, CompareState } from "../../../inc/formulacell";
import { ProcessFormula } from "../../../inc/mtvcellfunc";
import { ScHint } from "../../../inc/brdcst";
import { SfxHintId } from "../../../../svl/inc/hint";
import { AutoCalcSwitch } from "../../../inc/scopetools";
import type { ColumnSpanSet } from "../../../inc/columnspanset";
import { StartListeningContext } from "../../../inc/listenercontext";
import { ScAddress } from "../../../inc/address";
import type { ScColumn } from "../../../inc/column";
import {
  ParseBlock,
  ProcessBlock,
  type BlockFunction,
  type CellStoreNode,
} from "../../../inc/mtvfunctions";
import { SingleColumnSpanSet, RowSpan } from "../../../inc/columnspanset";
import { ScItemPoolCache } from "../../../inc/poolcach";
import { NoListening, type StartListeningType } from "../../../inc/types";
import { IsDateCell, type CopyToDocContext } from "../../../inc/clipcontext";
import type { ScMarkData } from "../../../inc/markdata";
import { ScMultiSelIter } from "../../../inc/markmulti";
import { EndListeningContext } from "../../../inc/listenercontext";
import { DelayStartListeningFormulaCells } from "../../../inc/scopetools";
import { ScPatternAttr, CellAttributeHolder } from "../../../inc/patattr";
import { CellTextAttr } from "../../../inc/celltextattr";
import { double_element_callbacks } from "../../../../external/mdds/include/mdds/multi_type_vector/standard_element_blocks";
import { string_element_callbacks } from "../../../inc/mtvelements";
import { SingleCellListening } from "../../../inc/types";
import { InsertDeleteFlags, ScCloneFlags } from "../../../inc/global";
import type { ScDocument } from "../../../inc/document";
import { assignBlockPosition } from "./column3.clip";
import type { SharedStringPool } from "../../../../svl/inc/sharedstringpool";
import { SharedFormulaUtil } from "../../../inc/sharedformula";
import { FormulaError } from "../../../../formula/inc/errorcodes";
import type { EditTextObject } from "../../../../editeng/inc/editobj";
import {
  edittext_block,
  edittext_element_callbacks,
  element_type_edittext,
} from "../../../inc/mtvelements";

/** Inserts the actual owned edit object into the native edit-text block. @param this - Column. @param row - Row. @param value - Transferred owner. @returns Nothing. */
export function SetEditText(this: ScColumn, row: number, value: EditTextObject | null): void {
  if (value === null) return;
  if (!this.GetDoc().ValidRow(row)) return;
  const rows = this["DetachFormulaCell"](row);
  value.NormalizeString(this.GetDoc().GetSharedStringPool());
  this["maCells"].set(row, value, edittext_element_callbacks);
  this["maCellTextAttrs"].set(row, new CellTextAttr(), celltextattr_element_callbacks);
  this["StartListeningUnshared"](rows);
  this["BroadcastNewCell"](row);
}
/** Borrows a stored edit object. @param this - Column. @param row - Row. @returns Owner or null. */
export function GetEditText(this: ScColumn, row: number): EditTextObject | null {
  const cells = this.GetCellStore();
  if (cells.get_type(row) !== element_type_edittext) return null;
  const output: [EditTextObject | null] = [null];
  cells.get(row, edittext_element_callbacks, output);
  return output[0];
}
/** Original block functor retains existing groups and joins adjacent compatible owners. */
export class GroupFormulaCells {
  /** Borrows optional actual changed-group positions. @param mpGroupPos - Native output or null. @returns Functor. */
  constructor(private readonly mpGroupPos: ScAddress[] | null) {}
  /** Consumes the actual formula block. @param node - Store node. @returns Nothing. */
  call(node: CellStoreNode): void {
    if (node.type !== element_type_formula) return;
    const data = node.data as base_element_block,
      iterator = formula_block.begin(data),
      end = formula_block.end(data);
    let previous = iterator.get() as ScFormulaCell,
      previousGroup = previous.GetCellGroup(),
      row = node.position;
    const initial = previousGroup?.mnLength ?? 1;
    iterator.advance(initial);
    row += initial;
    while (!iterator.equals(end)) {
      const current = iterator.get() as ScFormulaCell,
        currentGroup = current.GetCellGroup(),
        state = previous.CompareByTokenArray(current);
      if (state === CompareState.NotEqual) {
        const length = currentGroup?.mnLength ?? 1;
        if (currentGroup && length > node.position + node.size - row)
          throw new Error("Shared group exceeds formula block.");
        iterator.advance(length);
        row += length;
        previous = current;
        previousGroup = currentGroup;
        continue;
      }
      if (previousGroup) {
        if (currentGroup) {
          previousGroup.mnLength += currentGroup.mnLength;
          current.SetCellGroup(previousGroup);
          const length = currentGroup.mnLength;
          if (length > node.position + node.size - row)
            throw new Error("Shared group exceeds formula block.");
          for (let offset = 1; offset < length; offset++)
            (iterator.copy().advance(offset).get() as ScFormulaCell).SetCellGroup(previousGroup);
          iterator.advance(length);
          row += length;
        } else {
          current.SetCellGroup(previousGroup);
          ++previousGroup.mnLength;
          ++row;
          iterator.advance(1);
        }
      } else if (currentGroup) {
        if (currentGroup.mnLength > node.position + node.size - row)
          throw new Error("Shared group exceeds formula block.");
        row += currentGroup.mnLength;
        iterator.advance(currentGroup.mnLength);
        previous.SetCellGroup(currentGroup);
        currentGroup.mpTopCell = previous;
        ++currentGroup.mnLength;
        previousGroup = currentGroup;
      } else {
        if (previous.aPos.Row() !== row - 1)
          throw new Error("Previous formula row differs from storage.");
        previousGroup = previous.CreateCellGroup(
          2,
          state === CompareState.EqualInvariant,
        ) as ScFormulaCellGroup;
        current.SetCellGroup(previousGroup);
        ++row;
        iterator.advance(1);
      }
      this.mpGroupPos?.push(new ScAddress(current.aPos));
      // Native pCur=pPrev;xCurGrp=xPrevGrp keeps the surviving group's top.
    }
  }
}
/** Original whole-column regroup does not rebuild formulas or subscriptions. @param this - Actual column. @param positions - Optional changed-group positions. @returns Nothing. */
export function RegroupFormulaCells(this: ScColumn, positions: ScAddress[] | null): void {
  const cells = this.GetCellStore(),
    action = new GroupFormulaCells(positions);
  for (
    const iterator = cells.begin(), end = cells.end();
    !iterator.equals(end);
    iterator.increment()
  )
    action.call(iterator.get());
}

/** Original DeleteCellsResult retains compact deleted spans and pre-teardown group extents. */
export class DeleteCellsResult {
  readonly aDeletedRows: SingleColumnSpanSet;
  aFormulaRanges: [number, number][] = [];
  /** Uses the actual source document's limits. @param doc - Document. @returns Result. */
  constructor(doc: ScDocument) {
    this.aDeletedRows = new SingleColumnSpanSet(doc.GetSheetLimits());
  }
}
/** Classifies typed deletion spans with the original date and number distinction. */
class DeleteAreaHandler implements BlockFunction {
  private readonly maFormulaCells: ScFormulaCell[] = [];
  private readonly maDeleteRanges: SingleColumnSpanSet;
  /** Borrows the actual column and original deletion mask. @param column - Destination column. @param flags - Original flags. @returns Handler. */
  constructor(
    private readonly column: ScColumn,
    private readonly flags: InsertDeleteFlags,
  ) {
    this.maDeleteRanges = new SingleColumnSpanSet(column.GetDoc().GetSheetLimits());
  }
  /** Tags genuine nonempty blocks without walking empty rows. @param node - Store node. @param offset - Span offset. @param size - Span length. @returns Nothing. */
  call(node: CellStoreNode, offset: number, size: number): void {
    const first = node.position + offset;
    switch (node.type) {
      case element_type_numeric: {
        const numeric = !!(this.flags & InsertDeleteFlags.VALUE),
          dateTime = !!(this.flags & InsertDeleteFlags.DATETIME);
        if (numeric !== dateTime) {
          for (let row = first; row < first + size; ++row)
            if (IsDateCell(this.column, row) === dateTime) this.maDeleteRanges.set(row, row, true);
          return;
        }
        if (!numeric) return;
        break;
      }
      case element_type_string:
        if (!(this.flags & InsertDeleteFlags.STRING)) return;
        break;
      case element_type_edittext:
        if (!(this.flags & InsertDeleteFlags.STRING)) return;
        break;
      case element_type_formula:
        if (!(this.flags & InsertDeleteFlags.FORMULA)) return;
        for (let index = offset; index < offset + size; ++index)
          this.maFormulaCells.push(
            formula_block.at(node.data as base_element_block, index) as ScFormulaCell,
          );
        break;
      default:
        return;
    }
    this.maDeleteRanges.set(first, first + size - 1, true);
  }
  /** Captures original full group bounds before any listener or grouping mutation. @returns Inclusive pairs. */
  getFormulaRanges(): [number, number][] {
    return this.maFormulaCells.map(
      /** Reads the actual shared top and length. @param cell - Actual member. @returns Original extent. */ (
        cell,
      ) => {
        const group = cell.GetCellGroup(),
          first = group ? (group.mpTopCell as ScFormulaCell).aPos.Row() : cell.aPos.Row();
        return [first, group ? first + group.mnLength - 1 : first];
      },
    );
  }
  /** Original bulk end and explicit purge. @returns Nothing. */
  endFormulas(): void {
    this.column.GetDoc().EndListeningFormulaCells(this.maFormulaCells);
  }
  /** Borrows original deletion owner. @returns Span owner. */
  getSpans(): SingleColumnSpanSet {
    return this.maDeleteRanges;
  }
}
/** Original typed-store deletion splits only top/bottom grouping boundaries and empties spans in reverse order. @param this - Actual column. @param position - Original cached cursors. @param first - First row. @param last - Last row. @param flags - Original flags. @returns Original result. */
export function DeleteCells(
  this: ScColumn,
  position: ColumnBlockPosition,
  first: number,
  last: number,
  flags: InsertDeleteFlags,
): DeleteCellsResult {
  const result = new DeleteCellsResult(this.GetDoc()),
    action = new DeleteAreaHandler(this, flags),
    cells = this.GetCellStore();
  ProcessBlock(
    cells.position(position.miCellPos as ReturnType<CellStoreType["begin"]>, first).first,
    cells,
    action,
    first,
    last,
  );
  result.aFormulaRanges = action.getFormulaRanges();
  action.endFormulas();
  const spans: RowSpan[] = [];
  action.getSpans().getSpans(spans);
  for (let index = spans.length - 1; index >= 0; --index) {
    const span = spans[index] as RowSpan;
    let at = cells.position(position.miCellPos as ReturnType<CellStoreType["begin"]>, span.mnRow1);
    splitFormulaGrouping(at);
    at = cells.position(at.first, span.mnRow2);
    splitFormulaGrouping(at);
    position.miCellPos = cells.set_empty(
      position.miCellPos as ReturnType<CellStoreType["begin"]>,
      span.mnRow1,
      span.mnRow2,
    );
    position.miCellTextAttrPos = this["maCellTextAttrs"].set_empty(
      position.miCellTextAttrPos as ReturnType<CellTextAttrStoreType["begin"]>,
      span.mnRow1,
      span.mnRow2,
    );
  }
  action.getSpans().swap(result.aDeletedRows);
  return result;
}
/** Original EmptyCells boundary split consumes the actual store node. @param position - Actual block position. @returns Nothing. */
function splitFormulaGrouping(position: ReturnType<CellStoreType["position"]>): void {
  const node = position.first.get();
  if (node.type === element_type_formula)
    SharedFormulaUtil.unshareFormulaCell(
      position,
      formula_block.at(node.data as base_element_block, position.second) as ScFormulaCell,
    );
}

export {
  CopyCellsFromClipHandler,
  CopyFromClip,
  CopyTextAttrsFromClipHandler,
} from "./column3.clip";

/** Original CopyByCloneHandler for represented default contents/formula/string alternatives;no second workbook or formula-source reparse. */
export class CopyByCloneHandler implements BlockFunction {
  private readonly maDestPos = new ColumnBlockPosition();
  private meListenType: StartListeningType = SingleCellListening;
  /** Captures copied native cursor values and real source/destination/string owners. @param source - Source column. @param mrDestCol - Destination column. @param mpDestPos - Operation cursor or native null. @param mnCopyFlags - Native copy mask. @param mpSharedStringPool - Foreign destination pool or null. @returns Handler. */
  constructor(
    private readonly source: ScColumn,
    private readonly mrDestCol: ScColumn,
    private readonly mpDestPos: ColumnBlockPosition | null,
    private readonly mnCopyFlags: InsertDeleteFlags,
    private readonly mpSharedStringPool: SharedStringPool | null,
  ) {
    if (mpDestPos) assignBlockPosition(this.maDestPos, mpDestPos);
  }
  /** Original listening-policy conversion. @param value - Start listening while copying. @returns Nothing. */
  setStartListening(value: boolean): void {
    this.meListenType = value ? SingleCellListening : NoListening;
  }
  /** Original destination text metadata reset. @param row - Target row. @returns Nothing. */
  private setDefaultAttrToDest(row: number): void {
    this.maDestPos.miCellTextAttrPos = this.mrDestCol
      .GetCellAttrStore()
      .set(
        this.maDestPos.miCellTextAttrPos as ReturnType<CellTextAttrStoreType["begin"]>,
        row,
        new CellTextAttr(),
        celltextattr_element_callbacks,
      );
  }
  /** Copies the native formula or its requested result into the destination. @param row - Row. @param source - Actual formula. @returns Nothing. */
  private cloneFormulaCell(row: number, source: ScFormulaCell): void {
    if (this.mnCopyFlags & InsertDeleteFlags.FORMULA) {
      const destination = this.mrDestCol.GetDoc();
      const cell = new ScFormulaCell(
        source,
        this.mrDestCol.GetDoc(),
        new ScAddress(this.mrDestCol.GetCol(), row, this.mrDestCol.GetTab()),
      );
      if (!destination.IsClipboard()) cell.SetDirtyVar();
      this.mrDestCol.SetFormulaCell(
        this.maDestPos,
        row,
        cell,
        this.meListenType,
        source.NeedsNumberFormat(),
      );
      this.setDefaultAttrToDest(row);
      return;
    }
    const doc = this.mrDestCol.GetDoc();
    if (doc.IsUndo()) return;
    const numeric = Boolean(this.mnCopyFlags & InsertDeleteFlags.VALUE);
    const dateTime = Boolean(this.mnCopyFlags & InsertDeleteFlags.DATETIME);
    if (numeric) {
      const error = source.GetErrCode();
      if (error !== FormulaError.NONE) {
        const cell = new ScFormulaCell(
          doc,
          new ScAddress(this.mrDestCol.GetCol(), row, this.mrDestCol.GetTab()),
        );
        cell.SetErrCode(error);
        this.mrDestCol.SetFormulaCell(this.maDestPos, row, cell, this.meListenType);
        this.setDefaultAttrToDest(row);
        return;
      }
    }
    if ((numeric || dateTime) && source.IsValue()) {
      if ((numeric && dateTime) || IsDateCell(this.source, row) === dateTime)
        this.copyNumeric(row, source.GetValue());
      return;
    }
    if (!(this.mnCopyFlags & InsertDeleteFlags.STRING)) return;
    const string = source.GetString();
    if (string.isEmpty()) return;
    const cells = this.mrDestCol.GetCellStore();
    const cursor = this.maDestPos.miCellPos as ReturnType<CellStoreType["begin"]>;
    if (source.IsMultilineResult()) {
      const engine = this.mrDestCol.GetDoc().GetEditEngine();
      engine.SetTextCurrentDefaults(string.getString());
      const edit = engine.CreateTextObject();
      if (edit) this.maDestPos.miCellPos = cells.set(cursor, row, edit, edittext_element_callbacks);
    } else this.maDestPos.miCellPos = cells.set(cursor, row, string, string_element_callbacks);
    this.setDefaultAttrToDest(row);
  }
  /** Stores an admitted numeric cell and resets its text attribute. @param row - Target row. @param value - Source number. @returns Nothing. */
  private copyNumeric(row: number, value: number): void {
    this.maDestPos.miCellPos = this.mrDestCol
      .GetCellStore()
      .set(
        this.maDestPos.miCellPos as ReturnType<CellStoreType["begin"]>,
        row,
        value,
        double_element_callbacks,
      );
    this.setDefaultAttrToDest(row);
  }
  /** Original block alternatives retain empty-source semantics and classify numeric cells by their source format. @param node - Actual block. @param offset - First source element. @param size - Count. @returns Nothing. */
  call(node: CellStoreNode, offset: number, size: number): void {
    let row = node.position + offset;
    switch (node.type) {
      case element_type_numeric: {
        const numeric = !!(this.mnCopyFlags & InsertDeleteFlags.VALUE);
        const dateTime = !!(this.mnCopyFlags & InsertDeleteFlags.DATETIME);
        if (!numeric && !dateTime) return;
        for (let index = 0; index < size; ++index, ++row) {
          if (numeric !== dateTime && IsDateCell(this.source, row) !== dateTime) continue;
          this.copyNumeric(row, numeric_block.at(node.data as base_element_block, offset + index));
        }
        break;
      }
      case element_type_string:
        if (!(this.mnCopyFlags & InsertDeleteFlags.STRING)) return;
        for (let index = 0; index < size; ++index, ++row) {
          const string = string_block.at(node.data as base_element_block, offset + index);
          if (string.isEmpty()) {
            this.maDestPos.miCellPos = this.mrDestCol
              .GetCellStore()
              .set_empty(this.maDestPos.miCellPos as ReturnType<CellStoreType["begin"]>, row, row);
            this.maDestPos.miCellTextAttrPos = this.mrDestCol
              .GetCellAttrStore()
              .set_empty(
                this.maDestPos.miCellTextAttrPos as ReturnType<CellTextAttrStoreType["begin"]>,
                row,
                row,
              );
          } else {
            const interned = this.mpSharedStringPool?.intern(string.getString());
            try {
              this.maDestPos.miCellPos = this.mrDestCol
                .GetCellStore()
                .set(
                  this.maDestPos.miCellPos as ReturnType<CellStoreType["begin"]>,
                  row,
                  interned ?? string,
                  string_element_callbacks,
                );
            } finally {
              interned?.dispose();
            }
            this.setDefaultAttrToDest(row);
          }
        }
        break;
      case element_type_edittext:
        if (!(this.mnCopyFlags & InsertDeleteFlags.STRING)) return;
        for (let index = 0; index < size; ++index, ++row) {
          const target = edittext_block
            .at(node.data as base_element_block, offset + index)
            ?.Clone();
          if (!target) continue;
          target.NormalizeString(this.mrDestCol.GetDoc().GetSharedStringPool());
          this.maDestPos.miCellPos = this.mrDestCol
            .GetCellStore()
            .set(
              this.maDestPos.miCellPos as ReturnType<CellStoreType["begin"]>,
              row,
              target,
              edittext_element_callbacks,
            );
          this.setDefaultAttrToDest(row);
        }
        break;
      case element_type_formula: {
        const delay = new DelayStartListeningFormulaCells(this.mrDestCol);
        try {
          if (size > 1024 && this.mnCopyFlags & InsertDeleteFlags.FORMULA) {
            this.mrDestCol.EndListeningFormulaCells(
              new EndListeningContext(this.mrDestCol.GetDoc()),
              row,
              row + size - 1,
              null,
              null,
            );
            delay.set();
          }
          for (let index = 0; index < size; ++index, ++row)
            this.cloneFormulaCell(
              row,
              formula_block.at(node.data as base_element_block, offset + index) as ScFormulaCell,
            );
        } finally {
          delay.Dispose();
        }
        break;
      }
      default:
        return;
    }
  }
  /** Original destructor repairs the broadcaster cursor before writing every actual cursor value back. @returns Nothing. */
  Dispose(): void {
    if (!this.mpDestPos) return;
    const temporary = new ColumnBlockPosition();
    this.mrDestCol.InitBlockPosition(temporary);
    this.maDestPos.miBroadcasterPos = temporary.miBroadcasterPos as NonNullable<
      ColumnBlockPosition["miBroadcasterPos"]
    >;
    assignBlockPosition(this.mpDestPos, this.maDestPos);
  }
}
/** Original column.cxx marked recursion and default clone dispatch. Canonical attribute runs and same-helper target-style retention accompany admitted CONTENTS/FORMULA/STRING copying;link/selective numeric-result services remain unported. @param this - Actual source column. @param context - Actual destination context. @param first - First row. @param last - Last row. @param flags - Admitted native flags. @param marked - Restrict to original multi marks. @param target - Actual target column. @param marks - Original selection or null. @param asLink - Original default false. @param cloneFlags - Native default clone policy. @returns Nothing. */
export function CopyToColumn(
  this: ScColumn,
  context: CopyToDocContext,
  first: number,
  last: number,
  flags: InsertDeleteFlags,
  marked: boolean,
  target: ScColumn,
  marks: ScMarkData | null = null,
  asLink = false,
  cloneFlags = ScCloneFlags.Default,
): void {
  if (marked) {
    if (marks?.IsMultiMarked()) {
      const iter = new ScMultiSelIter(marks.GetMultiSelData(), this.GetCol());
      for (let span = iter.Next(0, 0); span[0] && span[1] <= last; span = iter.Next(0, 0))
        if (span[2] >= first)
          this.CopyToColumn(
            context,
            Math.max(first, span[1]),
            Math.min(last, span[2]),
            flags,
            false,
            target,
            marks,
            asLink,
          );
    }
    return;
  }
  const content =
    flags &
    (InsertDeleteFlags.VALUE |
      InsertDeleteFlags.DATETIME |
      InsertDeleteFlags.STRING |
      InsertDeleteFlags.FORMULA);
  if (
    cloneFlags !== ScCloneFlags.Default ||
    flags &
      ~(
        InsertDeleteFlags.CONTENTS |
        InsertDeleteFlags.ATTRIB |
        InsertDeleteFlags.OBJECTS |
        InsertDeleteFlags.EDITATTR |
        InsertDeleteFlags.NOCAPTIONS
      )
  )
    throw new Error("Nondefault document copy services are not implemented");
  if (flags & InsertDeleteFlags.ATTRIB) {
    if ((flags & InsertDeleteFlags.STYLES) !== InsertDeleteFlags.STYLES) {
      if (this.GetDoc().getCellAttributeHelper() !== target.GetDoc().getCellAttributeHelper())
        throw new Error("Foreign hard-attribute document copy requires native style migration");
      for (let row = first; row <= last; ++row) {
        const style = (target.GetPattern(row) as ScPatternAttr).GetStyleSheet(),
          pattern = new ScPatternAttr(this.GetPattern(row) as ScPatternAttr);
        pattern.SetStyleSheet(style);
        const holder = new CellAttributeHolder(pattern, true);
        try {
          target.SetPattern(row, holder);
        } finally {
          holder.Dispose();
        }
      }
    } else this["pAttrArray"].CopyArea(first, last, 0, target["pAttrArray"]);
  }
  if (flags & InsertDeleteFlags.NOTE) CopyCellNotesToDocument.call(this, first, last, target);
  if (!content) return;
  if (asLink) {
    CopyAsLink(this, target, context, first, last, flags);
    return;
  }
  const pool =
      this.GetDoc().GetPool() === target.GetDoc().GetPool()
        ? null
        : target.GetDoc().GetSharedStringPool(),
    action = new CopyByCloneHandler(
      this,
      target,
      context.getBlockPosition(target.GetTab(), target.GetCol()),
      flags,
      pool,
    ),
    cells = this.GetCellStore();
  action.setStartListening(context.isStartListening());
  try {
    ParseBlock(cells.cbegin(), cells, action, first, last);
  } finally {
    action.Dispose();
  }
}

/** Original scalar/hinted SetValue body on the actual column;out-of-class binding preserves native stores and listeners. @param this - Actual column. @param first - Row or cursor. @param second - Value or row. @param third - Hinted value. @param broadcast - Native broadcast default. @returns Nothing. */
export function SetValue(
  this: ScColumn,
  first: number | ColumnBlockPosition,
  second: number,
  third: number | undefined,
  broadcast: boolean,
): void {
  const block = first instanceof ColumnBlockPosition ? first : null,
    row = block ? second : (first as number),
    value = block ? (third as number) : second;
  if (!this["rDocument"].ValidRow(row)) return;
  const rows = this["DetachFormulaCell"](row);
  if (block) {
    block.miCellPos = this["maCells"].set(
      block.miCellPos as ReturnType<CellStoreType["begin"]>,
      row,
      value,
      double_element_callbacks,
    );
    block.miCellTextAttrPos = this["maCellTextAttrs"].set(
      block.miCellTextAttrPos as ReturnType<CellTextAttrStoreType["begin"]>,
      row,
      new CellTextAttr(),
      celltextattr_element_callbacks,
    );
  } else {
    this["maCells"].set(row, value, double_element_callbacks);
    this["maCellTextAttrs"].set(row, new CellTextAttr(), celltextattr_element_callbacks);
  }
  this["StartListeningUnshared"](rows);
  if (broadcast) this["BroadcastNewCell"](row);
}

/** Original column3.cxx string lookup on the same native store. @param this - Actual column. @param row - Row. @returns Independent shared string or native empty default. */
export function GetSharedString(this: ScColumn, row: number): SharedString {
  return this["maCells"].get_type(row) === element_type_string
    ? this["maCells"].get(row, string_element_callbacks, string_value_type)
    : new SharedString();
}

/** Original column3 ImplDestroy body for the represented cell/text stores. The sparkline store and CellStorageModified compute/stream services are outside this slice. @param this - Actual column. @returns Nothing. */
export function ImplDestroy(this: ScColumn): void {
  this.GetCellStore().event_handler().stop();
  this["maCellNotes"].event_handler().stop();
  const rows = this.GetDoc().GetMaxRowCount();
  this.GetCellStore().clear();
  this.GetCellStore().resize(rows);
  this["maCellNotes"].clear();
  this["maCellNotes"].resize(rows);
  this.GetCellAttrStore().clear();
  this.GetCellAttrStore().resize(rows);
}
/** Original ScColumn destructor consumes ImplDestroy before reverse member/base destruction. Managed physical storage is reclaimed by GC;actual value callbacks and broadcaster destruction run here. @param this - Actual column. @returns Nothing. */
export function Dispose(this: ScColumn): void {
  ImplDestroy.call(this);
  this.GetCellStore().dispose();
  this["maCellNotes"].dispose();
  this["maBroadcasters"].dispose();
  this.GetCellAttrStore().dispose();
  this.DisposeAttributes();
}

/** Original column3 row-vector broadcast reuses one native hint and visits only collected rows. @param this - Actual column. @param rows - Actual changed rows. @param id - Native hint. @returns Nothing. */
export function BroadcastCells(this: ScColumn, rows: number[], id: SfxHintId): void {
  if (!rows.length) return;
  const hint = new ScHint(id, new ScAddress(this.GetCol(), 0, this.GetTab()));
  for (const row of rows) {
    hint.SetAddressRow(row);
    this.GetDoc().Broadcast(hint);
  }
}
/** Original column3 DeleteArea content/attribute order over actual DeleteCellsResult. Full attribute deletion uses actual canonical runs;note deletion operates on the independent sparse store. @param this - Actual column. @param first - First row. @param last - Last row. @param flags - Native flags. @param broadcast - Original defaulttrue. @param spans - Original optional collector. @returns Nothing. */
export function DeleteArea(
  this: ScColumn,
  first: number,
  last: number,
  flags: InsertDeleteFlags,
  broadcast = true,
  spans: ColumnSpanSet | null = null,
): void {
  // The structural ALL flag deletes every represented payload owned by this column.
  if (
    flags !== InsertDeleteFlags.ALL &&
    flags &
      ~(
        InsertDeleteFlags.CONTENTS |
        InsertDeleteFlags.ATTRIB |
        InsertDeleteFlags.EDITATTR |
        InsertDeleteFlags.NOCAPTIONS
      )
  )
    throw Error("Only native content and hard-attribute deletion are implemented");
  if (flags & InsertDeleteFlags.STYLES && !(flags & InsertDeleteFlags.HARDATTR))
    throw Error("Only native content and hard-attribute deletion are implemented");
  let mask = InsertDeleteFlags.CONTENTS;
  if (flags & InsertDeleteFlags.NOTE) mask |= InsertDeleteFlags.NOCAPTIONS;
  const content = flags & mask,
    position = new ColumnBlockPosition();
  this.InitBlockPosition(position);
  let result: DeleteCellsResult | null = null;
  if (!this.IsEmptyData() && content !== InsertDeleteFlags.NONE) {
    result = this.DeleteCells(position, first, last, flags);
    if (spans) {
      const rows: RowSpan[] = [];
      result.aDeletedRows.getSpans(rows);
      for (const row of rows)
        spans.set(this.GetDoc(), this.GetTab(), this.GetCol(), row.mnRow1, row.mnRow2, true);
    }
  }
  if (flags & InsertDeleteFlags.NOTE) this.DeleteCellNotes(position, first, last);
  if ((flags & InsertDeleteFlags.ATTRIB) === InsertDeleteFlags.ATTRIB)
    this["pAttrArray"].DeleteArea(first, last);
  else if (flags & InsertDeleteFlags.HARDATTR) this["pAttrArray"].DeleteHardAttr(first, last);
  if (result && broadcast) {
    const rows: number[] = [];
    result.aDeletedRows.getRows(rows);
    BroadcastCells.call(this, rows, SfxHintId.ScDataChanged);
  }
}
/** Original column3 StartListeners handler with actual needed flags and native group-span skipping. @param this - Actual column. @param context - Real shared start context. @param all - Original listener policy. @returns Nothing. */
export function StartListeners(this: ScColumn, context: StartListeningContext, all: boolean): void {
  const cells = this.GetCellStore();
  for (const iterator = cells.begin(); !iterator.equals(cells.end()); iterator.increment()) {
    const node = iterator.get();
    if (node.type !== element_type_formula) continue;
    const data = node.data as base_element_block;
    for (let i = 0; i < node.size; ++i) {
      const cell = formula_block.at(data, i) as ScFormulaCell;
      if (!all && !cell.NeedsListening()) continue;
      if (cell.IsSharedTop()) {
        SharedFormulaUtil.startListeningAsGroup(context, formula_block.data(data).advance(i));
        i += cell.GetSharedLength() - 1;
      } else cell.StartListeningTo(context);
    }
  }
}

/** Original column.cxx SetDirty BROADCAST_BROADCASTERS branch,consumed by document include-empty restoration. Other broadcast modes retain their separate existing owners. @param this - Actual column. @param first - First row. @param last - Last row. @returns Nothing. */
export function SetDirtyIncludingEmptyCells(this: ScColumn, first: number, last: number): void {
  const scope = new AutoCalcSwitch(this.GetDoc(), false);
  try {
    ProcessFormula(
      this.GetCellStore().begin(),
      this.GetCellStore(),
      first,
      last,
      /** Original formula-only dirty handler. @param row - Native row. @param cell - Actual formula. @returns Nothing. */ (
        row,
        cell,
      ) => {
        void row;
        cell.SetDirty();
      },
    );
    if (this.BroadcastBroadcasters(first, last, SfxHintId.ScDataChanged))
      this.GetDoc().TrackFormulas();
  } finally {
    scope.Dispose();
  }
}

/** Original column.cxx single-item ApplyAttr creates a genuine complete pattern and canonicalizes equality. @param this - Actual column. @param row - Row. @param attr - Borrowed item. @returns Nothing. */
export function ApplyAttr(this: ScColumn, row: number, attr: SfxPoolItem): void {
  const old = this["pAttrArray"].GetPattern(row) as ScPatternAttr,
    next = new ScPatternAttr(old);
  next.ItemSetPut(attr);
  if (!ScPatternAttr.areSame(next, old)) {
    const holder = new CellAttributeHolder(next, true);
    try {
      this["pAttrArray"].SetPattern(row, holder);
    } finally {
      holder.Dispose();
    }
  } else next.Dispose();
}

/** Existing original column.cxx single-cell pattern body partitioned without changing owners. @param this - Actual column. @param row - Row. @param pattern - Actual delta. @returns Nothing. */
export function ApplyPattern(this: ScColumn, row: number, pattern: ScPatternAttr): void {
  const cache = new ScItemPoolCache(
      this["rDocument"].getCellAttributeHelper(),
      pattern.GetItemSet(),
    ),
    old = new CellAttributeHolder(this["pAttrArray"].GetPattern(row));
  try {
    const next = cache.ApplyTo(old);
    if (!CellAttributeHolder.areSame(next, old)) this["pAttrArray"].SetPattern(row, next);
  } finally {
    old.Dispose();
    cache.Dispose();
  }
}
/** Original actual formula-cell borrow,partitioned unchanged from the facade. @param this - Actual column. @param row - Valid row. @returns Actual formula or null. */
export function GetFormulaCell(this: ScColumn, row: number): ScFormulaCell | null {
  if (this["maCells"].get_type(row) !== element_type_formula) return null;
  const output: [ScFormulaCell | null] = [null];
  this["maCells"].get(row, formula_element_callbacks, output);
  return output[0];
}

/** Original dirty marking,partitioned unchanged onto this same column. @param this - Actual column. @param context - Dirty context. @returns Nothing. */
export function SetAllFormulasDirty(this: ScColumn, context: SetFormulaDirtyContext): void {
  if (context.mbClearTabDeletedFlag)
    throw new Error("Deleted-sheet flag clearing is not implemented");
  ProcessFormula(
    this["maCells"],
    /** Marks the actual cell. @param row - Row. @param cell - Formula. @returns Nothing. */ (
      row,
      cell,
    ) => {
      void row;
      cell.SetDirtyVar();
      if (!this["rDocument"].IsInFormulaTree(cell)) this["rDocument"].PutInFormulaTree(cell);
    },
  );
}

/** Original format run walk over actual General-only formatter/attribute owners. The pure compatibility predicate already includes same-type equality,so its equivalent single call avoids an unreachable second-positive branch in this slice. @param this - Actual column. @param range - Destination. @param pattern - Input format delta. @param newType - New native category. @returns Nothing. */
export function ApplyPatternIfNumberformatIncompatible(
  this: ScColumn,
  range: ScRange,
  pattern: ScPatternAttr,
  newType: number,
): void {
  const doc = this.GetDoc(),
    cache = new ScItemPoolCache(doc.getCellAttributeHelper(), pattern.GetItemSet());
  const formatter = doc.GetFormatTable(),
    end = range.aEnd.Row();
  try {
    for (let row = range.aStart.Row(); row <= end; ++row) {
      const first: [number] = [0],
        last: [number] = [0];
      const old = this["pAttrArray"].GetPatternRange(first, last, row) as ScPatternAttr;
      const key = old.GetNumberFormat(formatter),
        oldType = formatter.GetType(key);
      if (SvNumberFormatter.IsCompatible(oldType, newType)) row = last[0];
      else {
        const startRow = Math.max(first[0], row),
          endRow = Math.min(last[0], end);
        this["pAttrArray"].ApplyCacheArea(startRow, endRow, cache);
        row = endRow;
      }
    }
  } finally {
    cache.Dispose();
  }
}

/** Removes hidden contents and freezes hidden formulas to their results in the clipboard column. @param this - Clipboard column. @param first - First row. @param last - Last row. @returns Nothing. */
export function RemoveProtected(this: ScColumn, first: number, last: number): void {
  const start: [number] = [0],
    end: [number] = [0];
  const replacements: { row: number; value: number | SharedString }[] = [];
  const cells = this.GetCellStore();
  try {
    for (let row = first; row <= last; row = end[0] + 1) {
      const pattern = this.GetPatternRange(start, end, row);
      if (!pattern) break;
      const protection = pattern.GetItem(ATTR_PROTECTION) as ScProtectionAttr;
      const limit = Math.min(last, end[0]);
      if (protection.GetHideCell()) {
        this.DeleteArea(row, limit, InsertDeleteFlags.CONTENTS, false);
      } else if (protection.GetHideFormula()) {
        ProcessFormula(
          cells.position(row).first,
          cells,
          row,
          limit,
          /** Captures source result before replacing its formula. @param index - Cell row. @param cell - Formula owner. @returns Nothing. */
          (index, cell) => {
            replacements.push({
              row: index,
              value: cell.IsValue() ? cell.GetValue() : new SharedString(cell.GetString()),
            });
          },
        );
      }
    }
    const position = new ColumnBlockPosition();
    this.InitBlockPosition(position);
    for (const { row, value } of replacements) {
      if (typeof value === "number") this.SetValue(position, row, value, false);
      else this.SetRawString(position, row, value, false);
    }
  } finally {
    for (const { value } of replacements) if (value instanceof SharedString) value.dispose();
  }
}

/** Moves native compiled formulas into one typed block and reattaches affected listeners. @param this - Native column. @param first - First row. @param formulas - Prepared formula owners. @returns Whether the block was inserted. */
export function SetFormulaCells(
  this: ScColumn,
  first: number,
  formulas: readonly ScFormulaCell[],
): boolean {
  const doc = this.GetDoc();
  const last = first + formulas.length - 1;
  if (!formulas.length || !doc.ValidRow(first) || !doc.ValidRow(last)) return false;
  const end = new EndListeningContext(doc);
  const sharedRows: ScAddress[] = [];
  if (!this.IsEmptyData(first, last)) {
    EndListeningIntersectedGroups.call(this, end, first, last, sharedRows);
    const position = new ColumnBlockPosition();
    this.InitBlockPosition(position);
    DeleteCells.call(
      this,
      position,
      first,
      last,
      InsertDeleteFlags.VALUE |
        InsertDeleteFlags.DATETIME |
        InsertDeleteFlags.STRING |
        InsertDeleteFlags.FORMULA,
    );
    end.purgeEmptyBroadcasters();
  }
  if (!doc.IsClipOrUndo()) {
    for (const formula of formulas) {
      const format = this.GetNumberFormat(doc.GetNonThreadedContext(), formula.aPos.Row());
      if (format % SV_COUNTRY_LANGUAGE_OFFSET === 0) formula.SetNeedNumberFormat(true);
    }
  }
  const textAttributes = celltextattr_block.create_block(formulas.length);
  const storage = { values: Array.from(formulas), size: formulas.length };
  const cells = this.GetCellStore();
  try {
    this.GetCellAttrStore().set(
      first,
      celltextattr_block.begin(textAttributes),
      celltextattr_block.end(textAttributes),
      celltextattr_element_callbacks,
    );
    cells.set(
      first,
      new delayed_delete_vector_iterator(storage, 0),
      new delayed_delete_vector_iterator(storage, formulas.length),
      formula_element_callbacks,
    );
  } finally {
    celltextattr_block.delete_block(textAttributes);
  }
  this.JoinNewFormulaCell(cells.position(first), formulas[0] as ScFormulaCell);
  this.JoinNewFormulaCell(cells.position(last), formulas[formulas.length - 1] as ScFormulaCell);
  if (doc.IsClipOrUndo() || doc.IsInsertingFromOtherDoc()) return true;
  for (const formula of formulas) doc.matrixSpills.Track(formula);
  const start = new StartListeningContext(doc);
  const affected = sharedRows.map(
    /** Includes surviving formula group boundaries. @param address - Prior group bound. @returns Worksheet row. */
    (address) => address.Row(),
  );
  this.StartListeningFormulaCells(
    start,
    end,
    Math.min(first, ...affected),
    Math.max(last, ...affected),
  );
  for (const formula of formulas) formula.SetDirty();
  doc.BroadcastCells(
    new ScRange(this.GetCol(), first, this.GetTab(), this.GetCol(), last, this.GetTab()),
    SfxHintId.ScDataChanged,
  );
  return true;
}
