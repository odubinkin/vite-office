/** @fileoverview Presents Writer's native named Frame template and its independent General and formatting draft. */
import { useLayoutEffect, useRef, useState } from "react";
import { useBrowserLocalization } from "../../../framework/browser/localization/browser-localization-context";
import { SfxItemSet } from "../../../svl/inc/itemset";
import { XATTR_FILL_FIRST, XATTR_FILL_LAST, XATTR_FILLTRANSPARENCE } from "../../../svx/inc/xdef";
import type { FieldUnit } from "../../../tools/inc/fldunit";
import { SwFormatAnchor } from "../../inc/fmtanchr";
import * as SW from "../../inc/hintids";
import type { SwFramePageInput } from "../../source/ui/frmdlg/frmpage";
import type { WriterFrameStyleTemplateRequest } from "../../source/uibase/dialog/writer-dialog-controller";
import {
  WriterFramePropertiesDialog,
  type WriterFrameStyleBinding,
  type WriterFrameTemplatePage,
} from "./WriterFramePropertiesDialog";

const pageItems: Readonly<Record<WriterFrameTemplatePage, readonly number[]>> = {
  organizer: [],
  type: [
    SW.RES_FRM_SIZE,
    SW.RES_ANCHOR,
    SW.RES_HORI_ORIENT,
    SW.RES_VERT_ORIENT,
    SW.RES_PROTECT,
    SW.RES_FOLLOW_TEXT_FLOW,
  ],
  options: [SW.RES_FRAMEDIR, SW.RES_PRINT, SW.RES_TEXT_VERT_ADJUST],
  wrap: [
    SW.RES_LR_SPACE,
    SW.RES_UL_SPACE,
    SW.RES_SURROUND,
    SW.RES_OPAQUE,
    SW.RES_WRAP_INFLUENCE_ON_OBJPOS,
  ],
  area: [
    SW.RES_BACKGROUND,
    ...Array.from(
      { length: XATTR_FILL_LAST - XATTR_FILL_FIRST + 1 },
      /** Expands the original drawing fill range. @param unused - Empty array value. @param offset - Offset from the first fill item. @returns WhichId. */
      (unused, offset) => {
        void unused;
        return XATTR_FILL_FIRST + offset;
      },
    ).filter(
      /** Keeps the item owned by the separate Transparency tab. @param which - Native WhichId. @returns Whether owned by Area. */
      (which) => which !== XATTR_FILLTRANSPARENCE,
    ),
  ],
  transparence: [XATTR_FILLTRANSPARENCE],
  borders: [SW.RES_BOX, SW.RES_SHADOW],
};

/** Owns the native pending deltas and effective input across template page exchanges. */
interface Draft {
  readonly revision: number;
  readonly page: WriterFrameTemplatePage;
  readonly input: SwFramePageInput;
  readonly edits: SfxItemSet;
  readonly resets: ReadonlySet<number>;
}

/** Opens the Frame template using the regular frame page controls in format mode. @param props - Native style request and completion. @returns Frame style dialog. */
export function WriterFrameStyleDialog({
  template,
  unit,
  onClose,
}: Readonly<{
  template: WriterFrameStyleTemplateRequest;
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
    /** Keeps the original request input borrowed until the first exchange. @returns Initial draft. */
    () => ({
      revision: 0,
      page: "organizer",
      input: template.initialInput,
      edits: new SfxItemSet(
        template.initialInput.attributes.GetPool(),
        template.initialInput.attributes.GetRanges(),
      ),
      resets: new Set(),
    }),
  );
  useLayoutEffect(
    /** Owns subsequent effective inputs and current deltas. @returns Draft cleanup. */
    () =>
      /** Releases all independent item sets from the retired draft. @returns Nothing. */
      () => {
        if (draft.input !== template.initialInput) {
          draft.input.attributes.Dispose();
          draft.input.wrap.attributes.Dispose();
        }
        draft.edits.Dispose();
      },
    [draft, template.initialInput],
  );

  /** Completes the owning request and restores focus to its invocation. @param applied - Whether accepted. @returns Nothing. */
  function close(applied: boolean): void {
    onClose(applied);
    invoker.current?.focus();
  }

  const exchange: WriterFrameStyleBinding["exchange"] =
    /** Combines the represented frame tab output with the pending named style. @param action - Dialog action. @param page - Current template tab. @param result - Cumulative formatting exchange. @param parent - New inheritance source. @returns Nothing. */
    (action, page, result, parent) => {
      const stage = action === "reset" && page === "organizer" ? accepted : organizer;
      const next = {
        ...stage,
        name: stage.name.replace(/^ +/u, ""),
        parent: parent ?? stage.parent,
      };
      const edits = draft.edits.Clone();
      edits.PutSet(result.attributes);
      if (result.anchor !== draft.input.anchor) edits.Put(new SwFormatAnchor(result.anchor), true);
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

  return (
    <WriterFramePropertiesDialog
      key={draft.revision}
      input={draft.input}
      unit={unit}
      onCancel={/** Discards the current draft. @returns Nothing. */ () => close(false)}
      onSubmit={
        /** Named templates use the separate native style exchange. @param output - Unused object output. @returns Nothing. */ (
          output,
        ) => output.attributes.Dispose()
      }
      style={{
        title: `${localization.GetText("writer.frame-style.title", "Frame Style")}: ${accepted.name}`,
        page: draft.page,
        exchange,
        error: error && (
          <p role="alert" className="px-4 pt-2 text-sm text-red-700">
            {localization.GetText(
              "writer.style.invalid-settings",
              "The style name or its relationships are invalid.",
            )}
          </p>
        ),
        organizer: (
          <fieldset className="grid gap-3 text-sm">
            <legend>{localization.GetText("writer.style.style", "Style")}</legend>
            <label className="grid gap-1">
              {localization.GetText("writer.style.name", "Name")}
              <input
                value={organizer.name}
                readOnly={!template.nameEditable}
                className="rounded border border-slate-300 px-2 py-1"
                onChange={
                  /** Stages the editable name. @param event - Name edit. @returns Nothing. */
                  (event) => setOrganizer({ ...organizer, name: event.currentTarget.value })
                }
              />
            </label>
            <label className="grid gap-1">
              {localization.GetText("writer.style.inherit-from", "Inherit from")}
              <select
                name="style-parent"
                className="rounded border border-slate-300 px-2 py-1"
                value={organizer.parent}
                onChange={
                  /** The enclosing template form handles this exchange. @returns Nothing. */ () =>
                    undefined
                }
              >
                <option value="">{localization.GetText("writer.style.parent-none", "None")}</option>
                {template.parentNames.map(
                  /** Lists an admissible parent frame format. @param option - Native style name. @returns Option. */
                  (option) => (
                    <option key={option} value={option}>
                      {option}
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
                  /** Stages the native automatic-update option. @param event - Check state. @returns Nothing. */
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
