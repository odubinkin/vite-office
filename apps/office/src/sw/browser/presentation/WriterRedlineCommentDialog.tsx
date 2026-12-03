/** @fileoverview Presents the tracked-change use of the native comment.ui dialog. */
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { WriterRedlineCommentState } from "../../source/uibase/dialog/writer-dialog-controller";
import { GetRedlineCommentTitle } from "../../source/uibase/shells/textfld-redline";
import { WriterDialogHeader } from "./WriterDialogHeader";

/** Formats the model's recorded author and timestamp for the dialog's Last Edit line. @param state - Native author and timestamp items. @returns Localized date and time alongside the author. */
function formatLastEdit({ author, stamp }: WriterRedlineCommentState): string {
  if (!stamp.Year || !stamp.Month || !stamp.Day) return author;
  const date = new Date(0);
  date.setUTCFullYear(stamp.Year, stamp.Month - 1, stamp.Day);
  date.setUTCHours(stamp.Hours, stamp.Minutes, stamp.Seconds);
  const day = new Intl.DateTimeFormat(undefined, {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: "UTC",
  }).format(date);
  const time = new Intl.DateTimeFormat(undefined, {
    timeStyle: "medium",
    timeZone: "UTC",
  }).format(date);
  const edited = `${day} ${time}`;
  return author ? `${author}, ${edited}` : edited;
}

/** Displays a modal native note buffer with tracked-change travel. @param props - Source input and completion handlers. @returns Comment dialog. */
export function WriterRedlineCommentDialog({
  initial,
  travel,
  onSubmit,
  onCancel,
}: Readonly<{
  initial: WriterRedlineCommentState;
  travel?: ((text: string, forward: boolean) => WriterRedlineCommentState | undefined) | undefined;
  onSubmit: (text: string) => void;
  onCancel: () => void;
}>): React.JSX.Element {
  const [state, setState] = useState(initial);
  const [text, setText] = useState(initial.text);
  const input = useRef<HTMLTextAreaElement>(null);
  const title = GetRedlineCommentTitle(state.type);
  useEffect(
    /** Focuses the native note editor when the request opens. @returns Nothing. */ () => {
      input.current?.focus();
    },
    [],
  );

  /** Saves and traverses through the native shell before replacing the input buffer. @param forward - True to visit the next change. @returns Nothing. */
  function move(forward: boolean): void {
    const next = travel?.(text, forward);
    if (!next) return;
    setState(next);
    setText(next.text);
    input.current?.focus();
  }

  return (
    <div
      aria-label={title}
      aria-modal="true"
      className="fixed inset-0 z-50 grid place-items-center bg-slate-950/40 p-4"
      data-writer-modal="true"
      role="dialog"
      onKeyDown={
        /** Cancels the pending buffer as the native modal Escape action. @param event - Keyboard event. @returns Nothing. */
        (event) => {
          if (event.key !== "Escape") return;
          event.stopPropagation();
          onCancel();
        }
      }
    >
      <form
        className="w-full max-w-md bg-white"
        data-writer-modal-panel="true"
        onSubmit={
          /** Completes the native output text item. @param event - Form submission. @returns Nothing. */
          (event) => {
            event.preventDefault();
            onSubmit(text);
          }
        }
      >
        <WriterDialogHeader title={title} onClose={onCancel} />
        <div className="writer-dialog-content">
          <fieldset className="grid gap-2">
            <legend>Contents</legend>
            {!state.hideAuthor && <p className="text-sm">{formatLastEdit(state)}</p>}
            <label className="grid gap-1 text-sm">
              Text
              <textarea
                ref={input}
                value={text}
                rows={10}
                className="w-full resize-y rounded border border-slate-300 p-2"
                onChange={
                  /** Updates the note buffer. @param event - Native text input. @returns Nothing. */
                  (event) => setText(event.target.value)
                }
              />
            </label>
          </fieldset>
        </div>
        <div className="writer-dialog-actions">
          {state.previous || state.next ? (
            <div className="mr-auto flex gap-2">
              <button
                aria-label="Previous change"
                className="disabled:opacity-50"
                type="button"
                disabled={!state.previous}
                onClick={
                  /** Applies the native previous-change action. @returns Nothing. */ () =>
                    move(false)
                }
              >
                <ChevronLeft size={16} />
              </button>
              <button
                aria-label="Next change"
                className="disabled:opacity-50"
                type="button"
                disabled={!state.next}
                onClick={
                  /** Applies the native next-change action. @returns Nothing. */ () => move(true)
                }
              >
                <ChevronRight size={16} />
              </button>
            </div>
          ) : null}
          <button className="writer-dialog-button" type="button" onClick={onCancel}>
            Cancel
          </button>
          <button className="writer-dialog-primary" type="submit">
            OK
          </button>
        </div>
      </form>
    </div>
  );
}
