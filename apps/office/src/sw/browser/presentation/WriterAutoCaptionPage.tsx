/** @fileoverview Native Writer automatic caption options over browser form controls. */
import { useId, useLayoutEffect, useRef, useState } from "react";
import type { SwDoc } from "../../source/core/doc/doc";
import { WRITER_MAX_LIST_LEVEL } from "../../source/core/doc/list";
import { WriterDialogHeader } from "./WriterDialogHeader";
import type { SwView } from "../../source/uibase/uiview/view";
import { SwCaptionOptPage } from "../../source/ui/config/optload";
import {
  GetCaptionCharacterStyles,
  WRITER_CAPTION_NUMBER_FORMATS,
} from "../../source/ui/frmdlg/cption";
import {
  WRITER_CAPTION_OBJECTS,
  type InsCaptionOpt,
  type SwCapObjType,
} from "../../source/uibase/config/caption";

const objectLabels = {
  Table: "Writer Table",
  Frame: "Writer Frame",
  Graphic: "Writer Image",
} as const;

/** Projects the Writer AutoCaption option page. @param props - Draft and current document. @returns Native option groups. */
export function WriterAutoCaptionPage({
  page,
  doc,
}: Readonly<{
  page: SwCaptionOptPage;
  doc: SwDoc;
}>): React.JSX.Element {
  const [selected, select] = useState<SwCapObjType>("Table");
  const [, setRevision] = useState(0);
  const value = page.GetEntry(selected);
  const categoryId = useId();
  const hasCategory = value.category !== "" && value.category !== "[None]";
  const web = doc.GetDocumentSettingManager().get("HTML_MODE");

  /** Records an edit on the actual option-page draft. @param key - Record field. @param next - Updated preference. @returns Nothing. */
  function update<Key extends keyof InsCaptionOpt>(key: Key, next: InsCaptionOpt[Key]): void {
    page.SaveEntry(selected, { ...value, [key]: next });
    refresh();
  }

  /** Rebrowses the native page state. @returns Nothing. */
  function refresh(): void {
    setRevision(
      /** Advances only the device projection. @param current - Prior revision. @returns Incremented revision. */
      (current) => current + 1,
    );
  }

  return (
    <div className="grid gap-3 sm:grid-cols-[minmax(140px,1fr)_minmax(240px,2fr)]">
      <div className="grid content-start gap-3">
        <fieldset className="grid gap-1 rounded border p-2" disabled={web}>
          <legend>Add captions automatically when inserting</legend>
          {WRITER_CAPTION_OBJECTS.map(
            /** Renders a native object row with an independent enable flag. @param type - Original object kind. @returns Caption object row. */
            (type) => (
              <div key={type} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  aria-label={objectLabels[type]}
                  checked={page.GetEntry(type).enabled}
                  onChange={
                    /** Toggles the original object kind and displays its settings. @param event - Enable control. @returns Nothing. */
                    (event) => {
                      page.SaveEntry(type, {
                        ...page.GetEntry(type),
                        enabled: event.currentTarget.checked,
                      });
                      select(type);
                      refresh();
                    }
                  }
                />
                <button
                  type="button"
                  aria-pressed={selected === type}
                  onClick={
                    /** Browses the settings of this object kind. @returns Nothing. */
                    () => select(type)
                  }
                >
                  {objectLabels[type]}
                </button>
              </div>
            ),
          )}
        </fieldset>
        <fieldset className="rounded border p-2" disabled={web}>
          <legend>Caption Order</legend>
          <label className="grid">
            Caption order
            <select
              value={page.IsNumberingFirst() ? "number" : "category"}
              onChange={
                /** Sets the shared draft caption order. @param event - Order choice. @returns Nothing. */
                (event) => {
                  page.SetNumberingFirst(event.currentTarget.value === "number");
                  refresh();
                }
              }
            >
              <option value="category">Category first</option>
              <option value="number">Numbering first</option>
            </select>
          </label>
        </fieldset>
      </div>
      <div className="grid gap-3">
        <fieldset
          className="grid grid-cols-2 gap-2 rounded border p-2"
          disabled={web || !value.enabled}
        >
          <legend>Caption</legend>
          <label className="grid">
            Category
            <input
              list={categoryId}
              value={value.category}
              onChange={
                /** Updates the editable native category. @param event - Category entry. @returns Nothing. */
                (event) => update("category", event.currentTarget.value)
              }
            />
            <datalist id={categoryId}>
              <option value="[None]" />
              {Array.from(
                doc.getIDocumentFieldsAccess().GetSequenceFieldTypes(),
                /** Offers a document sequence name. @param field - Original master. @returns Category option. */
                (field) => (
                  <option key={field.GetName()} value={field.GetName()} />
                ),
              )}
            </datalist>
          </label>
          <label className="grid">
            Numbering
            <select
              disabled={!hasCategory}
              value={value.numbering}
              onChange={
                /** Changes the sequence num type. @param event - Number format. @returns Nothing. */
                (event) => update("numbering", Number(event.currentTarget.value))
              }
            >
              {WRITER_CAPTION_NUMBER_FORMATS.map(
                /** Projects one original numbering choice. @param entry - Native type and label. @returns Option. */
                ([type, label]) => (
                  <option key={type} value={type}>
                    {label}
                  </option>
                ),
              )}
            </select>
          </label>
          <label className="grid">
            After number
            <input
              disabled={!page.IsNumberingFirst()}
              value={value.numberSeparator}
              onChange={
                /** Changes the separator between number and category. @param event - Separator entry. @returns Nothing. */
                (event) => update("numberSeparator", event.currentTarget.value)
              }
            />
          </label>
          <label className="grid">
            Before caption
            <input
              disabled={!hasCategory}
              value={value.caption}
              onChange={
                /** Stores the text inserted after a label. @param event - Caption entry. @returns Nothing. */
                (event) => update("caption", event.currentTarget.value)
              }
            />
          </label>
          <label className="grid">
            Position
            <select
              value={value.position}
              onChange={
                /** Changes the placement for the selected object. @param event - Position selection. @returns Nothing. */
                (event) => update("position", Number(event.currentTarget.value))
              }
            >
              <option value={0}>{selected === "Frame" ? "Beginning" : "Above"}</option>
              <option value={1}>{selected === "Frame" ? "End" : "Below"}</option>
            </select>
          </label>
          <output className="self-end">{page.DrawSample(selected)}</output>
        </fieldset>
        <fieldset
          className="grid grid-cols-2 gap-2 rounded border p-2"
          disabled={web || !value.enabled}
        >
          <legend>Heading Number Before Caption Number</legend>
          <label className="grid">
            Up to level
            <select
              value={value.level > WRITER_MAX_LIST_LEVEL ? -1 : value.level}
              onChange={
                /** Changes the level stored in the original scheme. @param event - Outline level. @returns Nothing. */
                (event) => {
                  const level = Number(event.currentTarget.value);
                  update("level", level < 0 ? WRITER_MAX_LIST_LEVEL + 1 : level);
                }
              }
            >
              <option value={-1}>[None]</option>
              {Array.from(
                { length: WRITER_MAX_LIST_LEVEL + 1 },
                /** Admits the same heading levels as the native page. @param _ - Array slot. @param index - Native zero-based level. @returns Option. */
                (_, index) => (
                  <option key={index} value={index}>
                    {index + 1}
                  </option>
                ),
              )}
            </select>
          </label>
          <label className="grid">
            Separator
            <input
              value={value.delimiter}
              onChange={
                /** Changes the chapter separator text. @param event - Separator entry. @returns Nothing. */
                (event) => update("delimiter", event.currentTarget.value)
              }
            />
          </label>
        </fieldset>
        <fieldset className="grid gap-2 rounded border p-2" disabled={web || !value.enabled}>
          <legend>Category and Frame Format</legend>
          <label className="grid">
            Character style
            <select
              value={value.characterStyle}
              onChange={
                /** Sets the native caption label style. @param event - Style choice. @returns Nothing. */
                (event) => update("characterStyle", event.currentTarget.value)
              }
            >
              <option value="">[None]</option>
              {GetCaptionCharacterStyles(doc).map(
                /** Offers each native character style. @param name - UI name. @returns Choice. */
                (name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ),
              )}
            </select>
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              disabled={selected !== "Graphic"}
              checked={value.copyAttributes}
              onChange={
                /** Writes the graphic attributes transfer flag. @param event - Border and shadow choice. @returns Nothing. */
                (event) => update("copyAttributes", event.currentTarget.checked)
              }
            />
            Apply border and shadow
          </label>
        </fieldset>
      </div>
    </div>
  );
}

