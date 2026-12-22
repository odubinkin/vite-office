/** @fileoverview ScTabView sheet navigation/selection subset from tabview3.cxx and tabview2.cxx over canonical ScViewData. The browser binds geometry and cursor painting to native view state. */
import { ScMarkData } from "../../core/data/markdata";
import type { ScPageBreakData } from "../docshell/pagedata";
import { UpdatePageBreakData } from "./tabview2.page-break";
import type { ScDocument } from "../../../inc/document";
import { SetBrushDocument } from "./tabview5.brush";
import { SelectionEngine } from "../../../../vcl/source/window/seleng";
import { ScViewFunctionSet, ScHeaderFunctionSet } from "./select";
import * as tabview2 from "./tabview2";
import * as tabview4 from "./tabview4";
import type { ScModule } from "../../../inc/scmod";
import { ScAddress, ScRange, ValidTab } from "../../../inc/address";
import type { ScViewData } from "../inc/viewdata";
import { GetCellValidation } from "../../core/data/documen3";

/** Resolves the native input hint and list button for the active cell. @param data - Live view state. @returns Active cursor validation or absence. */
export function TestHintWindow(data: ScViewData) {
  const pos = new ScAddress(data.GetCurX(), data.GetCurY(), data.CurrentTabForData());
  const rule = GetCellValidation(data.GetDocument(), pos);
  if (!rule) return undefined;
  const [show, title, message] = rule.GetInput();
  return { rule, pos, hint: show && message ? { title, message } : undefined };
}

/** Native view navigation,reference and selection owner for the represented visible/unmerged document slice. */
export class ScTabView {
  private pPageBreakData: ScPageBreakData | undefined;
  UpdatePageBreakData = UpdatePageBreakData;

  /** Borrows calculated native preview data for the grid. @returns Print ranges when preview is active. */
  GetPageBreakData(): ScPageBreakData | undefined {
    return this.pPageBreakData;
  }

  private pBrushDocument: ScDocument | undefined;
  private bLockPaintBrush = false;
  SetBrushDocument = SetBrushDocument;

  /** Borrows the original attribute clipboard document. @returns Active clipboard or undefined. */
  GetBrushDocument(): ScDocument | undefined {
    return this.pBrushDocument;
  }

  /** Reads whether the original Clone Formatting mode is active. @returns Active state. */
  HasPaintBrush(): boolean {
    return !!this.pBrushDocument;
  }

  /** Checks whether the brush survives applying it to a destination. @returns Persistent state. */
  IsPaintBrushLocked(): boolean {
    return this.bLockPaintBrush;
  }

  /** Ends Clone Formatting and releases the view-owned clipboard. @returns Nothing. */
  ResetBrushDocument(): void {
    this.SetBrushDocument(undefined, false);
  }

  private errorMessageHandler: ((message: string) => void) | undefined;
  /** Browser binding of the physical message/StopMarking presentation formerly owned by VCL windows. @param handler - Active host presentation or absent headless host. @returns Nothing. */
  SetErrorMessageHandler(handler: ((message: string) => void) | undefined): void {
    this.errorMessageHandler = handler;
  }
  /** Original ErrorMessage presentation entry at the existing resolved English resource boundary. Drop/read-only/weld window families are unrepresented;the browser host stops actual pointer tracking before displaying the message. @param message - Resolved native resource. @returns Nothing. */
  ErrorMessage(message: string): void {
    this.errorMessageHandler?.(message);
  }
  private readonly aFunctionSet: ScViewFunctionSet;
  private readonly aHdrFunc: ScHeaderFunctionSet;
  private readonly pSelEngine = new SelectionEngine();
  private readonly pHdrSelEng = new SelectionEngine();

  /** Locks the two native selection engines to the same input mode. @param modifiers - Native key mask. @returns Nothing. */
  LockModifiers(modifiers: number): void {
    this.pSelEngine.LockModifiers(modifiers);
    this.pHdrSelEng.LockModifiers(modifiers);
  }

  /** Answers the cell selection lock for status and cursor commands. @returns Native key mask. */
  GetLockedModifiers(): number {
    return this.pSelEngine.GetLockedModifiers();
  }

