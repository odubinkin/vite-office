/** @fileoverview Browser tabs for the original Calc Subtotals dialog and delete question. */
import { useDialogTabs } from "../../../../vcl/browser/tab-control";
import { useLayoutEffect, useReducer, useState } from "react";
import { DialogHeader } from "../../../../framework/browser/presentation/DialogHeader";
import type { ScSubTotalFunc } from "../../../inc/global";
import type { ScSubTotalDlg } from "../../../source/ui/dbgui/subtdlg";
import {
  type ScTpSubTotalGroup,
  type ScTpSubTotalOptions,
  type SubTotalOption,
  subtotalFunctions,
} from "../../../source/ui/dbgui/tpsubt";
import type { CalcSubTotalsWorkflow } from "../../workflows/calc-subtotals-workflow";
import { useCalcDialog } from "../use-calc-dialog";

const pages = ["1st Group", "2nd Group", "3rd Group", "Options"] as const;

/** Shows the pending Subtotals dialog or the original delete confirmation. @param props - Native subtotal request owner. @returns Active modal. */
export function ScSubTotalDialogHost({
  workflow,
}: {
  readonly workflow: CalcSubTotalsWorkflow;
}): React.JSX.Element | null {
  const active = useCalcDialog(workflow.dialogs);
  if (!active) return null;
  const { id, request } = active;
  /** Cancels the active source dialog. @returns Nothing. */
  function cancel(): void {
    workflow.dialogs.Cancel(id);
  }

  if (request.kind === "confirm") {
    return (
      <div
        role="alertdialog"
        aria-label="Delete data?"
        aria-modal="true"
        data-office-modal="true"
        className="office-dialog-panel fixed left-1/2 top-1/2 z-[60] w-[24rem] -translate-x-1/2 -translate-y-1/2"
        onKeyDown={
          /** Treats Escape as the original negative response. @param event - Keyboard event. @returns Nothing. */
          (event) => {
            if (event.key !== "Escape") return;
            event.stopPropagation();
            event.preventDefault();
            cancel();
          }
        }
      >
        <DialogHeader title="Calc" onClose={cancel} />
        <p className="px-6 py-4">Delete data?</p>
        <div className="office-dialog-actions">
          <button type="button" className="office-dialog-secondary" onClick={cancel}>
            No
          </button>
          <button
            type="button"
            className="office-dialog-primary"
            autoFocus
            onClick={
              /** Accepts the original data removal. @returns Nothing. */ () =>
                workflow.dialogs.Complete(id, true)
            }
          >
            Yes
          </button>
        </div>
      </div>
    );
  }

  return <SubTotalDialog key={id} model={request.model} {...{ workflow, id, cancel }} />;
}

/** Original Subtotals tabs bound to the current native request. */
interface DialogProps {
  readonly workflow: CalcSubTotalsWorkflow;
  readonly id: number;
  readonly model: ScSubTotalDlg;
  readonly cancel: () => void;
}

