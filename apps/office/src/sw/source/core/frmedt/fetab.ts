/** @fileoverview Owns represented native SwFEShell table attributes, selection and history from fetab.cxx. */
import type { SvxBrushItem } from "../../../../editeng/source/items/frmitems.brush";
import { SetSwRowBackground } from "../docnode/ndtbl1";
import { SwEditShell } from "../edit/edtab";
import { SwTable, type SwTableBox, type SwTableFormat } from "../table/swtable";
import { SwTableNode, SwTableBoxStartNode, type SwStartNode } from "../docnode/node";
import { GotoObj } from "./feshview";
import { SetPageStyle } from "./fedesc";
import type { SwPageDesc } from "../layout/pagedesc";
import { CheckSplitCells } from "./tblsel";
import type { SwTextNode } from "../txtnode/ndtxt";
import { GetFlyDeletionSource } from "../undo/undobj1";
import { isInProtectedTable } from "../crsr/trvltbl";
import { SwUndoAttrTable } from "../undo/untbl";
import type { SwUndoCursorState } from "../undo/undobj";
import { TableMergeErr } from "../../../inc/tblenum";
import { SwTab, tableSelectionKind, type SwTableMousePoint } from "../../../inc/fesh";
import {
  SwTabFrame,
  type SwRowFrame,
  type SwCellFrame,
  type SwTableMouseCell,
  type SwTableMouseRect,
} from "../layout/tabfrm";
import { SwTabCols } from "../bastyp/tabcol";
import { SwDoc } from "../doc/doc";
import { ChangeColumnWidth } from "../doc/tblrwcl";
import { SwFormatFrameSize, SwFrameSize } from "../../../inc/fmtfsize";
import type { SwFormatRowSplit } from "../../../inc/fmtrowsplt";
import { SwPosition } from "../crsr/pam";
import type { SwFlyFrameFormat, SwFrameFormat } from "../layout/atrfrm";
import { IsFlyAnchorCycle } from "../doc/docfly-anchor";
import { SetFlyFrameAttr, SetFrameFormatToFly, type SwNavigatorFlyType } from "../doc/docfly";
import { SvxProtectItem } from "../../../../editeng/source/items/frmitems";
import { RES_ANCHOR, RES_PROTECT, RES_VERT_ORIENT } from "../../../inc/hintids";
import { RndStdIds } from "../../../../svx/inc/swframetypes";
import { SwFormatAnchor } from "../../../inc/fmtanchr";
import { SfxItemSet } from "../../../../svl/source/items/itemset";

/** Resolves the original row-frame line identity for the represented horizontal table graph. @param position - Original native endpoint. @returns Native uint16 row or USHRT_MAX when no cell frame is represented. */
function lcl_GetRowNumber(position: SwPosition): number {
  const section = position.GetNode().StartOfSectionNode();
  if (!(section instanceof SwTableBoxStartNode)) return 65535;
  // SwTableBoxStartNode construction requires its original SwTableNode parent.
  const parent = section.StartOfSectionNode() as SwTableNode;
  const table = parent.GetTable(),
    frame = new SwTabFrame(table);
  try {
    for (let row = frame.Lower(); row !== undefined; row = row.GetNext()) {
      const line = row as SwRowFrame;
      for (let lower = line.Lower(); lower !== undefined; lower = lower.GetNext()) {
        if ((lower as SwCellFrame).GetTabBox().GetStartNode() !== section) continue;
        const index = table.GetTabLines().indexOf(line.GetTabLine());
        return index & 0xffff;
      }
    }
    return 65535;
  } finally {
    frame.DestroyImpl();
  }
}

/** Native mouse hit over actual measured frame and box owners. */
interface SwTableMouseHit {
  readonly frame: SwTabFrame;
  readonly cell: SwTableMouseCell;
  readonly row: boolean;
  readonly column: boolean;
}

/** Checks the physical frame rectangle. @param rect - Device bounds. @param point - Device position. @param fuzzy - Frame search tolerance. @returns Whether contained. */
function contains(rect: SwTableMouseRect, point: SwTableMousePoint, fuzzy = 0): boolean {
  return (
    rect.left - fuzzy <= point.x &&
    point.x <= rect.right + fuzzy &&
    rect.top - fuzzy <= point.y &&
    point.y <= rect.bottom + fuzzy
  );
}

/** Document-relative position of a painted Writer object. */
export interface SwFlyNavigationPoint {
  readonly x: number;
  readonly y: number;
}

/** Retains the device queries used by GetBestObject on the actual layout surface. */
export interface SwFlyNavigationLayout {
  GetFramePosition(format: SwFlyFrameFormat): SwFlyNavigationPoint | undefined;
  GetCursorPosition(): SwFlyNavigationPoint | undefined;
  GetPageNumber?(format: SwFlyFrameFormat | undefined): number | undefined;
  GetFrameAnchor?(format: SwFlyFrameFormat): SwStartNode | undefined;
  GetAnchorPosition?(
    format: SwFlyFrameFormat,
  ): { readonly node: SwTextNode; readonly offset: number } | undefined;
}

/** Native frame-editing shell inherits the existing editing shell without an operation adapter. */
export abstract class SwFEShell extends SwEditShell {
  private selectedFly: SwFlyFrameFormat | undefined;
  private cropFly: SwFlyFrameFormat | undefined;
  private flyNavigationLayout: SwFlyNavigationLayout | undefined;

  /** Installs the physical layout queries for fly navigation. @param layout - Current layout device. @returns Cleanup for that device. */
  public SetFlyNavigationLayout(layout: SwFlyNavigationLayout): () => void {
    this.flyNavigationLayout = layout;
    return /** Drops the device when its owner unmounts. @returns Nothing. */ () => {
      if (this.flyNavigationLayout === layout) this.flyNavigationLayout = undefined;
    };
  }

  /** Reads the current attached fly selection. @returns Selected native format. */
  public GetSelectedFlyFrame(): SwFlyFrameFormat | undefined {
    return this.selectedFly && this.GetDoc().GetSpzFrameFormats().IsAlive(this.selectedFly)
      ? this.selectedFly
      : undefined;
  }

