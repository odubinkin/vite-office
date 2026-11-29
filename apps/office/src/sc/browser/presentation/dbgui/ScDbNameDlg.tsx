/** @fileoverview Modeless Calc Define Database Range controls and reference field. */
import { useId, useImperativeHandle, useReducer, useRef, useState, type Ref } from "react";
import { DialogHeader } from "../../../../framework/browser/presentation/DialogHeader";
import { ScAddress, ScRange } from "../../../inc/address";
import type { ScDbNameDlg as Model, ScDBNameOptions } from "../../../source/ui/dbgui/dbnamdlg";
import type { ScPrintReferenceInput } from "../ScPrintAreasDlg";

const fields = [
  ["header", "Contains column labels"],
  ["totals", "Contains totals row"],
  ["resize", "Insert or delete cells"],
  ["keepFormatting", "Keep formatting"],
  ["stripData", "Don't save imported data"],
] as const satisfies readonly (readonly [keyof ScDBNameOptions, string])[];

const button = "office-dialog-secondary";
const input = "block w-full rounded border border-slate-300 px-2 py-1";

/** Active child model and reference-picker callbacks. */
interface Props {
  readonly model: Model;
  readonly referenceInput: Ref<ScPrintReferenceInput>;
  readonly onReference: (range: ScRange | undefined) => void;
  readonly onCancel: () => void;
  readonly onAccept: () => void;
}

