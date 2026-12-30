/** @fileoverview Browser controls for the original Calc Delete Contents dialog. */
import { useEffect, useState } from "react";
import { useDialogButtonKeys, revealDialogOption } from "../../../vcl/browser/dialog-controls";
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
  const { heldCancel, handlers } = useDialogButtonKeys(onCancel);
  const title = "Delete Contents";
  const [showKeys, setShowKeys] = useState(false);
  useEffect(
    /** Clear accelerator cues if the window loses the modifier release. @returns Listener cleanup. */ () => {
      if (!showKeys) return;
      /** Hides the mnemonic letters. @returns Nothing. */
      function hide(): void {
        setShowKeys(false);
      }
      window.addEventListener("blur", hide);
      return /** Detaches the listener. @returns Nothing. */ () =>
        window.removeEventListener("blur", hide);
    },
    [showKeys],
  );

  /** Underlines the resource mnemonic without splitting the label into flex items. @param text - Visible caption. @param key - Shortcut letter. @returns Caption. */
  function caption(text: string, key: string): React.JSX.Element {
    const index = text.toUpperCase().indexOf(key);
    return (
      <span>
        {showKeys && index >= 0 ? (
          <>
            {text.slice(0, index)}
            <u>{text[index]}</u>
            {text.slice(index + 1)}
          </>
        ) : (
          text
        )}
      </span>
    );
  }
  return (
    <form
      {...handlers}
      role="dialog"
      aria-label={title}
      aria-description="Specifies the contents to be deleted from the active cell or from a selected cell range."
      onKeyDown={
        /** Displays accelerators while Alt is down. @param event - Modifier press. @returns Nothing. */
        (event) => {
          if (event.key === "Alt" && !event.getModifierState("AltGraph")) setShowKeys(true);
        }
      }
      onKeyUp={
        /** Restores plain labels after releasing Alt. @param event - Modifier release. @returns Nothing. */
        (event) => {
          if (event.key === "Alt") setShowKeys(false);
        }
      }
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
    >
      <DialogHeader title={title} onClose={onCancel} />
      <div className="office-dialog-content">
        <fieldset className="@container space-y-3" onFocus={revealDialogOption}>
          <legend className="px-1">Selection</legend>
          <label className="flex items-center gap-2">
            <input
              id="deleteall"
              aria-label="Delete all"
              aria-description="Deletes all content from the selected cell range."
              aria-keyshortcuts="Alt+A"
              type="checkbox"
              checked={selection.all}
              onChange={
                /** Toggles the master checkbox and keeps individual choices. @param event - Checkbox event. @returns Nothing. */ (
                  event,
                ) => setSelection({ ...selection, all: event.currentTarget.checked })
              }
            />
            {caption("Delete all", "A")}
          </label>
          <div className="grid grid-cols-1 gap-x-4 gap-y-2 @min-[15rem]:grid-cols-2">
            {deleteContentsChecks.map(
              /** Renders a native category. @param check - Original checkbox. @returns Checkbox control. */ ({
                id,
                mnemonic,
                description,
                flag,
                label,
              }) => (
                <label className="flex items-center gap-2 has-[:disabled]:opacity-50" key={id}>
                  <input
                    id={id}
                    aria-label={label}
                    aria-description={description}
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
                  {caption(label, mnemonic)}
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
          data-held={heldCancel}
          onClick={onCancel}
        >
          Cancel
        </button>
        <button
          type="submit"
          value="accept"
          className="office-dialog-primary data-[held=true]:brightness-90"
          data-held={heldCancel === false}
          autoFocus
        >
          OK
        </button>
      </div>
    </form>
  );
}