  /** Resolves the selected original fly in Crop drag mode. @returns Active crop target. */
  public GetCropFly(): SwFlyFrameFormat | undefined {
    const selected = this.GetSelectedFlyFrame();
    return selected === this.cropFly ? selected : undefined;
  }

  /** Enters the native Crop drag mode for the selected graphic. @returns Whether the mode changed. */
  public StartCropImage(): boolean {
    const selected = this.GetSelectedFlyFrame();
    if (!selected || selected === this.cropFly) return false;
    this.cropFly = selected;
    this.UpdateTableCursor(true);
    return true;
  }

  /** Leaves Crop drag mode while keeping the original fly selected. @returns Whether the mode changed. */
  public EndCropImage(): boolean {
    if (!this.cropFly) return false;
    this.cropFly = undefined;
    this.UpdateTableCursor(true);
    return true;
  }

  /** Applies admitted attributes through the selected fly and publishes its document update. @param items - Set of native frame attributes. @returns Whether the format changed. */
  public SetFlyFrameAttr(items: SfxItemSet): boolean {
    const format = this.GetSelectedFlyFrame();
    if (!format) return false;
    return this.RunNotificationTransaction(
      /** Publishes selected-fly changes only after the document transaction. @returns Whether changed. */
      () =>
        this.GetDoc().RunModelTransaction(
          /** Applies the original fly-format items with undo. @returns Whether changed. */
          () => SetFlyFrameAttr(format, items),
        ),
    );
  }

  /** Applies an actual named frame style to the selected fly. @param style - Ordinary named frame format. @param keepOrient - Whether to retain direct position. @returns Nothing. */
  public SetFrameFormat(style: SwFrameFormat, keepOrient = false): void {
    const format = this.GetSelectedFlyFrame();
    if (!format || this.GetViewOptions().IsReadonly()) return;
    const item = style.GetAttrSet().GetItemIfSet(RES_ANCHOR, false);
    const anchor =
      item instanceof SwFormatAnchor ? this.CreateFlyFrameAnchor(item.GetAnchorId()) : undefined;
    try {
      this.RunNotificationTransaction(
        /** Publishes one model change after applying the pooled style. @returns Whether the anchor changed. */
        () =>
          this.GetDoc().RunModelTransaction(
            /** Applies the format and captures the native style history. @returns Whether the anchor changed. */
            () => SetFrameFormatToFly(format, style, anchor, keepOrient),
          ),
      );
    } finally {
      anchor?.Dispose();
    }
  }

  /** Locates the enclosing fly section from the painted object or its existing anchor. @returns Writable native parent section, when present. */
  public IsFlyInFly(): SwStartNode | undefined {
    const format = this.GetSelectedFlyFrame();
    if (!format) return undefined;
    const anchor = format.GetAnchor();
    const layout = this.flyNavigationLayout;
    const section =
      anchor.GetAnchorId() === RndStdIds.FLY_AT_FLY
        ? anchor.GetAnchorNode()?.FindFlyStartNode()
        : layout?.GetFrameAnchor
          ? layout.GetFrameAnchor(format)
          : anchor.GetAnchorNode()?.FindFlyStartNode();
    const parent = section?.GetFlyFormat();
    return section &&
      parent &&
      !parent.GetProtect().IsContentProtected() &&
      !IsFlyAnchorCycle(format, section)
      ? section
      : undefined;
  }

  /** Resolves the physical page of the selection independently of the page's displayed number. @returns One-based physical page or zero before layout. */
  public GetPhyPageNum(): number {
    const selected = this.GetSelectedFlyFrame();
    const layout = this.GetLayout();
    const mountedPage = this.flyNavigationLayout?.GetPageNumber?.(selected);
    if (mountedPage) return mountedPage;
    const cursor = this.GetCursor().GetPoint();
    const visited = new Set<SwFrameFormat>();
    for (let owner: SwFrameFormat | undefined = selected; owner && !visited.has(owner);) {
      visited.add(owner);
      const anchor = owner.GetAnchor();
      if (anchor.GetAnchorId() === RndStdIds.FLY_AT_PAGE && anchor.GetPageNum())
        return anchor.GetPageNum();
      const node = anchor.GetAnchorNode();
      const text = node?.GetTextNode();
      const index = text ? layout.FindPageIndexAt(text, anchor.GetAnchorContentOffset()) : -1;
      if (index >= 0) return index + 1;
      owner = node?.GetFlyFormat();
    }
    const text = cursor.GetNode().GetTextNode();
    return text ? layout.FindPageIndexAt(text, cursor.GetContentIndex()) + 1 : 0;
  }

  /** Returns the descriptor owned by the current physical page. @returns Original document descriptor. */
  public GetCurPageDesc(): SwPageDesc {
    const doc = this.GetDoc(),
      page = this.GetLayout().GetFormattedPages()[this.GetPhyPageNum() - 1];
    return (page && doc.FindPageDesc(page.descriptor.name)) || doc.GetPageDesc();
  }

  /** Applies the original page style to the body assignment owning the current page. @param name - Original page style name. @returns Whether the flow assignment changed. */
  public SetPageStyle(name: string): boolean {
    return SetPageStyle(
      this,
      name,
      /** Applies the item to the original table frame through native table history. @param table - Owner. @param item - Page item. @returns Whether changed. */
      (table, item) =>
        this.ChangeTable(
          table,
          /** Mutates the original table format. @returns Nothing. */ () => {
            table.GetFrameFormat().SetFormatAttr(item);
          },
        ),
    );
  }

  /** Changes the represented content anchor from the selected fly's actual layout position. @param type - Native target anchor category. @returns Whether the original fly anchor changed. */
  public SetFlyFrameAnchor(type: RndStdIds): boolean {
    const format = this.GetSelectedFlyFrame();
    const anchor = this.CreateFlyFrameAnchor(type);
    if (!format || !anchor) return false;
    const items = new SfxItemSet(format.GetDoc().GetAttrPool(), [[RES_VERT_ORIENT, RES_ANCHOR]]);
    try {
      items.Put(anchor);
      return this.SetFlyFrameAttr(items);
    } finally {
      anchor.Dispose();
      items.Dispose();
    }
  }

