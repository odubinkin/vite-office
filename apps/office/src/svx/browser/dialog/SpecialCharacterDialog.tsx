/** @fileoverview Shared browser presentation of the native CUI special-character picker. */
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { FontCharMap } from "../../../vcl/source/font/fontcharmap";
import { FontList } from "../../../svtools/browser/font-list";
import { readBrowserFontCharMap } from "../../../vcl/browser/font-character-map";
import {
  favoritesFull,
  readCharacterList,
  rememberCharacter,
  removeCharacter,
  sameCharAndFont,
  writeCharacterList,
  type CharAndFont,
  type CharacterList,
} from "../../../sfx2/browser/control/charmapcontainer";
import { characterInfoText, SvxCharacterMap } from "./character-map";
import { DialogHeader } from "../../../framework/browser/presentation/DialogHeader";

/** Resolves source character-picker labels at the caller's locale boundary. */
export type CharacterDialogLabel = (key: string, fallback: string) => string;

const fallbackMap = FontCharMap.GetDefaultMap(false);
// SvxShowCharSet and SvxSearchCharSet share the grid dimensions in svx/charmap.hxx.
const columns = 16;
const pageSize = 8 * columns;

/** Selects a codepoint from the native browser character map. @param props - Picker controls and selected-symbol callback. @returns Dialog. */
export function SpecialCharacterDialog({
  label,
  family,
  close,
  selectFont = false,
  insert,
}: Readonly<{
  label: CharacterDialogLabel;
  family: string;
  close: (pair?: CharAndFont) => void;
  selectFont?: boolean;
  insert?: (pair: CharAndFont) => boolean;
}>): React.JSX.Element {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const focusGlyph = useRef(false);
  const [activeFamily, setActiveFamily] = useState(family);
  const [families, setFamilies] = useState<readonly string[]>([]);
  const [fontMap, setFontMap] = useState<{ family: string; characters: FontCharMap }>();
  const map = fontMap?.family === activeFamily ? fontMap.characters : fallbackMap;
  const [hex, setHex] = useState("");
  const [offset, setOffset] = useState<number>();
  const [historyChoice, setHistoryChoice] = useState<CharAndFont>();
  const [recent, setRecent] = useState(
    /** Reads the native recent list when opening the picker. @returns Recent rows. */
    () => readCharacterList("recent"),
  );
  const [favorites, setFavorites] = useState(
    /** Reads the native default or saved favorites. @returns Favorite rows. */
    () => readCharacterList("favorite"),
  );
  const [removedFavorite, setRemovedFavorite] = useState(false);
  const [resources, setResources] = useState<SvxCharacterMap>();
  const [awaitingSelection, setAwaitingSelection] = useState(false);
  const [query, setQuery] = useState("");
  const subsets = useMemo(
    /** Resolves the subsets with at least one glyph in the active font. @returns Available subsets. */
    () => resources?.GetSubsets(map) ?? [],
    [resources, map],
  );
  const matches = useMemo(
    /** Searches the actual character map only when search is active. @returns Matching codes. */
    () => (query === "" ? undefined : (resources?.Search(map, query) ?? [])),
    [query, resources, map],
  );
  const code = hex === "" ? undefined : Number(`0x${hex}`);
  const selected =
    code !== undefined && (map.HasChar(code) || historyChoice?.character.codePointAt(0) === code)
      ? code
      : undefined;
  const pair =
    selected === undefined
      ? undefined
      : {
          character: String.fromCodePoint(selected),
          font: activeFamily,
        };
  const favorite =
    pair !== undefined &&
    favorites.some(
      /** Finds the exact character and font pair. @param row - Favorite row. @returns Whether it matches. */
      (row) => sameCharAndFont(row, pair),
    );

  useLayoutEffect(
    /** Focuses the code input and resolves the immutable device glyph inventory. @returns Cleanup. */
    () => {
      const element = dialog.current;
      if (element) {
        if (typeof element.showModal === "function") element.showModal();
        else element.open = true;
      }
      input.current?.focus();
      let active = true;
      void SvxCharacterMap.Load()
        .then(
          /** Enables the native name search and subset controls. @param data - Pinned resources. @returns Nothing. */
          (data) => {
            if (active) setResources(data);
          },
        )
        .catch(
          /** Keeps numeric selection available if the character resources cannot be loaded. @returns Nothing. */
          () => undefined,
        );
      return /** Discards results after the picker closes. @returns Nothing. */ () => {
        active = false;
      };
    },
    [],
  );

  useLayoutEffect(
    /** Updates the glyphs after choosing a saved character with its font. @returns Cleanup. */
    () => {
      let active = true;
      void (
        /** Resolves the selected font's character map. @returns Nothing. */ async function loadFace() {
          const list = await FontList.FromBrowser();
          if (active && selectFont) setFamilies(list.GetFontNames());
          const face = list.GetBrowserFaces(activeFamily)[0];
          if (!face) return;
          const characters = await readBrowserFontCharMap(face, false);
          if (active && characters !== undefined) setFontMap({ family: activeFamily, characters });
        }
      )().catch(
        /** Keeps the native default character map when device bytes are unavailable. @returns Nothing. */
        () => undefined,
      );
      return /** Discards results after the picker closes. @returns Nothing. */ () => {
        active = false;
      };
    },
    [activeFamily, selectFont],
  );

  /** Selects a numeric character and scrolls its glyph page into view. @param value - Entered codepoint. @returns Nothing. */
  function choose(value: number): void {
    setAwaitingSelection(false);
    setHex(value.toString(16).toUpperCase());
    setOffset(undefined);
    setHistoryChoice(undefined);
    setRemovedFavorite(false);
  }

  /** Selects a saved character and its source font without applying it. @param choice - Stored glyph and font. @returns Nothing. */
  function chooseHistory(choice: CharAndFont): void {
    const value = choice.character.codePointAt(0);
    if (value === undefined) return;
    choose(value);
    setActiveFamily(choice.font);
    setHistoryChoice(choice);
  }

  /** Updates recent characters for the explicit OK action. @returns Nothing. */
  function accept(): void {
    if (awaitingSelection || pair === undefined || selected === undefined) return;
    setRecent(writeCharacterList("recent", rememberCharacter(recent, pair)));
    close(pair);
  }

  /** Removes, clears or refreshes one of the two preference lists. @param list - Affected list. @param rows - Replacement rows. @returns Nothing. */
  function updateHistory(list: CharacterList, rows: readonly CharAndFont[]): void {
    const written = writeCharacterList(list, rows);
    (list === "recent" ? setRecent : setFavorites)(written);
  }

  const count = matches?.length ?? map.GetCharCount();
  const selectedIndex =
    selected === undefined ? -1 : (matches?.indexOf(selected) ?? map.GetIndexFromChar(selected));
  const selectedPage = selectedIndex < 0 ? 0 : Math.floor(selectedIndex / pageSize) * pageSize;
  const start = Math.min(
    offset ?? selectedPage,
    Math.max(0, Math.ceil(count / columns) * columns - pageSize),
  );
  const tabStop =
    selectedIndex >= start && selectedIndex < start + pageSize ? selectedIndex : start;
  const displayed = selected ?? matches?.[start] ?? map.GetCharFromIndex(start);
  useLayoutEffect(
    /** Moves focus after the new glyph window mounts. @returns Nothing. */ () => {
      if (!focusGlyph.current) return;
      focusGlyph.current = false;
      const target = grid.current?.querySelector<HTMLButtonElement>('button[tabindex="0"]');
      target?.focus({ preventScroll: true });
      target?.scrollIntoView?.({ block: "nearest", inline: "nearest" });
    },
    [start, selectedIndex],
  );

  useLayoutEffect(
    /** Keeps code selections visible without scrolling the input out of view. @returns Observer cleanup. */
    () => {
      const panel = grid.current;
      const glyph = panel?.querySelector<HTMLButtonElement>('button[aria-pressed="true"]');
      if (!panel || !glyph) return;
      /** Scrolls only the grid horizontally. @returns Nothing. */
      function reveal(): void {
        if (!panel || !glyph) return;
        const bounds = panel.getBoundingClientRect();
        const rect = glyph.getBoundingClientRect();
        if (rect.left < bounds.left) panel.scrollLeft += Math.floor(rect.left - bounds.left);
        else if (rect.right > bounds.right)
          panel.scrollLeft += Math.ceil(rect.right - bounds.right);
      }
      reveal();
      if (typeof ResizeObserver === "undefined") return;
      const observer = new ResizeObserver(reveal);
      observer.observe(panel);
      observer.observe(glyph);
      return /** Stops tracking the previous selection. @returns Nothing. */ () =>
        observer.disconnect();
    },
    [start, selectedIndex],
  );

  /** Dispatches immediately to a document frame while keeping the picker open. @param value - Visible codepoint. @returns Nothing. */
  function insertGlyph(value: number): void {
    const choice = { character: String.fromCodePoint(value), font: activeFamily };
    if (insert?.(choice)) updateHistory("recent", rememberCharacter(recent, choice));
  }

  /** Follows SvxShowCharSet::KeyInput over font indices or filtered results. @param event - Glyph key. @param index - Index in the active map. @param value - Focused codepoint. @returns Nothing. */
  function gridKey(
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
    value: number,
  ): void {
    if (event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
    let next: number;
    switch (event.key) {
      case "Enter":
        event.preventDefault();
        event.stopPropagation();
        if (insert) accept();
        else close({ character: String.fromCodePoint(value), font: activeFamily });
        return;
      case " ":
        event.preventDefault();
        event.stopPropagation();
        insertGlyph(value);
        return;
      case "ArrowLeft":
        next = index - 1;
        break;
      case "ArrowRight":
        next = index + 1;
        break;
      case "ArrowUp":
        next = index - columns;
        break;
      case "ArrowDown":
        next = index + columns;
        break;
      case "PageUp":
        next = index - pageSize;
        break;
      case "PageDown":
        next = index + pageSize;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = count - 1;
        break;
      default: {
        if (matches || Array.from(event.key).length !== 1) return;
        next = map.GetIndexFromChar(event.key.codePointAt(0) ?? 0);
        if (next < 0) return;
      }
    }
    event.preventDefault();
    event.stopPropagation();
    if (next < 0 || next >= count || next === index) return;
    focusGlyph.current = true;
    choose(matches?.[next] ?? map.GetCharFromIndex(next));
    const row = next - (next % columns);
    setOffset(next < start ? row : next >= start + pageSize ? row - pageSize + columns : start);
  }
  const subset = subsets.find(
    /** Finds the subset highlighted by the current character. @param row - Native subset. @returns Membership. */
    ([first, last]) => first <= displayed && displayed <= last,
  );
  const caption = label("special-characters", "Special Characters");
  return (
    <dialog
      ref={dialog}
      aria-label={caption}
      aria-modal="true"
      className="office-dialog-panel inset-0 z-[60] m-auto w-[38rem] p-0 backdrop:bg-slate-950/50"
      onKeyDown={
        /** Keeps Enter and Escape in the character picker. @param event - Picker keyboard event. @returns Nothing. */
        (event) => {
          if (event.key !== "Escape" && event.key !== "Enter") return;
          event.stopPropagation();
          if (event.key === "Enter" && !(event.target instanceof HTMLInputElement)) return;
          event.preventDefault();
          if (event.key === "Escape") close();
          else accept();
        }
      }
    >
      <DialogHeader
        title={caption}
        onClose={/** Cancels selection. @returns Nothing. */ () => close()}
      />
      <div className="office-dialog-body @container grid auto-rows-max grid-cols-1 gap-3 [overflow-wrap:anywhere] max-[480px]:px-3!">
        <label className="grid grid-cols-1 gap-1 text-sm">
          {label("character-font", "Font")}
          {selectFont ? (
            <select
              value={activeFamily}
              className="min-w-0 rounded border border-slate-300 p-1"
              onChange={
                /** Switches the native map's device font. @param event - Font family selection. @returns Nothing. */
                (event) => {
                  setActiveFamily(event.currentTarget.value);
                  setOffset(undefined);
                  setHistoryChoice(undefined);
                }
              }
            >
              {[...new Set([activeFamily, ...families])].map(
                /** Renders an available font family. @param name - Browser font name. @returns Option. */
                (name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ),
              )}
            </select>
          ) : (
            <input
              disabled
              value={activeFamily}
              className="min-w-0 rounded border border-slate-300 p-1"
            />
          )}
        </label>
        <label className="grid grid-cols-1 gap-1 text-sm">
          {label("character-subset", "Subset")}
          <select
            disabled={matches !== undefined || subsets.length === 0}
            className="min-w-0 rounded border border-slate-400 p-1"
            value={subset?.[0] ?? ""}
            onChange={
              /** Jumps to the first supported codepoint in the chosen subset. @param event - Subset choice. @returns Nothing. */
              (event) => {
                if (event.currentTarget.value === "") return;
                const first = Number(event.currentTarget.value);
                choose(map.HasChar(first) ? first : map.GetNextChar(first));
              }
            }
          >
            <option value="" />
            {subsets.map(
              /** Presents an available native subset. @param row - Subset range and resource. @returns Option. */
              ([first, , id, name]) => (
                <option key={first} value={first}>
                  {label(`character-subset.${id}`, name)}
                </option>
              ),
            )}
          </select>
        </label>
        <label className="grid grid-cols-1 gap-1 text-sm">
          {label("character-search", "Search")}
          <input
            disabled={resources === undefined}
            className="min-w-0 rounded border border-slate-400 p-1"
            value={query}
            onFocus={
              /** Requires a fresh selection after entering search. @returns Nothing. */ () =>
                setAwaitingSelection(true)
            }
            onChange={
              /** Switches to search results and clears the previous selection. @param event - Search entry. @returns Nothing. */
              (event) => {
                setQuery(event.currentTarget.value);
                setHex("");
                setOffset(undefined);
                setHistoryChoice(undefined);
              }
            }
          />
        </label>
        <div
          ref={grid}
          className="grid gap-px overflow-x-auto py-1"
          style={{
            fontFamily: activeFamily,
            gridTemplateColumns: `repeat(${columns}, minmax(1.75rem,1fr))`,
          }}
        >
          {Array.from(
            { length: Math.min(pageSize, count - start) },
            /** Presents one glyph from the current character range. @param unused - Empty array slot. @param index - Page index. @returns Glyph button. */
            (_unused, index) => {
              const value = matches?.[start + index] ?? map.GetCharFromIndex(start + index);
              return (
                <button
                  type="button"
                  key={value}
                  aria-label={`U+${value.toString(16).toUpperCase().padStart(4, "0")}`}
                  aria-pressed={selected === value}
                  className="min-w-0 rounded border border-slate-300 py-1 aria-pressed:border-indigo-700 aria-pressed:bg-indigo-50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-indigo-600"
                  tabIndex={start + index === tabStop ? 0 : -1}
                  onFocus={
                    /** Selects the active glyph on entry to the grid. @returns Nothing. */ () => {
                      if (awaitingSelection || selected !== value) {
                        choose(value);
                        setOffset(start);
                      }
                    }
                  }
                  onClick={
                    /** Selects a glyph without moving the displayed rows. @returns Nothing. */ () => {
                      choose(value);
                      setOffset(start);
                    }
                  }
                  onDoubleClick={
                    /** Inserts into the active document. @returns Nothing. */ () =>
                      insertGlyph(value)
                  }
                  onKeyDown={
                    /** Routes a grid key. @param event - Glyph key. @returns Nothing. */ (event) =>
                      gridKey(event, start + index, value)
                  }
                >
                  {String.fromCodePoint(value)}
                </button>
              );
            },
          )}
        </div>
        <div className="flex justify-between">
          <button
            type="button"
            disabled={start === 0}
            onClick={
              /** Shows previous glyphs. @returns Nothing. */ () =>
                setOffset(Math.max(0, start - pageSize))
            }
          >
            {label("characters-previous", "Previous")}
          </button>
          <button
            type="button"
            disabled={start + pageSize >= count}
            onClick={/** Shows more glyphs. @returns Nothing. */ () => setOffset(start + pageSize)}
          >
            {label("characters-next", "Next")}
          </button>
        </div>
        <div className="grid grid-cols-1 @min-[16rem]:grid-cols-2 gap-2">
          <label className="grid grid-cols-1 gap-1 text-sm">
            {label("character-hex", "Hexadecimal")}
            <input
              ref={input}
              readOnly={matches !== undefined}
              className="min-w-0 rounded border border-slate-400 p-1"
              maxLength={6}
              value={hex}
              onChange={
                /** Resolves the Unicode value from the native hex field. @param event - Edited field. @returns Nothing. */
                (event) => {
                  const value = event.currentTarget.value.toUpperCase();
                  if (!/^[0-9A-F]{0,6}$/u.test(value)) return;
                  if (value) choose(Number(`0x${value}`));
                  else setHex("");
                }
              }
            />
          </label>
          <label className="grid grid-cols-1 gap-1 text-sm">
            {label("character-decimal", "Decimal")}
            <input
              className="min-w-0 rounded border border-slate-400 p-1"
              inputMode="numeric"
              readOnly={matches !== undefined}
              value={code ?? ""}
              onChange={
                /** Resolves the Unicode value from the native decimal field. @param event - Edited field. @returns Nothing. */
                (event) => {
                  const value = event.currentTarget.value;
                  if (!/^[0-9]{0,7}$/u.test(value)) return;
                  if (value) choose(Number(value));
                  else setHex("");
                }
              }
            />
          </label>
        </div>
        <output className="p-1 text-center text-2xl" style={{ fontFamily: activeFamily }}>
          {selected === undefined ? "" : String.fromCodePoint(selected)}
        </output>
        <output
          aria-label={label("character-name", "Character Name")}
          className="text-center text-sm"
        >
          {selected !== undefined
            ? resources?.GetName(selected)
            : code === undefined
              ? ""
              : label("character-missing", "Missing character")}
        </output>
        {(["recent", "favorite"] as const).map(
          /** Presents the two source history groups. @param list - Character history kind. @returns History group. */
          (list) => (
            <CharacterHistoryGroup
              key={list}
              columns={16}
              caption={
                list === "recent"
                  ? label("recent-characters", "Recent Characters")
                  : label("favorite-characters", "Favorite Characters")
              }
              rows={list === "recent" ? recent : favorites}
              resources={resources}
              label={label}
              onSelect={chooseHistory}
              onActivate={insert}
              onChange={
                /** Saves changes made from the context menu. @param rows - Updated list. @returns Nothing. */ (
                  rows,
                ) => updateHistory(list, rows)
              }
              focusFallback={
                /** Returns focus to the code entry after removing a glyph. @returns Nothing. */ () =>
                  input.current?.focus()
              }
            />
          ),
        )}
      </div>
      <div className="office-dialog-actions">
        <button
          type="button"
          disabled={
            pair === undefined || removedFavorite || (!favorite && favoritesFull(favorites))
          }
          className="mr-auto rounded border px-3 py-1 disabled:opacity-50"
          onClick={
            /** Toggles the selected pair in the saved favorites. @returns Nothing. */
            () => {
              if (pair === undefined) return;
              if (favorite) {
                updateHistory("favorite", removeCharacter(favorites, pair));
                setRemovedFavorite(true);
              } else updateHistory("favorite", [...favorites, pair]);
            }
          }
        >
          {favorite
            ? label("remove-favorite", "Remove from Favorites")
            : label("add-favorite", "Add to Favorites")}
        </button>
        <button
          type="button"
          className="rounded border px-3 py-1"
          onClick={/** Cancels the picker. @returns Nothing. */ () => close()}
        >
          {label("character-cancel", "Cancel")}
        </button>
        <button
          type="button"
          disabled={awaitingSelection || selected === undefined}
          className="office-dialog-primary disabled:opacity-50"
          onClick={accept}
        >
          {selectFont ? label("character-insert", "Insert") : label("character-ok", "OK")}
        </button>
      </div>
    </dialog>
  );
}
/** Displays one shared Sfx character history group and its native context actions. @param props - History list and interaction ports. @returns Native history controls. */
export function CharacterHistoryGroup({
  columns,
  caption,
  rows,
  label,
  resources,
  activateOnSingleClick = false,
  onInspect,
  onSelect,
  onActivate,
  onChange,
  focusFallback,
}: Readonly<{
  columns: 6 | 16;
  caption: string;
  rows: readonly CharAndFont[];
  label: CharacterDialogLabel;
  resources?: SvxCharacterMap | undefined;
  activateOnSingleClick?: boolean;
  onInspect?: (choice: CharAndFont) => void;
  onSelect: (choice: CharAndFont) => void;
  onActivate?: ((choice: CharAndFont) => void) | undefined;
  onChange: (rows: readonly CharAndFont[]) => void;
  focusFallback: () => void;
}>): React.JSX.Element {
  const [context, setContext] = useState<{
    choice: CharAndFont;
    origin: HTMLButtonElement;
    x: number;
    y: number;
  }>();
  const menu = useRef<HTMLDivElement>(null);
  /** Mirrors HandleContextMenu at the pointer or the selected icon centre. @param origin - Invoking icon. @param choice - Selected glyph. @param pointer - Optional mouse anchor. @returns Nothing. */
  function openMenu(
    origin: HTMLButtonElement,
    choice: CharAndFont,
    pointer?: { clientX: number; clientY: number },
  ): void {
    const rect = origin.getBoundingClientRect();
    onSelect(choice);
    setContext({
      choice,
      origin,
      x: pointer ? pointer.clientX - rect.left : rect.width / 2,
      y: pointer ? pointer.clientY - rect.top : rect.height / 2,
    });
  }
  useLayoutEffect(
    /** Keeps the menu above both the toolbar and the modal character picker. @returns Listener cleanup. */
    () => {
      const panel = menu.current;
      if (!context || !panel) return;
      if (panel.showPopover) {
        panel.popover = "manual";
        panel.showPopover();
      }
      /** Keeps both commands inside the viewport without resizing the history group. @returns Nothing. */
      const place = () => {
        const rect = context.origin.getBoundingClientRect();
        const x = rect.left + context.x,
          y = rect.top + context.y;
        panel.style.left =
          Math.max(4, Math.min(x, window.innerWidth - panel.offsetWidth - 4)) + "px";
        const bottom = window.innerHeight - panel.offsetHeight - 4;
        panel.style.top =
          Math.max(4, y > bottom ? Math.min(bottom, y - panel.offsetHeight) : y) + "px";
      };
      place();
      panel.querySelector("button")?.focus({ preventScroll: true });
      window.addEventListener("resize", place);
      document.addEventListener("scroll", place, true);
      return /** Stops tracking the invoking icon on dismissal. @returns Nothing. */ () => {
        window.removeEventListener("resize", place);
        document.removeEventListener("scroll", place, true);
      };
    },
    [context],
  );
  const [cursor, setCursor] = useState(0);
  /** Handles native icon view travel and full-dialog activation. @param event - Focused glyph key. @param index - Current history position. @returns Nothing. */
  function travel(event: React.KeyboardEvent<HTMLButtonElement>, index: number): void {
    if (event.altKey || event.metaKey || event.ctrlKey || event.nativeEvent.isComposing) return;
    if (event.key === "ContextMenu" || (event.shiftKey && event.key === "F10")) {
      event.preventDefault();
      event.stopPropagation();
      const choice = rows[index];
      if (choice && !event.repeat) openMenu(event.currentTarget, choice);
      return;
    }
    if (event.shiftKey) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      event.stopPropagation();
      const choice = rows[index];
      if (choice) onActivate?.(choice);
      return;
    }
    const last = rows.length - 1;
    const start = index - (index % columns);
    let next: number;
    switch (event.key) {
      case "ArrowLeft":
        next = Math.max(0, index - 1);
        break;
      case "ArrowRight":
        next = Math.min(last, index + 1);
        break;
      case "ArrowUp":
        next = start === 0 ? index : index - columns;
        break;
      case "ArrowDown":
        next = start + columns > last ? index : Math.min(last, index + columns);
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = last;
        break;
      case "PageUp":
        next = index % columns;
        break;
      case "PageDown":
        next = Math.min(last, last - (last % columns) + (index % columns));
        break;
      default:
        return;
    }
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.parentElement?.querySelectorAll("button")[next]?.focus();
  }
  return (
    <fieldset className="grid min-w-0 grid-cols-1 gap-1 rounded border border-slate-200 p-2">
      <legend className="px-1 text-sm">{caption}</legend>
      <div
        className={
          columns === 16 ? "grid gap-px overflow-x-auto py-1" : "grid gap-1 overflow-x-auto py-1"
        }
        style={{ gridTemplateColumns: `repeat(${columns}, minmax(1.5rem, 1fr))` }}
      >
        {rows.map(
          /** Renders a saved glyph in its stored font. @param row - Character and font. @param index - Native list position. @returns Glyph control. */
          (row, index) => {
            return (
              <button
                key={index}
                type="button"
                style={{ fontFamily: row.font }}
                className="min-w-0 rounded border border-slate-300 px-0.5 py-1 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-indigo-600"
                title={characterInfoText(row.character, resources)}
                tabIndex={index === Math.min(cursor, rows.length - 1) ? 0 : -1}
                onKeyDown={
                  /** Moves within this history group. @param event - Glyph key. @returns Nothing. */ (
                    event,
                  ) => travel(event, index)
                }
                aria-label={`${row.character} — ${row.font}`}
                onDoubleClick={
                  /** Dispatches to the live document frame. @returns Nothing. */ () => {
                    if (!activateOnSingleClick) onActivate?.(row);
                  }
                }
                onClick={
                  /** Selects the saved character. @returns Nothing. */ () => {
                    if (activateOnSingleClick) onActivate?.(row);
                    else onSelect(row);
                  }
                }
                onFocus={
                  /** Keeps one tab stop at the current icon. @returns Nothing. */ () => {
                    setCursor(index);
                    onSelect(row);
                  }
                }
                onPointerEnter={
                  /** Reports the character under the pointer. @returns Nothing. */ () =>
                    onInspect?.(row)
                }
                onContextMenu={
                  /** Shows the source Remove and Clear All actions. @param event - Pointer or keyboard context event. @returns Nothing. */
                  (event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    openMenu(event.currentTarget, row, event.button === 2 ? event : undefined);
                  }
                }
              >
                {row.character}
              </button>
            );
          },
        )}
      </div>
      {context && (
        <div
          ref={menu}
          role="menu"
          aria-label={caption}
          className="fixed inset-auto m-0 z-[110] grid w-max max-w-[calc(100vw-8px)] max-h-[calc(100dvh-8px)] overflow-auto rounded-lg border border-slate-200 bg-white p-1 text-sm text-slate-800 shadow-lg"
          onBlur={
            /** Closes the context menu when focus leaves. @param event - Focus change. @returns Nothing. */
            (event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setContext(undefined);
            }
          }
          onKeyDown={
            /** Restores the invoking glyph on Cancel and moves between the two menu items. @param event - Navigation event. @returns Nothing. */
            (event) => {
              if (event.key === "Escape") {
                event.stopPropagation();
                event.preventDefault();
                context.origin.focus({ preventScroll: true });
                setContext(undefined);
              } else if (["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) {
                event.stopPropagation();
                event.preventDefault();
                const [first, last] =
                  event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="menuitem"]');
                (event.key === "Home"
                  ? first
                  : event.key === "End" || event.target === first
                    ? last
                    : first
                )?.focus();
              }
            }
          }
        >
          <button
            type="button"
            role="menuitem"
            className="rounded px-3 py-1.5 text-left hover:bg-indigo-50 focus:bg-indigo-100 focus:outline-none"
            onClick={
              /** Removes the invoking glyph. @returns Nothing. */
              () => {
                onChange(removeCharacter(rows, context.choice));
                setContext(undefined);
                focusFallback();
              }
            }
          >
            {label("character-remove", "Remove")}
          </button>
          <button
            type="button"
            role="menuitem"
            className="rounded px-3 py-1.5 text-left hover:bg-indigo-50 focus:bg-indigo-100 focus:outline-none"
            onClick={
              /** Clears the selected history list. @returns Nothing. */
              () => {
                onChange([]);
                setContext(undefined);
                focusFallback();
              }
            }
          >
            {label("character-clear-all", "Clear All")}
          </button>
        </div>
      )}
    </fieldset>
  );
}
