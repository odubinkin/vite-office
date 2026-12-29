/** @fileoverview Browser reference dialog for the native Define Name command. */
import { useImperativeHandle, useLayoutEffect, useRef, useState, type Ref } from "react";
import { DialogHeader } from "../../../../framework/browser/presentation/DialogHeader";
import { ScRange, type ScAddress } from "../../../inc/address";
import { rangeOptions } from "../../../source/ui/namedlg/namedlg";
import { RangeDataType } from "../../../source/core/tool/rangenam";
import {
  FormatNameReference,
  type ScNameDefDlg as Model,
  type ScNameDef,
} from "../../../source/ui/namedlg/namedefdlg";
import type { ScPrintReferenceInput } from "../ScPrintAreasDlg";

/** Source draft and picker bindings. */
interface Props {
  readonly model: Model;
  readonly referenceInput: Ref<ScPrintReferenceInput>;
  readonly onReference: (range: ScRange | undefined) => void;
  readonly onAdd: (data: ScNameDef) => string;
  readonly onCancel: () => void;
}

/** Renders the definition fields, original type flags and sheet reference picker. @param props - Source dialog bindings. @returns Reference dialog. */
export function ScNameDefDlg({
  model,
  referenceInput,
  onReference,
  onAdd,
  onCancel,
}: Props): React.JSX.Element {
  const [name, setName] = useState("");
  const [scope, setScope] = useState(-1);
  const [expression, setExpression] = useState(model.expression);
  const [type, setType] = useState(RangeDataType.Name);
  const [collapsed, setCollapsed] = useState(false);
  const [error, setError] = useState("");
  const nameEdit = useRef<HTMLInputElement>(null);
  const referenceEdit = useRef<HTMLInputElement>(null);
  const active = useRef(false);
  const drag = useRef<{
    anchor: ScAddress;
    kind: Parameters<ScPrintReferenceInput["Start"]>[1];
  }>(undefined);
  useLayoutEffect(
    /** Focuses the defined-name field when the dialog opens. @returns Nothing. */ () =>
      nameEdit.current?.focus(),
    [],
  );
  const nameError = name ? model.CheckName(name, scope) : "";
  const expressionError = model.CheckExpression(expression, type);
  const validation = nameError || expressionError || error;

  /** Formats and marks the pointed rectangle using absolute sheet references. @param end - Pointer address. @returns Nothing. */
  function pick(end: ScAddress): void {
    const gesture = drag.current;
    if (!gesture) return;
    const rows = gesture.kind === "row" || gesture.kind === "all";
    const columns = gesture.kind === "column" || gesture.kind === "all";
    const range = new ScRange(
      rows ? 0 : gesture.anchor.Col(),
      columns ? 0 : gesture.anchor.Row(),
      gesture.anchor.Tab(),
      rows ? model.document.MaxCol() : end.Col(),
      columns ? model.document.MaxRow() : end.Row(),
      end.Tab(),
    );
    range.PutInOrder();
    setExpression(FormatNameReference(model.document, range));
    setError("");
    onReference(range);
  }

  useImperativeHandle(
    referenceInput,
    /** Exposes grid-picking operations for the defined name reference. @returns Reference selection handle. */ () => ({
      /** Starts tracking on the original reference field. @param anchor - First cell. @param kind - Grid surface. @returns Nothing. */
      Start(anchor, kind) {
        if (!active.current && !collapsed) return;
        drag.current = { anchor, kind };
        pick(anchor);
      },
      Move: pick,
      /** Ends tracking and returns focus to the reference entry. @returns Nothing. */
      End() {
        if (!drag.current) return;
        drag.current = undefined;
        referenceEdit.current?.focus({ preventScroll: true });
      },
    }),
  );

  return (
    <form
      role="dialog"
      aria-label="Define Name"
      className="office-dialog-panel fixed right-4 top-24 z-50 w-96"
      onSubmit={
        /** Submits the "Define Name" control. @param event - Browser event. @returns Nothing. */ (
          event,
        ) => {
          event.preventDefault();
          if (!name || validation || collapsed) return;
          setError(onAdd({ name, expression, scope, type }));
        }
      }
      onKeyDown={
        /** Handles keyboard input on the "Define Name" control. @param event - Browser event. @returns Nothing. */ (
          event,
        ) => {
          if (event.key === "Escape") {
            event.stopPropagation();
            onCancel();
          }
        }
      }
    >
      <DialogHeader title="Define Name" onClose={onCancel} />
      <div className="office-dialog-body space-y-3">
        {!collapsed && (
          <label className="block">
            Name
            <input
              className="office-dialog-input block w-full"
              ref={nameEdit}
              value={name}
              onFocus={
                /** Records focus for the `name` control. @returns Nothing. */ () => {
                  active.current = false;
                }
              }
              onChange={
                /** Applies a change from the `name` control. @param event - Browser event. @returns Nothing. */ (
                  event,
                ) => {
                  setName(event.target.value);
                  setError("");
                }
              }
            />
          </label>
        )}
        <div className="flex items-end gap-2">
          <label className="min-w-0 flex-1">
            Range or formula expression
            <input
              className="office-dialog-input block w-full"
              ref={referenceEdit}
              value={expression}
              onFocus={
                /** Records focus for the `expression` control. @returns Nothing. */ () => {
                  active.current = true;
                }
              }
              onChange={
                /** Applies a change from the `expression` control. @param event - Browser event. @returns Nothing. */ (
                  event,
                ) => {
                  setExpression(event.target.value);
                  setError("");
                  onReference(undefined);
                }
              }
            />
          </label>
          <button
            type="button"
            aria-label={collapsed ? "Expand" : "Shrink"}
            className="office-dialog-secondary"
            onClick={
              /** Updates the collapsed and focuses the input. @returns Nothing. */ () => {
                setCollapsed(!collapsed);
                referenceEdit.current?.focus();
              }
            }
          >
            {collapsed ? "▾" : "▴"}
          </button>
        </div>
        {!collapsed && (
          <>
            <label className="block">
              Scope
              <select
                className="office-dialog-input block w-full"
                value={scope}
                onFocus={
                  /** Records focus for the `scope` control. @returns Nothing. */ () => {
                    active.current = false;
                  }
                }
                onChange={
                  /** Applies a change from the `scope` control. @param event - Browser event. @returns Nothing. */ (
                    event,
                  ) => {
                    setScope(Number(event.target.value));
                    setError("");
                  }
                }
              >
                {model.scopes.map(
                  /** Renders the `tab` option for the source entry. @param entry - Source entry. @returns Rendered element. */ ([
                    tab,
                    label,
                  ]) => (
                    <option key={tab} value={tab}>
                      {label}
                    </option>
                  ),
                )}
              </select>
            </label>
            {validation ? (
              <p role="alert">{validation}</p>
            ) : (
              <p>Define the name and range or formula expression.</p>
            )}
            <details>
              <summary>Range Options</summary>
              <div className="grid grid-cols-1 gap-2 pt-2 sm:grid-cols-2">
                {rangeOptions.map(
                  /** Renders one label for the source entry. @param entry - Source entry. @returns Rendered element. */ ([
                    flag,
                    label,
                  ]) => (
                    <label key={flag} className="flex gap-2">
                      <input
                        type="checkbox"
                        checked={Boolean(type & flag)}
                        onChange={
                          /** Updates the type and updates the error. @param event - Browser event. @returns Nothing. */ (
                            event,
                          ) => {
                            setType(event.target.checked ? type | flag : type & ~flag);
                            setError("");
                          }
                        }
                      />
                      {label}
                    </label>
                  ),
                )}
              </div>
            </details>
          </>
        )}
      </div>
      {!collapsed && (
        <div className="office-dialog-actions">
          <button type="button" className="office-dialog-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button
            type="submit"
            className="office-dialog-primary"
            disabled={!name || Boolean(validation)}
          >
            Add
          </button>
        </div>
      )}
    </form>
  );
}
