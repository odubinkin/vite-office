/** @fileoverview DOM comment captions and formula help for Calc's native grid help. */
import { useEffect, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import type { ScAddress } from "../../inc/address";
import type { ScDocument } from "../../inc/document";
import { text } from "../../../i18nlangtag/source/isolang/isolang.tables";
import type { ScPostIt } from "../../inc/postit";
import type { ScNoteEditor } from "../../source/ui/view/viewfun6";
import { ScNoteCaptionEditor } from "./ScNoteCaptionEditor";

/** Provides a stable empty source when the grid has no caption editor owner. @returns Empty snapshot. */
function noEditor(): null {
  return null;
}

/** Provides a stable subscription fallback for standalone grids. @returns Cleanup. */
function noEditorSubscription(): () => void {
  return /** Releases no resources when no editor is attached. @returns Nothing. */ () => {};
}

/** Reads the original formula text for the grid help request. @param document - Active workbook. @param position - Formula cell. @returns Nonempty help text. */
export function readFormulaHint(document: ScDocument, position: ScAddress): string | undefined {
  const expression = document.GetFormulaCell(position)?.GetFormula(document.GetGrammar());
  if (!expression) return undefined;
  try {
    return text(expression) || undefined;
  } finally {
    expression.dispose();
  }
}

/** Owns transient browser help for native comments. @param editing - Whether the cell editor is open. @param editor - Native caption owner. @returns Cell and keyboard bindings. */
export function useScNoteOverlay(editing: boolean, editor?: ScNoteEditor) {
  const session = useSyncExternalStore(
    editor?.Subscribe ?? noEditorSubscription,
    editor?.GetSnapshot ?? noEditor,
  );
  const suppressHelp = editing || session !== null;
  const [hoveredNote, setHoveredNote] = useState<string>();
  const [hoverHelp, setHoverHelp] = useState<string>();
  const [keyboardHelp, setKeyboardHelp] = useState<string>();
  useEffect(
    /** Schedules the native mouse note delay. @returns Timer cleanup. */ () => {
      if (!hoveredNote || keyboardHelp || suppressHelp) return;
      const timer = window.setTimeout(
        /** Shows help for the cell currently under the pointer. @returns Nothing. */ () =>
          setHoverHelp(hoveredNote),
        800,
      );
      return /** Cancels help after leaving the cell. @returns Nothing. */ () =>
        window.clearTimeout(timer);
    },
    [hoveredNote, keyboardHelp, suppressHelp],
  );

  /** Routes native comment keys before ordinary grid handling. @param event - Platform key. @param activeId - Cursor cell identity. @param note - Cursor note. @returns Whether consumed. */
  function handleKey(
    event: KeyboardEvent,
    activeId: string | undefined,
    note: ScPostIt | null,
  ): boolean {
    const mod1 = event.ctrlKey || event.metaKey;
    if (!suppressHelp && event.key === "F1" && mod1 && !event.shiftKey && !event.altKey) {
      event.preventDefault();
      setKeyboardHelp(keyboardHelp || !note || note.IsCaptionShown() ? undefined : activeId);
      return true;
    }
    const escape =
      keyboardHelp && event.key === "Escape" && !mod1 && !event.shiftKey && !event.altKey;
    setKeyboardHelp(undefined);
    if (escape) event.preventDefault();
    return !!escape;
  }

  /** Binds one stored note to its visible cell and caption layer. @param note - Borrowed note. @param position - Editable pane position. @param cellId - Pane cell identity. @param showAuthor - Module setting. @param inset - Start of the visible grid. @param right - Cell trailing edge. @param top - Cell top. @param rtl - Sheet direction. @returns Cell bindings and caption. */
  function cell(
    note: ScPostIt | null,
    position: ScAddress | undefined,
    cellId: string,
    showAuthor: boolean,
    inset: number,
    right: number,
    top: number,
    rtl = false,
  ) {
    const style = {
      [rtl ? "right" : "left"]: `clamp(${inset}px, ${right}px, max(${inset}px, 100% - 18rem))`,
      top,
    };
    if (session && editor && position?.equals(session.position))
      return {
        caption: (
          <ScNoteCaptionEditor
            key={cellId}
            editor={editor}
            session={session}
            cellId={cellId}
            style={style}
          />
        ),
      };
    if (!note) return undefined;
    const shown = note.IsCaptionShown();
    const help =
      !shown &&
      !suppressHelp &&
      (keyboardHelp === cellId ||
        (!keyboardHelp && hoveredNote === cellId && hoverHelp === cellId));
    const id = `${cellId}-comment`;
    const author = note.GetAuthor();
    const date = note.GetDate();
    return {
      attributes: {
        "aria-describedby": shown || help ? id : undefined,
        onPointerEnter: shown
          ? undefined
          : /** Arms help when the pointer enters a cell with a hidden caption. @returns Nothing. */ () =>
              setHoveredNote(cellId),
        onPointerLeave: shown
          ? undefined
          : /** Clears mouse help while leaving keyboard help in place. @returns Nothing. */ () => {
              setHoveredNote(undefined);
              setHoverHelp(undefined);
            },
      },
      caption: (shown || help) && (
        <div
          key={cellId}
          role={help ? "tooltip" : "note"}
          id={id}
          className="pointer-events-none absolute z-20 w-max max-w-[min(18rem,90%)] whitespace-pre-wrap break-words rounded border border-amber-300 bg-[#ffffc0] px-2 py-1 shadow"
          style={style}
        >
          {help && showAuthor && (author || date) && (
            <div className="font-semibold">
              {author && date ? `${author}, ${date}` : author || date}
            </div>
          )}
          {note.GetText()}
        </div>
      ),
    };
  }

  /** Ends the current caption before a grid pointer operation changes the cursor. @returns Nothing. */
  function finish(): void {
    if (session) editor?.Close(session);
  }

  return { cell, handleKey, finish };
}
