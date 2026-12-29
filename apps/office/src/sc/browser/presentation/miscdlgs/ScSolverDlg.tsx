/** @fileoverview Browser projection of the original modeless Goal Seek widgets and warnings. */
import { useLayoutEffect, useReducer, useRef, useState, type Ref } from "react";
import { ScReferenceRow } from "../ScReferenceRow";
import { DialogHeader } from "../../../../framework/browser/presentation/DialogHeader";
import { ScRange } from "../../../inc/address";
import type { ScSolveItem } from "../../../source/ui/app/uiitems.solve";
import type {
  ScSolverDlg as Model,
  SolverReferenceField,
} from "../../../source/ui/miscdlgs/solvrdlg";
import type { ScPrintReferenceInput } from "../ScPrintAreasDlg";
import { useStatisticsReferenceInput } from "../StatisticsDialogs/use-statistics-reference-input";

/** Binds the source worksheet fields and carries the original Sfx result. */
interface Props {
  readonly model: Model;
  readonly referenceInput: Ref<ScPrintReferenceInput>;
  readonly onReference: (range: ScRange | undefined, picking?: boolean) => void;
  readonly onSubmit: (item: ScSolveItem) => void;
  readonly onCancel: () => void;
}

const title = "Goal Seek";

/** Presents the source formula cell, target value, variable cell and modeless grid pick controls. @param props - Native Goal Seek model and lifecycle. @returns Worksheet dialog with source warning support. */
export function ScSolverDlg({
  model,
  referenceInput,
  onReference,
  onSubmit,
  onCancel,
}: Props): React.JSX.Element {
  const [active, setActive] = useState<SolverReferenceField | undefined>("formula");
  const formula = useRef<HTMLInputElement>(null);
  const variable = useRef<HTMLInputElement>(null);
  const target = useRef<HTMLInputElement>(null);
  const [manual, setManual] = useState<SolverReferenceField>();
  const [dragging, setDragging] = useState(false);
  const collapsed = manual ?? (dragging ? active : undefined);
  useLayoutEffect(
    /** Focus the formula once so restoring the variable row retains its active editor. @returns Nothing. */
    () => formula.current?.focus(),
    [],
  );
  const [warning, setWarning] = useState<string>();
  const acknowledgedWarning = useRef(false);
  useLayoutEffect(
    /** Restores target focus after removing the modal warning. @returns Nothing. */ () => {
      if (!warning && acknowledgedWarning.current) {
        acknowledgedWarning.current = false;
        target.current?.focus({ preventScroll: true });
      }
    },
    [warning],
  );
  const [, redraw] = useReducer(
    /** Updates the source fields. @param revision - Current revision. @returns Next revision. */ (
      revision: number,
    ) => revision + 1,
    0,
  );

  /** Returns from the worksheet to the original reference edit. @returns Nothing. */
  function refInputDone(): void {
    // CanInputDone(false) only expands a temporary drag, never a RefButton picker.
    setDragging(false);
    if (active) (active === "formula" ? formula : variable).current?.focus({ preventScroll: true });
  }

  useStatisticsReferenceInput(
    referenceInput,
    model.document,
    /** Points the active source edit at the first cell of the real selection. @param range - Worksheet range. @returns Nothing. */
    (range) => {
      const field = active;
      if (!field || warning) return;
      if (!range.aStart.equals(range.aEnd)) setDragging(true);
      onReference(new ScRange(model.SetReference(field, range)));
      redraw();
    },
    refInputDone,
  );

  /** Updates the native RefEdit receiver and the actual worksheet mode. @param field - Focused edit, if it accepts a reference. @returns Nothing. */
  function ActivateField(field: SolverReferenceField | undefined): void {
    if (active === field) return;
    setActive(field);
    onReference(undefined, Boolean(field));
  }

  /** Displays a source reference entry and the corresponding shrink/expand button. @param field - Actual model reference edit. @returns Native field row. */
  function referenceRow(field: SolverReferenceField): React.JSX.Element {
    const first = field === "formula";
    const label = first ? "Formula cell" : "Variable cell";
    const entry = first ? formula : variable;
    return (
      <div
        onFocus={
          /** Both the RefEdit and its RefButton identify the destination. @returns Nothing. */ () => {
            ActivateField(field);
            const input = entry.current;
            input?.setSelectionRange(0, input.value.length);
          }
        }
      >
        <ScReferenceRow
          collapsed={collapsed === field}
          label={collapsed === field ? "Expand dialog" : `Select ${label.toLowerCase()}`}
          onCollapse={
            /** Keeps manual picking active until explicitly finished. @param shrink - New picker state. @returns Nothing. */ (
              shrink,
            ) => setManual(shrink ? field : undefined)
          }
        >
          <label
            className="grid min-w-0 flex-1 gap-1 sm:grid-cols-[6.75rem_minmax(0,1fr)] sm:items-center sm:gap-2"
            htmlFor={`calc-solve-${field}`}
          >
            {label}:
            <input
              id={`calc-solve-${field}`}
              ref={entry}
              type="text"
              className="office-dialog-input min-w-0"
              value={model[field]}
              onChange={
                /** Updates the active source reference spelling. @param event - Input event. @returns Nothing. */ (
                  event,
                ) => {
                  model.SetText(field, event.currentTarget.value);
                  onReference(undefined);
                  redraw();
                }
              }
            />
          </label>
        </ScReferenceRow>
      </div>
    );
  }

  /** Acknowledges the original warning and focuses the target value. @returns Nothing. */
  function dismissWarning(): void {
    acknowledgedWarning.current = true;
    setWarning(undefined);
  }

  return (
    <>
      <form
        noValidate
        inert={warning !== undefined}
        role="dialog"
        aria-label={title}
        aria-modal="false"
        className="office-dialog-panel fixed right-4 top-24 z-[60] w-[25rem] max-w-[calc(100vw-2rem)]"
        onSubmit={
          /** Saves the source fields and dispatches the typed item or validation warning. @param event - Form event. @returns Nothing. */ (
            event,
          ) => {
            event.preventDefault();
            if (collapsed) return;
            const item = model.GetSolveItem();
            if (typeof item === "string") {
              ActivateField(undefined);
              setWarning(item);
            } else onSubmit(item);
          }
        }
        onKeyDown={
          /** Finishes the ref field or closes the modeless window. @param event - Native keyboard input. @returns Nothing. */ (
            event,
          ) => {
            if (event.key !== "Escape") return;
            event.preventDefault();
            event.stopPropagation();
            if (collapsed) {
              setManual(undefined);
              refInputDone();
            } else onCancel();
          }
        }
      >
        <DialogHeader title={title} onClose={onCancel} />
        <div className="office-dialog-body flex flex-col gap-3">
          {collapsed !== "variable" && referenceRow("formula")}
          {!collapsed && (
            <div className="grid gap-1 sm:grid-cols-[6.75rem_minmax(0,1fr)] sm:items-center sm:gap-2">
              <label htmlFor="calc-solve-target">Target value:</label>
              <input
                ref={target}
                id="calc-solve-target"
                className="office-dialog-input min-w-0"
                type="text"
                value={model.target}
                onFocus={
                  /** Removes the RefEdit receiver when the plain target gains focus. @returns Nothing. */ () => {
                    ActivateField(undefined);
                    target.current?.select();
                  }
                }
                onChange={
                  /** Sets the untranslated numeric target text. @param event - Input event. @returns Nothing. */ (
                    event,
                  ) => {
                    model.SetText("target", event.currentTarget.value);
                    redraw();
                  }
                }
              />
            </div>
          )}
          {collapsed !== "formula" && referenceRow("variable")}
        </div>
        {!collapsed && (
          <div className="office-dialog-actions">
            <button type="button" className="office-dialog-secondary mr-auto" disabled>
              Help
            </button>
            <button type="submit" className="office-dialog-primary">
              OK
            </button>
            <button type="button" className="office-dialog-secondary" onClick={onCancel}>
              Cancel
            </button>
          </div>
        )}
      </form>
      {warning && (
        <div
          role="alertdialog"
          aria-label={title}
          aria-modal="true"
          onKeyDown={
            /** Acknowledges warnings using the native Escape key. @param event - Dialog input. @returns Nothing. */
            (event) => {
              if (event.key !== "Escape") return;
              event.preventDefault();
              event.stopPropagation();
              dismissWarning();
            }
          }
          className="office-dialog-panel fixed left-1/2 top-1/3 z-[61] w-[min(24rem,calc(100vw-2rem))] -translate-x-1/2"
        >
          <DialogHeader title={title} onClose={dismissWarning} />
          <p className="office-dialog-content text-sm">{warning}</p>
          <div className="office-dialog-actions">
            <button
              type="button"
              autoFocus
              className="office-dialog-primary"
              onClick={dismissWarning}
            >
              OK
            </button>
          </div>
        </div>
      )}
    </>
  );
}