  /** Resolves the physical flags in the gesture's own native selection engine. @param modifiers - Actual keys. @param header - Header or grid surface. @returns Effective key mask. */
  GetSelectionMouseModifiers(modifiers: number, header: boolean): number {
    return (header ? this.pHdrSelEng : this.pSelEngine).GetMouseModifiers(modifiers);
  }

  /** Original borrowed cell selection function set. @returns Actual function set. */ GetFunctionSet(): ScViewFunctionSet {
    return this.aFunctionSet;
  }
  /** Browser host borrow of the original header function-set member. @returns Actual header function set. */ GetHeaderFunctionSet(): ScHeaderFunctionSet {
    return this.aHdrFunc;
  }

  protected meBlockMode = 0;
  private pendingBlock: { marks: ScMarkData; revision: number } | undefined;
  /** Keeps the editable rectangle separate from earlier marks while publishing a simplified selection to command and paint clients. @returns Nothing. */
  PublishBlock(): void {
    const marks = this.aViewData.GetMarkData();
    if (marks.GetMarkingFlag() || !marks.IsMultiMarked()) return;
    const block = this.IsBlockMode() && marks.IsMarked() ? new ScMarkData(marks) : undefined;
    marks.MarkToSimple();
    if (block) this.pendingBlock = { marks: block, revision: marks.GetMarkRevision() };
  }
  /** Restores the live ScMarkData used by MarkCursor when extending the same block, preserving current sheet membership and pointer tracking. @returns Nothing. */
  ResumeBlock(): void {
    const pending = this.pendingBlock;
    if (!pending) return;
    this.pendingBlock = undefined;
    const marks = this.aViewData.GetMarkData();
    if (pending.revision !== marks.GetMarkRevision()) return;
    pending.marks.SetSelectedTabs(marks.GetSelectedTabs());
    pending.marks.SetMarking(marks.GetMarkingFlag());
    marks.moveAssign(pending.marks);
  }
  protected nBlockStartX = 0;
  protected nBlockStartXOrig = 0;
  protected nBlockEndX = 0;
  protected nBlockStartY = 0;
  protected nBlockStartYOrig = 0;
  protected nBlockEndY = 0;
  protected nBlockStartZ = 0;
  protected nBlockEndZ = 0;
  protected nOldCurX = 0;
  protected nOldCurY = 0;
  protected bMoveIsShift = false;
  protected bBlockNeg = false;
  protected bBlockCols = false;
  protected bBlockRows = false;
  /** Browser projection of original SelMouseButtonDown modifier lifetime around the actual selection dispatch. @param shift - Native Shift state. @param control - Native Ctrl state. @param dispatch - Actual hit-tested function-set dispatch. @returns Nothing. */
  WithSelectionMouseModifiers(shift: boolean, control: boolean, dispatch: () => void): void {
    this.aViewData.SetSelCtrlMouseClick(control);
    this.bMoveIsShift = shift;
    try {
      dispatch();
    } finally {
      this.bMoveIsShift = false;
      this.aViewData.SetSelCtrlMouseClick(false);
    }
  }
  /** Original source block-lifetime predicate. @returns Block active. */ IsBlockMode(): boolean {
    return this.meBlockMode !== 0;
  }
  /** Original anchor comparison. @param args - Cell coordinates. @returns Matches. */ IsMarking(
    ...args: Parameters<typeof tabview2.IsMarking>
  ): boolean {
    return tabview2.IsMarking.apply(this, args);
  }
  /** Original block initialization defaults. @param col - Column. @param row - Row. @param tab - Sheet. @param testNeg - Test subtract mode. @param cols - Full columns. @param rows - Full rows. @param forceNeg - Force subtract. @returns Nothing. */
  InitBlockMode(
    col: number,
    row: number,
    tab: number,
    testNeg = false,
    cols = false,
    rows = false,
    forceNeg = false,
  ): void {
    tabview2.InitBlockMode.call(this, col, row, tab, testNeg, cols, rows, forceNeg);
  }
  /** Original Own block initialization. @param range - Selection. @returns Nothing. */ InitOwnBlockMode(
    range: ScRange,
  ): void {
    tabview2.InitOwnBlockMode.call(this, range);
  }
  /** Original normal block completion. @param continued - Preserve marks. @returns Nothing. */ DoneBlockMode(
    continued = false,
  ): void {
    tabview2.DoneBlockMode.call(this, continued);
    if (!this.IsBlockMode()) this.pendingBlock = undefined;
  }
  /** Original block endpoint update. @param col - Column. @param row - Row. @param tab - Sheet. @param cols - Full columns. @param rows - Full rows. @param cellSelection - Cell expansion profile. @returns Nothing. */
  MarkCursor(
    col: number,
    row: number,
    tab: number,
    cols = false,
    rows = false,
    cellSelection = false,
  ): void {
    this.ResumeBlock();
    tabview2.MarkCursor.call(this, col, row, tab, cols, rows, cellSelection);
  }