  /** Builds the native replacement anchor so dialog geometry and anchor changes form one edit. @param type - Requested original anchor type. @returns Owned native item for an admitted change. */
  public CreateFlyFrameAnchor(type: RndStdIds): SwFormatAnchor | undefined {
    const format = this.GetSelectedFlyFrame();
    if (!format || format.GetAnchor().GetAnchorId() === type) return undefined;
    if (type === RndStdIds.FLY_AT_PAGE) {
      const page = this.GetPhyPageNum();
      return page ? new SwFormatAnchor(type, page) : undefined;
    }
    const section = type === RndStdIds.FLY_AT_FLY ? this.IsFlyInFly() : undefined;
    const position =
      type === RndStdIds.FLY_AT_FLY
        ? section && new SwPosition(section)
        : this.GetFlyTextAnchorPosition(format);
    if (!position) return undefined;
    const anchor = new SwFormatAnchor(type);
    try {
      anchor.SetAnchor(position);
      return anchor;
    } finally {
      position.Dispose();
    }
  }

  /** Resolves and validates a text anchor using the selected object's physical position. @param format - Moving fly. @returns Owned native position, if admitted. */
  private GetFlyTextAnchorPosition(format: SwFlyFrameFormat): SwPosition | undefined {
    const old = format.GetAnchor();
    const anchorNode = old.GetAnchorNode();
    const layout = this.flyNavigationLayout;
    const node =
      anchorNode?.GetTextNode() ??
      (old.GetAnchorId() === RndStdIds.FLY_AT_FLY
        ? anchorNode
            ?.GetNodes()
            .at(anchorNode.GetIndex() + 1)
            .GetTextNode()
        : undefined);
    const target = layout?.GetAnchorPosition
      ? layout.GetAnchorPosition(format)
      : node && { node, offset: old.GetAnchorContentOffset() };
    if (
      !target ||
      !Number.isInteger(target.offset) ||
      target.offset < 0 ||
      target.offset > target.node.Len() ||
      target.node.GetDoc() !== format.GetDoc() ||
      IsFlyAnchorCycle(format, target.node) ||
      isInProtectedTable(target.node) ||
      target.node.GetFlyFormat()?.GetProtect().IsContentProtected()
    )
      return undefined;
    return new SwPosition(target.node, target.offset);
  }

  /** Clears the selected object before entering ordinary text selection. @returns Whether selection changed. */
  protected ClearFlySelection(): boolean {
    const changed = this.selectedFly !== undefined;
    this.selectedFly = undefined;
    this.cropFly = undefined;
    return changed;
  }

  /** Admits a connected, unprotected fly for native layout removal. @param format - Selected object. @returns Whether the deletion is available. */
  public CanDeleteFly(format: SwFlyFrameFormat): boolean {
    const anchor = format.GetAnchor().GetAnchorNode();
    return (
      !this.GetViewOptions().IsReadonly() &&
      !format.GetProtect().IsContentProtected() &&
      (!anchor ||
        (!isInProtectedTable(anchor) &&
          !anchor.GetFlyFormat()?.GetProtect().IsContentProtected())) &&
      GetFlyDeletionSource(format) !== undefined
    );
  }

  /** Returns from object selection to the retained Writer text cursor. @returns Whether selection changed. */
  public UnselectFrame(): boolean {
    if (!this.ClearFlySelection()) return false;
    this.UpdateTableCursor(true);
    return true;
  }

  /** Selects the connected named fly without moving the text caret. @param format - Native fly owner found by Navigator. @returns Whether the object is selectable. */
  public GotoFly(format: SwFlyFrameFormat): boolean {
    return (
      (!this.flyNavigationLayout || !!this.GetFlyPosition(format)) && this.SelectFlyFrame(format)
    );
  }

  /** Selects the original connected fly before its pending layout paint. @param format - Selected native fly. @returns Whether the owner is live. */
  public SelectFlyFrame(format: SwFlyFrameFormat): boolean {
    if (!this.GetDoc().GetSpzFrameFormats().IsAlive(format)) return false;
    this.ClearMark();
    if (format !== this.selectedFly) this.cropFly = undefined;
    this.selectedFly = format;
    this.UpdateTableCursor(true);
    return true;
  }

  /** Reads the actual fly layout origin. @param format - Native fly owner. @returns Painted layout position. */
  public GetFlyPosition(format: SwFlyFrameFormat): SwFlyNavigationPoint | undefined {
    return this.flyNavigationLayout?.GetFramePosition(format);
  }

  /** Selects the preceding or following object in physical reading order. @param type - Native fly kind. @param forward - True for next. @returns Whether an object was selected. */
  public GotoObj(type: SwNavigatorFlyType, forward: boolean): boolean {
    const cursor = this.GetSelectedFlyFrame()
      ? undefined
      : this.flyNavigationLayout?.GetCursorPosition();
    return GotoObj(this, type, forward, cursor);
  }

  /** Resolves current native cell-frame row geometry without a projected height array. @param result - Output carrier. @returns Whether represented. */
  public GetTabRows(result: SwTabCols): boolean {
    for (const frame of this.tableMouseFrames)
      for (const cell of frame.mouseGeometry?.cells ?? [])
        if (cell.box.GetParagraphs().includes(this.GetCursor().GetPoint().GetNode() as SwTextNode))
          return SwDoc.GetTabRows(result, frame, cell.box);
    return false;
  }
  /** Applies current-cell native row geometry while retaining the actual text PaM. @param next - Accepted rows. @param currentColumnOnly - Current hit frame only. @returns Whether changed. */
  public SetTabRows(next: SwTabCols, currentColumnOnly: boolean): boolean {
    for (const frame of this.tableMouseFrames)
      for (const cell of frame.mouseGeometry?.cells ?? [])
        if (cell.box.GetParagraphs().includes(this.GetCursor().GetPoint().GetNode() as SwTextNode))
          return this.ApplyTabRows(next, currentColumnOnly, frame, cell.box);
    return false;
  }
  /** Reads source row geometry at the captured document border. @param result - Output carrier. @param point - Physical hit. @returns Whether admitted. */
  public GetMouseTabRows(result: SwTabCols, point: SwTableMousePoint): boolean {
    const hit = this.GetBox(point);
    return hit !== undefined && hit.row && SwDoc.GetTabRows(result, hit.frame, hit.cell.box);
  }
  /** Accepts mouse row geometry through native document history. @param next - Accepted carrier. @param currentColumnOnly - Original hit cell only. @param point - Captured hit. @returns Whether changed. */
  public SetMouseTabRows(
    next: SwTabCols,
    currentColumnOnly: boolean,
    point: SwTableMousePoint,
  ): boolean {
    const hit = this.GetBox(point);
    return (
      hit !== undefined &&
      hit.row &&
      this.ApplyTabRows(next, currentColumnOnly, hit.frame, hit.cell.box)
    );
  }
  /** Groups native row mutation and notification without moving any cursor. @param next - Accepted carrier. @param currentColumnOnly - Original hit only. @param frame - Actual physical frame. @param box - Original connected box. @returns Whether changed. */
  private ApplyTabRows(
    next: SwTabCols,
    currentColumnOnly: boolean,
    frame: SwTabFrame,
    box: SwTableBox,
  ): boolean {
    return this.RunNotificationTransaction(
      /** Publishes one native attribute operation. @returns Whether changed. */ () =>
        this.GetDoc().SetTabRows(next, currentColumnOnly, frame, box, this.CaptureCursorState()),
    );
  }
  private tableMouseFrames: readonly SwTabFrame[] = [];
  private tableMouseEnd: SwTableBox | undefined;

