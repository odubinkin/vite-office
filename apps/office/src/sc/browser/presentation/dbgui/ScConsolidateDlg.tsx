/** @fileoverview Browser presentation of the native Calc Consolidate reference dialog. */
import { ScWarningDlg } from "../ScWarningDlg";
import {
  useImperativeHandle,
  useLayoutEffect,
  useReducer,
  useRef,
  useState,
  type Ref,
} from "react";
import { ScReferenceRow } from "../ScReferenceRow";
import { DialogHeader } from "../../../../framework/browser/presentation/DialogHeader";
import { ScAddress, ScRange } from "../../../inc/address";
import type { ScConsolidateItem } from "../../../source/ui/app/uiitems.consolidate";
import {
  consolidateFunctions,
  type ConsolidateField,
  type ScConsolidateDlg as Model,
} from "../../../source/ui/dbgui/consdlg";
import type { ScPrintReferenceInput } from "../ScPrintAreasDlg";

const fields = { source: "Source data ranges", destination: "Copy results to" } as const;
const inputClass = "rounded border border-slate-300 bg-white px-2 py-1";
const buttonClass = "rounded border border-slate-300 px-3 py-1 disabled:opacity-50";

/** Dialog draft, reference input and command response handlers. */
interface Props {
  readonly model: Model;
  readonly referenceInput: Ref<ScPrintReferenceInput>;
  readonly onReference: (range: ScRange | undefined) => void;
  readonly onCancel: () => void;
  readonly onAccept: (item: ScConsolidateItem) => void;
}

