/** @fileoverview Browser input/viewport binding for the current scalar Calc model. Actual cells,marks,formula evaluation and undo stacks remain with native-shaped owners. */
import { CalcLinksWorkflow } from "../workflows/calc-links-workflow";
import { CalcInputWindow } from "./calc-input-window";
import type { ScFollowMode } from "../../source/ui/view/tabview.page";
import type { ScPaneCommand } from "../../source/ui/view/tabview";
import { ScMarkData } from "../../inc/markdata";
import { ScViewUtil } from "../../source/ui/view/viewutil";
import { Navigate, TraverseCursor } from "./calc-cursor-selection";
import { ExecFormatPaintbrush } from "../../source/ui/view/formatsh.paintbrush";
import * as pointerInput from "./calc-pointer-selection";
import type { CalcPointerKind } from "./calc-pointer-selection";
import * as referenceInput from "./calc-reference-input";
import { GoToAddress, PositionText } from "./calc-name-box";
import * as cellInput from "./calc-cell-input";
import { RotateTransliteration } from "../../../unotools/source/i18n/caserotate";
import { ScUndoEnterMatrix } from "../../source/ui/undo/undoblk.matrix";
import { ScUndoTransliterate } from "../../source/ui/undo/undoblk.transliteration";
import { ScUndoSelectionStyle } from "../../source/ui/undo/undoblk";
import type { CalcClipboardWorkflow } from "../workflows/calc-clipboard-workflow";
import { History, RepeatUndoAction } from "./calc-history";
import type { CalcDatabaseRangeWorkflow } from "../workflows/calc-database-range-workflow";
import { ScUndoRepeatDB } from "../../source/ui/undo/undodat.repeat-db";
import { ScUndoAutoOutline } from "../../source/ui/undo/undodat";
import { AutoOutline } from "../../source/ui/view/dbfunc3";
import type { ScInputCfg } from "../../source/core/tool/inputopt";
import type { ScAppOptions } from "../../inc/appoptio";
import type { ScViewCfg } from "../../source/core/tool/viewopti.layout";
import { ScModule, type ScWorksheetDisplayProfiles } from "../../inc/scmod";
import { ScRefType } from "../../source/ui/inc/viewdata";
import type { CalcViewOption } from "../../sdi/tabvwsh";
import { SID_NUMBER_TIME } from "../../sdi/formatsh.numformat";
import { ViewOption } from "../../inc/viewopti";
import type { SvxShadowedItem, SvxCharReliefItem } from "../../../editeng/source/items/textitem";
import type { SfxRequest } from "../../../sfx2/source/control/request";
import { ScCellShell } from "../../source/ui/view/cellsh3";
import { ScColBar, ScRowBar } from "../../source/ui/inc/colrowba";
import { ScTabViewShell } from "../../source/ui/inc/tabvwsh";
import type { SvxContourItem } from "../../../editeng/inc/contouritem";
import { EE_CHAR_OUTLINE, EE_CHAR_SHADOW } from "../../../editeng/inc/eeitem";
import type { SvxCellHorJustify, SvxCellVerJustify } from "../../../editeng/inc/svxenum";
import * as character from "./calc-character-format";
import {
  GetEditTextEffect,
  ResetEditAttributes,
  ToggleEditTextEffect,
} from "../../source/ui/view/editsh";
import { ScFormatShell, type CalcAlignmentAxis } from "../../source/ui/view/formatsh";
import { OpCode } from "../../../formula/inc/opcode";
import { text } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { ModifyCellSize } from "../../source/ui/view/viewfunc.optimal";
import { ScInputMode, CellType } from "../../inc/global";
import { ScInputHandler } from "../../source/ui/inc/inputhdl";
import { ScDocShell } from "../../source/ui/docshell/docsh";
import { ScViewData } from "../../source/ui/inc/viewdata";
import { ScRangeList } from "../../inc/rangelst";
import { ScAddress, ScRange } from "../../inc/address";
import { CreateValidTabName } from "../../source/core/data/document.sheet-names";
import { cellInputText } from "../editor/cell-input";
import { CalcZoomController } from "./calc-zoom";
import { SvxZoomType } from "../../../sfx2/inc/zoomitem";
import { CalcViewport } from "./calc-viewport";
import type { CalcGridViewport } from "../presentation/calc-grid-axis";
/** Transient platform state and input routing;the live workbook is always the shell's real ScDocument. */
export class CalcViewController {
  /** Reads the original formatting state outside the edit shell. @returns Checked state or disabled. */
  GetFormatPaintbrushState(): boolean | undefined {
    if (this.inputHandler.IsInputMode() || this.inputHandler.validityAlerts.GetSnapshot())
      return undefined;
    return this.viewShell.HasPaintBrush();
  }

  /** Toggles the current brush using its original locked mode. @param locked - Native PersistentCopy item. @returns Whether executed. */
  ExecuteFormatPaintbrush(locked: boolean): boolean {
    if (this.GetFormatPaintbrushState() === undefined) return false;
    const result = ExecFormatPaintbrush(this.viewShell, locked);
    this.SyncSheetView();
    return result;
  }

  /** Cancels the view brush before the other native Escape cases. @returns Whether brush mode was active. */
  CancelFormatPaintbrush(): boolean {
    if (!this.viewShell.HasPaintBrush() || this.inputHandler.IsInputMode()) return false;
    this.viewShell.ResetBrushDocument();
    this.Changed();
    return true;
  }