  /** Supplies current device frames without replacing document ownership. @param frames - Master and follow frames. @returns Nothing. */
  public SetTableMouseFrames(frames: readonly SwTabFrame[]): void {
    this.tableMouseFrames = frames;
  }

  /** Finds the native table-edge box, giving resize geometry its source priority. @param point - Device position. @param selection - Enhanced selection rather than border movement. @returns Actual hit or undefined. */
  public GetBox(point: SwTableMousePoint, selection = false): SwTableMouseHit | undefined {
    for (const frame of this.tableMouseFrames) {
      // lcl_FindFrame admits nested borders but only outer selection edges.
      if (!this.GetDoc().HasBodyTable(frame.GetTable())) continue;
      if (selection && frame.GetTable().GetTableNode().GetTableBox()) continue;
      const geometry = frame.mouseGeometry;
      if (geometry === undefined) continue;
      const rect = geometry.rect;
      let row = false,
        column = false,
        target = point;
      if (selection) {
        const right = geometry.selectionOnRight;
        const dx = right ? point.x - rect.right : rect.left - point.x,
          dy = rect.top - point.y;
        const horizontal = dx >= 0 && dx < 10,
          top = dy >= 0 && dy < 10;
        row = geometry.vertical ? top : horizontal;
        column = geometry.vertical ? horizontal : top;
        if (
          column &&
          2 * (geometry.vertical ? dx : dy) > 10 &&
          geometry.previous &&
          contains(geometry.previous, point)
        )
          column = false;
        if (!row && !column) continue;
        target = {
          x: (geometry.vertical ? column : row) ? (right ? rect.right : rect.left) : point.x,
          y: (geometry.vertical ? row : column) ? rect.top : point.y,
        };
      }
      for (const cell of geometry.cells) {
        if (
          !frame
            .GetTable()
            .GetTabLines()
            .some(
              /** Rejects detached box measurements. @param line - Current native row. @returns Whether the original box remains connected. */
              (line) => line.GetTabBoxes().includes(cell.box),
            ) ||
          !contains(cell.rect, target, selection ? 1 / 15 : 3)
        )
          continue;
        if (!selection) {
          // IsSame uses the drawing device's COLFUZZY/4 hit tolerance in a live view.
          if (Math.abs(rect.top - point.y) <= 5) continue;
          const nearColumn =
            Math.abs(cell.rect.left - point.x) <= 5 || Math.abs(cell.rect.right - point.x) <= 5;
          const nearRow =
            Math.abs(cell.rect.top - point.y) <= 5 || Math.abs(cell.rect.bottom - point.y) <= 5;
          if (!nearColumn && !nearRow) continue;
          row = !nearColumn && nearRow;
        }
        return { frame, cell, row, column };
      }
    }
    return undefined;
  }

  /** Classifies the table hit using its measured writing direction. @param point - Physical position. @returns Native mouse kind. */
  public WhichMouseTabCol(point: SwTableMousePoint): SwTab {
    const move = this.GetBox(point, false);
    if (move !== undefined) return move.row ? SwTab.ROW_HORI : SwTab.COL_HORI;
    const hit = this.GetBox(point, true);
    if (!hit) return SwTab.COL_NONE;
    const geometry = hit.frame.mouseGeometry;
    return tableSelectionKind(hit.row, hit.column, geometry?.vertical, geometry?.selectionOnRight);
  }

