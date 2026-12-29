/** @fileoverview Browser projection of the original modeless Calc Function Wizard. */
import { ScReferenceButton } from "../ScReferenceRow";
import { useImperativeHandle, useLayoutEffect, useRef, useState, type Ref } from "react";
import { handleDialogMnemonic } from "../../../../vcl/browser/dialog-controls";
import { handleTabControlKey } from "../../../../vcl/browser/tab-control";
import { Star } from "lucide-react";
import { DialogHeader } from "../../../../framework/browser/presentation/DialogHeader";
import {
  officeTextInputClassName,
  officeToolbarButtonClassName,
} from "../../../../framework/browser/presentation/office-control-styles";
import { text } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { type ScAddress, type ScRange, ScRefFlags } from "../../../inc/address";
import type { ScFormulaTreeNode } from "../../../source/ui/formdlg/formula.structure";
import type { ScFuncDesc } from "../../../source/core/data/funcdesc";
import {
  ScFunctionCategories,
  type ScFormulaDlg,
  type ScFormulaDialogResult,
} from "../../../source/ui/formdlg/formula";
import { referenceRange, type ReferenceAnchor } from "../reference-range";
import type { ScPrintReferenceInput } from "../ScPrintAreasDlg";

/** Formula Wizard binding to the active modeless reference child. */
interface ScFormulaDialogProps {
  readonly model: ScFormulaDlg;
  readonly referenceInput: Ref<ScPrintReferenceInput>;
  readonly onReference: (range: ScRange | undefined) => void;
  readonly onCancel: () => void;
  readonly onSubmit: (result: ScFormulaDialogResult) => void;
}

/** Current sheet pointer gesture and destination argument. */
interface ReferenceGesture {
  readonly anchor: ReferenceAnchor;
  readonly argument: number;
  readonly prefix: string;
  readonly suffix: string;
}

