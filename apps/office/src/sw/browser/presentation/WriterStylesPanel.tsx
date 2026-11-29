/** @fileoverview Presents the implemented Writer families of the native StyleListDeck. */
import {
  useContext,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import {
  FilePlus,
  ListOrdered,
  Pilcrow,
  RectangleHorizontal,
  RefreshCw,
  Type,
  File,
} from "lucide-react";
import { useBrowserLocalization } from "../../../framework/browser/localization/browser-localization-context";
import {
  useBrowserCommandState,
  type BrowserCommandSurfaceProps,
} from "../../../framework/browser/presentation/command-surface";
import { CommandPopupMenu } from "../../../framework/browser/presentation/CommandPopupMenu";
import type { SwNumRule } from "../../source/core/doc/number";
import { GetPageStyleNames } from "../../source/core/doc/poolfmt-page";
import { SidebarFocusContext } from "../../../sfx2/browser/presentation/SidebarFocusManager";
import { KEY_SHIFT, KEY_MOD1, KEY_MOD2 } from "../../../vcl/keycodes";
import { SfxStyleFamily as Family } from "../../../svl/inc/style-values";
import { SwGetPoolIdFromName as Pool } from "../../inc/SwGetPoolIdFromName";
import { GetParagraphListStyleNames } from "../../source/core/doc/poolfmt-num";
import { SwStyleNameMapper } from "../../source/core/doc/SwStyleNameMapper";
import {
  characterStyleCommand,
  frameStyleCommand,
  noCharacterStyle,
  listStyleCommand,
  noListStyle,
  pageStyleCommand,
  paragraphStyleCommand,
} from "../../source/uibase/app/docst";
import type { SwView } from "../../source/uibase/uiview/view";
import { WRITER_COMMAND_IDS as commands } from "../../uiconfig/swriter/menubar/menubar-commands";
import { resolveWriterCommandArguments } from "./writer-command-presentation";
import { getWriterCommandResource } from "../../uiconfig/swriter/writer-command-resources";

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
  const list = useRef<HTMLSelectElement>(null);
  const listModifier = useRef(0);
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
  const sorted = [...names].sort(new Intl.Collator(doc.GetLocale()).compare);
  const highlighted =
    selection?.family === family.id && selection.current === current
      ? (selection.rule?.GetName() ?? selection.name)
      : current || (family.id === Family.Pseudo ? noListStyle : "");
  const selected = names.has(highlighted) ? highlighted : "";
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

  const hasEditor = family.id === Family.Page || family.id === Family.Pseudo;

  /** Retains the actual list-rule identity so editing its name keeps the row selected. @param name - Highlighted UI name. @returns Nothing. */
  function highlightStyle(name: string): void {
    const rule = family.id === Family.Pseudo ? doc.FindNumRulePtr(name) : undefined;
    setSelection({ family: family.id, current, name, ...(rule ? { rule } : {}) });
  }

  /** Posts the original style-list context action for the highlighted style. @param name - Selected UI name. @param x - Device x. @param y - Device y. @returns Nothing. */
  function openStyleContext(name: string, x: number, y: number): void {
    if (!hasEditor || !names.has(name)) return;
    highlightStyle(name);
    list.current?.focus();
    setPopup({ name, family: family.id, x, y });
  }

  /** Selects the context-target row and opens the style action menu. @param event - Native context event. @returns Nothing. */
  function handleContextMenu(event: MouseEvent<HTMLSelectElement>): void {
    if (!hasEditor) return;
    event.preventDefault();
    const name =
      event.target instanceof HTMLOptionElement ? event.target.value : event.currentTarget.value;
    openStyleContext(name, event.clientX, event.clientY);
  }

  /** Activates a style by keyboard. @param event - List key event. @returns Nothing. */
  function handleListKey(event: KeyboardEvent<HTMLSelectElement>): void {
    if (event.key === "Enter") {
      event.preventDefault();
      apply(event.currentTarget.value);
    } else if (
      hasEditor &&
      (event.key === "ContextMenu" || (event.shiftKey && event.key === "F10"))
    ) {
      event.preventDefault();
      const bounds = event.currentTarget.getBoundingClientRect();
      openStyleContext(event.currentTarget.value, bounds.left, bounds.top);
    }
  }

  /** Leaves titleless panel content for its deck activation rail. @param event - Descendant key event. @returns Nothing. */
  function handlePanelKey(event: KeyboardEvent<HTMLDivElement>): void {
    if (event.defaultPrevented || event.key !== "Escape") return;
    event.preventDefault();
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
                      if (active) list.current?.focus();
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
        {family.id === Family.Para && (
          <div
            className="flex"
            role="toolbar"
            aria-label="Style actions"
            onKeyDown={handleToolbarKey}
          >
            {(
              [
                [commands.styleNewByExample, newStyleState, FilePlus],
                [commands.styleUpdateByExample, updateStyleState, RefreshCw],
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
        )}
      </div>
      <select
        aria-label={localization.GetText("writer.styles." + family.uno, family.label)}
        ref={list}
        className="w-full rounded border border-slate-300 p-1 text-sm"
        size={Math.min(12, sorted.length)}
        value={selected}
        onChange={
          /** Selects a row without applying it. @param event - List selection. @returns Nothing. */
          (event) => highlightStyle(event.currentTarget.value)
        }
        onMouseDown={
          /** Captures the original list mouse modifier for row activation. @param event - Mouse press. @returns Nothing. */
          (event) => {
            listModifier.current =
              (event.shiftKey ? KEY_SHIFT : 0) |
              (event.ctrlKey || event.metaKey ? KEY_MOD1 : 0) |
              (event.altKey ? KEY_MOD2 : 0);
          }
        }
        onDoubleClick={
          /** Activates the original selected row with the retained mouse modifier. @param event - Double click. @returns Nothing. */
          (event) => apply(event.currentTarget.value)
        }
        onContextMenu={handleContextMenu}
        onKeyDown={handleListKey}
      >
        <option hidden value="" />
        {sorted.map(
          /** Presents an original style display name. @param name - Native UI label. @returns Style row. */
          (name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ),
        )}
      </select>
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
            {
              kind: "local",
              id: commands.editStyle,
              label: localization.GetText("sfx.stylecontextmenu.edit", "Edit Style..."),
              semantics: "action",
              disabled: !editStyleState.enabled || popup.name === noListStyle,
              activate:
                /** Dispatches the original family and UI-style arguments. @returns Nothing. */ () => {
                  commandSource.Execute(commands.editStyle, {
                    Param: popup.name,
                    Family: popup.family,
                  });
                },
            },
          ]}
        />
      )}
    </div>
  );
}
