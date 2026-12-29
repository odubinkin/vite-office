/** @fileoverview Browser widgets for validationdialog.ui and its three native pages. */
import { useDialogTabs } from "../../../../vcl/browser/tab-control";
import { useImperativeHandle, useLayoutEffect, useRef, useState, type Ref } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { DialogHeader } from "../../../../framework/browser/presentation/DialogHeader";
import { ScRange, type ScAddress } from "../../../inc/address";
import { ScConditionMode } from "../../../source/core/data/conditio.entry";
import { ScValidationMode, ScValidErrorStyle } from "../../../source/core/data/validat";
import type {
  ScValidationDlg as Model,
  ScValidationDraft,
} from "../../../source/ui/dbgui/validate";
import { FormatNameReference } from "../../../source/ui/namedlg/namedefdlg";
import type { ScPrintReferenceInput } from "../ScPrintAreasDlg";

const allowModes = [
  [ScValidationMode.Any, "All values"],
  [ScValidationMode.Whole, "Integer"],
  [ScValidationMode.Decimal, "Decimal"],
  [ScValidationMode.Date, "Date"],
  [ScValidationMode.Time, "Time"],
  [ScValidationMode.List, "Cell range"],
  ["literal-list", "List"],
  [ScValidationMode.TextLength, "Text length"],
  [ScValidationMode.Custom, "Custom"],
] as const;

const comparisons = [
  [ScConditionMode.Equal, "equal"],
  [ScConditionMode.Less, "less than"],
  [ScConditionMode.Greater, "greater than"],
  [ScConditionMode.EqLess, "less than or equal"],
  [ScConditionMode.EqGreater, "greater than or equal"],
  [ScConditionMode.NotEqual, "not equal"],
  [ScConditionMode.Between, "valid range"],
  [ScConditionMode.NotBetween, "invalid range"],
] as const;

const pages = ["Criteria", "Input Help", "Error Alert"] as const;
const actions = ["Stop", "Warning", "Information", "Macro", "Reject silently"] as const;
const fieldStyle =
  "block w-full rounded border border-slate-300 bg-white px-2 py-1 disabled:bg-slate-100 disabled:text-slate-500";

/** Active native request and grid reference picker ports. */
interface ValidationDialogProps {
  readonly model: Model;
  readonly referenceInput: Ref<ScPrintReferenceInput>;
  readonly onReference: (range: ScRange | undefined) => void;
  readonly onCancel: () => void;
  readonly onSubmit: (result: ScValidationDraft) => void;
}

