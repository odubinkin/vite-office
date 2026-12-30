/** @fileoverview Browser presentation of the original Calc Fill Series groups. */
import { useLayoutEffect, useRef, useState } from "react";
import { useDialogButtonKeys, revealDialogOption } from "../../../vcl/browser/dialog-controls";
import { DialogHeader } from "../../../framework/browser/presentation/DialogHeader";
import { FillCmd, FillDateCmd, FillDir } from "../../inc/global";
import { CheckFillSeriesValues, type FillSeriesFields } from "../../source/ui/miscdlgs/filldlg";
import type { FillSeriesDialogs } from "../workflows/calc-fill-series-workflow";
import { useCalcDialog } from "./use-calc-dialog";

const directions = [
  [FillDir.FILL_TO_BOTTOM, "Down", "Alt+D"],
  [FillDir.FILL_TO_RIGHT, "Right", "Alt+R"],
  [FillDir.FILL_TO_TOP, "Up", "Alt+U"],
  [FillDir.FILL_TO_LEFT, "Left", "Alt+L"],
] as const;
const commands = [
  [FillCmd.FILL_LINEAR, "Linear", "Alt+N"],
  [FillCmd.FILL_GROWTH, "Growth", "Alt+G"],
  [FillCmd.FILL_DATE, "Date", "Alt+T"],
  [FillCmd.FILL_AUTO, "AutoFill", "Alt+A"],
] as const;
const units = [
  [FillDateCmd.FILL_DAY, "Day", "Alt+Y"],
  [FillDateCmd.FILL_WEEKDAY, "Weekday", "Alt+W"],
  [FillDateCmd.FILL_MONTH, "Month", "Alt+M"],
  [FillDateCmd.FILL_YEAR, "Year", "Alt+E"],
] as const;
const numbers = [
  ["start", "Start value", "Alt+S"],
  ["end", "End value", "Alt+V"],
  ["increment", "Increment", "Alt+C"],
] as const;
const heading = "Fill Series";
const inputClass = "office-dialog-input w-full";

/** Properties of one original radio group. */
interface GroupProps {
  readonly field: "direction" | "command" | "unit";
  readonly title: string;
  readonly choices: readonly (readonly [number, string, string])[];
  readonly value: number;
  readonly disabled?: boolean;
  readonly disableChoice?: (choice: number) => boolean;
  readonly setValue: (value: number) => void;
}

/** Renders a source weld radio group with native browser controls. @param props - Group values and state. @returns Accessible field set. */
function SeriesRadioGroup({
  field,
  title,
  choices,
  value,
  disabled,
  disableChoice,
  setValue,
}: GroupProps): React.JSX.Element {
  return (
    <fieldset
      onFocus={revealDialogOption}
      className="space-y-1 rounded border border-slate-300 px-3 pb-2"
      disabled={disabled}
    >
      <legend>{title}</legend>
      {choices.map(
        /** Projects one original radio. @param entry - Enum value and source label. @returns Radio control. */
        ([id, label, shortcut]) => (
          <label key={id} className="flex items-center gap-2">
            <input
              type="radio"
              name={field}
              autoFocus={field === "direction" && id === value}
              aria-keyshortcuts={shortcut}
              checked={id === value}
              disabled={disableChoice?.(id)}
              onChange={/** Selects the native value. @returns Nothing. */ () => setValue(id)}
            />
            {label}
          </label>
        ),
      )}
    </fieldset>
  );
}

/** Keeps the original dialog's input state while it is open. */
interface Props {
  readonly dialogs: FillSeriesDialogs;
  readonly pending: NonNullable<ReturnType<FillSeriesDialogs["GetSnapshot"]>>;
}

