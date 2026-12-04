/** @fileoverview Applies represented table dialog attributes through native ItemSetToTableParam ownership from tabsh.cxx. */
import { SvxIndentValue } from "../../../../editeng/inc/lrspitem";
import { SfxCallMode } from "../../../../sfx2/source/control/bindings";
import { SfxRequest } from "../../../../sfx2/source/control/request";
import { createSfxShell, type SfxShell } from "../../../../sfx2/source/control/shell";
import { createWriterInterface, getWriterSlotId } from "../../../sdi/swriter";
import { WRITER_COMMAND_IDS } from "../../../uiconfig/swriter/menubar/menubar-commands";
import { GetTableBackgroundItems, SetTableBackgroundItems } from "./tabsh-background";
import { tableAutoSumSlot } from "./tabsh-autosum";
import { CanDeleteTable, tableDeleteSlot } from "./tabsh-delete";
import { CanSplitCells, ExecuteSplitCells } from "./tabsh-split-cells";
import type { SwWrtShell } from "../wrtsh/wrtsh1";
import type { SwFEShell } from "../../core/frmedt/fetab";
import { SwFormatHoriOrient } from "../../../inc/fmtornt";
import { SwFormatFrameSize, SwFrameSize } from "../../../inc/fmtfsize";
import { SvxLRSpaceItem } from "../../../../editeng/source/items/frmitems";
import { RES_LR_SPACE, RES_FRM_SIZE, RES_HORI_ORIENT } from "../../../inc/hintids";
import { VertOrientation } from "../../../../offapi/com/sun/star/text/VertOrientation";
import { HoriOrientation } from "../../../../offapi/com/sun/star/text/HoriOrientation";
import { SwTabCols } from "../../core/bastyp/tabcol";
import { SwTableRep } from "../table/swtablerep";
import { TableMergeErr } from "../../../inc/tblenum";
import { PopMode } from "../../core/crsr/trvltbl";
import {
  SvxBoxItem,
  SvxBoxInfoItem,
  SvxBoxInfoItemValidFlags,
} from "../../../../editeng/source/items/frmitems";
import { SfxBoolItem } from "../../../../svl/source/items/cenumitm";
import { SwFormatRowSplit } from "../../../inc/fmtrowsplt";
import { SfxItemSet, SfxItemState } from "../../../../svl/source/items/itemset";
import { SID_ATTR_BORDER_INNER } from "../../../../svx/inc/svxids";
import {
  RES_BOX,
  RES_COLLAPSING_BORDERS,
  RES_UL_SPACE,
  RES_LAYOUT_SPLIT,
  RES_ROW_SPLIT,
} from "../../../inc/hintids";
import {
  SID_ATTR_TABLE_ROW_HEIGHT,
  SID_ATTR_TABLE_COLUMN_WIDTH,
  SID_ATTR_TABLE_ALIGNMENT,
  SID_ATTR_TABLE_LEFT_SPACE,
  SID_ATTR_TABLE_RIGHT_SPACE,
  FN_TABLE_REP,
  FN_PARAM_TABLE_NAME,
  FN_PARAM_TABLE_HEADLINE,
  FN_PARAM_INSERT_AFTER,
  FN_TABLE_SET_VERT_ALIGN,
} from "../../../inc/cmdid";
import { SwPtrItem } from "../utlui/uiitems";
import { SfxStringItem } from "../../../../svl/source/items/stritem";
import {
  SfxInt16Item,
  SfxInt32Item,
  SfxUInt32Item,
  SfxUInt16Item,
} from "../../../../svl/source/items/intitem";
import { SwTableFUNC } from "../table/tablemgr";
import type { SfxPoolItem } from "../../../../svl/source/items/poolitem";
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { LANGUAGE_DONTKNOW } from "../../../../i18nlangtag/inc/lang";
import {
  NUMBERFORMAT_ENTRY_NOT_FOUND,
  NfIndexTableOffset,
  SvNumFormatType,
} from "../../../../svl/inc/zforlist";
import { RES_BOXATR_FORMAT, RES_BOXATR_VALUE } from "../../../inc/hintids";
import { SwTableBoxNumFormat, SwTableBoxValue } from "../../core/attr/cellatr";
import type { WriterDialogController } from "../dialog/writer-dialog-controller";
import { importBoxProperties } from "../../filter/xml/xmlimpit";
/** Represented table-property inputs in native twips; original model owners remain in the shell. */
export interface SwTableProperties {
  readonly name?: string;
  readonly width: number;
  readonly horiOrient?: HoriOrientation;
  readonly marginLeft?: number;
  readonly marginRight?: number;
  readonly marginTop?: number;
  readonly marginBottom?: number;
  readonly columnWidths: readonly number[];
  /** Shared accepted native dialog owner; explicit width-vector ingress remains available. */
  readonly tableRep?: SwTableRep;
  readonly padding?: number | undefined;
  readonly border?: string | undefined;
  readonly borderItems?: SfxItemSet | undefined;
  readonly verticalAlign?: number | undefined;
  readonly headerRows: number;
  readonly repeatHeaderRows: boolean;
  readonly layoutSplit?: boolean;
  readonly rowSplit?: boolean;
}
/** Captures the represented native table-properties input over the source selection scope. @param shell - Original editing shell. @param backgroundDestination - Last accepted background destination. @returns Owned native input items. */
export function TableParamToItemSet(shell: SwFEShell, backgroundDestination = 0): SfxItemSet {
  const value = new SfxItemSet(shell.GetDoc().GetAttrPool(), [
    [RES_UL_SPACE, RES_UL_SPACE],
    [RES_BOX, RES_BOX],
    [RES_LAYOUT_SPLIT, RES_LAYOUT_SPLIT],
    [RES_ROW_SPLIT, RES_ROW_SPLIT],
    [RES_COLLAPSING_BORDERS, RES_COLLAPSING_BORDERS],
    [SID_ATTR_BORDER_INNER, SID_ATTR_BORDER_INNER],
    [FN_PARAM_TABLE_HEADLINE, FN_PARAM_TABLE_HEADLINE],
  ]);
  const info = new SvxBoxInfoItem(SID_ATTR_BORDER_INNER);
  info.SetDist(true);
  info.SetMinDist(true);
  info.SetDefDist(28);
  const tableNode = shell.IsCursorInTable();
  if (tableNode === undefined) {
    value.Put(info);
    return value;
  }
  GetTableBackgroundItems(shell, value, backgroundDestination);
  value.Put(tableNode.GetTable().GetFrameFormat().GetULSpace());
  value.Put(new SfxUInt16Item(FN_PARAM_TABLE_HEADLINE, tableNode.GetTable().GetRowsToRepeat()));
  value.Put(tableNode.GetTable().GetFrameFormat().GetAttrSet().Get(RES_LAYOUT_SPLIT));
  value.Put(tableNode.GetTable().GetFrameFormat().GetAttrSet().Get(RES_COLLAPSING_BORDERS));
  const selected = shell.IsTableMode();
  return shell.RunNotificationTransaction(
    /** Temporarily selects only for whole-table properties and restores original cursors. @returns Owned native items. */
    () => {
      if (!selected) {
        shell.Push();
        shell.SelTable();
      }
      try {
        const count = [...shell.GetCursor().GetRingContainer()].length;
        info.SetTable((shell.IsTableMode() && count > 1) || !selected);
        info.SetValid(SvxBoxInfoItemValidFlags.DISABLE, !selected || !shell.IsTableMode());
        value.Put(info);
        shell.GetTabBorders(value);
        const rowSplit = shell.GetRowSplit();
        if (rowSplit !== undefined) value.Put(rowSplit);
        return value;
      } finally {
        if (!selected) {
          shell.ClearMark();
          shell.Pop(PopMode.DeleteCurrent);
        }
      }
    },
  );
}
/** Applies explicitly published native table items as one source-owned history and notification group. @param shell - Original frame-editing shell. @param input - Native changed items or explicit legacy ingress. @returns Whether a table was targeted. */
export function ItemSetToTableParam(
  shell: SwFEShell,
  input: SfxItemSet | SwTableProperties,
): boolean {
  if (!(input instanceof SfxItemSet)) return ApplyExplicitTableProperties(shell, input);
  const table = shell.IsCursorInTable()?.GetTable();
  if (table === undefined) return false;
  return shell.RunNotificationTransaction(
    /** Consumes only explicitly set items and preserves the borrowed representation. @returns Whether admitted. */ () => {
      const undo = shell.GetDoc().GetUndoManager(),
        cursorState = shell.CaptureCursorState();
      undo.StartUndo("Table Properties");
      try {
        SetTableBackgroundItems(shell, input, cursorState);
        const borders =
          input.GetItemState(RES_BOX, false) === SfxItemState.SET ||
          input.GetItemState(SID_ATTR_BORDER_INNER, false) === SfxItemState.SET;
        const rowSplit = input.GetItemIfSet(RES_ROW_SPLIT, false);
        if (borders || rowSplit instanceof SwFormatRowSplit) {
          const selected = shell.IsTableMode();
          shell.Push();
          try {
            if (!selected) shell.SelTable();
            if (borders) shell.SetTabBorders(input, cursorState);
            if (rowSplit instanceof SwFormatRowSplit) shell.SetRowSplit(rowSplit, cursorState);
          } finally {
            if (!selected) shell.ClearMark();
            shell.Pop(PopMode.DeleteCurrent);
          }
        }
        const headline = input.GetItemIfSet(FN_PARAM_TABLE_HEADLINE, false);
        if (headline instanceof SfxUInt16Item) shell.SetRowsToRepeat(headline.GetValue());
        const vertical = input.GetItemIfSet(FN_TABLE_SET_VERT_ALIGN, false);
        if (vertical instanceof SfxUInt16Item) shell.SetBoxAlign(vertical.GetValue());
        const name = input.GetItemIfSet(FN_PARAM_TABLE_NAME, false);
        if (name instanceof SfxStringItem)
          shell.SetTableName(table.GetFrameFormat(), name.GetValue());
        const pointer = input.GetItemIfSet(FN_TABLE_REP, false);
        const representation = pointer instanceof SwPtrItem ? pointer.GetValue() : undefined;
        const attributeSet = new SfxItemSet(input.GetPool(), [
          [RES_FRM_SIZE, RES_FRM_SIZE],
          [RES_LR_SPACE, RES_UL_SPACE],
          [RES_HORI_ORIENT, RES_HORI_ORIENT],
          [RES_LAYOUT_SPLIT, RES_LAYOUT_SPLIT],
          [RES_COLLAPSING_BORDERS, RES_COLLAPSING_BORDERS],
        ]);
        if (representation instanceof SwTableRep) {
          const lr = new SvxLRSpaceItem(RES_LR_SPACE);
          lr.SetLeft(SvxIndentValue.twips(representation.left));
          lr.SetRight(SvxIndentValue.twips(representation.right));
          attributeSet.Put(lr);
          if (representation.align !== HoriOrientation.FULL)
            attributeSet.Put(new SwFormatFrameSize(SwFrameSize.Variable, representation.width));
          attributeSet.Put(new SwFormatHoriOrient(0, representation.align));
        }
        for (const which of [RES_LAYOUT_SPLIT, RES_UL_SPACE, RES_COLLAPSING_BORDERS])
          if (input.GetItemState(which, false) === SfxItemState.SET)
            attributeSet.Put(input.Get(which, false));
        if (representation instanceof SwTableRep && representation.HasColsChanged()) {
          const columns = new SwTabCols();
          shell.GetTabCols(columns);
          const singleRow = representation.FillTabCols(columns);
          shell.SetTabCols(columns, singleRow);
        }
        if (attributeSet.Count() !== 0) shell.SetTableAttr(attributeSet);
        return true;
      } finally {
        undo.EndUndo();
      }
    },
  );
}

