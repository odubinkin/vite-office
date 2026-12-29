/** @fileoverview Browser child window for the native Standard Filter editor. */
import { glyph } from "../../../../framework/browser/presentation/colibre-icon";
import image from "../../../../icon-themes/colibre_svg/cmd/sc_delete.svg";
import { useId, useLayoutEffect, useRef, useState, type Ref } from "react";
import { DialogHeader } from "../../../../framework/browser/presentation/DialogHeader";
import type { ScRange } from "../../../inc/address";
import type { ScPrintReferenceInput } from "../ScPrintAreasDlg";
import { ScSpecialFilterDlg } from "../../../source/ui/dbgui/sfiltdlg";
import type { ScFilterOptions } from "../../../source/ui/dbgui/foptmgr";
import { ScSpecialFilterWindow } from "./ScSpecialFilterDlg";
import { ScFilterDestination, ScFilterOptionChecks } from "./ScFilterDestination";
import { ScQueryConnect, ScQueryOp } from "../../../inc/global";
import {
  FILTER_EMPTY,
  FILTER_NOT_EMPTY,
  GetFilterColorType,
  type ScFilterDlg as Model,
  type ScFilterRow,
} from "../../../source/ui/dbgui/filtdlg";
import type { CalcAutoFilterWorkflow } from "../../workflows/calc-autofilter-workflow";
import { FilterColorLabel, ScFilterColor } from "../ScFilterColor";
import { columnLabel } from "../calc-grid-axis";
import { useCalcDialog } from "../use-calc-dialog";

const RemoveIcon = glyph(image);

const conditions = [
  "=",
  "<",
  ">",
  "<=",
  ">=",
  "<>",
  "Largest",
  "Smallest",
  "Largest %",
  "Smallest %",
  "Contains",
  "Does not contain",
  "Begins with",
  "Does not begin with",
  "Ends with",
  "Does not end with",
  "Font color",
  "Background color",
] as const;
const blank: ScFilterRow = { operation: ScQueryOp.SC_EQUAL, value: "" };
const input = "min-w-0 rounded border border-slate-300 bg-white px-1.5 py-1 disabled:bg-slate-100";

/** Source model and child-window response handlers. */
interface Props {
  readonly model: Model;
  readonly referenceInput: Ref<ScPrintReferenceInput>;
  readonly onReference: (range: ScRange | undefined) => void;
  readonly onAccept: (rows: readonly ScFilterRow[], options: ScFilterOptions) => void;
  readonly onCancel: () => void;
}

/** Mounts the original child window in the active Calc browser sheet. @param props - Active filter workflow. @returns Open dialog, when present. */
export function ScStandardFilterDialogHost({
  workflow,
  referenceInput,
  onReference,
}: {
  workflow: CalcAutoFilterWorkflow;
  referenceInput: Ref<ScPrintReferenceInput>;
  onReference: (owner: object, range: ScRange | undefined) => void;
}): React.JSX.Element | null {
  const active = useCalcDialog(workflow.standard);
  if (!active) return null;
  const { request: model, id } = active;
  /** Sends the selected point to the shared grid reference painter. @param range - Picked reference. @returns Nothing. */
  function paintReference(range: ScRange | undefined): void {
    if (active) onReference(active, range);
  }
  /** Closes the active modeless child. @returns Nothing. */
  function close(): void {
    workflow.standard.Cancel(id);
  }
  if (model instanceof ScSpecialFilterDlg)
    return (
      <ScSpecialFilterWindow
        key={id}
        model={model}
        referenceInput={referenceInput}
        onReference={paintReference}
        onCancel={close}
        onAccept={
          /** Replies with the native query and the original criteria range. @param result - Accepted output item. @returns Nothing. */ (
            result,
          ) => {
            workflow.standard.Complete(id, result);
          }
        }
      />
    );
  return (
    <ScFilterDlg
      key={id}
      model={model}
      referenceInput={referenceInput}
      onReference={paintReference}
      onCancel={close}
      onAccept={
        /** Replies with the original query item. @param rows - Criteria. @param options - Filter parameters. @returns Nothing. */ (
          rows,
          options,
        ) => {
          workflow.standard.Complete(id, { query: model.GetOutputItem(rows, options) });
        }
      }
    />
  );
}

