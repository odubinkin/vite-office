/**
 * @fileoverview Implements the DOM-neutral Writer edit-window owner corresponding to the pinned
 * LibreOffice `sw/source/uibase/docvw/edtwin.cxx` boundary.
 */

import type { ReadonlyPoint } from "../../../../tools/inc/gen";
import { Length, toTwips } from "../../../../o3tl/inc/unit_conversion";
import { InsertDrawnFrame } from "../frmdlg/frmmgr";
import { SwPosition } from "../../core/crsr/pam";
import type { SwTextNode } from "../../core/txtnode/ndtxt";
import type { SwDoc } from "../../core/doc/doc";
import type { WriterClipboardSelection, WriterTransferDocument } from "../dochdl/swdtflvr";
import type { WriterPasteDocument } from "../dochdl/swdtflvr";
import type { SwView } from "../uiview/view";
import { SwTextNode as SwTextNodeClass } from "../../core/txtnode/ndtxt";
import { SwTableBoxStartNode } from "../../core/docnode/node";
import * as numfunc from "../../core/doc/number";
import { SwTab, type SwTableMousePoint } from "../../../inc/fesh";
import type { SwTabFrame } from "../../core/layout/tabfrm";
import { SwTabCols } from "../../core/bastyp/tabcol";
import { PointerStyle } from "../../../../vcl/ptrstyle";
import type { SwCursorTextFrameMeasurement } from "../../core/layout/newfrm";
import type { SvxRuler } from "../../../../svx/source/dialog/svxruler";
import { RulerType } from "../../../../svtools/source/control/ruler";
import { applySwTableColumnItem, applySwTableRowItem } from "../uiview/viewtab";

/** Performs no invalidation for detached/test edit windows. @returns Nothing. */
function ignoreEditWindowInvalidation(): void {}

/** One canonical edit-window endpoint expressed in current SwNodes coordinates. */
export interface SwEditWindowPosition {
  /** Native label hit affinity supplied by the device geometry boundary. */
  readonly inFrontOfLabel?: boolean;
  readonly contentIndex: number;
  readonly nodeIndex: number;
  /** Actual table-cell frame classification; absent for model positions without view geometry. */
  readonly inRepeatedHeadline?: boolean;
}

/** Direction-preserving edit-window selection used by outer platform adapters. */
export interface SwEditWindowSelection {
  readonly mark?: SwEditWindowPosition;
  readonly point: SwEditWindowPosition;
}

/** Geometry carried from the original draw device in the paragraph's native twips. */
export interface SwDrawnFramePlacement {
  readonly nodeIndex?: number;
  readonly page?: Readonly<{ number: number; x: number; y: number }>;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

/** Edit-window binding for the displayed mode and native window-centered placement. */
export interface SwFrameCreationDevice {
  SetActive(active: boolean): void;
  CenterFrame(width: number, height: number): SwDrawnFramePlacement | undefined;
}

/**
 * Owns platform-neutral edit-window operations over one persistent Writer shell.
 *
 * Browser adapters translate DOM events and selections into this contract; React never receives
 * mutable Writer nodes or constructs document-operation closures.
 */
export class SwEditWin {
  private readonly invalidateBindings: () => void;
  private insertingFrame = false;
  // SwEditWin's NUMDOWN countdown survives the demoting key and each immediate promotion.
  private pendingNumDown = false;
  /** Ends a run of Tab demotions and Backspace promotions. @returns Nothing. */
  public ResetNumDown(): void {
    this.pendingNumDown = false;
  }
  private documentPointDevice?: (point: ReadonlyPoint) => SwEditWindowPosition | undefined;
  private frameCreationDevice: SwFrameCreationDevice | undefined;
  private tableMouseStart: SwTableMousePoint | undefined;
  private tableRowDrag = false;
  private pointer = PointerStyle.Null;
  private tableBorderDrag:
    | {
        readonly axis: "column" | "row";
        readonly start: SwTableMousePoint;
        readonly original: SwTabCols;
        readonly ruler: SvxRuler;
      }
    | undefined;

  /** Connects the device's layout hit testing. @param device - Resolves a point in document twips. @returns Detach callback. */
  public BindDocumentPointDevice(
    device: (point: ReadonlyPoint) => SwEditWindowPosition | undefined,
  ): () => void {
    this.documentPointDevice = device;
    return /** Releases only this mounted device. @returns Nothing. */ () => {
      if (this.documentPointDevice === device) delete this.documentPointDevice;
    };
  }

