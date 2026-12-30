/** @fileoverview Renders the native Writer Navigator toolbar and content tree as a retained modeless window. */
import {
  categoryIcons,
  RootIcon,
  OutlineLevelsIcon,
  RemoveIcon,
  PromoteIcon,
  DemoteIcon,
  MoveUpIcon,
  MoveDownIcon,
} from "./writer-navigator-icons";
import { ToolboxDropdownArrow } from "../../../vcl/browser/ToolboxDropdownArrow";
import { useToolbarMenu } from "../../../framework/browser/presentation/use-toolbar-menu";
import { officeToolbarMenuButtonClassName } from "../../../framework/browser/presentation/office-control-styles";
import { SfxStringItem } from "../../../svl/source/items/stritem";
import { getWriterSlotId } from "../../sdi/swriter";
import { ChevronDown, ChevronRight, EyeOff, LockKeyhole, Pencil, X } from "lucide-react";
import {
  createElement,
  useEffect,
  useEffectEvent,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type RefObject,
} from "react";
import { createPortal } from "react-dom";
import {
  CommandPopupMenu,
  type CommandPopupMenuProps,
} from "../../../framework/browser/presentation/CommandPopupMenu";
import type { BrowserCommandSurfaceProps } from "../../../framework/browser/presentation/command-surface";
import { useBrowserLocalization } from "../../../framework/browser/localization/browser-localization-context";
import { WRITER_COMMAND_IDS } from "../../uiconfig/swriter/menubar/menubar-commands";
import type { SwNavigatorHeadingCommand } from "../../source/uibase/utlui/content";
import { OutlineTrackingMode } from "../../source/uibase/utlui/navicfg";
import { selectWriterPopupCommandResource } from "./writer-command-presentation";
import type { SwView } from "../../source/uibase/uiview/view";
import { SwNavigationElement } from "../../source/uibase/ribbar/workctrl";
import { WriterNavigatorNavigation } from "./WriterNavigatorNavigation";
import { getRows, expandAncestors, type NavigatorRow } from "./writer-navigator-rows";
import { WriterNavigatorRename } from "./WriterNavigatorRename";
import { queueWriterCursorReveal } from "./writer-cursor-reveal";
import { getWriterNavigatorMenuItems, outlineLevelItems } from "./writer-navigator-menu";

const headingKeys = new Map<string, SwNavigatorHeadingCommand>([
  ["ArrowLeft", "promote"],
  ["ArrowRight", "demote"],
  ["ArrowUp", "chapterup"],
  ["ArrowDown", "chapterdown"],
]);

const headingTools = [
  ["promote", "Promote Outline Level", PromoteIcon],
  ["demote", "Demote Outline Level", DemoteIcon],
  ["chapterup", "Move Heading Up", MoveUpIcon],
  ["chapterdown", "Move Heading Down", MoveDownIcon],
] as const satisfies readonly (readonly [SwNavigatorHeadingCommand, string, typeof MoveUpIcon])[];

/** Returns the visible tree area without the browser panel padding.
 * @param list - Scroll owner.
 * @returns Viewport edges in client coordinates.
 */
function treeViewport(list: HTMLElement) {
  const style = getComputedStyle(list);
  const top = list.getBoundingClientRect().top + list.clientTop;
  return {
    top: top + parseFloat(style.paddingTop || "0"),
    bottom: top + list.clientHeight - parseFloat(style.paddingBottom || "0"),
  };
}

/** Scrolls only the Navigator tree, preserving the underlying Writer viewport.
 * @param entry - Mounted destination.
 * @param page - Page distance in pixels, or zero for nearest-edge travel.
 * @returns Nothing.
 */
function revealTreeRow(entry: HTMLElement, page = 0): void {
  const list = entry.parentElement;
  if (!list?.clientHeight) return;
  const view = treeViewport(list);
  const row = entry.getBoundingClientRect();
  if (row.top < view.top) list.scrollTop -= Math.max(page, Math.ceil(view.top - row.top));
  else if (row.bottom > view.bottom)
    list.scrollTop += Math.max(page, Math.ceil(row.bottom - view.bottom));
}

