/** @fileoverview Native Advanced Filter modeless reference dialog and shared options. */
import { ScReferenceButton } from "../ScReferenceRow";
import { useImperativeHandle, useLayoutEffect, useRef, useState, type Ref } from "react";
import { DialogHeader } from "../../../../framework/browser/presentation/DialogHeader";
import { ScAddress, ScRange } from "../../../inc/address";
import type { ScFilterOutput, ScSpecialFilterDlg } from "../../../source/ui/dbgui/sfiltdlg";
import type { ScPrintReferenceInput } from "../ScPrintAreasDlg";
import { ScFilterDestination, ScFilterOptionChecks } from "./ScFilterDestination";

/** Active Advanced Filter child request and its existing grid reference channel. */
interface Props {
  readonly model: ScSpecialFilterDlg;
  readonly referenceInput: Ref<ScPrintReferenceInput>;
  readonly onReference: (range: ScRange | undefined) => void;
  readonly onAccept: (output: ScFilterOutput) => void;
  readonly onCancel: () => void;
}

/** Projects the original criteria list and modeless reference and destination edits. @param props - Live dialog bindings. @returns Advanced Filter child window. */
export function ScSpecialFilterWindow({
  model,
  referenceInput,
  onReference,
  onAccept,
  onCancel,
}: Props): React.JSX.Element {
  const [criteria, setCriteria] = useState(model.criteria);
  const [options, setOptions] = useState({ ...model.options, header: true });
  const [error, setError] = useState<"criteria" | "destination">();
  const [target, setTarget] = useState<"criteria" | "destination">("criteria");
  const [picking, setPicking] = useState(false);
  const panel = useRef<HTMLFormElement>(null);
  const criteriaInput = useRef<HTMLInputElement>(null);
  const details = useRef<HTMLDetailsElement>(null);
  const start = useRef<ScAddress | undefined>(undefined);
  const destinationInput = useRef<ScPrintReferenceInput>(null);

  /** Routes the grid rectangle to the original Advanced Filter range field. @param from - First pressed cell. @param to - Current reference cell. @returns Nothing. */
  function updateCriteria(from: ScAddress, to: ScAddress): void {
    const range = new ScRange(from, to);
    range.PutInOrder();
    setCriteria(model.FormatCriteria(range));
    onReference(range);
    setError(undefined);
  }

  useLayoutEffect(
    /** Focuses the native child on open. @returns Nothing. */ () => {
      panel.current?.focus();
    },
    [],
  );

  useImperativeHandle(
    referenceInput,
    /** Routes grid gestures to the source or destination reference owner. @returns Original reference actions. */ () => ({
      /** Anchors a criteria selection or delegates to the existing destination picker. @param position - Pressed cell. @param kind - Source surface. @param append - Whether the grid requested additive selection. @returns Nothing. */
      Start(position, kind, append) {
        if (target === "destination")
          return destinationInput.current?.Start(position, kind, append);
        if (
          !picking &&
          criteriaInput.current !== criteriaInput.current?.ownerDocument.activeElement
        )
          return;
        start.current = new ScAddress(position);
        updateCriteria(position, position);
      },
      /** Updates the full source rectangle during a native drag. @param position - Current cell. @returns Nothing. */
      Move(position) {
        if (target === "destination") return destinationInput.current?.Move(position);
        if (start.current) updateCriteria(start.current, position);
      },
      /** Finishes reference input and returns focus to its editor. @returns Nothing. */
      End() {
        if (target === "destination") return destinationInput.current?.End();
        if (!start.current) return;
        start.current = undefined;
        setPicking(false);
        criteriaInput.current?.focus();
      },
    }),
  );

  /** Selects the active reference editor and collapses the window when the picker is requested. @param editor - Source or destination edit. @param active - Whether picking is active. @returns Nothing. */
  function pick(editor: typeof target, active: boolean): void {
    setTarget(editor);
    setPicking(active);
  }

  /** Validates both original source fields and sends the fully prepared native query. @returns Nothing. */
  function submit(): void {
    if (options.copy && !model.VerifyPosStr(options.destination)) {
      if (details.current) details.current.open = true;
      setError("destination");
      return;
    }
    const output = model.GetOutputItem(criteria, options);
    if (!output) {
      setError("criteria");
      criteriaInput.current?.focus();
      return;
    }
    onAccept(output);
  }

  return (
    <form
      ref={panel}
      role="dialog"
      aria-label="Advanced Filter"
      tabIndex={-1}
      className="office-dialog-panel fixed left-1/2 top-20 z-[60] w-[34rem] -translate-x-1/2"
      onSubmit={
        /** Accepts the native Advanced Filter query. @param event - Submit event. @returns Nothing. */ (
          event,
        ) => {
          event.preventDefault();
          submit();
        }
      }
      onKeyDown={
        /** Escapes the reference edit or closes the child window. @param event - Browser keyboard. @returns Nothing. */ (
          event,
        ) => {
          event.stopPropagation();
          if (event.key !== "Escape") return;
          event.preventDefault();
          if (picking) setPicking(false);
          else onCancel();
        }
      }
    >
      <DialogHeader title="Advanced Filter" onClose={onCancel} />
      <div className="office-dialog-body">
        <fieldset
          hidden={picking && target !== "criteria"}
          className="my-2 grid grid-cols-1 gap-2 sm:grid-cols-2"
        >
          <legend>Read Filter Criteria From</legend>
          <select
            aria-label="Criteria range"
            className="min-w-0 rounded border border-slate-300 px-2"
            value={
              model.criteriaNames.some(
                /** Tests selection in the live area list. @param item - Named criteria area. @returns Whether selected. */ (
                  item,
                ) => item.reference === criteria,
              )
                ? criteria
                : ""
            }
            onChange={
              /** Copies the original named criteria reference into the field. @param event - Chosen range. @returns Nothing. */ (
                event,
              ) => {
                setCriteria(event.currentTarget.value);
                setError(undefined);
              }
            }
          >
            <option value="">- undefined -</option>
            {model.criteriaNames.map(
              /** Projects the original criteria name and address. @param item - Named criteria range. @returns List option. */ (
                item,
              ) => (
                <option key={item.name} value={item.reference}>
                  {item.name}
                </option>
              ),
            )}
          </select>
          <div className="flex gap-1">
            <input
              ref={criteriaInput}
              aria-label="Read Filter Criteria From"
              aria-invalid={error === "criteria"}
              className="min-w-0 flex-1 rounded border border-slate-300 px-2"
              value={criteria}
              onFocus={
                /** Makes the criteria reference the active picker owner. @returns Nothing. */ () =>
                  setTarget("criteria")
              }
              onChange={
                /** Stores the address spelling and clears old grid reference painting. @param event - Criteria input. @returns Nothing. */ (
                  event,
                ) => {
                  setCriteria(event.currentTarget.value);
                  setError(undefined);
                  onReference(undefined);
                }
              }
            />
            <ScReferenceButton
              collapsed={picking && target === "criteria"}
              className="office-dialog-secondary inline-flex size-10 shrink-0 items-center justify-center !p-0"
              aria-pressed={picking && target === "criteria"}
              aria-label="Pick criteria range"
              onClick={
                /** Activates or closes the native source range picker. @returns Nothing. */ () =>
                  pick("criteria", !picking || target !== "criteria")
              }
            />
          </div>
          {error === "criteria" && (
            <p className="col-span-full text-red-700" role="alert">
              Enter a valid filter criteria range.
            </p>
          )}
        </fieldset>
        <details
          ref={details}
          hidden={picking && target === "criteria"}
          className="my-3 border-y border-slate-200 py-2"
        >
          <summary className="cursor-pointer">Options</summary>
          <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
            <ScFilterOptionChecks options={options} headerLocked onChange={setOptions} />
            <ScFilterDestination
              model={model}
              options={options}
              invalid={error === "destination"}
              picking={picking && target === "destination"}
              referenceInput={destinationInput}
              onReference={onReference}
              onFocus={
                /** Makes the destination field own grid references. @returns Nothing. */ () =>
                  setTarget("destination")
              }
              onPick={
                /** Switches to destination picking. @param active - Picker state. @returns Nothing. */ (
                  active,
                ) => pick("destination", active)
              }
              onChange={
                /** Stores the common output flags and address. @param next - Edited options. @returns Nothing. */ (
                  next,
                ) => {
                  setError(undefined);
                  setOptions(next);
                }
              }
            />
            {model.areaLabel && <div>Data range {model.areaLabel}</div>}
          </div>
        </details>
      </div>
      <div className={picking ? undefined : "office-dialog-actions"} hidden={picking}>
        <button type="button" className="office-dialog-secondary" disabled>
          Help
        </button>
        <button type="button" className="office-dialog-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="office-dialog-primary">
          OK
        </button>
      </div>
    </form>
  );
}
