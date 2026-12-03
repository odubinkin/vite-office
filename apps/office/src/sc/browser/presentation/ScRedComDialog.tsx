/** @fileoverview Browser projection of the native Calc tracked change comment dialog. */
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useId, useState } from "react";
import { DialogHeader } from "../../../framework/browser/presentation/DialogHeader";
import type { ScChangeCommentPage, ScChangeCommentResult } from "../../source/ui/miscdlgs/redcom";

/** Dialog content, accepted result and dismissal callback. */
interface Props {
  readonly page: ScChangeCommentPage;
  readonly onSubmit: (response: ScChangeCommentResult) => void;
  readonly onCancel: () => void;
}

/** Renders action title, attribution, comment and native travel controls. @param props - Native page and lifecycle. @returns Modal comment editor. */
export function ScRedComDialog({ page, onSubmit, onCancel }: Props): React.JSX.Element {
  const [comment, setComment] = useState(page.comment);
  const id = useId();
  const time = page.timestamp ? new Date(page.timestamp.slice(0, 19)) : undefined;
  const date =
    time &&
    new Intl.DateTimeFormat(undefined, { dateStyle: "short", timeStyle: "short" }).format(time);
  const title = page.title || "Edit Comment";
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      data-office-modal="true"
      className="fixed inset-0 z-[60] grid place-items-center bg-slate-950/50 p-4 backdrop-blur-[2px]"
      onKeyDown={
        /** Handles original Cancel from the keyboard. @param event - Keyboard event. @returns Nothing. */
        (event) => {
          if (event.key !== "Escape") return;
          event.stopPropagation();
          onCancel();
        }
      }
    >
      <form
        data-office-modal-panel="true"
        className="office-dialog-form max-h-full w-full max-w-lg overflow-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onSubmit={
          /** Submits the current comment. @param event - Form event. @returns Nothing. */
          (event) => {
            event.preventDefault();
            onSubmit({ action: "accept", comment });
          }
        }
      >
        <DialogHeader title={title} onClose={onCancel} />
        <fieldset className="space-y-2 p-4">
          <legend>Contents</legend>
          <div className="flex gap-3">
            <span>Author</span>
            <span>
              {page.author}
              {date ? `, ${date}` : ""}
            </span>
          </div>
          <label htmlFor={id}>Text</label>
          <textarea
            id={id}
            rows={10}
            autoFocus
            value={comment}
            onChange={
              /** Keeps the current draft until a native action. @param event - Text input event. @returns Nothing. */
              (event) => setComment(event.currentTarget.value)
            }
            className="w-full rounded-md border border-slate-300 px-3 py-2"
          />
        </fieldset>
        <div className="office-dialog-actions">
          <button type="button" className="office-dialog-secondary" disabled>
            Help
          </button>
          <div className="mr-auto flex gap-2">
            <button
              type="button"
              className="office-dialog-secondary"
              aria-label="Previous Change"
              disabled={!page.previous}
              onClick={
                /** Applies the comment and travels backward. @returns Nothing. */
                () => onSubmit({ action: "previous", comment })
              }
            >
              <ChevronLeft size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="office-dialog-secondary"
              aria-label="Next Change"
              disabled={!page.next}
              onClick={
                /** Applies the comment and travels forward. @returns Nothing. */
                () => onSubmit({ action: "next", comment })
              }
            >
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          </div>
          <button type="button" className="office-dialog-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="office-dialog-primary">
            OK
          </button>
        </div>
      </form>
    </div>
  );
}
