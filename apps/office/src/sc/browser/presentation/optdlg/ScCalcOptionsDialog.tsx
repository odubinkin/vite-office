/** @fileoverview Native HTML host for the Calc contribution to the Options tree. */
import { ScSortListsPage, ScSortListsPrompt, type SortListsPrompt } from "./ScSortListsPage";
import type { ScTpUserLists } from "../../../source/ui/optdlg/tpusrlst";
import { ScGeneralPage } from "./ScGeneralPage";
import type { ScTpLayoutOptions } from "../../../source/ui/optdlg/tplayout";
import { useLayoutEffect, useReducer, useRef, useState, type KeyboardEvent, type Ref } from "react";
import { ScWarningDlg } from "../ScWarningDlg";
import plus from "../../../../icon-themes/colibre_svg/res/plus.svg";
import minus from "../../../../icon-themes/colibre_svg/res/minus.svg";
import { DialogHeader } from "../../../../framework/browser/presentation/DialogHeader";
import { FormulaGrammar, type AddressConvention } from "../../../../formula/inc/grammar";
import { ScCalcConfig } from "../../../source/core/tool/calcconfig";
import { calcNullDates, type ScTpCalcOptions } from "../../../source/ui/optdlg/tpcalc";
import { calcFormulaSyntaxes, type ScTpFormulaOptions } from "../../../source/ui/optdlg/tpformula";

import { ViewOption } from "../../../inc/viewopti";
import {
  viewDisplayOptions,
  viewGridModes,
  viewWindowOptions,
  type ScTpContentOptions,
} from "../../../source/ui/optdlg/tpview";

const buttonClass = "rounded border border-slate-300 px-3 py-1";
const inputClass = "max-w-full rounded border border-slate-300 px-2 py-1";
const groupClass = "min-w-0 space-y-2 rounded border border-slate-200 px-3 pb-3";
const criteria = [
  ["wildcards", "Enable wildcards in formulas"],
  ["regexp", "Enable regular expressions in formulas"],
  ["literal", "No wildcards or regular expressions in formulas"],
] as const;
/** Pages contributed by Calc to the Options tree. */
const pages = ["General", "View", "Calculate", "Formula", "Sort Lists"] as const;
/** Name of a connected Calc options page. */
type Page = (typeof pages)[number];

// Like OfaTreeOptionsDialog::pLastPageSaver, retain only the active leaf for
// this application session. Each opening still receives fresh page drafts.
let lastPage: Page = pages[0];

/** Options request with drafts and native modal responses. */
interface Props {
  readonly layout: ScTpLayoutOptions;
  readonly view: ScTpContentOptions;
  readonly calculate: ScTpCalcOptions;
  readonly formula: ScTpFormulaOptions;
  readonly sortLists: ScTpUserLists;
  readonly onCancel: () => void;
  readonly onAccept: () => void;
}