/** Hosts the native tab order, validation attributes, and Criteria range picker. @param props - Active dialog and reference ports. @returns Validity dialog. */
export function ScValidationDlg({
  model,
  referenceInput,
  onReference,
  onCancel,
  onSubmit,
}: ValidationDialogProps): React.JSX.Element {
  const [draft, setDraft] = useState(model.initial);
  const {
    activeTab: page,
    setActiveTab: setPage,
    list,
    panel,
    onKeyDownCapture,
  } = useDialogTabs<(typeof pages)[number]>(pages[0]);
  const [visitedError, setVisitedError] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const firstInput = useRef<HTMLInputElement>(null);
  const allowInput = useRef<HTMLSelectElement>(null);
  const gesture = useRef<
    | {
        readonly anchor: ScAddress;
        readonly kind: Parameters<ScPrintReferenceInput["Start"]>[1];
      }
    | undefined
  >(undefined);
  const cellRange = draft.allow === ScValidationMode.List;
  const literal = draft.allow === "literal-list";
  const custom = draft.allow === ScValidationMode.Custom;
  const listMode = cellRange || literal;
  const enabled = draft.allow !== ScValidationMode.Any;
  const between =
    draft.operation === ScConditionMode.Between || draft.operation === ScConditionMode.NotBetween;
  const operandLabel = cellRange
    ? "Source"
    : custom
      ? "Formula"
      : draft.operation === ScConditionMode.Equal || draft.operation === ScConditionMode.NotEqual
        ? "Value"
        : draft.operation === ScConditionMode.Less || draft.operation === ScConditionMode.EqLess
          ? "Maximum"
          : "Minimum";

  useLayoutEffect(
    /** Focuses the original Criteria Allow control. @returns Nothing. */ () =>
      allowInput.current?.focus(),
    [],
  );

  /** Changes one native dialog item without losing the values of hidden controls. @param field - Draft key. @param value - Next value. @returns Nothing. */
  function update<K extends keyof ScValidationDraft>(field: K, value: ScValidationDraft[K]): void {
    setDraft(
      /** Updates the current draft. @param previous - Current dialog fields. @returns Updated draft. */ (
        previous,
      ) => ({ ...previous, [field]: value }),
    );
  }

  /** Selects a page and instantiates the native default for a new Error Alert page. @param next - Native page. @returns Nothing. */
  function changePage(next: (typeof pages)[number]): void {
    if (next === "Error Alert" && !visitedError) {
      if (!model.hasRule) update("showError", true);
      setVisitedError(true);
    }
    onReference(undefined);
    setPage(next);
  }

  /** Updates the source field to the contiguous absolute reference selected on the sheet. @param end - Ending cell. @returns Nothing. */
  function pick(end: ScAddress): void {
    const state = gesture.current;
    if (!state) return;
    const useRows = state.kind === "row" || state.kind === "all";
    const useColumns = state.kind === "column" || state.kind === "all";
    const range = new ScRange(
      useRows ? 0 : state.anchor.Col(),
      useColumns ? 0 : state.anchor.Row(),
      state.anchor.Tab(),
      useRows ? model.document.MaxCol() : end.Col(),
      useColumns ? model.document.MaxRow() : end.Row(),
      end.Tab(),
    );
    range.PutInOrder();
    update("first", FormatNameReference(model.document, range));
    onReference(range);
  }

  useImperativeHandle(
    referenceInput,
    /** Connects sheet pointer tracking with the native Source field. @returns Reference owner. */ () => ({
      /** Starts tracking only for a picked Source field. @param anchor - Starting cell. @param kind - Grid surface. @returns Nothing. */
      Start(anchor, kind) {
        if (
          page !== "Criteria" ||
          !cellRange ||
          (!collapsed && firstInput.current?.ownerDocument.activeElement !== firstInput.current)
        )
          return;
        gesture.current = { anchor, kind };
        pick(anchor);
      },
      Move: pick,
      /** Finishes tracking and restores the Criteria field. @returns Nothing. */
      End() {
        if (!gesture.current) return;
        gesture.current = undefined;
        firstInput.current?.focus({ preventScroll: true });
      },
    }),
  );

  /** Resets only the active source tab. @returns Nothing. */
  function reset(): void {
    onReference(undefined);
    if (page === "Criteria") {
      const {
        allow,
        operation,
        first,
        second,
        list,
        ignoreBlank,
        caseSensitive,
        showList,
        sortList,
      } = model.initial;
      setDraft({
        ...draft,
        allow,
        operation,
        first,
        second,
        list,
        ignoreBlank,
        caseSensitive,
        showList,
        sortList,
      });
    } else if (page === "Input Help") {
      const { showHelp, helpTitle, helpText } = model.initial;
      setDraft({ ...draft, showHelp, helpTitle, helpText });
    } else {
      const { showError, errorTitle, errorText, errorStyle } = model.initial;
      setDraft({
        ...draft,
        showError: model.hasRule ? showError : true,
        errorTitle,
        errorText,
        errorStyle,
      });
    }
  }

  const silent = draft.errorStyle === ScValidErrorStyle.None;
  const macro = draft.errorStyle === ScValidErrorStyle.Macro;
  return (
    <form
      role="dialog"
      aria-label="Validity"
      className="office-dialog-panel fixed right-4 top-24 z-[60] w-[30rem]"
      onSubmit={
        /** Returns accepted criteria and message values. @param event - Form event. @returns Nothing. */ (
          event,
        ) => {
          event.preventDefault();
          if (!collapsed) onSubmit(draft);
        }
      }
      onKeyDownCapture={onKeyDownCapture}
      onKeyDown={
        /** Ends a picker or dismisses the dialog. @param event - Keyboard event. @returns Nothing. */ (
          event,
        ) => {
          if (event.key !== "Escape") return;
          event.stopPropagation();
          if (collapsed) setCollapsed(false);
          else onCancel();
        }
      }
    >
      {!collapsed && <DialogHeader title="Validity" onClose={onCancel} />}
      {!collapsed && (
        <div
          role="tablist"
          ref={list}
          aria-label="Validity pages"
          className="flex shrink-0 gap-2 overflow-x-auto whitespace-nowrap border-b border-slate-200 px-5"
        >
          {pages.map(
            /** Renders a native validation tab. @param name - Page caption. @returns Tab control. */ (
              name,
            ) => (
              <button
                key={name}
                type="button"
                role="tab"
                tabIndex={page === name ? 0 : -1}
                aria-selected={page === name}
                className="border-b-2 border-transparent px-2 py-1 aria-selected:border-indigo-500 aria-selected:font-semibold"
                onClick={/** Activates this native tab. @returns Nothing. */ () => changePage(name)}
              >
                {name}
              </button>
            ),
          )}
        </div>
      )}
      <div ref={panel} className="office-dialog-body space-y-3">
        {page === "Criteria" && (
          <div role="tabpanel" aria-label="Criteria" className="space-y-2">
            {!collapsed && (
              <>
                <label className="block">
                  Allow
                  <select
                    ref={allowInput}
                    className={fieldStyle}
                    value={draft.allow}
                    onChange={
                      /** Applies the selected Criteria mode. @param event - Select event. @returns Nothing. */ (
                        event,
                      ) =>
                        update(
                          "allow",
                          event.currentTarget.value === "literal-list"
                            ? "literal-list"
                            : (Number(event.currentTarget.value) as ScValidationMode),
                        )
                    }
                  >
                    {allowModes.map(
                      /** Emits a native Criteria option. @param item - Original value and name. @returns Option. */ ([
                        value,
                        label,
                      ]) => (
                        <option key={value} value={value}>
                          {label}
                        </option>
                      ),
                    )}
                  </select>
                </label>
                <label className="flex gap-2">
                  <input
                    type="checkbox"
                    checked={draft.ignoreBlank}
                    disabled={!enabled}
                    onChange={
                      /** Updates the original blank setting. @param event - Check event. @returns Nothing. */ (
                        event,
                      ) => update("ignoreBlank", event.currentTarget.checked)
                    }
                  />
                  Allow empty cells
                </label>
                {(listMode || custom) && (
                  <label className="flex gap-2">
                    <input
                      type="checkbox"
                      checked={draft.caseSensitive}
                      onChange={
                        /** Updates comparison case sensitivity. @param event - Check event. @returns Nothing. */ (
                          event,
                        ) => update("caseSensitive", event.currentTarget.checked)
                      }
                    />
                    Case sensitive
                  </label>
                )}
                {listMode && (
                  <>
                    <label className="flex gap-2">
                      <input
                        type="checkbox"
                        checked={draft.showList}
                        onChange={
                          /** Updates list visibility. @param event - Check event. @returns Nothing. */ (
                            event,
                          ) => update("showList", event.currentTarget.checked)
                        }
                      />
                      Show selection list
                    </label>
                    <label className="flex gap-2">
                      <input
                        type="checkbox"
                        checked={draft.sortList}
                        disabled={!draft.showList}
                        onChange={
                          /** Updates the native sort setting. @param event - Check event. @returns Nothing. */ (
                            event,
                          ) => update("sortList", event.currentTarget.checked)
                        }
                      />
                      Sort entries ascending
                    </label>
                  </>
                )}
                {!listMode && !custom && (
                  <label className="block">
                    Data
                    <select
                      className={fieldStyle}
                      value={
                        draft.operation === ScConditionMode.Direct
                          ? ScConditionMode.Equal
                          : draft.operation
                      }
                      disabled={!enabled}
                      onChange={
                        /** Sets the original comparison operator. @param event - Select event. @returns Nothing. */ (
                          event,
                        ) =>
                          update("operation", Number(event.currentTarget.value) as ScConditionMode)
                      }
                    >
                      {comparisons.map(
                        /** Emits a native comparison choice. @param item - Operator and caption. @returns Option. */ ([
                          value,
                          label,
                        ]) => (
                          <option key={value} value={value}>
                            {label}
                          </option>
                        ),
                      )}
                    </select>
                  </label>
                )}
              </>
            )}
            {literal ? (
              <label className="block">
                Entries
                <textarea
                  className={fieldStyle}
                  rows={6}
                  value={draft.list}
                  onChange={
                    /** Stores the explicit list editor text. @param event - Input event. @returns Nothing. */ (
                      event,
                    ) => update("list", event.currentTarget.value)
                  }
                />
              </label>
            ) : (
              <div className="flex items-end gap-1">
                <label className="block grow">
                  {operandLabel}
                  <input
                    ref={firstInput}
                    className={fieldStyle}
                    value={draft.first}
                    disabled={!enabled}
                    onChange={
                      /** Stores the first operand. @param event - Input event. @returns Nothing. */ (
                        event,
                      ) => {
                        update("first", event.currentTarget.value);
                        onReference(undefined);
                      }
                    }
                  />
                </label>
                {cellRange && (
                  <button
                    type="button"
                    aria-label={collapsed ? "Expand dialog" : "Select source range"}
                    className="rounded border border-slate-300 px-2 py-1"
                    onClick={
                      /** Toggles the source picker and preserves grid reference ownership. @returns Nothing. */ () => {
                        setCollapsed(!collapsed);
                        firstInput.current?.focus();
                      }
                    }
                  >
                    {collapsed ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
                  </button>
                )}
              </div>
            )}
            {cellRange && !collapsed && (
              <p className="text-xs text-slate-600">
                A valid source can only consist of a contiguous selection of rows and columns, or a
                formula that results in an area or array.
              </p>
            )}
            {!listMode && !custom && between && (
              <label className="block">
                Maximum
                <input
                  className={fieldStyle}
                  value={draft.second}
                  disabled={!enabled}
                  onChange={
                    /** Stores the second operand. @param event - Input event. @returns Nothing. */ (
                      event,
                    ) => update("second", event.currentTarget.value)
                  }
                />
              </label>
            )}
          </div>
        )}
        {page === "Input Help" && (
          <div role="tabpanel" aria-label="Input Help" className="space-y-2">
            <label className="flex gap-2">
              <input
                type="checkbox"
                checked={draft.showHelp}
                onChange={
                  /** Enables display of the input help. @param event - Check event. @returns Nothing. */ (
                    event,
                  ) => update("showHelp", event.currentTarget.checked)
                }
              />
              Show input help when cell is selected
            </label>
            <fieldset disabled={!draft.showHelp} className="space-y-2">
              <legend>Contents</legend>
              <label className="block">
                Title
                <input
                  className={fieldStyle}
                  value={draft.helpTitle}
                  onChange={
                    /** Stores the input help title. @param event - Input event. @returns Nothing. */ (
                      event,
                    ) => update("helpTitle", event.currentTarget.value)
                  }
                />
              </label>
              <label className="block">
                Input help
                <textarea
                  className={fieldStyle}
                  rows={5}
                  value={draft.helpText}
                  onChange={
                    /** Stores the input help body. @param event - Input event. @returns Nothing. */ (
                      event,
                    ) => update("helpText", event.currentTarget.value)
                  }
                />
              </label>
            </fieldset>
          </div>
        )}
        {page === "Error Alert" && (
          <div role="tabpanel" aria-label="Error Alert" className="space-y-2">
            <label className="flex gap-2">
              <input
                type="checkbox"
                checked={draft.showError}
                onChange={
                  /** Enables the saved alert. @param event - Check event. @returns Nothing. */ (
                    event,
                  ) => update("showError", event.currentTarget.checked)
                }
              />
              Handle invalid values
            </label>
            <fieldset disabled={!draft.showError} className="space-y-2">
              <label className="block">
                Action
                <select
                  className={fieldStyle}
                  value={draft.errorStyle}
                  onChange={
                    /** Chooses the native alert mode. @param event - Select event. @returns Nothing. */ (
                      event,
                    ) =>
                      update("errorStyle", Number(event.currentTarget.value) as ScValidErrorStyle)
                  }
                >
                  {actions.map(
                    /** Emits a native error action. @param action - Caption. @param index - Native mode. @returns Option. */ (
                      action,
                      index,
                    ) => (
                      <option key={action} value={index}>
                        {action}
                      </option>
                    ),
                  )}
                </select>
              </label>
              <label className="block">
                Title
                <input
                  className={fieldStyle}
                  value={draft.errorTitle}
                  disabled={silent}
                  onChange={
                    /** Stores the error title or macro reference. @param event - Input event. @returns Nothing. */ (
                      event,
                    ) => update("errorTitle", event.currentTarget.value)
                  }
                />
              </label>
              {macro && (
                <button
                  type="button"
                  disabled
                  className="rounded border border-slate-300 px-2 py-1 text-slate-500"
                >
                  Browse…
                </button>
              )}
              <label className="block">
                Error message
                <textarea
                  className={fieldStyle}
                  rows={5}
                  value={draft.errorText}
                  disabled={silent || macro}
                  onChange={
                    /** Stores the message for invalid input. @param event - Input event. @returns Nothing. */ (
                      event,
                    ) => update("errorText", event.currentTarget.value)
                  }
                />
              </label>
            </fieldset>
          </div>
        )}
      </div>
      {!collapsed && (
        <footer className="office-dialog-actions">
          <button type="button" onClick={reset}>
            Reset
          </button>
          <button type="submit" className="office-dialog-primary">
            OK
          </button>
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
        </footer>
      )}
    </form>
  );
}