  /** Converts the native layout coordinate to a registered model position. @param point - Point in document twips. @returns Owned model position or absence. */
  public ResolveDocumentPoint(point: ReadonlyPoint): SwPosition | undefined {
    const hit = this.documentPointDevice?.(point);
    return hit === undefined ? undefined : this.ResolvePosition(hit);
  }

  /** Connects the edit window's active frame creation device. @param device - Current device callbacks. @returns Detach callback. */
  public BindFrameCreationDevice(device: SwFrameCreationDevice): () => void {
    this.frameCreationDevice = device;
    device.SetActive(this.insertingFrame);
    return /** Releases the device and any unfinished creation. @returns Nothing. */ () => {
      if (this.frameCreationDevice !== device) return;
      this.StopInsFrame();
      this.frameCreationDevice = undefined;
    };
  }

  /** Activates the frame tool or uses the native centered 8-by-4 cm rectangle. @param immediate - Modifier-driven placement. @returns Whether activated or inserted. */
  public InsFrame(immediate = false): boolean {
    const shell = this.m_rView.GetWrtShell();
    if (shell.GetViewOptions().IsReadonly()) return false;
    if (immediate) {
      this.StopInsFrame();
      const placement = this.frameCreationDevice?.CenterFrame(
        2 * Number(toTwips(4n, Length.cm)),
        2 * Number(toTwips(2n, Length.cm)),
      );
      return placement ? this.Complete(InsertDrawnFrame(shell, placement)) : false;
    }
    this.insertingFrame = true;
    this.frameCreationDevice?.SetActive(true);
    return true;
  }

  /** Checks whether the edit window owns the upcoming draw gesture. @returns Whether insertion mode is active. */
  public IsInsFrame(): boolean {
    return this.insertingFrame;
  }

  /** Leaves native frame creation mode and clears its preview. @returns Nothing. */
  public StopInsFrame(): void {
    if (!this.insertingFrame) return;
    this.insertingFrame = false;
    this.frameCreationDevice?.SetActive(false);
  }

  /** Finalizes one drawn rectangle in normal Writer undo history. @param placement - Native draw result, absent for an empty gesture. @returns Whether inserted. */
  public EndFrameCreation(placement?: SwDrawnFramePlacement): boolean {
    if (!this.insertingFrame) return false;
    this.StopInsFrame();
    return placement
      ? this.Complete(InsertDrawnFrame(this.m_rView.GetWrtShell(), placement))
      : false;
  }

  /** Returns the native window pointer selected by mouse policy. @returns Current pointer style. */
  public GetPointer(): PointerStyle {
    return this.pointer;
  }

  /** Applies native table hover policy; table mode suppresses resize changes but permits enhanced selection. @param point - Device position. @returns Whether native table geometry handled the point. */
  public changeMousePointer(point: SwTableMousePoint): boolean {
    const kind = this.WhichMouseTabCol(point);
    if (kind === SwTab.COL_NONE) {
      this.pointer = PointerStyle.Null;
      return false;
    }
    let pointer: PointerStyle;
    let checkTableSelection = false;
    switch (kind) {
      case SwTab.COL_VERT:
      case SwTab.ROW_HORI:
        pointer = PointerStyle.VSizeBar;
        checkTableSelection = true;
        break;
      case SwTab.ROW_VERT:
      case SwTab.COL_HORI:
        pointer = PointerStyle.HSizeBar;
        checkTableSelection = true;
        break;
      case SwTab.SEL_HORI:
        pointer = PointerStyle.TabSelectSE;
        break;
      case SwTab.SEL_HORI_RTL:
      case SwTab.SEL_VERT:
        pointer = PointerStyle.TabSelectSW;
        break;
      case SwTab.COLSEL_HORI:
      case SwTab.ROWSEL_VERT:
        pointer = PointerStyle.TabSelectS;
        break;
      case SwTab.ROWSEL_HORI:
        pointer = PointerStyle.TabSelectE;
        break;
      case SwTab.ROWSEL_HORI_RTL:
      case SwTab.COLSEL_VERT:
        pointer = PointerStyle.TabSelectW;
        break;
    }
    if (!checkTableSelection || !this.m_rView.GetWrtShell().IsTableMode()) this.pointer = pointer;
    return true;
  }

