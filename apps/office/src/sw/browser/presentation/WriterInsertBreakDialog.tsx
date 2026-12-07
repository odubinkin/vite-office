/** @fileoverview Browser counterpart of pinned Writer insertbreak.ui for line and page breaks. */

import { useEffect, useRef, useState } from "react";
import { UseOnPage } from "../../source/core/layout/pagedesc";
import type {
  WriterBreakDialogResult,
  WriterBreakPageStyle,
} from "../../source/uibase/dialog/writer-dialog-controller";
import { WriterDialogHeader } from "./WriterDialogHeader";
import { useBrowserLocalization } from "../../../framework/browser/localization/browser-localization-context";

/** Presents line and page break controls. @param props - Available styles and completion callbacks. @returns Accessible modal. */
export function WriterInsertBreakDialog({
  pageStyles,
  onCancel,
  onSubmit,
}: Readonly<{
  pageStyles: readonly WriterBreakPageStyle[];
  onCancel: () => void;
  onSubmit: (result: WriterBreakDialogResult) => void;
}>): React.JSX.Element {
  const choice = useRef<HTMLInputElement>(null);
  const numberInput = useRef<HTMLInputElement>(null);
  const [kind, setKind] = useState<WriterBreakDialogResult["breakKind"]>("page");
  const [styleName, setStyleName] = useState("");
  const [changeNumber, setChangeNumber] = useState(false);
  const [numberText, setNumberText] = useState("");
  const [invalidPage, setInvalidPage] = useState(false);
  useEffect(
    /** Focuses this mounted represented break choice. @returns Nothing. */ () => {
      choice.current?.focus();
    },
    [],
  );
  const localization = useBrowserLocalization();
  const pageBreak = kind === "page";
  return (
    <div
      aria-label={localization.GetText("writer.insert-break.title", "Insert Break")}
      aria-modal="true"
      data-writer-modal="true"
      className="fixed inset-0 z-50 grid place-items-center bg-slate-950/40 p-4"
      onKeyDown={
        /** Cancels with Escape. @param event - Keyboard event. @returns Nothing. */
        (event) => {
          if (event.key === "Escape") {
            event.stopPropagation();
            onCancel();
          }
        }
      }
      onMouseDown={
        /** Retains the active modal control when the background receives a pointer press. @param event - Actual pointer input. @returns Nothing. */ (
          event,
        ) => {
          if (event.target === event.currentTarget) event.preventDefault();
        }
      }
      role="dialog"
    >
      <form
        data-writer-modal-panel="true"
        className="w-full max-w-sm bg-white"
        onSubmit={
          /** Validates the selected style's page parity before accepting the break. @param event - Submit event. @returns Nothing. */
          (event) => {
            event.preventDefault();
            if (!pageBreak) {
              onSubmit({ breakKind: "line" });
              return;
            }
            const style = pageStyles.find(
              /** Finds the active style's usage. @param option - Available style. @returns Whether selected. */
              (option) => option.name === styleName,
            );
            const pageNumber = style && changeNumber ? Number(numberText) : undefined;
            if (
              pageNumber !== undefined &&
              ((style?.useOn === UseOnPage.Left && pageNumber % 2 !== 0) ||
                (style?.useOn === UseOnPage.Right && pageNumber % 2 !== 1))
            ) {
              setInvalidPage(true);
              numberInput.current?.focus();
              return;
            }
            onSubmit({
              breakKind: "page",
              ...(styleName ? { pageStyleName: styleName } : {}),
              ...(pageNumber === undefined ? {} : { pageNumber }),
            });
          }
        }
      >
        <WriterDialogHeader
          title={localization.GetText("writer.insert-break.title", "Insert Break")}
          onClose={onCancel}
        />
        <div className="writer-dialog-content">
          <fieldset className="rounded-md border border-slate-300 p-3">
            <legend className="px-1 text-sm font-semibold">
              {localization.GetText("writer.insert-break.type", "Type")}
            </legend>
            <label className="flex items-center gap-2 text-sm">
              <input
                checked={!pageBreak}
                name="break-kind"
                type="radio"
                onChange={
                  /** Selects a break within the paragraph. @returns Nothing. */ () => {
                    setKind("line");
                    setInvalidPage(false);
                  }
                }
              />
              {localization.GetText("writer.insert-break.line", "Line break")}
            </label>
            <label className="mb-3 mt-2 flex items-center justify-between gap-2 text-sm">
              {localization.GetText("writer.insert-break.restart-location", "Restart Location:")}
              <select
                className="min-w-32 rounded border border-slate-300 px-2 py-1"
                disabled={pageBreak}
              >
                <option>
                  {localization.GetText("writer.insert-break.next-line", "Next Line")}
                </option>
              </select>
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                ref={choice}
                checked={pageBreak}
                name="break-kind"
                type="radio"
                onChange={/** Selects a page break. @returns Nothing. */ () => setKind("page")}
              />
              {localization.GetText("writer.insert-break.page", "Page break")}
            </label>
            <label className="mt-3 flex items-center justify-between gap-2 text-sm">
              {localization.GetText("writer.insert-break.style", "Page Style:")}
              <select
                className="min-w-32 rounded border border-slate-300 px-2 py-1"
                value={styleName}
                disabled={!pageBreak}
                onChange={
                  /** Selects a style and clears any page-number validation message. @param event - Native select change. @returns Nothing. */
                  (event) => {
                    setStyleName(event.currentTarget.value);
                    setInvalidPage(false);
                  }
                }
              >
                <option value="">
                  {localization.GetText("writer.insert-break.none", "[None]")}
                </option>
                {pageStyles.map(
                  /** Renders an available page style. @param style - Native style choice. @returns Option. */
                  (style) => (
                    <option key={style.name}>{style.name}</option>
                  ),
                )}
              </select>
            </label>
            <div className="mt-3 flex items-center justify-between gap-2">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  disabled={!pageBreak || !styleName}
                  checked={!!styleName && changeNumber}
                  onChange={
                    /** Toggles restarting and applies the native default of one. @param event - Native checkbox change. @returns Nothing. */
                    (event) => {
                      const checked = event.currentTarget.checked;
                      setChangeNumber(checked);
                      setNumberText(checked ? "1" : "");
                      setInvalidPage(false);
                    }
                  }
                />
                {localization.GetText("writer.insert-break.change-number", "Change page number")}
              </label>
              <input
                ref={numberInput}
                type="number"
                min={0}
                max={55535}
                step={1}
                aria-label={localization.GetText("writer.insert-break.number", "New page number")}
                aria-invalid={invalidPage}
                disabled={!pageBreak || !styleName}
                value={styleName ? numberText : ""}
                className="w-24 rounded border border-slate-300 px-2 py-1 text-sm"
                onChange={
                  /** Typing a page number activates the restart checkbox. @param event - Native number change. @returns Nothing. */
                  (event) => {
                    setNumberText(event.currentTarget.value);
                    setChangeNumber(true);
                    setInvalidPage(false);
                  }
                }
              />
            </div>
            {invalidPage && (
              <p role="alert" className="mt-2 text-sm text-red-700">
                {localization.GetText(
                  "writer.insert-break.illegal-number",
                  "Page numbers cannot be applied to the current page. Even numbers can be used on left pages, odd numbers on right pages.",
                )}
              </p>
            )}
          </fieldset>
        </div>
        <div className="writer-dialog-actions">
          <button
            className="rounded-md border border-slate-300 px-4 py-2 text-sm"
            onClick={onCancel}
            type="button"
          >
            {localization.GetText("writer.common.cancel", "Cancel")}
          </button>
          <button className="writer-dialog-primary" type="submit">
            {localization.GetText("writer.insert-break.insert", "Insert")}
          </button>
        </div>
      </form>
    </div>
  );
}
