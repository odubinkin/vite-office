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
const pageSize = 64;

/** Selects a codepoint from the native browser character map. @param props - Picker controls and selected-symbol callback. @returns Dialog. */
export function SpecialCharacterDialog({
  label,
  family,
  close,
  selectFont = false,
}: Readonly<{
  label: CharacterDialogLabel;
  family: string;
  close: (pair?: CharAndFont) => void;
  selectFont?: boolean;
}>): React.JSX.Element {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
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
    if (pair === undefined || selected === undefined) return;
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
    Math.max(0, Math.floor((count - 1) / pageSize) * pageSize),
  );
  const displayed = selected ?? map.GetCharFromIndex(start);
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
      className="fixed inset-0 z-[60] m-auto max-h-[85dvh] w-[min(90vw,30rem)] overflow-auto rounded-lg border border-slate-300 bg-white p-4 shadow-xl"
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
      <div className="grid gap-3 px-2 py-3">
        <label className="grid gap-1 text-sm">
          {label("character-font", "Font")}
          {selectFont ? (
            <select
              value={activeFamily}
              className="rounded border border-slate-300 p-1"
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
            <input disabled value={activeFamily} className="rounded border border-slate-300 p-1" />
          )}
        </label>
        <label className="grid gap-1 text-sm">
          {label("character-subset", "Subset")}
          <select
            disabled={matches !== undefined || subsets.length === 0}
            className="rounded border border-slate-400 p-1"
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
        <label className="grid gap-1 text-sm">
          {label("character-search", "Search")}
          <input
            disabled={resources === undefined}
            className="rounded border border-slate-400 p-1"
            value={query}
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
        <div className="grid grid-cols-8 gap-1" style={{ fontFamily: activeFamily }}>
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
                  className="rounded border border-slate-300 p-1 aria-pressed:border-indigo-700"
                  onClick={/** Selects the glyph. @returns Nothing. */ () => choose(value)}
                  onKeyDown={
                    /** Accepts Return from the character grid without updating the recent list. @param event - Grid key. @returns Nothing. */
                    (event) => {
                      if (event.key !== "Enter") return;
                      event.preventDefault();
                      event.stopPropagation();
                      close({ character: String.fromCodePoint(value), font: activeFamily });
                    }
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
              /** Shows previous glyphs. @returns Nothing. */ () => setOffset(start - pageSize)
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
        <div className="grid grid-cols-2 gap-2">
          <label className="grid gap-1 text-sm">
            {label("character-hex", "Hexadecimal")}
            <input
              ref={input}
              readOnly={matches !== undefined}
              className="rounded border border-slate-400 p-1"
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
          <label className="grid gap-1 text-sm">
            {label("character-decimal", "Decimal")}
            <input
              className="rounded border border-slate-400 p-1"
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
          {selected === undefined ? "" : resources?.GetName(selected)}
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
              onChoose={chooseHistory}
              onContext={chooseHistory}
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
        <div className="flex flex-wrap justify-end gap-2">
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
            disabled={selected === undefined}
            className="rounded bg-indigo-700 px-3 py-1 text-white disabled:opacity-50"
            onClick={accept}
          >
            {selectFont ? label("character-insert", "Insert") : label("character-ok", "OK")}
          </button>
        </div>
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
  onChoose,
  onInspect,
  onContext,
  onChange,
  focusFallback,
}: Readonly<{
  columns: 6 | 16;
  caption: string;
  rows: readonly CharAndFont[];
  label: CharacterDialogLabel;
  resources?: SvxCharacterMap | undefined;
  onChoose: (choice: CharAndFont) => void;
  onInspect?: (choice: CharAndFont) => void;
  onContext?: (choice: CharAndFont) => void;
  onChange: (rows: readonly CharAndFont[]) => void;
  focusFallback: () => void;
}>): React.JSX.Element {
  const [context, setContext] = useState<CharAndFont>();
  const menuOrigin = useRef<HTMLButtonElement>(null);
  const [cursor, setCursor] = useState(0);
  /** Moves the icon view cursor without activating the character. @param event - Focused glyph key. @param index - Current history position. @returns Nothing. */
  function travel(event: React.KeyboardEvent<HTMLButtonElement>, index: number): void {
    if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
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
                className="rounded border border-slate-300 px-0.5 py-1 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-indigo-600"
                title={characterInfoText(row.character, resources)}
                tabIndex={index === Math.min(cursor, rows.length - 1) ? 0 : -1}
                onKeyDown={
                  /** Moves within this history group. @param event - Glyph key. @returns Nothing. */ (
                    event,
                  ) => travel(event, index)
                }
                aria-label={`${row.character} — ${row.font}`}
                onClick={/** Selects the saved character. @returns Nothing. */ () => onChoose(row)}
                onFocus={
                  /** Keeps one tab stop at the current icon. @returns Nothing. */ () => {
                    setCursor(index);
                    onInspect?.(row);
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
                    onContext?.(row);
                    menuOrigin.current = event.currentTarget;
                    setContext(row);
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
          role="menu"
          aria-label={caption}
          className="flex gap-2 rounded border border-slate-300 bg-white p-1 shadow"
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
                menuOrigin.current?.focus();
                setContext(undefined);
              } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                event.preventDefault();
                const [first, last] =
                  event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="menuitem"]');
                (event.target === first ? last : first)?.focus();
              }
            }
          }
        >
          <button
            type="button"
            role="menuitem"
            ref={
              /** Places keyboard focus on the first context action. @param button - Menu item. @returns Nothing. */
              (button) => button?.focus()
            }
            onClick={
              /** Removes the invoking glyph. @returns Nothing. */
              () => {
                onChange(removeCharacter(rows, context));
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