  /** Replaces device frame measurements before native mouse classification. @param frames - Live master/follow frames. @returns Nothing. */
  public SetTableMouseFrames(frames: readonly SwTabFrame[]): void {
    this.m_rView.GetWrtShell().SetTableMouseFrames(frames);
  }

  /** Reports native cursor geometry without changing the selection. @param point - Device position. @returns Native table cursor kind. */
  public WhichMouseTabCol(point: SwTableMousePoint): SwTab {
    return this.m_rView.GetWrtShell().WhichMouseTabCol(point);
  }

  /** Reports actual ruler or selection tracking to the device. @returns Whether mouse events should remain captured. */
  public HasTableCapture(): boolean {
    return this.tableMouseStart !== undefined || this.tableBorderDrag !== undefined;
  }

  /** Starts native single-left-click table edge selection and optional capture. @param point - Device position. @param button - Platform button. @param clicks - Native click count. @param modifier - Native key mask captured at drag admission. @returns Whether handled. */
  public MouseButtonDown(point: SwTableMousePoint, button = 0, clicks = 1, modifier = 0): boolean {
    this.tableMouseStart = undefined;
    this.tableBorderDrag?.ruler.CancelDrag();
    this.tableBorderDrag = undefined;
    if (button !== 0 || clicks !== 1) return false;
    const kind = this.WhichMouseTabCol(point);
    if (!this.m_rView.GetWrtShell().IsTableMode()) {
      if (kind === SwTab.COL_HORI) return this.RulerColumnDrag(point, modifier);
      if (kind === SwTab.ROW_HORI) return this.RulerRowDrag(point, modifier);
    }
    if (kind < SwTab.SEL_HORI || kind > SwTab.COLSEL_VERT) return false;
    this.m_rView.GetWrtShell().EnterStdMode();
    const selected = this.m_rView.GetWrtShell().SelectTableRowCol(point);
    if (
      selected &&
      kind !== SwTab.SEL_HORI &&
      kind !== SwTab.SEL_HORI_RTL &&
      kind !== SwTab.SEL_VERT
    ) {
      this.tableMouseStart = point;
      this.tableRowDrag =
        kind === SwTab.ROWSEL_HORI || kind === SwTab.ROWSEL_HORI_RTL || kind === SwTab.COLSEL_VERT;
    }
    return this.Complete(selected);
  }

  /** Delegates represented column hits to the persistent native horizontal ruler with5px tolerance. @param point - Document device hit. @param modifier - Captured native mask. @returns Whether captured. */
  public RulerColumnDrag(point: SwTableMousePoint, modifier = 0): boolean {
    const hit = this.m_rView.GetWrtShell().GetBox(point),
      original = new SwTabCols();
    if (
      hit === undefined ||
      hit.row ||
      !this.m_rView.GetWrtShell().GetMouseTabCols(original, point)
    )
      return false;
    const { rect, pixelsPerTwip } = hit.frame.mouseGeometry as NonNullable<
        SwTabFrame["mouseGeometry"]
      >,
      scale = (original.GetRight() - original.GetLeft()) / (rect.right - rect.left),
      ruler = this.m_rView.GetHRuler();
    // GetCurMouseTabColNum matches the hit cell's left frame edge against
    // separators with the same five-pixel tolerance as the document ruler.
    const offset = hit.cell.rect.left - rect.left;
    let active = 0;
    if (Math.abs(offset) > 5) {
      for (let index = 0; index < original.Count(); index++) {
        const edge = (original.GetEntry(index).nPos - original.GetLeft()) / scale;
        if (Math.abs(edge - offset) <= 5) {
          active = index + 1;
          break;
        }
      }
    }
    ruler.Update(this.m_rView.GetTableRulerColumnItem(original, active), {
      left: original.GetLeft(),
      right: original.GetRight(),
      rightMax: original.GetRightMax(),
      pixelsPerTwip,
      origin: rect.left - original.GetLeft() / scale,
      scale,
      margin1: true,
      margin2: true,
    });
    if (
      !ruler.StartDocDrag(point, RulerType.Border, 5, modifier) &&
      !ruler.StartDocDrag(point, RulerType.Margin1, 5, modifier) &&
      !ruler.StartDocDrag(point, RulerType.Margin2, 5, modifier)
    )
      return false;
    this.tableBorderDrag = { axis: "column", start: point, original, ruler };
    return true;
  }

