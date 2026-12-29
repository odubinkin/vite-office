/** @fileoverview Presents native columnwidth.ui controls over the original SwTableWidthDlg draft. */
import { useId, useState } from "react";
import { handleDialogControls } from "../../../vcl/browser/dialog-controls";
import { MetricSpinButton } from "../../../svtools/browser/control/MetricSpinButton";
import type { FieldUnit } from "../../../tools/inc/fldunit";
import type { SwTableWidthDlg } from "../../source/ui/table/colwd";
import { WriterDialogHeader } from "./WriterDialogHeader";

/** Renders the source column selector and width field, retaining mutations in native Apply. @param props - Draft, module unit and modal acceptance ports. @param props.draft - Source-owned column draft. @param props.unit - Current Writer unit. @param props.onCancel - Discards the draft. @param props.onSubmit - Applies the accepted draft. @returns Column width modal. */
export function WriterColumnWidthDialog({
  draft,
  unit,
  onCancel,
  onSubmit,
}: Readonly<{
  draft: SwTableWidthDlg;
  unit: FieldUnit;
  onCancel: () => void;
  onSubmit: () => void;
}>): React.JSX.Element {
  const columnId = useId(),
    widthId = useId();
  const [, refresh] = useState(0),
    [empty, setEmpty] = useState(false),
    [help, setHelp] = useState(false);
  /** Presents edited native draft values. @returns Nothing. */
  function changed(): void {
    refresh(
      /** Advances the projection revision. @param version - Prior render. @returns Next render. */ (
        version,
      ) => version + 1,
    );
  }
  return (
    <div
      role="dialog"
      aria-label="Column Width"
      aria-modal="true"
      data-writer-modal="true"
      className="fixed inset-0 z-50 grid place-items-center bg-slate-950/40 p-4 max-sm:p-2"
      onKeyDown={
        /** Cancels through the owning modal port. @param event - Dialog key. @returns Nothing. */ (
          event,
        ) => {
          if (event.key === "Escape") {
            event.preventDefault();
            event.stopPropagation();
            onCancel();
          }
        }
      }
    >
      <form
        onKeyDownCapture={handleDialogControls}
        data-writer-modal-panel="true"
        className="office-dialog-panel w-full max-w-sm!"
        onSubmit={
          /** Accepts the original native draft. @param event - Submit event. @returns Nothing. */ (
            event,
          ) => {
            event.preventDefault();
            onSubmit();
          }
        }
      >
        <WriterDialogHeader title="Column Width" onClose={onCancel} />
        <div className="office-dialog-content @container">
          <fieldset className="grid @min-[16rem]:grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded border p-3">
            <legend className="px-1 font-bold">Width</legend>
            <label htmlFor={columnId} className="text-sm">
              Column:
            </label>
            <input
              id={columnId}
              autoFocus
              onFocus={
                /** Selects text on initial dialog focus. @param event - Entry focus. @returns Nothing. */
                (event) => {
                  if (!event.currentTarget.form?.contains(event.relatedTarget))
                    event.currentTarget.select();
                }
              }
              type="number"
              aria-label="Column"
              min={1}
              max={draft.columnCount}
              step={1}
              value={empty ? "" : draft.column}
              onBlur={
                /** Reverts an unfinished edit to the last valid column. @returns Nothing. */ () =>
                  setEmpty(false)
              }
              title="Enter the column number of the column you want to change the width of."
              className="min-w-0 rounded border border-slate-300 px-2 py-1"
              onKeyDown={
                /** VCL SpinField goes to the last or first column on page keys. @param event - Column selector key. @returns Nothing. */
                (event) => {
                  if (
                    event.ctrlKey ||
                    event.metaKey ||
                    event.altKey ||
                    event.shiftKey ||
                    event.nativeEvent.isComposing
                  )
                    return;
                  if (event.key !== "PageUp" && event.key !== "PageDown") return;
                  event.preventDefault();
                  setEmpty(false);
                  const column = event.key === "PageUp" ? draft.columnCount : 1;
                  if (column !== draft.column) {
                    draft.LoseFocusHdl(column);
                    changed();
                  }
                }
              }
              onChange={
                /** Invokes the source column-value handler. @param event - Numeric selector. @returns Nothing. */ (
                  event,
                ) => {
                  const value = event.currentTarget.valueAsNumber;
                  setEmpty(!Number.isFinite(value));
                  if (Number.isFinite(value) && value !== draft.column) {
                    draft.LoseFocusHdl(value);
                    changed();
                  }
                }
              }
            />
            <label htmlFor={widthId} className="text-sm">
              Width:
            </label>
            <MetricSpinButton
              formatted
              id={widthId}
              resetKey={draft.column}
              aria-label="Width"
              unit={unit}
              value={draft.width}
              minimum={draft.minimum}
              maximum={draft.maximum}
              title="Enter the width that you want for the selected column(s)."
              className="min-w-0 rounded border border-slate-300 px-2 py-1"
              onValueChange={
                /** Edits the bounded source width draft. @param value - Twips. @returns Nothing. */ (
                  value,
                ) => {
                  draft.SetWidth(value);
                  changed();
                }
              }
            />
          </fieldset>
          {help && (
            <p role="note" className="text-sm">
              Changes the width of the selected column. Select a column number, then enter its
              width.
            </p>
          )}
        </div>
        <div className="office-dialog-actions">
          <button
            type="button"
            className="mr-auto rounded border px-3 py-1"
            onClick={
              /** Displays contextual column-width help. @returns Nothing. */ () => setHelp(true)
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