/** Projects original source formula input without retaining a second formula draft. @param props - Active native child dialog. @returns Function Wizard controls. */
export function ScFormulaDialog({
  model,
  referenceInput,
  onReference,
  onCancel,
  onSubmit,
}: ScFormulaDialogProps): React.JSX.Element {
  const [page, setPage] = useState<"functions" | "structure">("functions");
  const [query, setQuery] = useState("");
  const [similar, setSimilar] = useState(false);
  const [active, setActive] = useState<number>();
  const [manual, setManual] = useState(false);
  const [dragging, setDragging] = useState(false);
  const collapsed = manual || dragging;
  const [version, setVersion] = useState(0);
  const dialog = useRef<HTMLElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const referenceSelection = useRef<[number, number] | undefined>(undefined);
  const requestArgumentFocus = useRef(false);
  const formula = useRef<HTMLTextAreaElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const gesture = useRef<ReferenceGesture | undefined>(undefined);
  const current = model.GetActiveFunction();
  const description = model.GetSelectedFunction() ?? current;
  const functions = model.GetFunctions(query, similar);

  /** Invalidates the native dialog projection. @returns Nothing. */
  function refresh(): void {
    setVersion(
      /** Schedules a re-render of the mutated model. @param previous - Last revision. @returns Current revision. */
      (previous) => previous + 1,
    );
  }

  useLayoutEffect(
    /** Focuses the original search control on an empty wizard. @returns Nothing. */ () => {
      if (model.GetFormula() === "=") input.current?.focus();
      else formula.current?.focus();
    },
    [model],
  );

  /** Finds the live original reference editor. @param index - Native parameter index. @returns Active argument input. */
  function getArgumentInput(index: number): HTMLInputElement | undefined {
    return (
      dialog.current?.querySelector<HTMLInputElement>(`#calc-formula-argument-${index}`) ??
      undefined
    );
  }

  useLayoutEffect(
    /** Focuses the original parameter after insertion or collapse. @returns Nothing. */ () => {
      if (active !== undefined && (collapsed || requestArgumentFocus.current)) {
        const field = getArgumentInput(active);
        field?.focus();
        if (referenceSelection.current) field?.setSelectionRange(...referenceSelection.current);
      }
      referenceSelection.current = undefined;
      requestArgumentFocus.current = false;
    },
    [active, collapsed, version],
  );

  /** Carries the native RefEdit selection across the two editor layouts. @param index - Active argument. @returns Nothing. */
  function toggleReference(index: number): void {
    const field = getArgumentInput(index);
    if (field) referenceSelection.current = [field.selectionStart ?? 0, field.selectionEnd ?? 0];
    requestArgumentFocus.current = true;
    setActive(index);
    setManual(!manual);
  }

  /** Activates a selected function in the Functions list. @returns Nothing. */
  function insertFunction(): void {
    if (!model.InsertFunction()) return;
    requestArgumentFocus.current = true;
    setActive(description?.GetParameterCount() ? 0 : undefined);
    refresh();
  }

  /** Inserts the selected function or navigates to the next original call. @returns Nothing. */
  function next(): void {
    if (description && description !== current) insertFunction();
    else if (model.NavigateFunction(false)) refresh();
  }

  /** Changes an original Calc argument and clears its transient reference overlay. @param index - Argument position. @param value - Actual browser value. @returns Nothing. */
  function changeArgument(index: number, value: string): void {
    model.SetArgument(index, value);
    onReference(undefined);
    refresh();
  }

  /** Writes the pointer-tracked source range into the current original RefEdit. @param position - Range endpoint. @returns Nothing. */
  function moveReference(position: ScAddress): void {
    const currentGesture = gesture.current;
    if (!currentGesture) return;
    const { anchor, argument, prefix, suffix } = currentGesture;
    const range = referenceRange(model.document, anchor, position);
    let flags = ScRefFlags.VALID;
    if (range.aStart.Col() !== range.aEnd.Col()) flags |= ScRefFlags.COL_ABS | ScRefFlags.COL2_ABS;
    if (range.aStart.Row() !== range.aEnd.Row()) flags |= ScRefFlags.ROW_ABS | ScRefFlags.ROW2_ABS;
    const formatted = range.Format(model.document, flags);
    try {
      const reference = text(formatted);
      model.SetArgument(argument, prefix + reference + suffix);
      referenceSelection.current = [prefix.length, prefix.length + reference.length];
      requestArgumentFocus.current = true;
      if (!manual && !range.aStart.equals(range.aEnd)) setDragging(true);
    } finally {
      formatted.dispose();
    }
    onReference(range);
    refresh();
  }

  /** Returns from an automatic range drag with the inserted reference still selected. @returns Nothing. */
  function finishDrag() {
    if (!gesture.current) return;
    gesture.current = undefined;
    if (dragging && active !== undefined) {
      const entry = getArgumentInput(active);
      if (entry) referenceSelection.current = [entry.selectionStart ?? 0, entry.selectionEnd ?? 0];
      requestArgumentFocus.current = true;
      setDragging(false);
    }
  }

  useImperativeHandle(
    referenceInput,
    /** Exposes the active original argument RefEdit to the Calc grid. @returns Grid reference callbacks. */ () => ({
      /** Starts the actual pointer reference. @param position - Clicked cell. @param kind - Initial sheet hit. @returns Nothing. */
      Start(position, kind) {
        if (active === undefined || !model.GetActiveFunction()) return;
        const entry = getArgumentInput(active);
        const value = model.GetArgument(active);
        const start = entry?.selectionStart ?? 0;
        const end = entry?.selectionEnd ?? value.length;
        gesture.current = {
          anchor: { position, kind },
          argument: active,
          prefix: value.slice(0, start),
          suffix: value.slice(end),
        };
        moveReference(position);
      },
      /** Updates the selected range. @param position - Pointer position. @returns Nothing. */
      Move: moveReference,
      /** Ends tracking without leaving the active wizard. @returns Nothing. */
      End: finishDrag,
    }),
  );

  /** Activates a catalog item and refreshes its original function description. @param name - Selected native name. @returns Nothing. */
  function selectFunction(name: string): void {
    model.SelectFunction(
      functions.find(
        /** Matches the selected function identity. @param entry - Catalog descriptor. @returns Whether selected. */
        (entry) => entry.name === name,
      ),
    );
    refresh();
  }

  /** Projects the selected native parameter and its reference button. @param index - Actual argument position. @returns Argument control. */
  function renderArgument(index: number): React.JSX.Element | null {
    const parameter = current?.GetParameter(index);
    if (!parameter || (collapsed && active !== index)) return null;
    const [name, help, optional] = parameter;
    return (
      <div
        key={index}
        className="grid grid-cols-[minmax(0,1fr)_auto] @min-[20rem]:grid-cols-[minmax(5rem,1fr)_minmax(0,2fr)_auto] [overflow-wrap:anywhere] items-center gap-2"
      >
        <label
          className={`col-span-full @min-[20rem]:col-span-1 ${optional ? "" : "font-semibold"}`}
          htmlFor={`calc-formula-argument-${index}`}
          title={help}
        >
          {name}
        </label>
        <input
          id={`calc-formula-argument-${index}`}
          className={officeTextInputClassName}
          value={model.GetArgument(index)}
          onFocus={
            /** Gives this parameter native reference ownership. @returns Nothing. */ () =>
              setActive(index)
          }
          onChange={
            /** Replaces the original parameter. @param event - Actual input. @returns Nothing. */ (
              event,
            ) => changeArgument(index, event.currentTarget.value)
          }
        />
        {!dragging && (
          <ScReferenceButton
            collapsed={collapsed}
            className={officeToolbarButtonClassName}
            aria-label={collapsed ? "Expand formula dialog" : `Select range for ${name.trim()}`}
            onClick={
              /** Toggles the original collapsible reference field. @returns Nothing. */ () => {
                toggleReference(index);
              }
            }
          />
        )}
      </div>
    );
  }

  const count = current ? current.GetParameterCount() + current.GetVarArgs() : 0;
  const argumentCount = Math.max(
    count,
    current?.GetVarArgs() ? (model.GetCurrentCall()?.arguments.length ?? 0) + 1 : 0,
  );
  return (
    <section
      ref={dialog}
      role="dialog"
      aria-label="Function Wizard"
      className={`office-dialog-panel fixed right-5 top-20 z-[60] @container ${collapsed ? "w-96 p-3" : "w-[48rem]"}`}
      onKeyDownCapture={
        /** Routes VCL notebook keys while the wizard is expanded. @param event - Dialog key. @returns Nothing. */ (
          event,
        ) => {
          if (!collapsed) handleDialogMnemonic(event);
          if (!event.defaultPrevented) handleTabControlKey(event, tabs.current);
        }
      }
      onKeyDown={
        /** Routes native child cancellation before the Calc grid receives Escape. @param event - Dialog key. @returns Nothing. */ (
          event,
        ) => {
          if (
            event.nativeEvent.isComposing ||
            (event.key !== "Escape" && !(collapsed && event.key === "Enter"))
          )
            return;
          event.preventDefault();
          event.stopPropagation();
          if (dragging) finishDrag();
          else if (manual && active !== undefined) toggleReference(active);
          else onCancel();
        }
      }
    >
      {collapsed ? (
        active === undefined ? null : (
          renderArgument(active)
        )
      ) : (
        <>
          <DialogHeader title="Function Wizard" onClose={onCancel} />
          <div className="office-dialog-content scroll-py-2 grid min-h-0 grid-cols-1 @min-[35rem]:grid-cols-2 gap-4 overflow-auto px-6 py-4 text-sm text-slate-700">
            <div className="min-w-0">
              <div
                ref={tabs}
                role="tablist"
                aria-label="Formula pages"
                className="mb-3 flex flex-wrap gap-2"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={page === "functions"}
                  tabIndex={page === "functions" ? 0 : -1}
                  className="border px-2 py-1.5 text-sm"
                  onClick={
                    /** Shows the source Functions page. @returns Nothing. */ () =>
                      setPage("functions")
                  }
                >
                  Functions
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={page === "structure"}
                  tabIndex={page === "structure" ? 0 : -1}
                  className="border px-2 py-1.5 text-sm"
                  onClick={
                    /** Shows the source Structure page. @returns Nothing. */ () =>
                      setPage("structure")
                  }
                >
                  Structure
                </button>
              </div>
              {page === "functions" ? (
                <div role="tabpanel" aria-label="Functions" className="grid gap-2">
                  <label className="grid gap-1">
                    Search
                    <input
                      ref={input}
                      aria-keyshortcuts="Alt+S"
                      className={officeTextInputClassName}
                      value={query}
                      onChange={
                        /** Filters the original function catalog. @param event - Search change. @returns Nothing. */ (
                          event,
                        ) => setQuery(event.currentTarget.value)
                      }
                    />
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={similar}
                      onChange={
                        /** Switches to native weighted similarity search. @param event - Toggle. @returns Nothing. */ (
                          event,
                        ) => setSimilar(event.currentTarget.checked)
                      }
                    />
                    Similar
                  </label>
                  <label className="grid gap-1">
                    Category
                    <select
                      className={officeTextInputClassName}
                      aria-keyshortcuts="Alt+C"
                      value={model.category}
                      onChange={
                        /** Retains the source selected category for the next open. @param event - Category change. @returns Nothing. */ (
                          event,
                        ) => {
                          model.SetCategory(Number(event.currentTarget.value));
                          refresh();
                        }
                      }
                    >
                      {ScFunctionCategories.map(
                        /** Renders one original function category. @param name - Category label. @param index - Native list index. @returns Option. */ (
                          name,
                          index,
                        ) => (
                          <option key={name} value={index}>
                            {name}
                          </option>
                        ),
                      )}
                    </select>
                  </label>
                  <label className="grid gap-1">
                    Function
                    <select
                      aria-keyshortcuts="Alt+F"
                      size={10}
                      className="min-h-32 w-full rounded border border-slate-300 bg-white p-1"
                      value={description?.name ?? ""}
                      onChange={
                        /** Updates the function description without changing the formula. @param event - Selected function. @returns Nothing. */ (
                          event,
                        ) => selectFunction(event.currentTarget.value)
                      }
                      onDoubleClick={insertFunction}
                      onKeyDown={
                        /** Enters the selected function like the source list's item activation. @param event - Browser key. @returns Nothing. */ (
                          event,
                        ) => {
                          if (event.key === "Enter") {
                            event.preventDefault();
                            insertFunction();
                          }
                        }
                      }
                    >
                      {model.category === 2 && !query
                        ? ScFunctionCategories.slice(3).map(
                            /** Preserves native grouped catalog order. @param name - Group label. @param index - Zero-based group. @returns Group of supported functions. */ (
                              name,
                              index,
                            ) => {
                              const group = functions.filter(
                                /** Checks the source category ID. @param entry - Function descriptor. @returns Membership. */ (
                                  entry,
                                ) => entry.category === index + 1,
                              );
                              return group.length ? (
                                <optgroup key={name} label={name}>
                                  {group.map(renderFunction)}
                                </optgroup>
                              ) : null;
                            },
                          )
                        : functions.map(renderFunction)}
                    </select>
                  </label>
                </div>
              ) : (
                <ul role="tabpanel" aria-label="Structure" className="grid gap-1">
                  <FormulaStructure
                    nodes={model.GetStructure()}
                    onSelect={
                      /** Edits the function selected in the original token tree. @param node - Selected structure entry. @returns Nothing. */
                      (node) => {
                        if (!node.call) return;
                        model.ShowFunction(node.call);
                        refresh();
                      }
                    }
                  />
                </ul>
              )}
            </div>
            <div className="grid min-w-0 content-start gap-3 [overflow-wrap:anywhere]">
              <label className="grid gap-1">
                Function result
                <input
                  readOnly
                  className={officeTextInputClassName}
                  value={model.GetResult(true)}
                />
              </label>
              {description && (
                <div>
                  <div className="flex items-center gap-2">
                    <strong>{description.name}</strong>
                    <button
                      type="button"
                      className={officeToolbarButtonClassName}
                      aria-label="Favorite function"
                      aria-pressed={model.IsFavourite(description)}
                      onClick={
                        /** Updates the native application favorite set. @returns Nothing. */ () => {
                          model.ToggleFavourite(description);
                          refresh();
                        }
                      }
                    >
                      <Star
                        size={16}
                        fill={model.IsFavourite(description) ? "currentColor" : "none"}
                      />
                    </button>
                  </div>
                  <div>{description.GetSignature(";")}</div>
                  <p>{description.description}</p>
                </div>
              )}
              {argumentCount > 0 && (
                <div aria-label="Arguments" className="grid max-h-48 gap-2 overflow-auto">
                  {Array.from(
                    { length: argumentCount },
                    /** Renders each source argument. @param _ - Array slot. @param index - Source argument index. @returns Field. */ (
                      _,
                      index,
                    ) => renderArgument(index),
                  )}
                </div>
              )}
              <label className="grid gap-1">
                Formula
                <textarea
                  ref={formula}
                  rows={3}
                  aria-keyshortcuts="Alt+M"
                  className={officeTextInputClassName + " h-auto! resize-y scroll-my-1"}
                  value={model.GetFormula()}
                  onChange={
                    /** Updates and reparses the actual formula. @param event - Formula editor. @returns Nothing. */ (
                      event,
                    ) => {
                      const editor = event.currentTarget;
                      model.ChangeFormula(editor.value, editor.selectionStart, editor.selectionEnd);
                      refresh();
                    }
                  }
                  onSelect={
                    /** Resolves the active function at the DOM selection. @param event - Actual formula editor. @returns Nothing. */ (
                      event,
                    ) => {
                      const editor = event.currentTarget;
                      model.SetSelection(editor.selectionStart, editor.selectionEnd);
                      refresh();
                    }
                  }
                />
              </label>
              <label className="grid gap-1">
                Result
                <input readOnly className={officeTextInputClassName} value={model.GetResult()} />
              </label>
            </div>
          </div>
          <div className="office-dialog-actions flex items-center justify-end gap-2">
            <label className="mr-auto flex items-center gap-2">
              <input
                type="checkbox"
                checked={model.IsMatrix()}
                onChange={
                  /** Toggles source matrix formula acceptance. @param event - Array checkbox. @returns Nothing. */ (
                    event,
                  ) => {
                    model.SetMatrix(event.currentTarget.checked);
                    refresh();
                  }
                }
              />
              Array
            </label>
            <button type="button" className="office-dialog-secondary" disabled>
              Help
            </button>
            <button
              type="button"
              className="office-dialog-secondary"
              aria-keyshortcuts="Alt+B"
              disabled={!model.CanNavigate(true)}
              onClick={
                /** Navigates one original function backward. @returns Nothing. */ () => {
                  if (model.NavigateFunction(true)) refresh();
                }
              }
            >
              &lt; Back
            </button>
            <button
              type="button"
              className="office-dialog-secondary"
              aria-keyshortcuts="Alt+N"
              disabled={(!description || description === current) && !model.CanNavigate(false)}
              onClick={next}
            >
              Next &gt;
            </button>
            <button
              type="button"
              aria-keyshortcuts="Alt+O"
              className="office-dialog-primary"
              onClick={
                /** Completes the original formula insertion request. @returns Nothing. */ () =>
                  onSubmit(model.GetResultItem())
              }
            >
              OK
            </button>
            <button
              type="button"
              aria-keyshortcuts="Alt+C"
              className="office-dialog-secondary"
              onClick={onCancel}
            >
              Cancel
            </button>
          </div>
        </>
      )}
    </section>
  );
}