/** Renders the original ordered controls, options expander and reference input. @param props - Dialog bindings. @returns Modeless dialog. */
export function ScConsolidateDlg({
  model,
  referenceInput,
  onReference,
  onCancel,
  onAccept,
}: Props): React.JSX.Element {
  const [, redraw] = useReducer(
    /** Reflects an updated native dialog draft. @param value - Previous revision. @returns Next revision. */
    (value: number) => value + 1,
    0,
  );
  const [collapsed, setCollapsed] = useState<ConsolidateField>();
  const [warning, setWarning] = useState<{ field: ConsolidateField; message: string }>();
  const [selected, setSelected] = useState<ReadonlySet<number>>(new Set());
  const restore = useRef<ConsolidateField | undefined>(undefined);
  const active = useRef<ConsolidateField>("source");
  const inputs = useRef<Partial<Record<ConsolidateField, HTMLInputElement | null>>>({});
  useLayoutEffect(
    /** Focuses the source only on opening so the destination keeps focus on expansion. @returns Nothing. */
    () => inputs.current.source?.focus(),
    [],
  );
  const anchor = useRef<
    { position: ScAddress; kind: Parameters<ScPrintReferenceInput["Start"]>[1] } | undefined
  >(undefined);

  /** Applies the original active Edit reference and updates the canvas preview. @param position - Current grid endpoint. @returns Nothing. */
  function updateReference(position: ScAddress): void {
    const first = anchor.current;
    if (!first) return;
    const rows = first.kind === "row" || first.kind === "all";
    const columns = first.kind === "column" || first.kind === "all";
    const range = new ScRange(
      rows ? 0 : first.position.Col(),
      columns ? 0 : first.position.Row(),
      first.position.Tab(),
      rows ? model.document.MaxCol() : position.Col(),
      columns ? model.document.MaxRow() : position.Row(),
      position.Tab(),
    );
    range.PutInOrder();
    model.SetReference(active.current, range);
    onReference(active.current === "destination" ? new ScRange(range.aStart) : range);
    redraw();
  }

  useImperativeHandle(
    referenceInput,
    /** Connects the active original source or destination input to the grid. @returns Reference handle. */
    () => ({
      /** Begins the original reference selection gesture. @param position - Grid start. @param kind - Grid surface. @returns Nothing. */
      Start(position, kind) {
        if (warning) return;
        anchor.current = { position, kind };
        updateReference(position);
      },
      Move: updateReference,
      /** Restores focus to the active reference input. @returns Nothing. */
      End() {
        if (!anchor.current) return;
        anchor.current = undefined;
        inputs.current[active.current]?.focus({ preventScroll: true });
      },
    }),
  );

  useLayoutEffect(
    /** Restore focus after the reference form becomes interactive. @returns Nothing. */ () => {
      if (!warning && restore.current) {
        inputs.current[restore.current]?.focus();
        restore.current = undefined;
      }
    },
    [warning],
  );
  /** Dismisses the native information dialog and returns to the relevant edit. @returns Nothing. */
  function dismissWarning(): void {
    if (!warning) return;
    restore.current = warning.field;
    setWarning(undefined);
  }

  /** Renders the native named range list and reference edit for one row. @param field - Original active reference for the row. @returns Browser controls. */
  function reference(field: ConsolidateField): React.JSX.Element | null {
    if (collapsed && collapsed !== field) return null;
    return (
      <ScReferenceRow
        collapsed={collapsed === field}
        label={(collapsed ? "Expand " : "Shrink ") + fields[field]}
        onCollapse={
          /** Keeps the original reference active while picking. @param shrink - Picker state. @returns Nothing. */ (
            shrink,
          ) => setCollapsed(shrink ? field : undefined)
        }
      >
        <label className="min-w-0">
          {fields[field]}
          <input
            className={inputClass + " block w-full"}
            value={model[field]}
            ref={
              /** Captures the original referenced input. @param input - Browser element or null. @returns Nothing. */ (
                input,
              ) => {
                inputs.current[field] = input;
              }
            }
            onFocus={
              /** Activates the original reference edit. @returns Nothing. */ () => {
                active.current = field;
              }
            }
            onChange={
              /** Stores the changed reference. @param event - Browser input event. @returns Nothing. */ (
                event,
              ) => {
                model.SetText(field, event.currentTarget.value);
                onReference(undefined);
                redraw();
              }
            }
          />
        </label>
        {!collapsed && (
          <select
            className={inputClass + " min-w-0 max-sm:col-span-2 max-sm:row-start-2"}
            aria-label={field === "source" ? "Named source ranges" : "Named destination ranges"}
            onFocus={
              /** Activates the corresponding reference edit on list focus. @returns Nothing. */ () => {
                active.current = field;
              }
            }
            onChange={
              /** Copies the chosen name into the reference edit. @param event - Browser select event. @returns Nothing. */ (
                event,
              ) => {
                model.SelectArea(field, event.currentTarget.value);
                onReference(undefined);
                redraw();
              }
            }
          >
            <option value="">- undefined -</option>
            {[...model.namedAreas.keys()].map(
              /** Shows one original defined area. @param name - Area name. @returns Option. */
              (name) => (
                <option key={name}>{name}</option>
              ),
            )}
          </select>
        )}
      </ScReferenceRow>
    );
  }

  return (
    <>
      <form
        inert={!!warning}
        aria-hidden={warning ? true : undefined}
        role="dialog"
        aria-label="Consolidate"
        className="office-dialog-panel fixed right-4 top-24 z-[60] w-[34rem]"
        onKeyDown={
          /** Routes Escape to the active source surface. @param event - Keyboard event. @returns Nothing. */ (
            event,
          ) => {
            if (event.key !== "Escape") return;
            event.stopPropagation();
            if (collapsed) setCollapsed(undefined);
            else onCancel();
          }
        }
        onSubmit={
          /** Returns the original typed consolidation request. @param event - Browser form event. @returns Nothing. */ (
            event,
          ) => {
            event.preventDefault();
            if (warning || collapsed) return;
            const item = model.Accept();
            if (item === "invalid")
              setWarning({ field: "destination", message: "Invalid sheet reference." });
            else if (item) onAccept(item);
            else onCancel();
          }
        }
      >
        <DialogHeader title="Consolidate" onClose={onCancel} />
        <div className="office-dialog-body space-y-3">
          {!collapsed && (
            <>
              <label className="flex items-center gap-2">
                Function
                <select
                  className={inputClass + " min-w-0 grow"}
                  value={model.options.eFunction}
                  onChange={
                    /** Chooses the native function. @param event - Browser select event. @returns Nothing. */ (
                      event,
                    ) => {
                      model.SetFunction(Number(event.currentTarget.value));
                      redraw();
                    }
                  }
                >
                  {consolidateFunctions.map(
                    /** Lists the native function entry. @param entry - Function and label. @returns Option. */
                    ([func, label]) => (
                      <option key={func} value={func}>
                        {label}
                      </option>
                    ),
                  )}
                </select>
              </label>
              <div className="flex items-end gap-2">
                <label className="min-w-0 grow">
                  Consolidation ranges
                  <select
                    className={inputClass + " block w-full"}
                    multiple
                    size={5}
                    value={[...selected].map(String)}
                    onChange={
                      /** Mirrors the native multiple-selection range list. @param event - Browser select event. @returns Nothing. */ (
                        event,
                      ) => {
                        setSelected(
                          new Set(
                            Array.from(
                              event.currentTarget.selectedOptions,
                              /** Reads the original selected range position. @param option - Selected option. @returns Index. */
                              (option) => Number(option.value),
                            ),
                          ),
                        );
                      }
                    }
                  >
                    {model.ranges.map(
                      /** Shows one consolidated range. @param entry - Source text. @param index - Native list index. @returns Option. */
                      (entry, index) => (
                        <option key={entry} value={index}>
                          {entry}
                        </option>
                      ),
                    )}
                  </select>
                </label>
                <div className="flex flex-col gap-2">
                  <button
                    type="button"
                    className={buttonClass}
                    disabled={!model.source}
                    onClick={
                      /** Adds the current source reference. @returns Nothing. */ () => {
                        const message = model.Add();
                        if (message) setWarning({ field: "source", message });
                        redraw();
                      }
                    }
                  >
                    Add
                  </button>
                  <button
                    type="button"
                    className={buttonClass}
                    disabled={!selected.size}
                    onClick={
                      /** Removes the selected consolidation ranges. @returns Nothing. */ () => {
                        model.Remove(selected);
                        setSelected(new Set());
                        redraw();
                      }
                    }
                  >
                    Delete
                  </button>
                </div>
              </div>
            </>
          )}
          {reference("source")}
          {reference("destination")}
          {!collapsed && (
            <details>
              <summary className="cursor-pointer">Options</summary>
              <div className="mt-2 flex flex-wrap gap-4">
                <fieldset className="grid gap-1 rounded border border-slate-300 p-2">
                  <legend>Consolidate by</legend>
                  {(
                    [
                      ["bByRow", "Row labels"],
                      ["bByCol", "Column labels"],
                    ] as const
                  ).map(
                    /** Shows one source label matching option. @param entry - Native option and text. @returns Checkbox. */
                    ([option, label]) => (
                      <label className="flex gap-2" key={option}>
                        <input
                          type="checkbox"
                          checked={model.options[option]}
                          onChange={
                            /** Updates the native label option. @param event - Browser input event. @returns Nothing. */ (
                              event,
                            ) => {
                              model.SetOption(option, event.currentTarget.checked);
                              redraw();
                            }
                          }
                        />
                        {label}
                      </label>
                    ),
                  )}
                </fieldset>
                <fieldset className="rounded border border-slate-300 p-2">
                  <legend>Options</legend>
                  <label className="flex gap-2">
                    <input
                      type="checkbox"
                      checked={model.options.bReferenceData}
                      onChange={
                        /** Keeps source cells linked to the individual detail rows. @param event - Browser input event. @returns Nothing. */ (
                          event,
                        ) => {
                          model.SetOption("bReferenceData", event.currentTarget.checked);
                          redraw();
                        }
                      }
                    />
                    Link to source data
                  </label>
                </fieldset>
              </div>
            </details>
          )}
        </div>
        {!collapsed && (
          <div className="office-dialog-actions">
            <button type="submit" className="office-dialog-primary">
              OK
            </button>
            <button type="button" onClick={onCancel}>
              Cancel
            </button>
          </div>
        )}
      </form>
      {warning && (
        <ScWarningDlg
          kind="info"
          title="Consolidate"
          label={warning.message}
          message={warning.message}
          onDismiss={dismissWarning}
        />
      )}
    </>
  );
}