  /** Delegates horizontal-writing row hits to the persistent native vertical ruler. @param point - Document device hit. @param modifier - Captured native mask. @returns Whether captured. */
  public RulerRowDrag(point: SwTableMousePoint, modifier = 0): boolean {
    const hit = this.m_rView.GetWrtShell().GetBox(point),
      original = new SwTabCols();
    if (
      hit === undefined ||
      !hit.row ||
      !this.m_rView.GetWrtShell().GetMouseTabRows(original, point)
    )
      return false;
    const { rect, pixelsPerTwip } = hit.frame.mouseGeometry as NonNullable<
        SwTabFrame["mouseGeometry"]
      >,
      ruler = this.m_rView.GetVRuler();
    ruler.Update(this.m_rView.GetTableRulerRowItem(original), {
      left: original.GetLeft(),
      right: original.GetRight(),
      rightMax: original.GetRightMax(),
      pixelsPerTwip,
      origin: rect.top,
      scale: original.GetRight() / (rect.bottom - rect.top),
      margin1: false,
      margin2: original.IsLastRowAllowedToChange(),
    });
    if (
      !ruler.StartDocDrag(point, RulerType.Border, 5, modifier) &&
      !ruler.StartDocDrag(point, RulerType.Margin2, 5, modifier)
    )
      return false;
    this.tableBorderDrag = { axis: "row", start: point, original, ruler };
    return true;
  }

  /** Reads the transient native ruler guide on its physical axis. @returns Axis and device coordinate or no capture. */
  public GetTableBorderDragPosition():
    Readonly<{ axis: "column" | "row"; position: number }> | undefined {
    const drag = this.tableBorderDrag;
    return drag === undefined
      ? undefined
      : { axis: drag.axis, position: drag.ruler.GetDragPosition() as number };
  }
  /** Reads the row tracking coordinate without publishing content. @returns Guide Y or no row tracking. */
  public GetTableRowDragPosition(): number | undefined {
    const drag = this.GetTableBorderDragPosition();
    return drag?.axis === "row" ? drag.position : undefined;
  }

  /** Reads the transient device guide without publishing document content. @returns Current guide X coordinate or no tracking. */
  public GetTableColumnDragPosition(): number | undefined {
    const drag = this.GetTableBorderDragPosition();
    return drag?.axis === "column" ? drag.position : undefined;
  }

  /** Extends an active native table mouse capture. @param point - Device position. @param origin - Captured press reprojected after scrolling. @returns Whether handled. */
  public MouseMove(point: SwTableMousePoint, origin?: SwTableMousePoint): boolean {
    const drag = this.tableBorderDrag;
    if (drag !== undefined) return drag.ruler.Tracking(point);
    return (
      this.tableMouseStart !== undefined &&
      this.Complete(
        this.m_rView
          .GetWrtShell()
          .SelectTableRowCol(origin ?? this.tableMouseStart, point, this.tableRowDrag),
      )
    );
  }

  /** Releases table capture and applies only accepted changed native separator geometry. @param cancelled - Discard transient ruler tracking. @param point - Optional final device position. @returns Whether capture was active. */
  public MouseButtonUp(cancelled = false, point?: SwTableMousePoint): boolean {
    const drag = this.tableBorderDrag,
      captured = this.tableMouseStart !== undefined || drag !== undefined;
    if (!cancelled && point !== undefined && drag !== undefined) this.MouseMove(point);
    this.tableMouseStart = undefined;
    this.tableBorderDrag = undefined;
    if (drag !== undefined) {
      drag.ruler.EndTracking(cancelled);
      if (drag.ruler.HasChanged()) {
        const page = this.m_rView.GetDocShell().GetDoc().GetPageDesc().GetValue(),
          item = drag.ruler.GetColumnItem();
        this.Complete(
          drag.axis === "row"
            ? this.m_rView
                .GetWrtShell()
                .SetMouseTabRows(
                  applySwTableRowItem(drag.original, item, page.height),
                  drag.ruler.IsActLineOnly(),
                  drag.start,
                )
            : this.m_rView
                .GetWrtShell()
                .SetMouseTabCols(
                  applySwTableColumnItem(drag.original, item, page.width),
                  drag.ruler.IsActLineOnly(),
                  drag.start,
                ),
        );
      }
    }
    return captured;
  }

  /** Creates the native edit window for its persistent Writer view. @param m_rView - Exact owning view. @param invalidateBindings - Final operation-state invalidation. @returns Nothing. */
  public constructor(
    private readonly m_rView: SwView,
    invalidateBindings?: () => void,
  ) {
    this.invalidateBindings = invalidateBindings ?? ignoreEditWindowInvalidation;
  }