  /** Borrows canonical view data and native Calc Input/WrapNextPrevSheetTab default. @param aViewData - Actual view state. @param wrapNextPrevSheetTab - Pinned Calc.xcs default,true. @param referenceModule - Actual active input reference receiver. @returns View. */
  constructor(
    private readonly aViewData: ScViewData,
    private readonly wrapNextPrevSheetTab = true,
    readonly referenceModule: ScModule | null = null,
  ) {
    this.aFunctionSet = new ScViewFunctionSet(this, referenceModule);
    this.aHdrFunc = new ScHeaderFunctionSet(this);
  }
  /** Original InitRefMode delegates through the same actual view. @param args - Reference coordinates and kind. @returns Nothing. */
  InitRefMode(...args: Parameters<typeof tabview4.InitRefMode>): void {
    tabview4.InitRefMode.apply(this, args);
  }
  /** Original UpdateRef retains the reference anchor. @param args - Reference endpoint. @returns Nothing. */
  UpdateRef(...args: Parameters<typeof tabview4.UpdateRef>): void {
    tabview4.UpdateRef.apply(this, args);
  }
  /** Original reference lifetime completion. @param continued - Continue with another argument. @returns Nothing. */
  DoneRefMode(continued = false): void {
    tabview4.DoneRefMode.call(this, continued);
  }
  /** Original view-data borrow used by active native history. @returns Actual view. */
  GetViewData(): ScViewData {
    return this.aViewData;
  }
  /** Selects the next/previous existing sheet with native wrapping and group extension. @param nDir - Signed movement;zero does nothing. @param bExtendSelection - Extend the sheet group. @returns Nothing. */
  SelectNextTab(nDir: number, bExtendSelection = false): void {
    if (!nDir) return;
    const document = this.aViewData.GetDocument(),
      nTab = this.aViewData.GetTabNumber(),
      nCount = document.GetTableCount(),
      step = nDir < 0 ? -1 : 1;
    let nNextTab = nTab;
    do {
      nNextTab += step;
      if (nNextTab < 0 || nNextTab >= nCount) {
        if (!this.wrapNextPrevSheetTab) return;
        nNextTab = step < 0 ? nCount - 1 : 0;
      }
      if (document.IsVisible(nNextTab)) break;
    } while (nNextTab !== nTab && nCount > 0);
    if (nNextTab !== nTab) this.SetTabNo(nNextTab, false, bExtendSelection);
  }
  /** Switches actual per-sheet view data with native group retention/collapse rules. @param nTab - Existing sheet. @param bNew - Refresh same sheet when true. @param bExtendSelection - Requested group extension. @returns Nothing. */
  SetTabNo(nTab: number, bNew = false, bExtendSelection = false): void {
    const document = this.aViewData.GetDocument();
    if (!ValidTab(nTab) || !document.FetchTable(nTab)) return;
    if (!bNew && nTab === this.aViewData.GetTabNumber()) return;
    const rMark = this.aViewData.GetMarkData(),
      nTabCount = document.GetTableCount();
    const requested = nTab;
    while (nTab < nTabCount && !document.IsVisible(nTab)) ++nTab;
    if (nTab === nTabCount) {
      nTab = requested;
      while (nTab > 0 && !document.IsVisible(nTab)) --nTab;
      if (!document.IsVisible(nTab)) document.SetVisible(0, true);
    }
    this.DoneBlockMode();
    this.aFunctionSet.SetAnchorFlag(false);
    if (!this.referenceModule?.IsFormulaMode()) this.pSelEngine.Reset();
    rMark.ResetMark();
    this.aViewData.GetViewShell()?.dataSelect.Close();
    this.aViewData.SetTabNo(nTab);
    document.SetVisibleTab(nTab);
    let bAllSelected = true;
    for (let nSelTab = 0; nSelTab < nTabCount; ++nSelTab) {
      if (rMark.GetTableSelect(nSelTab)) {
        if (nTab === nSelTab) bExtendSelection = true;
      } else {
        bAllSelected = false;
        if (bExtendSelection) break;
      }
    }
    if (bAllSelected && !bNew) bExtendSelection = false;
    if (bExtendSelection) rMark.SelectTable(nTab, true);
    else rMark.SelectOneTable(nTab);
    this.aViewData.ResetOldCursor();
  }
  /** Clears existing marks as in MoveCursorAbs. @param keepOld - Preserve the axis saved by relative movement. @returns Nothing. */
  Unmark(keepOld = false): void {
    const marks = this.aViewData.GetMarkData();
    if (marks.IsMarked() || marks.IsMultiMarked()) {
      if (!keepOld) this.aViewData.ResetOldCursor();
      marks.ResetMark();
      this.DoneBlockMode();
      this.InitOwnBlockMode(
        new ScRange(
          this.aViewData.GetCurX(),
          this.aViewData.GetCurY(),
          this.aViewData.GetTabNumber(),
        ),
      );
    }
  }
  /** Original SelectAll normal-grid path,retaining cursor and selected sheets. Native block-window notifications are projected by the browser controller. @param continued - Keep prior marks on a modified corner press. @returns Nothing. */
  SelectAll(continued = false): void {
    const doc = this.aViewData.GetDocument(),
      marks = this.aViewData.GetMarkData(),
      tab = this.aViewData.GetTabNumber(),
      range = new ScRange(0, 0, tab, doc.MaxCol(), doc.MaxRow(), tab);
    if (marks.IsMarked() && marks.GetMarkArea().equals(range)) return;
    this.DoneBlockMode(continued);
    this.InitBlockMode(0, 0, tab);
    this.MarkCursor(doc.MaxCol(), doc.MaxRow(), tab);
  }
  /** Original normal-grid cursor assignment;window/overlay notifications are projected by the browser. @param col - Column. @param row - Row. @param refresh - Force same-position update. @returns Nothing. */
  SetCursor(col: number, row: number, refresh = false): void {
    if (col === this.aViewData.GetCurX() && row === this.aViewData.GetCurY() && !refresh) return;
    this.aViewData.GetViewShell()?.dataSelect.Close();
    this.aViewData.SetCurX(col);
    this.aViewData.SetCurY(row);
  }
  /** Consumed MoveCursorAbs keep-selection branch, including the boundary of the current block. @param col - Destination column. @param row - Destination row. @returns Nothing. */
  MoveCursorKeepingSelection(col: number, row: number): void {
    this.SetCursor(col, row);
    const data = this.GetViewData();
    const marks = data.GetMarkData();
    const position = new ScRange(col, row, data.CurrentTabForData());
    if (!marks.GetMarkedRanges().Contains(position)) this.DoneBlockMode(true);
  }

