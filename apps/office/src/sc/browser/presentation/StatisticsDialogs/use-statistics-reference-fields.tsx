/** @fileoverview Shared input and output reference fields for native Calc statistics dialogs. */
import { useRef, useState, type Ref } from "react";
import { ScRange } from "../../../inc/address";
import type {
  ScStatisticsInputOutputDialog,
  StatisticsReferenceField,
} from "../../../source/ui/StatisticsDialogs/StatisticsInputOutputDialog";
import type { ScPrintReferenceInput } from "../ScPrintAreasDlg";
import { useStatisticsReferenceInput } from "./use-statistics-reference-input";

const fields = { input: "Input range:", output: "Results to:" } as const;

/** Shared native range draft used by the modeless statistics children. */
type ReferenceModel = Pick<
  ScStatisticsInputOutputDialog,
  "document" | "input" | "output" | "inputText" | "outputText" | "SetReference" | "SetText"
>;

/** Supplies the source paired reference fields and shared picker state. @param model - Current reference owner. @param referenceInput - Grid picker handle. @param onReference - Publishes the active range. @param redraw - Synchronizes dialog controls. @returns Native reference body. */
export function useStatisticsReferenceFields(
  model: ReferenceModel,
  referenceInput: Ref<ScPrintReferenceInput>,
  onReference: (range: ScRange | undefined) => void,
  redraw: () => void,
) {
  const [collapsed, setCollapsed] = useState<StatisticsReferenceField>();
  const active = useRef<StatisticsReferenceField>("output");
  const edits = useRef<Partial<Record<StatisticsReferenceField, HTMLInputElement | null>>>({});

  /** Publishes the active native reference after changing it. @param field - Active edit. @returns Nothing. */
  function UpdateReference(field: StatisticsReferenceField): void {
    const range = field === "input" ? model.input : model.output && new ScRange(model.output);
    onReference(range);
    redraw();
  }

  useStatisticsReferenceInput(
    referenceInput,
    model.document,
    /** Applies a native grid reference to the active edit. @param range - Picked range. @returns Nothing. */
    (range) => {
      model.SetReference(active.current, range);
      UpdateReference(active.current);
    },
    /** Reopens the original modeless window and restores field focus. @returns Nothing. */
    () => {
      setCollapsed(undefined);
      edits.current[active.current]?.focus({ preventScroll: true });
    },
  );

  /** Renders one original reference edit with its matching grid picking button. @param field - Source widget. @returns Data field. */
  function Reference(field: StatisticsReferenceField): React.JSX.Element | null {
    if (collapsed && collapsed !== field) return null;
    return (
      <div className="flex items-end gap-2">
        <label className="grow">
          {fields[field]}
          <input
            value={field === "input" ? model.inputText : model.outputText}
            autoFocus={field === "output"}
            className="office-input block w-full"
            ref={
              /** Retains the original reference edit. @param input - Native edit element. @returns Nothing. */
              (input) => {
                edits.current[field] = input;
              }
            }
            onFocus={
              /** Activates the original field and selects the existing text. @param event - Edit focus. @returns Nothing. */
              (event) => {
                active.current = field;
                event.currentTarget.select();
              }
            }
            onChange={
              /** Updates the original referenced area. @param event - Range edit. @returns Nothing. */
              (event) => {
                active.current = field;
                model.SetText(field, event.currentTarget.value);
                UpdateReference(field);
              }
            }
          />
        </label>
        <button
          type="button"
          className="office-dialog-secondary"
          aria-label={
            collapsed
              ? "Expand dialog"
              : field === "input"
                ? "Select input range"
                : "Select output range"
          }
          aria-expanded={!collapsed}
          onClick={
            /** Switches the original active ref edit and button state. @returns Nothing. */
            () => {
              active.current = field;
              setCollapsed(collapsed ? undefined : field);
              edits.current[field]?.focus({ preventScroll: true });
            }
          }
        >
          {collapsed ? "↕" : "↖"}
        </button>
      </div>
    );
  }

  return { Reference, collapsed, setCollapsed };
}
