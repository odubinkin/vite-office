/** @fileoverview Browser controls for the original Calc Delete Contents dialog. */
import { useState } from "react";
import { handleDialogControls, revealDialogOption } from "../../../vcl/browser/dialog-controls";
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
  const [pressed, setPressed] = useState<{ key: string; cancel: boolean }>();
  const title = "Delete Contents";
  return (
    <form
      onKeyDownCapture={
        /** VCL holds the default or cancel button until release. Escape can disarm a held OK. @param event - Dialog key. @returns Nothing. */
        (event) => {
          const key = event.key;
          if (key !== "Enter" && key !== "Escape") return handleDialogControls(event);
          if (event.defaultPrevented || event.nativeEvent.isComposing) return;
          event.preventDefault();
          event.stopPropagation();
          if (event.repeat) return;
          const cancel =
            key === "Escape" ||
            (event.target instanceof HTMLButtonElement && event.target.type === "button");
          setPressed(key === "Escape" && pressed && !pressed.cancel ? undefined : { key, cancel });
        }
      }
      onBlur={
        /** Losing focus releases the button without clicking. @returns Nothing. */ () =>
          setPressed(undefined)
      }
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
      onKeyUpCapture={
        /** Activates only a matching press and release. @param event - Released key. @returns Nothing. */
        (event) => {
          if (event.key !== "Enter" && event.key !== "Escape") return;
          event.preventDefault();
          event.stopPropagation();
          if (pressed?.key !== event.key) return;
          setPressed(undefined);
          if (pressed.cancel) onCancel();
          else event.currentTarget.requestSubmit();
        }
      }
    >
      <DialogHeader title={title} onClose={onCancel} />
      <div className="office-dialog-content">
        <fieldset className="@container space-y-3" onFocus={revealDialogOption}>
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
        <button
          type="button"
          className="office-dialog-secondary data-[held=true]:brightness-90"
          data-held={pressed?.cancel}
          onClick={onCancel}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="office-dialog-primary data-[held=true]:brightness-90"
          data-held={pressed?.cancel === false}
          autoFocus
        >
          OK
        </button>
      </div>
    </form>
  );
}