  private readonly rotateCase = new RotateTransliteration();
  /** Queries genuine per-view/per-sheet options for source Sfx state. @param option - Original command group. @returns Native state. */
  GetViewOptionState(option: CalcViewOption): boolean {
    if (option === "headers") return this.viewData.IsHeaderMode();
    if (option === "grid") return this.viewData.GetShowGrid();
    if (option === "syntax") return this.viewData.IsSyntaxMode();
    return this.viewData.GetOptions().GetOption(ViewOption.FORMULAS);
  }
  /** Routes original view cases without committing the current input draft. @param option - Command identity. @param request - Actual native request. @returns Nothing. */
  ExecuteViewOption(option: CalcViewOption, request: SfxRequest): void {
    if (option === "headers") this.viewShell.ToggleHeaders(request);
    else if (option === "grid") this.viewShell.ToggleSheetGrid(request);
    else if (option === "syntax") this.viewShell.ToggleSyntax(request);
    else this.viewShell.ToggleFormula(request);
    this.Changed();
  }
  /** Switches the active view to or from Detective Fill Mode. @param active - Requested subshell. @returns Nothing. */
  SetAuditShell(active: boolean): void {
    if (active === this.viewShell.IsAuditShell()) return;
    if (active && !this.Commit()) return;
    this.viewShell.SetAuditShell(active);
    this.Changed();
  }
  /** Clears the selection during the native absolute audit move even when protection retains the cursor. @param col - Column to select. @param row - Row to select. @returns Nothing. */
  MoveAuditCursor(col: number, row: number): void {
    if (!this.Select(col, row)) this.DeselectCells();
  }
  /** Executes and publishes the application-level Detective preference. @param request - Native request. @returns Nothing. */
  ExecuteDetectiveAuto(request: SfxRequest): void {
    this.scModule.ExecuteDetectiveAuto(request);
    this.Changed();
  }
  /** Reads the native format shell state. @param slot - Numeric shortcut. @returns Slot state. */
  GetNumFormatState(slot: number): ReturnType<ScFormatShell["GetNumFormatState"]> {
    return new ScFormatShell(this.viewData, this.shell).GetNumFormatState(slot);
  }
  /** Routes the number format shortcut after the source slot's input handling. @param request - Native request. @returns Whether applied. */
  ExecuteNumFormat(request: SfxRequest): boolean {
    if (request.GetSlot() !== SID_NUMBER_TIME && !this.Commit()) return false;
    const applied = new ScFormatShell(this.viewData, this.shell).ExecuteNumFormat(request);
    this.Changed();
    return applied;
  }
  /** Reads native source cell style selection. @returns Current cell style state. */
  GetCellStyleState(): ReturnType<ScTabViewShell["GetStyleState"]> {
    return this.viewShell.GetStyleState();
  }
  /** Applies a named cell style to the real view. @param request - Original request. @returns Native result mask. */
  ExecuteCellStyle(request: SfxRequest): number | undefined {
    if (!this.Commit()) {
      request.Ignore();
      return undefined;
    }
    const result = this.viewShell.ExecStyle(request);
    if (request.IsDone()) this.SyncSheetView();
    return result;
  }
  private clipboardHistory?: Pick<CalcClipboardWorkflow, "CanRepeatPaste" | "RepeatPaste">;

  /** Connects Repeat with the current worksheet clipboard owner. @param source - Active clipboard workflow. @returns Nothing. */
  SetClipboardHistory(source: Pick<CalcClipboardWorkflow, "CanRepeatPaste" | "RepeatPaste">): void {
    this.clipboardHistory = source;
  }
  private databaseHistory?: Pick<CalcDatabaseRangeWorkflow, "CanRepeatRefresh" | "Refresh">;

  /** Connects native Repeat Range to the active worksheet data owner. @param source - Active database workflow. @returns Nothing. */
  SetDatabaseHistory(
    source: Pick<CalcDatabaseRangeWorkflow, "CanRepeatRefresh" | "Refresh">,
  ): void {
    this.databaseHistory = source;
  }