  /** Selects actual boxes from native edge geometry, projecting drag onto the closest original master/follow. @param start - Captured initial point. @param end - Current drag point. @param rowDrag - Project onto the row edge. @returns Whether admitted. */
  public SelTableRowCol(
    start: SwTableMousePoint,
    end?: SwTableMousePoint,
    rowDrag = false,
  ): boolean {
    const hit = this.GetBox(start, true);
    if (hit === undefined || hit.cell.repeatedHeadline === true) return false;
    // GetCellContent skips nested tables before mapping a cell to text.
    const startText = hit.cell.box.GetCellContent();
    if (!startText) return false;
    let last = hit;
    if (end !== undefined) {
      let closest: SwTableMousePoint | undefined,
        distance = Infinity;
      for (const frame of this.tableMouseFrames) {
        if (frame.GetTable() !== hit.frame.GetTable() || frame.mouseGeometry === undefined)
          continue;
        const { rect, selectionOnRight: right } = frame.mouseGeometry;
        const point = rowDrag
          ? {
              x: right ? rect.right : rect.left,
              y: Math.max(rect.top, Math.min(rect.bottom, end.y)),
            }
          : { x: Math.max(rect.left, Math.min(rect.right, end.x)), y: rect.top };
        const d = (point.x - end.x) ** 2 + (point.y - end.y) ** 2;
        if (d < distance) {
          closest = point;
          distance = d;
        }
      }
      const target = this.GetBox(closest as SwTableMousePoint, true);
      if (target === undefined || target.cell.repeatedHeadline === true) return false;
      last = target;
      if (last.cell.box === this.tableMouseEnd) return true;
    }
    const endText = last === hit ? startText : last.cell.box.GetCellContent();
    if (!endText) return false;
    this.tableMouseEnd = last.cell.box;
    this.cursor.GetPoint().Assign(startText, 0);
    this.ClearTableCursor();
    this.cursor.DeleteMark();
    if (end !== undefined) {
      this.cursor.SetMark();
      this.cursor.GetPoint().Assign(endText, 0);
    }
    return hit.row && hit.column ? this.SelTable() : this.SelTableRowOrCol(hit.row, true);
  }
  /** Recognizes native whole-table mode from the first and last selected section boundaries. @returns Whether table edges are selected. */
  public HasWholeTabSelection(): boolean {
    if (!this.HasBoxSelection()) return false;
    const boxes = this.GetTableSel(),
      table = this.IsCursorInTable();
    return (
      boxes.length > 0 &&
      table !== undefined &&
      (boxes[0] as SwTableBox).GetStartNode().GetIndex() - 1 === table.GetIndex() &&
      (boxes.at(-1) as SwTableBox).GetStartNode().EndOfSectionNode().GetIndex() + 1 ===
        table.EndOfSectionNode().GetIndex()
    );
  }
  /** Returns original selected native boxes without a projection. @param search - Native rectangle, row or column expansion. @returns Actual box owners. */
  public override GetTableSel(search: 0 | 1 | 2 = SwTable.SEARCH_NONE): readonly SwTableBox[] {
    const table = this.IsCursorInTable()?.GetTable();
    if (table === undefined) return [];
    // Expanding a whole table along either axis cannot add boxes. Its last
    // visible caret can precede a covered column or even a covered row.
    if (search === SwTable.SEARCH_NONE || this.tableCursor?.wholeTableSelection)
      return this.GetTableBoxes(table);
    const cursor = this.getShellCursor(),
      point = cursor.GetPoint().GetNode().StartOfSectionNode(),
      mark = cursor.GetMark().GetNode().StartOfSectionNode();
    if (!(point instanceof SwTableBoxStartNode) || !(mark instanceof SwTableBoxStartNode))
      return [];
    const selected: SwTableBox[] = [];
    table.CreateSelection(point, mark, selected, search);
    return selected;
  }
  /** Merges the native table selection and collapses the cursor into the surviving cell. @returns Native merge result. */
  public MergeTab(): TableMergeErr {
    const range = this.GetTableCrs();
    if (!range || this.GetViewOptions().IsReadonly() || this.HasReadonlyTableSelection())
      return TableMergeErr.NoSelection;
    const before = this.CaptureCursorState();
    try {
      return this.RunNotificationTransaction(
        /** Publishes the collapsed selection and model change together. @returns Native result. */ () => {
          const result = this.GetDoc().MergeTable(range, before);
          if (result === TableMergeErr.Ok) this.ClearMark();
          return result;
        },
      );
    } finally {
      before.pendingCharacterItems.Dispose();
    }
  }
  /** Inserts rows through native document ownership, retaining the original selection. @param count - Row count. @param behind - Insert after the selected edge. @returns Whether inserted. */
  public InsertRow(count: number, behind = true): boolean {
    return this.RunNotificationTransaction(
      /** Captures current native cursor attributes and lets the document insert. @returns Whether admitted. */
      () => {
        const before = this.CaptureCursorState();
        return this.GetDoc().InsertRow(
          this.GetTableSel(SwTable.SEARCH_ROW),
          count,
          behind,
          true,
          before,
          before,
        );
      },
    );
  }
  /** Inserts native columns after MINLAY layout admission while retaining actual selection. @param count - Native count. @param behind - Trailing edge. @returns Whether inserted. */
  public InsertCol(count: number, behind = true): boolean {
    if (!CheckSplitCells(this, (count + 1) & 0xffff)) return false;
    return this.RunNotificationTransaction(
      /** Publishes native document insertion after capturing live cursor attributes. @returns Whether inserted. */
      () => {
        const before = this.CaptureCursorState();
        return this.GetDoc().InsertCol(
          this.GetTableSel(SwTable.SEARCH_COL),
          count,
          behind,
          true,
          before,
          before,
        );
      },
    );
  }
  /** Changes table-frame attributes through native attribute history. @param value - Represented frame attributes. @param table - Explicit table owner, otherwise the table at the cursor. @returns Whether admitted. */
  public SetTableAttr(
    value: SwTableFormat | SfxItemSet,
    table = this.IsCursorInTable()?.GetTable(),
  ): boolean {
    if (table === undefined) return false;
    return this.ChangeTable(
      table,
      /** Applies native owned items directly, retaining scalar construction input only at its existing boundary. @returns Nothing. */ () => {
        if (value instanceof SfxItemSet) table.GetFrameFormat().SetFormatAttrSet(value);
        else table.SetFormat({ ...table.GetFormat(), ...value });
      },
    );
  }

  /** Reads represented horizontal frame geometry into native separator data. @param result - Native output carrier. @returns Whether a table frame was represented. */
  public GetTabCols(result: SwTabCols): boolean {
    const table = this.IsCursorInTable()?.GetTable();
    if (table === undefined) return false;
    const start = table
      .GetTabLines()
      .flatMap(
        /** Reads actual row boxes. @param line - Native row. @returns Original boxes. */ (line) =>
          line.GetTabBoxes(),
      )
      .find(
        /** Finds the current native cell. @param box - Actual box. @returns Whether its section owns the point. */ (
          box,
        ) => box.GetParagraphs().includes(this.GetCursor().GetPoint().GetNode() as SwTextNode),
      );
    if (start === undefined) return false;
    return this.GetTabCols_(result, table, start);
  }

