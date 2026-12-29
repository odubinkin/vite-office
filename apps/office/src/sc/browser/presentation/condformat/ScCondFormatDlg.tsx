/** @fileoverview Browser view of the original conditional format rule list and range edit. */
import { useImperativeHandle, useLayoutEffect, useRef, useState, type Ref } from "react";
import { DialogHeader } from "../../../../framework/browser/presentation/DialogHeader";
import { ScReferenceRow } from "../ScReferenceRow";
import { referenceRange, type ReferenceAnchor } from "../reference-range";
import { ScRefFlags, type ScRange, type ScAddress } from "../../../inc/address";
import { ScIconSetType } from "../../../inc/colorscale";
import {
  FormatConditionalRange,
  ParseConditionalRanges,
  type ScCondFormatDlg as Model,
  type ConditionalFormatResult,
} from "../../../source/ui/condformat/condformatdlg";
import {
  conditionChoices,
  dateChoices,
  NewIconSetStops,
  ConditionOperands,
  type ConditionalRuleDraft,
  type ConditionalRuleKind,
} from "../../../source/ui/condformat/condformatdlgentry";
import { ScDataBarSettingsDlg as DataBarSettings } from "../../../source/ui/condformat/colorformat";
import { ScDataBarSettingsDlg } from "./ScDataBarSettingsDlg";
import { ScCondFormatThresholds } from "./ScCondFormatThresholds";
import type { ScPrintReferenceInput } from "../ScPrintAreasDlg";

const control = "min-w-0 rounded-md border border-slate-300 bg-white px-2 py-1";
const ruleKinds = [
  ["scale3", "All Cells"],
  ["condition", "Cell value"],
  ["formula", "Formula is"],
  ["date", "Date is"],
] as const;

const scaleKinds = [
  ["scale2", "Color Scale (2 Entries)"],
  ["scale3", "Color Scale (3 Entries)"],
  ["databar", "Data Bar"],
  ["iconset", "Icon Set"],
] as const;
const iconSetLabels = [
  "3 Arrows",
  "3 Gray Arrows",
  "3 Flags",
  "3 Traffic Lights 1",
  "3 Traffic Lights 2",
  "3 Signs",
  "3 Symbols 1",
  "3 Symbols 2",
  "3 Smileys",
  "3 Stars",
  "3 Triangles",
  "3 Colored Smileys",
  "4 Arrows",
  "4 Gray Arrows",
  "4 Circles Red to Black",
  "4 Ratings",
  "4 Traffic Lights",
  "5 Arrows",
  "5 Gray Arrows",
  "5 Ratings",
  "5 Quarters",
  "5 Boxes",
] as const;

/** Recognizes the native All Cells rule pages. @param kind - Current page. @returns Whether it shows threshold controls. */
function isColorFormat(kind: ConditionalRuleKind): boolean {
  return kind === "scale2" || kind === "scale3" || kind === "databar" || kind === "iconset";
}

/** Original editor callbacks and reference-input binding. */
interface Props {
  readonly model: Model;
  readonly referenceInput: Ref<ScPrintReferenceInput>;
  readonly onReference: (range: ScRange | undefined) => void;
  readonly onSubmit: (result: ConditionalFormatResult) => void;
  readonly onCancel: () => void;
}

