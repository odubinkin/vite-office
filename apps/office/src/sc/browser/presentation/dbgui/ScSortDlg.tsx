/** @fileoverview Browser presentation of the original Calc Sort Criteria and Options tabs. */
import { useDialogTabs } from "../../../../vcl/browser/tab-control";
import { useLayoutEffect, useEffect, useReducer, useRef, useState } from "react";
import { DialogHeader } from "../../../../framework/browser/presentation/DialogHeader";
import { LANGUAGE_SYSTEM } from "../../../../i18nlangtag/inc/lang";
import { ScSortNumberBehavior } from "../../../source/core/data/sortparam";
import type { ScSortDlg as SortDialogModel } from "../../../source/ui/dbgui/sortdlg";
import type { ScTabPageSortFields, ScTabPageSortOptions } from "../../../source/ui/dbgui/tpsort";
import type { CalcQuickSortWorkflow } from "../../workflows/calc-quick-sort-workflow";
import { useCalcDialog } from "../use-calc-dialog";

const fieldStyle = "office-input w-full";
const pages = ["Sort Criteria", "Options"] as const;

/** Mounts the original Sort dialog on the active sheet workflow. @param props - Native modal owner. @returns Source dialog when requested. */
export function ScSortDialogHost({
  workflow,
}: {
  readonly workflow: CalcQuickSortWorkflow;
}): React.JSX.Element | null {
  const active = useCalcDialog(workflow.dialogs);
  if (active?.request.kind !== "sort") return null;
  return (
    <ScSortDialog key={active.id} workflow={workflow} id={active.id} model={active.request.model} />
  );
}

/** Original Sort dialog props. */
type SortDialogProps = {
  readonly workflow: CalcQuickSortWorkflow;
  readonly id: number;
  readonly model: SortDialogModel;
};

/** Presents the source two-page dialog and validates the destination before applying. @param props - Native sort request. @returns Sort dialog. */
function ScSortDialog({ workflow, id, model }: SortDialogProps): React.JSX.Element {
  const {
    activeTab: page,
    setActiveTab: setPage,
    list,
    panel,
    onKeyDownCapture,
  } = useDialogTabs<(typeof pages)[number]>(pages[0]);
  useLayoutEffect(
    /** Focuses the first field only when the dialog opens. @returns Nothing. */ () =>
      panel.current?.querySelector("select")?.focus(),
    [panel],
  );
  const [error, setError] = useState(false);
  const [, update] = useReducer(
    /** Refreshes current page bindings. @param state - Render counter. @returns New counter. */ (
      state: number,
    ) => state + 1,
    0,
  );
  const destination = useRef<HTMLInputElement>(null);

  /** Cancels the source modal. @returns Nothing. */
  function cancel(): void {
    workflow.dialogs.Cancel(id);
  }

  /** Enforces the original Options page destination validation. @returns Whether the view can leave Options. */
  function validate(): boolean {
    const valid = model.options.ValidateDestination();
    setError(!valid);
    if (!valid) {
      destination.current?.focus();
      destination.current?.select();
    }
    return valid;
  }

  return (
    <form
      role="dialog"
      aria-label="Sort"
      aria-modal="true"
      data-office-modal="true"
      className="office-dialog-panel fixed left-1/2 top-1/2 z-[60] w-[36rem] max-w-[calc(100vw-2rem)] -translate-x-1/2 -translate-y-1/2"
      onSubmit={
        /** Accepts the original sort descriptor. @param event - Form submit. @returns Nothing. */
        (event) => {
          event.preventDefault();
          if (!validate()) return;
          workflow.dialogs.Complete(id, model.GetOutputItem());
        }
      }
      onKeyDownCapture={onKeyDownCapture}
      onKeyDown={
        /** Dismisses the native modal when Escape is pressed. @param event - Browser key. @returns Nothing. */
        (event) => {
          if (event.key !== "Escape") return;
          event.preventDefault();
          event.stopPropagation();
          cancel();
        }
      }
    >
      <DialogHeader title="Sort" onClose={cancel} />
      <div
        role="tablist"
        ref={list}
        aria-label="Sort pages"
        className="flex shrink-0 gap-2 overflow-x-auto whitespace-nowrap border-b border-slate-200 px-5"
      >
        {pages.map(
          /** Mounts one original page tab. @param name - Original tab caption. @returns Tab control. */
          (name) => (
            <button
              type="button"
              role="tab"
              key={name}
              tabIndex={page === name ? 0 : -1}
              aria-selected={page === name}
              className="border-b-2 border-transparent px-2 py-1 aria-selected:border-indigo-500 aria-selected:font-semibold"
              onClick={
                /** Requests native page deactivation before tab selection. @returns Nothing. */
                () => {
                  if (name !== page && (page !== "Options" || validate())) setPage(name);
                }
              }
            >
              {name}
            </button>
          ),
        )}
      </div>
      <div
        role="tabpanel"
        ref={panel}
        aria-label={page}
        className="office-dialog-body overscroll-contain"
      >
        {page === "Sort Criteria" ? (
          <SortCriteria model={model.criteria} update={update} />
        ) : (
          <SortOptions
            model={model.options}
            update={update}
            destination={destination}
            error={error}
          />
        )}
      </div>
      <div className="office-dialog-actions">
        <button type="button" className="office-dialog-secondary mr-auto" disabled>
          Help
        </button>
        <button type="button" className="office-dialog-secondary" onClick={cancel}>
          Cancel
        </button>
        <button type="submit" className="office-dialog-primary">
          OK
        </button>
      </div>
    </form>
  );
}

