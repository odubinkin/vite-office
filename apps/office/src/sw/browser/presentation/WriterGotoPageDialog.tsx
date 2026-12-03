/** @fileoverview Browser presentation of the shared native Go to Page dialog. */
import { useEffect, useRef, useState } from "react";
import { useBrowserLocalization } from "../../../framework/browser/localization/browser-localization-context";
import { WriterDialogHeader } from "./WriterDialogHeader";

/** Presents the native bounded page entry and its asynchronous completion. @param props - Source page state and dialog actions. @returns Page dialog. */
export function WriterGotoPageDialog({
  current,
  count,
  onSubmit,
  onCancel,
}: Readonly<{
  current: number;
  count: number;
  onSubmit: (page: number) => void;
  onCancel: () => void;
}>): React.JSX.Element {
  const localization = useBrowserLocalization();
  const title = localization.GetText("writer.goto-page.title", "Go to Page");
  const input = useRef<HTMLInputElement>(null);
  const [draft, setDraft] = useState(String(current));
  useEffect(
    /** Selects the original physical page number for typing over it. @returns Nothing. */ () => {
      input.current?.focus();
      input.current?.select();
    },
    [],
  );

  return (
    <div
      aria-label={title}
      aria-modal="true"
      className="fixed inset-0 z-50 grid place-items-center bg-slate-950/40 p-4"
      data-writer-modal="true"
      role="dialog"
      onKeyDown={
        /** Cancels the original request on Escape. @param event - Dialog key. @returns Nothing. */ (
          event,
        ) => {
          if (event.key !== "Escape") return;
          event.stopPropagation();
          onCancel();
        }
      }
    >
      <form
        className="w-full max-w-sm bg-white"
        data-writer-modal-panel="true"
        noValidate
        onSubmit={
          /** Returns the bounded one-based physical page. @param event - Acceptance event. @returns Nothing. */ (
            event,
          ) => {
            event.preventDefault();
            const number = Number.parseInt(draft, 10);
            onSubmit(Number.isFinite(number) ? Math.min(count, Math.max(1, number)) : current);
          }
        }
      >
        <WriterDialogHeader title={title} onClose={onCancel} />
        <div className="writer-dialog-content flex items-center gap-2">
          <label className="flex items-center gap-2">
            {localization.GetText("writer.goto-page.label", "Page:")}
            <input
              ref={input}
              type="number"
              min={1}
              max={count}
              className="w-20 rounded border border-slate-300 px-2 py-1"
              value={draft}
              onChange={
                /** Keeps the editable page text including a temporary empty value. @param event - Page number input. @returns Nothing. */ (
                  event,
                ) => setDraft(event.currentTarget.value)
              }
            />
          </label>
          <span>
            {localization.GetText("writer.goto-page.count", "of $1").replace("$1", String(count))}
          </span>
        </div>
        <div className="writer-dialog-actions">
          <button type="button" onClick={onCancel}>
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
