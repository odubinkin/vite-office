/** @fileoverview Presents CUI insertrowcolumn.ui for the Writer table shell. */
import { useId, useState } from "react";
import type { WriterInsertRowColumnResult } from "../../source/uibase/dialog/writer-dialog-controller";
import { WriterDialogHeader } from "./WriterDialogHeader";

/** Presents the original count and position groups. @param props - Dialog mode and completion callbacks. @returns Table insertion dialog. */
export function WriterInsertRowColumnDialog({
  column,
  onClose,
}: Readonly<{
  column: boolean;
  onClose: (result?: WriterInsertRowColumnResult) => void;
}>): React.JSX.Element {
  const title = column ? "Insert Columns" : "Insert Rows";
  const group = useId();
  const [count, setCount] = useState("1");
  const [after, setAfter] = useState(false);
  const [help, setHelp] = useState(false);
  const value = Number(count);
  const valid = Number.isInteger(value) && value >= 1 && value <= 200;
  /** Discards the unaccepted count and position. @returns Nothing. */
  function cancel(): void {
    onClose();
  }
  return (
    <div
      role="dialog"
      aria-label={title}
      aria-modal="true"
      data-writer-modal="true"
      className="fixed inset-0 z-50 grid place-items-center bg-slate-950/40 p-4"
      onKeyDown={
        /** Cancels insertion before dispatch. @param event - Dialog key. @returns Nothing. */ (
          event,
        ) => {
          if (event.key === "Escape") {
            event.preventDefault();
            event.stopPropagation();
            onClose();
          }
        }
      }
    >
      <form
        data-writer-modal-panel="true"
        className="w-full max-w-sm bg-white"
        onSubmit={
          /** Returns the original insertion count and position. @param event - Form submission. @returns Nothing. */ (
            event,
          ) => {
            event.preventDefault();
            if (valid) onClose({ count: value, after });
          }
        }
      >
        <WriterDialogHeader title={title} onClose={cancel} />
        <div className="writer-dialog-content">
          <fieldset className="grid gap-2 rounded border p-3">
            <legend className="px-1 font-bold">Insert</legend>
            <label className="flex items-center gap-3 text-sm">
              Number
              <input
                autoFocus
                type="number"
                min={1}
                max={200}
                step={1}
                required
                className="w-24 rounded border px-2 py-1"
                value={count}
                onChange={
                  /** Keeps the native spin field's current edit. @param event - Count change. @returns Nothing. */ (
                    event,
                  ) => setCount(event.currentTarget.value)
                }
              />
            </label>
          </fieldset>
          <fieldset className="grid gap-2 rounded border p-3">
            <legend className="px-1 font-bold">Position</legend>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                name={group}
                checked={!after}
                onChange={/** Selects the leading edge. @returns Nothing. */ () => setAfter(false)}
              />
              {column ? "Before selection" : "Above selection"}
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                name={group}
                checked={after}
                onChange={/** Selects the trailing edge. @returns Nothing. */ () => setAfter(true)}
              />
              {column ? "After selection" : "Below selection"}
            </label>
          </fieldset>
          {help && (
            <p role="note" className="text-sm">
              Choose the number of {column ? "columns" : "rows"} and where to insert them.
            </p>
          )}
        </div>
        <div className="writer-dialog-actions">
          <button
            type="button"
            className="mr-auto rounded border px-3 py-1"
            onClick={/** Opens help for this mode. @returns Nothing. */ () => setHelp(true)}
          >
            Help
          </button>
          <button type="button" className="rounded border px-3 py-1" onClick={cancel}>
            Cancel
          </button>
          <button type="submit" className="writer-dialog-primary" disabled={!valid}>
            OK
          </button>
        </div>
      </form>
    </div>
  );
}