/** Displays original grouping pages, Options and their shared dialog actions. @param props - Current native tab dialog. @returns Subtotals dialog. */
function SubTotalDialog({ workflow, id, model, cancel }: DialogProps): React.JSX.Element {
  const {
    activeTab: active,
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
  const page = pages.indexOf(active);
  const [visitedOptions, visitOptions] = useState(false);
  const [, refresh] = useReducer(
    /** Repaints the changed native page. @param revision - Last revision. @returns Updated revision. */ (
      revision: number,
    ) => revision + 1,
    0,
  );
  const group = model.groups[page];

  /** Stores the old Options page and activates the requested native tab. @param next - Page index. @returns Nothing. */
  function changePage(next: number): void {
    if (next === page) return;
    if (!group) model.options.FillItemSet();
    if (next === model.groups.length) visitOptions(true);
    const name = pages[next];
    if (name) setPage(name);
  }

  return (
    <form
      role="dialog"
      aria-modal="true"
      aria-label="Subtotals"
      data-office-modal="true"
      className="office-dialog-panel fixed left-1/2 top-1/2 z-[60] w-[36rem] max-w-[calc(100vw-2rem)] -translate-x-1/2 -translate-y-1/2"
      onSubmit={
        /** Applies the original tab values. @param event - Submit event. @returns Nothing. */
        (event) => {
          event.preventDefault();
          workflow.dialogs.Complete(id, model.GetOutputItem(visitedOptions));
        }
      }
      onKeyDownCapture={onKeyDownCapture}
      onKeyDown={
        /** Dismisses the active source modal. @param event - Browser key. @returns Nothing. */
        (event) => {
          if (event.key !== "Escape") return;
          event.preventDefault();
          event.stopPropagation();
          cancel();
        }
      }
    >
      <DialogHeader title="Subtotals" onClose={cancel} />
      <div
        role="tablist"
        ref={list}
        aria-label="Subtotals pages"
        className="flex shrink-0 gap-2 overflow-x-auto whitespace-nowrap border-b border-slate-200 px-5"
      >
        {pages.map(
          /** Renders an original Subtotals page selector. @param name - Native caption. @param index - Tab position. @returns Tab button. */
          (name, index) => (
            <button
              key={name}
              type="button"
              role="tab"
              tabIndex={page === index ? 0 : -1}
              aria-selected={page === index}
              className="border-b-2 border-transparent px-2 py-1 aria-selected:border-indigo-500 aria-selected:font-semibold"
              onClick={/** Activates the native tab. @returns Nothing. */ () => changePage(index)}
            >
              {name}
            </button>
          ),
        )}
      </div>
      <div
        role="tabpanel"
        ref={panel}
        aria-label={pages[page]}
        className="office-dialog-body overscroll-contain"
      >
        {group ? (
          <SubTotalGroupPage model={group} update={refresh} />
        ) : (
          <SubTotalOptionsPage model={model.options} update={refresh} />
        )}
      </div>
      <div className="office-dialog-actions">
        <button type="button" className="office-dialog-secondary mr-auto" disabled>
          Help
        </button>
        <button
          type="button"
          className="office-dialog-secondary"
          onClick={
            /** Resets the active original tab. @returns Nothing. */ () => {
              (group ?? model.options).Reset();
              refresh();
            }
          }
        >
          Reset
        </button>
        <button
          type="button"
          className="office-dialog-secondary"
          onClick={
            /** Requests the original Remove action. @returns Nothing. */ () =>
              workflow.dialogs.Complete(id, model.GetRemoveItem())
          }
        >
          Remove
        </button>
        <button type="submit" className="office-dialog-primary">
          OK
        </button>
        <button type="button" className="office-dialog-secondary" onClick={cancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

/** Renders the native Group by, subtotal column checklist and function list. @param props - Grouping page bindings. @returns Group controls. */
function SubTotalGroupPage({
  model,
  update,
}: {
  readonly model: ScTpSubTotalGroup;
  readonly update: () => void;
}): React.JSX.Element {
  const all = model.columns.every(
    /** Checks whether all subtotal calculation fields are checked. @param column - Original field. @returns Whether checked. */
    (column) => column.checked,
  );
  return (
    <div className="space-y-4">
      <label className="flex items-center gap-3">
        Group by:
        <select
          className="office-input flex-1"
          value={model.field ?? ""}
          onChange={
            /** Retains the original grouping choice. @param event - Selected group. @returns Nothing. */
            (event) => {
              const field = event.currentTarget.value;
              model.SetField(field === "" ? undefined : Number(field));
              update();
            }
          }
        >
          <option value="">- none -</option>
          {model.columns.map(
            /** Shows an original worksheet field. @param column - Field. @returns Option. */
            (column) => (
              <option key={column.index} value={column.index}>
                {column.label}
              </option>
            ),
          )}
        </select>
      </label>
      <div className="grid sm:grid-cols-2 gap-4">
        <fieldset className="space-y-2">
          <legend>Calculate subtotals for:</legend>
          <div className="h-[min(12rem,35dvh)] overflow-auto rounded border border-slate-200 p-1">
            {model.columns.map(
              /** Renders the original selectable checkbox row. @param column - Original calculation field. @returns Checklist row. */
              (column) => (
                <div key={column.index} className="flex items-center gap-2 px-1">
                  <input
                    type="checkbox"
                    aria-label={column.label}
                    checked={column.checked}
                    onChange={
                      /** Checks the result field and selects its function. @param event - Checkbox state. @returns Nothing. */ (
                        event,
                      ) => {
                        model.SetChecked(column, event.currentTarget.checked);
                        update();
                      }
                    }
                  />
                  <button
                    type="button"
                    aria-pressed={model.selected === column.index}
                    className="flex-1 rounded px-1 py-0.5 text-left aria-pressed:bg-slate-100"
                    onClick={
                      /** Chooses the field whose function is shown. @returns Nothing. */ () => {
                        model.SelectColumn(column.index);
                        update();
                      }
                    }
                  >
                    {column.label}
                  </button>
                </div>
              ),
            )}
          </div>
          <SubTotalCheck
            label="Select all columns"
            checked={all}
            change={
              /** Changes the whole native checklist. @param checked - Desired state. @returns Nothing. */ (
                checked,
              ) => {
                model.SetAll(checked);
                update();
              }
            }
          />
        </fieldset>
        <label className="space-y-2">
          <span>Use function:</span>
          <select
            className="office-input block h-[min(12rem,35dvh)] w-full"
            size={8}
            value={model.GetFunction()}
            onChange={
              /** Assigns the requested result function to the selected column. @param event - Native function option. @returns Nothing. */ (
                event,
              ) => {
                model.SetFunction(Number(event.currentTarget.value) as ScSubTotalFunc);
                update();
              }
            }
          >
            {subtotalFunctions.map(
              /** Shows a source function name. @param item - Function identifier and label. @returns Function option. */
              ([id, label]) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ),
            )}
          </select>
        </label>
      </div>
    </div>
  );
}

/** Presents original grouping and sort options. @param props - Native Options page. @returns Source option controls. */
function SubTotalOptionsPage({
  model,
  update,
}: {
  readonly model: ScTpSubTotalOptions;
  readonly update: () => void;
}): React.JSX.Element {
  const { data } = model;
  const choices = [
    ["bPagebreak", "Page break between groups"],
    ["bCaseSens", "Case sensitive"],
    ["bDoSort", "Pre-sort area according to groups"],
    ["bSummaryBelow", "Summary below data"],
    ["bIncludePattern", "Include formats"],
    ["bUserDef", "Custom sort order"],
  ] as const;

  /** Renders one original option checkbox. @param item - Source option and caption. @returns Toggle control. */
  function field([name, label]: readonly [SubTotalOption, string]): React.JSX.Element {
    return (
      <SubTotalCheck
        key={name}
        label={label}
        checked={data[name]}
        change={
          /** Stores the updated native checkbox. @param checked - Actual input state. @returns Nothing. */ (
            checked,
          ) => {
            model.SetOption(name, checked);
            update();
          }
        }
      />
    );
  }

  return (
    <div className="space-y-3">
      <fieldset className="space-y-2 rounded border border-slate-200 p-3">
        <legend className="px-1">Groups</legend>
        {choices.slice(0, 4).map(field)}
      </fieldset>
      <fieldset disabled={!data.bDoSort} className="space-y-2 rounded border border-slate-200 p-3">
        <legend className="px-1">Sort</legend>
        {[true, false].map(
          /** Binds one original ascending/descending option. @param ascending - Desired direction. @returns Native radio. */
          (ascending) => (
            <label key={String(ascending)} className="flex items-center gap-2">
              <input
                type="radio"
                name="subtotal-direction"
                checked={data.bAscending === ascending}
                onChange={
                  /** Stores the source sort order. @returns Nothing. */ () => {
                    model.SetOption("bAscending", ascending);
                    update();
                  }
                }
              />
              {ascending ? "Ascending" : "Descending"}
            </label>
          ),
        )}
        {choices.slice(4).map(field)}
        <select
          aria-label="Custom sort list"
          className="office-input w-full"
          value={data.nUserIndex}
          disabled={!data.bUserDef}
          onChange={
            /** Stores the original custom sort list index. @param event - List choice. @returns Nothing. */ (
              event,
            ) => {
              model.SetList(Number(event.currentTarget.value));
              update();
            }
          }
        >
          {model.lists.map(
            /** Displays an application list. @param label - List text. @param index - Original user list index. @returns Named option. */
            (label, index) => (
              <option key={index} value={index}>
                {label}
              </option>
            ),
          )}
        </select>
      </fieldset>
    </div>
  );
}

/** Presents one original Subtotals checkbox. @param props - Source label, value and handler. @returns Checkbox. */
function SubTotalCheck({
  label,
  checked,
  change,
}: {
  readonly label: string;
  readonly checked: boolean;
  readonly change: (value: boolean) => void;
}): React.JSX.Element {
  return (
    <label className="flex items-center gap-2">
      <input
        type="checkbox"
        checked={checked}
        onChange={
          /** Publishes the checkbox value. @param event - Native toggle. @returns Nothing. */ (
            event,
          ) => change(event.currentTarget.checked)
        }
      />
      {label}
    </label>
  );
}