/** Applies one accepted dialog as one native history and notification group. @param shell - Actual frame-editing shell. @param value - Accepted attributes. @returns Whether a table was targeted. */
function ApplyExplicitTableProperties(shell: SwFEShell, value: SwTableProperties): boolean {
  const table = shell.IsCursorInTable()?.GetTable();
  if (table === undefined) return false;
  if (
    value.tableRep === undefined &&
    (value.columnWidths.length !== table.GetColumnWidths().length ||
      value.columnWidths.some(
        /** Rejects invalid column attributes before any mutation. @param width - Authored width. @returns Whether invalid. */ (
          width,
        ) => !Number.isFinite(width) || width <= 0,
      ))
  )
    throw new Error("Writer table column width is invalid.");
  return shell.RunNotificationTransaction(
    /** Groups native property mutations. @returns Whether admitted. */ () => {
      const undo = shell.GetDoc().GetUndoManager();
      const cursorState = shell.CaptureCursorState();
      undo.StartUndo("Table Properties");
      try {
        const hasBorders =
          value.borderItems?.GetItemState(RES_BOX, false) === SfxItemState.SET ||
          value.borderItems?.GetItemState(SID_ATTR_BORDER_INNER, false) === SfxItemState.SET ||
          value.padding !== undefined ||
          value.border !== undefined;
        const borders =
          value.borderItems?.Clone() ??
          new SfxItemSet(shell.GetDoc().GetAttrPool(), [
            [RES_BOX, RES_BOX],
            [SID_ATTR_BORDER_INNER, SID_ATTR_BORDER_INNER],
          ]);
        if (hasBorders && value.borderItems === undefined) {
          const current = table
            .GetTabLines()
            .flatMap(
              /** Finds the original current box for omitted ingress fields. @param row - Row. @returns Boxes. */
              (row) => row.GetTabBoxes(),
            )
            .find(
              /** Matches the native current section. @param box - Box. @returns Whether current. */
              (box) =>
                box.GetStartNode() ===
                shell.GetCursor(false).GetPoint().GetNode().StartOfSectionNode(),
            );
          const item = current?.GetBox() ?? new SvxBoxItem(RES_BOX);
          // hasBorders guarantees a represented declaration; invalid values throw at ingress.
          const supplied = importBoxProperties(
            { padding: value.padding, border: value.border },
            RES_BOX,
          ) as SvxBoxItem;
          const box = item;
          if (value.padding !== undefined) box.SetAllDistances(value.padding);
          if (value.border !== undefined)
            for (const edge of [0, 1, 2, 3]) box.SetLine(supplied.GetLine(edge), edge);
          const info = new SvxBoxInfoItem(SID_ATTR_BORDER_INNER);
          info.SetTable(true);
          info.SetDist(true);
          if (value.border === undefined) {
            info.SetValid(SvxBoxInfoItemValidFlags.ALL, false);
            info.SetValid(SvxBoxInfoItemValidFlags.DISTANCE);
          } else {
            info.SetLine(supplied.GetTop(), 0);
            info.SetLine(supplied.GetLeft(), 1);
          }
          borders.Put(box);
          borders.Put(info);
        }
        if (hasBorders || value.rowSplit !== undefined) {
          const selected = shell.IsTableMode();
          shell.Push();
          try {
            if (!selected) shell.SelTable();
            if (hasBorders) shell.SetTabBorders(borders, cursorState);
            if (value.rowSplit !== undefined)
              shell.SetRowSplit(new SwFormatRowSplit(value.rowSplit), cursorState);
          } finally {
            if (!selected) shell.ClearMark();
            shell.Pop(PopMode.DeleteCurrent);
          }
        }
        shell.SetRowsToRepeat(value.repeatHeaderRows ? value.headerRows : 0);
        if (value.name !== undefined) shell.SetTableName(table.GetFrameFormat(), value.name);
        if (value.verticalAlign !== undefined) shell.SetBoxAlign(value.verticalAlign);
        // Native dialog owners retain hidden intervals and gate separator application.
        if (value.tableRep === undefined || value.tableRep.HasColsChanged()) {
          const columns = new SwTabCols();
          shell.GetTabCols(columns);
          const representation =
            value.tableRep ?? new SwTableRep(table, columns.GetRightMax(), columns);
          if (value.tableRep === undefined) {
            representation.left = value.marginLeft ?? columns.GetLeft();
            representation.right = value.marginRight ?? columns.GetRightMax() - columns.GetRight();
            representation.width = value.width;
            representation.columns.splice(
              0,
              representation.GetAllColCount(),
              ...value.columnWidths.map(
                /** Converts explicit legacy width declarations at ingress. @param width - Authored width. @returns Visible native interval. */
                (width) => ({ nWidth: width, bVisible: true }),
              ),
            );
          }
          const singleRow = representation.FillTabCols(columns);
          shell.SetTabCols(columns, singleRow);
        }
        const merge =
          value.borderItems?.GetItemState(RES_COLLAPSING_BORDERS, false) === SfxItemState.SET
            ? value.borderItems.Get(RES_COLLAPSING_BORDERS)
            : undefined;
        shell.SetTableAttr({
          width: value.width,
          ...(merge instanceof SfxBoolItem
            ? { borderModel: merge.GetValue() ? "collapsing" : "separating" }
            : {}),
          ...(value.layoutSplit === undefined ? {} : { layoutSplit: value.layoutSplit }),
          ...(value.horiOrient === undefined
            ? {}
            : {
                horiOrient: value.horiOrient,
                marginLeft: value.marginLeft,
                marginRight: value.marginRight,
                marginTop: value.marginTop,
                marginBottom: value.marginBottom,
                align: undefined,
              }),
        });
        return true;
      } finally {
        undo.EndUndo();
      }
    },
  );
}
const tableNumberCategories: Readonly<Record<string, number>> = {
  [WRITER_COMMAND_IDS.numberFormatStandard]: SvNumFormatType.NUMBER,
  [WRITER_COMMAND_IDS.numberFormatDecimal]: SvNumFormatType.NUMBER,
  [WRITER_COMMAND_IDS.numberFormatScientific]: SvNumFormatType.SCIENTIFIC,
  [WRITER_COMMAND_IDS.numberFormatDate]: SvNumFormatType.DATE,
  [WRITER_COMMAND_IDS.numberFormatTime]: SvNumFormatType.TIME,
  [WRITER_COMMAND_IDS.numberFormatCurrency]: SvNumFormatType.CURRENCY,
  [WRITER_COMMAND_IDS.numberFormatPercent]: SvNumFormatType.PERCENT,
};
/** Native table context owns represented row insertion slots and state. */
export class SwTableShell {
  private readonly commandShell: SfxShell;
  /** Creates a table slot owner over the actual frame-editing shell. @param wrtShell - Native editing shell. @param dialogs - View-owned modal requests. @returns Nothing. */
  public constructor(
    private readonly wrtShell: SwWrtShell,
    private readonly dialogs?: WriterDialogController,
  ) {
    this.commandShell = createSfxShell(
      this,
      createWriterInterface([
        tableAutoSumSlot(this.wrtShell),
        ...[WRITER_COMMAND_IDS.numberFormat, ...Object.keys(tableNumberCategories)].map(
          /** Registers the native string and preset formatting slots. @param id - Writer slot. @returns Slot handler. */ (
            id,
          ) => ({
            id,
            capabilityId: "CAP-0137" as const,
            /** Applies a preset or the original typed format argument. @param _context - Slot owner. @param items - Native request items. @returns Whether applied. */
            execute: (_context: unknown, items: readonly SfxPoolItem[]) =>
              this.ExecNumberFormat(id, items),
            /** Mirrors protection-sensitive native slot admission. @returns Whether available. */
            isEnabled: () => this.wrtShell.CanSetTableBoxFormulaAttrs(),
          }),
        ),
        {
          id: WRITER_COMMAND_IDS.tableNumberFormatDialog,
          capabilityId: "CAP-0137",
          /** Opens the native table number format request. @returns Whether a format was applied. */
          execute: () => this.ExecuteNumberFormatDialog(),
          /** Checks the active selection's write state. @returns Whether available. */
          isEnabled: () => this.dialogs !== undefined && this.wrtShell.CanSetTableBoxFormulaAttrs(),
        },
        ...(
          [
            [WRITER_COMMAND_IDS.cellVertTop, VertOrientation.NONE],
            [WRITER_COMMAND_IDS.cellVertCenter, VertOrientation.CENTER],
            [WRITER_COMMAND_IDS.cellVertBottom, VertOrientation.BOTTOM],
          ] as const
        ).map(
          /** Binds native Boolean alignment states, including all-false mixed selection. @param entry - Slot and orientation. @returns Handler. */
          ([id, alignment]) => ({
            id,
            capabilityId: "CAP-0137" as const,
            /** Applies the source-owned cell attribute. @returns Whether changed. */
            execute: () => this.wrtShell.SetBoxAlign(alignment),
            /** Tests the original table context. @returns Whether available. */
            isEnabled: () => this.wrtShell.IsCursorInTable() !== undefined,
            /** Reads the original common alignment. @returns Whether selected. */
            isChecked: () => this.wrtShell.GetBoxAlign() === alignment,
          }),
        ),
        ...[WRITER_COMMAND_IDS.setOptimalRowHeight, WRITER_COMMAND_IDS.distributeRows].map(
          /** Binds native test-only state and literal one/two-pass execution. @param id - Original row-sizing slot. @returns Handler. */
          (id) => ({
            id,
            capabilityId: "CAP-0137" as const,
            /** Completes each shell action before the next pass reads original frame areas. @returns Whether admitted. */
            execute: () => {
              if (id === WRITER_COMMAND_IDS.setOptimalRowHeight) {
                this.wrtShell.BalanceRowHeight(false, true);
                return this.wrtShell.BalanceRowHeight(false, false);
              }
              return this.wrtShell.BalanceRowHeight(true) && this.wrtShell.BalanceRowHeight(false);
            },
            /** Queries source multiple-row admission without recalculating or mutating frames. @returns Whether available. */
            isEnabled: () =>
              this.wrtShell.IsCursorInTable() !== undefined && this.wrtShell.BalanceRowHeight(true),
          }),
        ),
        {
          id: WRITER_COMMAND_IDS.setMinimalRowHeight,
          capabilityId: "CAP-0137",
          /** Applies the complete native default frame-size item. @returns Whether changed. */
          execute: () => this.wrtShell.SetRowHeight(new SwFormatFrameSize()),
          /** Mixed row heights remain enabled, as in native GetState. @returns Whether available. */
          isEnabled: () =>
            this.wrtShell.IsCursorInTable() !== undefined &&
            this.wrtShell.GetRowHeight()?.GetHeightSizeType() !== SwFrameSize.Variable,
        },
        {
          id: WRITER_COMMAND_IDS.headingRowsRepeat,
          capabilityId: "CAP-0137",
          /** Native execution toggles the count, ignoring Boolean arguments. @returns Whether changed. */
          execute: () =>
            this.wrtShell.SetRowsToRepeat(
              this.wrtShell.GetRowsToRepeat() !== 0 ? 0 : this.wrtShell.GetRowSelectionFromTop(),
            ),
          /** Admits an existing headline or a selected top-row prefix. @returns Whether available. */
          isEnabled: () =>
            this.wrtShell.IsCursorInTable() !== undefined &&
            (this.wrtShell.GetRowsToRepeat() !== 0 || this.wrtShell.GetRowSelectionFromTop() !== 0),
          /** Reads the native headline count. @returns Whether checked. */
          isChecked: () => this.wrtShell.GetRowsToRepeat() !== 0,
        },
        {
          id: WRITER_COMMAND_IDS.rowSplit,
          capabilityId: "CAP-0137",
          /** Consumes the native explicit Boolean item or toggles common state; mixed becomes true. @param _context - Owning shell. @param items - Request items. @returns Whether changed. */
          execute: (_context: unknown, items: readonly SfxPoolItem[]) => {
            const explicit = items.find(
              /** Locates the native slot item. @param item - Original item. @returns Whether matching. */
              (item) =>
                item.Which() === getWriterSlotId(WRITER_COMMAND_IDS.rowSplit) &&
                item instanceof SfxBoolItem,
            );
            const current = this.wrtShell.GetRowSplit();
            return this.wrtShell.SetRowSplit(
              new SwFormatRowSplit(
                explicit instanceof SfxBoolItem
                  ? explicit.GetValue()
                  : current === undefined || !current.GetValue(),
              ),
            );
          },
          /** Table-level splitting gates the row command. @returns Whether available. */
          isEnabled: () => {
            const split = this.wrtShell
              .IsCursorInTable()
              ?.GetTable()
              .GetFrameFormat()
              .GetAttrSet()
              .Get(RES_LAYOUT_SPLIT);
            return split instanceof SfxBoolItem && split.GetValue();
          },
          /** Preserves the actual row attribute item identity. @returns Common item. */
          getStateValue: () => this.wrtShell.GetRowSplit(),
          /** Publishes mixed selected rows. @returns Whether invalidated. */
          isMixed: () => this.wrtShell.GetRowSplit() === undefined,
          /** Publishes the common Boolean state. @returns Whether checked. */
          isChecked: () => this.wrtShell.GetRowSplit()?.GetValue() ?? false,
        },
        ...[
          WRITER_COMMAND_IDS.tableRowHeight,
          WRITER_COMMAND_IDS.tableColumnWidth,
          WRITER_COMMAND_IDS.tableAlignment,
          WRITER_COMMAND_IDS.tableLeftSpace,
          WRITER_COMMAND_IDS.tableRightSpace,
        ].map(
          /** Binds native table metrics and state-only spacing. @param id - Native slot URL. @returns Handler. */
          (id) => ({
            id,
            capabilityId: "CAP-0137" as const,
            /** Applies typed native arguments. @param _context - Owning shell. @param items - Actual request items. @returns Whether applied. */
            execute: (_context: unknown, items: readonly SfxPoolItem[]) =>
              this.ExecuteMetrics(id, items),
            /** Reads the native current item. @returns Native state item. */
            getStateValue: () => this.GetMetricState(id),
            /** Tests current table context. @returns Whether available. */
            isEnabled: () => this.wrtShell.IsCursorInTable() !== undefined,
            /** Leaves mixed row height blank. @returns Whether unset. */
            isMixed: () =>
              id === WRITER_COMMAND_IDS.tableRowHeight &&
              this.wrtShell.GetRowHeight() === undefined,
          }),
        ),
        {
          id: WRITER_COMMAND_IDS.protectCells,
          capabilityId: "CAP-0137",
          /** Protects the selected native table cells. @returns Whether applied. */
          execute: () => this.wrtShell.ProtectCells(),
          /** Admits protection in the active writable table. @returns Whether available. */
          isEnabled: () =>
            this.wrtShell.IsCursorInTable() !== undefined &&
            !this.wrtShell.GetViewOptions().IsReadonly(),
        },
        {
          id: WRITER_COMMAND_IDS.unprotectCells,
          capabilityId: "CAP-0137",
          /** Clears protection from the selected native cells. @returns Whether applied. */
          execute: () => this.wrtShell.UnProtectCells(),
          /** Tests the current native table selection for protected cells. @returns Whether available. */
          isEnabled: () => this.wrtShell.CanUnProtectCells(),
        },
        ...[WRITER_COMMAND_IDS.deleteRows, WRITER_COMMAND_IDS.deleteColumns].map(
          tableDeleteSlot,
          this.wrtShell,
        ),
        {
          id: WRITER_COMMAND_IDS.deleteTable,
          capabilityId: "CAP-0137",
          /** Removes the active table through native structural history. @returns Whether it was removed. */
          execute: () => this.wrtShell.DeleteTable(),
          /** Admits deletion only in a writable table. @returns Whether available. */
          isEnabled: () => CanDeleteTable(this.wrtShell),
        },
        {
          id: WRITER_COMMAND_IDS.mergeCells,
          capabilityId: "CAP-0137",
          /** Merges the actual selected table boxes through native shell and document history. @returns Whether the merge completed. */
          execute: () => this.wrtShell.MergeTab() === TableMergeErr.Ok,
          /** Requires a writable native table selection. @returns Whether the command is available. */
          isEnabled: () =>
            this.wrtShell.IsTableMode() &&
            !this.wrtShell.GetViewOptions().IsReadonly() &&
            !this.wrtShell.HasReadonlyTableSelection(),
        },
        {
          id: WRITER_COMMAND_IDS.splitCell,
          capabilityId: "CAP-0137",
          /** Consumes native SDI arguments or opens SvxSplitTableDlg. @param _context - Slot owner. @param _items - Request arguments. @param request - Original dispatch. @returns Whether the split was admitted. */
          execute: (_context: unknown, _items: readonly SfxPoolItem[], request: SfxRequest) =>
            ExecuteSplitCells(this.wrtShell, this.dialogs, request),
          /** Applies the native protected-cursor disable flag. @returns Whether available. */
          isEnabled: () => CanSplitCells(this.wrtShell),
        },
        ...[WRITER_COMMAND_IDS.insertRowDialog, WRITER_COMMAND_IDS.insertColumnDialog].map(
          /** Routes explicit insertion dialog commands to the active table shell. @param id - Native slot. @returns Handler. */ (
            id,
          ) => ({
            id,
            capabilityId: "CAP-0137" as const,
            /** Opens the original modal. @returns Whether insertion succeeded. */
            execute: () => this.ExecuteInsertDialog(id === WRITER_COMMAND_IDS.insertColumnDialog),
            /** Admits a writable table and the original row headline restriction. @returns Whether available. */
            isEnabled: () =>
              this.dialogs !== undefined &&
              this.CanInsert() &&
              (id === WRITER_COMMAND_IDS.insertColumnDialog ||
                !this.wrtShell.IsInRepeatedHeadline()),
          }),
        ),
        ...(
          [
            [WRITER_COMMAND_IDS.insertRowsBefore, false, false],
            [WRITER_COMMAND_IDS.insertRowsAfter, true, false],
            [WRITER_COMMAND_IDS.insertColumnsBefore, false, true],
            [WRITER_COMMAND_IDS.insertColumnsAfter, true, true],
          ] as const
        ).map(
          /** Binds the native quick insertion slots. @param slot - Slot, direction and column mode. @returns Slot handler. */ ([
            id,
            after,
            column,
          ]) => ({
            id,
            capabilityId: "CAP-0137" as const,
            /** Consumes the native invocation. @param _context - Slot owner. @param _items - Request items. @param request - Original invocation. @returns Whether inserted. */
            execute: (_context: unknown, _items: readonly SfxPoolItem[], request: SfxRequest) =>
              this.Execute(after, column, request),
            /** Applies the native row-after state restriction. @returns Whether available. */
            isEnabled: () =>
              this.CanInsert() &&
              (id !== WRITER_COMMAND_IDS.insertRowsAfter || !this.wrtShell.IsInRepeatedHeadline()),
          }),
        ),
        ...[
          WRITER_COMMAND_IDS.entireCell,
          WRITER_COMMAND_IDS.entireRow,
          WRITER_COMMAND_IDS.entireColumn,
          WRITER_COMMAND_IDS.selectTable,
        ].map(
          /** Binds native cell, row, column and whole-table selection. @param id - Slot. @returns Slot handler. */ (
            id,
          ) => ({
            id,
            capabilityId: "CAP-0137" as const,
            /** Selects the represented table scope. @returns Whether selected. */
            execute: () => this.Select(id),
            /** Requires a table under the caret. @returns Whether available. */
            isEnabled: () => this.wrtShell.IsCursorInTable() !== undefined,
          }),
        ),
      ]),
    );
    this.commandShell.GetInterface().RegisterPopupMenu("table");
  }
  /** Queries the exact typed sidebar item from native Table GetState. @param id - Native command. @returns Owned state item or absent mixed row height. */
  private GetMetricState(id: string): SfxPoolItem | undefined {
    const table = this.wrtShell.IsCursorInTable()?.GetTable();
    if (table === undefined) return undefined;
    if (id === WRITER_COMMAND_IDS.tableRowHeight) {
      const height = this.wrtShell.GetRowHeight();
      return height === undefined
        ? undefined
        : new SfxUInt32Item(SID_ATTR_TABLE_ROW_HEIGHT, height.GetHeight());
    }
    if (id === WRITER_COMMAND_IDS.tableColumnWidth) {
      const manager = new SwTableFUNC(this.wrtShell);
      manager.InitTabCols();
      return new SfxUInt32Item(
        SID_ATTR_TABLE_COLUMN_WIDTH,
        manager.GetColWidth(manager.GetCurColNum()),
      );
    }
    const format = table.GetFrameFormat(),
      alignment = format.GetHoriOrient().GetHoriOrient();
    if (id === WRITER_COMMAND_IDS.tableAlignment)
      return new SfxUInt16Item(SID_ATTR_TABLE_ALIGNMENT, alignment);
    const columns = new SwTabCols();
    this.wrtShell.GetTabCols(columns);
    const space = columns.GetRightMax(),
      lr = format.GetLRSpace();
    let left = lr.ResolveLeft(),
      right = lr.ResolveRight();
    const size = format.GetFrameSize(),
      percent = size.GetWidthPercent();
    let width =
      alignment === HoriOrientation.FULL
        ? columns.GetRight()
        : [
              HoriOrientation.LEFT_AND_WIDTH,
              HoriOrientation.LEFT,
              HoriOrientation.RIGHT,
              HoriOrientation.CENTER,
            ].includes(alignment)
          ? size.GetWidth()
          : space - left - right;
    if (percent) width = Math.trunc((space * percent) / 100);
    if (alignment !== HoriOrientation.FULL) {
      const remainder = space - width;
      if (alignment === HoriOrientation.CENTER) left = right = Math.trunc(remainder / 2);
      else if (alignment === HoriOrientation.LEFT) {
        left = 0;
        right = remainder;
      } else if (alignment === HoriOrientation.RIGHT) {
        left = remainder;
        right = 0;
      } else if (alignment === HoriOrientation.LEFT_AND_WIDTH) right = remainder - left;
    }
    return id === WRITER_COMMAND_IDS.tableLeftSpace
      ? new SfxInt32Item(SID_ATTR_TABLE_LEFT_SPACE, left)
      : new SfxInt32Item(SID_ATTR_TABLE_RIGHT_SPACE, right);
  }