/** Presents original rule activation, ordering, range entry, and acceptance. @param props - Source editor and callbacks. @returns Browser reference dialog. */
export function ScCondFormatDlg({
  model,
  referenceInput,
  onReference,
  onSubmit,
  onCancel,
}: Props): React.JSX.Element {
  const [rules, setRules] = useState([...model.rules]);
  const [selected, setSelected] = useState(0);
  const [range, setRange] = useState(model.rangeText);
  const [manual, setManual] = useState(false);
  const [dragging, setDragging] = useState(false);
  const collapsed = manual || dragging;
  const editorRef = useRef<HTMLFormElement>(null);
  const pendingSelection = useRef<[number, number]>(undefined);
  const [dataBarOptions, setDataBarOptions] = useState<DataBarSettings>();
  const optionsButton = useRef<HTMLButtonElement>(null);
  const returnToOptions = useRef(false);
  const field = useRef<HTMLInputElement>(null);
  const [activeField, setActiveField] = useState<"range" | "first" | "second">("range");
  const gesture = useRef<{
    anchor: ReferenceAnchor;
    prefix: string;
    suffix: string;
    index: number;
    field: typeof activeField;
  }>(undefined);
  const current = rules[selected];
  const easy = model.easyMode !== undefined;
  const title = easy ? "Highlight cells…" : "Conditional Formatting for " + range;

  useLayoutEffect(
    /** Focuses and selects the initial condition range. @returns Nothing. */ () => {
      field.current?.focus();
      field.current?.select();
    },
    [],
  );

  /** Replaces one rule card's edited values. @param index - Current rule number. @param draft - Entered values. @returns Nothing. */
  function change(index: number, draft: ConditionalRuleDraft): void {
    setRules(
      /** Replaces the edited rule in the ordered draft. @param previous - Previous draft. @returns Updated list of rules. */ (
        previous,
      ) =>
        previous.map(
          /** Substitutes the newly edited rule at the matching index. @param rule - Existing rule. @param entry - Existing rule index. @returns Updated or original rule. */ (
            rule,
            entry,
          ) => (entry === index ? draft : rule),
        ),
    );
  }

  /** Moves the selected original entry within the ordered list. @param offset - Move direction. @returns Nothing. */
  function move(offset: number): void {
    const next = selected + offset;
    if (!current || next < 0 || next >= rules.length) return;
    const reordered = [...rules];
    reordered.splice(selected, 1);
    reordered.splice(next, 0, current);
    setRules(reordered);
    setSelected(next);
  }

  /** Updates the active edit field and paints the pointed-to native range. @param position - Grid endpoint. @returns Nothing. */
  function pick(position: ScAddress): void {
    const drag = gesture.current;
    if (!drag) return;
    const area = referenceRange(model.document, drag.anchor, position);
    if (!manual && !area.aStart.equals(area.aEnd)) setDragging(true);
    if (drag.field === "range") setRange(FormatConditionalRange(area, model.document));
    else {
      const rule = rules[drag.index];
      const reference = FormatConditionalRange(area, model.document, ScRefFlags.RANGE_ABS_3D);
      pendingSelection.current = [drag.prefix.length, drag.prefix.length + reference.length];
      if (rule)
        change(drag.index, { ...rule, [drag.field]: drag.prefix + reference + drag.suffix });
    }
    onReference(area);
  }

  useLayoutEffect(
    /** Keep the inserted operand selected so another pick replaces it. @returns Nothing. */ () => {
      if (!pendingSelection.current || dragging) return;
      const input = editorRef.current?.querySelector<HTMLInputElement>(
        `[data-reference="${activeField}"]`,
      );
      input?.focus();
      input?.setSelectionRange(...pendingSelection.current);
      pendingSelection.current = undefined;
    },
    [activeField, dragging, rules],
  );

  useImperativeHandle(
    referenceInput,
    /** Exposes grid-picking operations for the conditional format range. @returns Reference selection handle. */ () => ({
      /** Starts a replacement in the range or the selected rule operand. @param position - First cell. @param kind - Sheet hit. @returns Nothing. */
      Start(position, kind) {
        const operand =
          !easy &&
          activeField !== "range" &&
          editorRef.current?.querySelector<HTMLInputElement>(`[data-reference="${activeField}"]`);
        const fieldKind = operand ? activeField : "range";
        const value = operand ? operand.value : "";
        const start = operand ? (operand.selectionStart ?? 0) : 0;
        const end = operand ? (operand.selectionEnd ?? value.length) : 0;
        if (!operand) field.current?.focus();
        gesture.current = {
          anchor: { position, kind },
          field: fieldKind,
          index: selected,
          prefix: value.slice(0, start),
          suffix: value.slice(end),
        };
        pick(position);
      },
      Move: pick,
      /** Finishes the current native reference drag. @returns Nothing. */
      End() {
        gesture.current = undefined;
        setDragging(false);
      },
    }),
  );

  /** Closes the subsidiary dialog and restores focus to its source control. @returns Nothing. */
  function closeDataBarOptions(): void {
    returnToOptions.current = true;
    setDataBarOptions(undefined);
  }

  useLayoutEffect(
    /** Returns keyboard focus to the parent after the subsidiary dialog closes. @returns Nothing. */ () => {
      if (!dataBarOptions && returnToOptions.current) {
        returnToOptions.current = false;
        optionsButton.current?.focus();
      }
    },
    [dataBarOptions],
  );

  /** Restores the rule editor without accepting the dialog draft. @returns Nothing. */
  function finishReference() {
    gesture.current = undefined;
    setDragging(false);
    setManual(false);
  }

  const validRange = !rules.length || !!ParseConditionalRanges(range, model.document, model.tab);

  const editor = (
    <form
      ref={editorRef}
      role="dialog"
      aria-label={title}
      inert={!!dataBarOptions}
      aria-hidden={dataBarOptions ? true : undefined}
      data-office-modal-panel="true"
      className="office-dialog-form fixed right-4 top-4 z-[60] w-[min(38rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
      onSubmit={
        /** Completes a reference or accepts the rule draft. @param event - Browser event. @returns Nothing. */ (
          event,
        ) => {
          event.preventDefault();
          if (collapsed) {
            finishReference();
            return;
          }
          const result = model.CreateResult(range, rules);
          if (result) onSubmit(result);
        }
      }
      onKeyDown={
        /** Leaves the picker before cancelling the whole dialog. @param event - Browser event. @returns Nothing. */ (
          event,
        ) => {
          if (event.key === "Escape") {
            event.preventDefault();
            event.stopPropagation();
            if (collapsed) finishReference();
            else onCancel();
          }
        }
      }
    >
      <DialogHeader title={title} onClose={onCancel} />
      <div className="office-dialog-content grid gap-3 text-sm">
        {!collapsed && (
          <>
            <fieldset className="grid max-h-[44vh] gap-2 overflow-y-auto">
              <legend className="mb-1 font-semibold">
                {easy
                  ? "Cell value " +
                    (conditionChoices.find(
                      /** Checks whether `mode` equals `model.easyMode`. @param entry - Candidate entry. @returns Whether the condition holds. */ ([
                        mode,
                      ]) => mode === model.easyMode,
                    )?.[1] ?? "")
                  : "Conditions"}
              </legend>
              {rules.map(
                /** Renders one div for the source entry. @param rule - Source entry. @param index - Entry index. @returns Rendered element. */ (
                  rule,
                  index,
                ) => (
                  <div key={index} className="grid gap-2 rounded-md border border-slate-200 p-2">
                    {!easy && (
                      <button
                        type="button"
                        className="text-left font-medium"
                        aria-expanded={index === selected}
                        onClick={
                          /** Updates the selected. @returns Nothing. */ () => setSelected(index)
                        }
                      >
                        Condition {index + 1}
                        {index !== selected &&
                          " — " +
                            ([...ruleKinds, ...scaleKinds]
                              .filter(
                                /** Checks whether `kind` equals `rule.kind`. @param entry - Candidate entry. @returns Whether the condition holds. */ ([
                                  kind,
                                ]) => kind === rule.kind,
                              )
                              .at(-1)?.[1] ?? "")}
                      </button>
                    )}
                    {index === selected && (
                      <>
                        {!easy && (
                          <select
                            aria-label="Rule type"
                            className={control}
                            value={isColorFormat(rule.kind) ? "scale3" : rule.kind}
                            onChange={
                              /** Replaces the row with a new rule of the selected type. @param event - Rule type change event. @returns Nothing. */ (
                                event,
                              ) =>
                                change(
                                  index,
                                  model.NewRule(event.target.value as ConditionalRuleKind),
                                )
                            }
                          >
                            {ruleKinds.map(
                              /** Renders the `kind` option for the source entry. @param entry - Source entry. @returns Rendered element. */ ([
                                kind,
                                caption,
                              ]) => (
                                <option key={kind} value={kind}>
                                  {caption}
                                </option>
                              ),
                            )}
                          </select>
                        )}
                        {isColorFormat(rule.kind) && (
                          <select
                            aria-label="Color format"
                            className={control}
                            value={rule.kind}
                            onChange={
                              /** Replaces the expanded row with a rule of the selected type. @param event - Rule type change event. @returns Nothing. */ (
                                event,
                              ) =>
                                change(
                                  index,
                                  model.NewRule(event.target.value as ConditionalRuleKind),
                                )
                            }
                          >
                            {scaleKinds.map(
                              /** Renders the `kind` option for the source entry. @param entry - Source entry. @returns Rendered element. */ ([
                                kind,
                                label,
                              ]) => (
                                <option key={kind} value={kind}>
                                  {label}
                                </option>
                              ),
                            )}
                          </select>
                        )}
                        {!easy && rule.kind === "condition" && (
                          <select
                            aria-label="Condition"
                            className={control}
                            value={rule.mode}
                            onChange={
                              /** Applies the chosen comparison mode to the rule draft. @param event - Comparison mode change event. @returns Nothing. */ (
                                event,
                              ) => change(index, { ...rule, mode: Number(event.target.value) })
                            }
                          >
                            {conditionChoices.map(
                              /** Renders the `mode` option for the source entry. @param entry - Source entry. @returns Rendered element. */ ([
                                mode,
                                caption,
                              ]) => (
                                <option key={mode} value={mode}>
                                  {caption}
                                </option>
                              ),
                            )}
                          </select>
                        )}
                        {rule.kind === "iconset" && (
                          <select
                            aria-label="Icon set type"
                            className={control}
                            value={rule.iconSetType ?? ScIconSetType.IconSet_3Arrows}
                            onChange={
                              /** Applies a change from the "Icon set type" control. @param event - Browser event. @returns Nothing. */ (
                                event,
                              ) => {
                                const iconSetType = Number(event.target.value) as ScIconSetType;
                                change(index, {
                                  ...rule,
                                  iconSetType,
                                  stops: NewIconSetStops(iconSetType),
                                });
                              }
                            }
                          >
                            {iconSetLabels.map(
                              /** Renders the native name associated with an icon-set index. @param label - Icon set display name. @param type - Icon set index. @returns Option. */ (
                                label,
                                type,
                              ) => (
                                <option key={type} value={type}>
                                  {label}
                                </option>
                              ),
                            )}
                          </select>
                        )}
                        {rule.kind === "date" && (
                          <select
                            aria-label="Date"
                            className={control}
                            value={rule.date}
                            onChange={
                              /** Applies the chosen date condition to the rule draft. @param event - Date condition change event. @returns Nothing. */ (
                                event,
                              ) => change(index, { ...rule, date: Number(event.target.value) })
                            }
                          >
                            {dateChoices.map(
                              /** Renders the `type` option for the source entry. @param entry - Source entry. @returns Rendered element. */ ([
                                type,
                                caption,
                              ]) => (
                                <option key={type} value={type}>
                                  {caption}
                                </option>
                              ),
                            )}
                          </select>
                        )}
                        {(rule.kind === "formula" || rule.kind === "condition") &&
                          (["first", "second"] as const)
                            .slice(0, rule.kind === "formula" ? 1 : ConditionOperands(rule.mode))
                            .map(
                              /** Renders one input for the source entry. @param part - Source entry. @param operand - Entry index. @returns Rendered element. */ (
                                part,
                                operand,
                              ) => (
                                <input
                                  key={part}
                                  data-reference={part}
                                  aria-label={
                                    rule.kind === "formula" ? "Formula" : "Value " + (operand + 1)
                                  }
                                  className={control}
                                  value={rule[part]}
                                  onFocus={
                                    /** Updates the active field. @returns Nothing. */ () => {
                                      setActiveField(part);
                                    }
                                  }
                                  onChange={
                                    /** Updates the selected formula field in the rule draft. @param event - Formula field change event. @returns Nothing. */ (
                                      event,
                                    ) => change(index, { ...rule, [part]: event.target.value })
                                  }
                                />
                              ),
                            )}
                        {isColorFormat(rule.kind) ? (
                          <ScCondFormatThresholds
                            rule={rule}
                            optionsButton={optionsButton}
                            onChange={
                              /** Replaces the staged threshold rule. @param draft - Edited rule. @returns Nothing. */ (
                                draft,
                              ) => change(index, draft)
                            }
                            onOptions={
                              /** Opens the native settings for the active data bar. @returns Nothing. */ () =>
                                setDataBarOptions(new DataBarSettings(model.document, rule))
                            }
                          />
                        ) : (
                          <label className="grid gap-1">
                            Apply Style
                            <select
                              className={control}
                              value={rule.style}
                              onChange={
                                /** Applies the chosen cell style to the rule draft. @param event - Cell style change event. @returns Nothing. */ (
                                  event,
                                ) => change(index, { ...rule, style: event.target.value })
                              }
                            >
                              {[...new Set([...model.styles, rule.style])].map(
                                /** Renders one option for the source entry. @param style - Source entry. @returns Rendered element. */ (
                                  style,
                                ) => (
                                  <option key={style}>{style}</option>
                                ),
                              )}
                            </select>
                          </label>
                        )}
                      </>
                    )}
                  </div>
                ),
              )}
            </fieldset>
            {!easy && (
              <div className="flex flex-wrap gap-1">
                <button
                  type="button"
                  className="office-dialog-secondary"
                  onClick={
                    /** Activates the "Add" control. @returns Nothing. */ () => {
                      setRules([...rules, model.NewRule("condition")]);
                      setSelected(rules.length);
                    }
                  }
                >
                  Add
                </button>
                <button
                  type="button"
                  className="office-dialog-secondary"
                  disabled={!current}
                  onClick={
                    /** Activates the "Remove" control. @returns Nothing. */ () => {
                      setRules(
                        rules.filter(
                          /** Checks whether `index` differs from `selected`. @param _ - Candidate entry. @param index - Entry index. @returns Whether the condition holds. */ (
                            _,
                            index,
                          ) => index !== selected,
                        ),
                      );
                      setSelected(Math.max(0, Math.min(selected, rules.length - 2)));
                    }
                  }
                >
                  Remove
                </button>
                <button
                  type="button"
                  className="office-dialog-secondary"
                  disabled={selected <= 0 || !current}
                  onClick={
                    /** Moves the selected rule up one position. @returns Nothing. */ () => move(-1)
                  }
                >
                  Up
                </button>
                <button
                  type="button"
                  className="office-dialog-secondary"
                  disabled={selected >= rules.length - 1}
                  onClick={
                    /** Moves the selected rule down one position. @returns Nothing. */ () =>
                      move(1)
                  }
                >
                  Down
                </button>
              </div>
            )}
          </>
        )}
        {dragging && activeField !== "range" ? (
          <input
            aria-label={
              current?.kind === "formula"
                ? "Formula"
                : activeField === "first"
                  ? "Value 1"
                  : "Value 2"
            }
            readOnly
            className={control}
            value={current?.[activeField] ?? ""}
          />
        ) : (
          <ScReferenceRow
            label={dragging ? undefined : manual ? "Expand" : "Select Range"}
            collapsed={manual}
            onCollapse={setManual}
          >
            <label className="grid min-w-0 flex-1 gap-1">
              Range
              <input
                ref={field}
                data-reference="range"
                className={control}
                value={range}
                aria-invalid={!validRange}
                onFocus={
                  /** Records focus for the `range` control. @returns Nothing. */ () => {
                    setActiveField("range");
                  }
                }
                onChange={
                  /** Updates the range. @param event - Control change event. @returns Nothing. */ (
                    event,
                  ) => setRange(event.target.value)
                }
              />
            </label>
          </ScReferenceRow>
        )}
      </div>
      {!collapsed && (
        <div className="office-dialog-actions">
          <button className="office-dialog-secondary mr-auto" type="button" disabled>
            Help
          </button>
          <button className="office-dialog-secondary" type="button" onClick={onCancel}>
            Cancel
          </button>
          <button className="office-dialog-primary" type="submit" disabled={!validRange}>
            OK
          </button>
        </div>
      )}
    </form>
  );

  return (
    <>
      {editor}
      {dataBarOptions && current && (
        <ScDataBarSettingsDlg
          model={dataBarOptions}
          onCancel={closeDataBarOptions}
          onAccept={
            /** Applies the native settings to the active rule draft. @param data - Accepted settings. @returns Nothing. */ (
              data,
            ) => {
              change(selected, { ...current, ...data });
              closeDataBarOptions();
            }
          }
        />
      )}
    </>
  );
}