/** Shows the source Calc tree, page reset, and standard modal responses. @param props - Draft pages and responses. @returns Options dialog. */
export function ScCalcOptionsDialog({
  layout,
  view,
  calculate,
  formula,
  sortLists,
  onCancel,
  onAccept,
}: Props): React.JSX.Element {
  const [page, setPage] = useState<Page>(lastPage);
  const [error, setError] = useState("");
  const minimumChange = useRef<HTMLInputElement>(null);
  const correcting = useRef(false);
  useLayoutEffect(
    /** Return focus after the warning releases the inert parent. @returns Nothing. */ () => {
      if (error || !correcting.current) return;
      correcting.current = false;
      const field = minimumChange.current;
      if (field?.disabled)
        field
          .closest("fieldset")
          ?.querySelector<HTMLInputElement>('input[type="checkbox"]')
          ?.focus();
      else field?.focus();
    },
    [error],
  );
  const [details, setDetails] = useState(false);
  const [sortPrompt, setSortPrompt] = useState<SortListsPrompt>();
  const [expanded, setExpanded] = useState(true);
  const [category, setCategory] = useState(false);
  const tree = useRef<HTMLDivElement>(null);
  const cursor = category ? 0 : pages.indexOf(page) + 1;
  const [, refresh] = useReducer(
    /** Advances the revision to refresh the native options view. @param value - Previous revision. @returns New render revision. */ (
      value: number,
    ) => value + 1,
    0,
  );
  const title = "Options";

  /** Keeps the Calculate page visible on an invalid increment. @returns Whether to proceed. */
  function validate(): boolean {
    if (page !== "Calculate") return true;
    const next = calculate.Validate();
    setError(next);
    if (next) {
      setCategory(false);
      setPage("Calculate");
      setExpanded(true);
    }
    return !next;
  }

  /** Selecting a category keeps the current page open. Only a page change deactivates its draft. @param index - Visible row, starting with the category. @returns Nothing. */
  function selectRow(index: number): void {
    const rows = tree.current?.querySelectorAll<HTMLButtonElement>('[role="treeitem"]');
    if (!rows?.[index]) return;
    const next = pages[index - 1];
    if (next && next !== page) {
      if (!validate()) return;
      if (page === "Sort Lists") sortLists.ApplyDraft();
      lastPage = next;
      setPage(next);
    }
    setCategory(index === 0);
    rows[index].focus();
  }

  /** Follows SvImpLBox travel in this single, fully visible category. @param event - Tree key. @returns Nothing. */
  function navigate(event: KeyboardEvent<HTMLDivElement>): void {
    if (event.nativeEvent.isComposing || event.altKey || event.metaKey || event.ctrlKey) return;
    switch (event.key) {
      case "ArrowUp":
        selectRow(cursor - 1);
        break;
      case "ArrowDown":
        selectRow(cursor + 1);
        break;
      case "Home":
      case "PageUp":
        selectRow(0);
        break;
      case "End":
      case "PageDown":
        selectRow(expanded ? pages.length : 0);
        break;
      case "ArrowLeft":
        if (category) setExpanded(false);
        else selectRow(0);
        break;
      case "ArrowRight":
      case "+":
        if (category) setExpanded(true);
        break;
      case "-":
        if (category) setExpanded(false);
        break;
      default:
        return;
    }
    event.preventDefault();
    event.stopPropagation();
  }

  return (
    <div data-office-modal="true" className="fixed inset-0 z-[60]">
      <form
        role="dialog"
        aria-label={title}
        aria-modal={!details && !sortPrompt && !error}
        inert={details || Boolean(sortPrompt || error)}
        className="office-dialog-panel w-[52rem]"
        noValidate
        onKeyDown={
          /** Closes the active dialog. @param event - Browser event. @returns Nothing. */ (
            event,
          ) => {
            if (event.key === "Escape") {
              event.stopPropagation();
              onCancel();
            }
          }
        }
        onSubmit={
          /** Submits the current selection. @param event - Browser event. @returns Nothing. */ (
            event,
          ) => {
            event.preventDefault();
            if (validate()) onAccept();
          }
        }
      >
        <DialogHeader title={`${title} - LibreOffice Calc - ${page}`} onClose={onCancel} />
        <div className="office-dialog-body grid grid-cols-1 items-start gap-3 sm:grid-cols-[10rem_minmax(0,1fr)]">
          <div
            ref={tree}
            role="tree"
            aria-label="Options categories"
            onKeyDown={navigate}
            className="rounded border border-slate-200 p-2"
          >
            <button
              type="button"
              role="treeitem"
              aria-level={1}
              aria-expanded={expanded}
              aria-selected={category}
              tabIndex={category ? 0 : -1}
              className="flex w-full items-center gap-1 rounded px-1 text-left font-medium aria-selected:bg-slate-100"
              onClick={
                /** A single click on the node image toggles the branch. @param event - Row activation. @returns Nothing. */ (
                  event,
                ) => {
                  selectRow(0);
                  if (event.target instanceof HTMLImageElement && event.detail < 2)
                    setExpanded(!expanded);
                }
              }
              onDoubleClick={
                /** Double clicking the category caption operates its branch. @param event - Row double click. @returns Nothing. */ (
                  event,
                ) => {
                  if (!(event.target instanceof HTMLImageElement)) setExpanded(!expanded);
                }
              }
            >
              <img
                src={expanded ? minus : plus}
                alt=""
                width={11}
                height={11}
                className="shrink-0"
              />
              LibreOffice Calc
            </button>
            {expanded &&
              pages.map(
                /** Renders a page in the Calc options tree. @param name - Page caption. @param index - Page position. @returns Tree item. */
                (name, index) => (
                  <button
                    key={name}
                    type="button"
                    role="treeitem"
                    aria-level={2}
                    aria-selected={cursor === index + 1}
                    autoFocus={cursor === index + 1}
                    tabIndex={cursor === index + 1 ? 0 : -1}
                    className="mt-1 block w-full rounded pl-4 pr-1 text-left aria-selected:bg-slate-100"
                    onClick={
                      /** Selects the requested page. @returns Nothing. */
                      () => selectRow(index + 1)
                    }
                  >
                    {name}
                  </button>
                ),
              )}
          </div>
          <div className="min-w-0 space-y-2">
            {page === "General" ? (
              <ScGeneralPage model={layout} refresh={refresh} />
            ) : page === "View" ? (
              <ViewPage model={view} refresh={refresh} />
            ) : page === "Calculate" ? (
              <CalculatePage model={calculate} refresh={refresh} minimumChange={minimumChange} />
            ) : page === "Sort Lists" ? (
              <ScSortListsPage model={sortLists} refresh={refresh} setPrompt={setSortPrompt} />
            ) : (
              <>
                <fieldset className={groupClass}>
                  <legend className="font-medium">Formula Options</legend>
                  <label className="block">
                    Formula syntax:{" "}
                    <select
                      value={formula.syntax}
                      className={inputClass}
                      onChange={
                        /** Applies a change from the `formula.syntax` control. @param event - Browser event. @returns Nothing. */ (
                          event,
                        ) => {
                          formula.SetSyntax(Number(event.target.value));
                          refresh();
                        }
                      }
                    >
                      {calcFormulaSyntaxes.map(
                        /** Renders the `index` option for the source entry. @param entry - Source entry. @param index - Entry index. @returns Rendered element. */ (
                          { label },
                          index,
                        ) => (
                          <option key={label} value={index}>
                            {label}
                          </option>
                        ),
                      )}
                    </select>
                  </label>
                  <Check
                    checked={formula.english}
                    set={
                      /** Refreshes the displayed values. @param checked - New checkbox state. @returns Nothing. */ (
                        checked,
                      ) => {
                        formula.SetEnglish(checked);
                        refresh();
                      }
                    }
                  >
                    Use English function names
                  </Check>
                </fieldset>
                <fieldset className={groupClass}>
                  <legend className="font-medium">Detailed Calculation Settings</legend>
                  <Radio
                    name="formula-settings"
                    checked={!formula.custom}
                    select={
                      /** Refreshes the displayed values. @returns Nothing. */ () => {
                        formula.SetCustom(false);
                        refresh();
                      }
                    }
                  >
                    Default settings
                  </Radio>
                  <Radio
                    name="formula-settings"
                    checked={formula.custom}
                    select={
                      /** Refreshes the displayed values. @returns Nothing. */ () => {
                        formula.SetCustom(true);
                        refresh();
                      }
                    }
                  >
                    Custom (conversion of text to numbers and more):
                  </Radio>
                  <button
                    type="button"
                    className={buttonClass}
                    disabled={!formula.custom}
                    onClick={/** Updates the details. @returns Nothing. */ () => setDetails(true)}
                  >
                    Details…
                  </button>
                </fieldset>
              </>
            )}
          </div>
        </div>
        <div className="office-dialog-actions">
          <button
            type="button"
            onClick={
              /** Activates the "Reset" control. @returns Nothing. */ () => {
                if (page === "Calculate") calculate.Reset();
                else if (page === "Formula") formula.Reset();
                else if (page === "View") view.Reset();
                else if (page === "Sort Lists") sortLists.Reset();
                else layout.Reset();
                setError("");
                refresh();
              }
            }
          >
            Reset
          </button>
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="office-dialog-primary">
            OK
          </button>
        </div>
      </form>
      {error && (
        <ScWarningDlg
          title="LibreOffice Calc"
          message={error}
          onDismiss={
            /** Restore the invalid field once the message closes. @returns Nothing. */ () => {
              correcting.current = true;
              setError("");
            }
          }
        />
      )}
      {sortPrompt && (
        <ScSortListsPrompt
          prompt={sortPrompt}
          close={
            /** Returns to the original Options page. @returns Nothing. */ () =>
              setSortPrompt(undefined)
          }
        />
      )}
      {details && (
        <FormulaDetails
          model={formula}
          close={/** Updates the details. @returns Nothing. */ () => setDetails(false)}
        />
      )}
    </div>
  );
}