  /** Returns the exact source view retained by this edit window. @returns Owning Writer view. */
  public GetView(): SwView {
    return this.m_rView;
  }

  /** Reports the native Formula Tool Bar's edit-window keyboard lock. @returns Whether document input is locked. */
  public IsKeyInputLocked(): boolean {
    return this.m_rView.GetInputWindow().GetSnapshot() !== undefined;
  }

  /** Resolves the current canonical document for the view's persistent layout root. @returns Active Writer document. */
  public GetDoc(): SwDoc {
    return this.m_rView.GetWrtShell().GetDoc();
  }

  /** Retains a hit inside original selected text/cells; otherwise places the native cursor at the actual hit, following edtwin SelectMenuPosition. Drawing/spell/readonly paths remain unrepresented. @param hit - Device-resolved original node/content position. @returns Whether the hit belongs to this document. */
  public SelectMenuPosition(hit: SwEditWindowPosition): boolean {
    const position = this.ResolvePosition(hit);
    if (position === undefined) return false;
    try {
      const shell = this.m_rView.GetWrtShell();
      if (
        !shell.TestCurrPam(position) ||
        (hit.inRepeatedHeadline !== undefined &&
          hit.inRepeatedHeadline !== shell.IsInRepeatedHeadline())
      )
        this.SetSelection({ point: hit });
      return true;
    } finally {
      position.Dispose();
    }
  }

  /** Handles represented native context-menu input before selecting its resource through the active frame dispatcher. Keyboard input retains its original native selection. @param hit - Actual mouse position, or absent for keyboard. @param execute - Final browser resource presenter. @returns Whether the original edit window admitted the request. */
  public ContextMenu(
    hit: SwEditWindowPosition | undefined,
    execute: (resourceName: string) => void,
  ): boolean {
    if (hit !== undefined && !this.SelectMenuPosition(hit)) return false;
    this.m_rView.GetViewFrame().GetDispatcher().ExecutePopup(execute);
    return true;
  }

  /** Applies a current SwNodes selection to the shell PaM. @param selection - Point and optional mark. @returns Whether every endpoint was accepted. */
  public SetSelection(selection: SwEditWindowSelection): boolean {
    const point = this.ResolvePosition(selection.point);
    const mark = selection.mark === undefined ? undefined : this.ResolvePosition(selection.mark);
    if (point === undefined || (selection.mark !== undefined && mark === undefined)) return false;
    const inFrontOfLabel =
      selection.point.inFrontOfLabel === true &&
      mark === undefined &&
      !this.m_rView.GetWrtShell().IsTableMode() &&
      point.GetContentIndex() === 0 &&
      (point.GetNode() as SwTextNode).HasVisibleNumberingOrBullet();
    try {
      if (
        selection.point.inRepeatedHeadline === undefined &&
        selection.mark?.inRepeatedHeadline === undefined
      )
        this.m_rView.GetWrtShell().SetPaM(point, mark, inFrontOfLabel);
      else
        this.m_rView
          .GetWrtShell()
          .UpdateCursor(
            point,
            mark,
            selection.point.inRepeatedHeadline === true ||
              selection.mark?.inRepeatedHeadline === true,
            inFrontOfLabel,
            selection.point.inRepeatedHeadline === true,
          );
      return true;
    } finally {
      point.Dispose();
      mark?.Dispose();
    }
  }

  /** Focuses one current text node at its Writer-defined endpoint. @param nodeIndex - Current SwNodes index. @returns Whether the node was focused. */
  public FocusNode(nodeIndex: number): boolean {
    const node = this.ResolveTextNode(nodeIndex);
    if (node === undefined) return false;
    this.m_rView.GetWrtShell().FocusNode(node);
    return true;
  }

  /** Handles FN_ESCAPE for a live document selection at its displayed endpoint. @returns Whether Writer released a selection. */
  public CancelSelection(): boolean {
    const shell = this.m_rView.GetWrtShell();
    const cursor = shell.getShellCursor();
    if (
      !shell.IsTableMode() &&
      !cursor.IsMultiSelection() &&
      (!cursor.HasMark() || cursor.Start().compare(cursor.End()) === 0)
    )
      return false;
    shell.EnterStdMode();
    shell.NotifySelectionChanged();
    return this.Complete(true);
  }

