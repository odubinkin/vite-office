/** @fileoverview Browser presentation and tab exchange for the named Writer paragraph template. */
import { useLayoutEffect, useRef, useState } from "react";
import { useBrowserLocalization } from "../../../framework/browser/localization/browser-localization-context";
import { SfxItemSet } from "../../../svl/inc/itemset";
import type { FieldUnit } from "../../../tools/inc/fldunit";
import type { SvxFontHeightItem } from "../../../editeng/inc/fhgtitem";
import { XATTR_FILLCOLOR, XATTR_FILLSTYLE, XATTR_FILLTRANSPARENCE } from "../../../svx/inc/xdef";
import * as SW from "../../inc/hintids";
import type { WriterParagraphStyleTemplateRequest } from "../../source/uibase/dialog/writer-dialog-controller";
import { readWriterParagraphFormat } from "../../source/uibase/shells/txtattr-paragraph";
import { writerCharacterStylePageItems } from "./writer-character-dialog-pages";
import {
  WriterParagraphDialog,
  type WriterParagraphPage,
  type WriterParagraphStyleBinding,
} from "./WriterParagraphDialog";

const pageItems: Readonly<Record<WriterParagraphPage, readonly number[]>> = {
  organizer: [],
  font: writerCharacterStylePageItems.font,
  fonteffects: writerCharacterStylePageItems.fonteffects,
  position: writerCharacterStylePageItems.position,
  background: writerCharacterStylePageItems.background,
  spacing: [
    SW.RES_MARGIN_FIRSTLINE,
    SW.RES_MARGIN_TEXTLEFT,
    SW.RES_MARGIN_RIGHT,
    SW.RES_UL_SPACE,
    SW.RES_PARATR_LINESPACING,
    SW.RES_PARATR_REGISTER,
  ],
  alignment: [
    SW.RES_PARATR_ADJUST,
    SW.RES_FRAMEDIR,
    SW.RES_PARATR_VERTALIGN,
    SW.RES_PARATR_SNAPTOGRID,
  ],
  flow: [
    SW.RES_BREAK,
    SW.RES_PAGEDESC,
    SW.RES_KEEP,
    SW.RES_PARATR_SPLIT,
    SW.RES_PARATR_ORPHANS,
    SW.RES_PARATR_WIDOWS,
    SW.RES_PARATR_HYPHENZONE,
  ],
  asiantypo: [
    SW.RES_PARATR_SCRIPTSPACE,
    SW.RES_PARATR_HANGINGPUNCTUATION,
    SW.RES_PARATR_FORBIDDEN_RULES,
  ],
  outline: [
    SW.RES_PARATR_OUTLINELEVEL,
    SW.RES_PARATR_NUMRULE,
    SW.RES_PARATR_LIST_LEVEL,
    SW.RES_LINENUMBER,
  ],
  tabs: [SW.RES_PARATR_TABSTOP],
  borders: [SW.RES_BOX, SW.RES_SHADOW, SW.RES_PARATR_CONNECT_BORDER],
  area: [XATTR_FILLSTYLE, XATTR_FILLCOLOR, SW.RES_BACKGROUND],
  transparence: [XATTR_FILLTRANSPARENCE],
};

/** Owned named style exchange across tab resets and successive Apply operations. */
interface Draft {
  readonly revision: number;
  readonly page: WriterParagraphPage;
  readonly input: SfxItemSet;
  readonly edits: SfxItemSet;
  readonly resets: ReadonlySet<number>;
}

