/** @fileoverview Browser projection of the original Multiple Operations reference dialog. */
import { useLayoutEffect, useReducer, useRef, useState, type Ref } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { DialogHeader } from "../../../../framework/browser/presentation/DialogHeader";
import type { ScRange } from "../../../inc/address";
import { ScTabOpItem } from "../../../source/ui/app/uiitems.table-op";
import type {
  ScTabOpDlg as Model,
  TabOpReferenceField,
} from "../../../source/ui/miscdlgs/tabopdlg";
import type { ScPrintReferenceInput } from "../ScPrintAreasDlg";
import { useStatisticsReferenceInput } from "../StatisticsDialogs/use-statistics-reference-input";

/** Original Sfx child lifecycle and worksheet reference handle. */
interface Props {
  readonly model: Model;
  readonly referenceInput: Ref<ScPrintReferenceInput>;
  readonly onReference: (range: ScRange | undefined, picking?: boolean) => void;
  readonly onSubmit: (item: ScTabOpItem) => void;
  readonly onCancel: () => void;
}

const title = "Multiple operations";
const labels = {
  formulas: "Formulas",
  row: "Row input cell",
  col: "Column input cell",
} satisfies Record<TabOpReferenceField, string>;
const fields = ["formulas", "row", "col"] as const;

/** Renders the original formula range, two single-cell references and native warning focus. @param props - Native dialog request and worksheet reference handle. @returns Modeless Calc dialog. */
export function ScTabOpDlg({
  model,
  referenceInput,
  onReference,
  onSubmit,
  onCancel,
}: Props): React.JSX.Element {
  const edits = {
    formulas: useRef<HTMLInputElement>(null),
    row: useRef<HTMLInputElement>(null),
    col: useRef<HTMLInputElement>(null),
  };
  const [active, setActive] = useState<TabOpReferenceField>("formulas");
  const [collapsed, setCollapsed] = useState<TabOpReferenceField>();
  const [warning, setWarning] = useState<{ field: TabOpReferenceField; message: string }>();
  const restore = useRef<TabOpReferenceField>(undefined);
  const [, redraw] = useReducer(
    /** Reflects edits in the native dialog draft. @param previous - Draft revision. @returns Next revision. */
    (previous: number) => previous + 1,
    0,
  );
  useLayoutEffect(
    /** Returns focus to the field identified by native validation. @returns Nothing. */ () => {
      if (!warning && restore.current) {
        edits[restore.current].current?.focus({ preventScroll: true });
        restore.current = undefined;
      }
    },
  );

  /** Returns to the previously focused source input after reference picking. @returns Nothing. */
  function RefInputDone(): void {
    setCollapsed(undefined);
    edits[active].current?.focus({ preventScroll: true });
  }

  useStatisticsReferenceInput(
    referenceInput,
    model.document,
    /** Picks the actual range or its first cell through the native dialog model. @param range - Highlighted worksheet area. @returns Nothing. */
    (range) => {
      if (warning) return;
      if (!range.aStart.equals(range.aEnd)) setCollapsed(active);
      onReference(model.SetReference(active, range));
      redraw();
    },
    RefInputDone,
  );

  /** Acknowledges the error before sending focus back to its native field. @returns Nothing. */
  function DismissWarning(): void {
    if (warning) restore.current = warning.field;
    setWarning(undefined);
    onReference(undefined);
  }

  /** Renders a native reference edit beside its reference button. @param field - Source widget identity. @returns Reference edit row. */
  function ReferenceRow(field: TabOpReferenceField): React.JSX.Element {
    const label = labels[field];
    return (
      <div key={field} className="grid grid-cols-[8.5rem_1fr_auto] items-center gap-2">
        <label htmlFor={`calc-tabop-${field}`}>{label}:</label>
        <input
          id={`calc-tabop-${field}`}
          ref={edits[field]}
          className="office-dialog-input min-w-0"
          type="text"
          autoFocus={field === "formulas"}
          value={model.values[field]}
          onFocus={
            /** Activates the matching worksheet reference field. @param event - Focused edit. @returns Nothing. */ (
              event,
            ) => {
              if (active !== field) onReference(undefined);
              setActive(field);
              event.currentTarget.select();
            }
          }
          onChange={
            /** Updates the native draft and clears the previous highlight. @param event - Field edit. @returns Nothing. */ (
              event,
            ) => {
              model.values[field] = event.currentTarget.value;
              onReference(undefined);
              redraw();
            }
          }
        />
        <button
          type="button"
          className="office-dialog-secondary"
          aria-label={collapsed === field ? "Expand dialog" : `Select ${label.toLowerCase()}`}
          onClick={
            /** Collapses to the original RefEdit and switches focus. @returns Nothing. */ () => {
              if (collapsed === field) return RefInputDone();
              setActive(field);
              setCollapsed(field);
              edits[field].current?.focus({ preventScroll: true });
            }
          }
        >
          {collapsed === field ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
      </div>
    );
  }

  return (
    <>
      <form
        noValidate
        inert={warning !== undefined}
        role="dialog"
        aria-modal="false"
        aria-label={title}
        className="office-dialog-panel fixed right-6 top-36 z-[60] w-[28rem] max-w-[calc(100vw-2rem)]"
        onSubmit={
          /** Submits the native typed request or opens a validation warning. @param event - Form submission. @returns Nothing. */ (
            event,
          ) => {
            event.preventDefault();
            if (collapsed) return RefInputDone();
            const result = model.GetTabOpItem();
            if (result instanceof ScTabOpItem) onSubmit(result);
            else {
              onReference(undefined, false);
              setWarning(result);
            }
          }
        }
        onKeyDown={
          /** Returns from reference input or cancels the modeless child. @param event - Original keyboard gesture. @returns Nothing. */ (
            event,
          ) => {
            if (event.key !== "Escape") return;
            event.preventDefault();
            event.stopPropagation();
            if (collapsed) RefInputDone();
            else onCancel();
          }
        }
      >
        <DialogHeader title={title} onClose={onCancel} />
        <div className="office-dialog-body">
          <fieldset className="flex min-w-0 flex-col gap-2">
            {!collapsed && <legend className="mb-2 text-sm font-medium">Default Settings</legend>}
            {collapsed ? ReferenceRow(collapsed) : fields.map(ReferenceRow)}
          </fieldset>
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
          className="office-dialog-panel fixed left-1/2 top-1/3 z-[61] w-[min(24rem,calc(100vw-2rem))] -translate-x-1/2"
          onKeyDown={
            /** Closes the validation warning on Escape. @param event - Warning key input. @returns Nothing. */ (
              event,
            ) => {
              if (event.key !== "Escape") return;
              event.preventDefault();
              event.stopPropagation();
              DismissWarning();
            }
          }
        >
          <DialogHeader title={title} onClose={DismissWarning} />
          <p className="office-dialog-content text-sm">{warning.message}</p>
          <div className="office-dialog-actions">
            <button
              type="button"
              autoFocus
              className="office-dialog-primary"
              onClick={DismissWarning}
            >
              OK
            </button>
            <button type="button" className="office-dialog-secondary" onClick={DismissWarning}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </>
  );
}