  /** Selects the complete Writer body. @returns Nothing. */
  public SelectAll(): void {
    this.m_rView.GetWrtShell().SelectAll();
    this.invalidateBindings();
  }

  /** Executes Writer section/document boundary intent independently of platform geometry. @param start - Beginning direction. @param select - Extend selection. @returns Native movement result. */
  public MoveSectionBoundary(start: boolean, select = false): boolean {
    return this.Complete(
      start
        ? this.m_rView.GetWrtShell().StartOfSection(select)
        : this.m_rView.GetWrtShell().EndOfSection(select),
    );
  }
  /** Publishes the complete current occurrence's original master/follow geometry. @param nodeIndex - Current native text-node index. @param fragments - Actual ordered measured fragments. @returns Whether the owner exists. */
  public SetCursorTextFrames(
    nodeIndex: number,
    fragments: readonly SwCursorTextFrameMeasurement[],
  ): boolean {
    const node = this.ResolveTextNode(nodeIndex);
    if (node === undefined) return false;
    this.m_rView.GetWrtShell().GetLayout().SetCursorTextFrames(node, fragments);
    return true;
  }
  /** Executes source line-boundary intent through the native shell. @param left - Beginning direction. @param select - Extend selection. @returns Native admission. */
  public MoveLineBoundary(left: boolean, select = false): boolean {
    return this.Complete(
      left
        ? this.m_rView.GetWrtShell().LeftMargin(select, false)
        : this.m_rView.GetWrtShell().RightMargin(select, false),
    );
  }

  /** Routes the non-customized Alt arrow table sizing cases in SwEditWin::KeyInput. @param key - Logical arrow. @param shift - Use the left edge. @param cell - Limit the movement to this cell. @returns Whether the table owns this key, including limits. */
  public ResizeTableByKey(key: string, shift: boolean, cell: boolean): boolean {
    const shell = this.m_rView.GetWrtShell();
    if (shell.IsTableMode() || !shell.IsCursorInTable()) return false;
    const row = key === "ArrowUp" || key === "ArrowDown";
    if (row && shift && !cell) return false;
    const bigger = row ? key === "ArrowDown" : (key === "ArrowRight") !== shift;
    // Office.Writer/Table/Shift defaults to 500 hundredths of a millimetre on both axes.
    const step = Number(toTwips(5n, Length.mm));
    this.Complete(
      shell.SetColRowWidthHeight(
        row ? "bottom" : shift ? "left" : "right",
        cell,
        bigger ? step : -step,
      ),
    );
    return true;
  }

  /** Implements SwTableCursor::LeftRight without invoking Tab's append-row path. @param forward - Logical cell direction. @returns Whether the active box endpoint moved. */
  public ExtendTableSelection(forward: boolean): boolean {
    const shell = this.m_rView.GetWrtShell();
    return (
      shell.IsTableMode() && this.Complete(forward ? shell.GoNextCell(false) : shell.GoPrevCell())
    );
  }

  /** Handles represented paragraph Tab with native numbering, cell and ordinary text priority. @param shift - Promote, previous-cell or consumed body no-op direction. @returns Whether Writer owns the key, including supported boundary no-ops. */
  public HandleTab(shift = false): boolean {
    this.ResetNumDown();
    const shell = this.m_rView.GetWrtShell(),
      point = shell.getShellCursor().GetPoint(),
      node = point.GetNode() as SwTextNode,
      writable = !shell.HasReadonlySel();
    if (writable && node.GetNumRule() !== undefined && point.GetContentIndex() === 0) {
      this.pendingNumDown = !shift && numfunc.NumDownChangesIndent(shell);
      this.Complete(shift || this.pendingNumDown ? shell.NumUpDown(!shift) : shell.Insert("\t"));
    } else if (node.StartOfSectionNode() instanceof SwTableBoxStartNode) {
      // SwEditWin::KeyInput allows traversal through protected cells but disallows row insertion.
      this.Complete(shift ? shell.GoPrevCell() : shell.GoNextCell(writable));
    } else if (writable) {
      const coll = node.GetTextFormatColl();
      if (
        point.GetContentIndex() === 0 &&
        coll.IsAssignedToListLevelOfOutlineStyle() &&
        (shift ? coll.GetAssignedOutlineStyleLevel() > 0 : coll.GetAssignedOutlineStyleLevel() < 9)
      )
        this.Complete(shell.OutlineUpDown(shift ? -1 : 1));
      else if (!shift) this.Complete(shell.Insert("\t"));
    }
    return true;
  }

