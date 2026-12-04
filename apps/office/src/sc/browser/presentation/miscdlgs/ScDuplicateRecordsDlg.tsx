/** @fileoverview Browser presentation of original Calc Handle Duplicate Records. */
import { useReducer } from "react";
import { DialogHeader } from "../../../../framework/browser/presentation/DialogHeader";
import type {
  DuplicatesResponse,
  ScDuplicateRecordsDlg as Model,
} from "../../../source/ui/miscdlgs/duplicaterecordsdlg";
import type { CalcDuplicateRecordsWorkflow } from "../../workflows/calc-duplicate-records-workflow";
import { useCalcDialog } from "../use-calc-dialog";

/** Mounts the original dialog or no-data warning for the active sheet request. @param props - Native dialog owner. @returns Active browser dialog. */
export function ScDuplicateRecordsDialogHost({
  workflow,
}: {
  readonly workflow: CalcDuplicateRecordsWorkflow;
}): React.JSX.Element | null {
  const active = useCalcDialog(workflow.dialogs);
  if (!active) return null;
  const model = active.request.model;
  /** Cancels the original modal. @returns Nothing. */
  function cancel(): void {
    if (active) workflow.dialogs.Cancel(active.id);
  }
  if (!model)
    return (
      <div
        role="alertdialog"
        aria-modal="true"
        data-office-modal="true"
        aria-label="Warning!"
        className="office-dialog-panel fixed left-1/2 top-1/2 z-[60] w-[26rem] -translate-x-1/2 -translate-y-1/2"
        onKeyDown={
          /** Closes the original warning on Escape. @param event - Browser key event. @returns Nothing. */ (
            event,
          ) => {
            if (event.key !== "Escape") return;
            event.preventDefault();
            event.stopPropagation();
            cancel();
          }
        }
      >
        <DialogHeader title="Warning!" onClose={cancel} />
        <p className="px-6 py-4">No data found to operate on.</p>
        <div className="office-dialog-actions">
          <button type="button" className="office-dialog-primary" autoFocus onClick={cancel}>
            OK
          </button>
        </div>
      </div>
    );
  return (
    <ScDuplicateRecordsDlg
      key={active.id}
      model={model}
      onCancel={cancel}
      onAccept={
        /** Completes the original comparison modal. @param result - Native response. @returns Nothing. */ (
          result,
        ) => {
          workflow.dialogs.Complete(active.id, result);
        }
      }
    />
  );
}

/** Native comparison settings and modal response. */
interface Props {
  readonly model: Model;
  readonly onCancel: () => void;
  readonly onAccept: (value: DuplicatesResponse) => void;
}

/** Renders the original comparison, header, action and field checklist. @param props - Original document request values and responses. @returns Calc modal dialog. */
function ScDuplicateRecordsDlg({ model, onCancel, onAccept }: Props): React.JSX.Element {
  const [, redraw] = useReducer(
    /** Refreshes check states after a native option changes. @param version - Render revision. @returns New version. */
    (version: number) => version + 1,
    0,
  );

  /** Renders one original pair of mutually exclusive controls. @param legend - Original group label. @param option - Original form option. @param choices - Ordered labels and values. @returns Radio group. */
  function radioGroup(
    legend: string,
    option: "bDuplicateRows" | "bRemove",
    choices: readonly (readonly [string, boolean])[],
  ): React.JSX.Element {
    return (
      <fieldset className="flex gap-4">
        <legend className="font-medium">{legend}</legend>
        {choices.map(
          /** Renders one source radio choice. @param choice - Native option label and value. @returns Radio label. */
          ([label, value]) => (
            <label key={label} className="flex items-center gap-2">
              <input
                type="radio"
                name={option}
                checked={model.options[option] === value}
                onChange={
                  /** Updates the original radio choice. @returns Nothing. */ () => {
                    model.SetOption(option, value);
                    redraw();
                  }
                }
              />
              {label}
            </label>
          ),
        )}
      </fieldset>
    );
  }

  return (
    <form
      role="dialog"
      aria-label="Handle Duplicate Records"
      aria-modal="true"
      data-office-modal="true"
      className="office-dialog-panel fixed left-1/2 top-1/2 z-[60] w-[32rem] max-w-[calc(100vw-1rem)] -translate-x-1/2 -translate-y-1/2"
      onSubmit={
        /** Accepts the original selected comparison fields. @param event - Browser form event. @returns Nothing. */ (
          event,
        ) => {
          event.preventDefault();
          onAccept(model.Accept());
        }
      }
      onKeyDown={
        /** Cancels the modal through Escape. @param event - Browser key event. @returns Nothing. */ (
          event,
        ) => {
          if (event.key !== "Escape") return;
          event.preventDefault();
          event.stopPropagation();
          onCancel();
        }
      }
    >
      <DialogHeader title="Handle Duplicate Records" onClose={onCancel} />
      <div className="space-y-3 px-6 py-3 text-sm">
        {radioGroup("Compare", "bDuplicateRows", [
          ["Rows", true],
          ["Columns", false],
        ])}
        <fieldset>
          <legend className="font-medium">Header</legend>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={model.options.bIncludesHeaders}
              onChange={
                /** Updates the header setting and reloads the original labels. @param event - Browser checkbox. @returns Nothing. */ (
                  event,
                ) => {
                  model.SetOption("bIncludesHeaders", event.currentTarget.checked);
                  redraw();
                }
              }
            />
            {model.options.bDuplicateRows
              ? "Data contains column headers"
              : "Data contains row headers"}
          </label>
        </fieldset>
        <fieldset>
          <legend className="font-medium">Compare by</legend>
          <label className="mb-2 flex items-center gap-2">
            <input
              type="checkbox"
              checked={model.all === true}
              ref={
                /** Applies the original indeterminate checkbox state. @param element - Browser checkbox. @returns Nothing. */ (
                  element,
                ) => {
                  if (element) element.indeterminate = model.all === "mixed";
                }
              }
              onChange={
                /** Checks or clears all original field choices. @param event - Browser checkbox. @returns Nothing. */ (
                  event,
                ) => {
                  model.CheckAll(event.currentTarget.checked);
                  redraw();
                }
              }
            />
            All
          </label>
          <div className="max-h-52 overflow-auto rounded border border-slate-300 px-2 py-1">
            {model.entries.map(
              /** Renders one original worksheet field. @param label - Source heading. @param i - Field index. @returns Checkbox. */
              (label, i) => (
                <label key={i} className="flex min-h-6 items-center gap-2">
                  <input
                    type="checkbox"
                    checked={model.selected.has(i)}
                    onChange={
                      /** Updates one original checked field. @param event - Browser checkbox. @returns Nothing. */ (
                        event,
                      ) => {
                        model.Check(i, event.currentTarget.checked);
                        redraw();
                      }
                    }
                  />
                  {label}
                </label>
              ),
            )}
          </div>
        </fieldset>
        {radioGroup("Action", "bRemove", [
          ["Select", false],
          ["Remove", true],
        ])}
      </div>
      <div className="office-dialog-actions">
        <button type="button" className="office-dialog-secondary mr-auto" disabled>
          Help
        </button>
        <button type="button" className="office-dialog-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="office-dialog-primary" autoFocus>
          OK
        </button>
      </div>
    </form>
  );
}
