/** @fileoverview Browser presentation of the native Insert Sheet dialog. */
import {
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { useDialogButtonKeys, revealDialogOption } from "../../../vcl/browser/dialog-controls";
import { DialogHeader } from "../../../framework/browser/presentation/DialogHeader";
import { unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { ValidTabName } from "../../source/core/data/document.sheet-names";
import type {
  CalcInsertSheetDialog,
  CalcInsertSheetResult,
  CalcInsertSheetSource,
} from "../workflows/calc-insert-sheet-workflow";
import { calcSourceFileAccept } from "../workflows/calc-source-file";
import { ScInvalidSheetNameWarning } from "./ScRenameSheetDlg";

/** Renders the native position and sheet sections with browser form controls. @param props - Original insertion request and reply. @returns Sheet insertion form. */
export function ScInsertSheetDlg({
  request,
  onCancel,
  onAccept,
}: {
  readonly request: CalcInsertSheetDialog;
  readonly onCancel: () => void;
  readonly onAccept: (value: CalcInsertSheetResult) => void;
}): React.JSX.Element {
  const positionName = useId();
  const sourceName = useId();
  const [before, setBefore] = useState(true);
  const [count, setCount] = useState(String(request.count));
  const [name, setName] = useState(request.name);
  const picker = useRef<HTMLInputElement>(null);
  const sequence = useRef(0);
  const [fromFile, setFromFile] = useState(request.fromFile);
  const [source, setSource] = useState<CalcInsertSheetSource>();
  const [selected, setSelected] = useState<number[]>([]);
  const [linked, setLinked] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const nameInput = useRef<HTMLInputElement>(null);
  const [validation, setValidation] = useState<"initial" | "warning" | "retry">("initial");
  const warning = validation === "warning";
  useLayoutEffect(
    /** Return focus after the form is no longer inert and select the rejected draft. @returns Nothing. */
    () => {
      if (validation !== "retry") return;
      nameInput.current?.focus();
      nameInput.current?.select();
    },
    [validation],
  );
  const single = Number(count) === 1;

  /** Opens the browser-selected workbook and follows native single-row selection. @param event - File input change. @returns Completion. */
  async function browse(event: ChangeEvent<HTMLInputElement>): Promise<void> {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = "";
    if (!file) return;
    const serial = ++sequence.current;
    setPending(true);
    setError("");
    setSource(undefined);
    setSelected([]);
    try {
      const result = await request.load(file);
      if (serial !== sequence.current || !result) return;
      setSource(result);
      if (result.sheets.length === 1 && result.sheets[0]) setSelected([result.sheets[0].index]);
    } catch (err) {
      if (serial === sequence.current)
        setError(err instanceof Error ? err.message : "Unable to load the source spreadsheet.");
    } finally {
      if (serial === sequence.current) setPending(false);
    }
  }

  /** Applies the original syntactic sheet-name check before accepting the dialog. @param event - Native form submit. @returns Nothing. */
  function accept(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    if (fromFile) {
      if (!pending && selected.length && selected.length <= request.maximum)
        onAccept({ before, sheets: selected, link: linked });
      return;
    }
    if (single) {
      const value = unicode(name);
      try {
        if (!ValidTabName(value)) {
          setValidation("warning");
          return;
        }
      } finally {
        value.dispose();
      }
    }
    onAccept({ before, count: Number(count), name: single ? name : "" });
  }

  /** Handles dialog Escape without leaking to the active worksheet. @param event - Form key event. @returns Nothing. */
  function handleKey(event: KeyboardEvent<HTMLFormElement>): void {
    event.stopPropagation();
    if (event.key === "Escape") {
      event.preventDefault();
      onCancel();
    }
  }

  const { handlers, heldCancel } = useDialogButtonKeys();
  return (
    <>
      <form
        {...handlers}
        className="office-dialog-panel fixed left-1/2 top-24 z-[60] w-[min(31rem,calc(100vw-2rem))] -translate-x-1/2"
        role="dialog"
        aria-label="Insert Sheet"
        aria-modal="true"
        aria-hidden={warning || undefined}
        inert={warning}
        data-office-modal-panel="true"
        onSubmit={accept}
        onKeyDown={handleKey}
      >
        <DialogHeader title="Insert Sheet" onClose={onCancel} />
        <div className="office-dialog-content @container">
          <fieldset onFocus={revealDialogOption} className="grid gap-2">
            <legend className="mb-2 font-medium">Position</legend>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name={positionName}
                aria-keyshortcuts="Alt+E"
                checked={before}
                autoFocus
                onChange={
                  /** Selects the first native insertion position. @returns Nothing. */ () =>
                    setBefore(true)
                }
              />
              Before current sheet
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name={positionName}
                aria-keyshortcuts="Alt+A"
                checked={!before}
                onChange={
                  /** Selects the second native insertion position. @returns Nothing. */ () =>
                    setBefore(false)
                }
              />
              After current sheet
            </label>
          </fieldset>
          <fieldset onFocus={revealDialogOption} className="grid gap-2">
            <legend className="mb-2 font-medium">Sheet</legend>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name={sourceName}
                aria-keyshortcuts="Alt+N"
                checked={!fromFile}
                onChange={
                  /** Enables the native blank sheet options. @returns Nothing. */ () =>
                    setFromFile(false)
                }
              />
              New sheet
            </label>
            <label className="grid gap-1 @min-[20rem]:ml-6 @min-[20rem]:flex @min-[20rem]:items-center @min-[20rem]:justify-between @min-[20rem]:gap-3">
              No. of sheets
              <input
                aria-keyshortcuts="Alt+O"
                type="number"
                min={1}
                max={request.maximum}
                required
                disabled={fromFile}
                value={count}
                className="w-full @min-[20rem]:w-24 rounded border border-slate-300 px-2 py-1"
                onChange={
                  /** Synchronizes the name control with the native sheet count. @param event - Changed count. @returns Nothing. */ (
                    event,
                  ) => {
                    const next = event.currentTarget.value;
                    if (Number(next) === 1 && !single) setName(request.name);
                    setCount(next);
                  }
                }
              />
            </label>
            <label className="grid gap-1 @min-[20rem]:ml-6 @min-[20rem]:flex @min-[20rem]:items-center @min-[20rem]:justify-between @min-[20rem]:gap-3">
              Name
              <input
                ref={nameInput}
                aria-keyshortcuts="Alt+M"
                disabled={fromFile || !single}
                value={single ? name : "Sheet..."}
                className="min-w-0 flex-1 rounded border border-slate-300 px-2 py-1"
                onChange={
                  /** Stores the name of a single new sheet. @param event - New name. @returns Nothing. */ (
                    event,
                  ) => setName(event.currentTarget.value)
                }
              />
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name={sourceName}
                aria-keyshortcuts="Alt+F"
                checked={fromFile}
                onChange={
                  /** Enables the native file options. @returns Nothing. */ () => setFromFile(true)
                }
              />
              From file
            </label>
            <div className="grid gap-3 @min-[20rem]:ml-6 @min-[20rem]:flex">
              <select
                aria-label="Tables in file"
                multiple
                disabled={!fromFile || pending}
                value={selected.map(String)}
                onChange={
                  /** Reads selected sheets in original file order. @param event - List selection. @returns Nothing. */ (
                    event,
                  ) => setSelected(Array.from(event.currentTarget.selectedOptions, sheetIndex))
                }
                className="h-16 min-w-0 flex-1 rounded border border-slate-300"
              >
                {source?.sheets.map(
                  /** Displays the original source document order. @param sheet - Source table. @returns Source table option. */ (
                    sheet,
                  ) => (
                    <option key={sheet.index} value={sheet.index}>
                      {sheet.name}
                    </option>
                  ),
                )}
              </select>
              <div className="grid content-start gap-2">
                <input
                  type="file"
                  hidden
                  aria-label="Sheet source file"
                  accept={calcSourceFileAccept}
                  ref={picker}
                  onChange={browse}
                />
                <button
                  aria-keyshortcuts="Alt+B"
                  type="button"
                  className="office-dialog-secondary"
                  disabled={!fromFile}
                  onClick={
                    /** Opens the platform picker from the user's click. @returns Nothing. */ () =>
                      picker.current?.click()
                  }
                >
                  Browse…
                </button>
                <label className="flex items-center gap-2">
                  <input
                    aria-keyshortcuts="Alt+K"
                    type="checkbox"
                    disabled={!fromFile}
                    checked={linked}
                    onChange={
                      /** Retains the native Link flag. @param event - Link choice. @returns Nothing. */ (
                        event,
                      ) => setLinked(event.currentTarget.checked)
                    }
                  />
                  Link
                </label>
              </div>
            </div>
            {fromFile && source && <p className="ml-6 truncate">{source.path}</p>}
            {fromFile && pending && <p role="status">Loading source…</p>}
            {fromFile && error && <p role="alert">{error}</p>}
          </fieldset>
        </div>
        <div className="office-dialog-actions">
          <button type="button" className="office-dialog-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button
            type="submit"
            className="office-dialog-primary data-[held=true]:brightness-90"
            data-held={heldCancel === false}
            disabled={
              fromFile && (pending || !selected.length || selected.length > request.maximum)
            }
          >
            OK
          </button>
        </div>
      </form>
      {warning && (
        <ScInvalidSheetNameWarning
          onDismiss={
            /** Restores the draft after the warning. @returns Nothing. */ () =>
              setValidation("retry")
          }
        />
      )}
    </>
  );
}

/** Extracts one native table index from the browser selection. @param option - Selected source table. @returns Sheet index. */
function sheetIndex(option: HTMLOptionElement): number {
  return Number(option.value);
}
