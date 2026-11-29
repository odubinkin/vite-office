/** @fileoverview Browser implementation of the original Create Scenario dialog. */
import { useId, useLayoutEffect, useRef, useState } from "react";
import { DialogHeader } from "../../../../framework/browser/presentation/DialogHeader";
import { Color } from "../../../../tools/inc/color";
import { ScScenarioFlags } from "../../../inc/global";
import type { ScNewScenarioDlg as Model, ScScenarioData } from "../../../source/ui/dbgui/scendlg";

const settings = [
  [ScScenarioFlags.TwoWay, "Copy back"],
  [ScScenarioFlags.CopyAll, "Copy entire sheet"],
  [ScScenarioFlags.Protected, "Prevent changes"],
] as const;
const control = "rounded border border-slate-300 px-2 py-1";

/** Presents the original name, comment and scenario option controls. @param props - Staged model and response. @returns Create Scenario dialog. */
export function ScNewScenarioDlg({
  model,
  onAccept,
  onCancel,
}: {
  readonly model: Model;
  readonly onAccept: (data: ScScenarioData) => void;
  readonly onCancel: () => void;
}): React.JSX.Element {
  const [draft, setDraft] = useState(model.initial);
  const [error, setError] = useState<string>();
  const nameInput = useRef<HTMLInputElement>(null);
  const framed = !!(draft.flags & ScScenarioFlags.ShowFrame);

  const messageId = useId();
  const restoreName = useRef(false);
  /** Dismisses the name warning and returns focus to its original input. @returns Nothing. */
  function dismissWarning(): void {
    restoreName.current = true;
    setError(undefined);
  }

  useLayoutEffect(
    /** Focuses the scenario name after the warning closes. @returns Nothing. */ () => {
      if (!error && restoreName.current) {
        restoreName.current = false;
        nameInput.current?.focus();
      }
    },
    [error],
  );

  /** Changes one original scenario option bit. @param flag - Scenario option. @param enabled - Checkbox state. @returns Nothing. */
  function toggle(flag: ScScenarioFlags, enabled: boolean): void {
    setDraft({ ...draft, flags: enabled ? draft.flags | flag : draft.flags & ~flag });
  }

  const editor = (
    <form
      className="office-dialog-panel fixed left-1/2 top-16 z-[60] w-[min(32rem,calc(100vw-2rem))] -translate-x-1/2"
      role="dialog"
      aria-label={model.title}
      inert={!!error}
      aria-hidden={error ? true : undefined}
      aria-modal="true"
      data-office-modal-panel="true"
      onSubmit={
        /** Validates the native sheet name before accepting. @param event - Submit event. @returns Nothing. */ (
          event,
        ) => {
          event.preventDefault();
          const result = model.ValidateName(draft.name);
          if ("error" in result) {
            setDraft({ ...draft, name: draft.name.replace(/^ +| +$/gu, "") });
            setError(result.error);
          } else onAccept({ ...draft, name: result.name });
        }
      }
      onKeyDown={
        /** Exits the original modal without creating a scenario. @param event - Keyboard event. @returns Nothing. */ (
          event,
        ) => {
          event.stopPropagation();
          if (event.key === "Escape") {
            event.preventDefault();
            onCancel();
          }
        }
      }
    >
      <DialogHeader title={model.title} onClose={onCancel} />
      <div className="office-dialog-content grid gap-3 text-sm">
        <label className="grid gap-1">
          Name of Scenario
          <input
            ref={nameInput}
            autoFocus
            value={draft.name}
            aria-invalid={!!error}
            className={control}
            onChange={
              /** Stages the sheet name and dismisses a prior validation. @param event - Text change. @returns Nothing. */ (
                event,
              ) => {
                setDraft({ ...draft, name: event.currentTarget.value });
                setError(undefined);
              }
            }
          />
        </label>
        <label className="grid gap-1">
          Comment
          <textarea
            rows={6}
            className={control}
            value={draft.comment}
            onChange={
              /** Updates the original multiline comment. @param event - Text change. @returns Nothing. */ (
                event,
              ) => setDraft({ ...draft, comment: event.currentTarget.value })
            }
          />
        </label>
        <fieldset className="grid gap-2">
          <legend className="font-medium">Settings</legend>
          <div className="flex items-center gap-4">
            <label className="flex gap-2">
              <input
                type="checkbox"
                checked={framed}
                onChange={
                  /** Enables or disables the original border and color controls. @param event - Checkbox change. @returns Nothing. */ (
                    event,
                  ) => toggle(ScScenarioFlags.ShowFrame, event.currentTarget.checked)
                }
              />
              Display border
            </label>
            <input
              type="color"
              aria-label="Border color"
              disabled={!framed}
              value={"#" + (draft.color.toUInt32() & 0xffffff).toString(16).padStart(6, "0")}
              onChange={
                /** Stages the original scenario color. @param event - Color picker. @returns Nothing. */ (
                  event,
                ) =>
                  setDraft({
                    ...draft,
                    color: new Color(Number.parseInt(event.currentTarget.value.slice(1), 16)),
                  })
              }
            />
          </div>
          {settings.map(
            /** Renders an original setting checkbox. @param entry - Native bit and caption. @returns Setting. */ ([
              flag,
              label,
            ]) => (
              <label key={flag} className="flex gap-2">
                <input
                  type="checkbox"
                  checked={!!(draft.flags & flag)}
                  onChange={
                    /** Changes one original option bit. @param event - Checkbox change. @returns Nothing. */ (
                      event,
                    ) => toggle(flag, event.currentTarget.checked)
                  }
                />
                {label}
              </label>
            ),
          )}
        </fieldset>
      </div>
      <div className="office-dialog-actions">
        <button type="button" onClick={onCancel} className="office-dialog-secondary">
          Cancel
        </button>
        <button type="submit" className="office-dialog-primary">
          OK
        </button>
      </div>
    </form>
  );
  return (
    <>
      {editor}
      {error && (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-black/25">
          <div
            role="alertdialog"
            aria-label="Scenario name"
            aria-describedby={messageId}
            aria-modal="true"
            className="office-dialog-panel min-w-64"
            onKeyDown={
              /** Keeps Escape in the native name warning. @param event - Keyboard event. @returns Nothing. */ (
                event,
              ) => {
                event.stopPropagation();
                if (event.key === "Escape") {
                  event.preventDefault();
                  dismissWarning();
                }
              }
            }
          >
            <DialogHeader title="Scenario name" onClose={dismissWarning} />
            <p className="office-dialog-content text-sm" id={messageId}>
              {error}
            </p>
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
        </div>
      )}
    </>
  );
}