  /** Inserts ordinary text through Writer typing semantics. @param text - Inserted text. @returns Whether the document changed. */
  public InsertText(text: string): boolean {
    return this.Complete(this.m_rView.GetWrtShell().Insert(text));
  }

  /** Inserts a line break through the native Writer shell. @returns Whether the document changed. */
  public InsertLineBreak(): boolean {
    return this.Complete(this.m_rView.GetWrtShell().InsertLineBreak());
  }

  /** Replaces the current selection. @param text - Replacement text. @returns Whether the document changed. */
  public ReplaceSelection(text: string): boolean {
    return this.Complete(this.m_rView.GetWrtShell().Replace(text));
  }

  /** Handles Backspace numbering and indentation before text deletion. @param shift - ShiftBackspace restores numbering. @returns Whether the document changed. */
  public DeleteLeft(shift = false): boolean {
    const afterTab = this.pendingNumDown;
    this.ResetNumDown();
    if (this.m_rView.GetWrtShell().GetSelectedFlyFrame())
      return this.Complete(this.m_rView.GetWrtShell().DelLeft());
    if (this.m_rView.GetWrtShell().HasReadonlySel()) return false;
    const cursor = this.m_rView.GetWrtShell().getShellCursor(),
      point = cursor.GetPoint(),
      node = point.GetNode() as SwTextNode;
    if (
      afterTab &&
      point.GetContentIndex() === 0 &&
      node.IsCountedInList() &&
      node.GetNumRule() &&
      node.GetActualListLevel() > 0
    ) {
      this.pendingNumDown = true;
      return this.Complete(this.m_rView.GetWrtShell().NumUpDown(false));
    }
    if (!cursor.HasMark() && point.GetContentIndex() === 0) {
      const rule = node.GetNumRule(),
        noNum = !node.IsCountedInList();
      if ((rule === undefined || (noNum && !shift)) && this.m_rView.GetWrtShell().TryRemoveIndent())
        return this.Complete(true);
      if (
        (!shift && !noNum) ||
        (shift && noNum) ||
        (!shift && node.Len() === 0 && rule !== undefined && !rule.IsOutlineRule())
      ) {
        if (this.m_rView.GetWrtShell().NumOrNoNum(shift)) return this.Complete(true);
      }
    }
    return this.Complete(this.m_rView.GetWrtShell().DelLeft());
  }

  /** Deletes after the current cursor. @returns Whether the document changed. */
  public DeleteRight(): boolean {
    return this.Complete(this.m_rView.GetWrtShell().DelRight());
  }

  /** Applies keyboard or input-method word deletion. @param forward - Logical direction. @returns Whether content or selection changed. */
  public DeleteWord(forward: boolean): boolean {
    return this.Complete(this.m_rView.GetWrtShell().DeleteWord(forward));
  }

  /** Deletes the current selection. @returns Whether the document changed. */
  public DeleteSelection(): boolean {
    return this.Complete(this.m_rView.GetWrtShell().DeleteSelection());
  }

  /** Handles the Alt+Enter variant of a split inside a list item. @returns Whether the list consumed the key. */
  public InsertListContinuation(): boolean {
    const shell = this.m_rView.GetWrtShell(),
      cursor = shell.getShellCursor(),
      point = cursor.GetPoint();
    if (
      shell.HasReadonlySel() ||
      shell.IsTableMode() ||
      cursor.IsMultiSelection() ||
      point.GetContentIndex() === 0 ||
      !point.GetNode().GetTextNode()?.GetNumRule()
    )
      return false;
    shell.SplitParagraph(point, true);
    return this.Complete(true);
  }

  /** Handles ordinary Enter before deciding whether to split,as native KeyInput does. @returns Whether the document changed. */
  public InsertParagraph(): boolean {
    if (this.m_rView.GetWrtShell().HasReadonlySel()) return false;
    const cursor = this.m_rView.GetWrtShell().getShellCursor();
    const node = cursor.GetPoint().GetNode() as SwTextNode;
    const rule = node.GetNumRule();
    if (!cursor.HasMark() && node.Len() === 0 && rule !== undefined && !rule.IsOutlineRule())
      return this.Complete(this.m_rView.GetWrtShell().DelNumRules());
    return this.SplitNode();
  }

