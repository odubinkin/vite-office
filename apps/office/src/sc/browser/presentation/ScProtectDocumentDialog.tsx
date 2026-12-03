/** @fileoverview Browser projection of the Sfx password dialog used by FID_PROTECT_DOC. */
import { Eye, EyeOff } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { DialogHeader } from "../../../framework/browser/presentation/DialogHeader";

/** Workbook password dialog direction and completion handlers. */
interface Props {
  readonly protect: boolean;
  readonly onCancel: () => void;
  readonly onSubmit: (password: string) => void;
}

/** One password entry and its edited value. */
interface PasswordEntryProps {
  readonly label: string;
  readonly value: string;
  readonly autoComplete: string;
  readonly entryRef: React.RefObject<HTMLInputElement | null>;
  readonly onChange: (value: string) => void;
}

/** Renders one masked Sfx field with its independent visibility switch. @param props - Field and edit state. @returns Password control. */
function PasswordEntry({
  label,
  value,
  autoComplete,
  entryRef,
  onChange,
}: PasswordEntryProps): React.JSX.Element {
  const id = useId();
  const [visible, setVisible] = useState(false);
  return (
    <div className="grid grid-cols-[10rem_1fr_auto] items-center gap-2">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        ref={entryRef}
        type={visible ? "text" : "password"}
        autoComplete={autoComplete}
        value={value}
        onChange={
          /** Reads the field value as entered. @param event - Change event. @returns Nothing. */
          (event) => onChange(event.currentTarget.value)
        }
        className="min-w-0 rounded-md border border-slate-300 px-3 py-2"
      />
      <button
        type="button"
        aria-label={`Show characters for ${label}`}
        aria-pressed={visible}
        className="office-dialog-secondary"
        onClick={
          /** Switches the field mask and returns to the entry. @returns Nothing. */
          () => {
            setVisible(!visible);
            entryRef.current?.focus();
          }
        }
      >
        {visible ? <EyeOff size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />}
      </button>
    </div>
  );
}

/** Renders the native workbook password or confirmation warning. @param props - Command direction and result handlers. @returns Modal dialog. */
export function ScProtectDocumentDialog({ protect, onCancel, onSubmit }: Props): React.JSX.Element {
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [warning, setWarning] = useState(false);
  const passwordEntry = useRef<HTMLInputElement>(null);
  const confirmationEntry = useRef<HTMLInputElement>(null);
  const focusConfirmation = useRef(false);

  useEffect(
    /** Restores input focus after dismissing the confirmation warning. @returns Nothing. */
    () => {
      if (warning) return;
      const target = focusConfirmation.current ? confirmationEntry : passwordEntry;
      target.current?.focus();
    },
    [warning],
  );

  /** Clears and refocuses the confirmation after acknowledging the native warning. @returns Nothing. */
  function dismissWarning(): void {
    setConfirmation("");
    focusConfirmation.current = true;
    setWarning(false);
  }

  const title = warning
    ? "Faulty password confirmation"
    : protect
      ? "Protect Spreadsheet Structure"
      : "Unprotect Spreadsheet Structure";
  return (
    <div
      role={warning ? "alertdialog" : "dialog"}
      aria-modal="true"
      aria-label={title}
      data-office-modal="true"
      className="fixed inset-0 z-[60] grid place-items-center bg-slate-950/50 p-4 backdrop-blur-[2px]"
      onKeyDown={
        /** Cancels the current native dialog. @param event - Keyboard event. @returns Nothing. */
        (event) => {
          if (event.key !== "Escape") return;
          event.stopPropagation();
          if (warning) dismissWarning();
          else onCancel();
        }
      }
    >
      <form
        data-office-modal-panel="true"
        className="office-dialog-form max-h-full w-full max-w-lg overflow-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onSubmit={
          /** Checks native confirmation before completing the accepted request. @param event - Submit event. @returns Nothing. */
          (event) => {
            event.preventDefault();
            if (warning) dismissWarning();
            else if (protect && password !== confirmation) setWarning(true);
            else onSubmit(password);
          }
        }
      >
        <DialogHeader title={title} onClose={warning ? dismissWarning : onCancel} />
        <div hidden={warning} className="space-y-3 px-4 py-3">
          <PasswordEntry
            label={protect ? "Password (optional):" : "Password:"}
            value={password}
            autoComplete={protect ? "new-password" : "current-password"}
            entryRef={passwordEntry}
            onChange={setPassword}
          />
          {protect && (
            <PasswordEntry
              label="Confirm:"
              value={confirmation}
              autoComplete="new-password"
              entryRef={confirmationEntry}
              onChange={setConfirmation}
            />
          )}
          <p className="text-sm text-slate-600">(The password can be empty)</p>
        </div>
        {warning && <p className="px-4 py-3">{title}</p>}
        <div className="office-dialog-actions">
          {!warning && (
            <>
              <button type="button" className="office-dialog-secondary mr-auto" disabled>
                Help
              </button>
              <button type="button" className="office-dialog-secondary" onClick={onCancel}>
                Cancel
              </button>
            </>
          )}
          <button
            key={String(warning)}
            type="submit"
            className="office-dialog-primary"
            autoFocus={warning}
          >
            OK
          </button>
        </div>
      </form>
    </div>
  );
}