/** Presents the original page toolbar and navigable content hierarchy for the active Writer view. @param props - Native tree owner and document focus callbacks. @returns Retained Navigator child window. */
export function WriterNavigator({
  view,
  visible,
  editingHost,
  focusDocument,
  commandSource,
  resolveArguments,
}: Readonly<
  BrowserCommandSurfaceProps & {
    view: SwView;
    visible: boolean;
    editingHost: RefObject<HTMLElement | null>;
    focusDocument: () => void;
  }
>): React.JSX.Element {
  const tree = view.GetNavigator();
  const localization = useBrowserLocalization();
  const treeRef = useRef<HTMLUListElement>(null);
  const rowRefs = useRef(new Map<string, HTMLLIElement>());
  const [collapsed, setCollapsed] = useState<ReadonlySet<string>>(
    /** Holds native expanded-state preferences for this window lifetime. @returns Closed entries. */
    () => new Set(),
  );
  const [selected, setSelected] = useState<string | null>("");
  const [renaming, setRenaming] = useState<string>();
  const [extended, setExtended] = useState<readonly string[]>(
    /** Starts an already rooted outline at the category row. @returns Initial multi-selection. */
    () => (tree.GetRootType() === "outline" ? ["outline"] : []),
  );
  const selectionAnchor = useRef("");
  const trackedScroll = useRef<string | undefined>(undefined);
  const headingCommandActive = useRef(false);
  const [outlineLevel, setOutlineLevel] = useState(
    /** Restores the native configuration before building the tree. @returns Initial outline depth. */
    () => tree.GetOutlineLevel(),
  );
  const levels = useToolbarMenu();
  if (!visible && levels.position) levels.close();
  const root = tree.GetRootType();
  const [popup, setPopup] = useState<
    | {
        rowId: string;
        position: CommandPopupMenuProps["position"];
        items: CommandPopupMenuProps["items"];
      }
    | undefined
  >();
  if (!visible && popup !== undefined) setPopup(undefined);
  if (!visible && renaming !== undefined) setRenaming(undefined);
  /** Looks up the application's translation for a native Navigator label. @param key - Control identity. @param fallback - Source label. @returns Label. */
  function label(key: string, fallback: string): string {
    return localization.GetText(`writer.navigator.${key}`, fallback);
  }
  const rows = getRows(visible ? tree.GetContents() : [], collapsed, root, label);
  const selectedRow =
    rows.find(
      /** Resolves the existing focus identity after a document edit. @param row - Mounted tree row. @returns Selection match. */
      (row) => row.id === selected,
    ) ?? rows[0];
  const popupRow = popup
    ? rows.find(
        /** Locates the context row while it is still visible. @param row - Navigator entry. @returns Whether it owns the menu. */
        (row) => row.id === popup.rowId,
      )
    : undefined;
  const multiple = root === "outline";
  const selectedIds = new Set(
    multiple ? extended : selectedRow && selected !== null ? [selectedRow.id] : [],
  );
  const headings = rows.flatMap(
    /** Resolves the selected visible heading identities in tree order. @param row - Tree entry. @returns Selection identity, if applicable. */
    (row) => (row.type === "outline" && !row.group && selectedIds.has(row.id) ? [row.id] : []),
  );
  const bookmarkRow =
    selectedRow?.type === "bookmark" && selectedIds.has(selectedRow.id) ? selectedRow : undefined;
  const readOnly = view.GetWrtShell().GetViewOptions().IsReadonly();
  const deleteBookmark = !readOnly && bookmarkRow && (!bookmarkRow.group || bookmarkRow.children);
  const editBookmark =
    bookmarkRow && !bookmarkRow.group && tree.IsSelectedBookmarkAtCursor(bookmarkRow.id);

  useEffect(
    /** Releases grouped heading tracking after the retained tree selection is displayed. @returns Nothing. */
    () => {
      headingCommandActive.current = false;
    },
    [extended],
  );

  useEffect(
    /** Restores native content tree focus when the retained Navigator is shown. @returns Nothing. */
    () => {
      if (!visible) return;
      const entry = treeRef.current?.querySelector<HTMLElement>('[tabindex="0"]');
      (entry ?? treeRef.current)?.focus({ preventScroll: true });
      if (entry) revealTreeRow(entry);
    },
    [visible],
  );

  const trackDocumentCursor = useEffectEvent(
    /** Follows the native document cursor while the tree is unfocused. @param fromSearch - Whether the Search slot requested explicit tracking. @returns Nothing. */
    (fromSearch = false) => {
      const contents = treeRef.current;
      if (
        !visible ||
        !view.IsNavigatorVisible() ||
        headingCommandActive.current ||
        !contents ||
        (fromSearch
          ? contents.contains(contents.ownerDocument.activeElement) || popup !== undefined
          : !editingHost.current?.contains(contents.ownerDocument.activeElement) &&
            !view.GetPostItMgr().GetActiveSidebarWin()?.HasFocus?.())
      )
        return;
      const id = tree.UpdateTracking(root);
      if (id === null) return;
      if (id === undefined) {
        setSelected(null);
        if (multiple) setExtended([]);
        return;
      }
      if (selectedIds.size === 1 && selectedIds.has(id)) return;
      const entries = getRows(tree.GetContents(), new Set(), root, label);
      const entry = entries.find(
        /** Checks whether the tracked row passes the outline depth setting. @param row - Candidate tree item. @returns Whether it is tracked. */
        (row) => row.id === id,
      );
      if (!entry) return;
      const focused =
        entry.type === "outline" && tree.GetOutlineTracking() === OutlineTrackingMode.Focus;
      const closed = new Set(collapsed);
      if (focused)
        for (const row of entries) if (row.parent === "outline" && row.children) closed.add(row.id);
      setCollapsed(expandAncestors(entries, [id], focused ? closed : collapsed));
      setSelected(id);
      if (multiple) setExtended([id]);
      selectionAnchor.current = id;
      trackedScroll.current = id;
    },
  );
  useEffect(
    /** Observes native cursor and focus activity in the active document. @returns Listener cleanup. */
    () => {
      if (!visible) return;
      return view.GetWrtShell().Subscribe(
        /** Tracks either a standalone cursor event or a committed selection transaction. @param hint - Current Writer state notification. @returns Nothing. */
        (hint) => {
          if (
            hint.kind === "cursor-selection-changed" ||
            (hint.kind === "model-transaction" &&
              hint.hints.some(
                /** Detects a cursor notification in the model transaction. @param change - Original atomic hint. @returns Whether the cursor changed. */
                (change) => change.kind === "cursor-selection-changed",
              ))
          )
            trackDocumentCursor();
        },
      );
    },
    [view, visible],
  );
  const trackSearch = useEffectEvent(
    /** Projects Find All's marked ranges onto the native Outline root. @param findAll - Whether the search selected all matches. @returns Nothing. */ (
      findAll: boolean,
    ) => {
      trackDocumentCursor(true);
      if (!findAll) return;
      if (root === undefined) setSelected(null);
      if (root !== "outline") return;
      const matches = tree.GetOutlinesWithSelection();
      if (matches === undefined) return;
      const entries = getRows(tree.GetContents(), new Set(), root, label);
      const ids: string[] = [];
      for (const row of entries) if (matches.has(row.id)) ids.push(row.id);
      setExtended(ids);
      setSelected(ids[0] ?? null);
      selectionAnchor.current = ids[0] ?? "";
      trackedScroll.current = ids[0];
      setCollapsed(expandAncestors(entries, ids, collapsed));
    },
  );
  useEffect(
    /** Subscribes to native Navigator search notifications even when labels are quiet. @returns Listener cleanup. */ () =>
      visible ? view.GetSearch().SubscribeNavigator(trackSearch) : undefined,
    [view, visible],
  );

  useEffect(
    /** Resumes tracking when focus returns to the document even without moving its cursor. @returns Listener cleanup. */
    () => {
      if (!visible) return;
      const owner = editingHost.current?.ownerDocument;
      const lifetime = new AbortController();
      /** Checks settled focus after browser selection projection can briefly focus the editor. @returns Nothing. */
      function onFocus(): void {
        queueMicrotask(
          /** Tracks the final focus owner only while this view is mounted. @returns Nothing. */ () => {
            if (!lifetime.signal.aborted) trackDocumentCursor();
          },
        );
      }
      owner?.addEventListener("focusin", onFocus, { signal: lifetime.signal });
      return /** Releases the document focus listener and pending tracking. @returns Nothing. */ () =>
        lifetime.abort();
    },
    [editingHost, visible],
  );
  useLayoutEffect(
    /** Reveals the tracked row after its ancestors are rendered. @returns Nothing. */
    () => {
      const id = trackedScroll.current;
      if (id === undefined || id !== selected) return;
      trackedScroll.current = undefined;
      const entry = rowRefs.current.get(id);
      if (entry) revealTreeRow(entry);
    },
    [selected, collapsed],
  );

  /** Closes the child window and restores focus to Writer. @returns Nothing. */
  function close(): void {
    view.ToggleNavigator();
    focusDocument();
  }

  /** Shows the position the native cursor has moved to. @param alignment - Align a directly activated heading at the viewport top. @returns Nothing. */
  function reveal(alignment?: "outline"): void {
    focusDocument();
    queueWriterCursorReveal(editingHost, alignment);
  }

  /** Expands or collapses the selected native tree row. @param row - Content heading or group. @returns Nothing. */
  function toggle(row: NavigatorRow): void {
    if (row.children) toggleBranch(row, [row.id]);
  }

  /** Activates a content row through the actual Writer cursor. @param row - Existing tree entry. @param selectTo - Extend from the Writer cursor. @returns Nothing. */
  function activate(row: NavigatorRow, selectTo = false): void {
    if (row.group) toggle(row);
    else if (selectTo ? tree.SelectToContent(row.id) : tree.GotoContent(row.id)) {
      reveal(!selectTo && row.type === "outline" ? "outline" : undefined);
    }
  }

  /** Updates the shared outline level from either native control. @param level - Selected visible depth. @returns Nothing. */
  function changeOutlineLevel(level: number): void {
    tree.SetOutlineLevel(level);
    setOutlineLevel(level);
  }

  /** Deletes the row or its bookmark category through the existing native history owner. @param row - Selected bookmark row or group. @returns Nothing. */
  function removeBookmarks(row: NavigatorRow): void {
    if (!tree.DeleteBookmarks(row.group ? undefined : row.id)) return;
    setSelected("bookmark");
    reveal();
  }

  /** Routes an editable entry through the original dialog or annotation editor. @param row - Target content entry. @returns Nothing. */
  function editContent(row: NavigatorRow): void {
    if (row.type === "section") {
      tree.GotoContent(row.id);
      const command = WRITER_COMMAND_IDS.editRegion;
      const name = new SfxStringItem(getWriterSlotId(command), row.title);
      try {
        view.Execute(command, [name]);
      } finally {
        name.Dispose();
      }
      return;
    }
    if (row.type === "table" && tree.GotoContent(row.id))
      view.Execute(WRITER_COMMAND_IDS.tableDialog);
    else if (row.type === "hyperlink" && tree.SelectHyperlink(row.id))
      view.Execute(WRITER_COMMAND_IDS.editHyperlink);
    else if (row.type === "comment") tree.EditComment(row.id);
  }

  /** Checks row-level guards shared by keyboard and popup removal. @param row - Selected content. @returns Whether removal is offered. */
  function canDeleteEntry(row: NavigatorRow): boolean {
    if (readOnly || row.group || row.invisible || row.protected) return false;
    switch (row.type) {
      case "table":
        return tree.CanDeleteTable(row.id);
      case "frame":
      case "graphic":
        return tree.CanDeleteFlyContent(row.type, row.id);
      case "reference":
        return tree.CanDeleteReferences(row.id);
      case "section":
        return tree.CanDeleteRegions(row.id);
      default:
        return row.type === "hyperlink" || row.type === "bookmark" || row.type === "comment";
    }
  }
  /** Removes a represented Navigator entry through its native owner. @param row - Target content or group. @returns Nothing. */
  function deleteContent(row: NavigatorRow): void {
    if (row.type === "table") {
      if (row.group) {
        if (tree.DeleteTables()) reveal();
      } else if (tree.GotoContent(row.id)) {
        const result = view.Execute(WRITER_COMMAND_IDS.deleteTable);
        if (result.status === "executed" && result.value === true) reveal();
      }
    } else if (row.type === "frame" || row.type === "graphic") {
      if (tree.DeleteFlyContent(row.type, row.group ? undefined : row.id)) reveal();
    } else if (row.type === "hyperlink" && tree.SelectHyperlink(row.id)) {
      view.Execute(WRITER_COMMAND_IDS.removeHyperlink);
      reveal();
    } else if (row.type === "section") {
      if (tree.DeleteRegions(row.group ? undefined : row.id)) {
        setSelected("section");
        reveal();
      }
    } else if (row.type === "reference") {
      if (tree.DeleteReferences(row.group ? undefined : row.id)) {
        setSelected("reference");
        reveal();
      }
    } else if (row.type === "comment") {
      if (row.group) void tree.DeleteComments();
      else if (tree.DeleteComment(row.id)) reveal();
    }
  }

  /** Selects a tree row and applies extended selection in the heading root. @param row - Newly active entry. @param extend - Include the range from the selection anchor. @param primary - Toggle an entry or add a range. @returns Nothing. */
  function select(row: NavigatorRow, extend = false, primary = false): void {
    setSelected(row.id);
    if (!multiple) return;
    if (extend) {
      const position = rows.indexOf(row);
      const anchor = rows.findIndex(
        /** Resolves the current selection anchor. @param entry - Visible row. @returns Whether this is the anchor. */
        (entry) => entry.id === selectionAnchor.current,
      );
      const start = anchor < 0 ? position : anchor;
      const range = rows.slice(Math.min(start, position), Math.max(start, position) + 1).map(
        /** Uses stable tree identities to retain the selected range after edits. @param entry - Visible row in the range. @returns Row identity. */
        (entry) => entry.id,
      );
      setExtended(primary ? [...new Set([...extended, ...range])] : range);
    } else {
      selectionAnchor.current = row.id;
      setExtended(
        !primary
          ? [row.id]
          : selectedIds.has(row.id)
            ? extended.filter(
                /** Removes the toggled identity. @param id - Selected row. @returns Whether it remains selected. */
                (id) => id !== row.id,
              )
            : [...extended, row.id],
      );
    }
  }

  /** Switches to or from native content root navigation with its matching selection mode. @returns Nothing. */
  function toggleRoot(): void {
    if (root) {
      tree.SetRootType();
      setExtended([]);
      return;
    }
    if (!selectedRow) return;
    tree.SetRootType(selectedRow.type);
    selectionAnchor.current = selectedRow.id;
    setExtended([selectedRow.id]);
  }

  /** Applies the selected headings and reveals the retained native outline rows. @param command - Heading toolbar action. @param withChildren - Whether descendants move with their parent. @param selection - Heading identities when a native popup opened. @returns Nothing. */
  function runHeadingCommand(
    command: SwNavigatorHeadingCommand,
    withChildren: boolean,
    selection: readonly string[] = headings,
  ): void {
    let retained: readonly string[];
    headingCommandActive.current = true;
    try {
      retained = tree.ExecCommand(selection, command, withChildren);
    } finally {
      headingCommandActive.current = false;
    }
    if (retained.length === 0) return;
    if (!multiple) {
      reveal();
      return;
    }
    headingCommandActive.current = true;
    setExtended(retained);
    const active =
      selected !== null && retained.includes(selected) ? selected : (retained[0] ?? "");
    setSelected(active);
    selectionAnchor.current = active;
    setCollapsed(
      expandAncestors(getRows(tree.GetContents(), new Set(), root, label), retained, collapsed),
    );
  }

  /** Applies native tree navigation and activation keys. @param event - Focused tree key action. @returns Nothing. */
  function handleTreeKey(event: KeyboardEvent<HTMLUListElement>): void {
    if (selectedRow && (event.key === "ContextMenu" || (event.shiftKey && event.key === "F10"))) {
      event.preventDefault();
      event.stopPropagation();
      const rect = rowRefs.current.get(selectedRow.id)?.getBoundingClientRect();
      if (rect) openContextMenu(selectedRow, { x: rect.left, y: rect.bottom });
      return;
    }
    if (!selectedRow) return;
    const primary = event.ctrlKey || event.metaKey;
    // SwContentTree dispatches from FirstSelected, while activation uses GetCurEntry.
    const firstSelected = rows.find(
      /** Finds the first selection in tree order. @param row - Visible entry. @returns Selection state. */
      (row) => selectedIds.has(row.id),
    );
    if (primary && (event.code === "NumpadMultiply" || event.key === "*")) {
      event.preventDefault();
      event.stopPropagation();
      if (firstSelected)
        toggleBranch(firstSelected, expandableBranch(firstSelected), undefined, selectedRow);
      return;
    }
    if (primary && !selectedRow.group && selectedRow.type === "outline") {
      const command = headingKeys.get(event.key);
      if (command) {
        event.preventDefault();
        event.stopPropagation();
        if (!readOnly) runHeadingCommand(command, !event.shiftKey);
        return;
      }
    }
    if (
      multiple &&
      primary &&
      !event.altKey &&
      !event.shiftKey &&
      (event.key.toLowerCase() === "a" || event.code === "NumpadDivide" || event.key === ",")
    ) {
      event.preventDefault();
      event.stopPropagation();
      selectionAnchor.current = selectedRow.id;
      setExtended(
        event.key === ","
          ? []
          : rows.map(
              /** Selects all visible rows in the heading root. @param row - Mounted outline tree entry. @returns Row identity. */
              (row) => row.id,
            ),
      );
      return;
    }
    const index = rows.indexOf(selectedRow);
    let next: NavigatorRow | undefined;
    let page = 0;
    switch (event.key) {
      case "PageUp":
      case "PageDown": {
        if (primary || event.altKey) return;
        const height = rowRefs.current.get(selectedRow.id)?.getBoundingClientRect().height;
        if (!height) return;
        const view = treeViewport(event.currentTarget);
        // SvImpLBox sets visible size to the full row count minus one, then
        // subtracts one more for the page step.
        const step = Math.max(0, Math.floor((view.bottom - view.top) / height) - 2);
        const destination =
          event.key === "PageUp"
            ? Math.max(0, index - step)
            : Math.min(rows.length - 1, index + step);
        page = step * height;
        if (destination !== index) next = rows[destination];
        break;
      }
      case "ArrowDown":
      case "ArrowUp":
        if (event.altKey) return;
        // VCL still applies selection changes at the first or last entry.
        next = rows[index + (event.key === "ArrowDown" ? 1 : -1)] ?? selectedRow;
        break;
      case "Home":
        next = rows[0];
        break;
      case "End":
        next = rows.at(-1);
        break;
      case "+":
      case "-": {
        if (event.altKey) return;
        const collapse = event.key === "-";
        if (!selectedRow.children || (collapse && collapsed.has(selectedRow.id))) break;
        let owner = selectedRow;
        // SvImpLBox::CollapseTo stops below a single content root.
        if (primary && collapse && root && owner.level > 2) {
          for (let i = index - 1; i >= 0; i--) {
            const ancestor = rows[i];
            if (ancestor?.level === 2) {
              owner = ancestor;
              break;
            }
          }
        }
        const recursive = primary && !(collapse && root && owner.group);
        toggleBranch(owner, recursive ? expandableBranch(owner) : [owner.id], collapse);
        if (owner !== selectedRow) next = owner;
        break;
      }
      case "ArrowRight":
        if (event.altKey) return;
        if (collapsed.has(selectedRow.id)) toggle(selectedRow);
        break;
      case "ArrowLeft":
        if (event.altKey) return;
        if (selectedRow.children && !collapsed.has(selectedRow.id)) toggle(selectedRow);
        else
          next = rows.find(
            /** Finds the original parent row. @param row - Visible entry. @returns Whether it is the parent. */
            (row) => row.id === selectedRow.parent,
          );
        break;
      case " ":
        if (multiple && primary && !event.shiftKey && !event.altKey)
          select(selectedRow, false, true);
        break;
      case "Enter":
        if (firstSelected && !event.altKey) {
          if (primary && !event.shiftKey) toggleRoot();
          else if (!primary && !event.shiftKey && firstSelected.group && firstSelected.children)
            toggleBranch(firstSelected, [firstSelected.id], undefined, selectedRow);
          else if (!primary && !selectedRow.group) activate(selectedRow, event.shiftKey);
        }
        break;
      case "Delete":
        // SwContentTree::KeyInputHdl never routes these category rows to Delete All.
        if (
          firstSelected &&
          !primary &&
          !event.shiftKey &&
          !event.altKey &&
          canDeleteEntry(firstSelected)
        ) {
          if (firstSelected.type === "bookmark") removeBookmarks(firstSelected);
          else deleteContent(firstSelected);
        }
        break;
      default:
        return;
    }
    event.preventDefault();
    event.stopPropagation();
    if (!next) return;
    if (multiple && primary && (!event.shiftKey || event.key === "-")) setSelected(next.id);
    else select(next, event.shiftKey, primary);
    const entry = rowRefs.current.get(next.id);
    entry?.focus({ preventScroll: true });
    if (entry) revealTreeRow(entry, page);
  }

  /** Opens the original content-type popup against a selected tree row. @param row - Row receiving the popup request. @param position - Browser device point. @returns Nothing. */
  function openContextMenu(row: NavigatorRow, position: CommandPopupMenuProps["position"]): void {
    if (row.invisible && (row.type !== "section" || row.group)) return;
    const alreadySelected = selectedIds.has(row.id);
    if (!alreadySelected) select(row, false, false);
    rowRefs.current.get(row.id)?.focus({ preventScroll: true });
    setPopup({
      rowId: row.id,
      position,
      items: menuItems(row, alreadySelected ? headings : [row.id]),
    });
  }

  /** Applies a disclosure or a recursive branch command.
   * @param row - Root of the affected branch.
   * @param branch - Expandable identities in document order.
   * @param close - Explicit keypad direction, or toggle based on expansion.
   * @param cursor - Keyboard cursor to retain when outside the collapsed subtree.
   * @returns Nothing.
   */
  function toggleBranch(
    row: NavigatorRow,
    branch: readonly string[],
    close?: boolean,
    cursor = row,
  ): void {
    if (!branch.length) return;
    const next = new Set(collapsed);
    const collapse =
      close ??
      branch.every(
        /** Checks existing state. @param id - Row. @returns Whether expanded. */ (id) =>
          !collapsed.has(id),
      );
    // CollapsingEntry clears the range anchor. EntryCollapsed reselects
    // the surviving cursor so hidden headings cannot rejoin later commands.
    if (collapse) {
      let survivor = cursor;
      if (cursor !== row) {
        const cursorIndex = rows.indexOf(cursor);
        for (let i = rows.indexOf(row) + 1; i <= cursorIndex; i++) {
          const entry = rows[i];
          if (!entry || entry.level <= row.level) break;
          if (entry === cursor) survivor = row;
        }
      }
      select(survivor);
      if (cursor !== survivor) {
        const entry = rowRefs.current.get(survivor.id);
        entry?.focus({ preventScroll: true });
        if (entry) revealTreeRow(entry);
      }
    }
    for (const id of branch)
      if (collapse) next.add(id);
      else next.delete(id);
    setCollapsed(next);
  }

  /** Finds every expandable row in the requested branch. @param row - Current outline entry. @returns Original expandable branch identities. */
  function expandableBranch(row: NavigatorRow): string[] {
    if (!row.children) return [];
    const entries = getRows(tree.GetContents(), new Set(), root, label);
    const index = entries.findIndex(
      /** Locates the subtree start in the full depth-limited tree. @param entry - Complete tree row. @returns Whether it is the root. */
      (entry) => entry.id === row.id,
    );
    const branch = [row.id];
    for (let i = index + 1; i < entries.length; i++) {
      const entry = entries[i];
      if (!entry || entry.level <= row.level) break;
      if (entry.children) branch.push(entry.id);
    }
    return branch;
  }

  /** Collapses categories while retaining descendant expansion state. @param row - Context row. @param categories - Open categories. @returns Nothing. */
  function collapseCategories(row: NavigatorRow, categories: readonly NavigatorRow[]): void {
    const next = new Set(collapsed);
    for (const category of categories) next.add(category.id);
    setCollapsed(next);
    setSelected(row.type);
    rowRefs.current.get(row.type)?.focus({ preventScroll: true });
  }

  /** Projects the current tree's native context action state. @param row - Owning menu row. @param selection - Heading selection at popup admission. @returns Connected menu entries. */
  function menuItems(
    row: NavigatorRow,
    selection: readonly string[],
  ): ReturnType<typeof getWriterNavigatorMenuItems> {
    const branch = row.type === "outline" ? expandableBranch(row) : [];
    const allExpanded = branch.length
      ? branch.every(
          /** Tests whether the native branch contains any closed parent. @param id - Expandable row. @returns Whether it is open. */
          (id) => !collapsed.has(id),
        )
      : undefined;
    const categories = rows.filter(
      /** Collects open top-level categories without changing their descendants. @param entry - Visible row. @returns Whether it is a category to collapse. */
      (entry) => entry.group && entry.children && !collapsed.has(entry.id),
    );
    return getWriterNavigatorMenuItems(tree, {
      type: row.type,
      group: row.group,
      allExpanded,
      canCollapseCategories: root === undefined && categories.length > 0,
      hasContents: !row.group || row.children === true,
      invisible: row.invisible === true,
      canDeleteRegions:
        row.type === "section" && tree.CanDeleteRegions(row.group ? undefined : row.id),
      canDeleteReferences:
        row.type === "reference" && tree.CanDeleteReferences(row.group ? undefined : row.id),
      regionActions:
        row.type === "section" && !row.group ? tree.GetRegionActions(row.id) : undefined,
      toggleRegionFlag:
        /** Toggles the section state and reveals the resulting cursor. @param flag - Original menu property. @returns Nothing. */
        (flag) => {
          if (tree.ToggleRegionFlag(row.id, flag)) reveal();
        },
      readOnly,
      canDeleteFly:
        (row.type === "frame" || row.type === "graphic") &&
        tree.CanDeleteFlyContent(row.type, row.group ? undefined : row.id),
      canDeleteTable: row.type === "table" && tree.CanDeleteTable(row.group ? undefined : row.id),
      tableProtection:
        row.type === "table" && !row.group ? tree.GetTableProtection(row.id) : undefined,
      unprotectTable:
        /** Clears the actual selected table's box protection. @returns Nothing. */
        () => {
          if (tree.UnProtectTable(row.id)) reveal();
        },
      label,
      toggleOutlineBranch:
        /** Applies the native expand or collapse operation to the whole outline branch. @returns Nothing. */ () => {
          toggleBranch(row, branch);
        },
      goTo: /** Moves the Writer cursor to the content entry. @returns Nothing. */ () =>
        activate(row),
      selectContent: /** Selects the native table or section content. @returns Nothing. */ () => {
        if (row.type === "section") {
          if (tree.SelectRegion(row.id)) reveal();
          return;
        }
        if (!tree.GotoContent(row.id)) return;
        if (view.Execute(WRITER_COMMAND_IDS.selectTable).status === "executed") reveal();
      },
      runHeadingCommand:
        /** Applies a native context action with sublevels. @param command - Original heading operation. @returns Nothing. */ (
          command,
        ) => runHeadingCommand(command, true, selection),
      deleteBookmarks:
        /** Reuses the toolbar action for the same selected bookmark target. @returns Nothing. */ () =>
          removeBookmarks(row),
      editContent: /** Opens the original editor for the selected entry. @returns Nothing. */ () =>
        editContent(row),
      renameContent: /** Opens the native editable table label. @returns Nothing. */ () =>
        setRenaming(row.id),
      deleteContent:
        /** Removes the selected content through its native action. @returns Nothing. */ () =>
          deleteContent(row),
      setOutlineLevel: changeOutlineLevel,
      collapseCategories:
        /** Collapses the current tree's top-level categories. @returns Nothing. */ () =>
          collapseCategories(row, categories),
    });
  }

  const title = label("title", "Navigator");
  const levelsTitle = label("outline-level", "Show Up to Outline Level");
  return (
    <section
      aria-label={title}
      role="dialog"
      hidden={!visible}
      className={
        visible
          ? "office-dialog-panel absolute top-4 right-4 z-30 !max-h-[calc(100%-2rem)] w-72 [@media(max-height:36rem)]:fixed [@media(max-height:36rem)]:z-50 print:!hidden"
          : "hidden"
      }
      onKeyDown={
        /** Closes the original Navigator window on its cancel key. @param event - Navigator key action. @returns Nothing. */
        (event) => {
          if (event.key !== "Escape") return;
          event.preventDefault();
          event.stopPropagation();
          close();
        }
      }
    >
      <div className="flex shrink-0 items-center justify-between border-b border-slate-200 bg-slate-50 px-3 py-2">
        <h2 className="font-semibold">{title}</h2>
        <button
          type="button"
          aria-label={label("close", "Close Navigator")}
          className="rounded p-1 hover:bg-slate-200"
          onClick={close}
        >
          <X size={16} />
        </button>
      </div>
      <div
        role="toolbar"
        aria-label={label("navigation", "Navigation")}
        className="flex shrink-0 flex-wrap items-center gap-1.5 border-b border-slate-200 p-2"
      >
        <WriterNavigatorNavigation
          view={view}
          editingHost={editingHost}
          label={label}
          selectType={
            /** Selects the matching native category without altering document selection. @param type - Navigation element. @returns Nothing. */
            (type) => {
              const category = {
                [SwNavigationElement.Table]: "table",
                [SwNavigationElement.Frame]: "frame",
                [SwNavigationElement.Graphic]: "graphic",
                [SwNavigationElement.Heading]: "outline",
                [SwNavigationElement.Bookmark]: "bookmark",
                [SwNavigationElement.Section]: "section",
                [SwNavigationElement.Comment]: "comment",
                [SwNavigationElement.IndexEntry]: "index",
              } as const;
              if (!(type in category)) return;
              const row = rows.find(
                /** Finds the existing category in the current tree. @param entry - Current entry. @returns Whether it is the requested category. */
                (entry) => entry.group && entry.type === category[type as keyof typeof category],
              );
              if (row) select(row);
            }
          }
        />
        <button
          type="button"
          aria-label={label("content-view", "Content Navigation View")}
          title={label("content-view", "Content Navigation View")}
          aria-pressed={root !== undefined}
          className="ml-auto rounded p-1 hover:bg-slate-100 aria-pressed:bg-slate-200"
          onClick={toggleRoot}
        >
          <RootIcon />
        </button>
        <button
          type="button"
          aria-label={levelsTitle}
          title={levelsTitle}
          className={officeToolbarMenuButtonClassName}
          {...levels.triggerProps}
          onKeyDown={
            /** Opens the native menu from a focused toolbar button. @param event - Toolbar key. @returns Nothing. */
            (event) => {
              if (
                event.altKey ||
                event.ctrlKey ||
                event.metaKey ||
                event.shiftKey ||
                event.nativeEvent.isComposing ||
                !["ArrowDown", "ArrowUp"].includes(event.key)
              )
                return;
              event.preventDefault();
              levels.open(event.currentTarget, false);
            }
          }
        >
          <OutlineLevelsIcon />
          <ToolboxDropdownArrow />
        </button>
        {visible &&
          levels.position &&
          createPortal(
            <CommandPopupMenu
              ariaLabel={levelsTitle}
              position={levels.position}
              commandSource={commandSource}
              getCommandResource={
                /** Resolves command labels for the Navigator popup. @param url - Command URL. @returns Display resource. */
                (url) => selectWriterPopupCommandResource(localization, url)
              }
              items={outlineLevelItems(outlineLevel, changeOutlineLevel)}
              onClose={levels.close}
              resolveArguments={resolveArguments}
            />,
            document.body,
          )}
      </div>
      {/* Keep the first click on a heading from shifting its row during double-click. */}
      <div
        role="toolbar"
        aria-label={
          bookmarkRow
            ? label("bookmark-tools", "Bookmark Tools")
            : label("heading-tools", "Heading Tools")
        }
        className={`flex min-h-8 shrink-0 items-center gap-1.5 border-b border-slate-200 px-2 py-1 ${headings.length > 0 || deleteBookmark || editBookmark ? "" : "invisible"}`}
      >
        {!bookmarkRow &&
          headingTools.map(
            /** Renders the original selection-specific heading buttons in toolbar order. @param tool - Original ID, tooltip and browser icon. @returns Native button. */
            ([command, fallback, Icon]) => {
              const title = label(command, fallback);
              return (
                <button
                  key={command}
                  disabled={readOnly}
                  type="button"
                  aria-label={title}
                  title={title}
                  className="rounded p-1 hover:bg-slate-100"
                  onClick={
                    /** Runs the heading button, excluding sublevels with the primary modifier alone. @param event - Original pointer or keyboard activation. @returns Nothing. */
                    (event) => {
                      const withoutChildren =
                        event.ctrlKey !== event.metaKey && !event.shiftKey && !event.altKey;
                      runHeadingCommand(command, !withoutChildren);
                    }
                  }
                >
                  <Icon size={16} />
                </button>
              );
            },
          )}
        {editBookmark && (
          <button
            type="button"
            aria-label={label("edit-bookmark", "Edit Bookmark")}
            title={label("edit-bookmark", "Edit Bookmark")}
            className="rounded p-1 hover:bg-slate-100"
            onClick={
              /** Dispatches the source EditBookmark slot with the selected mark name. @returns Nothing. */
              () => {
                view.Execute(WRITER_COMMAND_IDS.editBookmark, { Bookmark: bookmarkRow.title });
              }
            }
          >
            <Pencil size={16} />
          </button>
        )}
        {deleteBookmark && (
          <button
            type="button"
            aria-label={
              bookmarkRow.group
                ? label("delete-all-bookmarks", "Delete All Bookmarks")
                : label("delete-bookmark", "Delete Bookmark")
            }
            title={
              bookmarkRow.group
                ? label("delete-all-bookmarks", "Delete All Bookmarks")
                : label("delete-bookmark", "Delete Bookmark")
            }
            className="rounded p-1 hover:bg-slate-100"
            onClick={
              /** Deletes the selected mark or all marks under the Bookmark category. @returns Nothing. */
              () => removeBookmarks(bookmarkRow)
            }
          >
            <RemoveIcon />
          </button>
        )}
      </div>
      <ul
        ref={treeRef}
        tabIndex={rows.length === 0 ? 0 : -1}
        role="tree"
        aria-label={label("content", "Document content")}
        aria-multiselectable={multiple || undefined}
        className="min-h-20 flex-1 overflow-auto overscroll-contain p-2 text-sm"
        onKeyDown={handleTreeKey}
      >
        {rows.map(
          /** Presents a retained native tree row. @param row - Content or group. @returns Accessible tree item. */
          (row) => (
            <li
              key={row.id}
              role="treeitem"
              aria-level={row.level}
              aria-selected={selectedIds.has(row.id)}
              aria-disabled={row.invisible || undefined}
              aria-expanded={row.children ? !collapsed.has(row.id) : undefined}
              tabIndex={selectedRow?.id === row.id ? 0 : -1}
              className="flex min-h-7 cursor-default select-none items-center gap-1 truncate rounded pe-1 hover:bg-slate-50 aria-selected:bg-indigo-50 aria-disabled:opacity-50"
              style={{ paddingInlineStart: (row.level - 1 + (row.indent ?? 0)) * 14 }}
              ref={
                /** Registers the live row for native keyboard focus. @param item - Mounted item. @returns Nothing. */
                (item) => {
                  if (item) rowRefs.current.set(row.id, item);
                  else rowRefs.current.delete(row.id);
                }
              }
              onFocus={
                /** Selects the focused entry. @returns Nothing. */ () => setSelected(row.id)
              }
              onClick={
                /** Selects a row with native extending and toggling modifiers. @param event - Pointer event. @returns Nothing. */
                (event) => {
                  select(row, event.shiftKey, event.ctrlKey || event.metaKey);
                  if (row.group && !event.shiftKey && !event.ctrlKey && !event.metaKey) toggle(row);
                }
              }
              onContextMenu={
                /** Opens the Writer tree's row-specific popup. @param event - Context request. @returns Nothing. */
                (event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  openContextMenu(row, { x: event.clientX, y: event.clientY });
                }
              }
              onDoubleClick={
                /** Activates a content entry. @param event - Mouse action. @returns Nothing. */ (
                  event,
                ) => {
                  if (!row.group) activate(row, event.shiftKey);
                }
              }
            >
              {row.children ? (
                <span
                  aria-hidden="true"
                  className="flex w-4 shrink-0 justify-center"
                  onClick={
                    /** Toggles the original disclosure target independently from content activation. @param event - Pointer event. @returns Nothing. */
                    (event) => {
                      event.stopPropagation();
                      if (!multiple) setSelected(row.id);
                      toggle(row);
                    }
                  }
                >
                  {collapsed.has(row.id) ? <ChevronRight size={13} /> : <ChevronDown size={13} />}
                </span>
              ) : (
                <span aria-hidden="true" className="w-4 shrink-0" />
              )}
              {row.group && createElement(categoryIcons[row.type])}
              {row.hidden && <EyeOff aria-hidden="true" size={13} />}
              {row.protected && <LockKeyhole aria-hidden="true" size={13} />}
              {renaming === row.id ? (
                <WriterNavigatorRename
                  title={row.title}
                  label={
                    row.type === "graphic"
                      ? label("image-name", "Image name")
                      : row.type === "frame"
                        ? label("frame-name", "Frame name")
                        : label("table-name", "Table name")
                  }
                  onComplete={
                    /** Commits the native table rename and returns focus to the tree. @param name - New name or canceled edit. @returns Nothing. */
                    (name) => {
                      setRenaming(undefined);
                      if (name !== undefined) tree.RenameContent(row.id, name);
                      rowRefs.current.get(row.id)?.focus({ preventScroll: true });
                    }
                  }
                />
              ) : (
                <span className={row.group ? "truncate font-semibold" : "truncate"}>
                  {row.title}
                </span>
              )}
            </li>
          ),
        )}
      </ul>
      {visible &&
        popup &&
        popupRow &&
        createPortal(
          <CommandPopupMenu
            ariaLabel={label("context-menu", "Navigator context menu")}
            commandSource={commandSource}
            getCommandResource={
              /** Resolves standard command labels for bindings-backed popup entries. @param url - Command URL. @returns Display resource. */
              (url) => selectWriterPopupCommandResource(localization, url)
            }
            items={popup.items}
            position={popup.position}
            onClose={
              /** Dismisses the current Navigator popup. @returns Nothing. */ () =>
                setPopup(undefined)
            }
            resolveArguments={resolveArguments}
          />,
          document.body,
        )}
    </section>
  );
}