/** Projects the ordered native criteria table and its Options expander. @param props - Active dialog bindings. @returns Modeless window. */
function ScFilterDlg({
  model,
  referenceInput,
  onReference,
  onAccept,
  onCancel,
}: Props): React.JSX.Element {
  const [rows, setRows] = useState(model.rows);
  const [options, setOptions] = useState(model.options);
  const [picking, setPicking] = useState(false);
  const [invalid, setInvalid] = useState(false);
  const id = useId();
  const criteria = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLFormElement>(null);
  const optionPanel = useRef<HTMLDetailsElement>(null);

  useLayoutEffect(
    /** Gives the native child window focus when opened. @returns Nothing. */ () => {
      panel.current?.focus();
    },
    [],
  );

  /** Updates a single condition and drops incomplete following rows. @param index - Criterion index. @param next - Edited row. @param truncate - Whether later rows were disabled. @returns Nothing. */
  function setRow(index: number, next: ScFilterRow, truncate = false): void {
    const copy = rows.slice(0, truncate ? index : undefined);
    copy[index] = next;
    setRows(copy);
  }

  return (
    <form
      ref={panel}
      role="dialog"
      tabIndex={-1}
      aria-label="Standard Filter"
      className={
        picking
          ? "office-dialog-panel fixed right-4 top-24 z-[60] w-[28rem]"
          : "office-dialog-panel fixed left-1/2 top-20 z-[60] w-[44rem] -translate-x-1/2"
      }
      onSubmit={
        /** Submits the native filter parameter. @param event - Form event. @returns Nothing. */ (
          event,
        ) => {
          event.preventDefault();
          if (picking) return;
          if (options.copy && !model.VerifyPosStr(options.destination)) {
            if (optionPanel.current) optionPanel.current.open = true;
            setInvalid(true);
            return;
          }
          onAccept(rows, options);
        }
      }
      onKeyDown={
        /** Gives the filter window ownership of its keyboard input. @param event - Browser key. @returns Nothing. */ (
          event,
        ) => {
          event.stopPropagation();
          if (event.key === "Escape") {
            if (picking) setPicking(false);
            else onCancel();
          }
        }
      }
    >
      <DialogHeader title="Standard Filter" onClose={onCancel} />
      <div className="office-dialog-body">
        <div hidden={picking} className="overflow-x-auto">
          <div className="min-w-[34rem]">
            <div className="grid grid-cols-[5rem_minmax(0,1fr)_minmax(0,1.15fr)_minmax(0,1.4fr)_2rem] gap-2 pb-1 font-medium">
              <span>Operator</span>
              <span>Field name</span>
              <span>Condition</span>
              <span>Value</span>
              <span />
            </div>
            <div ref={criteria} className="max-h-40 overflow-y-auto pr-1">
              {Array.from(
                { length: Math.max(8, rows.length) },
                /** Renders one native criterion and guards row activation in order. @param unused - Sparse index. @param index - Criterion index. @returns Criteria controls. */ (
                  unused,
                  index,
                ) => {
                  void unused;
                  const row = rows[index] ?? blank;
                  const enabled = index === 0 || row.connect !== undefined;
                  const colorType = GetFilterColorType(row.operation);
                  const values =
                    row.field === undefined || colorType
                      ? []
                      : model.UpdateValueList(row.field, options);
                  const colors =
                    row.field !== undefined && colorType
                      ? model.UpdateColorList(row.field, options.header, colorType)
                      : [];
                  const labels = `${id}-${index}`;
                  /** Edits a displayed criterion with a newly typed query item. @param partial - Changed criterion fields. @returns Independent draft row. */
                  function rewrite(partial: Partial<ScFilterRow>): ScFilterRow {
                    return {
                      operation: row.operation,
                      value: row.value,
                      color: row.color,
                      ...(row.field === undefined ? {} : { field: row.field }),
                      ...(row.connect === undefined ? {} : { connect: row.connect }),
                      ...partial,
                    };
                  }
                  return (
                    <div
                      className="grid min-h-10 grid-cols-[5rem_minmax(0,1fr)_minmax(0,1.15fr)_minmax(0,1.4fr)_2rem] items-center gap-2"
                      key={index}
                    >
                      {index === 0 ? (
                        <span />
                      ) : (
                        <select
                          aria-label={`Operator ${index + 1}`}
                          className={input}
                          disabled={rows[index - 1]?.field === undefined}
                          value={row.connect ?? ""}
                          onChange={
                            /** Changes the connector and opens the next row. @param event - Selected connector. @returns Nothing. */ (
                              event,
                            ) => {
                              const value = event.currentTarget.value;
                              if (!value) setRow(index, blank, true);
                              else setRow(index, { ...row, connect: Number(value) });
                            }
                          }
                        >
                          <option value="" />
                          <option value={ScQueryConnect.SC_AND}>AND</option>
                          <option value={ScQueryConnect.SC_OR}>OR</option>
                        </select>
                      )}
                      <select
                        aria-label={`Field name ${index + 1}`}
                        className={input}
                        disabled={!enabled}
                        value={row.field ?? ""}
                        onChange={
                          /** Sets the actual worksheet field. @param event - Selected column. @returns Nothing. */ (
                            event,
                          ) => {
                            const value = event.currentTarget.value;
                            if (value) setRow(index, rewrite({ field: Number(value) }));
                            else
                              setRow(
                                index,
                                row.connect === undefined
                                  ? blank
                                  : { ...blank, connect: row.connect },
                                true,
                              );
                          }
                        }
                      >
                        <option value="">- none -</option>
                        {model.fields.map(
                          /** Substitutes the native column letter when labels are disabled or empty. @param field - Worksheet column. @returns Field choice. */ (
                            field,
                          ) => (
                            <option value={field.col} key={field.col}>
                              {(options.header && field.header) ||
                                `Column ${columnLabel(field.col)}`}
                            </option>
                          ),
                        )}
                      </select>
                      <select
                        aria-label={`Condition ${index + 1}`}
                        className={input}
                        value={row.operation}
                        disabled={
                          row.field === undefined ||
                          row.value === FILTER_EMPTY ||
                          row.value === FILTER_NOT_EMPTY
                        }
                        onChange={
                          /** Chooses a native query operation. @param event - Condition selection. @returns Nothing. */ (
                            event,
                          ) => {
                            setRow(
                              index,
                              rewrite({
                                operation: Number(event.currentTarget.value),
                                color: undefined,
                              }),
                            );
                          }
                        }
                      >
                        {conditions.map(
                          /** Displays the original operation order. @param label - Native label. @param operation - Query enum value. @returns Condition option. */ (
                            label,
                            operation,
                          ) => (
                            <option key={label} value={operation}>
                              {label}
                            </option>
                          ),
                        )}
                      </select>
                      {colorType ? (
                        <div className="flex min-w-0 items-center gap-1">
                          {row.color && <ScFilterColor color={row.color} />}
                          <select
                            className={input}
                            aria-label={`Color ${index + 1}`}
                            value={row.color?.value.toUInt32() ?? ""}
                            onChange={
                              /** Selects one of the source colors. @param event - Changed color choice. @returns Nothing. */ (
                                event,
                              ) => {
                                const value = event.currentTarget.value;
                                const color = colors.find(
                                  /** Finds the selected colored item. @param item - Color option. @returns Whether selected. */ (
                                    item,
                                  ) => value !== "" && item.value.toUInt32() === Number(value),
                                );
                                setRow(index, rewrite({ color }));
                              }
                            }
                          >
                            <option value="" />
                            {colors.map(
                              /** Lists one original fill or font color. @param color - Color option. @returns Choice. */ (
                                color,
                              ) => (
                                <option key={color.value.toUInt32()} value={color.value.toUInt32()}>
                                  {FilterColorLabel(color)}
                                </option>
                              ),
                            )}
                          </select>
                        </div>
                      ) : (
                        <input
                          className={input}
                          aria-label={`Value ${index + 1}`}
                          list={labels}
                          value={row.value}
                          disabled={row.field === undefined}
                          onChange={
                            /** Edits the original value or special empty test. @param event - Typed or selected value. @returns Nothing. */ (
                              event,
                            ) => {
                              const value = event.currentTarget.value;
                              const operation =
                                value === FILTER_EMPTY || value === FILTER_NOT_EMPTY
                                  ? ScQueryOp.SC_EQUAL
                                  : row.operation;
                              setRow(index, rewrite({ value, operation }));
                            }
                          }
                        />
                      )}
                      <datalist id={labels}>
                        <option value={FILTER_EMPTY} />
                        <option value={FILTER_NOT_EMPTY} />
                        {values.map(
                          /** Displays the native distinct formatted value. @param value - Candidate value. @returns Value choice. */ (
                            value,
                          ) => (
                            <option key={value} value={value} />
                          ),
                        )}
                      </datalist>
                      <button
                        type="button"
                        title="Remove"
                        aria-label={`Remove criterion ${index + 1}`}
                        disabled={row.field === undefined}
                        className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-1 py-1 hover:bg-slate-50"
                        onClick={
                          /** Removes the selected native condition. @returns Nothing. */ () =>
                            setRows(
                              rows.filter(
                                /** Retains the other criteria. @param unusedRow - Draft criterion. @param current - Position in the draft. @returns Whether retained. */ (
                                  unusedRow,
                                  current,
                                ) => {
                                  void unusedRow;
                                  return current !== index;
                                },
                              ),
                            )
                        }
                      >
                        <RemoveIcon />
                      </button>
                    </div>
                  );
                },
              )}
            </div>
          </div>
        </div>
        <details ref={optionPanel} className="my-3 border-y border-slate-200 py-2">
          <summary hidden={picking} className="cursor-pointer">
            Options
          </summary>
          <div
            className={picking ? "grid grid-cols-1" : "mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2"}
          >
            {!picking && (
              <ScFilterOptionChecks
                options={options}
                headerLocked={Boolean(model.areaLabel)}
                onChange={setOptions}
              />
            )}
            <ScFilterDestination
              model={model}
              options={options}
              invalid={invalid}
              picking={picking}
              referenceInput={referenceInput}
              onReference={onReference}
              onPick={setPicking}
              onChange={
                /** Stores destination changes and clears the corresponding validation message. @param next - Edited query options. @returns Nothing. */ (
                  next,
                ) => {
                  setInvalid(false);
                  setOptions(next);
                }
              }
            />
            {!picking && model.areaLabel && <div>Data range {model.areaLabel}</div>}
          </div>
        </details>
      </div>
      <div className={picking ? undefined : "office-dialog-actions"} hidden={picking}>
        <button
          type="button"
          className="office-dialog-secondary mr-auto"
          onClick={
            /** Clears the editable criteria while preserving Options. @returns Nothing. */ () => {
              if (criteria.current) criteria.current.scrollTop = 0;
              setRows([]);
            }
          }
        >
          Clear
        </button>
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