  /** Executes consumed native table sidebar slots without untyped ingress. @param id - Native command. @param items - Request items. @returns Whether a typed request was accepted. */
  private ExecuteMetrics(id: string, items: readonly SfxPoolItem[]): boolean {
    if (this.wrtShell.IsCursorInTable() === undefined) return false;
    const which =
      id === WRITER_COMMAND_IDS.tableRowHeight
        ? SID_ATTR_TABLE_ROW_HEIGHT
        : id === WRITER_COMMAND_IDS.tableColumnWidth
          ? SID_ATTR_TABLE_COLUMN_WIDTH
          : SID_ATTR_TABLE_ALIGNMENT;
    const item = items.find(
      /** Finds the exact native request item. @param candidate - Request item. @returns Whether targeted. */
      (candidate) => candidate.Which() === which,
    );
    if (id === WRITER_COMMAND_IDS.tableRowHeight && item instanceof SfxUInt32Item) {
      const height = this.wrtShell.GetRowHeight();
      if (height === undefined) return false;
      if (height.GetHeightSizeType() === SwFrameSize.Variable)
        height.SetHeightSizeType(SwFrameSize.Minimum);
      height.SetHeight(item.GetValue());
      return this.wrtShell.SetRowHeight(height);
    }
    if (id === WRITER_COMMAND_IDS.tableColumnWidth && item instanceof SfxUInt32Item) {
      const manager = new SwTableFUNC(this.wrtShell);
      manager.InitTabCols();
      return manager.SetColWidth(manager.GetCurColNum(), item.GetValue());
    }
    if (
      id !== WRITER_COMMAND_IDS.tableAlignment ||
      !(item instanceof SfxUInt16Item) ||
      item.GetValue() > HoriOrientation.LEFT_AND_WIDTH
    )
      return false;
    const alignment = item.GetValue();
    const leftItem = items.find(
        /** Resolves the optional native left item. @param candidate - Request item. @returns Whether left. */
        (candidate) => candidate.Which() === SID_ATTR_TABLE_LEFT_SPACE,
      ),
      rightItem = items.find(
        /** Resolves the optional native right item. @param candidate - Request item. @returns Whether right. */
        (candidate) => candidate.Which() === SID_ATTR_TABLE_RIGHT_SPACE,
      );
    let left = leftItem instanceof SfxInt32Item ? leftItem.GetValue() : 0,
      right = rightItem instanceof SfxInt32Item ? rightItem.GetValue() : 0;
    const columns = new SwTabCols();
    this.wrtShell.GetTabCols(columns);
    const space = columns.GetRightMax();
    let width = space;
    switch (alignment) {
      case HoriOrientation.LEFT:
        if (23 < space - right) width = space - right;
        else {
          width = 23;
          right = space - 23;
        }
        left = 0;
        break;
      case HoriOrientation.RIGHT:
        if (23 < space - left) width = space - left;
        else {
          width = 23;
          left = space - 23;
        }
        right = 0;
        break;
      case HoriOrientation.LEFT_AND_WIDTH:
        right = 0;
        left = Math.min(left, space);
        break;
      case HoriOrientation.FULL:
        left = right = 0;
        break;
      case HoriOrientation.CENTER:
        if (23 < space - 2 * left) width = space - 2 * left;
        else {
          width = 23;
          left = right = Math.trunc((space - 23) / 2);
        }
        break;
      case HoriOrientation.NONE:
        if (23 < space - left - right) width = space - left - right;
        else {
          width = 23;
          left = right = Math.trunc((space - 23) / 2);
        }
        break;
    }
    const attributes = new SfxItemSet(this.wrtShell.GetDoc().GetAttrPool(), [
      [RES_FRM_SIZE, RES_FRM_SIZE],
      [RES_LR_SPACE, RES_LR_SPACE],
      [RES_HORI_ORIENT, RES_HORI_ORIENT],
    ]);
    attributes.Put(new SwFormatFrameSize(SwFrameSize.Variable, width));
    const lr = new SvxLRSpaceItem(RES_LR_SPACE);
    lr.SetLeft(SvxIndentValue.twips(left));
    lr.SetRight(SvxIndentValue.twips(right));
    attributes.Put(lr);
    attributes.Put(new SwFormatHoriOrient(0, alignment));
    return this.wrtShell.RunNotificationTransaction(
      /** Groups table frame attributes in native history. @returns Whether applied. */
      () => {
        const undo = this.wrtShell.GetDoc().GetUndoManager();
        undo.StartUndo("Table Properties");
        try {
          return this.wrtShell.SetTableAttr(attributes);
        } finally {
          undo.EndUndo();
        }
      },
    );
  }

