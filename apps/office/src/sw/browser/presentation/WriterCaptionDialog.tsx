/** @fileoverview Browser controls for the native Writer Insert Caption dialog. */
import { useId, useLayoutEffect, useRef, useState } from "react";
import { WRITER_MAX_LIST_LEVEL } from "../../source/core/doc/list";
import {
  DrawCaptionSample,
  WRITER_CAPTION_NUMBER_FORMATS,
  type SwCaptionDialogInput,
  type SwCaptionOptions,
  type SwSequenceOptions,
} from "../../source/ui/frmdlg/cption";
import { WriterAutoCaptionDialog } from "./WriterAutoCaptionPage";
import type { SwView } from "../../source/uibase/uiview/view";
import { WriterDialogHeader } from "./WriterDialogHeader";

/** Shows the original caption, properties and preview groups. @param props - Original dialog exchange. @returns Caption modal. */
export function WriterCaptionDialog({
  input,
  view,
  close,
}: Readonly<{
  input: SwCaptionDialogInput;
  view: SwView;
  close: (result?: SwCaptionOptions) => void;
}>): React.JSX.Element {
  const [draft, setDraft] = useState(input.initial);
  const [options, setOptions] = useState<SwSequenceOptions>();
  const [autoCaption, setAutoCaption] = useState(false);
  const autoCaptionButton = useRef<HTMLButtonElement>(null);
  const optionsButton = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<"options" | "auto" | undefined>(undefined);
  const caption = useRef<HTMLInputElement>(null);
  const categoryList = useId();
  const name = draft.category.trim();
  const valid =
    draft.category !== "" &&
    (input.categories.find(
      /** Rejects a conflicting existing nonsequence expression. @param type - Captured field master. @returns Matching master. */
      (type) => type.name === name,
    )?.valid ??
      true);
  const hasCategory = name !== "None";
  const value = {
    ...draft,
    category: hasCategory ? name : "",
  };
  useLayoutEffect(
    /** Places the original initial focus in the caption entry. @returns Nothing. */
    () => caption.current?.focus(),
    [],
  );
  useLayoutEffect(
    /** Restores focus to the button that opened the child. @returns Nothing. */
    () => {
      if (!options && !autoCaption && returnFocus.current) {
        (returnFocus.current === "auto" ? autoCaptionButton : optionsButton).current?.focus();
        returnFocus.current = undefined;
      }
    },
    [options, autoCaption],
  );
  /** Closes the child dialog and publishes only accepted settings. @param result - Accepted options. @returns Nothing. */
  function closeOptions(result?: SwSequenceOptions): void {
    if (result) {
      input.applySequenceOptions(name, result);
      setDraft({
        ...draft,
        numberingFirst: result.numberingFirst,
        characterStyle: result.characterStyle,
        copyAttributes: result.copyAttributes,
      });
    }
    returnFocus.current = "options";
    setOptions(undefined);
  }
  /** Updates an original caption property. @param key - Draft member. @param next - Authored value. @returns Nothing. */
  function update<Key extends keyof SwCaptionOptions>(key: Key, next: SwCaptionOptions[Key]): void {
    setDraft({ ...draft, [key]: next });
  }
  return (
    <>
      <div
        role="dialog"
        inert={options !== undefined || autoCaption}
        aria-hidden={options || autoCaption ? true : undefined}
        aria-modal="true"
        aria-label="Insert Caption"
        data-writer-modal="true"
        className="fixed inset-0 z-50 grid place-items-center bg-slate-950/40 p-4"
      >
        <form
          data-writer-modal-panel="true"
          className="w-full max-w-lg bg-white"
          onSubmit={
            /** Accepts a valid native caption draft. @param event - Browser form submission. @returns Nothing. */
            (event) => {
              event.preventDefault();
              if (valid && options === undefined) close(value);
            }
          }
        >
          <WriterDialogHeader title="Insert Caption" onClose={close} />
          <div className="writer-dialog-content grid gap-3 p-4">
            <label className="grid gap-1">
              Caption
              <input
                ref={caption}
                className="rounded border p-1"
                value={draft.caption}
                onChange={
                  /** Updates the authored caption. @param event - Text input. @returns Nothing. */
                  (event) => update("caption", event.currentTarget.value)
                }
              />
            </label>
            <fieldset className="grid grid-cols-2 gap-2 rounded border p-2">
              <legend>Properties</legend>
              <label>
                Category
                <input
                  list={categoryList}
                  className="block w-full rounded border p-1"
                  value={draft.category}
                  onChange={
                    /** Edits the original editable category. @param event - Category input. @returns Nothing. */
                    (event) => update("category", event.currentTarget.value)
                  }
                />
              </label>
              <datalist id={categoryList}>
                <option value="None" />
                {input.categories
                  .filter(
                    /** Includes the original sequence masters only. @param entry - Captured expression master. @returns Whether eligible. */
                    (entry) => entry.valid,
                  )
                  .map(
                    /** Renders one native field category. @param entry - Original category. @returns Option. */
                    (entry) => (
                      <option key={entry.name} value={entry.name} />
                    ),
                  )}
              </datalist>
              <label>
                Numbering
                <select
                  className="block w-full rounded border p-1"
                  disabled={!hasCategory}
                  value={draft.numbering}
                  onChange={
                    /** Changes the native numbering format. @param event - Number type selection. @returns Nothing. */
                    (event) => update("numbering", Number(event.currentTarget.value))
                  }
                >
                  {WRITER_CAPTION_NUMBER_FORMATS.map(
                    /** Renders one original numbering choice. @param entry - Number format and sample. @returns Option. */
                    ([id, label]) => (
                      <option key={id} value={id}>
                        {label}
                      </option>
                    ),
                  )}
                </select>
              </label>
              <label>
                After number
                <input
                  className="block w-full rounded border p-1"
                  disabled={!hasCategory || !draft.numberingFirst}
                  value={draft.numberSeparator}
                  onChange={
                    /** Updates the numbering-first separator. @param event - Separator input. @returns Nothing. */
                    (event) => update("numberSeparator", event.currentTarget.value)
                  }
                />
              </label>
              <label>
                Before caption
                <input
                  className="block w-full rounded border p-1"
                  disabled={!hasCategory}
                  value={draft.separator}
                  onChange={
                    /** Updates the caption separator. @param event - Separator input. @returns Nothing. */
                    (event) => update("separator", event.currentTarget.value)
                  }
                />
              </label>
              <label>
                Position
                <select
                  className="block w-full rounded border p-1"
                  value={draft.before ? "before" : "after"}
                  onChange={
                    /** Changes position relative to the native owner. @param event - Position input. @returns Nothing. */
                    (event) => update("before", event.currentTarget.value === "before")
                  }
                >
                  <option value="before">{input.aboveBelow ? "Above" : "Beginning"}</option>
                  <option value="after">{input.aboveBelow ? "Below" : "End"}</option>
                </select>
              </label>
            </fieldset>
            <fieldset className="rounded border p-2">
              <legend>Preview</legend>
              <output>{DrawCaptionSample(value, input.chapterSample(value.category))}</output>
            </fieldset>
          </div>
          <div className="writer-dialog-actions">
            <button
              type="button"
              ref={autoCaptionButton}
              className="rounded border px-3 py-1"
              onClick={
                /** Opens the native AutoCaption option page. @returns Nothing. */
                () => setAutoCaption(true)
              }
            >
              AutoCaption…
            </button>
            <button
              type="button"
              ref={optionsButton}
              className="mr-auto rounded border px-3 py-1"
              disabled={!valid || !hasCategory || options !== undefined}
              onClick={
                /** Opens the caption ordering options. @returns Nothing. */
                () =>
                  setOptions({
                    ...input.getSequenceOptions(name),
                    numberingFirst: draft.numberingFirst,
                    characterStyle: draft.characterStyle,
                    copyAttributes: draft.copyAttributes,
                  })
              }
            >
              Options…
            </button>
            <button
              type="button"
              className="rounded border px-3 py-1"
              onClick={
                /** Cancels the pending caption. @returns Nothing. */
                () => close()
              }
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded bg-indigo-700 px-3 py-1 text-white"
              disabled={!valid || options !== undefined}
            >
              OK
            </button>
          </div>
        </form>
      </div>
      {autoCaption && (
        <WriterAutoCaptionDialog
          view={view}
          onClose={
            /** Returns to the invoking button in the parent dialog. @returns Nothing. */
            () => {
              returnFocus.current = "auto";
              setAutoCaption(false);
            }
          }
        />
      )}
      {options && (
        <WriterCaptionOptionsDialog
          initial={options}
          styles={input.characterStyles}
          close={closeOptions}
        />
      )}
    </>
  );
}