/** Shows the native View page groups with existing worksheet owners. @param props - Page draft and invalidation. @returns View page. */
function ViewPage({ model, refresh }: { model: ScTpContentOptions; refresh: () => void }) {
  /** Applies one source ViewOption checkbox. @param entry - Flag and caption. @returns Control. */
  function checkbox([flag, label]: readonly [ViewOption, string]) {
    return (
      <Check
        key={flag}
        checked={model.options.GetOption(flag)}
        set={
          /** Changes only the notebook draft. @param checked - New flag. @returns Nothing. */
          (checked) => {
            model.options.SetOption(flag, checked);
            refresh();
          }
        }
      >
        {label}
      </Check>
    );
  }
  const themed = model.options.GetOption(ViewOption.THEMEDCURSOR);
  return (
    <>
      <fieldset className={groupClass}>
        <legend className="font-medium">Display</legend>
        {viewDisplayOptions.map(checkbox)}
        <Check
          checked={model.GetColumnRowHighlighting()}
          set={
            /** Stages the cursor-axis preference on this page. @param checked - New preference. @returns Nothing. */ (
              checked,
            ) => {
              model.SetColumnRowHighlighting(checked);
              refresh();
            }
          }
        >
          Column/Row highlighting
        </Check>
        <Check
          checked={model.GetRangeFinder()}
          set={
            /** Stages the native formula reference display preference. @param checked - New checked state. @returns Nothing. */
            (checked) => {
              model.SetRangeFinder(checked);
              refresh();
            }
          }
        >
          Show references in color
        </Check>
      </fieldset>
      <fieldset className={groupClass}>
        <legend className="font-medium">Window</legend>
        {viewWindowOptions.map(checkbox)}
      </fieldset>
      <fieldset className={groupClass}>
        <legend className="font-medium">Zoom</legend>
        <Check
          checked={model.GetSynchronizeZoom()}
          set={
            /** Stages the native sheet synchronization setting. @param checked - New preference. @returns Nothing. */
            (checked) => {
              model.SetSynchronizeZoom(checked);
              refresh();
            }
          }
        >
          Synchronize sheets
        </Check>
      </fieldset>
      <fieldset className={groupClass}>
        <legend className="font-medium">Visual Aids</legend>
        {checkbox([ViewOption.PAGEBREAKS, "Page breaks"])}
        <label className="block">
          Grid lines{" "}
          <select
            className={inputClass}
            value={model.GetGridMode()}
            onChange={
              /** Stages the native grid mode. @param event - Selected list entry. @returns Nothing. */
              (event) => {
                model.SetGridMode(Number(event.currentTarget.value));
                refresh();
              }
            }
          >
            {viewGridModes.map(
              /** Renders an original grid list entry. @param label - Display value. @param index - Native list index. @returns Option. */
              (label, index) => (
                <option key={label} value={index}>
                  {label}
                </option>
              ),
            )}
          </select>
        </label>
        <fieldset>
          <legend>Pointer</legend>
          <Radio
            name="calc-view-pointer"
            checked={themed}
            select={
              /** Stages the themed pointer. @returns Nothing. */
              () => {
                model.options.SetOption(ViewOption.THEMEDCURSOR, true);
                refresh();
              }
            }
          >
            Themed
          </Radio>
          <Radio
            name="calc-view-pointer"
            checked={!themed}
            select={
              /** Stages the system pointer. @returns Nothing. */
              () => {
                model.options.SetOption(ViewOption.THEMEDCURSOR, false);
                refresh();
              }
            }
          >
            System
          </Radio>
        </fieldset>
      </fieldset>
    </>
  );
}