  /** Matches the current represented horizontal cell-frame edge against native separators, using fetab.cxx's layout-only COLFUZZY tolerance. @returns Raw separator column number. */
  public GetCurTabColNum(): number {
    const table = this.IsCursorInTable()?.GetTable();
    if (table === undefined) return 0;
    const node = this.GetCursor().GetPoint().GetNode();
    const page = this.GetDoc().GetPageDesc().GetValue();
    const upperWidth = page.width - page.leftMargin - page.rightMargin;
    const frame = new SwTabFrame(table);
    try {
      for (const line of table.GetTabLines())
        for (const box of line.GetTabBoxes()) {
          if (!box.GetParagraphs().includes(node as SwTextNode)) continue;
          const offset = frame.GetBoxPrintOffset(box, upperWidth);
          if (offset === undefined || Math.abs(offset) <= 20) return 0;
          const columns = new SwTabCols();
          this.GetTabCols(columns);
          const left = columns.GetLeft() + offset;
          for (let i = 0; i < columns.Count(); i++)
            if (Math.abs(left - columns.GetEntry(i).nPos) <= 20) return i + 1;
        }
      return 0;
    } finally {
      frame.DestroyImpl();
    }
  }

  /** Reads print geometry over the actual native cell-frame owner. @param result - Output geometry. @param table - Connected table. @param start - Actual cell. @returns Whether admitted. */
  private GetTabCols_(result: SwTabCols, table: SwTable, start: SwTableBox): boolean {
    const page = this.GetDoc().GetPageDesc().GetValue();
    const frame = new SwTabFrame(table);
    let area, upperWidth;
    try {
      upperWidth = frame.GetUpperPrintWidth(page.width - page.leftMargin - page.rightMargin);
      area = frame.Format(upperWidth);
    } finally {
      frame.DestroyImpl();
    }
    result.SetLeftMin(page.leftMargin);
    result.SetLeft(area.left);
    result.SetRight(area.left + area.width);
    result.SetRightMax(upperWidth);
    return table.GetTabCols(result, start);
  }

  /** Captures the cursor scroll request with the original history endpoints. @returns Table command cursor state. */
  private CaptureTableCommandCursor(): SwUndoCursorState {
    return { ...this.CaptureCursorState(), revealTableFrame: true };
  }

  /** Publishes SCROLLWIN with the final cursor for explicit table cursor commands. Pointer drags manage scrolling separately. @param apply - Operation on the active table. @returns Whether accepted. */
  public RunTableCursorCommand(apply: () => boolean): boolean {
    return this.RunNotificationTransaction(
      /** Reveals only an admitted command. @returns Whether accepted. */ () => {
        const changed = apply();
        if (changed) ++this.cursorRevealRevision;
        return changed;
      },
    );
  }

  /** Records SCROLLWIN for the command and its history, keeping the original point when a dialog temporarily selects the table. @param apply - Document operation. @param before - Borrowed selection before temporary changes. @returns Whether admitted. */
  private RunTableFormatCommand(
    apply: (cursor: SwUndoCursorState) => boolean,
    before?: SwUndoCursorState,
  ): boolean {
    const cursor = before
      ? { ...before, revealTableFrame: true }
      : this.CaptureTableCommandCursor();
    try {
      return this.RunTableCursorCommand(() => apply(cursor));
    } finally {
      if (!before) cursor.pendingCharacterItems.Dispose();
    }
  }

  /** Delegates native separator changes to document-owned table/history mechanics. @param next - Requested native column geometry. @param currentRowOnly - Independent row graph request. @returns Whether admitted. */
  public SetTabCols(next: SwTabCols, currentRowOnly: boolean): boolean {
    const table = this.IsCursorInTable()?.GetTable();
    if (table === undefined) return false;
    const previous = new SwTabCols();
    if (!this.GetTabCols(previous)) return false;
    const start = table
      .GetTabLines()
      .flatMap(
        /** Reads actual row boxes. @param line - Native row. @returns Original boxes. */ (line) =>
          line.GetTabBoxes(),
      )
      .find(
        /** Finds the current native cell. @param box - Actual box. @returns Whether its section owns the point. */ (
          box,
        ) => box.GetParagraphs().includes(this.GetCursor().GetPoint().GetNode() as SwTextNode),
      );
    return this.RunTableFormatCommand(
      /** Lets the document own mutation and history without a width-array adapter. @param cursor - Original history cursor. @returns Whether admitted. */
      (cursor) =>
        this.GetDoc().SetTabCols(
          table,
          next,
          previous,
          start as SwTableBox,
          currentRowOnly,
          cursor,
        ),
    );
  }

  /** Reads native columns at the captured document border without moving the text cursor. @param result - Output carrier. @param point - Device hit position. @returns Whether an actual column frame owns it. */
  public GetMouseTabCols(result: SwTabCols, point: SwTableMousePoint): boolean {
    const hit = this.GetBox(point);
    return (
      hit !== undefined && !hit.row && this.GetTabCols_(result, hit.frame.GetTable(), hit.cell.box)
    );
  }

  /** Applies mouse geometry through the same native document and history owner. @param next - Accepted columns. @param currentRowOnly - Independent row graph request. @param point - Captured document hit. @returns Whether admitted. */
  public SetMouseTabCols(
    next: SwTabCols,
    currentRowOnly: boolean,
    point: SwTableMousePoint,
  ): boolean {
    const hit = this.GetBox(point);
    if (hit === undefined || hit.row) return false;
    const previous = new SwTabCols();
    this.GetTabCols_(previous, hit.frame.GetTable(), hit.cell.box);
    return this.RunNotificationTransaction(
      /** Publishes a single document-owned mouse resize without moving the PaM. @returns Whether accepted. */
      () =>
        this.GetDoc().SetTabCols(
          hit.frame.GetTable(),
          next,
          previous,
          hit.cell.box,
          currentRowOnly,
          this.CaptureCursorState(),
        ),
    );
  }

  /** Reads the original current table headline count. @returns Native count or zero outside tables. */
  public GetRowsToRepeat(): number {
    return this.IsCursorInTable()?.GetTable().GetRowsToRepeat() ?? 0;
  }

  /** Preserves native top-row endpoint admission without expanding ordinary marks into row selections. @returns Selected top-row prefix count or zero. */
  public GetRowSelectionFromTop(): number {
    const cursor = this.getShellCursor(),
      point = lcl_GetRowNumber(cursor.GetPoint());
    if (!this.IsTableMode()) return point === 0 ? 1 : 0;
    const mark = lcl_GetRowNumber(cursor.GetMark());
    return (point === 0 && mark !== 65535) || (mark === 0 && point !== 65535)
      ? (Math.max(point, mark) + 1) & 0xffff
      : 0;
  }

