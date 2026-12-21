/** @fileoverview Presents the implemented Writer families of the native StyleListDeck. */
import {
  useContext,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import {
  ListOrdered,
  Pilcrow,
  RectangleHorizontal,
  Type,
  File,
  ListFilter,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import { formattingCommandIcons as icons } from "../../../framework/browser/presentation/formatting-command-icons";
import { useBrowserLocalization } from "../../../framework/browser/localization/browser-localization-context";
import {
  useBrowserCommandState,
  type BrowserCommandSurfaceProps,
} from "../../../framework/browser/presentation/command-surface";
import { CommandPopupMenu } from "../../../framework/browser/presentation/CommandPopupMenu";
import type { SwNumRule } from "../../source/core/doc/number";
import { defaultPageStyleName, GetPageStyleNames } from "../../source/core/doc/poolfmt-page";
import { SidebarFocusContext } from "../../../sfx2/browser/presentation/SidebarFocusManager";
import { KEY_SHIFT, KEY_MOD1, KEY_MOD2 } from "../../../vcl/keycodes";
import {
  SfxStyleFamily as Family,
  SfxStyleSearchBits as Search,
} from "../../../svl/inc/style-values";
import { SwGetPoolIdFromName as Pool } from "../../inc/SwGetPoolIdFromName";
import { GetParagraphListStyleNames } from "../../source/core/doc/poolfmt-num";
import { SwStyleNameMapper } from "../../source/core/doc/SwStyleNameMapper";
import {
  characterStyleCommand,
  frameStyleCommand,
  listStyleCommand,
  pageStyleCommand,
  paragraphStyleCommand,
} from "../../source/uibase/app/docst";
import {
  getStyleListFlags,
  getStyleListPreviewItemSet,
  makeStyleListTree,
  type WriterStyleTreeEntry,
  matchesStyleListFilters,
  noCharacterStyle,
  noListStyle,
} from "../../source/uibase/app/docstyle";
import type { SwView } from "../../source/uibase/uiview/view";
import { WRITER_COMMAND_IDS as commands } from "../../uiconfig/swriter/menubar/menubar-commands";
import { resolveWriterCommandArguments } from "./writer-command-presentation";
import { getWriterCommandResource } from "../../uiconfig/swriter/writer-command-resources";

import { StylePreviewRow } from "../../../svx/browser/tbxctrls/StylePreviewRow";
import {
  setStylesPreviewPreference,
  useStylesPreviewPreference,
} from "./use-writer-style-previews";

const families = [
  {
    id: Family.Para,
    uno: "ParagraphStyles",
    pool: Pool.TxtColl,
    icon: Pilcrow,
    label: "Paragraph Styles",
  },
  {
    id: Family.Char,
    uno: "CharacterStyles",
    pool: Pool.ChrFmt,
    icon: Type,
    label: "Character Styles",
  },
  {
    id: Family.Frame,
    uno: "FrameStyles",
    pool: Pool.FrmFmt,
    icon: RectangleHorizontal,
    label: "Frame Styles",
  },
  {
    id: Family.Page,
    uno: "PageStyles",
    pool: Pool.PageDesc,
    icon: File,
    label: "Page Styles",
  },
  {
    id: Family.Pseudo,
    uno: "NumberingStyles",
    pool: Pool.NumRule,
    icon: ListOrdered,
    label: "List Styles",
  },
] as const;

const styleFilters = [
  [Search.AllVisible, "All Styles"],
  [Search.Hidden, "Hidden Styles"],
  [Search.Used, "Applied Styles"],
  [Search.UserDefined, "Custom Styles"],
] as const;
const paragraphFilters = [
  ...styleFilters,
  [Search.Auto, "Automatic"],
  [Search.SwText, "Text Styles"],
  [Search.SwChapter, "Document Structure"],
  [Search.SwList, "List Styles"],
  [Search.SwIndex, "Index Styles"],
  [Search.SwExtra, "Special Styles"],
  [Search.SwHtml, "HTML Styles"],
  [Search.SwCondColl, "Conditional Styles"],
] as const;
const initialFilters = new Set([Search.AllVisible]);

/** Binds the style lists to native family state and original StyleApply arguments. @param props - View and command bindings. @returns Writer's Styles deck content. */
export function WriterStylesPanel({
  view,
  isActive,
  paragraphNames,
  commandSource,
  focusDocument,
}: Pick<BrowserCommandSurfaceProps, "commandSource"> & {
  readonly view: SwView;
  readonly isActive: boolean;
  readonly paragraphNames: readonly string[];
  readonly focusDocument: () => void;
}): React.JSX.Element {
  const panel = useRef<HTMLDivElement>(null);
  const familyButton = useRef<HTMLButtonElement>(null);
  const tree = useRef<HTMLUListElement>(null);
  const listId = useId();
  const preview = useStylesPreviewPreference();
  const filterButton = useRef<HTMLButtonElement>(null);
  const filterPanel = useRef<HTMLDivElement>(null);
  const filterPopover = useId();
  const listModifier = useRef(0);
  const typeahead = useRef<{ family: Family; key: string; time: number } | undefined>(undefined);
  const focusManager = useContext(SidebarFocusContext);
  const focusRequest = view.GetStylesFocusRequest();
  const deckOpen = view.GetSidebarDeck().open;
  const [popup, setPopup] = useState<{ x: number; y: number; name: string; family: Family }>();
  const [selection, setSelection] = useState<{
    family: Family;
    current: string;
    name: string;
    rule?: SwNumRule;
  }>();
  const localization = useBrowserLocalization();
  const doc = view.GetDocShell().GetDoc();
  const shell = view.GetWrtShell();
  const frame = shell.GetSelectedFlyFrame();
  const characterState = useBrowserCommandState(commandSource, characterStyleCommand);
  const paragraphState = useBrowserCommandState(commandSource, paragraphStyleCommand);
  const frameState = useBrowserCommandState(commandSource, frameStyleCommand);
  const pageState = useBrowserCommandState(commandSource, pageStyleCommand);
  const listState = useBrowserCommandState(commandSource, listStyleCommand);
  const editStyleState = useBrowserCommandState(commandSource, commands.editStyle);
  const newStyleState = useBrowserCommandState(commandSource, commands.styleNewByExample);
  const updateStyleState = useBrowserCommandState(commandSource, commands.styleUpdateByExample);
  const states = {
    [Family.Char]: characterState,
    [Family.Para]: paragraphState,
    [Family.Frame]: frameState,
    [Family.Page]: pageState,
    [Family.Pseudo]: listState,
  };
  const requested = view.GetStylesFamily();
  const family =
    families.find(
      /** Preserves the chosen available family. @param entry - Family resource. @returns Whether selected. */
      (entry) => entry.id === requested && states[entry.id].enabled,
    ) ?? families[0];
  const state = states[family.id];
  const current = typeof state.value === "string" ? state.value : "";
  const names = new Set(
    family.id === Family.Para
      ? paragraphNames
      : family.id === Family.Pseudo
        ? [noListStyle, ...GetParagraphListStyleNames(doc)]
        : family.id === Family.Char
          ? [
              noCharacterStyle,
              ...SwStyleNameMapper.GetChrFormatUINameArray(),
              ...SwStyleNameMapper.GetHTMLChrFormatUINameArray(),
            ]
          : family.id === Family.Page
            ? GetPageStyleNames(doc)
            : SwStyleNameMapper.GetFrameFormatUINameArray(),
  );
  if (family.id === Family.Char)
    for (const style of doc.GetCharFormats())
      if (style !== doc.GetDfltCharFormat()) names.add(style.GetName());
  if (family.id === Family.Frame)
    for (const style of doc.GetFrameFormats())
      if (style !== doc.GetDfltFrameFormat() && !style.IsAuto()) names.add(style.GetName());
  const filters = view.GetStylesFilters(family.id) ?? initialFilters;
  const hierarchical = view.IsStylesHierarchical();
  for (const name of names)
    if (!matchesStyleListFilters(doc, family.id, name, filters, hierarchical)) names.delete(name);
  const defaultName =
    family.id === Family.Para
      ? doc.GetDfltTextFormatColl().GetName()
      : family.id === Family.Char
        ? noCharacterStyle
        : family.id === Family.Page
          ? defaultPageStyleName
          : family.id === Family.Pseudo
            ? noListStyle
            : undefined;
  const collator = new Intl.Collator(doc.GetLocale(), { numeric: true });
  const sorted = [...names].sort(
    /** Keeps the default style first and orders other rows naturally. @param first - First style name. @param second - Second style name. @returns Sort order. */
    (first, second) =>
      first === defaultName ? -1 : second === defaultName ? 1 : collator.compare(first, second),
  );
  const roots = hierarchical
    ? makeStyleListTree(doc, family.id, sorted, filters.has(Search.Hidden))
    : sorted.map(
        /** Projects the same flat style owners without tree edges. @param name - Native label. @returns Flat row. */ (
          name,
        ) => ({
          name,
          hidden: getStyleListFlags(doc, family.id, name, false).hidden,
          children: [],
        }),
      );
  const visible = new Set<string>();
  if (hierarchical) collectVisibleStyles(roots, true);
  const highlighted =
    selection?.family === family.id && selection.current === current
      ? (selection.rule?.GetName() ?? selection.name)
      : current || (family.id === Family.Pseudo ? noListStyle : "");
  const selected = (hierarchical ? visible : names).has(highlighted) ? highlighted : "";
  const writable = !shell.GetViewOptions().IsReadonly() && !shell.HasReadonlyTableSelection();

  useLayoutEffect(
    /** Registers the native titleless panel entry before processing a ShowPanel request. @returns Panel cleanup. */ () => {
      const element = panel.current;
      if (!element || !focusManager) return;
      return focusManager.RegisterPanel({
        element,
        /** Enters the selected style family in the titleless panel. @returns Nothing. */
        focusContent: () => familyButton.current?.focus(),
      });
    },
    [focusManager],
  );

  useLayoutEffect(
    /** Focuses the reopened panel only for this active Writer view. @returns Nothing. */ () => {
      if (isActive && deckOpen && focusManager && view.TakeStylesFocusRequest(focusRequest))
        focusManager.GrabFocusPanel();
    },
    [view, focusRequest, focusManager, isActive, deckOpen],
  );

  /** Runs the original named family request for the selected row. @param name - Selected UI label. @returns Nothing. */
  function apply(name: string): void {
    if (
      !state.enabled ||
      !writable ||
      (family.id === Family.Frame ? !frame : !!frame) ||
      !names.has(name)
    )
      return;
    setSelection(undefined);
    commandSource.Execute(commands.styleApply, {
      Style: SwStyleNameMapper.FillProgName(name, family.pool),
      FamilyName: family.uno,
      ...(listModifier.current ? { KeyModifier: listModifier.current } : {}),
    });
    focusDocument();
  }

  const hasEditor =
    family.id === Family.Para ||
    family.id === Family.Char ||
    family.id === Family.Frame ||
    family.id === Family.Page ||
    family.id === Family.Pseudo;
  const popupStyle = popup && getStyleListFlags(doc, popup.family, popup.name, true);

  /** Retains the actual list-rule identity so editing its name keeps the row selected. @param name - Highlighted UI name. @returns Nothing. */
  function highlightStyle(name: string): void {
    const rule = family.id === Family.Pseudo ? doc.FindNumRulePtr(name) : undefined;
    setSelection({ family: family.id, current, name, ...(rule ? { rule } : {}) });
  }

  /** Posts the original style-list context action for the highlighted style. @param name - Selected UI name. @param x - Device x. @param y - Device y. @returns Nothing. */
  function openStyleContext(name: string, x: number, y: number): void {
    if (!names.has(name)) return;
    highlightStyle(name);
    focusStyleList(name);
    setPopup({ name, family: family.id, x, y });
  }

  /** Collects visible tree rows in keyboard navigation order. @param entries - Current rows. @param root - Whether these are root styles. @returns Nothing. */
  function collectVisibleStyles(entries: readonly WriterStyleTreeEntry[], root: boolean): void {
    for (const entry of entries) {
      visible.add(entry.name);
      if (view.IsStyleTreeRowExpanded(family.id, entry.name, root))
        collectVisibleStyles(entry.children, false);
    }
  }

  /** Focuses the active style row or list control in the current display mode. @param name - Optional tree row to focus. @returns Nothing. */
  function focusStyleList(name = selected): void {
    if (!hierarchical) {
      tree.current?.focus();
      findMountedStyleRow(name)?.scrollIntoView({ block: "nearest" });
      return;
    }
    (
      findMountedStyleRow(name) ??
      tree.current?.querySelector<HTMLLIElement>("[data-style-name]") ??
      tree.current
    )?.focus();
  }

  /** Finds a style row in the current list. @param name - Exact style name. @returns Mounted row if present. */
  function findMountedStyleRow(name: string): HTMLLIElement | undefined {
    const rows = tree.current?.querySelectorAll<HTMLLIElement>("[data-style-name]");
    return (
      rows &&
      Array.from(rows).find(
        /** Finds the named row without interpolating a style name into a selector. @param row - Mounted style row. @returns Whether this is the requested style. */
        (row) => row.dataset.styleName === name,
      )
    );
  }

  /** Captures the native mouse modifier shared by both lists. @param event - Pointer press. @returns Nothing. */
  function captureStyleModifier(event: MouseEvent<HTMLElement>): void {
    listModifier.current =
      (event.shiftKey ? KEY_SHIFT : 0) |
      (event.ctrlKey || event.metaKey ? KEY_MOD1 : 0) |
      (event.altKey ? KEY_MOD2 : 0);
  }

  /** Resolves an occupied tree row from an event target. @param target - Pointer or keyboard target. @returns Tree row when present. */
  function getTreeRow(target: EventTarget): HTMLLIElement | null {
    return target instanceof Element ? target.closest<HTMLLIElement>("[data-style-name]") : null;
  }

  /** Applies normal tree navigation and routes context actions through the existing command menu. @param event - Focused tree event. @returns Nothing. */
  function handleTreeKey(event: KeyboardEvent<HTMLUListElement>): void {
    const row = hierarchical
      ? getTreeRow(event.target)
      : findMountedStyleRow(selected || sorted[0] || "");
    const name = row?.dataset.styleName;
    if (!row || name === undefined) return;
    if (event.key === "ContextMenu" || (event.shiftKey && event.key === "F10")) {
      event.preventDefault();
      const bounds = row.getBoundingClientRect();
      openStyleContext(name, bounds.left, bounds.top);
      return;
    }
    const visibleRows = hierarchical ? Array.from(visible) : sorted;
    const index = hierarchical || selected ? visibleRows.indexOf(name) : -1;
    const expanded = row.getAttribute("aria-expanded");
    const group = row.parentElement;
    const parent = group?.parentElement?.closest<HTMLLIElement>("[data-style-name]");
    let next: string | undefined;
    switch (event.key) {
      case "Enter":
        apply(name);
        break;
      case "ArrowUp":
        next = visibleRows[index < 0 ? 0 : index - 1];
        break;
      case "ArrowDown":
        next = visibleRows[index + 1];
        break;
      case "PageUp":
      case "PageDown": {
        const step = Math.max(
          1,
          Math.floor(event.currentTarget.clientHeight / Math.max(1, row.offsetHeight)),
        );
        const destination = index + (event.key === "PageUp" ? -step : step);
        next = visibleRows[Math.max(0, Math.min(visibleRows.length - 1, destination))];
        break;
      }
      case "Home":
        next = visibleRows[0];
        break;
      case "End":
        next = visibleRows.at(-1);
        break;
      case "ArrowRight":
        if (!hierarchical) return;
        if (expanded === "false") view.SetStyleTreeRowExpanded(family.id, name, !parent, true);
        else if (expanded === "true") next = visibleRows[index + 1];
        break;
      case "ArrowLeft":
        if (!hierarchical) return;
        if (expanded === "true") view.SetStyleTreeRowExpanded(family.id, name, !parent, false);
        else next = parent?.dataset.styleName;
        break;
      default: {
        if (
          event.altKey ||
          event.ctrlKey ||
          event.metaKey ||
          event.nativeEvent.isComposing ||
          Array.from(event.key).length !== 1
        )
          return;
        const letter = event.key.toLocaleLowerCase(doc.GetLocale());
        const previous = typeahead.current;
        const prefix =
          previous?.family === family.id &&
          event.timeStamp - previous.time < 700 &&
          previous.key !== letter
            ? previous.key + letter
            : letter;
        typeahead.current = { family: family.id, key: prefix, time: event.timeStamp };
        const start = prefix === letter ? index + 1 : Math.max(0, index);
        next = [...visibleRows.slice(start), ...visibleRows.slice(0, start)].find(
          /** Searches accessible style names after the current row. @param candidate - Visible style label. @returns Prefix match. */
          (candidate) => candidate.toLocaleLowerCase(doc.GetLocale()).startsWith(prefix),
        );
        if (next === undefined) return;
      }
    }
    event.preventDefault();
    if (next !== undefined) {
      highlightStyle(next);
      focusStyleList(next);
    }
  }

  /** Renders visible derivation rows and their native-style disclosure controls. @param entries - Sibling rows. @param root - Whether these are root rows. @returns Tree items. */
  function renderStyleTree(
    entries: readonly WriterStyleTreeEntry[],
    root: boolean,
  ): React.ReactNode {
    const first = roots[0]?.name;
    return entries.map(
      /** Renders a branch label and its visible children. @param entry - Style and its matching descendants. @returns Accessible tree item. */ (
        entry,
      ) => {
        const canExpand = entry.children.length > 0;
        const expanded = canExpand && view.IsStyleTreeRowExpanded(family.id, entry.name, root);
        const ExpansionIcon = expanded ? ChevronDown : ChevronRight;
        const disclosureLabel = expanded ? "Collapse" : "Expand";
        return (
          <li
            key={entry.name}
            role={hierarchical ? "treeitem" : "option"}
            id={`${listId}-${sorted.indexOf(entry.name)}`}
            data-style-name={entry.name}
            aria-label={entry.name}
            aria-selected={selected === entry.name}
            aria-expanded={canExpand ? expanded : undefined}
            tabIndex={hierarchical ? (entry.name === (selected || first) ? 0 : -1) : undefined}
            className="outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500"
          >
            <div
              className={`flex cursor-default items-center gap-1 rounded px-1 ${preview ? "h-8" : "h-6"} ${selected === entry.name ? "bg-indigo-100" : "hover:bg-slate-100"} ${entry.hidden ? "text-slate-500" : ""}`}
            >
              {canExpand ? (
                <button
                  type="button"
                  tabIndex={-1}
                  aria-label={`${localization.GetText("writer.styles." + disclosureLabel, disclosureLabel)} ${entry.name}`}
                  onClick={
                    /** Toggles this branch without applying a style. @param event - Disclosure click. @returns Nothing. */ (
                      event,
                    ) => {
                      event.stopPropagation();
                      view.SetStyleTreeRowExpanded(family.id, entry.name, root, !expanded);
                      highlightStyle(entry.name);
                      focusStyleList(entry.name);
                    }
                  }
                >
                  <ExpansionIcon aria-hidden size={14} />
                </button>
              ) : hierarchical ? (
                <span aria-hidden className="w-3.5" />
              ) : null}
              {preview ? (
                <StylePreviewRow
                  id={entry.name}
                  name={entry.name}
                  selected={selected === entry.name}
                  source={{
                    kind: "common",
                    mapUnit: view.GetDocShell().GetMapUnit(),
                    paragraph: family.id === Family.Para,
                    hidden: entry.hidden,
                    getItemSet:
                      /** Acquires native style preview attributes without retaining temporary styles. @returns Owned style items or plain fallback. */ () =>
                        getStyleListPreviewItemSet(doc, family.id, entry.name),
                  }}
                />
              ) : (
                <span>{entry.name}</span>
              )}
            </div>
            {expanded && (
              <ul role="group" className="ml-4">
                {renderStyleTree(entry.children, false)}
              </ul>
            )}
          </li>
        );
      },
    );
  }

  /** Leaves titleless panel content for its deck activation rail. @param event - Descendant key event. @returns Nothing. */
  function handlePanelKey(event: KeyboardEvent<HTMLDivElement>): void {
    if (event.defaultPrevented || event.key !== "Escape") return;
    event.preventDefault();
    const popover = filterPanel.current;
    if (popover?.matches(":popover-open")) {
      event.stopPropagation();
      popover.hidePopover();
      filterButton.current?.focus();
      return;
    }
    if (focusManager) focusManager.FocusButton();
    else focusDocument();
  }

  /** Travels among enabled style toolbar buttons without dispatching a style. @param event - Native toolbar navigation key. @returns Nothing. */
  function handleToolbarKey(event: KeyboardEvent<HTMLDivElement>): void {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    const buttons = [
      ...event.currentTarget.querySelectorAll<HTMLButtonElement>("button:not(:disabled)"),
    ];
    const index = buttons.indexOf(event.target as HTMLButtonElement);
    if (index < 0) return;
    event.preventDefault();
    const direction = event.key === "ArrowLeft" ? -1 : 1;
    buttons[(index + direction + buttons.length) % buttons.length]?.focus();
  }

  return (
    <div className="grid gap-2 py-2" ref={panel} onKeyDown={handlePanelKey}>
      <div className="flex justify-between border-b border-slate-200 pb-1">
        <div
          className="flex"
          role="toolbar"
          aria-label="Style families"
          onKeyDown={handleToolbarKey}
        >
          {families.map(
            /** Renders an original available family in source order. @param entry - Family definition. @returns Family button. */
            (entry) => {
              const active = family.id === entry.id;
              const label = localization.GetText("writer.styles." + entry.uno, entry.label);
              return (
                <button
                  key={entry.id}
                  type="button"
                  aria-label={label}
                  aria-pressed={active}
                  ref={active ? familyButton : undefined}
                  tabIndex={active ? 0 : -1}
                  disabled={!states[entry.id].enabled}
                  onClick={
                    /** Selects a family or enters its current list. @returns Nothing. */ () => {
                      if (active) focusStyleList();
                      else {
                        setSelection(undefined);
                        view.SetStylesFamily(entry.id);
                      }
                    }
                  }
                  title={label}
                  className={`grid size-7 place-items-center rounded ${active ? "bg-indigo-100 text-indigo-800" : "hover:bg-slate-100"}`}
                >
                  <entry.icon aria-hidden size={16} />
                </button>
              );
            },
          )}
        </div>
        <div
          className="flex"
          role="toolbar"
          aria-label="Style actions"
          onKeyDown={handleToolbarKey}
        >
          {family.id === Family.Para &&
            (
              [
                [commands.styleNewByExample, newStyleState, icons[".uno:StyleNewByExample"]],
                [
                  commands.styleUpdateByExample,
                  updateStyleState,
                  icons[".uno:StyleUpdateByExample"],
                ],
              ] as const
            ).map(
              /** Binds the original selection-based style tools. @param entry - Command, live state and icon. @returns Style action button. */
              ([id, commandState, Icon]) => {
                const { label } = getWriterCommandResource(id);
                return (
                  <button
                    key={id}
                    type="button"
                    aria-label={label}
                    title={label}
                    disabled={!writable || !!frame || !commandState.enabled}
                    className="grid size-7 place-items-center rounded hover:bg-slate-100 disabled:opacity-50"
                    onClick={
                      /** Uses the document-shell style action. @returns Nothing. */ () => {
                        commandSource.Execute(id);
                      }
                    }
                  >
                    <Icon aria-hidden size={16} />
                  </button>
                );
              },
            )}
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          ref={filterButton}
          popoverTarget={filterPopover}
          aria-label={localization.GetText("writer.styles.filters", "Style Filters")}
          title={localization.GetText("writer.styles.filters", "Style Filters")}
          className="flex h-7 items-center gap-1 rounded px-2 text-sm hover:bg-slate-100"
        >
          <ListFilter aria-hidden size={14} />
          {localization.GetText("writer.styles.filter-label", "Filter")}
        </button>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={hierarchical}
            onChange={
              /** Switches the StyleList display mode. @param event - Checkbox change. @returns Nothing. */ (
                event,
              ) => view.SetStylesHierarchical(event.currentTarget.checked)
            }
          />
          {localization.GetText("writer.styles.hierarchical", "Hierarchical")}
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={preview}
            onChange={
              /** Stores the original shared style preview preference. @param event - Checkbox change. @returns Nothing. */ (
                event,
              ) => setStylesPreviewPreference(event.currentTarget.checked)
            }
          />
          {localization.GetText("writer.styles.preview", "Preview")}
        </label>
      </div>
      <div
        id={filterPopover}
        ref={filterPanel}
        popover="auto"
        key={family.id}
        className="fixed inset-auto m-0 rounded border border-slate-300 bg-white px-3 py-2 text-sm shadow-md"
        onBeforeToggle={
          /** Positions the open popup and commits the family selection as it closes. @param event - Native popover transition. @returns Nothing. */ (
            event,
          ) => {
            if (event.newState === "open") {
              const bounds = filterButton.current?.getBoundingClientRect();
              if (bounds) {
                event.currentTarget.style.top = `${bounds.bottom + 4}px`;
                event.currentTarget.style.right = `${window.innerWidth - bounds.right}px`;
              }
              return;
            }
            const checked = Array.from(
              event.currentTarget.querySelectorAll<HTMLInputElement>("input:checked"),
            );
            view.SetStylesFilters(
              family.id,
              new Set(
                checked.map(
                  /** Reads the source search flag. @param input - Checked checkbox. @returns Native mask. */ (
                    input,
                  ) => Number(input.value) as Search,
                ),
              ),
            );
          }
        }
        onToggle={
          /** Enters the filters by keyboard after the browser opens the popup. @param event - Native popover transition. @returns Nothing. */ (
            event,
          ) => {
            if (event.newState === "open")
              event.currentTarget.querySelector<HTMLInputElement>("input")?.focus();
          }
        }
      >
        <fieldset className="grid gap-1">
          <legend className="sr-only">
            {localization.GetText("writer.styles.filters", "Style Filters")}
          </legend>
          {(family.id === Family.Para ? paragraphFilters : styleFilters).map(
            /** Renders an original search option in source order. @param entry - Search flag and label. @returns Checkbox row. */ ([
              flag,
              label,
            ]) => (
              <label key={flag} className="flex items-center gap-2 whitespace-nowrap">
                <input type="checkbox" value={flag} defaultChecked={filters.has(flag)} />
                {localization.GetText("writer.styles.filter." + flag, label)}
              </label>
            ),
          )}
        </fieldset>
        <button
          type="button"
          popoverTarget={filterPopover}
          popoverTargetAction="hide"
          className="mt-2 rounded border border-slate-300 px-3 py-1 hover:bg-slate-100"
        >
          {localization.GetText("vcl.ok", "OK")}
        </button>
      </div>
      <ul
        ref={tree}
        role={hierarchical ? "tree" : "listbox"}
        aria-activedescendant={
          !hierarchical && selected ? `${listId}-${sorted.indexOf(selected)}` : undefined
        }
        tabIndex={!hierarchical || visible.size === 0 ? 0 : undefined}
        aria-label={localization.GetText("writer.styles." + family.uno, family.label)}
        className="max-h-72 min-h-12 overflow-y-auto rounded border border-slate-300 p-1 text-sm outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        onKeyDown={handleTreeKey}
        onMouseDown={captureStyleModifier}
        onClick={
          /** Selects a tree row on pointer input. @param event - Tree click. @returns Nothing. */ (
            event,
          ) => {
            const name = getTreeRow(event.target)?.dataset.styleName;
            if (name === undefined) return;
            highlightStyle(name);
            focusStyleList(name);
          }
        }
        onDoubleClick={
          /** Applies the tree row using the retained pointer modifier. @param event - Tree double click. @returns Nothing. */ (
            event,
          ) => {
            if (event.target instanceof Element && event.target.closest("button")) return;
            const name = getTreeRow(event.target)?.dataset.styleName;
            if (name !== undefined) apply(name);
          }
        }
        onContextMenu={
          /** Opens the named style context menu from the tree. @param event - Pointer context event. @returns Nothing. */ (
            event,
          ) => {
            event.preventDefault();
            const name = getTreeRow(event.target)?.dataset.styleName;
            if (name !== undefined) openStyleContext(name, event.clientX, event.clientY);
          }
        }
      >
        {renderStyleTree(roots, true)}
      </ul>
      {popup && isActive && deckOpen && popup.family === family.id && (
        <CommandPopupMenu
          ariaLabel={localization.GetText("writer.styles.context-menu", "Style context menu")}
          commandSource={commandSource}
          getCommandResource={getWriterCommandResource}
          resolveArguments={resolveWriterCommandArguments}
          position={popup}
          onClose={
            /** Closes the sidebar context menu. @returns Nothing. */ () => setPopup(undefined)
          }
          items={[
            ...(hasEditor
              ? [
                  {
                    kind: "local" as const,
                    id: commands.editStyle,
                    label: localization.GetText("sfx.stylecontextmenu.edit", "Edit Style..."),
                    semantics: "action" as const,
                    disabled: !editStyleState.enabled || popup.name === noListStyle,
                    activate:
                      /** Opens the named style editor. @returns Command dispatch result. */ () =>
                        commandSource.Execute(commands.editStyle, {
                          Param: popup.name,
                          Family: popup.family,
                        }),
                  },
                ]
              : []),
            ...(
              [
                [
                  commands.hideStyle,
                  "sfx.stylecontextmenu.hide",
                  "Hide",
                  !popupStyle?.hidden && !popupStyle?.used,
                ],
                [
                  commands.showStyle,
                  "sfx.stylecontextmenu.show",
                  "Show",
                  popupStyle?.hidden === true,
                ],
              ] as const
            ).map(
              /** Creates one of the native visibility actions with its own admission state. @param entry - Command resource and eligibility. @returns Context menu action. */ ([
                id,
                key,
                label,
                enabled,
              ]) => ({
                kind: "local" as const,
                id,
                label: localization.GetText(key, label),
                semantics: "action" as const,
                disabled: !writable || popup.name === noListStyle || !enabled,
                activate:
                  /** Dispatches the selected style name and family. @returns Nothing. */ () => {
                    commandSource.Execute(id, { Param: popup.name, Family: popup.family });
                  },
              }),
            ),
          ]}
        />
      )}
    </div>
  );
}