  /** Applies the original table format slot in the cursor's language. @param id - Source command. @param items - Optional format code item. @returns Whether applied. */
  private ExecNumberFormat(id: string, items: readonly SfxPoolItem[]): boolean {
    if (!this.wrtShell.CanSetTableBoxFormulaAttrs()) return false;
    const formatter = this.wrtShell.GetDoc().GetNumberFormatter();
    const point = this.wrtShell.GetCursor().GetPoint();
    const language =
      point.GetNode().GetTextNode()?.GetLang(point.GetContentIndex()) ?? LANGUAGE_DONTKNOW;
    if (id !== WRITER_COMMAND_IDS.numberFormat) {
      const type = tableNumberCategories[id];
      if (type === undefined) return false;
      const offset =
        id === WRITER_COMMAND_IDS.numberFormatDecimal ? NfIndexTableOffset.NF_NUMBER_1000DEC2 : 0;
      return this.ApplyNumberFormat(formatter.GetStandardFormat(type, language) + offset);
    }
    const slot = getWriterSlotId(id);
    const item = items.find(
      /** Reads the native NumberFormat string item. @param input - Request argument. @returns Whether it carries the format code. */ (
        input,
      ) => input instanceof SfxStringItem && input.Which() === slot,
    );
    if (!(item instanceof SfxStringItem)) return false;
    const code = unicode(item.GetValue());
    try {
      const key: [number] = [formatter.GetEntryKey(code, language)];
      if (
        key[0] === NUMBERFORMAT_ENTRY_NOT_FOUND &&
        !formatter.PutEntry(code, [0], [SvNumFormatType.ALL], key, language)
      )
        return false;
      return this.ApplyNumberFormat(key[0]);
    } finally {
      code.dispose();
    }
  }

