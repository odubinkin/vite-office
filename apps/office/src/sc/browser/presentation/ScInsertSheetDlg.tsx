/** @fileoverview Browser presentation of the native Insert Sheet dialog. */
import { useId, useState, type FormEvent, type KeyboardEvent } from "react";
import { DialogHeader } from "../../../framework/browser/presentation/DialogHeader";
import { unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { ValidTabName } from "../../source/core/data/document.sheet-names";
import type {
  CalcInsertSheetDialog,
  CalcInsertSheetResult,
} from "../workflows/calc-insert-sheet-workflow";
import { ScInvalidSheetNameWarning } from "./ScRenameSheetDlg";

/** Renders the native position and sheet sections with browser form controls. @param props - Original insertion request and reply. @returns Sheet insertion form. */
export function ScInsertSheetDlg({
  request,
  onCancel,
  onAccept,
}: {
  readonly request: CalcInsertSheetDialog;
  readonly onCancel: () => void;
  readonly onAccept: (value: CalcInsertSheetResult) => void;
}): React.JSX.Element {
  const positionName = useId();
  const sourceName = useId();
  const [before, setBefore] = useState(true);
  const [count, setCount] = useState(String(request.count));
  const [name, setName] = useState(request.name);
  const [warning, setWarning] = useState(false);
  const single = Number(count) === 1;

  /** Applies the original syntactic sheet-name check before accepting the dialog. @param event - Native form submit. @returns Nothing. */
  function accept(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    if (single) {
      const value = unicode(name);
      try {
        if (!ValidTabName(value)) {
          setWarning(true);
          return;
        }
      } finally {
        value.dispose();
      }
    }
    onAccept({ before, count: Number(count), name: single ? name : "" });
  }

  /** Handles dialog Escape without leaking to the active worksheet. @param event - Form key event. @returns Nothing. */
  function handleKey(event: KeyboardEvent<HTMLFormElement>): void {
    event.stopPropagation();
    if (event.key === "Escape") {
      event.preventDefault();
      onCancel();
    }
  }

  return (
    <>
      <form
        className="office-dialog-panel fixed left-1/2 top-24 z-[60] w-[min(31rem,calc(100vw-2rem))] -translate-x-1/2"
        role="dialog"
        aria-label="Insert Sheet"
        aria-modal="true"
        aria-hidden={warning || undefined}
        inert={warning}
        data-office-modal-panel="true"
        onSubmit={accept}
        onKeyDown={handleKey}
      >
        <DialogHeader title="Insert Sheet" onClose={onCancel} />
        <div className="office-dialog-content space-y-4">
          <fieldset className="grid gap-2">
            <legend className="mb-2 font-medium">Position</legend>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name={positionName}
                checked={before}
                autoFocus
                onChange={
                  /** Selects the first native insertion position. @returns Nothing. */ () =>
                    setBefore(true)
                }
              />
              Before current sheet
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name={positionName}
                checked={!before}
                onChange={
                  /** Selects the second native insertion position. @returns Nothing. */ () =>
                    setBefore(false)
                }
              />
              After current sheet
            </label>
          </fieldset>
          <fieldset className="grid gap-2">
            <legend className="mb-2 font-medium">Sheet</legend>
            <label className="flex items-center gap-2">
              <input type="radio" name={sourceName} defaultChecked />
              New sheet
            </label>
            <label className="ml-6 flex items-center justify-between gap-3">
              No. of sheets
              <input
                type="number"
                min={1}
                max={request.maximum}
                required
                value={count}
                className="w-24 rounded border border-slate-300 px-2 py-1"
                onChange={
                  /** Synchronizes the name control with the native sheet count. @param event - Changed count. @returns Nothing. */ (
                    event,
                  ) => {
                    const next = event.currentTarget.value;
                    if (Number(next) === 1 && !single) setName(request.name);
                    setCount(next);
                  }
                }
              />
            </label>
            <label className="ml-6 flex items-center justify-between gap-3">
              Name
              <input
                disabled={!single}
                value={single ? name : "Sheet..."}
                className="min-w-0 flex-1 rounded border border-slate-300 px-2 py-1"
                onChange={
                  /** Stores the name of a single new sheet. @param event - New name. @returns Nothing. */ (
                    event,
                  ) => setName(event.currentTarget.value)
                }
              />
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" name={sourceName} disabled />
              From file
            </label>
            <div className="ml-6 flex gap-3">
              <select
                aria-label="Tables in file"
                multiple
                disabled
                className="h-16 min-w-0 flex-1 rounded border border-slate-300"
              />
              <div className="grid content-start gap-2">
                <button type="button" className="office-dialog-secondary" disabled>
                  Browse…
                </button>
                <label className="flex items-center gap-2">
                  <input type="checkbox" disabled />
                  Link
                </label>
              </div>
            </div>
          </fieldset>
        </div>
        <div className="office-dialog-actions">
          <button type="button" className="office-dialog-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="office-dialog-primary">
            OK
          </button>
        </div>
      </form>
      {warning && (
        <ScInvalidSheetNameWarning
          onDismiss={
            /** Restores the draft after the warning. @returns Nothing. */ () => setWarning(false)
          }
        />
      )}
    </>
  );
}