/** Renders the source key fields, direction choices and header checkbox. @param props - Criteria page bindings. @returns Criteria controls. */
function SortCriteria({
  model,
  update,
}: {
  readonly model: ScTabPageSortFields;
  readonly update: () => void;
}): React.JSX.Element {
  const { data } = model;
  const fields = model.GetFields();
  return (
    <div className="space-y-3">
      <div className="max-h-[18rem] space-y-2 overflow-auto">
        {data.maKeyState.map(
          /** Renders the source key's field and ascending/descending choices. @param key - Native sort key. @param index - Key position. @returns Sort key control group. */
          (key, index) => (
            <fieldset
              key={index}
              disabled={index > 0 && !data.maKeyState[index - 1]?.bDoSort}
              className="space-y-2 rounded border border-slate-200 p-2"
            >
              <legend className="px-1">Sort Key {index + 1}</legend>
              <label className="flex items-center gap-3">
                {data.bByRow ? "Column:" : "Row:"}
                <select
                  className={fieldStyle}

                  value={key.bDoSort ? key.nField : ""}
                  onChange={
                    /** Sets the original key field and activates its successor. @param event - Field selection. @returns Nothing. */
                    (event) => {
                      const value = event.currentTarget.value;
                      model.SetField(index, value === "" ? undefined : Number(value));
                      update();
                    }
                  }
                >
                  <option value="">- undefined -</option>
                  {fields.map(
                    /** Shows the original field caption. @param field - Native field. @returns Field option. */
                    (field) => (
                      <option key={field.index} value={field.index}>
                        {field.label}
                      </option>
                    ),
                  )}
                </select>
              </label>
              <div className="flex flex-wrap gap-x-5 gap-y-1">
                {[true, false].map(
                  /** Binds the original key ascending flag. @param ascending - Key direction. @returns Radio button. */
                  (ascending) => (
                    <label key={String(ascending)} className="flex items-center gap-2">
                      <input
                        type="radio"
                        name={"sort-key-" + index}
                        checked={key.bAscending === ascending}
                        onChange={
                          /** Stores the requested key direction. @returns Nothing. */
                          () => {
                            model.SetAscending(index, ascending);
                            update();
                          }
                        }
                      />
                      {ascending ? "Ascending" : "Descending"}
                    </label>
                  ),
                )}
              </div>
            </fieldset>
          ),
        )}
      </div>
      <fieldset className="space-y-2 rounded border border-slate-200 p-2">
        <legend className="px-1">Sort Options</legend>
        <div className="flex flex-wrap items-center gap-4">
          Direction:
          {[true, false].map(
            /** Selects the native sort axis. @param byRow - Whether to sort row records. @returns Direction radio button. */
            (byRow) => (
              <label key={String(byRow)} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="sort-direction"
                  checked={data.bByRow === byRow}
                  onChange={
                    /** Changes the sort orientation. @returns Nothing. */
                    () => {
                      model.SetDirection(byRow);
                      update();
                    }
                  }
                />
                {byRow ? "Top to bottom (sort rows)" : "Left to right (sort columns)"}
              </label>
            ),
          )}
        </div>
        <SortCheck
          label={data.bByRow ? "Range contains column labels" : "Range contains row labels"}
          checked={data.bHasHeader}
          change={
            /** Uses the first worksheet row or column as labels. @param checked - Header state. @returns Nothing. */
            (checked) => {
              model.SetHeader(checked);
              update();
            }
          }
        />
      </fieldset>
    </div>
  );
}