  /** Applies the format-only item set shared by the native table slots. @param key - Accepted number-format key. @returns Whether selected boxes changed. */
  private ApplyNumberFormat(key: number): boolean {
    const items = new SfxItemSet(this.wrtShell.GetDoc().GetAttrPool(), [
      [RES_BOXATR_FORMAT, RES_BOXATR_FORMAT],
    ]);
    try {
      items.Put(new SwTableBoxNumFormat(key));
      return this.wrtShell.SetTableBoxFormulaAttrs(items);
    } finally {
      items.Dispose();
    }
  }

  /** Exchanges the explicit common box format and cached value with the native Numbers dialog. @returns Whether the selected cells were updated. */
  private async ExecuteNumberFormatDialog(): Promise<boolean> {
    const shell = this.wrtShell;
    if (!this.dialogs || !shell.CanSetTableBoxFormulaAttrs()) return false;
    const doc = shell.GetDoc();
    const formatter = doc.GetNumberFormatter();
    const items = new SfxItemSet(doc.GetAttrPool(), [
      [RES_BOXATR_FORMAT, RES_BOXATR_FORMAT],
      [RES_BOXATR_VALUE, RES_BOXATR_VALUE],
    ]);
    try {
      shell.GetTableBoxFormulaAttrs(items);
      const format = items.GetItemIfSet(RES_BOXATR_FORMAT);
      const value = items.Get(RES_BOXATR_VALUE) as SwTableBoxValue;
      const key = format instanceof SwTableBoxNumFormat ? format.GetValue() : undefined;
      const point = shell.GetCursor().GetPoint();
      const language =
        point.GetNode().GetTextNode()?.GetLang(point.GetContentIndex()) ?? LANGUAGE_DONTKNOW;
      const standard = key === undefined ? undefined : formatter.GetEntry(key);
      const result = await this.dialogs.RequestTableNumberFormat({
        formatter,
        category: standard?.GetMaskedType() ?? SvNumFormatType.ALL,
        language:
          standard?.GetLanguage() ??
          formatter.GetEntry(formatter.GetStandardIndex(language))?.GetLanguage() ??
          language,
        ...(key !== undefined && { standard: key }),
        sample: items.GetItemIfSet(RES_BOXATR_VALUE)
          ? value.GetValue()
          : shell.GetTableBoxText() || value.GetValue(),
        oneArea: false,
      });
      if (result === undefined || doc !== shell.GetDoc()) return false;
      return this.ApplyNumberFormat(result);
    } finally {
      items.Dispose();
    }
  }