  /** Marks a range through the original normal-grid cursor and block owners. @param range - Native rectangle. @param setCursor - Move the cursor to the selection start. @param continueMarks - Preserve existing blocks as native multi marks. @returns Nothing. */
  MarkRange(range: ScRange, setCursor: boolean, continueMarks = false): void {
    this.SetTabNo(range.aStart.Tab());
    this.DoneBlockMode(continueMarks);
    this.InitBlockMode(range.aStart.Col(), range.aStart.Row(), range.aStart.Tab());
    this.MarkCursor(range.aEnd.Col(), range.aEnd.Row(), range.aEnd.Tab());
    if (setCursor) {
      const doc = this.aViewData.GetDocument();
      const [col, row] = doc.SkipOverlapped(
        range.aStart.Col(),
        range.aStart.Row(),
        range.aStart.Tab(),
      );
      this.aViewData.ResetOldCursor();
      this.SetCursor(col, row);
    }
  }
  /** Marks the native matrix containing the cursor and leaves the cursor in place. @returns Whether the view was marked. */
  MarkMatrixFormula(): boolean {
    const data = this.aViewData;
    const position = new ScAddress(data.GetCurX(), data.GetCurY(), data.CurrentTabForData());
    const matrix = new ScRange();
    if (!data.GetDocument().GetMatrixFormulaRange(position, matrix)) return false;
    this.MarkRange(matrix, false);
    return true;
  }
  /** Original MarkDataArea normal-grid path. @param includeCursor - Native include-old flag,default true. @returns Nothing. */
  MarkDataArea(includeCursor = true): void {
    const tab = this.aViewData.GetTabNumber(),
      firstCol: [number] = [this.aViewData.GetCurX()],
      firstRow: [number] = [this.aViewData.GetCurY()],
      lastCol: [number] = [firstCol[0]],
      lastRow: [number] = [firstRow[0]];
    this.aViewData
      .GetDocument()
      .GetDataArea(tab, firstCol, firstRow, lastCol, lastRow, includeCursor, false);
    this.DoneBlockMode();
    this.InitBlockMode(firstCol[0], firstRow[0], tab);
    this.MarkCursor(lastCol[0], lastRow[0], tab);
  }
  CanSelectCell = tabview2.CanSelectCell;
  SkipCursorHorizontal = tabview2.SkipCursorHorizontal;
  SkipCursorVertical = tabview2.SkipCursorVertical;
  MoveCursorByProtection = tabview2.MoveCursorByProtection;
  GetRelativeCursor = tabview2.GetRelativeCursor;
  ExpandBlock = tabview2.ExpandBlock;
  ExpandReference = tabview2.ExpandReference;
  /** Expands the simple selection to complete columns using original no-argument MarkColumns rules. Browser notifications stay with the owning controller;reference/window block services remain outside this slice. @returns Nothing. */
  MarkColumns(): void {
    const mark = this.aViewData.GetMarkData(),
      tab = this.aViewData.GetTabNumber();
    let start: number, end: number;
    if (mark.IsMarked()) {
      const range = mark.GetMarkArea();
      start = range.aStart.Col();
      end = range.aEnd.Col();
    } else start = end = this.aViewData.GetCurX();
    this.DoneBlockMode();
    this.InitBlockMode(start, 0, tab);
    this.MarkCursor(end, this.aViewData.GetDocument().MaxRow(), tab);
  }
  /** Expands the simple selection to complete rows using original no-argument MarkRows rules,without moving the native cursor. @returns Nothing. */
  MarkRows(): void {
    const mark = this.aViewData.GetMarkData(),
      tab = this.aViewData.GetTabNumber();
    let start: number, end: number;
    if (mark.IsMarked()) {
      const range = mark.GetMarkArea();
      start = range.aStart.Row();
      end = range.aEnd.Row();
    } else start = end = this.aViewData.GetCurY();
    this.DoneBlockMode();
    this.InitBlockMode(0, start, tab);
    this.MarkCursor(this.aViewData.GetDocument().MaxCol(), end, tab);
  }
  /** Selects every actual sheet without moving the cursor or changing cell marks. @returns Nothing. */
  SelectAllTables(): void {
    const nCount = this.aViewData.GetDocument().GetTableCount();
    if (nCount > 1)
      for (let i = 0; i < nCount; i++) this.aViewData.GetMarkData().SelectTable(i, true);
  }
  /** Keeps only the active sheet selected,as native DeselectAllTables. @returns Nothing. */
  DeselectAllTables(): void {
    const rMark = this.aViewData.GetMarkData(),
      nTab = this.aViewData.GetTabNumber(),
      nCount = this.aViewData.GetDocument().GetTableCount();
    for (let i = 0; i < nCount; i++) rMark.SelectTable(i, i === nTab);
  }
}