  /** Invokes the native count-only headline document operation on the actual current table. @param requested - Authored uint16 count. @returns Whether changed. */
  public SetRowsToRepeat(requested: number): boolean {
    const table = this.IsCursorInTable()?.GetTable(),
      count = requested & 0xffff;
    if (table === undefined || table.GetRowsToRepeat() === count) return false;
    return this.RunNotificationTransaction(
      /** Brackets the native document operation without moving the original cursor. @returns Whether changed. */
      () => this.GetDoc().SetRowsToRepeat(table, count),
    );
  }

  /** Applies one native table sizing key through the existing row and column history paths. @param edge - Box edge. @param cell - Limit resizing to the active box. @param delta - Signed growth in twips. @returns Whether the layout changed. */
  public SetColRowWidthHeight(
    edge: "left" | "right" | "bottom",
    cell: boolean,
    delta: number,
  ): boolean {
    const table = this.IsCursorInTable()?.GetTable();
    const box = this.GetCursor().GetPoint().GetNode().GetTableBox();
    const line = box?.GetUpper();
    if (
      !table ||
      !box ||
      !line ||
      this.GetViewOptions().IsReadonly() ||
      this.IsTableMode() ||
      this.HasReadonlySel()
    )
      return false;
    if (edge === "bottom") {
      // CellTop/CellBottom require a nested structural line in tblrwcl.cxx.
      if (cell) return false;
      const row = table.GetTabLines().indexOf(line);
      if (row < 0) return false;
      const content = this.GetLayout().GetTableRowContentHeight(table, row);
      const size = line.GetFrameSize();
      const height =
        size.GetHeightSizeType() === SwFrameSize.Fixed
          ? size.GetHeight()
          : Math.max(content, size.GetHeight());
      if (height + delta <= 0 || (delta < 0 && height + delta + 25 < content)) return false;
      return this.SetRowHeight(new SwFormatFrameSize(SwFrameSize.Minimum, 0, height + delta));
    }
    const previous = new SwTabCols();
    if (!this.GetTabCols_(previous, table, box)) return false;
    // An independent cell may cross or coincide with another row's separators.
    if (cell && !table.GetTabCols(previous, box, false, true)) return false;
    const column = cell ? line.GetTabBoxes().indexOf(box) : this.GetCurTabColNum();
    const columns = new SwTabCols(previous);
    const left = edge === "left";
    const lr = table.GetFrameFormat().GetLRSpace();
    const margin = left ? lr.ResolveLeft() : lr.ResolveRight();
    if (column < 0 || !ChangeColumnWidth(columns, column, left, cell, delta, margin)) return false;
    return this.RunTableFormatCommand((cursor) =>
      this.GetDoc().SetTabCols(table, columns, previous, box, cell, cursor),
    );
  }

  /** Applies a complete native size to current or selected rows. @param size - Native frame-size item. @returns Whether admitted. */
  public SetRowHeight(size: SwFormatFrameSize): boolean {
    return this.RunTableFormatCommand(
      /** Forwards native selection and completes the source row-height action before another command reads geometry. @param cursor - Original history cursor. @returns Whether admitted. */
      (cursor) => {
        const result = this.GetDoc().SetRowHeight(this.getShellCursor(), size, cursor);
        this.GetLayout().Calc();
        return result;
      },
    );
  }

  /** Completes each mutating native balancing action before a later optimal-height pass reads frames. @param testOnly - Read-only state query. @param optimize - Source average mode. @returns Whether native multiple-row admission succeeded. */
  public BalanceRowHeight(testOnly: boolean, optimize = false): boolean {
    if (testOnly) return this.GetDoc().BalanceRowHeight(this.getShellCursor(), true, optimize);
    return this.RunTableFormatCommand(
      /** Applies original row formats and completes the current root's native layout. @param cursor - Original history cursor. @returns Whether admitted. */ (
        cursor,
      ) => {
        const result = this.GetDoc().BalanceRowHeight(
          this.getShellCursor(),
          false,
          optimize,
          cursor,
        );
        this.GetLayout().Calc();
        return result;
      },
    );
  }

  /** Reads a clone of the complete common native row-size item. @returns Common size or no item. */
  public GetRowHeight(): SwFormatFrameSize | undefined {
    return SwDoc.GetRowHeight(this.getShellCursor());
  }

  /** Applies native row splitting through document-owned current or selected rows. @param split - Whether rows may split. @param cursorState - Original displayed cursor before temporary selection. @returns Whether admitted. */
  public SetRowSplit(split: SwFormatRowSplit, cursorState?: SwUndoCursorState): boolean {
    return this.RunNotificationTransaction(
      /** Forwards actual native selection and pending history attributes. @returns Whether admitted. */
      () =>
        this.GetDoc().SetRowSplit(
          this.getShellCursor(),
          split,
          cursorState ?? this.CaptureCursorState(),
        ),
    );
  }

  /** Reads the common item over native current or selected rows. @returns Common split value or no item for mixed/non-table input. */
  public GetRowSplit(): SwFormatRowSplit | undefined {
    return SwDoc.GetRowSplit(this.getShellCursor());
  }

  /** Forwards border application to native document ownership. @param value - Border and padding attributes. @param cursorState - Original displayed cursor before temporary selection. @returns Whether admitted. */
  public SetTabBorders(value: SfxItemSet, cursorState?: SwUndoCursorState): boolean {
    return this.RunTableFormatCommand(
      (cursor) => this.GetDoc().SetTabBorders(this.getShellCursor(), value, cursor),
      cursorState,
    );
  }

  /** Applies the cell brush with the displayed selection. @param brush - Cell background. @param before - Original dialog selection. @returns Whether applied. */
  public SetBoxBackground(brush: SvxBrushItem, before?: SwUndoCursorState): boolean {
    return this.RunTableFormatCommand(
      (cursor) => this.GetDoc().SetBoxAttr(this.getShellCursor(), brush, cursor),
      before,
    );
  }

