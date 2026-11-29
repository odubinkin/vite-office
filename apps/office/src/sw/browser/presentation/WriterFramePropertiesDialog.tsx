/** @fileoverview Presents native selected Writer FrameDialog tabs around a single pooled item exchange. */
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { AreaTabPage } from "../../../cui/browser/tabpages/AreaTabPage";
import { TransparencyTabPage } from "../../../cui/browser/tabpages/TransparencyTabPage";
import { SvxBorderTabPage } from "../../../cui/source/tabpages/border";
import { SvxAreaTabPage } from "../../../cui/source/tabpages/tparea";
import { SvxTransparenceTabPage } from "../../../cui/source/tabpages/tptrans";
import { useBrowserLocalization } from "../../../framework/browser/localization/browser-localization-context";
import { FillStyle } from "../../../offapi/com/sun/star/drawing/FillStyle";
import { SfxItemSet } from "../../../svl/inc/itemset";
import type { FieldUnit } from "../../../tools/inc/fldunit";
import { RES_BOX, RES_SHADOW } from "../../inc/hintids";
import { aFrameFormatSetRange } from "../../source/core/bastyp/init";
import type { WriterFramePropertiesResult } from "../../source/uibase/dialog/writer-dialog-controller";
import {
  FillFramePageItemSet,
  ResetFramePage,
  type SwFramePageInput,
  type SwFramePageValues,
} from "../../source/ui/frmdlg/frmpage";
import { FillWrapItemSet, ResetWrapPage } from "../../source/ui/frmdlg/wrap";
import { bitmapFillStyle } from "../editor/page-background";
import { WriterDialogHeader } from "./WriterDialogHeader";
import { WriterFrameBorderPage } from "./WriterFrameBorderPage";
import { WriterFramePositionPage } from "./WriterFramePositionPage";
import { WriterFrameOptionsPage } from "./WriterFrameOptionsPage";
import { WriterFrameWrapPage } from "./WriterFrameWrapDialog";

const pages = [
  ["type", "Position and Size"],
  ["options", "Options"],
  ["wrap", "Wrap"],
  ["borders", "Borders"],
  ["area", "Area"],
  ["transparence", "Transparency"],
] as const;
/** Source page identity for the represented frame notebook. */
type Page = (typeof pages)[number][0];

