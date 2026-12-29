/** @fileoverview Native Advanced Filter modeless reference dialog and shared options. */
import { ScReferenceButton } from "../ScReferenceRow";
import { useLayoutEffect, useRef, useState, type Ref } from "react";
import { DialogHeader } from "../../../../framework/browser/presentation/DialogHeader";
import type { ScRange } from "../../../inc/address";
import type { ScFilterOutput, ScSpecialFilterDlg } from "../../../source/ui/dbgui/sfiltdlg";
import type { ScPrintReferenceInput } from "../ScPrintAreasDlg";
import { ScFilterDestination, ScFilterOptionChecks } from "./ScFilterDestination";
import { useFilterReference } from "./use-filter-reference";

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
  const details = useRef<HTMLDetailsElement>(null);
  const {
    edit: criteriaInput,
    toggle,
    onKeyDown,
  } = useFilterReference(
    model,
    target === "criteria" ? referenceInput : null,
    picking && target === "criteria",
    setPicking,
    /** Writes the selected source rectangle. @param range - Ordered criteria range. @returns Nothing. */
    (range) => {
      setCriteria(model.FormatCriteria(range));
      onReference(range);
      setError(undefined);
    },
  );
  useLayoutEffect(
    /** Focuses the native child on open. @returns Nothing. */ () => {
      panel.current?.focus();
    },
    [],
  );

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
      className={
        picking
          ? "office-dialog-panel fixed right-4 top-24 z-[60] w-[28rem]"
          : "office-dialog-panel fixed left-1/2 top-20 z-[60] w-[34rem] -translate-x-1/2"
      }
      onSubmit={
        /** Accepts the native Advanced Filter query. @param event - Submit event. @returns Nothing. */ (
          event,
        ) => {
          event.preventDefault();
          if (picking) return;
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
          className={picking ? "grid grid-cols-1" : "my-2 grid grid-cols-1 gap-2 sm:grid-cols-2"}
        >
          <legend>Read Filter Criteria From</legend>
          <select
            hidden={picking}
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
          <div onKeyDown={onKeyDown} className="flex gap-1">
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
              onClick={toggle}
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
          <summary hidden={picking} className="cursor-pointer">
            Options
          </summary>
          <div
            className={picking ? "grid grid-cols-1" : "mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2"}
          >
            {!picking && (
              <ScFilterOptionChecks options={options} headerLocked onChange={setOptions} />
            )}
            <ScFilterDestination
              model={model}
              options={options}
              invalid={error === "destination"}
              picking={picking && target === "destination"}
              referenceInput={target === "destination" ? referenceInput : null}
              onReference={onReference}
              onFocus={
                /** Makes the destination field own grid references. @returns Nothing. */ () =>
                  setTarget("destination")
              }
              onPick={setPicking}
              onChange={
                /** Stores the common output flags and address. @param next - Edited options. @returns Nothing. */ (
                  next,
                ) => {
                  setError(undefined);
                  setOptions(next);
                }
              }
            />
            {!picking && model.areaLabel && <div>Data range {model.areaLabel}</div>}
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