/** Renders the source reference dialog, list, edit actions and native Options expander. @param props - Active native dialog bindings. @returns Modeless window. */
export function ScDbNameDlg({
  model,
  referenceInput,
  onReference,
  onCancel,
  onAccept,
}: Props): React.JSX.Element {
  const [, redraw] = useReducer(
    /** Refreshes the controls after a native draft edit. @param revision - Previous render revision. @returns Next revision. */ (
      revision: number,
    ) => revision + 1,
    0,
  );
  const [collapsed, setCollapsed] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [invalid, setInvalid] = useState<ReturnType<Model["Add"]>>();
  const name = useRef<HTMLInputElement>(null);
  const assignment = useRef<HTMLInputElement>(null);
  const list = useId();
  const anchor = useRef<
    { position: ScAddress; kind: Parameters<ScPrintReferenceInput["Start"]>[1] } | undefined
  >(undefined);
  const selected = model.GetSelected();
  const mayAdd = Boolean(model.name && model.assignment);

  /** Updates the assignment with the selected grid range. @param end - Last cell. @returns Nothing. */
  function pick(end: ScAddress): void {
    if (!anchor.current) return;
    const { position, kind } = anchor.current;
    const rows = kind === "row" || kind === "all";
    const columns = kind === "column" || kind === "all";
    const range = new ScRange(
      rows ? 0 : position.Col(),
      columns ? 0 : position.Row(),
      end.Tab(),
      rows ? model.document.MaxCol() : end.Col(),
      columns ? model.document.MaxRow() : end.Row(),
      end.Tab(),
    );
    range.PutInOrder();
    model.SetReference(range);
    onReference(range);
    redraw();
  }

  useImperativeHandle(
    referenceInput,
    /** Connects the native reference field to grid gestures. @returns Grid reference input. */ () => ({
      /** Starts a permitted grid reference. @param position - Grid point. @param kind - Selection surface. @returns Nothing. */
      Start(position, kind) {
        if (!model.name || confirm || invalid) return;
        anchor.current = { position, kind };
        pick(position);
      },
      Move: pick,
      /** Finishes picking and returns focus to the range field. @returns Nothing. */
      End() {
        if (!anchor.current) return;
        anchor.current = undefined;
        assignment.current?.focus({ preventScroll: true });
      },
    }),
  );

  /** Runs the native Add/Modify handler, including when OK submits a draft. @param close - Whether to apply and close. @returns Nothing. */
  function add(close: boolean): void {
    const error = model.Add();
    setInvalid(error);
    onReference(undefined);
    redraw();
    if (error) {
      const field = error === "name" ? name.current : assignment.current;
      field?.focus();
      field?.select();
    } else if (close) onAccept();
    else name.current?.focus();
  }

  return (
    <form
      role="dialog"
      aria-label="Define Database Range"
      className="office-dialog-panel fixed right-4 top-24 z-50 max-h-[calc(100dvh-7rem)] w-[28rem] max-w-[calc(100vw-2rem)] overflow-auto"
      onSubmit={
        /** Submits the original OK response. @param event - Form event. @returns Nothing. */ (
          event,
        ) => {
          event.preventDefault();
          if (!collapsed && !confirm) add(true);
        }
      }
      onKeyDown={
        /** Cancels the active confirmation, picker, or dialog. @param event - Keyboard event. @returns Nothing. */ (
          event,
        ) => {
          if (event.key !== "Escape") return;
          event.preventDefault();
          event.stopPropagation();
          if (confirm) setConfirm(false);
          else if (collapsed) setCollapsed(false);
          else onCancel();
        }
      }
    >
      <DialogHeader title="Define Database Range" onClose={onCancel} />
      <div className="space-y-3 px-4 py-3" inert={confirm}>
        {!collapsed && (
          <label className="grid gap-1">
            Name
            <input
              id="db-range-name"
              ref={name}
              autoFocus
              list={list}
              className={input}
              value={model.name}
              onChange={
                /** Selects or edits a draft name. @param event - Name input. @returns Nothing. */ (
                  event,
                ) => {
                  model.SetName(event.currentTarget.value);
                  setInvalid(undefined);
                  onReference(undefined);
                  redraw();
                }
              }
            />
            <datalist id={list}>
              {model.Names().map(
                /** Lists a source definition. @param item - Database name. @returns Option. */ (
                  item,
                ) => (
                  <option key={item} value={item} />
                ),
              )}
            </datalist>
          </label>
        )}
        <div className="flex items-end gap-2">
          <label className="grid flex-1 gap-1">
            Range
            <input
              id="db-range-assignment"
              ref={assignment}
              className={input}
              disabled={!model.name}
              value={model.assignment}
              onChange={
                /** Edits the assigned range. @param event - Reference input. @returns Nothing. */ (
                  event,
                ) => {
                  model.SetAssignment(event.currentTarget.value);
                  setInvalid(undefined);
                  onReference(undefined);
                  redraw();
                }
              }
            />
          </label>
          <button
            type="button"
            className={button}
            disabled={!model.name}
            onClick={
              /** Collapses or expands the original reference picker. @returns Nothing. */ () => {
                setCollapsed(!collapsed);
                assignment.current?.focus();
              }
            }
          >
            {collapsed ? "Expand" : "Select Range"}
          </button>
        </div>
        {!collapsed && (
          <>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                className={button}
                disabled={!mayAdd}
                onClick={
                  /** Stores the current definition in the draft. @returns Nothing. */ () =>
                    add(false)
                }
              >
                {selected ? "Modify" : "Add"}
              </button>
              <button
                type="button"
                className={button}
                disabled={!selected}
                onClick={
                  /** Requests the original deletion confirmation. @returns Nothing. */ () =>
                    setConfirm(true)
                }
              >
                Delete
              </button>
            </div>
            <details className="rounded border border-slate-200 px-3 py-2">
              <summary>Options</summary>
              <fieldset disabled={!mayAdd} className="mt-2 space-y-2">
                {fields.map(
                  /** Renders one original database option. @param field - Native option identity and label. @returns Checkbox. */ ([
                    key,
                    label,
                  ]) => (
                    <label key={key} className="flex gap-2">
                      <input
                        type="checkbox"
                        checked={model.options[key]}
                        onChange={
                          /** Stores the draft flag. @param event - Checkbox event. @returns Nothing. */ (
                            event,
                          ) => {
                            model.SetOption(key, event.currentTarget.checked);
                            redraw();
                          }
                        }
                      />
                      {label}
                    </label>
                  ),
                )}
                <div>Source:</div>
                <div>Operations:{selected ? " " + selected.GetOperations() : ""}</div>
              </fieldset>
            </details>
            {invalid && (
              <p role="alert">{invalid === "name" ? "Invalid name." : "Invalid range"}</p>
            )}
          </>
        )}
      </div>
      {!collapsed && (
        <div className="office-dialog-actions">
          <button type="button" className={button + " mr-auto"} disabled>
            Help
          </button>
          <button type="button" className={button} onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="office-dialog-primary" disabled={confirm}>
            OK
          </button>
        </div>
      )}
      {confirm && (
        <div
          role="alertdialog"
          aria-label="Delete Database Range"
          aria-modal="true"
          className="absolute inset-x-4 top-16 space-y-3 rounded border border-slate-300 bg-white p-4 shadow-lg"
        >
          <p>Do you really want to delete the entry {model.name}?</p>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              className={button}
              onClick={
                /** Cancels deletion of the database definition. @returns Nothing. */ () =>
                  setConfirm(false)
              }
            >
              No
            </button>
            <button
              type="button"
              className="office-dialog-primary"
              autoFocus
              onClick={
                /** Deletes the current definition from the private draft. @returns Nothing. */ () => {
                  model.Remove();
                  setConfirm(false);
                  onReference(undefined);
                  redraw();
                  name.current?.focus();
                }
              }
            >
              Yes
            </button>
          </div>
        </div>
      )}
    </form>
  );
}
