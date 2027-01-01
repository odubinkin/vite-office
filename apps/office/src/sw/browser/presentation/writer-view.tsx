/** @fileoverview Projects a persistent SwView through browser-only command and editor adapters. */
import { WriterNumObjectBar } from "./WriterNumObjectBar";
import { SelectionType } from "../../source/uibase/inc/wrtsh";
import type { BrowserDocumentSummary } from "../../../framework/browser/storage/document-store";
import { useBrowserSaveShortcut } from "../../../framework/browser/presentation/use-command-shortcuts";
import { SwInsertTableFlags } from "../../inc/itabenum";
/* eslint-disable react-refresh/only-export-components -- Pure presentation helpers are exported for focused behavior verification. */
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { WriterCommandToolbar } from "./WriterCommandToolbar";
import { WriterTableObjectBar } from "./WriterTableObjectBar";
import { WriterFormattingToolbar } from "./WriterFormattingToolbar";
import { WriterAdvancedFormattingControls } from "./WriterAdvancedFormattingControls";
import { WriterFormulaToolbar } from "./WriterFormulaToolbar";
import { WriterDialogPresenter } from "./WriterDialogPresenter";
import { AutoCaption } from "../../source/uibase/uiview/viewdlg2";
import { WriterOptionsDialog } from "./WriterOptionsDialog";
import { ApplyWriterMetricItemSet } from "../../source/uibase/app/appopt";
import {
  ApplyWriterTableDialog,
  WriterTableDialog,
  type WriterTableDialogValue,
} from "./WriterTableDialog";
import { WriterColumnWidthDialog } from "./WriterColumnWidthDialog";
import { SwTableWidthDlg } from "../../source/ui/table/colwd";
import { WriterRowHeightDialog } from "./WriterRowHeightDialog";
import { SwTableHeightDlg } from "../../source/ui/table/rowht";
import { WriterLineNumberingDialog } from "./WriterLineNumberingDialog";
import { WriterFileDialog } from "./WriterFileDialog";
import { WriterDialogHeader } from "./WriterDialogHeader";
import { WriterNameCollisionPanel } from "./WriterNameCollisionPanel";
import type {
  WriterFileDialogController,
  WriterFileDialogKind,
} from "../workflows/writer-file-dialog-controller";
import type { WriterSessionServices } from "../workflows/writer-workflows";
import type { WriterAutosaveController } from "../workflows/writer-autosave";
import { WriterRulers, WriterVerticalRuler, type WriterRulerDocumentDrag } from "./WriterRulers";
import { SwTextNode } from "../../source/core/txtnode/ndtxt";
import {
  resolveSwListTextLeftMargin,
  resolveSwListFirstLineIndent,
} from "../../source/core/txtnode/ndtxt-list-indent";
import { WriterPropertiesPanel } from "./WriterPropertiesPanel";
import { WriterStylesPanel } from "./WriterStylesPanel";
import { WriterPageStatus } from "./WriterPageStatus";
import { useWriterPageViewport } from "./use-writer-page-viewport";
import { WriterNavigator } from "./WriterNavigator";
import {
  queueWriterCaretReveal,
  queueWriterCursorReveal,
  useWriterSearchCursorReveal,
} from "./writer-cursor-reveal";
import { WriterSearch, type SearchFocusRequest, type SearchSurfaces } from "./WriterSearch";
import { initializeWriterSearchDialog } from "./writer-search-format-values";
import { WriterCommentsSidebar } from "./WriterCommentsSidebar";
import { SwPostItFieldType } from "../../source/core/fields/docufld";
import { WriterWorkspaceChrome } from "./WriterWorkspaceChrome";
import { CommandMenuBar } from "../../../framework/browser/presentation/CommandMenuBar";
import { useWriterContextMenu } from "./WriterContextMenu";
import {
  createBrowserCommandSource,
  type BrowserCommandSource,
} from "../../../framework/browser/presentation/command-surface";
import { useCommandShortcuts } from "../../../framework/browser/presentation/use-command-shortcuts";
import { useBrowserLocalization } from "../../../framework/browser/localization/browser-localization-context";
import {
  WRITER_COMMAND_IDS,
  writerMenuPlacements,
} from "../../uiconfig/swriter/menubar/menubar-commands";
import {
  presentWriterStatus,
  resolveWriterCommandArguments,
  selectWriterCommandResource,
} from "./writer-command-presentation";
export { presentWriterCommandError, presentWriterStatus } from "./writer-command-presentation";
import { WriterPlainTextEditor } from "../editor/WriterPlainTextEditor";
import type { SwView } from "../../source/uibase/uiview/view";
import { WriterViewStore } from "./writer-view-projection";
import { installWriterEmbeddedFonts } from "../../../vcl/browser/embedded-font-loader";
import type { SwDoc } from "../../source/core/doc/doc";
import { TableParamToItemSet } from "../../source/uibase/shells/tabsh";
import { SwTabCols } from "../../source/core/bastyp/tabcol";
import { SwLineNumberInfo } from "../../inc/lineinfo";
import { createSfxShell } from "../../../sfx2/source/control/shell";
import { createWriterInterface } from "../../sdi/swriter";
import { getUniqueWriterTitle, overwriteBrowserWriterDocument } from "../workflows/writer-odt-io";
/** Manual title edit paused on an occupied browser title. */
interface WriterRenameCollision {
  readonly conflicting: BrowserDocumentSummary;
}
/** Properties selecting a persistent Writer view for projection. */
export interface WriterWorkbenchProps {
  readonly isActive: boolean;
  readonly view: SwView;
  readonly viewStore?: WriterViewStore;
  readonly fileDialogs?: WriterFileDialogController;
  readonly services?: WriterSessionServices;
  readonly autosave?: WriterAutosaveController;
}
const subscribeNoDialog =
  /**
   * Handles the Writer browser operation.
   * @returns Operation result.
   */ (): (() => void) =>
    /**
     * Handles the Writer browser operation.
     * @returns Operation result.
     */ () =>
      undefined;
