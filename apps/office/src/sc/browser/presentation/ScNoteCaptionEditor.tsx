/** @fileoverview Browser text input for Calc's temporarily visible comment caption. */
import { useLayoutEffect, useRef } from "react";
import type { ScNoteEditor, ScNoteEditSession } from "../../source/ui/view/viewfun6";

/** Edits a native Calc comment in its grid caption. @param props - Active caption owner, anchor and position. @returns In-grid caption text input. */
export function ScNoteCaptionEditor({
  editor,
  session,
  cellId,
  place,
}: {
  readonly editor: ScNoteEditor;
  readonly session: ScNoteEditSession;
  readonly cellId: string;
  readonly place: (element: HTMLElement | null) => void;
}): React.JSX.Element {
  const input = useRef<HTMLTextAreaElement>(null);
  useLayoutEffect(
    /** Repositions the caption without changing the editing caret. @returns Nothing. */ () =>
      place(input.current),
    [place],
  );
  useLayoutEffect(
    /** Enters caption text mode and places the caret after the existing text. @returns Nothing. */ () => {
      const control = input.current;
      if (!control) return;
      control.focus({ preventScroll: true });
      control.setSelectionRange(control.value.length, control.value.length);
    },
    [session],
  );

  return (
    <textarea
      ref={input}
      aria-label="Comment text"
      className="absolute z-30 h-24 w-56 max-w-[90%] resize-none rounded border border-amber-400 bg-[#ffffc0] p-2 text-slate-900 shadow outline-indigo-500"
      defaultValue={session.initialText}
      onChange={
        /** Updates the current native caption draft. @param event - Platform input. @returns Nothing. */
        (event) => session.SetText(event.currentTarget.value)
      }
      onBlur={
        /** Completes the comment when focus leaves. @returns Nothing. */ () =>
          editor.Close(session)
      }
      onKeyDown={
        /** Escape finishes the native drawing-text edit and returns focus to the spreadsheet. @param event - Platform key event. @returns Nothing. */
        (event) => {
          if (event.key !== "Escape" || event.nativeEvent.isComposing) return;
          event.preventDefault();
          event.stopPropagation();
          const cell = event.currentTarget.ownerDocument.getElementById(cellId);
          editor.Close(session);
          cell?.closest<HTMLElement>('[role="grid"]')?.focus({ preventScroll: true });
        }
      }
    />
  );
}
