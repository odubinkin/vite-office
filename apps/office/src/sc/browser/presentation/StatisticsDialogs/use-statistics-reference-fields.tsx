/** @fileoverview Shared input and output reference fields for native Calc statistics dialogs. */
import { useRef, useState, type Ref } from "react";
import { ScReferenceRow } from "../ScReferenceRow";
import { ScRange } from "../../../inc/address";
import type {
  ScStatisticsInputOutputDialog,
  StatisticsReferenceField,
} from "../../../source/ui/StatisticsDialogs/StatisticsInputOutputDialog";
import {
  ScStatisticsTwoVariableDialog,
  type TwoVariableReferenceField,
} from "../../../source/ui/StatisticsDialogs/StatisticsTwoVariableDialog";
import type { ScPrintReferenceInput } from "../ScPrintAreasDlg";
import { useStatisticsReferenceInput } from "./use-statistics-reference-input";

const fields = {
  input: ["Input range:", "Select input range"],
  output: ["Results to:", "Select output range"],
  variable1: ["Variable 1 range:", "Select Variable 1 range"],
  variable2: ["Variable 2 range:", "Select Variable 2 range"],
} as const;

/** The native fields of a paired or two-variable statistical report. */
type ReferenceField = StatisticsReferenceField | TwoVariableReferenceField;

/** Shared native range draft used by the modeless statistics children. */
type ReferenceModel = Pick<
  ScStatisticsInputOutputDialog,
  "document" | "input" | "output" | "inputText" | "outputText" | "SetReference" | "SetText"
>;

/** Supplies the source paired reference fields and shared picker state. @param model - Current reference owner. @param referenceInput - Grid picker handle. @param onReference - Publishes the active range. @param redraw - Synchronizes dialog controls. @returns Native reference body. */
export function useStatisticsReferenceFields(
  model: ReferenceModel | ScStatisticsTwoVariableDialog,
  referenceInput: Ref<ScPrintReferenceInput>,
  onReference: (range: ScRange | undefined) => void,
  redraw: () => void,
) {
  const [manual, setCollapsed] = useState<ReferenceField>();
  const [temporary, setTemporary] = useState<ReferenceField>();
  const collapsed = manual ?? temporary;
  const active = useRef<ReferenceField>("output");
  const edits = useRef<Partial<Record<ReferenceField, HTMLInputElement | null>>>({});

  /** Publishes the active native reference after changing it. @param field - Active edit. @returns Nothing. */
  function UpdateReference(field: ReferenceField): void {
    const range =
      model instanceof ScStatisticsTwoVariableDialog
        ? field !== "input" && model.GetReference(field)
        : field === "input"
          ? model.input
          : model.output && new ScRange(model.output);
    onReference(range || undefined);
    redraw();
  }

  useStatisticsReferenceInput(
    referenceInput,
    model.document,
    /** Applies a native grid reference to the active edit. @param range - Picked range. @returns Nothing. */
    (range) => {
      const field = active.current;
      if (!range.aStart.equals(range.aEnd)) setTemporary(field);
      if (model instanceof ScStatisticsTwoVariableDialog) {
        if (field !== "input") model.SetReference(field, range);
      } else if (field === "input" || field === "output") model.SetReference(field, range);
      UpdateReference(field);
    },
    /** Ends only automatic collapse, preserving explicit RefButton activation. @returns Nothing. */
    () => {
      setTemporary(undefined);
      edits.current[active.current]?.focus({ preventScroll: true });
    },
  );

  /** Renders one original reference edit with its matching grid picking button. @param field - Source widget. @returns Data field. */
  function Reference(field: ReferenceField): React.JSX.Element {
    const value =
      model instanceof ScStatisticsTwoVariableDialog
        ? field === "input"
          ? undefined
          : model.referenceText[field]
        : field === "input"
          ? model.inputText
          : model.outputText;
    return (
      <div
        hidden={!!collapsed && collapsed !== field}
        onFocus={
          /** Both the edit and its reference button select the same field. @returns Nothing. */
          () => {
            active.current = field;
            const edit = edits.current[field];
            edit?.setSelectionRange(0, edit.value.length);
          }
        }
      >
        <ScReferenceRow
          collapsed={collapsed === field}
          label={collapsed ? "Expand dialog" : fields[field][1]}
          onCollapse={
            /** Toggles the explicit picker. @param shrink - New state. @returns Nothing. */ (
              shrink,
            ) => setCollapsed(shrink ? field : undefined)
          }
        >
          <label className="grow">
            {fields[field][0]}
            <input
              value={value ?? ""}
              autoFocus={field === "output"}
              className="office-input block w-full"
              ref={
                /** Retains the original reference edit. @param input - Native edit element. @returns Nothing. */
                (input) => {
                  edits.current[field] = input;
                }
              }
              onChange={
                /** Updates the original referenced area. @param event - Range edit. @returns Nothing. */
                (event) => {
                  active.current = field;
                  const value = event.currentTarget.value;
                  if (model instanceof ScStatisticsTwoVariableDialog) {
                    if (field !== "input") model.SetText(field, value);
                  } else if (field === "input" || field === "output") model.SetText(field, value);
                  UpdateReference(field);
                }
              }
            />
          </label>
        </ScReferenceRow>
      </div>
    );
  }

  return { Reference, collapsed, setCollapsed };
}