/** Presents the original confirmation for extending or deleting a scenario. @param props - Reply handlers. @returns Yes or No question. */
export function ScExtendScenarioDlg({
  deleting = false,
  onAccept,
  onCancel,
}: {
  readonly deleting?: boolean;
  readonly onAccept: () => void;
  readonly onCancel: () => void;
}): React.JSX.Element {
  const title = deleting ? "Delete Scenario" : "Extend Scenario";
  return (
    <form
      className="office-dialog-panel fixed left-1/2 top-1/3 z-[60] w-[min(26rem,calc(100vw-2rem))] -translate-x-1/2"
      role="alertdialog"
      aria-label={title}
      aria-modal="true"
      data-office-modal-panel="true"
      onSubmit={
        /** Applies the checked selection. @param event - Submit event. @returns Nothing. */ (
          event,
        ) => {
          event.preventDefault();
          onAccept();
        }
      }
      onKeyDown={
        /** Keeps worksheet shortcuts outside the native question. @param event - Keyboard event. @returns Nothing. */ (
          event,
        ) => {
          event.stopPropagation();
          if (event.key === "Escape") {
            event.preventDefault();
            onCancel();
          }
        }
      }
    >
      <DialogHeader title={title} onClose={onCancel} />
      <p className="office-dialog-content text-sm">
        {deleting
          ? "Are you sure you want to delete the selected scenario?"
          : "Add selected ranges to current scenario?"}
      </p>
      <div className="office-dialog-actions">
        <button type="button" onClick={onCancel} className="office-dialog-secondary">
          No
        </button>
        <button type="submit" autoFocus className="office-dialog-primary">
          Yes
        </button>
      </div>
    </form>
  );
}
