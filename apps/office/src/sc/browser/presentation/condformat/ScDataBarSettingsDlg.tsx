/** @fileoverview Browser controls for the original databaroptions.ui dialog. */
import { useLayoutEffect, useRef, useState } from "react";
import { DialogHeader } from "../../../../framework/browser/presentation/DialogHeader";
import { ScAxisPosition, ScColorScaleEntryType } from "../../../inc/colorscale";
import type {
  ScDataBarOptions,
  ScDataBarSettingsDlg as Model,
} from "../../../source/ui/condformat/colorformat";
import {
  dataBarChoices,
  type ConditionalRuleDraft,
} from "../../../source/ui/condformat/condformatdlgentry";

const Stop = ScColorScaleEntryType;
const control = "min-w-0 rounded-md border border-slate-300 bg-white px-2 py-1";
const barColors = [
  ["positive", "Positive"],
  ["negative", "Negative"],
] as const;
const barLengths = [
  ["minLength", "Minimum bar length (%)"],
  ["maxLength", "Maximum bar length (%)"],
] as const;

/** The native options draft and response callbacks. */
interface Props {
  readonly model: Model;
  readonly onAccept: (data: Pick<ConditionalRuleDraft, "dataBar" | "stops">) => void;
  readonly onCancel: () => void;
}

