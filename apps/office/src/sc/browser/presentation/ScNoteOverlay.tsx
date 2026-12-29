/** @fileoverview DOM comment captions and formula help for Calc's native grid help. */
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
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

/** Owns transient browser help for native comments. @param tab - Visible sheet. @param editing - Whether the cell editor is open. @param editor - Native caption owner. @param pane - Visible grid body and logical insets. @returns Cell and keyboard bindings. */
export function useScNoteOverlay(
  tab: number,
  editing: boolean,
  editor: ScNoteEditor | undefined,
  pane: { headerWidth: number; headerHeight: number; width: number; height: number; zoom: number },
) {
  const session = useSyncExternalStore(
    editor?.Subscribe ?? noEditorSubscription,
    editor?.GetSnapshot ?? noEditor,
  );
  const suppressHelp = editing || session !== null;
  // ScGridWindow owns one ScNoteOverlay, including while its timer is pending.
  const marker = useRef<{ cellId: string; keyboard: boolean; timer: number } | undefined>(
    undefined,
  );
  const [visible, setVisible] = useState<string>();
  const hide = useCallback(() => {
    if (!marker.current) return;
    window.clearTimeout(marker.current.timer);
    marker.current = undefined;
    setVisible(undefined);
  }, []);
  useEffect(() => hide, [hide, tab, suppressHelp, editor]);

  /** Starts the native 800 ms delay or the 70 ms keyboard and adjacent-note delay. @param cellId - Requested cell. @param keyboard - Whether invoked by Ctrl+F1. @returns Nothing. */
  function request(cellId: string, keyboard: boolean): void {
    const current = marker.current;
    if (suppressHelp || (!keyboard && (current?.keyboard || current?.cellId === cellId))) return;
    hide();
    const timer = window.setTimeout(() => setVisible(cellId), keyboard || current ? 70 : 800);
    marker.current = { cellId, keyboard, timer };
  }

  /** Routes native comment keys before ordinary grid handling. @param event - Platform key. @param activeId - Cursor cell identity. @param note - Cursor note. @returns Whether consumed. */
  function handleKey(
    event: KeyboardEvent,
    activeId: string | undefined,
    note: ScPostIt | null,
  ): boolean {
    if (["Control", "Meta", "Alt", "Shift"].includes(event.key)) return false;
    const keyboardHelp = marker.current?.keyboard;
    const mod1 = event.ctrlKey || event.metaKey;
    if (!suppressHelp && event.key === "F1" && mod1 && !event.shiftKey && !event.altKey) {
      event.preventDefault();
      if (keyboardHelp || !activeId || !note || note.IsCaptionShown()) hide();
      else request(activeId, true);
      return true;
    }
    const escape =
      keyboardHelp && event.key === "Escape" && !mod1 && !event.shiftKey && !event.altKey;
    hide();
    if (escape) event.preventDefault();
    return !!escape;
  }

  /** Binds one stored note to its visible cell and caption layer. @param note - Borrowed note. @param position - Editable pane position. @param cellId - Pane cell identity. @param showAuthor - Module setting. @param left - Logical cell start. @param top - Cell top. @param right - Logical cell end. @param bottom - Cell bottom. @returns Cell bindings and caption. */
  function cell(
    note: ScPostIt | null,
    position: ScAddress | undefined,
    cellId: string,
    showAuthor: boolean,
    left: number,
    top: number,
    right: number,
    bottom: number,
  ) {
    if (!note && !session) return;
    /** Fits a measured caption using ScCaptionCreator::AutoPlaceCaption in inline coordinates. @param element - Editor or note. @returns Nothing. */
    function place(element: HTMLElement | null): void {
      if (!element || pane.width <= 0 || pane.height <= 0) return;
      const { width, height, headerWidth, headerHeight, zoom } = pane;
      // Convert the native 600 and 1500 hundredths of a millimetre to CSS pixels.
      const gap = Math.round((600 * 96 * zoom) / 2540);
      const offset = Math.round((1500 * 96 * zoom) / 2540);
      const style = element.style;
      style.maxHeight = height + "px";
      style.maxWidth = "min(18rem, " + width + "px)";
      const w = element.offsetWidth,
        h = element.offsetHeight;
      const fitsStart = left >= w + gap,
        fitsEnd = width - right >= w + gap;
      const above = top >= h + gap,
        below = height - bottom >= h + gap;
      let x, y;
      if (fitsStart || fitsEnd || (!above && !below)) {
        const start = !fitsEnd && (fitsStart || left > width - right);
        x = start ? left - gap - w : right + gap;
        y = top - offset;
      } else {
        x = left + offset;
        y = above ? top - gap - h : bottom + gap;
      }
      style.insetInlineStart = headerWidth + Math.max(0, Math.min(x, width - w)) + "px";
      style.top = headerHeight + Math.max(0, Math.min(y, height - h)) + "px";
    }
    if (session && editor && position?.equals(session.position))
      return {
        caption: (
          <ScNoteCaptionEditor
            key={cellId}
            editor={editor}
            session={session}
            cellId={cellId}
            place={place}
          />
        ),
      };
    if (!note) return undefined;
    const shown = note.IsCaptionShown();
    const help = !shown && !suppressHelp && visible === cellId;
    /** Requests help after a move with no drag button held. @param event - Cell pointer. @returns Nothing. */
    function hover(event: PointerEvent<HTMLDivElement>): void {
      if (!event.buttons && event.pointerType !== "touch") request(cellId, false);
    }
    // Overscan cells must not pin permanent captions to the pane edge.
    // An explicit help request belongs to the active cell until dismissed.
    const inView =
      pane.width <= 0 ||
      pane.height <= 0 ||
      (left < pane.width && top < pane.height && right > 0 && bottom > 0);
    const display = help || (shown && inView);
    const id = `${cellId}-comment`;
    const author = note.GetAuthor();
    const date = note.GetDate();
    return {
      attributes: {
        "aria-describedby": display ? id : undefined,
        "data-calc-note-help": shown ? undefined : "",
        onPointerEnter: shown ? undefined : hover,
        onPointerMove: shown ? undefined : hover,
        onPointerLeave: shown
          ? undefined
          : (event: PointerEvent<HTMLDivElement>) => {
              if (marker.current?.keyboard || marker.current?.cellId !== cellId) return;
              const next = event.relatedTarget;
              // Entering the next note directly reuses the native short timeout.
              if (
                !event.buttons &&
                next instanceof Element &&
                next.closest("[data-calc-note-help]") &&
                next.closest('[role="grid"]') === event.currentTarget.closest('[role="grid"]')
              )
                return;
              hide();
            },
      },
      caption: display && (
        <div
          key={cellId}
          role={help ? "tooltip" : "note"}
          id={id}
          className="pointer-events-none absolute z-20 w-max overflow-hidden max-w-[min(18rem,90%)] whitespace-pre-wrap break-words rounded border border-amber-300 bg-[#ffffc0] px-2 py-1 shadow"
          ref={place}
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

  return { cell, handleKey, finish, hide };
}