  /** Returns the native dispatcher shell. @returns Command shell. */
  public GetCommandShell(): SfxShell {
    return this.commandShell;
  }
  /** Executes native table selection with upstream standard-mode rules. @param id - Native selection slot. @returns Whether selected. */
  private Select(id: string): boolean {
    return this.wrtShell.RunNotificationTransaction(
      /** Brackets standard reset and final selection. @returns Whether selected. */ () => {
        if (id === WRITER_COMMAND_IDS.entireCell) return this.wrtShell.SelectTableCell();
        this.wrtShell.EnterStdMode();
        if (id === WRITER_COMMAND_IDS.entireRow) return this.wrtShell.SelectTableRow();
        if (id === WRITER_COMMAND_IDS.entireColumn) return this.wrtShell.SelectTableCol();
        return this.wrtShell.SelectTable();
      },
    );
  }
  /** Checks insertion admission on the live table context. @returns Whether insertion is available. */
  private CanInsert(): boolean {
    return (
      this.wrtShell.IsCursorInTable() !== undefined && !this.wrtShell.GetViewOptions().IsReadonly()
    );
  }

  /** Accepts the native modal and reuses the insertion slots' count and direction arguments. @param column - Column mode. @returns Whether inserted. */
  private async ExecuteInsertDialog(column: boolean): Promise<boolean> {
    if (!this.dialogs || !this.CanInsert() || (!column && this.wrtShell.IsInRepeatedHeadline()))
      return false;
    const document = this.wrtShell.GetDoc();
    const result = await this.dialogs.RequestInsertRowColumn(column);
    if (!result || this.wrtShell.GetDoc() !== document || !this.CanInsert()) return false;
    const slot = getWriterSlotId(
      column ? WRITER_COMMAND_IDS.insertColumnsAfter : WRITER_COMMAND_IDS.insertRowsAfter,
    );
    const request = new SfxRequest(
      slot,
      [new SfxUInt16Item(slot, result.count), new SfxBoolItem(FN_PARAM_INSERT_AFTER, result.after)],
      SfxCallMode.SYNCHRON | SfxCallMode.RECORD,
    );
    const insertion = this.wrtShell
      .GetView()
      .GetViewFrame()
      .GetDispatcher()
      .ExecuteRequest(request);
    return insertion.status === "executed" && insertion.value === true;
  }