/** Renders the native direction, series type, time unit and value controls. @param props - Active dialog request. @returns Modal. */
function ScFillSeriesDlg({ dialogs, pending }: Props): React.JSX.Element {
  const { handlers, heldCancel } = useDialogButtonKeys();
  const { request, id } = pending;
  const [fields, setFields] = useState<FillSeriesFields>(request.initial);
  const [invalid, setInvalid] = useState<"start" | "end" | "increment">();
  const [warning, setWarning] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  useLayoutEffect(
    /** Restore focus only after the underlying controls become interactive again. @returns Nothing. */
    () => {
      if (!warning && invalid)
        form.current?.querySelector<HTMLInputElement>(`[name="${invalid}"]`)?.focus();
    },
    [warning, invalid],
  );
  const dismissWarning =
    /** Returns focus after acknowledging the warning. @returns Nothing. */ (): void => {
      setWarning(false);
    };
  const cancel =
    /** Closes the source request from Cancel or Escape. @returns Nothing. */ (): void => {
      dialogs.Cancel(id);
    };
  return (
    <form
      {...(warning ? {} : handlers)}
      ref={form}
      role="dialog"
      aria-label={heading}
      aria-modal="true"
      data-office-modal-panel="true"
      className="office-dialog-panel fixed left-1/2 top-1/2 z-50 w-[31rem] max-w-[calc(100vw-1rem)] -translate-x-1/2 -translate-y-1/2"
      onKeyDown={
        /** Cancels from the source modal Escape action. @param event - Keyboard event. @returns Nothing. */
        (event) => {
          if (warning && event.key === "Tab") {
            event.preventDefault();
            event.stopPropagation();
            return;
          }
          if (event.key !== "Escape") return;
          event.preventDefault();
          event.stopPropagation();
          if (warning) dismissWarning();
          else cancel();
        }
      }
      onSubmit={
        /** Validates the current fields and keeps the first invalid widget focused. @param event - Form event. @returns Nothing. */
        (event) => {
          event.preventDefault();
          if (warning) return;
          const result = CheckFillSeriesValues(request, fields);
          if ("invalid" in result) {
            setInvalid(result.invalid);
            setWarning(true);
          } else dialogs.Complete(id, result);
        }
      }
    >
      <DialogHeader title={heading} onClose={cancel} closeDisabled={warning} />
      <div className="office-dialog-body space-y-4" inert={warning}>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,8rem),1fr))] gap-3">
          <SeriesRadioGroup
            field="direction"
            title="Direction"
            choices={directions}
            value={fields.direction}
            disableChoice={
              /** Applies native horizontal and vertical admission. @param choice - Direction. @returns Whether disabled. */
              (choice) =>
                choice === FillDir.FILL_TO_BOTTOM || choice === FillDir.FILL_TO_TOP
                  ? request.height === 1
                  : request.width === 1
            }
            setValue={
              /** Updates the original direction field. @param direction - Native value. @returns Nothing. */
              (direction) => setFields({ ...fields, direction })
            }
          />
          <SeriesRadioGroup
            field="command"
            title="Series Type"
            choices={commands}
            value={fields.command}
            setValue={
              /** Updates the original sequence mode. @param command - Native value. @returns Nothing. */
              (command) => setFields({ ...fields, command })
            }
          />
          <SeriesRadioGroup
            field="unit"
            title="Time Unit"
            choices={units}
            value={fields.unit}
            disabled={fields.command !== FillCmd.FILL_DATE}
            setValue={
              /** Updates the original calendar unit. @param unit - Native value. @returns Nothing. */
              (unit) => setFields({ ...fields, unit })
            }
          />
        </div>
        <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-2">
          {numbers.map(
            /** Renders each source text input and its original sensitivity. @param field - Input name and native label. @returns Field row. */
            ([name, label, shortcut]) => (
              <label key={name} className="contents">
                <span>{label}</span>
                <input
                  className={inputClass}
                  name={name}
                  aria-keyshortcuts={shortcut}
                  value={fields[name]}
                  disabled={
                    name === "start"
                      ? request.width > 1 && request.height > 1
                      : fields.command === FillCmd.FILL_AUTO
                  }
                  aria-invalid={invalid === name || undefined}
                  onChange={
                    /** Retains the raw field until native acceptance. @param event - Input change. @returns Nothing. */
                    (event) => {
                      setFields({ ...fields, [name]: event.target.value });
                      if (invalid === name) setInvalid(undefined);
                    }
                  }
                />
              </label>
            ),
          )}
        </div>
      </div>
      <div className="office-dialog-actions" inert={warning}>
        <button type="button" className="office-dialog-secondary mr-auto" disabled>
          Help
        </button>
        <button type="button" className="office-dialog-secondary" onClick={cancel}>
          Cancel
        </button>
        <button
          type="submit"
          className="office-dialog-primary data-[held=true]:brightness-90"
          data-held={heldCancel === false}
        >
          OK
        </button>
      </div>
      {warning && (
        <section
          role="alertdialog"
          aria-label="Invalid value"
          aria-modal="true"
          className="office-dialog-panel absolute left-1/2 top-1/2 z-10 w-[19rem] -translate-x-1/2 -translate-y-1/2"
        >
          <DialogHeader title="Fill Series" onClose={dismissWarning} />
          <p className="office-dialog-content text-sm">Invalid value</p>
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
        </section>
      )}
    </form>
  );
}

/** Mounts the active Fill Series request. @param props - Worksheet dialog owner. @returns Active native modal, if present. */
export function ScFillSeriesDialogHost({
  dialogs,
}: Pick<Props, "dialogs">): React.JSX.Element | null {
  const pending = useCalcDialog(dialogs);
  return pending ? <ScFillSeriesDlg key={pending.id} dialogs={dialogs} pending={pending} /> : null;
}