  /** Reads whether the latest native worksheet action can be repeated. @returns Repeat eligibility. */
  CanRepeat(): boolean {
    if (this.mode !== ScInputMode.SC_INPUT_NONE) return false;
    const action = this.shell.GetUndoManager().GetRepeatAction();
    return (
      action instanceof ScUndoSelectionStyle ||
      action instanceof ScUndoTransliterate ||
      action instanceof ScUndoEnterMatrix ||
      action instanceof ScUndoAutoOutline ||
      (action instanceof ScUndoRepeatDB && !!this.databaseHistory?.CanRepeatRefresh()) ||
      !!this.clipboardHistory?.CanRepeatPaste() ||
      RepeatUndoAction(this)
    );
  }
  /** Repeats the retained action against the current selection. @returns Whether applied. */
  Repeat(): boolean | Promise<boolean> {
    const clipboard = this.clipboardHistory?.RepeatPaste();
    if (clipboard) return clipboard;
    const action = this.shell.GetUndoManager().GetRepeatAction();
    if (action instanceof ScUndoRepeatDB) return this.databaseHistory?.Refresh() ?? false;
    const repeated =
      action instanceof ScUndoSelectionStyle ||
      action instanceof ScUndoTransliterate ||
      action instanceof ScUndoEnterMatrix
        ? action.Repeat(this.viewShell)
        : action instanceof ScUndoAutoOutline
          ? AutoOutline(this.viewData, this.shell)
          : RepeatUndoAction(this, true);
    if (!repeated) return false;
    this.SyncSheetView();
    return true;
  }
  /** Routes native indentation through view,document operation and history. @param increment - Direction. @returns Result. */
  ChangeIndent(increment: boolean): boolean {
    if (!this.Commit()) return false;
    const changed = new ScCellShell(this.viewShell).ChangeIndent(increment);
    this.Changed();
    return changed;
  }
  /** Native row-height request routing. @param request - Source request. @returns Typed height present. */
  ExecuteRowHeight(request: SfxRequest): boolean {
    const old = this.Position();
    const consumed = new ScCellShell(this.viewShell).ExecuteRowHeight(request, this.viewData);
    if (consumed) this.SyncAfterResize(old);
    return consumed;
  }
  /** Native accepted row-height result. @param twips - Height. @returns Recorded request. */
  CompleteRowHeight(twips: number): SfxRequest {
    const old = this.Position();
    const request = new ScCellShell(this.viewShell).CompleteRowHeight(twips);
    this.SyncAfterResize(old);
    return request;
  }
  /** Follows the relative cursor move performed by SetWidthOrHeight when hiding the active axis. @param old - Position before resizing. @returns Nothing. */
  private SyncAfterResize(old: ScAddress): void {
    const current = this.Position();
    const moved = old.Col() !== current.Col() || old.Row() !== current.Row();
    if (moved) this.anchor = current;
    this.addressText = PositionText.call(this);
    this.Changed(
      moved &&
        this.gridViewport.FollowCursor(
          this.viewData,
          [old.Col(), old.Row()],
          [current.Col(), current.Row()],
          "line",
        ),
    );
  }
  /** Native row visibility. @param show - Visible. @returns Nothing. */
  ShowRows(show: boolean): void {
    if (!this.Commit()) return;
    const old = this.Position();
    new ScCellShell(this.viewShell).ShowRows(show);
    this.SyncAfterResize(old);
  }
  /** Routes typed source width arguments through the actual cell shell. @param request - Native request. @returns Typed width consumed. */
  ExecuteColumnWidth(request: SfxRequest): boolean {
    const old = this.Position();
    const consumed = new ScCellShell(this.viewShell).ExecuteColumnWidth(request, this.viewData);
    if (consumed) this.SyncAfterResize(old);
    return consumed;
  }
  /** Applies accepted native dialog twips and returns its separate completed recording request. @param twips - Input twips. @returns Recording request. */
  CompleteColumnWidth(twips: number): SfxRequest {
    const old = this.Position();
    const request = new ScCellShell(this.viewShell).CompleteColumnWidth(twips);
    this.SyncAfterResize(old);
    return request;
  }
  /** Routes Alt arrows without changing the cursor or closing an input session. @param width - Column axis. @param grow - Increase size. @param optimal - Fit content. @returns Nothing. */
  ModifyCellSize(width: boolean, grow: boolean, optimal: boolean): void {
    if (
      ModifyCellSize(
        this.viewShell,
        this.shell,
        width,
        grow,
        optimal,
        this.mode === ScInputMode.SC_INPUT_NONE ? undefined : this.inputText,
      )
    )
      this.Changed();
  }
  /** Borrows native header operations at the active worksheet scale. @param width - Column or row axis. @returns Native header geometry. */
  private HeaderBar(width: boolean): ScColBar | ScRowBar {
    const factor = this.viewData.GetZoomedPixelsPerTwip();
    return width ? new ScColBar(this.viewShell, factor) : new ScRowBar(this.viewShell, factor);
  }
  /** Reads actual native pixel geometry during header tracking. @param width - Axis. @param index - Entry. @returns Pixels. */
  GetHeaderEntrySize(width: boolean, index: number): number {
    return this.HeaderBar(width).GetEntrySize(index);
  }
  /** Completes header tracking through native size/history owners;active edit views prohibit resizing. @param width - Axis. @param index - Entry. @param pixels - Native UInt16 pixel size. @returns Nothing. */
  SetHeaderEntrySize(width: boolean, index: number, pixels: number): void {
    if (this.mode !== ScInputMode.SC_INPUT_NONE) return;
    const old = this.Position();
    this.HeaderBar(width).SetEntrySize(index, pixels);
    this.SyncAfterResize(old);
  }
  /** Completes a negative header drag through the original hide-range operation. @param width - Axis. @param first - First entry. @param last - Last entry. @returns Nothing. */
  HideHeaderEntries(width: boolean, first: number, last: number): void {
    if (this.mode !== ScInputMode.SC_INPUT_NONE) return;
    const old = this.Position();
    this.HeaderBar(width).HideEntries(first, last);
    this.SyncAfterResize(old);
  }
  /** Native column visibility command over current marks. @param show - Requested visibility. @returns Nothing. */
  ShowColumns(show: boolean): void {
    if (!this.Commit()) return;
    const old = this.Position();
    new ScCellShell(this.viewShell).ShowColumns(show);
    this.SyncAfterResize(old);
  }
  /** Delegates native Clear to the active edit or worksheet shell. @returns Whether admitted. */
  ResetAttributes(): boolean {
    const edit = cellInput.GetEditSelection.call(this);
    if (edit) {
      if (!ResetEditAttributes(edit)) return false;
      this.Changed();
      return true;
    }
    if (!this.Commit()) return false;
    const changed = new ScCellShell(this.viewShell).ResetAttributes();
    this.Changed();
    return changed;
  }
  /** Queries the actual merged native wrap item. @returns Wrapped or mixed. */
  GetWrapTextState(): boolean | undefined {
    return new ScFormatShell(this.viewData, this.shell).GetWrapTextState();
  }
  /** Admits pending input before the source line-break command and publishes actual source state. @param request - Mapped native request. @returns Native operation admission. */
  ExecuteWrapText(request: SfxRequest): boolean {
    if (!this.Commit()) return false;
    const result = new ScFormatShell(this.viewData, this.shell).ExecuteWrapText(request);
    this.Changed();
    return result;
  }
  /** Reads the actual cell protection attribute. @returns Whether locked. */
  GetCellProtectionState(): boolean {
    return new ScFormatShell(this.viewData, this.shell).GetCellProtectionState();
  }
  /** Commits pending input and applies the original protection slot. @param request - Native request. @returns Whether applied. */
  ExecuteCellProtection(request: SfxRequest): boolean {
    if (!this.Commit()) return false;
    const changed = new ScFormatShell(this.viewData, this.shell).ExecuteCellProtection(request);
    this.Changed();
    return changed;
  }
  /** Selects unlocked cells through the actual marks owner. @returns Whether admitted. */
  SelectUnprotectedCells(): boolean {
    if (!this.Commit()) return false;
    new ScCellShell(this.viewShell).SelectUnprotectedCells();
    this.SyncSheetView();
    return true;
  }
  /** Reads actual selected cell alignment. @param axis - Native axis. @param excludeFiltered - Read the text toolbar state. @returns Original enum or mixed. */
  GetAlignment(
    axis: CalcAlignmentAxis,
    excludeFiltered = false,
  ): SvxCellHorJustify | SvxCellVerJustify | undefined {
    return new ScFormatShell(this.viewData, this.shell).GetAlignment(axis, excludeFiltered);
  }
  /** Commits native input before original explicit/toggle alignment application. @param axis - Native axis. @param value - Original enum. @param toggle - Toolbar radio-toggle path. @returns Changed. */
  SetAlignment(
    axis: CalcAlignmentAxis,
    value: SvxCellHorJustify | SvxCellVerJustify,
    toggle: boolean,
  ): boolean {
    if (!this.Commit()) return false;
    const changed = new ScFormatShell(this.viewData, this.shell).SetAlignment(axis, value, toggle);
    this.Changed();
    return changed;
  }
  /** Reads original selected diagonal attribute state. @param which - Native diagonal identity. @returns Original binding. */
  GetDiagonalState(which: 141 | 142): import("../../../sfx2/source/control/bindings").SfxSlotState {
    return new ScFormatShell(this.viewData, this.shell).GetDiagonalState(which);
  }
  /** Reads source border-style/color bindings. @param color - Color slot. @returns Native state. */
  GetFrameLineState(color: boolean): import("../../../sfx2/source/control/bindings").SfxSlotState {
    return new ScFormatShell(this.viewData, this.shell).GetFrameLineState(color);
  }
  /** Commits actual input before original border formatting. @param request - Typed native request. @returns Result. */
  ExecuteBorder(request: SfxRequest): boolean {
    if (!this.Commit()) return false;
    const result = new ScFormatShell(this.viewData, this.shell).ExecuteBorder(request);
    this.Changed();
    return result;
  }
  GetColor = character.GetColor;
  SetColor = character.SetColor;
  GetFontFamily = character.GetFontFamily;
  SetFontFamily = character.SetFontFamily;
  viewData: ScViewData;
  private viewShell: ScTabViewShell;
  private readonly detachShell: () => void;
  readonly inputHandler = new ScInputHandler();
  readonly inputWindow = new CalcInputWindow(this);
  readonly links = new CalcLinksWorkflow(this);
  /** Exposes the canonical native input mode. @returns Mode. */
  get mode(): ScInputMode {
    return this.inputHandler.GetMode();
  }
  protected pointerKind: CalcPointerKind | null = null;
  /** Routes actual pointer admission to native selection owners. @param position - Cell. @param extend - Shift. @param append - Ctrl/Cmd. @param kind - Surface. @returns Admitted. */
  StartPointer(
    position: ScAddress,
    extend = false,
    append = false,
    kind: CalcPointerKind = "cell",
  ): boolean {
    return pointerInput.StartPointer.call(this, position, extend, append, kind);
  }
  /** Tracks the admitted pointer endpoint. @param position - Cell. @returns Nothing. */ MovePointer(
    position: ScAddress,
  ): void {
    pointerInput.MovePointer.call(this, position);
  }
  /** Completes native pointer selection. @returns Closed pointer surface. */ EndPointer(): CalcPointerKind | null {
    return pointerInput.EndPointer.call(this);
  }
  inputSelection: readonly [number, number] = [0, 0];
  readonly scModule: ScModule;
  /** Stores an actual DOM edit selection without invalidating the controlled input. @param start - UTF16 start. @param end - UTF16 end. @returns Nothing. */
  SetInputSelection(start: number, end: number): void {
    if (start === this.inputSelection[0] && end === this.inputSelection[1]) return;
    this.inputSelection = [start, end];
    this.inputHandler.ReferenceSelectionChanged();
    if (this.inputHandler.IsInputMode()) this.Changed();
  }
  /** Routes pointer entry through native input/reference owners before ordinary Commit. @param position - Cell. @param extend - Extend reference. @param append - Append argument. @returns Consumed. */
  PointReference(position: ScAddress, extend = false, append = false): boolean {
    return referenceInput.PointReference.call(this, position, extend, append);
  }
  /** Updates the current native reference endpoint. @param position - Cell. @returns Nothing. */
  DragReference(position: ScAddress): void {
    referenceInput.DragReference.call(this, position);
  }
  /** Mirrors IsRefInputMode for grid navigation during typed formula entry. @returns Whether the editing origin must be preserved. */
  IsRefInputMode(): boolean {
    return this.mode === ScInputMode.SC_INPUT_TYPE && referenceInput.IsRefInputMode.call(this);
  }
  /** Moves the native reference endpoint without committing the edited cell. @param dx - Column movement. @param dy - Row movement. @param extend - Extend by block movement or directly to a Home/End endpoint. @param area - Jump to the next data boundary. @param mode - Resolved follow policy. @returns Nothing. */
  NavigateReference(
    dx: number,
    dy: number,
    extend: boolean | "endpoint",
    area = false,
    mode?: ScFollowMode,
  ): void {
    referenceInput.NavigateReference.call(this, dx, dy, extend, area, mode);
  }
  /** Borrows current reference geometry for grid painting. @returns Reference or null. */
  ReferenceRange(): ScRange | null {
    return referenceInput.ReferenceRange.call(this);
  }
  inputText = "";
  addressText: string;
  error = "";
  private readonly gridViewport = new CalcViewport();
  readonly zoom = new CalcZoomController(
    this,
    /** Maps measured browser pane dimensions to the native fit mode. @param type - Zoom type. @returns Grid dimensions. */
    (type) => this.gridViewport.GetZoomFitSize(this.viewData, type !== SvxZoomType.OPTIMAL),
  );
  private revision = 0;
  private commandStateRevision = 0;
  /** Borrows the measured browser projection. @returns Current grid viewport. */
  get viewport(): CalcGridViewport {
    return this.gridViewport.current;
  }
  private readonly listeners = new Set<() => void>();
  private anchor: ScAddress;
  /** Binds canonical model/view owners. @param shell - Active shell. @param appOptions - Host application preferences. @param viewOptions - Host layout profile. @param inputOptions - Host input profile. @param displayProfiles - Host display and color profiles. @returns Controller. */
  constructor(
    readonly shell: ScDocShell = new ScDocShell(),
    appOptions?: ScAppOptions,
    viewOptions?: ScViewCfg,
    inputOptions?: ScInputCfg,
    displayProfiles?: ScWorksheetDisplayProfiles,
  ) {
    this.scModule = new ScModule(
      /** Borrows input. @returns Handler. */ () => this.inputHandler,
      appOptions,
      viewOptions,
      inputOptions,
      displayProfiles,
    );
    shell.SetAppOptions(this.scModule.GetAppOptions());
    this.viewShell = new ScTabViewShell(shell, this.scModule);
    this.BindViewErrorMessage();
    this.viewData = this.viewShell.GetViewData();
    this.anchor = this.Position();
    this.addressText = PositionText.call(this);
    this.detachShell = shell.Subscribe(
      /** Rebinds only when the canonical model identity changes. @returns Nothing. */ () => {
        if (this.viewData.GetDocument() !== shell.GetDocument()) {
          this.links.Close();
          this.zoom.Close();
          this.viewShell.ResetBrushDocument();
          this.viewShell = new ScTabViewShell(shell, this.scModule);
          this.BindViewErrorMessage();
          this.viewData = this.viewShell.GetViewData();
          this.anchor = this.Position();
          this.inputHandler.SetMode(ScInputMode.SC_INPUT_NONE);
          this.inputHandler.ResetInputState();
          this.inputText = "";
          this.addressText = PositionText.call(this);
          this.error = "";
        }
        this.Changed();
      },
    );
  }
  /** Projects native ErrorMessage through the existing browser error UI and actual pointer lifetime. @returns Nothing. */
  private BindViewErrorMessage(): void {
    const report =
      /** Ends pointer tracking and shows the resolved operation error. @param message - Native resource. @returns Nothing. */ (
        message: string,
      ): void => {
        this.EndPointer();
        this.error = message;
        this.Changed();
      };
    this.viewShell.SetErrorMessageHandler(report);
    this.shell.SetErrorMessageHandler(report);
  }
  readonly GetSnapshot =
    /** Stable React external-store snapshot. @returns Revision. */ (): number => this.revision;
  /** Reads the command target revision without viewport-only changes. @returns Current command state revision. */
  GetCommandStateRevision(): number {
    return this.commandStateRevision;
  }
  readonly Subscribe =
    /** Subscribes a platform presenter. @param listener - Invalidation listener. @returns Cleanup. */ (
      listener: () => void,
    ): (() => void) => {
      this.listeners.add(listener);
      return /** Detaches the listener. @returns Whether removed. */ () =>
        this.listeners.delete(listener);
    };
  /** Publishes source/controller changes once per input operation. @param publishOrigin - Whether a scroll changed the view origin. @returns Nothing. */
  Changed(publishOrigin = false): void {
    this.commandStateRevision++;
    this.viewShell.UpdatePageBreakData();
    this.PublishView(publishOrigin);
  }
  /** Updates the browser projection without modifying the command target. @param publishOrigin - Whether to store the browser scroll origin. @returns Nothing. */
  private PublishView(publishOrigin = false): void {
    this.gridViewport.Update(this.viewData, publishOrigin);
    this.revision++;
    for (const listener of this.listeners) listener();
  }
  /** Reads current native cursor. @returns Independent coordinate value. */
  Position(): ScAddress {
    return new ScAddress(
      this.viewData.GetCurX(),
      this.viewData.GetCurY(),
      this.viewData.GetTabNumber(),
    );
  }
  /** Gets A1 cursor text for the bounded local address convention. @returns Name-box value. */
  Address(): string {
    let col = this.viewData.GetCurX() + 1,
      name = "";
    while (col > 0) {
      col--;
      name = String.fromCharCode(65 + (col % 26)) + name;
      col = Math.floor(col / 26);
    }
    return name + (this.viewData.GetCurY() + 1);
  }
  /** Reads source content for the formula/input line. @returns Editable input. */
  Input(): string {
    return this.mode === ScInputMode.SC_INPUT_NONE
      ? cellInputText(this.shell.GetDocument(), this.Position())
      : this.inputText;
  }
  /** Sets a canonical cursor/mark range. @param col - Requested column. @param row - Requested row. @param extend - Extend from anchor. @param mode - Relative travel retains merge coordinates. Address jumps clear them without forcing a same-cell notification. @returns Whether accepted. */
  Select(
    col: number,
    row: number,
    extend = false,
    mode: "relative" | "address" | "refresh" = "refresh",
  ): boolean {
    this.shell.EnsureOpen();
    const doc = this.shell.GetDocument();
    col = Math.max(0, Math.min(doc.MaxCol(), col));
    row = Math.max(0, Math.min(doc.MaxRow(), row));
    if (!this.Commit()) return false;
    if (!this.viewShell.CanSelectCell(col, row)) return false;
    if (mode !== "relative") this.viewData.ResetOldCursor();
    this.viewShell.DoneBlockMode();
    this.viewShell.GetFunctionSet().SetAnchorFlag(false);
    this.viewShell.GetHeaderFunctionSet().SetAnchorFlag(false);
    // A clamped MoveCursorRel leaves the Tab origin intact. SetCursor
    // publishes CursorPosChanged only for an actual move or forced refresh.
    this.viewShell.SetCursor(col, row, mode === "refresh");
    const pos = this.Position(),
      marks = this.viewData.GetMarkData();
    marks.ResetMark();
    if (extend)
      marks.SetMarkArea(
        new ScRange(this.anchor.Col(), this.anchor.Row(), pos.Tab(), col, row, pos.Tab()),
      );
    else this.anchor = pos;
    this.error = "";
    this.SelectionChanged();
    return true;
  }
  /** Applies the absolute screen target without repeating the relative hidden-cell search. @param column - Resolved column. @param row - Resolved row. @returns Whether the cell was accepted. */
  NavigateScreen(column: number, row: number): boolean {
    const data = this.viewData;
    const old: [number, number] = data.IsRefMode()
      ? [data.GetRefEndX(), data.GetRefEndY()]
      : [data.GetCurX(), data.GetCurY()];
    const reference = this.IsRefInputMode();
    if (reference) {
      if (
        !this.viewShell.CanSelectCell(column, row) ||
        !this.PointReference(new ScAddress(column, row, data.CurrentTabForData()), false, false)
      )
        return false;
    } else if (!this.Select(column, row, false, "relative")) return false;
    const scrolled = this.gridViewport.FollowCursor(data, old, [column, row], "line");
    if (!reference) data.SetRefStart(column, row, data.CurrentTabForData());
    if (scrolled) this.PublishView(true);
    return true;
  }
  /** Implements Navigator SetCurrentCell before opening a comment. @param position - Comment address. @returns Whether the destination is available. */
  NavigateToComment(position: ScAddress): boolean {
    if (!this.Commit()) return false;
    const origin = this.Position();
    const [col, row, tab] = position.GetVars();
    if (tab !== origin.Tab()) this.SelectTab(tab);
    if (this.viewData.GetTabNumber() !== tab) return false;
    // Navigator supplies FN_PARAM_1=false inside the selection. SetCursor
    // changes the active cell without replacing the block or its anchor.
    const [x, y] = this.viewData.GetDocument().SkipOverlapped(col, row, tab);
    if (this.viewData.GetMarkData().IsCellMarked(col, row)) {
      if (!this.viewShell.CanSelectCell(x, y)) return false;
      this.viewData.ResetOldCursor();
      this.viewShell.SetCursor(x, y);
      this.SelectionChanged();
    } else if (!this.Select(x, y)) return false;
    if (this.gridViewport.FollowAddress(this.viewData, origin)) this.PublishView(true);
    return true;
  }
  Navigate = Navigate;
  /** Platform indicator scoped to the current grid key. */
  private scrollLock = false;
  /** Reads the indicator during key dispatch. @returns Scroll Lock state. */
  IsScrollLocked(): boolean {
    return this.scrollLock;
  }
  /** Scopes an indicator to a synchronous key dispatch, including nested requests. @param active - Keyboard indicator. @param execute - Registered dispatcher call. @returns Nothing. */
  WithScrollLock(active: boolean, execute: () => void): void {
    const previous = this.scrollLock;
    this.scrollLock = active;
    try {
      execute();
    } finally {
      this.scrollLock = previous;
    }
  }
  /** Scrolls without moving the cursor or changing the selection. @param dx - Column offset. @param dy - Row offset. @returns Nothing. */
  ScrollByCells(dx: number, dy: number): void {
    if (this.gridViewport.ScrollByCells(this.viewData, dx, dy)) this.PublishView(true);
  }
  TraverseCursor = TraverseCursor;
  /** Measures the active native grid window. @returns Width and height in pixels. */
  GetCursorPaneSize(): ReturnType<CalcViewport["GetCursorPaneSize"]> {
    return this.gridViewport.GetCursorPaneSize(this.viewData);
  }
  /** Measures from the first row's leading edge for CursorEndOfScreen. @returns Height including the clipped part of that row. */
  GetCursorScreenHeight(): number {
    const top = !(this.viewData.GetActivePart() & 2);
    const offset =
      top && this.viewport.frozenRows
        ? 0
        : top && this.viewport.splitRows
          ? this.viewport.splitRows.displacement
          : this.viewport.rowOffset;
    return this.GetCursorPaneSize()[1] + offset;
  }
  /** Takes the physical scroll position requested by native cursor movement. @returns Pending scroll offsets. */
  TakePageScrollPosition(): ReturnType<CalcViewport["TakePageScrollPosition"]> {
    return this.gridViewport.TakePageScrollPosition();
  }
  /** Projects the current marks without moving the selection anchor or changing a name-box draft on unrelated updates. @returns Nothing. */
  SelectionChanged(): void {
    this.ChangeAddress(PositionText.call(this));
  }
  /** Sends one row/column/all selection to the actual mark owner. @param kind - Header identity. @param index - Coordinate. @param continued - Preserve marks for Ctrl-click on the corner. @returns Nothing. */
  Header(kind: "all" | "column" | "row", index: number, continued = false): void {
    if (kind === "all") {
      if (this.inputHandler.IsFormulaMode() || !this.Commit()) return;
      this.viewShell.SelectAll(continued);
      this.anchor = new ScAddress(0, 0, this.viewData.GetTabNumber());
      this.SelectionChanged();
      return;
    }
    this.StartPointer(
      new ScAddress(
        kind === "column" ? index : 0,
        kind === "row" ? index : 0,
        this.viewData.GetTabNumber(),
      ),
      false,
      false,
      kind,
    );
    this.EndPointer();
  }
  /** Admits pending input before original Deselect and projects InitOwnBlockMode's current-cell anchor without moving the cursor. @returns Whether admitted. */
  DeselectCells(): boolean {
    if (!this.Commit()) return false;
    const marks = this.viewData.GetMarkData(),
      marked = marks.IsMarked() || marks.IsMultiMarked();
    new ScCellShell(this.viewShell).Deselect();
    if (marked) {
      this.anchor = this.Position();
      this.SelectionChanged();
    }
    return true;
  }
  /** Admits actual input before source hidden-row/column selection subtraction. @param rows - Row command versus column command. @returns Whether admitted. */
  SelectVisibleCells(rows: boolean): boolean {
    if (!this.Commit()) return false;
    const shell = new ScCellShell(this.viewShell);
    if (rows) shell.SelectVisibleRows(this.viewData);
    else shell.SelectVisibleColumns(this.viewData);
    this.SelectionChanged();
    return true;
  }
  /** Selects text in the edit shell or connected cells in the worksheet shell. @param request - Source SelectAll request; omitted for SelectData. @returns Accepted. */
  SelectCells(request?: SfxRequest): boolean {
    if (request && this.inputHandler.IsInputMode()) {
      this.SetInputSelection(0, this.inputText.length);
      return true;
    }
    if (!this.Commit()) return false;
    if (request)
      new ScCellShell(this.viewShell).ExecuteSelectAll(
        request,
        this.viewData,
        this.scModule.GetInputOptions().values.SelectRangeBeforeAll,
      );
    else this.viewShell.MarkDataArea();
    const start = this.viewData.GetMarkData().GetMarkArea().aStart;
    this.anchor = new ScAddress(start.Col(), start.Row(), start.Tab());
    this.SelectionChanged();
    return true;
  }
  /** Projects the source array selection and retains the active cell. @returns Whether the command was admitted. */
  MarkMatrixFormula(): boolean {
    if (!this.Commit()) return false;
    if (this.viewShell.MarkMatrixFormula()) {
      this.anchor = new ScAddress(this.viewData.GetMarkData().GetMarkArea().aStart);
      this.SelectionChanged();
    }
    return true;
  }
  /** Executes original no-argument row selection after accepting the current input. @returns Whether selection was admitted. */
  MarkRows(): boolean {
    if (!this.Commit()) return false;
    this.viewShell.MarkRows();
    const start = this.viewData.GetMarkData().GetMarkArea().aStart;
    this.anchor = new ScAddress(start.Col(), start.Row(), start.Tab());
    this.SelectionChanged();
    return true;
  }
  /** Executes original no-argument column selection after accepting the current input. @returns Whether selection was admitted. */
  MarkColumns(): boolean {
    if (!this.Commit()) return false;
    this.viewShell.MarkColumns();
    const start = this.viewData.GetMarkData().GetMarkArea().aStart;
    this.anchor = new ScAddress(start.Col(), start.Row(), start.Tab());
    this.SelectionChanged();
    return true;
  }
  GetFontSize = character.GetFontSize;
  ChangeFontSize = character.ChangeFontSize;
  SetFontSize = character.SetFontSize;
  SetFontHeight = character.SetFontHeight;
  GetCharacterState = character.GetCharacterState;
  GetOverlineState = character.GetOverlineState;
  SetOverline = character.SetOverline;
  GetStrikeoutState = character.GetStrikeoutState;
  SetStrikeout = character.SetStrikeout;
  /** Reads native contour state. @returns Enabled or mixed. */
  GetOutlineState(): boolean | undefined {
    const edit = cellInput.GetEditSelection.call(this);
    return edit
      ? GetEditTextEffect(edit, EE_CHAR_OUTLINE)
      : new ScFormatShell(this.viewData, this.shell).GetOutlineState();
  }
  /** Routes the native contour action to the active shell. @param item - Worksheet native item. @returns Whether changed. */
  SetOutlineFont(item?: SvxContourItem): boolean {
    const edit = cellInput.GetEditSelection.call(this);
    if (!edit && !this.Commit()) return false;
    const changed = edit
      ? ToggleEditTextEffect(edit, EE_CHAR_OUTLINE)
      : new ScFormatShell(this.viewData, this.shell).SetOutlineFont(item);
    this.Changed();
    return changed;
  }
  /** Original shadow selection state. @returns Shadow or mixed. */
  GetShadowState(): boolean | undefined {
    const edit = cellInput.GetEditSelection.call(this);
    return edit
      ? GetEditTextEffect(edit, EE_CHAR_SHADOW)
      : new ScFormatShell(this.viewData, this.shell).GetShadowState();
  }
  /** Routes the native character shadow action to the active shell. @param item - Worksheet native item. @returns Admitted success. */
  SetShadowed(item?: SvxShadowedItem): boolean {
    const edit = cellInput.GetEditSelection.call(this);
    if (!edit && !this.Commit()) return false;
    const changed = edit
      ? ToggleEditTextEffect(edit, EE_CHAR_SHADOW)
      : new ScFormatShell(this.viewData, this.shell).SetShadowed(item);
    this.Changed();
    return changed;
  }
  /** Original relief state. @returns Enum or mixed. */
  GetReliefState(): number | undefined {
    return new ScFormatShell(this.viewData, this.shell).GetReliefState();
  }
  /** Commits input before original relief mutation. @param item - Native item. @returns Admitted success. */
  SetCharacterRelief(item: SvxCharReliefItem): boolean {
    if (!this.Commit()) return false;
    const changed = new ScFormatShell(this.viewData, this.shell).SetCharacterRelief(item);
    this.Changed();
    return changed;
  }
  GetUnderlineStyle = character.GetUnderlineStyle;
  SetUnderlineStyle = character.SetUnderlineStyle;
  SetCharacterFormat = character.SetCharacterFormat;
  /** Checks whether the browser can apply the native AutoSum operation to the copied selection. @returns The represented native action can execute. */
  CanAutoSum(): boolean {
    const marks = this.viewData.GetMarkData(),
      ranges = new ScRangeList(),
      doc = this.shell.GetDocument();
    if (marks.IsMarked() || marks.IsMultiMarked()) {
      marks.FillRangeListWithMarks(ranges, false);
      for (const range of ranges)
        if (
          doc.IsBlockEmpty(
            range.aStart.Col(),
            range.aStart.Row(),
            range.aEnd.Col(),
            range.aEnd.Row(),
            range.aStart.Tab(),
          )
        ) {
          const targets = new ScMarkData(marks);
          targets.MarkToSimple();
          return targets.IsMultiMarked() || !ScViewUtil.HasFiltered(targets.GetMarkArea(), doc);
        }
    }
    return true;
  }
  /** Runs original AutoSum and SetFuncString caret selection through real view/input owners. @param code - Selected aggregate opcode. @returns Native selection when an input-line draft was created. */
  AutoSum(code: OpCode = OpCode.ocSum): readonly [number, number] | undefined {
    this.error = "";
    try {
      const rangeFinder: [boolean] = [false],
        subtotal: [boolean] = [false],
        formula = this.viewShell.DoAutoSum(rangeFinder, subtotal, code);
      try {
        if (formula.isEmpty()) {
          this.addressText = PositionText.call(this);
          this.Changed();
          return undefined;
        }
        const value = text(formula),
          length = value.length,
          open = value.indexOf("(");
        this.StartInput(ScInputMode.SC_INPUT_TOP, value);
        if (rangeFinder[0] && open !== -1 && length > open)
          return [open + (subtotal[0] ? 3 : 1), length - 1];
        return [length - 1, length - 1];
      } finally {
        formula.dispose();
      }
    } catch (error) {
      this.error = error instanceof Error ? error.message : String(error);
      this.Changed();
      return undefined;
    }
  }
  /** Browser projection of original ScInputWindow::StartFormula over actual cell/input owners. @returns Native UTF16 selection endpoints after entering TOP mode. */
  StartFormula(): readonly [number, number] {
    let value = this.Input(),
      start = 1,
      end = 1;
    const length = value.length;
    switch (this.shell.GetDocument().GetCellType(this.Position())) {
      case CellType.CELLTYPE_VALUE:
        end = length + 1;
        value = "=" + value;
        break;
      case CellType.CELLTYPE_STRING:
      case CellType.CELLTYPE_EDIT:
        start = 0;
        end = length;
        break;
      case CellType.CELLTYPE_FORMULA:
        end = length;
        break;
      default:
        value = "=";
        break;
    }
    this.StartInput(ScInputMode.SC_INPUT_TOP, value);
    return [start, end];
  }
  StartInput = cellInput.StartInput;
  /** Executes native SID_SETINPUTMODE:TOP commits first;TABLE/TYPE toggle without losing the draft. @returns Whether accepted. */
  SetInputMode(): boolean {
    this.shell.EnsureOpen();
    if ((!this.inputHandler.IsInputMode() || this.inputHandler.IsTopMode()) && !this.Commit())
      return false;
    const starting = !this.inputHandler.IsInputMode();
    if (
      starting &&
      !this.viewShell.CheckCellInput(this.viewData.GetCurX(), this.viewData.GetCurY())
    )
      return false;
    this.inputText = this.Input();
    if (starting) {
      referenceInput.BindReferenceInput.call(this);
      this.inputHandler.UpdateAdjust();
      this.inputHandler.LoadEditText(this.shell.GetDocument(), this.Position(), this.inputText);
    }
    this.inputHandler.StartOrToggleEditMode();
    if (this.mode === ScInputMode.SC_INPUT_TABLE)
      this.inputSelection = [this.inputText.length, this.inputText.length];
    this.inputHandler.UpdateInputState(
      this.inputText,
      starting ? this.inputText.length > 0 : undefined,
    );
    this.error = "";
    this.Changed();
    return true;
  }
  ChangeInput = cellInput.ChangeInput;
  GetEscapementState = cellInput.GetEscapementState;
  SetEscapement = cellInput.SetEscapement;
  GetEditSelection = cellInput.GetEditSelection;
  ToggleUnicodeNotation = cellInput.ToggleUnicodeNotation;
  ToggleRelative = cellInput.ToggleRelative;
  CanTransliterateText = cellInput.CanTransliterateText;
  TransliterateText = cellInput.TransliterateText;
  /** Advances the worksheet shell's original mode even while an edit shell is present. @returns Whether applied. */
  RotateCase(): boolean {
    return cellInput.TransliterateWorksheet.call(this, this.rotateCase.getNextMode());
  }
  FormulaPreview = referenceInput.FormulaPreview;
  /** Cancels without changing cells/history. @returns Nothing. */
  Cancel(): void {
    this.inputHandler.SetMode(ScInputMode.SC_INPUT_NONE);
    this.inputHandler.ResetInputState();
    this.viewData.SetRefMode(false, ScRefType.SC_REFTYPE_NONE);
    this.inputText = "";
    this.error = "";
    this.Changed();
  }
  /** Commits actual input through the existing cell/history owners. @returns Accepted. */
  ReportDetectiveOverflow = cellInput.ReportDetectiveOverflow;
  Commit = cellInput.Commit;
  EnterString = cellInput.EnterString;
  /** Changes transient position text. @param value - Name-box draft. @returns Nothing. */
  ChangeAddress(value: string): void {
    this.addressText = value;
    this.Changed();
  }
  /** Dispatches a name-box address, name or new definition. @param report - Optional validation message owner. @returns Whether accepted. */
  GoToAddress(report?: (message: string) => void): boolean {
    return GoToAddress.call(this, report);
  }
  /** Source ScTabControl context admission and SwitchToPageId policy:already-selected keeps canonical active sheet/group;unselected selects only its target. @param tab - Real clicked/focused sheet. @returns Whether popup may open. */
  PrepareSheetContextMenu(tab?: number): boolean {
    if (this.inputHandler.IsFormulaMode()) return false;
    if (tab === undefined) return true;
    if (!this.shell.GetDocument().FetchTable(tab)) return false;
    if (this.viewData.GetMarkData().GetTableSelect(tab)) return true;
    if (!this.Commit()) return false;
    this.SelectTab(tab);
    return true;
  }
  /** Applies TabBar multi/range selection while keeping the current page as anchor. @param tab - Visible sheet. @param toggle - Toggle one non-current sheet. @param range - Replace marks on the clicked side. @returns Nothing. */
  ClickSheetTab(tab: number, toggle: boolean, range: boolean): void {
    if (!toggle && !range) {
      if (this.viewData.GetTabNumber() !== tab) this.SelectTab(tab);
      return;
    }
    const current = this.viewData.GetTabNumber(),
      doc = this.shell.GetDocument();
    if ((toggle && current === tab) || !doc.IsVisible(tab) || !this.Commit()) return;
    const marks = this.viewData.GetMarkData();
    if (toggle) marks.SelectTable(tab, !marks.GetTableSelect(tab));
    else {
      for (let index = 0; index < doc.GetTableCount(); index++) {
        if (!doc.IsVisible(index)) continue;
        if (index < current && tab <= current) marks.SelectTable(index, index >= tab);
        if (index > current && tab >= current) marks.SelectTable(index, index <= tab);
      }
    }
    this.Changed();
  }
  /** Switches actual tab/cursor/mark ownership. @param tab - Existing tab. @param extend - Toggle selected sheets. @returns Nothing. */
  SelectTab(tab: number, extend = false): void {
    if (!this.shell.GetDocument().FetchTable(tab) || !this.Commit()) return;
    this.viewShell.SetTabNo(tab, false, extend);
    this.SyncSheetView();
  }
  /** Borrows the active document's source view shell. @returns Current view shell. */
  GetViewShell(): ScTabViewShell {
    return this.viewShell;
  }
  /** Synchronizes the browser's position and command state after native sheet commands. @returns Nothing. */
  SyncSheetView(): void {
    this.anchor = this.Position();
    this.SelectionChanged();
  }
  /** Executes native adjacent-sheet navigation after accepting pending input. @param direction - Previous or next. @param extend - Extend the selected sheet group. @returns Nothing. */
  SelectNextTab(direction: number, extend = false): void {
    if (!this.Commit()) return;
    this.viewShell.SelectNextTab(direction, extend);
    this.SyncSheetView();
  }
  /** Selects all actual sheets through the source view owner. @returns Nothing. */
  SelectAllTables(): void {
    this.viewShell.SelectAllTables();
    this.Changed();
  }
  /** Deselects the group while retaining the active sheet. @returns Nothing. */
  DeselectAllTables(): void {
    this.viewShell.DeselectAllTables();
    this.Changed();
  }
  /** Queries original tab-group state for the native deselection slot. @returns Multiple selected. */
  HasMultipleSelectedTables(): boolean {
    return this.viewData.GetMarkData().GetSelectCount() > 1;
  }
  /** Implements the plus button with the native generated-name insertion. @returns Nothing. */
  InsertSheet(): void {
    const doc = this.shell.GetDocument();
    if (doc.IsDocProtected() || !this.Commit()) return;
    if (this.viewShell.AppendTable(CreateValidTabName(doc))) this.SyncSheetView();
  }
  /** Reads the comment of the next history action. @param redo - Read the redo stack. @returns Active action description. */
  GetHistoryComment(redo: boolean): string | undefined {
    const manager = this.shell.GetUndoManager();
    return (redo ? manager.GetRedoAction() : manager.GetUndoAction())?.GetComment();
  }
  /** Queries actual action availability. @returns Can undo. */
  CanUndo(): boolean {
    return (
      this.mode === ScInputMode.SC_INPUT_NONE &&
      this.shell.GetUndoManager().GetUndoActionCount() > 0
    );
  }
  /** Queries actual redo availability. @returns Can redo. */
  CanRedo(): boolean {
    return (
      this.mode === ScInputMode.SC_INPUT_NONE &&
      this.shell.GetUndoManager().GetRedoActionCount() > 0
    );
  }
  /** Applies real shared Undo and returns the cursor to an edited cell when applicable. @returns Changed. */
  Undo(): boolean {
    return History.call(this, false);
  }
  /** Applies real shared Redo. @returns Changed. */
  Redo(): boolean {
    return History.call(this, true);
  }
  /** Commits pending input before changing the real pane layout. @param command - Source pane command. @param request - Optional typed index and completion. @returns Nothing. */
  ExecutePaneCommand(command: ScPaneCommand, request: SfxRequest): void {
    if (!this.Commit()) {
      request.Ignore();
      return;
    }
    this.viewShell.ExecutePaneCommand(
      command,
      this.gridViewport.SplitDevice(this.viewData),
      request,
    );
    this.Changed();
  }
  /** Repositions the DOM track from the adopted native sheet. @param width - Client width. @param height - Client height. @returns Browser scroll position and whether an origin was stored. */
  RestoreScrollPosition(width: number, height: number) {
    return this.gridViewport.Restore(this.viewData, width, height);
  }
  /** Measures an attached or resized grid without publishing it as a user scroll. @param left - Horizontal pixels. @param top - Vertical pixels. @param width - Client width. @param height - Client height. @returns Nothing. */
  MeasureViewport(left: number, top: number, width: number, height: number): void {
    this.gridViewport.Measure(left, top, width, height);
    if (this.zoom.RefreshFittedZoom()) this.Changed();
    else this.PublishView();
  }
  /** Routes wheel input to the relevant paired pane axes. @param left - Actual DOM horizontal offset. @param top - Actual DOM vertical offset. @param width - Client width. @param height - Client height. @param dx - Horizontal wheel delta. @param dy - Vertical wheel delta. @param leadingX - Pointer lies in the normal left band. @param leadingY - Pointer lies in the normal top band. @returns New trailing DOM offsets. */
  ScrollPaneWheel(
    left: number,
    top: number,
    width: number,
    height: number,
    dx: number,
    dy: number,
    leadingX: boolean,
    leadingY: boolean,
  ) {
    this.gridViewport.ScrollLeading(leadingX ? dx : 0, leadingY ? dy : 0);
    const offsets = this.gridViewport.WheelTrailing(
      this.viewData,
      left,
      top,
      width,
      height,
      leadingX ? 0 : dx,
      leadingY ? 0 : dy,
    );
    this.gridViewport.Measure(offsets.left, offsets.top, width, height);
    this.PublishView(true);
    return offsets;
  }
  /** Scrolls the normal left and top axes by native logical pixels. @param dx - Left pane delta. @param dy - Top pane delta. @returns Nothing. */
  ScrollLeading(dx: number, dy: number): void {
    if (!dx && !dy) return;
    this.gridViewport.ScrollLeading(dx, dy);
    this.PublishView(true);
  }
  /** Publishes actual browser scrolling to the active view. @param left - Horizontal pixels. @param top - Vertical pixels. @param width - Client width. @param height - Client height. @returns Nothing. */
  Scroll(left: number, top: number, width: number, height: number): void {
    this.PublishView(this.gridViewport.Measure(left, top, width, height));
  }
  /** Projects a native column onto the browser scrollbar. @param column - First visible column. @param clientWidth - Measured width. @returns Physical offset. */
  ScrollLeftForColumn(column: number, clientWidth: number): number {
    return this.gridViewport.LeftForColumn(this.viewData, column, clientWidth);
  }
  /** Projects a native row onto the browser scrollbar. @param row - First visible row. @param clientHeight - Measured height. @returns Physical offset. */
  ScrollTopForRow(row: number, clientHeight: number): number {
    return this.gridViewport.TopForRow(this.viewData, row, clientHeight);
  }
  /** Releases shell/frame subscriber resources on workspace closure. @returns Nothing. */
  Close(): void {
    this.zoom.Close();
    this.viewShell.ResetBrushDocument();
    this.links.Close();
    this.inputHandler.ResetInputState();
    this.shell.SetErrorMessageHandler();
    this.detachShell();
    this.listeners.clear();
    this.shell.Close();
  }
}