/** Renders one selectable original function name. @param entry - Native descriptor. @returns Catalog entry. */
function renderFunction(entry: ScFuncDesc): React.JSX.Element {
  return (
    <option key={entry.name} value={entry.name}>
      {entry.name}
    </option>
  );
}

/** Renders nested native Structure tokens and connects original function positions. @param props - Structure nodes and selection handler. @returns Token tree rows. */
function FormulaStructure({
  nodes,
  onSelect,
}: {
  readonly nodes: readonly ScFormulaTreeNode[];
  readonly onSelect: (node: ScFormulaTreeNode) => void;
}): React.JSX.Element {
  return (
    <>
      {nodes.map(
        /** Renders one token row, including its child operands. @param node - Original token and children. @param index - Sibling index. @returns Tree row. */
        (node, index) => (
          <li key={index}>
            {node.call ? (
              <button
                type="button"
                className="rounded px-2 py-1 text-left hover:bg-indigo-50"
                onClick={
                  /** Selects the native formula in the active editor. @returns Nothing. */
                  () => onSelect(node)
                }
              >
                {node.label}
              </button>
            ) : (
              <span>{node.label}</span>
            )}
            {!!node.children.length && (
              <ul className="ms-4 border-s border-slate-200 ps-2">
                <FormulaStructure nodes={node.children} onSelect={onSelect} />
              </ul>
            )}
          </li>
        ),
      )}
    </>
  );
}
