/** @fileoverview Presents the native SwTableHeightDlg controls from Writer rowheight.ui. */
import { useDialogButtonKeys } from "../../../vcl/browser/dialog-controls";
import { MetricSpinButton } from "../../../svtools/browser/control/MetricSpinButton";
import { FieldUnit } from "../../../tools/inc/fldunit";
import { WriterDialogHeader } from "./WriterDialogHeader";
import { useState } from "react";
import { SwTableHeightDlg } from "../../source/ui/table/rowht";

/** Renders one native height draft, retaining all mutation in Apply. @param props - Native draft and close handlers. @returns Row height modal. */
export function WriterRowHeightDialog({
  draft,
  unit = FieldUnit.CM,
  onCancel,
  onSubmit,
}: Readonly<{
  unit?: FieldUnit;
  draft: SwTableHeightDlg;
  onCancel: () => void;
  onSubmit: () => void;
}>): React.JSX.Element {
  const [, refresh] = useState(0);
  const [help, setHelp] = useState(false);
  const { handlers } = useDialogButtonKeys();
  return (
    <div
      role="dialog"
      aria-label="Row Height"
      aria-modal="true"
      data-writer-modal="true"
      className="fixed inset-0 z-50 grid place-items-center bg-slate-950/40 p-4 max-sm:p-2"
      onKeyDown={
        /** Cancels the unaccepted draft with Escape. @param event - Dialog key event. @returns Nothing. */
        (event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            event.stopPropagation();
            onCancel();
          }
        }
      }
    >
      <form
        {...handlers}
        data-writer-modal-panel="true"
        className="office-dialog-panel w-full max-w-sm!"
        onSubmit={
          /** Accepts the native draft through its owner. @param event - Form event. @returns Nothing. */
          (event) => {
            event.preventDefault();
            onSubmit();
          }
        }
      >
        <WriterDialogHeader title="Row Height" onClose={onCancel} />
        <div className="office-dialog-content @container">
          <fieldset className="grid gap-3 rounded border p-3">
            <legend className="px-1 font-bold">Height</legend>
            <MetricSpinButton
              formatted
              autoFocus
              onFocus={
                /** Selects text on initial dialog focus. @param event - Entry focus. @returns Nothing. */
                (event) => {
                  if (!event.currentTarget.form?.contains(event.relatedTarget))
                    event.currentTarget.select();
                }
              }
              unit={unit}
              aria-label={`Height (${unit === FieldUnit.INCH ? "in" : "cm"})`}
              title="Enter the height that you want for the selected row(s)."
              className="min-w-0 flex-1 rounded border px-2 py-1"
              minimum={SwTableHeightDlg.MINLAY}
              maximum={SwTableHeightDlg.MAX_HEIGHT}
              value={draft.height}
              onValueChange={
                /** Edits the existing source-owned height draft. @param twips - Accepted height. @returns Nothing. */ (
                  twips,
                ) => {
                  draft.SetHeight(twips);
                  refresh(
                    /** Presents accepted height. @param version - Previous render. @returns Next render. */ (
                      version,
                    ) => version + 1,
                  );
                }
              }
            />
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                aria-keyshortcuts="Alt+F"
                checked={draft.fit}
                title="Automatically adjusts the row height to match the contents of the cells."
                onChange={
                  /** Updates the native automatic height flag. @param event - Fit toggle. @returns Nothing. */
                  (event) => {
                    draft.SetFit(event.target.checked);
                    refresh(
                      /** Presents the native fit state. @param version - Previous render. @returns Next render. */ (
                        version,
                      ) => version + 1,
                    );
                  }
                }
              />
              Fit to size
            </label>
          </fieldset>
          {help ? (
            <p role="note" className="text-sm">
              Changes the height of the selected row(s). Fit to size automatically adjusts the row
              height to match the contents of the cells.
            </p>
          ) : null}
        </div>
        <div className="office-dialog-actions">
          <button
            type="button"
            className="mr-auto rounded border px-3 py-1"
            onClick={
              /** Displays the resource's contextual height help. @returns Nothing. */ () =>
                setHelp(true)
            }
          >
            Help
          </button>
          <button type="button" className="rounded border px-3 py-1" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="writer-dialog-primary">
            OK
          </button>
        </div>
      </form>
    </div>
  );
}