const getNoDialog =
  /**
   * Handles the Writer browser operation.
   * @returns Operation result.
   */ (): WriterFileDialogKind | undefined => undefined;
/** Projects one Writer view through browser presenters. @param props - Active view selection. @returns Writer workspace. */
export function WriterWorkbench({
  isActive,
  view,
  viewStore,
  fileDialogs,
  services,
  autosave,
}: WriterWorkbenchProps): React.JSX.Element {
  const localization = useBrowserLocalization();
  const input = view.GetInputWindow(),
    editingHostRef = useRef<HTMLElement | null>(null);
  const formulaOpen = useSyncExternalStore(input.Subscribe, input.IsOpen, input.IsOpen);
  useWriterPageViewport(view, editingHostRef);
  const documentRuler = useRef<WriterRulerDocumentDrag | null>(null);
  const presentationStore = useMemo(
    /** Borrows the current session store or owns a store for this exact native view. @returns Current presentation store. */ () =>
      viewStore ?? new WriterViewStore(view),
    [view, viewStore],
  );
  useEffect(
    /** Releases only a store created by this component. @returns Optional cleanup. */ () =>
      viewStore === undefined
        ? /** Closes the component-owned store. @returns Nothing. */ () => presentationStore.Close()
        : undefined,
    [presentationStore, viewStore],
  );
  const snapshot = useSyncExternalStore(
    presentationStore.Subscribe,
    presentationStore.GetSnapshot,
    presentationStore.GetSnapshot,
  );
  const { showHiddenPara, fieldName } = snapshot.paragraphSpacingSettings;
  useEffect(
    /** Persists view preferences outside the document. @returns Nothing. */
    () => {
      services?.layoutPreferences?.Save(view.GetModule().GetUsrPref(false));
    },
    [services, snapshot.isBaselineGridVisible, showHiddenPara, fieldName, view],
  );
  const searchOwner = view.GetSearch();
  const searchFeedback = useSyncExternalStore(
    searchOwner.SubscribeFeedback,
    searchOwner.GetFeedback,
    searchOwner.GetFeedback,
  );
  const activeDocument = view.GetDocShell().GetDoc();
  const comments = [...SwPostItFieldType.Get(activeDocument).GatherFields()];
  const occupiedTableNames = activeDocument.GetTables().map(
    /** Reads native table names for insertion. @param table - Existing table. @returns Name. */
    (table) => table.GetName(),
  );
  const suggestedTableName = activeDocument.GetUniqueTableName();
  const [{ findbar, searchDialog }, setSearchSurfaces] = useState<SearchSurfaces>({});
  const openSearch = useCallback(
    /** Opens or refocuses a search surface. @param surface - Requested surface. @param search - Optional live toolbar query. @returns Nothing. */ (
      surface: keyof SearchSurfaces,
      search?: string,
    ) => {
      const text = surface === "findbar" ? searchOwner.GetFindBarSeed() || undefined : search;
      const draft =
        surface === "searchDialog"
          ? (searchDialog ?? initializeWriterSearchDialog(view))
          : { initial: searchOwner.GetSearchItem(), attributeRanges: undefined };
      const feedback = searchOwner.GetFeedback();
      setSearchSurfaces(
        /** Requests focus for one surface. @param previous - Open surfaces. @returns Updated focus requests. */ (
          previous,
        ) => ({
          ...previous,
          [surface]: {
            ...draft,
            search: text,
            revision: (previous[surface]?.revision ?? 0) + 1,
            feedback: previous[surface] ? previous[surface]?.feedback : feedback,
          },
        }),
      );
    },
    [searchDialog, searchOwner, view],
  );
  const focusDocument = useCallback(
    /** Focuses the active Writer text client. @returns Nothing. */ () => {
      editingHostRef.current?.focus({ preventScroll: true });
    },
    [],
  );
  const returnFromComment = useCallback(
    /** Reveals the restored field position if the canvas was scrolled away while editing a note. @returns Nothing. */ () => {
      focusDocument();
      if (editingHostRef.current) queueWriterCaretReveal(editingHostRef.current);
    },
    [focusDocument],
  );
  /** Closes one search surface and restores Writer focus. @param dialog - Whether the dialog closes. @returns Nothing. */
  function closeSearch(dialog: boolean): void {
    setSearchSurfaces(
      /** Removes only the closed surface. @param previous - Open surfaces. @returns Remaining surfaces. */ (
        previous,
      ) => ({ ...previous, [dialog ? "searchDialog" : "findbar"]: undefined }),
    );
    if (!view.GetPostItMgr().GrabFocusOnActiveSidebarWin()) focusDocument();
  }
  const [optionsDialog, setOptionsDialog] = useState(false);
  const [tableDialog, setTableDialog] = useState<"insert" | "properties">();
  const [tableBorderItems, setTableBorderItems] =
    useState<ReturnType<typeof TableParamToItemSet>>();
  const [tableColumns, setTableColumns] = useState<SwTabCols>();
  const [lineNumberingDialog, setLineNumberingDialog] = useState(false);
  const [tableSizeRequest, setTableSizeRequest] = useState<
    Readonly<{
      document: SwDoc;
      draft: SwTableHeightDlg | SwTableWidthDlg;
    }>
  >();
  const tableSizeDialog =
    tableSizeRequest?.document === activeDocument ? tableSizeRequest.draft : undefined;
  const [renameCollision, setRenameCollision] = useState<WriterRenameCollision>();
  const [renameTitle, setRenameTitle] = useState("");
  const [renameBusy, setRenameBusy] = useState(false);
  const [renameError, setRenameError] = useState<string>();
  const currentTable = view.GetWrtShell().IsCursorInTable()?.GetTable();
  const availableTableWidth =
    snapshot.pageDescriptor.width -
    snapshot.pageDescriptor.leftMargin -
    snapshot.pageDescriptor.rightMargin;
  useEffect(
    /** Registers browser-owned table and line-numbering slots. @returns Shell cleanup. */ () => {
      const browserDialogShell = createSfxShell(
        null,
        createWriterInterface([
          {
            id: WRITER_COMMAND_IDS.focusFindbar,
            capabilityId: "CAP-0111",
            execute: /** Focuses the toolbar. @returns Nothing. */ () => openSearch("findbar"),
          },
          {
            id: WRITER_COMMAND_IDS.searchDialog,
            capabilityId: "CAP-0111",
            execute: /** Opens the dialog. @returns Nothing. */ () => openSearch("searchDialog"),
          },
          {
            id: WRITER_COMMAND_IDS.optionsDialog,
            execute: /** Opens real Writer module options. @returns Nothing. */ () =>
              setOptionsDialog(true),
          },
          {
            id: WRITER_COMMAND_IDS.insertTable,
            capabilityId: "CAP-0137",
            execute: /** Opens the insert dialog. @returns Nothing. */ () =>
              setTableDialog("insert"),
            isEnabled:
              /** Restricts insertion to the represented body context. @returns Availability. */ () =>
                currentTable === undefined,
          },
          {
            id: WRITER_COMMAND_IDS.tableDialog,
            capabilityId: "CAP-0137",
            execute:
              /** Opens selected table properties with native input items. @returns Nothing. */ () => {
                setTableBorderItems(
                  TableParamToItemSet(
                    view.GetWrtShell(),
                    view.GetModule().GetUsrPref(false).GetTableDest(),
                  ),
                );
                const columns = new SwTabCols();
                view.GetWrtShell().GetTabCols(columns);
                setTableColumns(columns);
                setTableDialog("properties");
              },
            isEnabled:
              /** Checks the live table cursor, including immediate Navigator activation. @returns Availability. */ () =>
                view.GetWrtShell().IsCursorInTable() !== undefined,
          },
          ...(
            [
              [WRITER_COMMAND_IDS.setRowHeight, SwTableHeightDlg],
              [WRITER_COMMAND_IDS.setColumnWidth, SwTableWidthDlg],
            ] as const
          ).map(
            /** Binds source sizing dialogs to the actual document owner. @param entry - Slot and native draft type. @returns Handler. */
            ([id, Draft]) => ({
              id,
              capabilityId: "CAP-0137" as const,
              /** Captures native draft and document identity without model mutation. @returns Nothing. */
              execute: () =>
                setTableSizeRequest({
                  document: view.GetDocShell().GetDoc(),
                  draft: new Draft(view.GetWrtShell()),
                }),
              /** Admits sizing only in the current table. @returns Whether available. */
              isEnabled: () => currentTable !== undefined,
            }),
          ),
          {
            id: WRITER_COMMAND_IDS.lineNumberingDialog,
            capabilityId: "CAP-0125",
            execute: /** Opens line numbering. @returns Nothing. */ () =>
              setLineNumberingDialog(true),
          },
        ]),
      );
      const dispatcher = view.GetViewFrame().GetDispatcher();
      dispatcher.Push(browserDialogShell);
      return /** Releases browser-owned slots. @returns Nothing. */ () =>
        dispatcher.Pop(browserDialogShell);
    },
    [currentTable, openSearch, view],
  );
  /** Inserts a table from the upstream size grid with Writer's default table geometry. @param columns - Selected columns. @param rows - Selected rows. @returns Nothing. */
  function insertTableFromGrid(columns: number, rows: number): void {
    const inserted = view
      .GetWrtShell()
      .InsertTable({ mnInsMode: SwInsertTableFlags.All, mnRowsToRepeat: 1 }, rows, columns);
    if (inserted) AutoCaption(view, "Table");
  }
  /** Returns table dialog focus without scrolling the document. @returns Nothing. */
  function closeTableDialog(): void {
    setTableDialog(undefined);
    editingHostRef.current?.focus({ preventScroll: true });
  }
  /** Commits the accepted native table dialog and closes it. @param value - Published dialog input. @returns Nothing. */
  function submitTable(value: WriterTableDialogValue): void {
    ApplyWriterTableDialog(view, tableDialog === "insert", value);
    closeTableDialog();
  }
  const [fontAvailability, setFontAvailability] = useState<{
    document: SwDoc;
    values: Readonly<Record<string, boolean>>;
  }>();
  useEffect(
    /** Installs only fonts owned by the active document, then revokes them on replacement. @returns Revocation. */
    () =>
      installWriterEmbeddedFonts(
        activeDocument.GetEmbeddedFonts(),
        undefined,
        undefined,
        /** Records browser font availability. @param family - Document family. @param available - Load result. @returns Nothing. */
        (family, available) =>
          setFontAvailability(
            /** Updates only the active document's font state. @param previous - Earlier state. @returns Updated availability. */
            (previous) => ({
              document: activeDocument,
              values: {
                ...(previous?.document === activeDocument ? previous.values : {}),
                [family]: available,
              },
            }),
          ),
      ),
    [activeDocument],
  );
  const dialogController = view.GetDialogController();
  const dialogRequest = useSyncExternalStore(
    dialogController.Subscribe,
    dialogController.GetSnapshot,
    dialogController.GetSnapshot,
  );
  const fileDialogKind = useSyncExternalStore(
    fileDialogs?.Subscribe ?? subscribeNoDialog,
    fileDialogs?.GetSnapshot ?? getNoDialog,
    fileDialogs?.GetSnapshot ?? getNoDialog,
  );
  const commitDocumentTitle = useCallback(
    /** Persists one collision-free inline title through the owning shell. @param title - Committed title. @returns Completion. */ async (
      title: string,
    ): Promise<void> => {
      const shell = view.GetDocShell();
      const previous = shell.GetTitle();
      if (!shell.RenameDocument(title)) return;
      if (autosave === undefined) return;
      try {
        await autosave.Flush();
      } catch (error) {
        shell.RenameDocument(previous);
        shell.SetMediumOperation(
          "save",
          "failed",
          shell.GetDocumentState().contentGeneration,
          error instanceof Error ? error.message : String(error),
        );
        throw error;
      }
    },
    [autosave, view],
  );
  /** Checks one inline-edited title before persisting it. @param title - Committed title. @returns Completion. */
  async function handleDocumentTitleChange(title: string): Promise<void> {
    const shell = view.GetDocShell();
    try {
      const store = services?.odtStore;
      if (store !== undefined) {
        const documents = await store.list();
        const conflicting = documents.find(
          /** Finds another browser record with the requested title. @param document - Stored record. @returns Whether it conflicts. */ (
            document,
          ) => document.title === title && document.id !== shell.GetDocumentId(),
        );
        if (conflicting !== undefined) {
          setRenameCollision({ conflicting });
          setRenameTitle(getUniqueWriterTitle(title, documents));
          setRenameError(undefined);
          return;
        }
      }
      await commitDocumentTitle(title);
    } catch (error) {
      shell.SetMediumOperation(
        "save",
        "failed",
        shell.GetDocumentState().contentGeneration,
        error instanceof Error ? error.message : String(error),
      );
    }
  }
  /** Resolves the rename collision with the editable alternative, repeating the prompt for another occupied name. @param requestedTitle - User-entered alternative. @returns Completion. */
  async function saveRenamedDocumentAs(requestedTitle: string): Promise<void> {
    const store = services?.odtStore;
    if (store === undefined) throw new Error("Browser storage is unavailable.");
    const normalized = requestedTitle.trim();
    if (normalized.length === 0) throw new Error("Document name is required.");
    setRenameBusy(true);
    setRenameError(undefined);
    try {
      const documents = await store.list();
      const currentId = view.GetDocShell().GetDocumentId();
      const conflicting = documents.find(
        /** Finds another record with the edited alternative title. @param document - Stored record. @returns Whether it conflicts. */ (
          document,
        ) => document.title === normalized && document.id !== currentId,
      );
      if (conflicting !== undefined) {
        setRenameCollision({ conflicting });
        setRenameTitle(getUniqueWriterTitle(normalized, documents));
        return;
      }
      await commitDocumentTitle(normalized);
      setRenameCollision(undefined);
    } catch (error) {
      setRenameError(error instanceof Error ? error.message : String(error));
    } finally {
      setRenameBusy(false);
    }
  }
  /** Overwrites the selected conflicting record with the active Writer model. @returns Completion. */
  async function overwriteRenamedDocument(): Promise<void> {
    const store = services?.odtStore;
    if (store === undefined || renameCollision === undefined) return;
    setRenameBusy(true);
    setRenameError(undefined);
    try {
      await overwriteBrowserWriterDocument(view.GetDocShell(), store, renameCollision.conflicting);
      setRenameCollision(undefined);
    } catch (error) {
      setRenameError(error instanceof Error ? error.message : String(error));
    } finally {
      setRenameBusy(false);
    }
  }
  const commandSource = useMemo<BrowserCommandSource>(
    /** Exposes the active frame without changing dispatch semantics. @returns Bindings-backed command source. */
    () => createBrowserCommandSource(view.GetViewFrame()),
    [view],
  );
  const getLocalizedCommandResource = useCallback(
    /** Resolves generated command metadata through the application locale service. @param commandUrl - Canonical command URL. @returns Localized resource. */
    (commandUrl: string) => {
      return selectWriterCommandResource(localization, commandUrl, view);
    },
    [localization, view],
  );
  const getLocalizedMenuLabel = useCallback(
    /** Localizes an original generated menu for both presentation surfaces. @param id - Native menu identity. @param fallback - Resource label. @returns Localized label. */ (
      id: string,
      fallback: string,
    ) => localization.GetText(`writer.menu.${id}.label`, fallback),
    [localization],
  );
  useCommandShortcuts({
    dispatcher: view.GetViewFrame().GetDispatcher(),
    executeCommand: commandSource.Execute,
    isActive,
    resolveArguments: resolveWriterCommandArguments,
  });
  const isInputEnabled =
    isActive &&
    dialogRequest === undefined &&
    fileDialogKind === undefined &&
    tableDialog === undefined &&
    tableSizeDialog === undefined &&
    !lineNumberingDialog &&
    !formulaOpen;
  const [onContextPopup, contextMenu] = useWriterContextMenu(
    isInputEnabled,
    commandSource,
    resolveWriterCommandArguments,
  );
  useEffect(
    /** Routes the active frame's direct document focus key. @returns Listener cleanup. */
    function installDocumentFocusKey(): () => void {
      /** Focuses this Writer client without executing a command or restoring menu focus. @param event - Browser key. @returns Nothing. */
      function focusDocumentFromKey(event: KeyboardEvent): void {
        if (
          !isInputEnabled ||
          event.defaultPrevented ||
          event.key !== "F6" ||
          !event.ctrlKey ||
          event.shiftKey
        )
          return;
        event.preventDefault();
        (editingHostRef.current as HTMLElement).focus({ preventScroll: true });
      }
      window.addEventListener("keydown", focusDocumentFromKey);
      return /** Removes the frame's document focus route. @returns Nothing. */ () =>
        window.removeEventListener("keydown", focusDocumentFromKey);
    },
    [isInputEnabled],
  );
  useBrowserSaveShortcut({
    isActive,
    autosave,
    onError:
      /** Reports primary storage failure through the active shell. @param error - Storage failure. @returns Nothing. */ (
        error,
      ) => {
        const shell = view.GetDocShell();
        shell.SetMediumOperation(
          "save",
          "failed",
          shell.GetDocumentState().contentGeneration,
          error instanceof Error ? error.message : String(error),
        );
      },
  });
  /** Restores input ownership while leaving viewport changes to accepted table commands. @returns Nothing. */
  function closeTableSizeDialog(): void {
    setTableSizeRequest(undefined);
    editingHostRef.current?.focus({ preventScroll: true });
  }
  const sizingDialogProps = {
    unit: snapshot.metricUnit,
    /** Discards either unaccepted native size draft. @returns Nothing. */
    onCancel: closeTableSizeDialog,
    /** Applies only to the document that owns the captured draft. @returns Nothing. */
    onSubmit: () => {
      if (tableSizeRequest?.document === view.GetDocShell().GetDoc())
        tableSizeRequest.draft.Apply();
      closeTableSizeDialog();
    },
  };
  useWriterSearchCursorReveal(searchFeedback, editingHostRef);
  /** Projects the requested surface over the shared view owner. @param dialog - Whether to render Find and Replace. @param request - Surface-specific focus request. @returns Mounted search controls. */
  function renderSearch(dialog: boolean, request: SearchFocusRequest): React.JSX.Element {
    const barStatus = findbar?.feedback === searchFeedback ? undefined : findbar && searchFeedback;
    return (
      <WriterSearch
        dialog={dialog}
        request={request}
        commandSource={commandSource}
        view={view}
        canSearchSelection={dialog && searchOwner.HasSelection()}
        close={/** Closes this surface. @returns Nothing. */ () => closeSearch(dialog)}
        searchFeedback={request.feedback === searchFeedback ? undefined : searchFeedback}
        findBarFeedback={barStatus}
        openSearch={openSearch}
      />
    );
  }
  return (
    <div data-writer-view="" hidden={!isActive}>
      {searchDialog && renderSearch(true, searchDialog)}
      <WriterWorkspaceChrome
        commentsSidebar={
          comments.length > 0 && (
            <WriterCommentsSidebar
              comments={comments}
              view={view}
              focusDocument={returnFromComment}
            />
          )
        }
        documentTitle={snapshot.documentState.title}
        formulaToolbar={
          <WriterFormulaToolbar
            commandSource={commandSource}
            view={view}
            focusDocument={focusDocument}
          />
        }
        findToolbar={findbar && renderSearch(false, findbar)}
        numberingToolbar={
          (view.GetWrtShell().GetSelectionType() & SelectionType.NumberList) !== 0 ? (
            <WriterNumObjectBar
              commandSource={commandSource}
              resolveArguments={resolveWriterCommandArguments}
            />
          ) : undefined
        }
        tableToolbar={
          currentTable === undefined ? undefined : (
            <WriterTableObjectBar
              objectShell={view.GetDocShell()}
              commandSource={commandSource}
              resolveArguments={resolveWriterCommandArguments}
            />
          )
        }
        formattingToolbar={
          <WriterFormattingToolbar
            objectShell={view.GetDocShell()}
            unit={snapshot.metricUnit}
            isInputEnabled={isInputEnabled}
            focusDocument={focusDocument}
            embeddedFontFamilies={activeDocument
              .GetEmbeddedFonts()
              .map(
                /** Projects one resource family. @param font - Embedded face. @returns Family. */ (
                  font,
                ) => font.familyName,
              )}
            fontAvailability={
              fontAvailability?.document === activeDocument ? fontAvailability.values : {}
            }
            advancedControls={
              <WriterAdvancedFormattingControls
                objectShell={view.GetDocShell()}
                key={dialogRequest?.request.kind === "paragraph" ? dialogRequest.id : "closed"}
                commandSource={commandSource}
                getCommandResource={getLocalizedCommandResource}
                paragraph={snapshot.activeParagraph.computedStyle}
                unit={snapshot.metricUnit}
                {...(dialogRequest?.request.kind === "paragraph"
                  ? { dialogRequest: { id: dialogRequest.id, request: dialogRequest.request } }
                  : {})}
                onDialogCancel={
                  /** Cancels the exact paragraph request. @param id - Request identity. @returns Nothing. */ (
                    id,
                  ) => {
                    dialogController.Cancel(id);
                    (editingHostRef.current as HTMLElement).focus({ preventScroll: true });
                  }
                }
                onDialogSubmit={
                  /** Completes the exact paragraph request. @param id - Request identity. @param value - Accepted draft. @returns Nothing. */ (
                    id,
                    value,
                  ) => {
                    dialogController.Complete(id, value);
                    (editingHostRef.current as HTMLElement).focus({ preventScroll: true });
                  }
                }
              />
            }
            commandSource={commandSource}
            paragraphStyleOptions={snapshot.paragraphStyleOptions}
            paragraphStyleNames={snapshot.paragraphStyleNames}
            resolveArguments={resolveWriterCommandArguments}
          />
        }
        isPropertiesSidebarVisible={snapshot.isPropertiesSidebarVisible}
        focusDocument={focusDocument}
        isVerticalRulerVisible={snapshot.isVerticalRulerVisible}
        isStatusBarVisible={snapshot.isStatusBarVisible}
        menuBar={
          <CommandMenuBar
            ariaLabel="Writer menu bar"
            commandSource={commandSource}
            getCommandResource={getLocalizedCommandResource}
            getMenuLabel={getLocalizedMenuLabel}
            focusDocument={focusDocument}
            idPrefix="writer"
            isInputEnabled={isInputEnabled}
            menus={writerMenuPlacements}
            resolveArguments={resolveWriterCommandArguments}
          />
        }
        onDocumentTitleChange={handleDocumentTitleChange}
        sidebarActivation={{ state: view.GetSidebarDeck(), change: view.SetSidebarDeck }}
        stylesSidebar={
          <WriterStylesPanel
            view={view}
            isActive={isActive}
            paragraphNames={snapshot.paragraphStyleNames}
            commandSource={commandSource}
            focusDocument={focusDocument}
          />
        }
        propertiesSidebar={
          <WriterPropertiesPanel
            objectShell={view.GetDocShell()}
            isTable={currentTable !== undefined}
            unit={snapshot.metricUnit}
            paragraphStyleOptions={snapshot.paragraphStyleOptions}
            paragraphStyleNames={snapshot.paragraphStyleNames}
            embeddedFontFamilies={activeDocument.GetEmbeddedFonts().map(
              /** Projects actual embedded family names. @param font - Package font. @returns Family name. */
              (font) => font.familyName,
            )}
            fontAvailability={
              fontAvailability?.document === activeDocument ? fontAvailability.values : {}
            }
            commandSource={commandSource}
            focusDocument={focusDocument}
            resolveArguments={resolveWriterCommandArguments}
          />
        }
        navigator={
          <WriterNavigator
            commandSource={commandSource}
            resolveArguments={resolveWriterCommandArguments}
            view={view}
            visible={snapshot.isNavigatorVisible && isActive}
            editingHost={editingHostRef}
            focusDocument={focusDocument}
          />
        }
        rulers={
          <WriterRulers
            active={!formulaOpen}
            unitData={snapshot.horizontalRulerUnitData}
            documentDragRef={documentRuler}
            documentOwner={activeDocument}
            horizontalVisible={snapshot.isHorizontalRulerVisible && isActive}
            onDocumentIndentChange={
              /** Applies copied native ruler items after immediate label-node reset. @param value - Accepted indent geometry. @returns Nothing. */ (
                value,
              ) => {
                view.GetWrtShell().SetParagraphRulerIndents(value);
              }
            }
            onPageChange={
              /** Applies a page ruler gesture. @param edge - Dragged margin. @param delta - Twip delta. @returns Nothing. */ (
                edge,
                delta,
              ) => {
                view.GetWrtShell().AdjustPageMargin(edge, delta);
              }
            }
            onParagraphIndentChange={
              /** Applies a paragraph ruler gesture. @param edge - Dragged indent. @param delta - Twip delta. @returns Nothing. */ (
                edge,
                delta,
              ) => {
                view.GetWrtShell().AdjustParagraphRulerIndent(edge, delta);
              }
            }
            onTabStopAdd={
              /** Adds a ruler tab through the shell. @param position - Twip position. @returns Nothing. */ (
                position,
              ) => {
                view.GetWrtShell().AddRulerTabStop(position);
              }
            }
            onTabGroupMove={
              /** Applies all moved tab positions as one paragraph item. @param positions - Raw indices and positions. @returns Nothing. */ (
                positions,
              ) => {
                view.GetWrtShell().MoveRulerTabStops(positions);
              }
            }
            onTabStopMove={
              /** Moves a ruler tab through the shell. @param index - Stop index. @param delta - Twip delta. @returns Nothing. */ (
                index,
                delta,
              ) => {
                view.GetWrtShell().MoveRulerTabStop(index, delta);
              }
            }
            page={snapshot.pageDescriptor}
            paragraph={snapshot.activeParagraph}
          />
        }
        pageStatus={
          <WriterPageStatus
            view={view}
            editingHost={editingHostRef}
            commandSource={commandSource}
          />
        }
        status={presentWriterStatus(view, snapshot, localization.GetText.bind(localization))}
        toolbar={
          <WriterCommandToolbar
            commandSource={commandSource}
            onInsertTable={insertTableFromGrid}
            onTableMoreOptions={
              /** Opens full table settings. @returns Nothing. */ () => setTableDialog("insert")
            }
            resolveArguments={resolveWriterCommandArguments}
          />
        }
      >
        <WriterPlainTextEditor
          {...(onContextPopup === undefined ? {} : { onContextPopup })}
          onNumLabelMouseDown={
            /** Uses an actual label node only while updating ruler state and admitting the native document gesture. @param event - Actual document mouse input. @returns Whether ordinary pointer selection is bypassed. */ (
              event,
            ) => {
              const marker = (event.target as HTMLElement).closest<HTMLElement>(
                "[data-writer-list-marker]",
              );
              if (marker === null || event.button !== 0 || event.detail !== 1) return false;
              const projected = snapshot.textNodes.find(
                /** Resolves a mounted label's existing node coordinate. @param candidate - Immutable node identity. @returns Whether it owns the hit label. */
                (candidate) => candidate.id === marker.dataset.writerListMarker,
              );
              if (projected === undefined) return false;
              const node = activeDocument.GetNodes().at(projected.nodeIndex) as SwTextNode;
              if (node.GetNum() === undefined) return false;
              const currentLeft = view
                .GetWrtShell()
                .GetActiveParagraph()
                .GetParagraphTextLeftMargin();
              const offset =
                ((currentLeft +
                  (resolveSwListTextLeftMargin(node) as number) -
                  node.GetParagraphTextLeftMargin()) <<
                  16) >>
                16;
              const firstLine = snapshot.activeParagraph.computedStyle.firstLineIndentPt * 20;
              const textLeft = offset + resolveSwListFirstLineIndent(node) - Math.min(0, firstLine);
              return (documentRuler.current as WriterRulerDocumentDrag).StartDocDrag(
                event,
                textLeft,
              );
            }
          }
          activeParagraphId={snapshot.cursorSelection.point.paragraphId}
          cursorSelection={snapshot.cursorSelection}
          additionalSelections={snapshot.additionalSelections}
          editWindow={view.GetEditWin()}
          editingHostRef={editingHostRef}
          pageDescriptor={snapshot.pageDescriptor}
          pageDescriptors={snapshot.pageDescriptors}
          paragraphSpacingSettings={snapshot.paragraphSpacingSettings}
          paragraphs={snapshot.paragraphs}
          textNodes={snapshot.textNodes}
          selectedTableBoxes={snapshot.selectedTableBoxes}
          showLineNumbers={snapshot.lineNumberInfo.paintLineNumbers}
          {...(snapshot.isBaselineGridVisible
            ? { baselineGridColor: snapshot.baselineGridColor }
            : {})}
          lineNumberInfo={snapshot.lineNumberInfo}
          verticalRuler={
            snapshot.isVerticalRulerVisible ? (
              <WriterVerticalRuler
                active={!formulaOpen}
                unitData={snapshot.verticalRulerUnitData}
                onPageChange={
                  /** Commits a vertical-ruler margin gesture. @param edge - Dragged edge. @param delta - Twip delta. @returns Nothing. */
                  (edge, delta) => {
                    view.GetWrtShell().AdjustPageMargin(edge, delta);
                  }
                }
                page={snapshot.pageDescriptor}
              />
            ) : null
          }
        />
      </WriterWorkspaceChrome>
      {contextMenu}
      {optionsDialog ? (
        <WriterOptionsDialog
          view={view}
          onClose={
            /** Discards remaining option drafts. @returns Nothing. */ () => setOptionsDialog(false)
          }
          onApply={
            /** Applies original metric items before platform persistence. @param items - Native changed fields. @returns Nothing. */ (
              items,
            ) => {
              ApplyWriterMetricItemSet(view.GetModule(), items, view);
              services?.layoutPreferences?.Save(view.GetModule().GetUsrPref(false));
            }
          }
        />
      ) : null}
      {tableDialog === undefined ? null : (
        <WriterTableDialog
          unit={snapshot.metricUnit}
          boxAlign={view.GetWrtShell().GetBoxAlign()}
          occupiedNames={occupiedTableNames}
          suggestedName={suggestedTableName}
          {...(tableDialog === "properties" && currentTable !== undefined
            ? { table: currentTable, borderItems: tableBorderItems, tableColumns }
            : {})}
          {...(view.GetWrtShell().IsTableMode()
            ? { selectedBoxes: view.GetWrtShell().GetTableSel() }
            : {})}
          lineSelected={
            view.GetWrtShell().IsTableMode() && !view.GetWrtShell().HasWholeTabSelection()
          }
          availableWidth={availableTableWidth}
          onCancel={closeTableDialog}
          onSubmit={submitTable}
        />
      )}
      {tableSizeDialog instanceof SwTableHeightDlg ? (
        <WriterRowHeightDialog draft={tableSizeDialog} {...sizingDialogProps} />
      ) : tableSizeDialog instanceof SwTableWidthDlg ? (
        <WriterColumnWidthDialog draft={tableSizeDialog} {...sizingDialogProps} />
      ) : null}
      {lineNumberingDialog ? (
        <WriterLineNumberingDialog
          unit={snapshot.metricUnit}
          value={snapshot.lineNumberInfo}
          onCancel={
            /** Discards line-numbering draft and returns original client focus. @returns Nothing. */ () => {
              setLineNumberingDialog(false);
              (editingHostRef.current as HTMLElement).focus({ preventScroll: true });
            }
          }
          onSubmit={
            /** Commits line-number settings. @param value - Accepted settings. @returns Nothing. */ (
              value,
            ) => {
              activeDocument.SetLineNumberInfo(SwLineNumberInfo.FromValue(value, activeDocument));
              setLineNumberingDialog(false);
              (editingHostRef.current as HTMLElement).focus({ preventScroll: true });
            }
          }
        />
      ) : null}
      <WriterDialogPresenter
        view={view}
        editingHostRef={editingHostRef}
        focusDocument={focusDocument}
        bookmarkNames={view.GetWrtShell().GetTextShell().GetBookmarkNames()}
        onBookmarkOperation={
          /** Applies immediate native bookmark operations without completing the open request. @param result - Actual operation. @returns Nothing. */ (
            result,
          ) => {
            const dispatch = view.Execute(WRITER_COMMAND_IDS.insertBookmark, { bookmark: result });
            if (
              result.action === "navigate" &&
              dispatch.status === "executed" &&
              dispatch.value === true
            )
              queueWriterCursorReveal(editingHostRef);
          }
        }
        controller={dialogController}
        request={dialogRequest}
        unit={snapshot.metricUnit}
      />
      {renameCollision === undefined ? null : (
        <div
          aria-label="Resolve document name"
          aria-modal="true"
          data-writer-modal="true"
          className="fixed inset-0 z-[70] grid place-items-center bg-slate-950/50 p-4 backdrop-blur-[2px]"
          role="dialog"
        >
          <div data-writer-modal-panel="true" className="w-full max-w-xl bg-white">
            <WriterDialogHeader
              title="Resolve document name"
              onClose={
                /** Cancels the pending title change from the heading. @returns Nothing. */ () => {
                  setRenameCollision(undefined);
                  setRenameError(undefined);
                }
              }
            />
            <WriterNameCollisionPanel
              busy={renameBusy}
              conflictingTitle={renameCollision.conflicting.title}
              onCancel={
                /** Cancels the pending title change. @returns Nothing. */ () => {
                  setRenameCollision(undefined);
                  setRenameError(undefined);
                }
              }
              onOverwrite={
                /** Replaces the selected conflicting document. @returns Nothing. */ () =>
                  void overwriteRenamedDocument()
              }
              onSaveAs={
                /** Retries the rename with the editable alternative. @param title - Requested alternative. @returns Nothing. */ (
                  title,
                ) => void saveRenamedDocumentAs(title)
              }
              onTitleChange={setRenameTitle}
              title={renameTitle}
            />
            {renameError === undefined ? null : (
              <p className="mx-6 mb-6 rounded-lg bg-red-50 p-3 text-sm text-red-700" role="alert">
                {renameError}
              </p>
            )}
          </div>
        </div>
      )}
      {fileDialogKind === undefined ||
      services === undefined ||
      fileDialogs === undefined ? null : (
        <WriterFileDialog
          {...(autosave === undefined ? {} : { autosave })}
          docShell={view.GetDocShell()}
          kind={fileDialogKind}
          onClose={
            /**
             * Handles the Writer browser operation.
             * @returns Operation result.
             */ () => fileDialogs.Close()
          }
          services={services}
        />
      )}
    </div>
  );
}
