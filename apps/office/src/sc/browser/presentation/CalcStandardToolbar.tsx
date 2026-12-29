/** @fileoverview Source Calc standard toolbar and its special-character popup. */
import { toolbarDropdownHandlers } from "../../../framework/browser/presentation/use-toolbar-menu";
import { activeToolbarEditor } from "../../../framework/browser/presentation/toolbar-focus";
import { commandQuickHelp } from "../../../framework/browser/presentation/toolbar-resource";
import { positionToolboxPanel } from "../../../svx/browser/tbxctrls/use-toolbox-popup";
import { useLayoutEffect, useRef, useState } from "react";
import { ToolboxDropdownArrow } from "../../../vcl/browser/ToolboxDropdownArrow";
import { CommandToolbarItems } from "../../../framework/browser/presentation/CommandToolbar";
import {
  useBrowserCommandState,
  type BrowserCommandSurfaceProps,
  type BrowserCommandSource,
} from "../../../framework/browser/presentation/command-surface";
import {
  officeCommandIcons,
  standardCommandIcons,
} from "../../../framework/browser/presentation/office-command-icons";
import {
  readCharacterList,
  writeCharacterList,
  type CharAndFont,
} from "../../../sfx2/browser/control/charmapcontainer";
import {
  CharacterHistoryGroup,
  type CharacterDialogLabel,
} from "../../../svx/browser/dialog/SpecialCharacterDialog";
import { characterInfoText, SvxCharacterMap } from "../../../svx/browser/dialog/character-map";
import { getCalcCommandResource } from "../../uiconfig/scalc/menubar/menubar";
import { CalcFormatPaintbrushControl } from "./CalcFormatPaintbrushControl";
import { calcStandardBarItems } from "../../uiconfig/scalc/toolbar/standardbar";

const SymbolIcon = standardCommandIcons[".uno:CharmapControl"];

/** Shows the pinned standardbar order with the native character toolbar popup. @param props - Source toolbar dispatch. @returns Toolbar contents. */
export function CalcStandardToolbar(props: BrowserCommandSurfaceProps): React.JSX.Element {
  return (
    <CommandToolbarItems
      {...props}
      hideUnregistered
      items={calcStandardBarItems}
      icons={officeCommandIcons}
      getCommandResource={getCalcCommandResource}
      renderCommandItem={
        /** Projects the original CharmapControl popup in its resource position. @param item - Toolbar placement. @returns Custom control or default rendering. */
        (item) =>
          item.commandId === ".uno:CharmapControl" ? (
            <CalcCharacterMapControl key={item.commandId} source={props.commandSource} />
          ) : item.commandId === ".uno:FormatPaintbrush" ? (
            <CalcFormatPaintbrushControl key={item.commandId} source={props.commandSource} />
          ) : undefined
      }
    />
  );
}

const sourceLabel: CharacterDialogLabel =
  /** Uses the current Calc English resource boundary. @param _key - Resource ID. @param fallback - Source caption. @returns Caption. */ (
    _key,
    fallback,
  ) => fallback;