  /** Applies the row brush with the displayed selection. @param brush - Row background. @param before - Original dialog selection. @returns Whether applied. */
  public SetRowBackground(brush: SvxBrushItem, before: SwUndoCursorState): boolean {
    return this.RunTableFormatCommand(
      (cursor) => SetSwRowBackground(this.GetDoc(), this.getShellCursor(), brush, cursor),
      before,
    );
  }

  /** Reads borders through native document ownership using the actual display cursor. @param value - In/out native items. @returns Nothing. */
  public GetTabBorders(value: SfxItemSet): void {
    this.GetDoc().GetTabBorders(this.getShellCursor(), value);
  }

  /** Applies vertical alignment to selected boxes or the current box only. @param align - Content alignment. @returns Whether admitted. */
  public SetBoxAlign(align: number): boolean {
    return this.RunTableFormatCommand((cursor) =>
      this.GetDoc().SetBoxAlign(this.getShellCursor(), align, cursor),
    );
  }

  /** Reads common alignment through the native document getter. @returns Native orientation or mixed/absent65535. */
  public GetBoxAlign(): number {
    return SwDoc.GetBoxAlign(this.getShellCursor());
  }

  /** Protects the native current or table-selected cell content. @returns Whether the Writer document accepted the protection item. */
  public ProtectCells(): boolean {
    if (this.GetViewOptions().IsReadonly()) return false;
    const protection = new SvxProtectItem(RES_PROTECT);
    protection.SetContentProtect(true);
    const before = this.CaptureTableCommandCursor();
    try {
      return this.RunTableCursorCommand(
        /** Applies protection and moves the native editing cursor away from the selection. @returns Whether protection was applied. */
        () => {
          if (!this.GetDoc().SetBoxAttr(this.getShellCursor(), protection, before)) return false;
          this.ParkCursorInTab();
          return true;
        },
      );
    } finally {
      before.pendingCharacterItems.Dispose();
      protection.Dispose();
    }
  }

  /** Clears protection from the displayed table selection or from a named table in Navigator. @param name - Whole table name when invoked by Navigator. @returns Whether any cell changed. */
  public UnProtectCells(name?: string): boolean {
    if (this.GetViewOptions().IsReadonly()) return false;
    // Only the active selection ends with SwFEShell::EndAllActionAndCall.
    // Navigator may be targeting a different table by name.
    const before =
      name === undefined ? this.CaptureTableCommandCursor() : this.CaptureCursorState();
    try {
      if (name !== undefined)
        return this.RunNotificationTransaction(() => this.GetDoc().UnProtectCells(name, before));
      return this.RunTableCursorCommand(() =>
        this.GetDoc().UnProtectCells(this.GetTableProtectionSelection(), before),
      );
    } finally {
      before.pendingCharacterItems.Dispose();
    }
  }

  /** Reads availability for a protected selected cell in an editable table. @returns Whether any selected cell protection can be removed. */
  public CanUnProtectCells(): boolean {
    return (
      !this.GetViewOptions().IsReadonly() &&
      this.GetTableProtectionSelection().some(
        /** Reads native content protection on the cell owner. @param box - Selected cell. @returns Whether protected. */
        (box) => box.GetFrameFormat().GetProtect().IsContentProtected(),
      )
    );
  }

  /** Uses the native selected table boxes or only the current cell without table mode. @returns Source-owned boxes. */
  private GetTableProtectionSelection(): readonly SwTableBox[] {
    const table = this.GetTableCrs();
    if (table) return table.GetSelectedBoxes();
    const box = this.getShellCursor().GetPoint().GetNode().GetTableBox();
    return box ? [box] : [];
  }

  /** Preserves native cellwise movement, with a previous-cell preference at the end of a row. @returns Nothing. */
  private ParkCursorInTab(): void {
    const cursor = this.GetCursor();
    let start = cursor.Start(),
      end = cursor.End();
    for (const member of cursor.GetRingContainer()) {
      if (member.Start().compare(start) < 0) start = member.Start();
      if (member.End().compare(end) > 0) end = member.End();
    }
    const first = new SwPosition(start),
      last = new SwPosition(end);
    try {
      this.ClearMark();
      const active = this.GetCursor();
      const box = last.GetNode().GetTableBox();
      if (box && box.GetUpper()?.GetTabBoxes().at(-1) === box) {
        active.GetPoint().Assign(first);
        if (!active.GoPrevCell()) {
          active.GetPoint().Assign(last);
          active.GoNextCell();
        }
      } else {
        active.GetPoint().Assign(last);
        if (!active.GoNextCell()) {
          active.GetPoint().Assign(first);
          active.GoPrevCell();
        }
      }
      this.UpdateTableCursor();
    } finally {
      first.Dispose();
      last.Dispose();
    }
  }

  /** Resolves original boxes from native selected-cell rings. @param table - Connected table. @returns Actual boxes. */
  private GetTableBoxes(table: SwTable): readonly SwTableBox[] {
    if (this.tableCursor) {
      this.GetCursor();
      return [...this.tableCursor.GetSelectedBoxes()];
    }
    const boxes = table
      .GetTabLines()
      .flatMap(
        /** Reads actual row owners. @param row - Native row. @returns Original boxes. */ (row) =>
          row.GetTabBoxes(),
      );
    const sections = [...this.GetCursor().GetRingContainer()].map(
      /** Reads a native selected cell section. @param cursor - Actual ring member. @returns Original section. */ (
        cursor,
      ) => cursor.GetPoint().GetNode().StartOfSectionNode(),
    );
    return boxes.filter(
      /** Selects canonical box owners. @param box - Original box. @returns Whether selected. */ (
        box,
      ) => sections.includes(box.GetStartNode()),
    );
  }

  /** Records native frame attributes and invokes the existing shell transaction. @param table - Actual table owner. @param operation - Initial mutation. @returns Whether admitted. */
  private ChangeTable(table: SwTable, operation: () => void): boolean {
    const action = new SwUndoAttrTable(table, this.CaptureTableCommandCursor());
    return this.ApplyAction(
      action,
      false,
      /** Performs initial attributes without swapping undo state. @returns Nothing. */ () => {
        operation();
        this.GetDoc().NotifyModelChange({
          kind: "node-content-changed",
          nodeIndex: table.GetTableNode().GetIndex(),
        });
      },
    );
  }
}
