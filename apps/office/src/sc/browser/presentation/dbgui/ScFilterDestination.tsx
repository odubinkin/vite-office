/** @fileoverview Standard Filter destination list and original first-cell reference selection. */
import { ScReferenceButton } from "../ScReferenceRow";
import { useImperativeHandle, useLayoutEffect, useRef, type Ref } from "react";
import { ScRange } from "../../../inc/address";
import type { ScFilterOptionsMgr, ScFilterOptions } from "../../../source/ui/dbgui/foptmgr";
import type { ScPrintReferenceInput } from "../ScPrintAreasDlg";

/** Destination controls of the active modeless child. */
interface Props {
  readonly model: ScFilterOptionsMgr;
  readonly options: ScFilterOptions;
  readonly invalid: boolean;
  readonly picking: boolean;
  readonly referenceInput: Ref<ScPrintReferenceInput>;
  readonly onReference: (range: ScRange | undefined) => void;
  readonly onPick: (picking: boolean) => void;
  readonly onFocus?: () => void;
  readonly onChange: (options: ScFilterOptions) => void;
}

/** Uses the original named area list, address field, reference button and persistence checkbox. @param props - Active destination draft. @returns Native destination controls. */
export function ScFilterDestination({
  model,
  options,
  invalid,
  picking,
  referenceInput,
  onReference,
  onPick,
  onFocus,
  onChange,
}: Props): React.JSX.Element {
  const address = useRef<HTMLInputElement>(null);
  useImperativeHandle(
    referenceInput,
    /** Binds first-cell reference selection to the active Calc worksheet. @returns Current reference input. */ () => ({
      /** Sends the source first cell to the original address field. @param position - Grid reference. @returns Nothing. */
      Start(position) {
        if (
          !options.copy ||
          (!picking && address.current !== address.current?.ownerDocument.activeElement)
        )
          return;
        onChange({ ...options, destination: model.FormatDestination(position) });
        onReference(new ScRange(position, position));
      },
      /** Keeps the original first-cell destination while dragging. @returns Nothing. */
      Move() {},
      /** Restores the active address entry after the grid selection. @returns Nothing. */
      End() {
        if (!picking) return;
        onPick(false);
        address.current?.focus();
      },
    }),
    [model, options, onChange, onPick, onReference, picking],
  );
  useLayoutEffect(
    /** Returns focus to the invalid destination as in the original dialog. @returns Nothing. */ () => {
      if (invalid) address.current?.focus();
    },
    [invalid],
  );
  return (
    <>
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={options.copy}
          onChange={
            /** Enables the native destination input panel. @param event - Copy results choice. @returns Nothing. */ (
              event,
            ) => {
              onChange({ ...options, copy: event.currentTarget.checked });
              if (event.currentTarget.checked)
                queueMicrotask(
                  /** Focuses the newly enabled input when React commits. @returns Nothing. */ () =>
                    address.current?.focus(),
                );
              else onReference(undefined);
            }
          }
        />
        Copy results to:
      </label>
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={options.persistent}
          disabled={!options.copy}
          onChange={
            /** Controls whether an out-of-place query is saved on the source owner. @param event - Keep criteria checkbox. @returns Nothing. */ (
              event,
            ) => onChange({ ...options, persistent: event.currentTarget.checked })
          }
        />
        Keep filter criteria
      </label>
      <select
        className="min-w-0 rounded border border-slate-300 px-2"
        aria-label="Destination range"
        disabled={!options.copy}
        value={
          model.destinations.some(
            /** Finds the named range matching the current address. @param item - Available range. @returns Match. */ (
              item,
            ) => item.address === options.destination,
          )
            ? options.destination
            : ""
        }
        onChange={
          /** Populates the text entry with the source address of a named range. @param event - Chosen range. @returns Nothing. */ (
            event,
          ) => onChange({ ...options, destination: event.currentTarget.value })
        }
      >
        <option value="">- undefined -</option>
        {model.destinations.map(
          /** Projects the original range name and sheet-qualified address. @param item - Native list item. @param index - Position in the original list. @returns Range option. */ (
            item,
            index,
          ) => (
            <option value={item.address} key={index}>
              {item.name}
            </option>
          ),
        )}
      </select>
      <div className="flex gap-1">
        <input
          aria-label="Copy results to"
          aria-invalid={invalid}
          onFocus={onFocus}
          className="min-w-0 flex-1 rounded border border-slate-300 px-2"
          ref={address}
          disabled={!options.copy}
          value={options.destination}
          onChange={
            /** Stores the actual destination spelling. @param event - Edited text. @returns Nothing. */ (
              event,
            ) => {
              onReference(undefined);
              onChange({ ...options, destination: event.currentTarget.value });
            }
          }
        />
        <ScReferenceButton
          collapsed={picking}
          className="office-dialog-secondary inline-flex size-10 shrink-0 items-center justify-center !p-0"
          disabled={!options.copy}
          aria-label={picking ? "Stop picking destination" : "Pick destination"}
          aria-pressed={picking}
          onClick={
            /** Activates native grid reference picking. @returns Nothing. */ () => onPick(!picking)
          }
        />
      </div>
      {invalid && (
        <p className="col-span-full text-red-700" role="alert">
          Enter a valid destination reference.
        </p>
      )}
    </>
  );
}

const filterChecks = [
  ["caseSensitive", "Case sensitive"],
  ["header", "Range contains column labels"],
  ["regexp", "Regular expressions"],
  ["unique", "No duplications"],
] as const satisfies readonly (readonly [keyof ScFilterOptions, string])[];

/** Projects the checkboxes shared by the original Standard and Advanced Filter options. @param props - Draft and locked header state. @returns Native option controls. */
export function ScFilterOptionChecks({
  options,
  headerLocked,
  onChange,
}: {
  options: ScFilterOptions;
  headerLocked: boolean;
  onChange: (options: ScFilterOptions) => void;
}): React.JSX.Element {
  return (
    <>
      {filterChecks.map(
        /** Binds one native filter option. @param field - Option and label. @returns Checkbox. */ ([
          key,
          label,
        ]) => (
          <label key={key} className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={options[key]}
              disabled={key === "header" && headerLocked}
              onChange={
                /** Captures the shared query flag. @param event - Checkbox input. @returns Nothing. */ (
                  event,
                ) => onChange({ ...options, [key]: event.currentTarget.checked })
              }
            />
            {label}
          </label>
        ),
      )}
    </>
  );
}