/** Presents the option page as the native AutoCaption child of Insert Caption. @param props - Active view and return path. @returns Options modal. */
export function WriterAutoCaptionDialog({
  view,
  onClose,
}: Readonly<{
  view: SwView;
  onClose: () => void;
}>): React.JSX.Element {
  const doc = view.GetWrtShell().GetDoc();
  const [page] = useState(
    /** Captures the independent settings draft. @returns Native options page. */
    () => new SwCaptionOptPage(view.GetModule().GetInsertConfig(), doc),
  );
  const panel = useRef<HTMLFormElement>(null);
  useLayoutEffect(
    /** Focuses the AutoCaption dialog's first enabled control. @returns Nothing. */
    () => panel.current?.querySelector<HTMLElement>("input:not(:disabled)")?.focus(),
    [],
  );
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="AutoCaption"
      data-writer-modal="true"
      className="fixed inset-0 z-[51] grid place-items-center bg-slate-950/40 p-4"
      onKeyDown={
        /** Closes the child and retains the pending Insert Caption. @param event - Native keyboard event. @returns Nothing. */
        (event) => {
          if (event.key !== "Escape") return;
          event.preventDefault();
          event.stopPropagation();
          onClose();
        }
      }
    >
      <form
        ref={panel}
        data-writer-modal-panel="true"
        className="w-full max-w-2xl bg-white"
        onSubmit={
          /** Commits the exclusive profile draft and returns to the parent. @param event - Submit event. @returns Nothing. */
          (event) => {
            event.preventDefault();
            page.FillItemSet();
            onClose();
          }
        }
      >
        <WriterDialogHeader title="AutoCaption" onClose={onClose} />
        <div className="writer-dialog-content p-4">
          <WriterAutoCaptionPage page={page} doc={doc} />
        </div>
        <div className="writer-dialog-actions">
          <button type="button" className="writer-dialog-secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="writer-dialog-primary">
            OK
          </button>
        </div>
      </form>
    </div>
  );
}