/** Presents the native heading, caption number and frame settings as a child dialog. @param props - Initial settings and completion. @returns Caption Options modal. */
function WriterCaptionOptionsDialog({
  initial,
  styles,
  close,
}: Readonly<{
  initial: SwSequenceOptions;
  styles: readonly string[];
  close: (result?: SwSequenceOptions) => void;
}>): React.JSX.Element {
  const [draft, setDraft] = useState(initial);
  const order = useRef<HTMLSelectElement>(null);
  useLayoutEffect(
    /** Focuses the first control of the child dialog. @returns Nothing. */
    () => order.current?.focus(),
    [],
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Caption Options"
      data-writer-modal="true"
      className="fixed inset-0 z-[51] grid place-items-center bg-slate-950/40 p-4"
      onKeyDown={
        /** Escapes the child while keeping the parent open. @param event - Native key event. @returns Nothing. */
        (event) => {
          if (event.key !== "Escape") return;
          event.preventDefault();
          event.stopPropagation();
          close();
        }
      }
    >
      <form
        data-writer-modal-panel="true"
        className="w-full max-w-lg bg-white"
        onSubmit={
          /** Accepts the original caption option values. @param event - Browser form submission. @returns Nothing. */
          (event) => {
            event.preventDefault();
            close(draft);
          }
        }
      >
        <WriterDialogHeader title="Caption Options" onClose={close} />
        <div className="writer-dialog-content grid gap-3 p-4">
          <fieldset className="grid grid-cols-2 gap-2 rounded border p-2">
            <legend>Category and Caption Number</legend>
            <label>
              Caption order
              <select
                className="block w-full rounded border p-1"
                ref={order}
                value={draft.numberingFirst ? "number" : "category"}
                onChange={
                  /** Changes the module caption order. @param event - Order choice. @returns Nothing. */
                  (event) =>
                    setDraft({ ...draft, numberingFirst: event.currentTarget.value === "number" })
                }
              >
                <option value="category">Category first</option>
                <option value="number">Numbering first</option>
              </select>
            </label>
            <label>
              Character style
              <select
                className="block w-full rounded border p-1"
                value={draft.characterStyle}
                onChange={
                  /** Selects the style for the category, number, and separator. @param event - Style choice. @returns Nothing. */
                  (event) => setDraft({ ...draft, characterStyle: event.currentTarget.value })
                }
              >
                <option value="">None</option>
                {styles.map(
                  /** Offers one style from the document or pool. @param name - Native style name. @returns One style choice. */
                  (name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ),
                )}
              </select>
            </label>
          </fieldset>
          <fieldset className="rounded border p-2">
            <legend>Frame Format</legend>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={draft.copyAttributes}
                onChange={
                  /** Toggles the native border-and-shadow option. @param event - Checkbox change. @returns Nothing. */
                  (event) => setDraft({ ...draft, copyAttributes: event.currentTarget.checked })
                }
              />
              Use border and shadow of selected object
            </label>
          </fieldset>
          <fieldset className="grid grid-cols-2 gap-2 rounded border p-2">
            <legend>Heading Number Before Caption Number</legend>
            <label>
              Up to level
              <select
                className="block w-full rounded border p-1"
                value={draft.level}
                onChange={
                  /** Edits the zero-based source heading level. @param event - Level choice. @returns Nothing. */
                  (event) => setDraft({ ...draft, level: Number(event.currentTarget.value) })
                }
              >
                <option value={-1}>[None]</option>
                {Array.from(
                  { length: WRITER_MAX_LIST_LEVEL + 1 },
                  /** Displays the one-based native heading levels. @param _ - Unused array entry. @param index - Zero-based level. @returns One level. */
                  (_, index) => (
                    <option key={index} value={index}>
                      {index + 1}
                    </option>
                  ),
                )}
              </select>
            </label>
            <label>
              Separator
              <input
                className="block w-full rounded border p-1"
                value={draft.delimiter}
                onChange={
                  /** Edits the separator text before native acceptance. @param event - Separator entry. @returns Nothing. */
                  (event) => setDraft({ ...draft, delimiter: event.currentTarget.value })
                }
              />
            </label>
          </fieldset>
        </div>
        <div className="writer-dialog-actions">
          <button
            type="button"
            className="writer-dialog-secondary"
            onClick={
              /** Cancels only the child. @returns Nothing. */
              () => close()
            }
          >
            Cancel
          </button>
          <button className="writer-dialog-primary" type="submit">
            OK
          </button>
        </div>
      </form>
    </div>
  );
}