  /** Splits the active text node. @returns Whether the document changed. */
  public SplitNode(): boolean {
    return this.Complete(this.m_rView.GetWrtShell().SplitNode());
  }

  /** Toggles direct character formatting. @param format - Supported Writer format. @returns Whether state changed. */
  public ToggleCharacterFormat(format: "bold" | "italic" | "underline"): boolean {
    return this.Complete(this.m_rView.GetWrtShell().ToggleCharacterFormat(format));
  }

  /** Applies a list kind to the active paragraph. @param kind - Supported list kind. @returns Whether state changed. */
  public SetParagraphListKind(kind: "bullet" | "numbered"): boolean {
    return this.Complete(this.m_rView.GetWrtShell().SetParagraphListKind(kind));
  }

  /** Undoes one Writer action. @returns Whether an action was undone. */
  public Undo(): boolean {
    return this.Complete(this.m_rView.GetWrtShell().Undo());
  }

  /** Redoes one Writer action. @returns Whether an action was redone. */
  public Redo(): boolean {
    return this.Complete(this.m_rView.GetWrtShell().Redo());
  }

  /** Starts extended-text input at the canonical selection. @returns Nothing. */
  public StartExtTextInput(): void {
    this.m_rView.GetWrtShell().StartComposition();
  }

  /** Updates transient extended text without mutating SwDoc. @param text - Current composition text. @returns Nothing. */
  public UpdateExtTextInput(text: string): void {
    this.m_rView.GetWrtShell().UpdateComposition(text);
  }

  /** Commits or cancels extended-text input. @returns Whether the document changed. */
  public EndExtTextInput(): boolean {
    return this.Complete(this.m_rView.GetWrtShell().EndComposition());
  }

  /** Creates model-owned clipboard representations for the current selection. @returns Transfer payload or undefined. */
  public CreateSelectionTransfer(): WriterClipboardSelection | undefined {
    return this.m_rView.GetWrtShell().CreateTransferable().CreateSelection();
  }

  /** Copies the current Writer selection through a native event writer. @param write - Synchronous MIME writer. @returns Nothing. */
  public CopyTransfer(write: (selection: WriterClipboardSelection) => void): void {
    this.m_rView.GetWrtShell().CreateTransferable().Copy(write);
  }

  /** Writes the current transfer and then removes its selection. @param write - Synchronous MIME writer. @returns Nothing. */
  public CutTransfer(write: (selection: WriterClipboardSelection) => void): void {
    this.m_rView.GetWrtShell().CreateTransferable().Cut(write);
    this.invalidateBindings();
  }

  /** Inserts a sanitized transfer document at the current PaM. @param paste - Parsed transfer document. @returns Whether the document changed. */
  public Paste(paste: WriterPasteDocument): boolean {
    return this.Complete(this.m_rView.GetWrtShell().PasteAtCursor(paste));
  }

  /** Inserts a Writer transfer document into the current target pool through the shell. @param paste - Writer-owned transfer document. @returns Whether the document changed. */
  public PasteTransfer(paste: WriterTransferDocument): boolean {
    if (this.m_rView.GetWrtShell().HasReadonlySel()) return false;
    return this.Complete(this.m_rView.GetWrtShell().CreateTransferable().Paste(paste));
  }

  /** Resolves one platform endpoint without exposing SwNode identity outside this owner. @param position - Current node/content coordinates. @returns Registered Writer position or undefined. */
  private ResolvePosition(position: SwEditWindowPosition): SwPosition | undefined {
    const node = this.ResolveTextNode(position.nodeIndex);
    if (node === undefined || position.contentIndex < 0 || position.contentIndex > node.Len())
      return undefined;
    return new SwPosition(node, position.contentIndex);
  }

  /** Resolves an actual connected text node, including table-cell sections. @param nodeIndex - Current SwNodes index. @returns Owned text node or undefined. */
  private ResolveTextNode(nodeIndex: number): SwTextNode | undefined {
    if (!Number.isInteger(nodeIndex)) return undefined;
    const document = this.m_rView.GetWrtShell().GetDoc();
    if (nodeIndex < 0 || nodeIndex >= document.nodes.Count()) return undefined;
    const node = document.nodes.at(nodeIndex);
    return node instanceof SwTextNodeClass ? node : undefined;
  }

  /** Publishes final history/selection state after a completed operation. @param changed - Operation result. @returns Same result. */
  private Complete(changed: boolean): boolean {
    if (changed) this.invalidateBindings();
    return changed;
  }
}
