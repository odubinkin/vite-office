/** @fileoverview Production Calc workbench over canonical model/view/input owners,shared Sfx controls and Writer visual resources. */
import { isInputMethodKey } from "../../../vcl/browser/input-method";
import { useCalcGridTracking } from "./use-calc-grid-tracking";
import { useBrowserSaveShortcut } from "../../../framework/browser/presentation/use-command-shortcuts";
import type { ScTable } from "../../inc/table";
import { ColorConfigEntry } from "../../../svtools/source/config/colorcfg";
import { ScEnterMode, ScInputMode } from "../../inc/global";
import {
  useState,
  useCallback,
  useLayoutEffect,
  useMemo,
  useRef,
  useSyncExternalStore,
} from "react";
import type { KeyboardEvent, SyntheticEvent } from "react";
import { CalcViewController } from "../controller/calc-view-controller";
import { ViewOption } from "../../inc/viewopti";
import { calcWorkbenchGrid } from "./calc-workbench-grid";
import { overlayRangeFinderText, rangeFinderTextRuns } from "../editor/calc-range-finder-text";
import { inputTextRuns } from "../editor/cell-text-runs";
import {
  focusCellInput,
  cellEditOffsetAtPoint,
  InsertCalcInputParagraph,
  handleCellLineBoundary,
  isCalcInputModifier,
  handleCellWordKey,
  focusCellFormattingTarget,
  readSelection,
  setCellInputSelection,
  HandleAutoInputKey,
  HandleCalcInputAction,
} from "./cell-input-selection";
import { cellPresentation } from "../editor/cell-input";
import {
  CommandPopupMenu,
  type CommandPopupMenuProps,
} from "../../../framework/browser/presentation/CommandPopupMenu";
import { calcSheetTabItems } from "../../uiconfig/scalc/popupmenu/sheettab";
import { getCalcPopupCommandResource } from "../../uiconfig/scalc/menubar/menubar";
import { CalcSheetDock } from "./CalcSheetDock";
import { CalcFormattingToolbar } from "./CalcFormattingToolbar";
import { ScGridWindow } from "./ScGridWindow";
import { calcGridScrollX } from "./calc-grid-axis";
import { revealCell } from "./calc-reveal-cell";
import type { ScSplitPos } from "../../source/ui/inc/viewdata";
import { ScInputWindow, type CalcInputAction } from "./ScInputWindow";
import { ScPosWnd } from "./ScPosWnd";
import { ScTabControl } from "./ScTabControl";
import type { SfxViewFrame } from "../../../sfx2/source/view/viewfrm";
import { OfficeWorkspaceHeader } from "../../../framework/browser/presentation/OfficeWorkspaceHeader";
import { CalcStandardToolbar } from "./CalcStandardToolbar";
import type { CalcFileWorkflows } from "../workflows/calc-file-workflows";
import { getCalcAuditCell } from "../controller/calc-audit-mode";
import { CalcCellContextMenu } from "./CalcCellContextMenu";
import { ScWarningDlg } from "./ScWarningDlg";
import { ScInputValidationAlert } from "./ScInputValidationAlert";
import { CalcSheetDialogs } from "./CalcSheetDialogs";
import {
  FindCalcEditShortcut,
  FindCalcGridShortcut,
  HandleCalcGridEscape,
  HandleKeepSelectionKey,
  getCalcWorkspaceEventHandlers,
  resolveCalcCommandArguments,
  useCalcCommandSource,
} from "./calc-workbench-keys";
import { useCalcDialog, useCalcReferenceDialogs, useCalcSecondaryDialogs } from "./use-calc-dialog";
import type { ScPrintReferenceInput, ScReferenceSelection } from "./ScPrintAreasDlg";
import type { CalcSheetWorkflows } from "../workflows/calc-sheet-workflows";
import { CalcDocumentPropertiesDialog } from "./CalcDocumentPropertiesDialog";
import { ScZoomDlg } from "./ScZoomDlg";
import { CalcStatusBar } from "./CalcStatusBar";
import { CalcFileDialog } from "./CalcFileDialog";
import { CommandMenuBar } from "../../../framework/browser/presentation/CommandMenuBar";
import { selectAvailableMenuItems } from "../../../framework/browser/presentation/available-menu-items";
import { calcMenus, getCalcCommandResource } from "../../uiconfig/scalc/menubar/menubar";
import { ScAddress, MAXTAB } from "../../inc/address";
/** Production document/view and its shared Sfx frame. */
export interface CalcWorkbenchProps {
  readonly sheetWorkflows: CalcSheetWorkflows;
  readonly fileWorkflows: CalcFileWorkflows;
  readonly controller: CalcViewController;
  readonly frame: SfxViewFrame<CalcViewController>;
}
/** Renders one mounted Calc editing session. @param props - Canonical owners. @returns Workspace. */
export function CalcWorkbench({
  controller,
  frame,
  fileWorkflows,
  sheetWorkflows,
}: CalcWorkbenchProps): React.JSX.Element {
  useSyncExternalStore(controller.Subscribe, controller.GetSnapshot, controller.GetSnapshot);
  const dialog = useCalcDialog(fileWorkflows.dialogs);
  const documentProperties = useCalcDialog(fileWorkflows.documentProperties.dialogs);
  const sheetDialog = useCalcDialog(sheetWorkflows.dialogs);
  const tabDialog = useCalcDialog(sheetWorkflows.tabDialogs);
  const widthDialog = useCalcDialog(sheetWorkflows.metricDialogs);
  const headerFooterDialog = useCalcDialog(sheetWorkflows.pageStyles.headerFooterDialogs);
  const cellFormat = useCalcDialog(sheetWorkflows.cellFormat.dialogs);
  const sortWarning = useCalcDialog(sheetWorkflows.quickSort.dialogs);
  const secondaryModal = useCalcSecondaryDialogs(sheetWorkflows);
  const pageStyleDialog = useCalcDialog(sheetWorkflows.pageStyles.pageStyleDialogs);
  const clearContentsDialog = useCalcDialog(sheetWorkflows.clearContents.dialogs);
  const mergeDialog = useCalcDialog(sheetWorkflows.merge.dialogs);
  const protectionDialog = useCalcDialog(sheetWorkflows.protection.dialogs);
  const {
    printDialog,
    condEditor,
    nameDialog,
    nameManager,
    databaseDialog,
    labelRanges,
    consolidation,
    tableOperation,
    goalSeek,
    goalSeekQuestion,
    statisticsDialogs,
    changeDialog,
    validity,
    filterDialog,
    functionDialog,
    referenceDialog,
  } = useCalcReferenceDialogs(sheetWorkflows);
  const conditionalModal = useCalcDialog(sheetWorkflows.conditionals.dialogs);
  const createNames = useCalcDialog(sheetWorkflows.createNamesDialogs);
  const namePaste = useCalcDialog(sheetWorkflows.namePasteDialogs);
  const optionsDialog = useCalcDialog(sheetWorkflows.options.dialogs);
  const zoomDialog = useCalcDialog(controller.zoom.dialogs);
  const pasteText = useCalcDialog(sheetWorkflows.clipboard.dialogs);
  const validityAlert = useCalcDialog(controller.inputHandler.validityAlerts);
  const printInput = useRef<ScPrintReferenceInput>(null);
  const whatIfReferenceOpen = Boolean(goalSeek || tableOperation);
  const [referenceSelection, setReferenceSelection] = useState<ScReferenceSelection>();
  const referenceOpen = referenceDialog !== undefined;
  const referencePicking =
    referenceOpen &&
    (referenceSelection?.owner !== referenceDialog || referenceSelection?.picking !== false);
  useBrowserSaveShortcut({
    isActive: true,
    autosave: fileWorkflows,
    onError:
      /** Records failed immediate primary saves on the actual medium. @param error - Storage or input failure. @returns Nothing. */ (
        error,
      ) =>
        controller.shell.SetMediumOperation(
          "save",
          "failed",
          controller.shell.GetContentGeneration(),
          error instanceof Error ? error.message : String(error),
        ),
  });
  const [positionError, setPositionError] = useState<string>();
  const [sheetPopup, setSheetPopup] = useState<CommandPopupMenuProps["position"]>();
  const closeSheetPopup = useCallback(
    /** Releases the shared popup owner. @returns Nothing. */ () => setSheetPopup(undefined),
    [],
  );
  const modal =
    useCalcDialog(sheetWorkflows.autoFilter.dialogs) !== undefined ||
    dialog !== undefined ||
    documentProperties !== undefined ||
    sheetDialog !== undefined ||
    widthDialog !== undefined ||
    tabDialog !== undefined ||
    Boolean(cellFormat ?? secondaryModal) ||
    pageStyleDialog !== undefined ||
    headerFooterDialog !== undefined ||
    conditionalModal !== undefined ||
    namePaste !== undefined ||
    createNames !== undefined ||
    optionsDialog !== undefined ||
    zoomDialog !== undefined ||
    goalSeekQuestion !== undefined ||
    mergeDialog !== undefined ||
    clearContentsDialog !== undefined ||
    databaseDialog?.request.kind === "select" ||
    protectionDialog !== undefined ||
    pasteText !== undefined ||
    positionError !== undefined ||
    validityAlert !== undefined;
  const root = useRef<HTMLElement>(null),
    previousModal = useRef(modal || referenceOpen),
    preserveInputFocus = useRef(false),
    editPoint = useRef<readonly [number, number] | null>(null),
    headerReveal = useRef<"row" | "column" | undefined>(undefined),
    preserveViewport = useRef(false);
  const view = controller.viewData,
    doc = controller.shell.GetDocument();
  const showSheetTabs = view.GetOptions().GetOption(ViewOption.TABCONTROLS);
  if ((modal || referenceOpen || !showSheetTabs) && sheetPopup !== undefined)
    setSheetPopup(undefined);
  const paneLayoutRevision = view.GetPaneLayoutRevision();
  const zoomRevision = view.GetZoomRevision();
  const gridInteractions = calcWorkbenchGrid(controller, frame.GetDispatcher());
  const cursorColumn = view.GetCurX(),
    cursorRow = view.GetCurY(),
    activeTab = view.GetTabNumber(),
    inputMode = controller.mode,
    inputFocusRevision = controller.inputWindow.GetFocusRevision();
  const [selectionStart, selectionEnd] = controller.inputSelection;
  const referenceRuns = rangeFinderTextRuns(
    gridInteractions.rangeFinder?.list,
    controller.inputText,
  );
  const editRuns = overlayRangeFinderText(
    inputTextRuns(controller.inputHandler.GetEditEngine(), doc),
    referenceRuns,
  );
  const sheetRtl = doc.IsLayoutRTL(activeTab);
  const cursorRowHeight = (doc.FetchTable(activeTab) as ScTable).GetRowHeight(cursorRow);
  const source = useCalcCommandSource(frame);
  const menus = useMemo(
    /** Resolves the connected Calc menus once per frame. @returns Nonempty menu roots. */
    () =>
      calcMenus.flatMap(
        /** Removes menu roots with no registered actions. @param menu - Original menu. @returns Visible root or empty array. */
        (menu) => {
          const items = selectAvailableMenuItems(menu.items, source);
          return items.length === 0 ? [] : [{ ...menu, items }];
        },
      ),
    [source],
  );
  const sheetMenuItems = useMemo(
    /** Resolves the connected sheet actions once per frame. @returns Sheet context menu items. */
    () => selectAvailableMenuItems(calcSheetTabItems, source),
    [source],
  );
  /** Borrows the component's own grid DOM client. @returns Grid. */
  function grid(): HTMLDivElement {
    return (root.current as HTMLElement).querySelector('[role="grid"]') as HTMLDivElement;
  }
  /** Returns toolbar focus to the current cell editor, formula line or grid. @returns Nothing. */
  function focusToolbarClient(): void {
    focusCellFormattingTarget(root.current, controller.mode, controller.inputSelection);
  }
  /** Returns focus to the owning document client. @returns Nothing. */
  function focusGrid(): void {
    grid().focus();
  }
  useLayoutEffect(
    /** Restores the document client only after React removes the modal and its background inert attribute. @returns Nothing. */ () => {
      const restore = previousModal.current && !modal && !referenceOpen;
      previousModal.current = modal || referenceOpen;
      if (restore)
        focusCellFormattingTarget(root.current, controller.mode, controller.inputSelection);
    },
    [controller, modal, referenceOpen],
  );
  useLayoutEffect(
    /** Projects native selection requests after controlled text renders. Actual browser focus owns its initial caret/selection,as ScTextWnd GetFocus delegates to the edit view without moving it. @returns Nothing. */ () => {
      const preserveBrowserSelection = preserveInputFocus.current;
      preserveInputFocus.current = false;
      const point = editPoint.current;
      editPoint.current = null;
      if (controller.mode !== ScInputMode.SC_INPUT_NONE && !preserveBrowserSelection) {
        focusCellInput(
          root.current,
          controller.mode === ScInputMode.SC_INPUT_TOP,
          controller.inputSelection,
        );
        if (point && controller.mode === ScInputMode.SC_INPUT_TABLE) {
          const editor = root.current?.ownerDocument.activeElement;
          if (editor instanceof HTMLElement && root.current?.contains(editor)) {
            const offset = cellEditOffsetAtPoint(editor, ...point);
            if (offset !== undefined) controller.SetInputSelection(offset, offset);
          }
        }
      }
    },
    [controller, selectionStart, selectionEnd, controller.inputText, inputMode, inputFocusRevision],
  );
  useLayoutEffect(
    /** Restores the first visible cells when a sheet or document is attached. @returns Nothing. */ () => {
      const client = grid();
      const saved = controller.RestoreScrollPosition(client.clientWidth, client.clientHeight);
      preserveViewport.current = saved.stored;
      client.scrollLeft = calcGridScrollX(client, saved.left);
      client.scrollTop = saved.top;
      if (client.clientHeight > 0)
        controller.MeasureViewport(
          calcGridScrollX(client, client.scrollLeft),
          client.scrollTop,
          client.clientWidth,
          client.clientHeight,
        );
    },
    [controller, doc, activeTab, paneLayoutRevision, sheetRtl, zoomRevision],
  );
  useCalcGridTracking(root, controller);
  useLayoutEffect(
    /** Reveals source cursor movement in the owning grid part. @returns Nothing. */ () => {
      const kind = headerReveal.current ?? "cell";
      headerReveal.current = undefined;
      if (preserveViewport.current) {
        preserveViewport.current = false;
        return;
      }
      const viewport = controller.viewport,
        active = view.GetActivePart();
      const right =
        viewport.frozenColumns && kind !== "row"
          ? Number(cursorColumn > viewport.frozenColumns.last)
          : active & 1;
      const bottom =
        viewport.frozenRows && kind !== "column"
          ? cursorRow > viewport.frozenRows.last
            ? 2
            : 0
          : active & 2;
      view.SetActivePart((right | bottom) as ScSplitPos);
      revealCell(root.current, controller, cursorColumn, cursorRow, kind);
    },
    [controller, view, cursorColumn, cursorRow, inputMode, cursorRowHeight, paneLayoutRevision],
  );
  /** Leaves scrolling to ScGridWindow during header tracking. @param update - Header press or motion. @returns Nothing. */
  function trackHeader(update: () => void): void {
    const previous = controller.Position();
    const mode = controller.mode;
    update();
    // SetCursorAtPoint only aligns outside the client. The first visible cell
    // on the other axis can be partially clipped and must stay that way.
    if (mode !== controller.mode || !previous.equals(controller.Position()))
      preserveViewport.current = true;
  }
  /** Projects original input-handler Command selected-reference collapse before DOM paste or IME starts. @param event - Actual editor command. @returns Nothing. */
  function inputCommand(event: SyntheticEvent<HTMLElement>): void {
    if (controller.inputHandler.IsReferenceSelection()) {
      controller.inputHandler.PrepareReferenceInput();
      setCellInputSelection(event.currentTarget, controller.inputSelection);
    }
  }
  /** Handles the grid and input branches of ScTabViewShell::KeyInput. @param event - Key event. @returns Whether consumed. */
  function sizeKey(event: KeyboardEvent<HTMLElement>): boolean {
    if (!event.altKey || event.ctrlKey || event.metaKey || !event.key.startsWith("Arrow"))
      return false;
    event.preventDefault();
    controller.ModifyCellSize(
      event.key === "ArrowRight" || event.key === "ArrowLeft",
      event.key === "ArrowRight" || event.key === "ArrowDown",
      event.shiftKey,
    );
    return true;
  }
  /** Exposes the browser key indicator only during synchronous cursor dispatch. @param command - Resolved shortcut. @param scrollLock - Platform indicator. @returns Nothing. */
  function dispatchGridKey(command: string, scrollLock: boolean): void {
    controller.WithScrollLock(
      scrollLock,
      /** Runs the registered grid command. @returns Nothing. */ () => {
        frame.GetDispatcher().Execute(command);
      },
    );
  }
  /** Routes one input key while retaining IME ownership until composition completes. @param event - Input key. @returns Nothing. */
  function inputKey(event: KeyboardEvent<HTMLElement>): void {
    if (isInputMethodKey(event.nativeEvent) || isCalcInputModifier(event.key)) return;
    if (sizeKey(event)) return;
    if (HandleAutoInputKey(controller, event) || InsertCalcInputParagraph(controller, event))
      return;
    const shortcut = FindCalcEditShortcut(event, frame);
    if (shortcut) {
      event.preventDefault();
      const selection = readSelection(event.currentTarget);
      if (selection) controller.SetInputSelection(...selection);
      frame.GetDispatcher().Execute(shortcut);
      return;
    }
    if (
      controller.mode === ScInputMode.SC_INPUT_TYPE &&
      (event.key.startsWith("Arrow") || ["PageUp", "PageDown", "Home", "End"].includes(event.key))
    ) {
      const command = FindCalcGridShortcut(event, frame, true);
      if (command) {
        event.preventDefault();
        const scrollLock = event.getModifierState("ScrollLock");
        if (controller.IsRefInputMode()) {
          dispatchGridKey(command, scrollLock);
        } else {
          controller.Commit(
            /** Dispatches the original movement after the typed value is accepted. @returns Nothing. */ () => {
              dispatchGridKey(command, scrollLock);
              focusGrid();
            },
          );
        }
        return;
      }
    }
    if (event.key !== "Escape" && !event.ctrlKey && !event.metaKey && !event.altKey)
      inputCommand(event);
    if (handleCellWordKey(controller, event) || handleCellLineBoundary(controller, event)) return;
    if (event.key === "Escape") {
      event.preventDefault();
      controller.Cancel();
      focusGrid();
    }
    if (
      event.key === "Enter" &&
      !(event.shiftKey || event.ctrlKey || event.metaKey || event.altKey) &&
      controller.inputHandler.PasteManualTip()
    ) {
      event.preventDefault();
      controller.SyncSheetView();
      return;
    }
    if (event.key === "Tab" && (event.ctrlKey || event.metaKey || event.altKey)) return;
    if (event.key === "Enter" || event.key === "Tab") {
      event.preventDefault();
      const matrix = event.key === "Enter" && event.shiftKey && (event.ctrlKey || event.metaKey);
      const block = event.key === "Enter" && event.altKey;
      // ScTabViewShell handles typed block entry without travel. In-place
      // ScInputHandler entry also performs MoveCursorEnter after the paste.
      const command =
        block && !matrix && !controller.inputHandler.IsEditMode()
          ? undefined
          : matrix || block
            ? event.shiftKey && !matrix
              ? ".uno:JumpToPreviousCell"
              : ".uno:JumpToNextCell"
            : FindCalcGridShortcut(event, frame);
      controller.Commit(
        /** Continues native Enter or Tab movement after the input decision. @returns Nothing. */ () => {
          if (command) frame.GetDispatcher().Execute(command);
          focusGrid();
        },
        matrix ? ScEnterMode.MATRIX : block ? ScEnterMode.BLOCK : ScEnterMode.NORMAL,
      );
    }
  }
  /** Routes document keys to native-shaped input/view operations or the shared dispatcher. @param event - Grid key. @returns Nothing. */
  function key(event: KeyboardEvent<HTMLDivElement>): void {
    if (referenceOpen) return;
    if (event.defaultPrevented || isInputMethodKey(event.nativeEvent)) return;
    if (HandleCalcGridEscape(event, controller, sheetWorkflows.clipboard)) return;
    if (HandleKeepSelectionKey(event, frame, dispatchGridKey)) return;
    if (event.key === "Enter" && sheetWorkflows.clipboard.TryPasteOnEnter()) {
      event.preventDefault();
      return;
    }
    if (
      event.key === "Enter" &&
      !event.ctrlKey &&
      !event.metaKey &&
      !event.altKey &&
      controller.mode === ScInputMode.SC_INPUT_NONE &&
      controller.scModule.GetInputOptions().GetEnterEdit()
    ) {
      event.preventDefault();
      controller.StartInput(ScInputMode.SC_INPUT_TABLE);
      return;
    }
    if (
      ["Backspace", "Delete", "Home", "End", "PageUp", "PageDown", "Tab", "Enter"].includes(
        event.key,
      ) ||
      event.key.startsWith("Arrow")
    ) {
      const command = FindCalcGridShortcut(event, frame);
      if (command) {
        event.preventDefault();
        dispatchGridKey(command, event.getModifierState("ScrollLock"));
        return;
      }
    }
    // TabKeyInput checks registered grid accelerators (including DataSelect) before Alt sizing.
    if (sizeKey(event)) return;
    if ((event.key === " " || event.code === "Space") && !event.metaKey) {
      const rowSelection = event.shiftKey && !event.ctrlKey && !event.altKey;
      const columnSelection =
        !event.shiftKey &&
        (/Mac/.test(navigator.platform)
          ? event.altKey && !event.ctrlKey
          : event.ctrlKey && !event.altKey);
      const allSelection =
        event.shiftKey &&
        (/Mac/.test(navigator.platform)
          ? event.altKey && !event.ctrlKey
          : event.ctrlKey && !event.altKey);
      if (rowSelection || columnSelection || allSelection) {
        event.preventDefault();
        frame
          .GetDispatcher()
          .Execute(
            allSelection ? ".uno:SelectAll" : rowSelection ? ".uno:SelectRow" : ".uno:SelectColumn",
          );
        return;
      }
    }
    if (!event.ctrlKey && !event.metaKey && !event.altKey && event.key.length === 1) {
      event.preventDefault();
      controller.StartInput(ScInputMode.SC_INPUT_TYPE, event.key, true);
    }
  }
  return (
    <section
      {...getCalcWorkspaceEventHandlers(
        frame,
        source,
        sheetWorkflows.clipboard,
        modal || referenceOpen,
      )}
      ref={root}
      onBlurCapture={
        /** Capture the active edit view selection before the queued selectionchange loses its active editor. @param event - Departing edit view. @returns Nothing. */
        (event) => {
          const editor = event.target;
          if (
            !editor.matches(
              ":is(input, textarea, [contenteditable])[data-office-retain-editor-focus]",
            ) ||
            editor.dataset.calcComposing ||
            !controller.inputHandler.IsInputMode()
          )
            return;
          const top = editor instanceof HTMLTextAreaElement;
          if (top !== controller.inputHandler.IsTopMode()) return;
          const text =
            top || editor instanceof HTMLInputElement ? editor.value : editor.textContent;
          if (text !== controller.Input()) return;
          const range = readSelection(editor, true);
          if (
            !range ||
            (range[0] === controller.inputSelection[0] && range[1] === controller.inputSelection[1])
          )
            return;
          preserveInputFocus.current = true;
          controller.SetInputSelection(...range);
        }
      }
      aria-label="Calc workspace"
      className="flex h-dvh w-full min-h-0 min-w-0 flex-col overflow-hidden bg-slate-100"
    >
      <div className="contents" inert={modal}>
        <div className="contents" inert={referenceOpen}>
          <OfficeWorkspaceHeader
            focusDocument={
              /** Honor SID_CANCEL only for toolbar Escape. @param reason - Focus transfer. @returns Nothing. */
              (reason) => {
                if (reason === "escape") controller.CancelFormatPaintbrush();
                focusToolbarClient();
              }
            }
            documentTitle={controller.shell.GetTitle()}
            onDocumentTitleChange={
              /** Renames the actual shell through Writer-compatible title editing. @param title - Accepted name. @returns Nothing. */ (
                title,
              ) => {
                controller.shell.Rename(title);
              }
            }
            titleLabel="Document title"
            editTitleLabel="Edit document title"
            subtitle="Calc · browser workbench"
            standardToolbarLabel="Calc standard toolbar"
            formattingToolbarLabel="Calc formatting toolbar"
            menuBar={
              <CommandMenuBar
                ariaLabel="Calc menu"
                commandSource={source}
                focusDocument={focusGrid}
                getCommandResource={getCalcCommandResource}
                idPrefix="calc-menu"
                isInputEnabled={!modal}
                menus={menus}
                resolveArguments={
                  /** Sends the new checked state as the native status visibility argument. @param id - Menu command. @returns Native argument. */
                  (id) =>
                    id === ".uno:StatusBarVisible"
                      ? !frame.GetDispatcher().QueryState(id).checked
                      : resolveCalcCommandArguments()
                }
              />
            }
            formattingToolbar={
              <CalcFormattingToolbar
                focusDocument={focusToolbarClient}
                objectShell={controller.shell}
                commandSource={source}
                resolveArguments={resolveCalcCommandArguments}
              />
            }
            toolbar={
              <CalcStandardToolbar
                commandSource={source}
                resolveArguments={resolveCalcCommandArguments}
              />
            }
          />
          <ScInputWindow
            commandSource={source}
            inputWindow={controller.inputWindow}
            lines={view.GetFormulaBarLines()}
            positionBox={
              <ScPosWnd
                reportError={setPositionError}
                controller={controller}
                commandSource={source}
                releaseFocus={
                  /** Returns to the active input row or worksheet as in ScPosWnd. @returns Nothing. */ () => {
                    if (
                      controller.inputHandler.IsTopMode() &&
                      focusCellInput(root.current, true, controller.inputSelection)
                    )
                      return;
                    focusGrid();
                  }
                }
              />
            }
            inputText={controller.Input()}
            rangeFinderRuns={referenceRuns}
            inputTips={
              inputMode === ScInputMode.SC_INPUT_TOP
                ? controller.inputHandler.GetInputTips()
                : undefined
            }
            editing={controller.mode !== ScInputMode.SC_INPUT_NONE}
            enabledActions={
              new Set<CalcInputAction>(
                controller.mode === ScInputMode.SC_INPUT_NONE
                  ? [...(controller.CanAutoSum() ? ["sum" as const] : []), "equals"]
                  : ["cancel", "accept"],
              )
            }
            onInput={
              /** Changes the input owner's sole draft. @param value - Draft. @param selection - Actual DOM UTF16 selection. @param typed - Whether a text key inserted the value. @returns Nothing. */ (
                value,
                selection,
                typed,
              ) => {
                controller.ChangeInput(value, selection, typed);
              }
            }
            onInputFocus={
              /** Enters TOP without overriding the browser-owned focus selection. Programmatic native input has already selected TOP before its focus is projected. @param event - Actual edit view focus. @returns Nothing. */ (
                event,
              ) => {
                if (controller.mode !== ScInputMode.SC_INPUT_TOP) {
                  preserveInputFocus.current =
                    event.currentTarget === event.currentTarget.ownerDocument.activeElement;
                  controller.StartInput(ScInputMode.SC_INPUT_TOP);
                }
              }
            }
            onInputCommand={inputCommand}
            onInputSelection={
              /** Borrows actual native edit selection after its controlled text has rendered. @param start - UTF16 start. @param end - UTF16 end. @param value - DOM text associated with these endpoints. @returns Nothing. */ (
                start,
                end,
                value,
              ) => {
                if (controller.mode === ScInputMode.SC_INPUT_TOP && value === controller.Input())
                  controller.SetInputSelection(start, end);
              }
            }
            onInputKeyDown={inputKey}
            onAction={
              /** Routes an input-window action through the actual Calc view. @param action - Native toolbar action. @param code - Optional AutoSum function. @returns Nothing. */
              (action, code) => HandleCalcInputAction(controller, focusGrid, action, code)
            }
          />
        </div>
        <CalcSheetDock {...{ commandSource: source, sheetWorkflows, focusDocument: focusGrid }}>
          <ScGridWindow
            autoFilter={sheetWorkflows.autoFilter}
            noteEditor={controller.GetViewShell().noteEditor}
            copySource={sheetWorkflows.clipboard.GetCopySource()}
            visualAids={{
              highlightAxes: controller.scModule.GetDisplayConfig().GetColumnRowHighlighting(),
              hiddenAxes: controller.scModule
                .GetColorConfig()
                .GetColorValue(ColorConfigEntry.CALCHIDDENROWCOL),
            }}
            highlightHeaders={controller.scModule.GetInputOptions().GetMarkHeader()}
            showNoteAuthor={controller.scModule.GetViewOptions().GetOption(ViewOption.NOTEAUTHOR)}
            onOutline={
              /** Routes native outline window controls. @param control - Selected group or level. @returns Nothing. */
              (control) => {
                if (!referenceOpen) sheetWorkflows.OutlineControl(control);
              }
            }
            onActivatePane={
              /** Updates the active native pane before selecting its cell. @param part - Pointer pane. @returns Nothing. */
              (part) => view.SetActivePart(part)
            }
            referenceMode={referencePicking || controller.inputHandler.IsFormulaMode()}
            sortHighlight={
              sortWarning?.request.kind === "warning" ? sortWarning.request.highlight : undefined
            }
            referenceRange={
              referenceDialog
                ? referenceSelection?.owner === referenceDialog
                  ? (referenceSelection.range ?? null)
                  : null
                : controller.ReferenceRange()
            }
            onReveal={
              /** Reveals native selection endpoints without moving the active cursor. @param position - Endpoint. @param kind - Pointer surface. @param pane - Capturing window. @returns Nothing. */
              (position, kind, pane) =>
                revealCell(root.current, controller, position.Col(), position.Row(), kind, pane)
            }
            paintbrush={controller.GetFormatPaintbrushState() === true}
            onPointerEnd={
              /** Ends grid selection. @param cancelled - Whether tracking was cancelled. @returns Nothing. */ (
                cancelled,
              ) =>
                referencePicking
                  ? printInput.current?.End()
                  : sheetWorkflows.clipboard.EndGridSelection(cancelled)
            }
            onDrag={
              /** Updates the real reference endpoint during native window tracking. @param position - Endpoint. @param kind - Tracked surface. @returns Nothing. */ (
                position,
                kind,
              ) => {
                if (referencePicking) printInput.current?.Move(position);
                else if (kind === "row" || kind === "column")
                  trackHeader(
                    /** Tracks the header endpoint. @returns Nothing. */ () =>
                      controller.MovePointer(position),
                  );
                else controller.MovePointer(position);
              }
            }
            {...(referenceOpen
              ? {}
              : {
                  headerSizing: {
                    GetEntrySize:
                      /** Reads native header dimensions. @param width - Axis. @param index - Entry. @returns Pixels. */ (
                        width,
                        index,
                      ) => controller.GetHeaderEntrySize(width, index),
                    SetEntrySize:
                      /** Commits native header dimensions. @param width - Axis. @param index - Entry. @param pixels - Size. @returns Nothing. */ (
                        width,
                        index,
                        pixels,
                      ) => controller.SetHeaderEntrySize(width, index, pixels),
                    HideEntries:
                      /** Hides the native dragged range. @param width - Axis. @param first - First entry. @param last - Last entry. @returns Nothing. */ (
                        width,
                        first,
                        last,
                      ) => controller.HideHeaderEntries(width, first, last),
                  },
                })}
            onOpenHyperlink={sheetWorkflows.textCommands.hyperlinks.OpenFromGrid}
            auditCell={getCalcAuditCell(controller, frame)}
            idPrefix="calc"
            viewData={view}
            {...gridInteractions}
            viewport={controller.viewport}
            inputMode={controller.mode}
            inputText={controller.inputText}
            inputSelection={controller.inputSelection}
            inputRuns={editRuns}
            inputTips={
              inputMode !== ScInputMode.SC_INPUT_TOP
                ? controller.inputHandler.GetInputTips()
                : undefined
            }
            getCell={
              /** Reads actual formatted scalar/formula results. @param pos - Cell. @returns Presentation. */ (
                pos,
              ) =>
                cellPresentation(
                  doc,
                  pos,
                  view.GetOptions().GetOption(ViewOption.FORMULAS),
                  view.GetOptions().GetOption(ViewOption.NULLVALS),
                )
            }
            onSelect={
              /** Routes pointer selection with shift extension. @param pos - Cell. @param event - Pointer. @returns Nothing. */ (
                pos,
                event,
              ) => {
                const append = event.ctrlKey || event.metaKey;
                if (referencePicking) printInput.current?.Start(pos, "cell", append);
                else controller.StartPointer(pos, event.shiftKey, append);
              }
            }
            onHeader={
              /** Selects actual source row/column/all marks. @param kind - Header. @param index - Coordinate. @param event - Actual input modifiers. @returns Nothing. */ (
                kind,
                index,
                event,
              ) => {
                if (referencePicking) {
                  printInput.current?.Start(
                    new ScAddress(
                      kind === "column" ? index : 0,
                      kind === "row" ? index : 0,
                      activeTab,
                    ),
                    kind,
                    event.ctrlKey || event.metaKey,
                  );
                  if (event.type === "click" || kind === "all") printInput.current?.End();
                  return;
                }
                if (kind === "all") {
                  controller.Header("all", 0, event.ctrlKey || event.metaKey);
                } else {
                  trackHeader(
                    /** Starts the header gesture. @returns Nothing. */ () => {
                      controller.StartPointer(
                        new ScAddress(
                          kind === "column" ? index : 0,
                          kind === "row" ? index : 0,
                          view.GetTabNumber(),
                        ),
                        event.shiftKey,
                        event.ctrlKey || event.metaKey,
                        kind,
                      );
                      if (event.type === "click") controller.EndPointer();
                    },
                  );
                }
              }
            }
            onEdit={
              /** Starts inline editing through the input owner. @param pos - Cell. @param point - Edit click in client coordinates. @returns Nothing. */ (
                pos,
                point,
              ) => {
                if (referenceOpen || controller.inputHandler.IsFormulaMode()) return;
                if (controller.Select(pos.Col(), pos.Row())) {
                  editPoint.current = point;
                  controller.StartInput(ScInputMode.SC_INPUT_TABLE);
                  if (controller.mode !== ScInputMode.SC_INPUT_TABLE) editPoint.current = null;
                }
              }
            }
            onKeyDown={key}
            onScroll={
              /** Projects actual physical scroll geometry into logical rows. @param event - Scroll. @returns Nothing. */ (
                event,
              ) => {
                const client = event.currentTarget;
                controller.Scroll(
                  calcGridScrollX(client, client.scrollLeft),
                  client.scrollTop,
                  client.clientWidth,
                  client.clientHeight,
                );
              }
            }
            onInput={
              /** Shares one draft with the formula line. @param value - Draft. @param selection - Actual DOM UTF16 selection. @param typed - Whether a text key inserted the value. @returns Nothing. */ (
                value,
                selection,
                typed,
              ) => {
                controller.ChangeInput(value, selection, typed);
              }
            }
            onInputPointerDown={
              /** Native edit-view mouse input ends reference selection and switches TYPE to TABLE before caret/word selection. @returns Nothing. */ () => {
                controller.inputHandler.ReferenceSelectionChanged();
                controller.StartInput(ScInputMode.SC_INPUT_TABLE);
              }
            }
            onInputCommand={inputCommand}
            onInputSelection={
              /** Borrows actual native edit selection after its controlled text has rendered. @param start - UTF16 start. @param end - UTF16 end. @param value - DOM text associated with these endpoints. @returns Nothing. */ (
                start,
                end,
                value,
              ) => {
                if (
                  controller.inputHandler.IsInputMode() &&
                  !controller.inputHandler.IsTopMode() &&
                  value === controller.Input()
                )
                  controller.SetInputSelection(start, end);
              }
            }
            onInputKeyDown={inputKey}
          />
          <div
            hidden={!showSheetTabs}
            inert={referenceOpen && !filterDialog && !whatIfReferenceOpen}
          >
            <ScTabControl
              viewData={view}
              canInsert={
                !whatIfReferenceOpen && !doc.IsDocProtected() && doc.GetTableCount() <= MAXTAB
              }
              onContextPopup={
                /** Admits native selection/formula policy before mounting the shared Writer popup. @param tab - Original target. @param point - Device anchor. @param owner - Actual sheet-tab button. @returns Nothing. */ (
                  tab,
                  point,
                  owner,
                ) => {
                  if (modal || whatIfReferenceOpen || !controller.PrepareSheetContextMenu(tab))
                    return;
                  owner.focus({ preventScroll: true });
                  setSheetPopup(point);
                }
              }
              onSelect={
                /** Selects source sheets and marks. @param tab - Sheet. @param event - Click. @returns Nothing. */ (
                  tab,
                  event,
                ) => {
                  controller.ClickSheetTab(tab, event.ctrlKey || event.metaKey, event.shiftKey);
                  focusGrid();
                }
              }
              onDeselect={
                /** Clears the group when clicking unused strip space. @returns Nothing. */ () => {
                  controller.DeselectAllTables();
                  focusGrid();
                }
              }
              onInsert={
                /** Returns input to the document after successful insertion. @returns Nothing. */ () => {
                  const before = doc.GetTableCount();
                  controller.InsertSheet();
                  if (doc.GetTableCount() > before) focusGrid();
                }
              }
              onRename={
                /** Routes the tab double-click through the native menu slot. @param tab - Target tab. @returns Nothing. */ (
                  tab,
                ) => {
                  if (modal || whatIfReferenceOpen || controller.viewData.GetTabNumber() !== tab)
                    return;
                  source.Execute(".uno:RenameTable");
                }
              }
              onKeyDown={
                /** Moves between actual adjacent tabs. @param event - Tab key. @returns Nothing. */ (
                  event,
                ) => {
                  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
                    event.preventDefault();
                    frame
                      .GetDispatcher()
                      .Execute(
                        event.key === (sheetRtl ? "ArrowLeft" : "ArrowRight")
                          ? ".uno:JumpToNextTable"
                          : ".uno:JumpToPrevTable",
                      );
                    focusGrid();
                  }
                }
              }
            />
          </div>
        </CalcSheetDock>
      </div>
      {controller.error && (
        <div role="status" className="shrink-0 bg-red-50 px-2 py-1 text-xs text-red-800">
          {controller.error}
        </div>
      )}
      <CalcStatusBar source={source} inactive={modal || referenceOpen} focusDocument={focusGrid} />
      {sheetPopup === undefined || modal || !showSheetTabs ? null : (
        <CommandPopupMenu
          ariaLabel="Calc sheet context menu"
          commandSource={source}
          items={sheetMenuItems}
          position={sheetPopup}
          getCommandResource={getCalcPopupCommandResource}
          resolveArguments={resolveCalcCommandArguments}
          onClose={closeSheetPopup}
        />
      )}
      {dialog === undefined ? null : (
        <CalcFileDialog
          workflows={fileWorkflows}
          kind={dialog}
          onClose={
            /** Closes the dialog and restores the actual grid focus. @returns Nothing. */ () => {
              fileWorkflows.dialogs.Close();
            }
          }
        />
      )}
      {documentProperties && (
        <CalcDocumentPropertiesDialog
          key={documentProperties.id}
          model={documentProperties.request}
          onAccept={
            /** Completes the active document information request. @returns Nothing. */ () => {
              fileWorkflows.documentProperties.dialogs.Complete(documentProperties.id, true);
            }
          }
          onCancel={
            /** Cancels the document information request. @returns Nothing. */ () => {
              fileWorkflows.documentProperties.dialogs.Cancel(documentProperties.id);
            }
          }
        />
      )}
      <CalcCellContextMenu
        {...{ root, headerReveal, controller, source, frame }}
        inactive={modal || referenceOpen}
      />
      {zoomDialog && (
        <ScZoomDlg
          key={zoomDialog.id}
          model={zoomDialog.request}
          onAccept={
            /** Submits the native zoom argument. @param result - Dialog result. @returns Nothing. */
            (result) => {
              controller.zoom.dialogs.Complete(zoomDialog.id, result);
            }
          }
          onCancel={
            /** Cancels the pending zoom dialog. @returns Nothing. */
            () => {
              controller.zoom.dialogs.Cancel(zoomDialog.id);
            }
          }
        />
      )}
      <CalcSheetDialogs
        {...{
          sheetWorkflows,
          widthDialog,
          tabDialog,
          sheetDialog,
          pageStyleDialog,
          cellFormat,
          headerFooterDialog,
          mergeDialog,
          clearContentsDialog,
          protectionDialog,
          condEditor,
          conditionalModal,
          nameDialog,
          nameManager,
          namePaste,
          createNames,
          labelRanges,
          consolidation,
          tableOperation,
          goalSeek,
          goalSeekQuestion,
          statisticsDialogs,
          databaseDialog,
          validity,
          optionsDialog,
          pasteText,
          printDialog,
          functionDialog,
        }}
        changeDialog={changeDialog}
        referenceInput={printInput}
        onReference={
          /** Stores the current native reference owner and highlighted cell range. @param owner - Active reference owner. @param range - Picked range. @param picking - Whether this dialog is selecting a reference. @returns Nothing. */ (
            owner,
            range,
            picking = true,
          ) => setReferenceSelection({ owner, range, picking })
        }
      />
      {positionError && (
        <ScWarningDlg
          kind="info"
          title="Name Box"
          message={positionError}
          onDismiss={
            /** Restores the worksheet through the shared modal lifecycle. @returns Nothing. */ () =>
              setPositionError(undefined)
          }
        />
      )}
      <ScInputValidationAlert controller={controller} alert={validityAlert} />
    </section>
  );
}