/** Presents native Frame Properties using the existing Writer tab page components. @param props - Original frame request and native completion. @returns Selected text Frame dialog. */
export function WriterFramePropertiesDialog({
  input,
  unit,
  onCancel,
  onSubmit,
}: Readonly<{
  input: SwFramePageInput;
  unit: FieldUnit;
  onCancel: () => void;
  onSubmit: (result: WriterFramePropertiesResult) => void;
}>): React.JSX.Element {
  const localization = useBrowserLocalization();
  const title = localization.GetText("writer.frame-dialog.title", "Frame");
  const id = useId();
  const tabs = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState<Page>("type");
  const [resetKey, resetControls] = useState(0);
  const [draft, setDraft] = useState(
    /** Loads the exact native initial frame state. @returns Position and Options values. */ () =>
      ResetFramePage(input),
  );
  const [originalWrap] = useState(
    /** Loads native Wrap state. @returns Initial values. */ () => ResetWrapPage(input.wrap),
  );
  const [wrap, setWrap] = useState(originalWrap);
  const [borders, setBorders] = useState(
    /** Loads the shared frame Borders owner. @returns Native border page. */ () =>
      new SvxBorderTabPage(input.attributes, RES_BOX),
  );
  const [borderOutput] = useState(
    /** Retains the outer box and shadow changes across tab visits. @returns Owned deltas. */ () =>
      new SfxItemSet(input.attributes.GetPool(), [[RES_BOX, RES_SHADOW]]),
  );
  const [area, setArea] = useState(
    /** Loads the existing native fill page. @returns Area owner. */ () =>
      new SvxAreaTabPage(input.attributes, true),
  );
  const [transparency, setTransparency] = useState(
    /** Loads the native uniform transparency page. @returns Transparency owner. */ () =>
      new SvxTransparenceTabPage(input.attributes, true),
  );
  const [, redraw] = useState(0);
  useLayoutEffect(
    /** Focuses the original first tab for a new command. @returns Nothing. */ () => {
      tabs.current?.querySelector<HTMLButtonElement>('[aria-selected="true"]')?.focus();
    },
    [],
  );
  useEffect(
    /** Disposes the original border delegates when their tab is reset. @returns Cleanup. */ () =>
      /** Releases the previous page draft. @returns Nothing. */ () =>
        borders.Dispose(),
    [borders],
  );
  useEffect(
    /** Owns the combined Borders output for this request. @returns Cleanup. */ () =>
      /** Releases the native deltas. @returns Nothing. */ () =>
        borderOutput.Dispose(),
    [borderOutput],
  );
  /** Maps original tab labels through the browser localization port. @param key - Control key. @param fallback - Native source label. @returns Display label. */
  function label(key: string, fallback: string): string {
    return localization.GetText(`writer.frame-dialog.${key}`, fallback);
  }
  /** Merges just the edited fields into the current original frame page. @param values - Changed fields. @returns Nothing. */
  function change(values: Partial<SwFramePageValues>): void {
    setDraft(
      /** Retains the other page values. @param current - Current draft. @returns Changed draft. */ (
        current,
      ) => ({ ...current, ...values }),
    );
  }
  /** Refreshes a mutable original fill-page owner. @returns Nothing. */
  function refresh(): void {
    redraw(
      /** Increments the render version. @param previous - Current version. @returns Next version. */ (
        previous,
      ) => previous + 1,
    );
  }
  /** Resets only the active page, preserving the other tabs' pending changes. @returns Nothing. */
  function reset(): void {
    if (page === "wrap") setWrap(originalWrap);
    else if (page === "borders") {
      borderOutput.ClearItem(RES_BOX);
      borderOutput.ClearItem(RES_SHADOW);
      setBorders(new SvxBorderTabPage(input.attributes, RES_BOX));
    } else if (page === "area") setArea(new SvxAreaTabPage(input.attributes, true));
    else if (page === "transparence")
      setTransparency(new SvxTransparenceTabPage(input.attributes, true));
    else {
      const original = ResetFramePage(input);
      const { frameName, print, contentAlignment, direction } =
        page === "options" ? original : draft;
      const options = { frameName, print, contentAlignment, direction };
      if (page === "options") change(options);
      else setDraft({ ...original, ...options });
    }
    resetControls(resetKey + 1);
  }
  const wrapInput = {
    ...input.wrap,
    anchor: draft.anchor,
    horizontal: draft.horizontal,
    relation: draft.horizontalRelation,
  };
  const bitmap = area.GetFillStyle() === FillStyle.BITMAP ? area.bitmap : undefined;
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      data-writer-modal="true"
      className="fixed inset-0 z-50 grid place-items-center bg-slate-950/40 p-4"
      onKeyDown={
        /** Closes the owning modal on Escape. @param event - Native key. @returns Nothing. */
        (event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            event.stopPropagation();
            onCancel();
          }
        }
      }
    >
      <form
        data-writer-modal-panel="true"
        className="w-full max-w-3xl bg-white"
        onSubmit={
          /** Transfers cumulative native deltas to the retained shell. @param event - Native form submission. @returns Nothing. */
          (event) => {
            event.preventDefault();
            const attributes = new SfxItemSet(input.attributes.GetPool(), aFrameFormatSetRange);
            const wrapItems = wrap === originalWrap ? undefined : FillWrapItemSet(wrapInput, wrap);
            try {
              FillFramePageItemSet(input, draft, attributes);
              if (wrapItems) attributes.PutSet(wrapItems);
              attributes.PutSet(borderOutput);
              area.FillItemSet(attributes);
              transparency.FillItemSet(attributes);
            } catch (error) {
              attributes.Dispose();
              throw error;
            } finally {
              wrapItems?.Dispose();
            }
            onSubmit({
              attributes,
              anchor: draft.anchor,
              ...(draft.frameName === input.frameName ? {} : { frameName: draft.frameName }),
            });
          }
        }
      >
        <WriterDialogHeader title={title} onClose={onCancel} />
        <div
          ref={tabs}
          role="tablist"
          aria-label={title}
          className="writer-dialog-tabs"
          onKeyDown={
            /** Implements native notebook keyboard activation. @param event - Tab list navigation. @returns Nothing. */
            (event) => {
              const buttons = Array.from(
                event.currentTarget.querySelectorAll<HTMLButtonElement>('button[role="tab"]'),
              );
              const index = buttons.indexOf(event.target as HTMLButtonElement);
              if (index < 0) return;
              const next =
                event.key === "Home"
                  ? 0
                  : event.key === "End"
                    ? buttons.length - 1
                    : event.key === "ArrowRight"
                      ? (index + 1) % buttons.length
                      : event.key === "ArrowLeft"
                        ? (index + buttons.length - 1) % buttons.length
                        : undefined;
              if (next === undefined) return;
              event.preventDefault();
              buttons[next]?.focus();
              buttons[next]?.click();
            }
          }
        >
          {pages.map(
            /** Renders the represented source tab in native order. @param entry - Page identity and label. @returns Notebook tab. */
            ([key, fallback]) => (
              <button
                key={key}
                id={`${id}-tab-${key}`}
                aria-controls={`${id}-panel-${key}`}
                role="tab"
                aria-selected={page === key}
                type="button"
                tabIndex={page === key ? 0 : -1}
                onClick={/** Activates the source page. @returns Nothing. */ () => setPage(key)}
              >
                {label(key, fallback)}
              </button>
            ),
          )}
        </div>
        <section
          role="tabpanel"
          id={`${id}-panel-${page}`}
          aria-labelledby={`${id}-tab-${page}`}
          className="writer-dialog-content"
        >
          {page === "type" && (
            <WriterFramePositionPage
              input={input}
              value={draft}
              unit={unit}
              resetKey={resetKey}
              change={change}
            />
          )}
          {page === "options" && (
            <WriterFrameOptionsPage input={input} value={draft} change={change} />
          )}
          {page === "wrap" && (
            <WriterFrameWrapPage
              input={wrapInput}
              unit={unit}
              draft={wrap}
              setDraft={setWrap}
              resetKey={resetKey}
            />
          )}
          {page === "borders" && (
            <WriterFrameBorderPage
              key={resetKey}
              page={borders}
              input={input.attributes}
              output={borderOutput}
              unit={unit}
              label={label}
            />
          )}
          {page === "area" && <AreaTabPage page={area} changed={refresh} label={label} />}
          {page === "transparence" && (
            <TransparencyTabPage
              page={transparency}
              changed={refresh}
              label={label}
              color={area.GetFillStyle() === FillStyle.SOLID ? area.GetColor() : undefined}
              bitmap={
                bitmap &&
                bitmapFillStyle(bitmap.GetBitmap(), bitmap.GetMode(), bitmap.GetPosition())
              }
            />
          )}
        </section>
        <div className="writer-dialog-actions">
          <button
            type="button"
            className="mr-auto rounded border px-3 py-1 text-sm"
            onClick={reset}
          >
            {localization.GetText("office.reset", "Reset")}
          </button>
          <button type="button" className="rounded border px-3 py-1 text-sm" onClick={onCancel}>
            {localization.GetText("office.cancel", "Cancel")}
          </button>
          <button type="submit" className="rounded bg-indigo-600 px-3 py-1 text-sm text-white">
            {localization.GetText("office.ok", "OK")}
          </button>
        </div>
      </form>
    </div>
  );
}