  /** Derives the count from native request items or the selected row/column coordinates. @param behind - Trailing edge for implicit insertions. @param columnMode - Native column command. @param request - Slot request containing optional count and direction. @returns Whether inserted. */
  public Execute(
    behind: boolean,
    columnMode = false,
    request?: SfxRequest,
  ): boolean | Promise<boolean> {
    if (!this.CanInsert()) return false;
    const items = request?.GetArgs() ?? [];
    const countItem = items.find(
      /** Locates the slot-owned count. @param item - Native argument. @returns Whether this is the count. */ (
        item,
      ) => item.Which() === request?.GetSlot(),
    );
    if (countItem instanceof SfxInt16Item || countItem instanceof SfxUInt16Item) {
      const count = countItem.GetValue() & 0xffff;
      const after = items.find(
        /** Locates the insertion direction. @param item - Native argument. @returns Whether this is the direction. */ (
          item,
        ) => item.Which() === FN_PARAM_INSERT_AFTER,
      );
      return count
        ? this.Insert(count, after instanceof SfxBoolItem ? after.GetValue() : true, columnMode)
        : this.dialogs !== undefined && this.ExecuteInsertDialog(columnMode);
    }
    if (request?.IsAPI()) return this.dialogs !== undefined && this.ExecuteInsertDialog(columnMode);
    const table = this.wrtShell.IsCursorInTable()?.GetTable();
    if (table === undefined) return false;
    const boxes = this.wrtShell.GetTableSel(),
      selected = table.GetTabLines().flatMap(
        /** Resolves rows containing selected native boxes. @param row - Original row. @param index - Row coordinate. @returns Selected coordinate. */
        (row, index) =>
          row.GetTabBoxes().flatMap(
            /** Reads actual selected coordinates. @param box - Native box. @param column - Coordinate. @returns Row or column coordinate. */
            (box, column) => (boxes.includes(box) ? [columnMode ? column : index] : []),
          ),
      );
    return selected.length !== 0
      ? this.Insert(Math.max(...selected) - Math.min(...selected) + 1, behind, columnMode)
      : this.dialogs !== undefined && this.ExecuteInsertDialog(columnMode);
  }

  /** Keeps the original inner border state in the same undo group as insertion. @param count - Number of rows or columns. @param after - Whether to insert after selection. @param column - Column mode. @returns Whether inserted. */
  private Insert(count: number, after: boolean, column: boolean): boolean {
    const shell = this.wrtShell;
    if (!column && shell.IsInRepeatedHeadline()) return false;
    return shell.RunNotificationTransaction(
      /** Captures and restores the original inner border around structural insertion. @returns Whether inserted. */ () => {
        const before = TableParamToItemSet(shell);
        const borders = new SfxItemSet(before.GetPool(), [
          [SID_ATTR_BORDER_INNER, SID_ATTR_BORDER_INNER],
        ]);
        const undo = shell.GetDoc().GetUndoManager();
        undo.StartUndo(column ? "Insert Columns" : "Insert Rows");
        try {
          const inserted = column ? shell.InsertCol(count, after) : shell.InsertRow(count, after);
          if (inserted) {
            borders.Put(before.Get(SID_ATTR_BORDER_INNER));
            ItemSetToTableParam(shell, borders);
          }
          return inserted;
        } finally {
          undo.EndUndo();
          borders.Dispose();
          before.Dispose();
        }
      },
    );
  }
}