/** Sort Options page props with the source destination input retained for validation. */
interface OptionsProps {
  readonly model: ScTabPageSortOptions;
  readonly update: () => void;
  readonly destination: React.RefObject<HTMLInputElement | null>;
  readonly error: boolean;
}

/** Renders the original locale, format, natural-sort, destination and custom-order options. @param props - Options page bindings. @returns Options controls. */
function SortOptions({ model, update, destination, error }: OptionsProps): React.JSX.Element {
  const { data } = model;
  const extras = data.aDataAreaExtras;
  const natural = data.eSortNumberBehavior !== ScSortNumberBehavior.ALPHA_NUMERIC;
  const boundary = data.bByRow ? "column(s)" : "row(s)";
  const algorithms = model.GetAlgorithms();
  const list = useRef<HTMLSelectElement>(null);
  const copy = !data.bInplace;
  useEffect(
    /** Gives the enabled native copy input focus. @returns Nothing. */ () => {
      if (copy) destination.current?.focus();
    },
    [copy, destination],
  );
  useEffect(
    /** Gives the newly enabled custom order list focus. @returns Nothing. */ () => {
      if (data.bUserDef) list.current?.focus();
    },
    [data.bUserDef],
  );
  return (
    <fieldset className="space-y-3 rounded border border-slate-200 p-3">
      <legend className="px-1">Sort Options</legend>
      <SortCheck
        label="Case sensitive"
        checked={data.bCaseSens}
        change={
          /** Updates source case sensitivity. @param checked - New value. @returns Nothing. */ (
            checked,
          ) => {
            model.SetOption("bCaseSens", checked);
            update();
          }
        }
      />
      <SortCheck
        label="Include formats"
        checked={extras.mbCellFormats}
        change={
          /** Updates format movement. @param checked - New value. @returns Nothing. */ (
            checked,
          ) => {
            model.SetExtra("mbCellFormats", checked);
            update();
          }
        }
      />
      <SortCheck
        label="Enable natural sort"
        checked={natural}
        change={
          /** Toggles the original natural-number behavior. @param checked - New value. @returns Nothing. */
          (checked) => {
            model.SetNatural(checked);
            update();
          }
        }
      />
      <fieldset disabled={!natural} className="ml-6 space-y-1">
        {[
          [ScSortNumberBehavior.DOUBLE, "Recognize decimal separator"],
          [ScSortNumberBehavior.INTEGER, "Decimal separator as regular character"],
        ].map(
          /** Displays a source numeric comparison mode. @param entry - Mode identity and label. @returns Radio button. */
          ([mode, label]) => (
            <label key={mode} className="flex items-center gap-2">
              <input
                type="radio"
                name="sort-number-mode"
                checked={model.naturalMode === mode}
                onChange={
                  /** Uses the chosen numeric interpretation. @returns Nothing. */
                  () => {
                    model.SetNaturalMode(Number(mode));
                    update();
                  }
                }
              />
              {label}
            </label>
          ),
        )}
      </fieldset>
      <SortCheck
        label={"Include boundary " + boundary + " containing only comments"}
        checked={extras.mbCellNotes}
        change={
          /** Updates comment-only boundary support. @param checked - New value. @returns Nothing. */ (
            checked,
          ) => {
            model.SetExtra("mbCellNotes", checked);
            update();
          }
        }
      />
      <SortCheck
        label={"Include boundary " + boundary + " containing only images"}
        checked={extras.mbCellDrawObjects}
        change={
          /** Retains the original image inclusion option. @param checked - New value. @returns Nothing. */ (
            checked,
          ) => {
            model.SetExtra("mbCellDrawObjects", checked);
            update();
          }
        }
      />
      <SortCheck
        label="Copy sort results to:"
        checked={!data.bInplace}
        change={
          /** Toggles copy destination mode. @param checked - New value. @returns Nothing. */ (
            checked,
          ) => {
            model.SetOption("bInplace", !checked);
            update();
          }
        }
      />
      <div className="grid sm:grid-cols-2 gap-2">
        <select
          aria-label="Named destination"
          className={fieldStyle}
          disabled={data.bInplace}
          value={
            model.destinations.some(
              /** Finds the matched named destination. @param item - Named area. @returns Match. */ (
                item,
              ) => item.address === model.destination,
            )
              ? model.destination
              : ""
          }
          onChange={
            /** Copies the original named cell address. @param event - Selected named area. @returns Nothing. */ (
              event,
            ) => {
              model.SetDestination(event.currentTarget.value);
              update();
            }
          }
        >
          <option value="">- undefined -</option>
          {model.destinations.map(
            /** Shows a named area. @param item - Native named definition. @param index - Option position. @returns Destination option. */ (
              item,
              index,
            ) => (
              <option key={index} value={item.address}>
                {item.name}
              </option>
            ),
          )}
        </select>
        <input
          ref={destination}
          aria-label="Destination"
          aria-invalid={error}
          className={fieldStyle}
          disabled={data.bInplace}
          value={model.destination}
          onChange={
            /** Retains the entered worksheet address. @param event - Input change. @returns Nothing. */ (
              event,
            ) => {
              model.SetDestination(event.currentTarget.value);
              update();
            }
          }
        />
      </div>
      {error && (
        <p role="alert" className="text-sm text-red-700">
          Invalid sheet reference.
        </p>
      )}
      <SortCheck
        label="Custom sort order"
        checked={data.bUserDef}
        change={
          /** Toggles user-list comparison. @param checked - New value. @returns Nothing. */ (
            checked,
          ) => {
            model.SetOption("bUserDef", checked);
            update();
          }
        }
      />
      <select
        ref={list}
        aria-label="Custom sort list"
        className={fieldStyle}
        disabled={!data.bUserDef}
        value={data.nUserIndex}
        onChange={
          /** Selects the native user-list index. @param event - Selected list. @returns Nothing. */ (
            event,
          ) => {
            model.SetOption("nUserIndex", Number(event.currentTarget.value));
            update();
          }
        }
      >
        {model.lists.map(
          /** Shows an original custom list. @param list - List contents. @param index - Native index. @returns List option. */ (
            list,
            index,
          ) => (
            <option key={index} value={index}>
              {list}
            </option>
          ),
        )}
      </select>
      <div className="grid sm:grid-cols-2 gap-2">
        <label>
          Locale
          <select
            className={fieldStyle}
            value={model.GetLanguage()}
            onChange={
              /** Selects a native language and its collation choices. @param event - Language selection. @returns Nothing. */ (
                event,
              ) => {
                model.SetLanguage(Number(event.currentTarget.value));
                update();
              }
            }
          >
            <option value={LANGUAGE_SYSTEM}>Default</option>
            {model.GetLanguages().map(
              /** Shows an available locale. @param entry - Language identity and caption. @returns Locale option. */ ([
                id,
                caption,
              ]) => (
                <option key={id} value={id}>
                  {caption}
                </option>
              ),
            )}
          </select>
        </label>
        <label>
          Options
          <select
            className={fieldStyle}
            disabled={algorithms.length < 2}
            value={data.aCollatorAlgorithm || algorithms[0]?.[0] || ""}
            onChange={
              /** Retains source collation algorithm. @param event - Algorithm selection. @returns Nothing. */ (
                event,
              ) => {
                model.SetOption("aCollatorAlgorithm", event.currentTarget.value);
                update();
              }
            }
          >
            {algorithms.map(
              /** Shows a locale algorithm. @param entry - Source id and caption. @returns Algorithm option. */ ([
                algorithm,
                label,
              ]) => (
                <option key={algorithm} value={algorithm}>
                  {label}
                </option>
              ),
            )}
          </select>
        </label>
      </div>
    </fieldset>
  );
}

/** Shows one native toggle with its original caption. @param props - Checked value and source change callback. @returns Checkbox field. */
function SortCheck({
  label,
  checked,
  change,
}: {
  readonly label: string;
  readonly checked: boolean;
  readonly change: (checked: boolean) => void;
}): React.JSX.Element {
  return (
    <label className="flex items-center gap-2">
      <input
        type="checkbox"
        checked={checked}
        onChange={
          /** Stores the checkbox value. @param event - Checkbox event. @returns Nothing. */ (
            event,
          ) => change(event.currentTarget.checked)
        }
      />
      {label}
    </label>
  );
}