/** Presents the original input values, colors, axis, lengths and value visibility. @param props - Options model and response callbacks. @returns Data Bar dialog. */
export function ScDataBarSettingsDlg({ model, onAccept, onCancel }: Props): React.JSX.Element {
  const [draft, setDraft] = useState(model.initial);
  const [warning, setWarning] = useState(false);
  const first = useRef<HTMLSelectElement>(null);
  const confirm = useRef<HTMLButtonElement>(null);
  const restoreConfirm = useRef(false);

  useLayoutEffect(
    /** Places focus in the original first field. @returns Nothing. */ () => first.current?.focus(),
    [],
  );

  /** Returns from the native warning to the editable options. @returns Nothing. */
  function dismissWarning(): void {
    restoreConfirm.current = true;
    setWarning(false);
  }

  useLayoutEffect(
    /** Moves focus between the settings and their warning. @returns Nothing. */ () => {
      if (!warning && restoreConfirm.current) {
        restoreConfirm.current = false;
        confirm.current?.focus();
      }
    },
    [warning],
  );

  /** Updates the local draft until the dialog is accepted. @param update - Edited fields. @returns Nothing. */
  function change(update: Partial<ScDataBarOptions>): void {
    setDraft({ ...draft, ...update });
  }

  return (
    <div className="fixed inset-0 z-[70] grid place-items-center bg-black/25">
      <form
        role="dialog"
        aria-modal="true"
        aria-label="Data Bar"
        inert={warning}
        aria-hidden={warning || undefined}
        data-office-modal-panel="true"
        className="office-dialog-form max-h-[95vh] w-[min(31rem,calc(100vw-2rem))] overflow-auto rounded-xl bg-white shadow-xl"
        onSubmit={
          /** Accepts valid settings or keeps the active dialog open with the original warning. @param event - Dialog submit. @returns Nothing. */ (
            event,
          ) => {
            event.preventDefault();
            const data = model.GetData(draft);
            if (data) onAccept(data);
            else setWarning(true);
          }
        }
        onKeyDown={
          /** Returns to the parent entry when Escape is pressed. @param event - Keyboard event. @returns Nothing. */ (
            event,
          ) => {
            if (event.key !== "Escape") return;
            event.preventDefault();
            event.stopPropagation();
            onCancel();
          }
        }
      >
        <DialogHeader title="Data Bar" onClose={onCancel} />
        <div className="office-dialog-content grid gap-3 text-sm">
          <fieldset className="grid gap-2">
            <legend className="font-semibold">Entry Values</legend>
            {draft.stops.map(
              /** Displays the original minimum or maximum entry. @param stop - Threshold. @param index - Endpoint index. @returns Entry controls. */ (
                stop,
                index,
              ) => {
                const name = index === 0 ? "Minimum" : "Maximum";
                /** Replaces only this threshold in the staged dialog. @param type - Chosen type. @param value - Entered value. @returns Nothing. */
                function update(type: ScColorScaleEntryType, value: string): void {
                  const stops = [...draft.stops];
                  stops[index] = { ...stop, type, value };
                  change({ stops });
                }
                return (
                  <div className="grid grid-cols-[auto_1fr_1fr] items-center gap-2" key={name}>
                    <span>{name}</span>
                    <select
                      aria-label={name + " type"}
                      className={control}
                      ref={index === 0 ? first : undefined}
                      value={stop.type}
                      onChange={
                        /** Applies the native type and seeds an empty numeric entry. @param event - Type selection. @returns Nothing. */ (
                          event,
                        ) => {
                          const type = Number(event.currentTarget.value);
                          const start =
                            type === Stop.PERCENT || type === Stop.PERCENTILE ? "50" : "0";
                          update(type, stop.value || (type > Stop.MAX ? start : ""));
                        }
                      }
                    >
                      {dataBarChoices.map(
                        /** Renders one original type choice. @param entry - Type and label. @returns Option. */ ([
                          type,
                          label,
                        ]) => (
                          <option key={type} value={type}>
                            {label}
                          </option>
                        ),
                      )}
                    </select>
                    <input
                      aria-label={name + " value"}
                      className={control}
                      disabled={stop.type <= Stop.MAX}
                      value={stop.value}
                      onChange={
                        /** Records the threshold input. @param event - Text input. @returns Nothing. */ (
                          event,
                        ) => update(stop.type, event.currentTarget.value)
                      }
                    />
                  </div>
                );
              },
            )}
          </fieldset>
          <fieldset className="grid grid-cols-3 gap-2">
            <legend className="font-semibold">Bar Colors</legend>
            {barColors.map(
              /** Renders an original sign color control. @param entry - Sign field and label. @returns Color input. */ ([
                key,
                label,
              ]) => (
                <label key={key} className="grid gap-1">
                  {label}
                  <input
                    type="color"
                    value={draft[key]}
                    onChange={
                      /** Records the changed sign color. @param event - Color input. @returns Nothing. */ (
                        event,
                      ) => change({ [key]: event.currentTarget.value })
                    }
                  />
                </label>
              ),
            )}
            <label className="grid gap-1">
              Fill
              <select
                className={control}
                value={draft.gradient ? "gradient" : "color"}
                onChange={
                  /** Selects solid fill or gradient. @param event - Fill selection. @returns Nothing. */ (
                    event,
                  ) => change({ gradient: event.currentTarget.value === "gradient" })
                }
              >
                <option value="color">Color</option>
                <option value="gradient">Gradient</option>
              </select>
            </label>
          </fieldset>
          <fieldset className="grid grid-cols-2 gap-2">
            <legend className="font-semibold">Axis</legend>
            <label className="grid gap-1">
              Position of vertical axis
              <select
                className={control}
                value={draft.axis}
                onChange={
                  /** Switches the original axis and restores lengths when the minimum is empty. @param event - Axis selection. @returns Nothing. */ (
                    event,
                  ) => {
                    const axis = Number(event.currentTarget.value);
                    change(
                      axis !== ScAxisPosition.AUTOMATIC && !draft.minLength
                        ? { axis, minLength: "0", maxLength: "100" }
                        : { axis },
                    );
                  }
                }
              >
                <option value={ScAxisPosition.AUTOMATIC}>Automatic</option>
                <option value={ScAxisPosition.MIDDLE}>Middle</option>
                <option value={ScAxisPosition.NONE}>None</option>
              </select>
            </label>
            <label className="grid gap-1">
              Color of vertical axis
              <input
                type="color"
                value={draft.axisColor}
                onChange={
                  /** Records the native axis color. @param event - Color input. @returns Nothing. */ (
                    event,
                  ) => change({ axisColor: event.currentTarget.value })
                }
              />
            </label>
          </fieldset>
          <fieldset
            className="grid grid-cols-2 gap-2"
            disabled={draft.axis === ScAxisPosition.AUTOMATIC}
          >
            <legend className="font-semibold">Bar Lengths</legend>
            {barLengths.map(
              /** Renders an original length input. @param entry - Length field and label. @returns Input. */ ([
                key,
                label,
              ]) => (
                <label key={key} className="grid gap-1">
                  {label}
                  <input
                    className={control}
                    value={draft[key]}
                    onChange={
                      /** Records one length in workbook numeric spelling. @param event - Length input. @returns Nothing. */ (
                        event,
                      ) => change({ [key]: event.currentTarget.value })
                    }
                  />
                </label>
              ),
            )}
          </fieldset>
          <label className="flex gap-2">
            <input
              type="checkbox"
              checked={draft.onlyBar}
              onChange={
                /** Updates the original cell value visibility. @param event - Toggle. @returns Nothing. */ (
                  event,
                ) => change({ onlyBar: event.currentTarget.checked })
              }
            />
            Display bar only
          </label>
        </div>
        <div className="office-dialog-actions">
          <button type="button" className="office-dialog-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button ref={confirm} type="submit" className="office-dialog-primary">
            OK
          </button>
        </div>
      </form>
      {warning && (
        <div
          role="alertdialog"
          aria-modal="true"
          aria-label="Data Bar"
          className="office-dialog-panel absolute max-w-[calc(100vw-2rem)]"
          onKeyDown={
            /** Dismisses the warning without closing settings. @param event - Keyboard event. @returns Nothing. */ (
              event,
            ) => {
              if (event.key !== "Escape") return;
              event.preventDefault();
              event.stopPropagation();
              dismissWarning();
            }
          }
        >
          <DialogHeader title="Data Bar" onClose={dismissWarning} />
          <p className="px-4 py-3">The minimum value must be less than the maximum value.</p>
          <div className="office-dialog-actions">
            <button
              type="button"
              className="office-dialog-primary"
              autoFocus
              onClick={dismissWarning}
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