/** Renders the original Calculate groups. @param props - Page draft, validation and refresh callback. @returns Calculate page. */
function CalculatePage({
  model,
  refresh,
  minimumChange,
}: {
  model: ScTpCalcOptions;
  refresh: () => void;
  minimumChange: Ref<HTMLInputElement>;
}): React.JSX.Element {
  const values = model.values;
  const year: [number] = [0];
  values.GetDate([0], [0], year);
  const dateIndex = year[0] === 1900 ? 1 : year[0] === 1904 ? 2 : 0;
  return (
    <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
      <fieldset className={groupClass}>
        <legend className="font-medium">General Calculations</legend>
        <Check
          checked={!values.IsIgnoreCase()}
          set={
            /** Refreshes the displayed values. @param value - New control value. @returns Nothing. */ (
              value,
            ) => {
              values.SetIgnoreCase(!value);
              refresh();
            }
          }
        >
          Case sensitive
        </Check>
        <Check
          checked={values.IsCalcAsShown()}
          set={
            /** Refreshes the displayed values. @param value - New control value. @returns Nothing. */ (
              value,
            ) => {
              values.SetCalcAsShown(value);
              refresh();
            }
          }
        >
          Precision as shown
        </Check>
        <Check
          checked={values.IsMatchWholeCell()}
          set={
            /** Refreshes the displayed values. @param value - New control value. @returns Nothing. */ (
              value,
            ) => {
              values.SetMatchWholeCell(value);
              refresh();
            }
          }
        >
          Search criteria = and &lt;&gt; must apply to whole cells
        </Check>
        <Check
          checked={values.IsLookUpColRowNames()}
          set={
            /** Refreshes the displayed values. @param value - New control value. @returns Nothing. */ (
              value,
            ) => {
              values.SetLookUpColRowNames(value);
              refresh();
            }
          }
        >
          Automatically find column and row labels
        </Check>
        <Check
          checked={model.limitDecimals}
          set={
            /** Refreshes the displayed values. @param value - New control value. @returns Nothing. */ (
              value,
            ) => {
              model.SetLimitDecimals(value);
              refresh();
            }
          }
        >
          Limit decimals for general number format
        </Check>
        <label className="flex items-center gap-2">
          Decimal places
          <input
            type="number"
            min={0}
            max={20}
            className={`${inputClass} w-16`}
            value={model.decimalPlaces}
            disabled={!model.limitDecimals}
            onChange={
              /** Applies a change from the `model.decimalPlaces` control. @param event - Browser event. @returns Nothing. */ (
                event,
              ) => {
                model.SetDecimalPlaces(event.target.value);
                refresh();
              }
            }
          />
        </label>
      </fieldset>
      <fieldset className={groupClass}>
        <legend className="font-medium">Iterative References</legend>
        <Check
          checked={values.IsIter()}
          set={
            /** Refreshes the displayed values. @param value - New control value. @returns Nothing. */ (
              value,
            ) => {
              values.SetIter(value);
              refresh();
            }
          }
        >
          Iterations
        </Check>
        <label className="flex items-center gap-2">
          Steps
          <input
            type="number"
            min={1}
            max={32767}
            className={`${inputClass} w-20`}
            value={model.steps}
            disabled={!values.IsIter()}
            onChange={
              /** Applies a change from the `model.steps` control. @param event - Browser event. @returns Nothing. */ (
                event,
              ) => {
                model.SetSteps(event.target.value);
                refresh();
              }
            }
          />
        </label>
        <label className="flex items-center gap-2">
          Minimum change
          <input
            ref={minimumChange}
            type="text"
            className={`${inputClass} w-24`}
            value={model.minimumChange}
            disabled={!values.IsIter()}
            onChange={
              /** Applies a change from the `model.minimumChange` control. @param event - Browser event. @returns Nothing. */ (
                event,
              ) => {
                model.SetMinimumChange(event.target.value);
                refresh();
              }
            }
          />
        </label>
      </fieldset>
      <fieldset className={groupClass}>
        <legend className="font-medium">Date</legend>
        {calcNullDates.map(
          /** Renders one Radio for the source entry. @param entry - Source entry. @param index - Entry index. @returns Rendered element. */ (
            { day, month, year, label },
            index,
          ) => (
            <Radio
              key={year}
              name="date"
              checked={dateIndex === index}
              select={
                /** Refreshes the displayed values. @returns Nothing. */ () => {
                  values.SetDate(day, month, year);
                  refresh();
                }
              }
            >
              {label}
            </Radio>
          ),
        )}
      </fieldset>
      <fieldset className={groupClass}>
        <legend className="font-medium">Formulas Wildcards</legend>
        {criteria.map(
          /** Renders one Radio for the source entry. @param entry - Source entry. @returns Rendered element. */ ([
            mode,
            label,
          ]) => (
            <Radio
              key={mode}
              name="criteria"
              checked={model.GetCriteriaMode() === mode}
              select={
                /** Refreshes the displayed values. @returns Nothing. */ () => {
                  model.SetCriteriaMode(mode);
                  refresh();
                }
              }
            >
              {label}
            </Radio>
          ),
        )}
      </fieldset>
    </div>
  );
}

