/** @fileoverview Browser controls for the original Calc Delete Contents dialog. */
import { useState } from "react";
import { handleDialogControls } from "../../../vcl/browser/dialog-controls";
import { DialogHeader } from "../../../framework/browser/presentation/DialogHeader";
import {
  deleteContentsChecks,
  type ScDeleteContentsDlg as NativeDialog,
  type ScDeleteContentsSelection,
} from "../../source/ui/miscdlgs/delcodlg";

/** Native dialog request and modal response handlers. */
interface Props {
  readonly model: NativeDialog;
  readonly onCancel: () => void;
  readonly onSubmit: (selection: ScDeleteContentsSelection) => void;
}

/** Renders the native Selection group and its master checkbox. @param props - Dialog model and completion. @returns Dialog. */
export function ScDeleteContentsDlg({ model, onCancel, onSubmit }: Props): React.JSX.Element {
  const [selection, setSelection] = useState(model.initial);
  const title = "Delete Contents";
  return (
    <form
      onKeyDownCapture={handleDialogControls}
      role="dialog"
      aria-label={title}
      aria-modal="true"
      data-office-modal="true"
      className="office-dialog-panel fixed left-1/2 top-1/2 z-[60] w-[26rem] max-w-[calc(100vw-1rem)] -translate-x-1/2 -translate-y-1/2"
      onSubmit={
        /** Completes the native dialog with its checkbox state. @param event - Browser form event. @returns Nothing. */ (
          event,
        ) => {
          event.preventDefault();
          onSubmit(selection);
        }
      }
      onKeyDown={
        /** Cancels the dialog from the original Escape key. @param event - Browser key event. @returns Nothing. */ (
          event,
        ) => {
          if (event.key !== "Escape") return;
          event.preventDefault();
          event.stopPropagation();
          onCancel();
        }
      }
    >
      <DialogHeader title={title} onClose={onCancel} />
      <div className="office-dialog-content">
        <fieldset
          className="@container space-y-3"
          onFocus={
            /** Keeps the whole option visible when keyboard focus reaches a clipped checkbox. @param event - Focused control. @returns Nothing. */
            (event) => {
              if (event.target.matches(":focus-visible"))
                event.target
                  .closest("label")
                  ?.scrollIntoView?.({ block: "nearest", inline: "nearest" });
            }
          }
        >
          <legend className="px-1">Selection</legend>
          <label className="flex items-center gap-2">
            <input
              id="deleteall"
              aria-keyshortcuts="Alt+A"
              type="checkbox"
              checked={selection.all}
              onChange={
                /** Toggles the master checkbox and keeps individual choices. @param event - Checkbox event. @returns Nothing. */ (
                  event,
                ) => setSelection({ ...selection, all: event.currentTarget.checked })
              }
            />
            Delete all
          </label>
          <div className="grid grid-cols-1 gap-x-4 gap-y-2 @min-[15rem]:grid-cols-2">
            {deleteContentsChecks.map(
              /** Renders a native category. @param check - Original checkbox. @returns Checkbox control. */ ({
                id,
                mnemonic,
                flag,
                label,
              }) => (
                <label className="flex items-center gap-2 has-[:disabled]:opacity-50" key={id}>
                  <input
                    id={id}
                    aria-keyshortcuts={`Alt+${mnemonic}`}
                    type="checkbox"
                    checked={(selection.flags & flag) === flag}
                    disabled={selection.all || (id === "objects" && model.objectsDisabled)}
                    onChange={
                      /** Updates the original category flags. @param event - Checkbox event. @returns Nothing. */ (
                        event,
                      ) =>
                        setSelection({
                          ...selection,
                          flags: event.currentTarget.checked
                            ? selection.flags | flag
                            : selection.flags & ~flag,
                        })
                    }
                  />
                  {label}
                </label>
              ),
            )}
          </div>
        </fieldset>
      </div>
      <div className="office-dialog-actions">
        <button type="button" className="office-dialog-secondary mr-auto" disabled>
          Help
        </button>
        <button type="button" className="office-dialog-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="office-dialog-primary" autoFocus>
          OK
        </button>
      </div>
    </form>
  );
}