/** Shows the favorite and recent native character groups, plus the full picker command. @param props - Active Calc dispatch. @returns Toolbar button. */
function CalcCharacterMapControl({
  source,
}: {
  readonly source: BrowserCommandSource;
}): React.JSX.Element {
  const { enabled } = useBrowserCommandState(source, ".uno:CharmapControl");
  const [owner, setOwner] = useState<{
    previous: HTMLElement | null;
    trigger: HTMLButtonElement;
  }>();
  const open = !!owner;
  const [recent, setRecent] = useState<readonly CharAndFont[]>([]);
  const [favorites, setFavorites] = useState<readonly CharAndFont[]>([]);
  const [inspected, setInspected] = useState<CharAndFont>();
  const [resources, setResources] = useState<SvxCharacterMap>();
  const more = useRef<HTMLButtonElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const popup = useRef<HTMLDivElement>(null);

  /** Restores the connected toolbar or worksheet owner. @returns Nothing. */
  function closePopup(): void {
    setOwner(undefined);
    (owner?.previous?.isConnected ? owner.previous : owner?.trigger)?.focus({
      preventScroll: true,
    });
  }
  /** Loads the existing toolbar choices on the initial press. @param trigger - Symbol button. @param mouse - Whether to preserve the editor. @returns Nothing. */
  function toggle(trigger: HTMLButtonElement, mouse: boolean): void {
    if (open) {
      closePopup();
      return;
    }
    setOwner({ previous: mouse ? activeToolbarEditor(trigger.ownerDocument) : null, trigger });
    setRecent(readCharacterList("recent"));
    setFavorites(readCharacterList("favorite"));
    setInspected(undefined);
  }

  useLayoutEffect(
    /** Gives focus to the popup and follows normal outside dismissal. @returns Listener cleanup. */
    () => {
      if (!open || !enabled) return;
      let active = true;
      void SvxCharacterMap.Load().then(
        /** Supplies source names for the focused toolbar glyph. @param data - Pinned resources. @returns Nothing. */ (
          data,
        ) => {
          if (active) setResources(data);
        },
        /** Keeps the visible glyph and code when names are unavailable. @returns Nothing. */ () =>
          undefined,
      );
      const document = root.current?.ownerDocument;
      /** Tracks the scrolling toolbar and viewport. @returns Nothing. */
      function place(): void {
        if (button.current && popup.current) positionToolboxPanel(button.current, popup.current);
      }
      place();
      popup.current?.querySelector("button")?.focus({ preventScroll: true });
      window.addEventListener("resize", place);
      document?.addEventListener("scroll", place, true);
      /** Closes the toolbar popup when input leaves its buttons. @param event - Outside focus or pointer action. @returns Nothing. */
      function dismiss(event: Event): void {
        if (!root.current?.contains(event.target as Node)) setOwner(undefined);
      }
      document?.addEventListener("pointerdown", dismiss);
      document?.addEventListener("focusin", dismiss);
      return /** Releases listeners when the popup closes. @returns Nothing. */ () => {
        window.removeEventListener("resize", place);
        document?.removeEventListener("scroll", place, true);
        active = false;
        document?.removeEventListener("pointerdown", dismiss);
        document?.removeEventListener("focusin", dismiss);
      };
    },
    [open, enabled],
  );

  /** Closes the popup before dispatching a native picker or character insertion request. @param choice - Optional favorite or recent. @returns Nothing. */
  function dispatch(choice?: CharAndFont): void {
    closePopup();
    source.Execute(
      ".uno:InsertSymbol",
      choice ? { Symbols: choice.character, FontName: choice.font } : undefined,
    );
  }

  const detail = inspected ? characterInfoText(inspected.character, resources) : "";
  return (
    <div className="relative" ref={root}>
      <button
        type="button"
        ref={button}
        disabled={!enabled}
        data-office-tooltip={commandQuickHelp(getCalcCommandResource(".uno:CharmapControl"))}
        aria-label="Symbol"
        aria-haspopup="dialog"
        aria-expanded={open && enabled}
        className="flex h-7 shrink-0 items-center gap-1 rounded px-1.5 text-slate-700 hover:bg-slate-100 disabled:opacity-40"
        {...toolbarDropdownHandlers(toggle)}
      >
        <SymbolIcon aria-hidden size={16} />
        <ToolboxDropdownArrow />
      </button>
      {open && enabled && (
        <div
          ref={popup}
          role="dialog"
          aria-label="Symbol"
          className="absolute left-0 top-full z-40 grid w-80 gap-3 rounded-md border border-slate-300 bg-white p-3 shadow-lg"
          onKeyDown={
            /** Escape closes the nonmodal toolbar popup. @param event - Popup key. @returns Nothing. */ (
              event,
            ) => {
              if (event.key !== "Escape") return;
              event.stopPropagation();
              closePopup();
            }
          }
        >
          <CharacterHistoryGroup
            columns={6}
            caption="Favorites"
            rows={favorites}
            label={sourceLabel}
            resources={resources}
            activateOnSingleClick
            onActivate={dispatch}
            onSelect={setInspected}
            onInspect={setInspected}
            onChange={
              /** Saves the edited favorites list. @param rows - Remaining favorites. @returns Nothing. */ (
                rows,
              ) => setFavorites(writeCharacterList("favorite", rows))
            }
            focusFallback={
              /** Moves focus when the selected glyph is removed. @returns Nothing. */ () =>
                more.current?.focus()
            }
          />
          <CharacterHistoryGroup
            columns={6}
            caption={recent.length ? "Recent Characters" : "No Recent Characters"}
            rows={recent}
            label={sourceLabel}
            resources={resources}
            activateOnSingleClick
            onActivate={dispatch}
            onSelect={setInspected}
            onInspect={setInspected}
            onChange={
              /** Saves the edited recent list. @param rows - Remaining recent entries. @returns Nothing. */ (
                rows,
              ) => setRecent(writeCharacterList("recent", rows))
            }
            focusFallback={
              /** Moves focus when the selected glyph is removed. @returns Nothing. */ () =>
                more.current?.focus()
            }
          />
          <output aria-label="Character Information" className="min-h-8 text-xs text-slate-600">
            {detail}
          </output>
          <button
            type="button"
            className="rounded border border-slate-300 px-2 py-1 text-sm hover:bg-slate-100"
            ref={more}
            onFocus={
              /** Clears the source character information when the dialog button is focused. @returns Nothing. */ () =>
                setInspected(undefined)
            }
            onClick={/** Invokes the full native picker. @returns Nothing. */ () => dispatch()}
          >
            More Characters…
          </button>
        </div>
      )}
    </div>
  );
}