const referenceSyntaxes = [
  [FormulaGrammar.AddressConvention.CONV_UNSPECIFIED, "Use formula syntax"],
  ...calcFormulaSyntaxes.map(
    /** Builds the listbox entry that pairs a native address format with its label. @param entry - Address convention entry. @returns Convention and display label tuple. */ ({
      convention,
      label,
    }) => [convention, label] as const,
  ),
  [FormulaGrammar.AddressConvention.CONV_A1_XL_A1, "Calc A1 | Excel A1"],
] as const;
const conversions = [
  "Generate #VALUE! error",
  "Treat as zero",
  "Convert only if unambiguous",
  "Convert also locale dependent",
];

/** Stages the source child dialog edits independently of the parent. @param props - Page and close response. @returns Calculation details. */
function FormulaDetails({
  model,
  close,
}: {
  model: ScTpFormulaOptions;
  close: () => void;
}): React.JSX.Element {
  const config = model.config;
  const [onlyDocument, setOnlyDocument] = useState(!model.writeConfig);
  const [conversion, setConversion] = useState(config.meStringConversion);
  const [empty, setEmpty] = useState(config.mbEmptyStringAsZero);
  const [syntax, setSyntax] = useState(config.meStringRefAddressSyntax);
  const { ILLEGAL, ZERO } = ScCalcConfig.StringConversion;
  const title = "Detailed Calculation Settings";
  return (
    <form
      role="dialog"
      aria-label={title}
      aria-modal="true"
      className="office-dialog-panel fixed left-1/2 z-[61] w-[25rem]"
      onKeyDown={
        /** Closes the active dialog. @param event - Browser event. @returns Nothing. */ (
          event,
        ) => {
          if (event.key === "Escape") {
            event.stopPropagation();
            close();
          }
        }
      }
      onSubmit={
        /** Closes the active dialog. @param event - Browser event. @returns Nothing. */ (
          event,
        ) => {
          event.preventDefault();
          model.SetDetailedSettings(conversion, empty, syntax, onlyDocument);
          close();
        }
      }
    >
      <DialogHeader title={title} onClose={close} />
      <div className="office-dialog-body">
        <fieldset className={groupClass}>
          <legend className="font-medium">Contents to Numbers</legend>
          <label className="block">
            Conversion from text to number
            <select
              autoFocus
              value={conversion}
              className={`block ${inputClass}`}
              onChange={
                /** Updates the conversion. @param event - Control change event. @returns Nothing. */ (
                  event,
                ) => setConversion(Number(event.target.value))
              }
            >
              {conversions.map(
                /** Renders the `index` option for the source entry. @param label - Source entry. @param index - Entry index. @returns Rendered element. */ (
                  label,
                  index,
                ) => (
                  <option key={label} value={index}>
                    {label}
                  </option>
                ),
              )}
            </select>
          </label>
          <Check
            disabled={conversion === ILLEGAL || conversion === ZERO}
            checked={conversion === ZERO || (conversion !== ILLEGAL && empty)}
            set={setEmpty}
          >
            Treat empty string as zero
          </Check>
          <label className="block">
            Reference syntax for string reference
            <select
              value={syntax}
              className={`block ${inputClass}`}
              onChange={
                /** Updates the syntax. @param event - Control change event. @returns Nothing. */ (
                  event,
                ) => setSyntax(Number(event.target.value) as AddressConvention)
              }
            >
              {referenceSyntaxes.map(
                /** Renders the `value` option for the source entry. @param entry - Source entry. @returns Rendered element. */ ([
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
          <Check checked={onlyDocument} set={setOnlyDocument}>
            Apply those settings to current document only
          </Check>
        </fieldset>
      </div>
      <div className="office-dialog-actions">
        <button type="button" onClick={close}>
          Cancel
        </button>
        <button type="submit" className="office-dialog-primary">
          OK
        </button>
      </div>
    </form>
  );
}

/** Binds an original check button to a native HTML checkbox. @param props - Caption, state and change handler. @returns Labeled checkbox. */
function Check({
  checked,
  disabled,
  set,
  children,
}: {
  checked: boolean;
  disabled?: boolean;
  set: (value: boolean) => void;
  children: React.ReactNode;
}): React.JSX.Element {
  return (
    <label className="flex items-center gap-2">
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={
          /** Applies the changed options checkbox value. @param event - Checkbox change event. @returns Nothing. */ (
            event,
          ) => set(event.target.checked)
        }
      />
      {children}
    </label>
  );
}

/** Binds an original radio control to its native HTML group. @param props - Caption, group and selection callback. @returns Labeled radio button. */
function Radio({
  name,
  checked,
  select,
  children,
}: {
  name: string;
  checked: boolean;
  select: () => void;
  children: React.ReactNode;
}): React.JSX.Element {
  return (
    <label className="flex items-center gap-2">
      <input type="radio" name={name} checked={checked} onChange={select} />
      {children}
    </label>
  );
}