/** Presents the named Paragraph style General and formatting tabs over the actual style. @param props - Original document-owned template and completion. @returns Named Paragraph style dialog. */
export function WriterParagraphStyleDialog({
  template,
  id,
  unit,
  onClose,
}: Readonly<{
  template: WriterParagraphStyleTemplateRequest;
  id: number;
  unit: FieldUnit;
  onClose: (accepted: boolean) => void;
}>): React.JSX.Element {
  const localization = useBrowserLocalization();
  const invoker = useRef(
    document.activeElement instanceof HTMLElement ? document.activeElement : undefined,
  );
  const [accepted, setAccepted] = useState(template.organizer);
  const [organizer, setOrganizer] = useState(template.organizer);
  const [error, setError] = useState(false);
  const [draft, setDraft] = useState<Draft>(
    /** Starts from the document shell's original template snapshot. @returns Initial draft. */
    () => ({
      revision: 0,
      page: "organizer",
      input: template.initialInput,
      edits: new SfxItemSet(template.initialInput.GetPool(), template.initialInput.GetRanges()),
      resets: new Set(),
    }),
  );
  useLayoutEffect(
    /** Releases the transient formatting draft on replacement and final close. @returns Cleanup. */
    () =>
      /** Releases owned sets only. @returns Nothing. */
      () => {
        if (draft.input !== template.initialInput) draft.input.Dispose();
        draft.edits.Dispose();
      },
    [draft, template.initialInput],
  );

  /** Closes the dialog and restores the original Styles focus. @param applied - Whether accepted. @returns Nothing. */
  function close(applied: boolean): void {
    onClose(applied);
    invoker.current?.focus();
  }

  const exchange: WriterParagraphStyleBinding["exchange"] =
    /** Exchanges changed pages and applies General links on acceptance. @param action - Original action. @param page - Visible page. @param output - Current page deltas. @param parent - New inheritance source. @returns Nothing. */
    (action, page, output, parent) => {
      let next = action === "reset" && page === "organizer" ? accepted : organizer;
      next = { ...next, name: next.name.replace(/^ +/u, ""), parent: parent ?? next.parent };
      const edits = draft.edits.Clone();
      edits.PutSet(output);
      const resets = new Set(draft.resets);
      if (action === "reset" || action === "inherit") {
        for (const which of pageItems[page]) {
          edits.ClearItem(which);
          if (action === "inherit") resets.add(which);
          else resets.delete(which);
        }
      }
      if (action === "apply" || action === "accept") {
        if (!template.apply(next, edits, resets)) {
          edits.Dispose();
          setError(true);
          return;
        }
        if (action === "accept") {
          edits.Dispose();
          close(true);
          return;
        }
        if (next.next === accepted.name) next = { ...next, next: next.name };
        setAccepted(next);
        edits.ClearItem();
        resets.clear();
      }
      setError(false);
      setOrganizer(next);
      setDraft({
        revision: draft.revision + 1,
        page,
        input: template.createInput(next.parent, edits, resets),
        edits,
        resets,
      });
    };
  const errorMessage = error ? (
    <p role="alert" className="px-4 pt-2 text-sm text-red-700">
      {localization.GetText(
        "writer.style.invalid-settings",
        "The style name or its relationships are invalid.",
      )}
    </p>
  ) : undefined;
  return (
    <WriterParagraphDialog
      key={draft.revision}
      dialogRequest={{
        id,
        request: {
          kind: "paragraph",
          commandUrl: ".uno:EditStyle",
          initialValue: readWriterParagraphFormat(
            /** Reads effective style attributes including inherited defaults. @param which - Native identity. @returns Item. */
            (which) => draft.input.Get(which),
          ),
          pageInput: draft.input,
          paintLineNumbers: false,
          pageStyleNames: template.pageStyleNames,
          listStyleNames: template.getListStyleNames(),
          editListStyle: template.editListStyle,
          outlineLocked: template.outlineLocked,
        },
      }}
      fontSizePt={(draft.input.Get(SW.RES_CHRATR_FONTSIZE) as SvxFontHeightItem).GetHeight() / 20}
      unit={unit}
      onDialogCancel={
        /** Drops the current formatting draft. @returns Nothing. */ () => close(false)
      }
      onDialogSubmit={
        /** The named style uses its own item exchange. @returns Nothing. */ () => undefined
      }
      style={{
        title: `${localization.GetText("writer.paragraph.style-title", "Paragraph Style")}: ${accepted.name}`,
        page: draft.page,
        exchange,
        error: errorMessage,
        organizer: (
          <fieldset className="grid gap-3 text-sm sm:col-span-2">
            <legend>{localization.GetText("writer.style.style", "Style")}</legend>
            <label className="grid gap-1">
              {localization.GetText("writer.style.name", "Name")}
              <input
                value={organizer.name}
                readOnly={!template.nameEditable}
                className="rounded border border-slate-300 px-2 py-1"
                onChange={
                  /** Updates the pending name. @param event - Name edit. @returns Nothing. */
                  (event) => setOrganizer({ ...organizer, name: event.currentTarget.value })
                }
              />
            </label>
            <label className="grid gap-1">
              {localization.GetText("writer.style.next-style", "Next style")}
              <select
                value={organizer.next}
                className="rounded border border-slate-300 px-2 py-1"
                onChange={
                  /** Sets the format for a new following paragraph. @param event - Follow style change. @returns Nothing. */
                  (event) => setOrganizer({ ...organizer, next: event.currentTarget.value })
                }
              >
                {[
                  accepted.name,
                  ...template.nextNames.filter(
                    /** Keeps self available exactly once even after a rename. @param name - Candidate next style. @returns Other style. */
                    (name) => name !== template.organizer.name,
                  ),
                ].map(
                  /** Renders the native next style choice. @param name - Candidate next style. @returns Option. */
                  (name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ),
                )}
              </select>
            </label>
            <label className="grid gap-1">
              {localization.GetText("writer.style.inherit-from", "Inherit from")}
              <select
                name="style-parent"
                value={organizer.parent}
                disabled={!template.parentEditable}
                className="rounded border border-slate-300 px-2 py-1"
                onChange={
                  /** The outer form performs the synchronous page exchange. @returns Nothing. */
                  () => undefined
                }
              >
                <option value="">{localization.GetText("writer.style.parent-none", "None")}</option>
                {template.parentNames.map(
                  /** Adds an admissible inheritance source. @param name - Parent style. @returns Option. */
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
                checked={organizer.autoUpdate}
                onChange={
                  /** Stages the source formatting policy. @param event - Automatic update checkbox. @returns Nothing. */
                  (event) => setOrganizer({ ...organizer, autoUpdate: event.currentTarget.checked })
                }
              />
              {localization.GetText("writer.style.auto-update", "Automatic update from document")}
            </label>
          </fieldset>
        ),
      }}
    />
  );
}
