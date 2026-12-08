/** @fileoverview Presents native selected Writer FrameDialog tabs around a single pooled item exchange. */
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { MetricSpinButton } from "../../../svtools/browser/control/MetricSpinButton";
import { MetricSpinBinding } from "../../../svtools/browser/control/metric-spin-binding";
import {
  getSystemDecimalSeparator,
  getSystemDecimalSeparatorAlternate,
} from "../../../unotools/source/misc/syslocale";
import { GraphicCropTabPage } from "../../../cui/browser/tabpages/GraphicCropTabPage";
import {
  ActivateGraphicCropPage,
  type GraphicCropPageState,
} from "../../../cui/source/tabpages/grfpage";
import { SwFormatFrameSize } from "../../inc/fmtfsize";
import { SwCropGrf } from "../../source/core/graphic/grfatr";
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
import {
  FillGraphicMirror,
  FillGraphicRotation,
  ResetGraphicMirror,
} from "../../source/ui/frmdlg/frmpage-graphic";
import { WriterGraphicMirrorPage } from "./WriterGraphicMirrorPage";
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
export type WriterFrameTemplatePage = "organizer" | (typeof pages)[number][0];
/** Original tabs available to a selected graphic or text frame. */
type WriterFrameDialogPage = WriterFrameTemplatePage | "picture" | "crop";
/** Native named template actions supported by the frame pages. */
export type WriterFrameTemplateAction = "reset" | "inherit" | "parent" | "accept" | "apply";
/** Presents named format General and exchanges the selected tab's draft. */
export interface WriterFrameStyleBinding {
  readonly title: string;
  readonly organizer: React.ReactNode;
  readonly error?: React.ReactNode;
  readonly page: WriterFrameTemplatePage;
  readonly exchange: (
    action: WriterFrameTemplateAction,
    page: WriterFrameTemplatePage,
    result: WriterFramePropertiesResult,
    parent?: string,
  ) => void;
}
const graphicPages = [
  ...pages.slice(0, 3),
  ["picture", "Rotation"] as const,
  ["crop", "Crop"] as const,
  ...pages.slice(3),
] as const;
const stylePages = [
  ["organizer", "General"],
  pages[0],
  pages[1],
  pages[2],
  pages[4],
  pages[5],
  pages[3],
] as const;

/** Presents native Frame Properties using the existing Writer tab page components. @param props - Original frame request and native completion. @returns Selected text Frame dialog. */
export function WriterFramePropertiesDialog({
  input,
  unit,
  onCancel,
  onSubmit,
  style,
  graphic,
}: Readonly<{
  input: SwFramePageInput;
  unit: FieldUnit;
  style?: WriterFrameStyleBinding;
  graphic?: boolean;
  onCancel: () => void;
  onSubmit: (result: WriterFramePropertiesResult) => void;
}>): React.JSX.Element {
  const localization = useBrowserLocalization();
  const title =
    style?.title ??
    (graphic
      ? localization.GetText("writer.graphic-dialog.title", "Image")
      : localization.GetText("writer.frame-dialog.title", "Frame"));
  const id = useId();
  const tabs = useRef<HTMLDivElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const [page, setPage] = useState<WriterFrameDialogPage>(style?.page ?? "type");
  const [resetKey, resetControls] = useState(0);
  const originalAngle = ((input.graphic?.rotation ?? 0) * 10) % 36000;
  const [angle, setAngle] = useState(originalAngle);
  const [mirror, setMirror] = useState(
    /** Loads the original graphic flip controls. @returns Native draft. */
    () => input.graphic && ResetGraphicMirror(input.graphic.mirror),
  );
  const [draft, setDraft] = useState(
    /** Loads the exact native initial frame state. @returns Position and Options values. */ () =>
      ResetFramePage(input),
  );
  const cropInput = input.graphic?.crop;
  const [crop, setCrop] = useState<GraphicCropPageState>();
  const [cropEntrySize, setCropEntrySize] = useState<readonly [number, number]>();
  const [cropSizedFrame, setCropSizedFrame] = useState(false);
  const [positionSizedFrame, setPositionSizedFrame] = useState(false);
  const [originalCropSize, setOriginalCropSize] = useState(false);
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
  /** Exchanges changed crop dimensions with the existing native Position and Size page. @returns Position draft with pending crop geometry. */
  function cropFrameDraft(): SwFramePageValues {
    if (
      !crop ||
      !cropEntrySize ||
      (crop.size[0] === cropEntrySize[0] && crop.size[1] === cropEntrySize[1])
    )
      return draft;
    return {
      ...draft,
      width: crop.size[0],
      height: crop.size[1],
      ...(crop.originalSize ? { widthPercent: 0, heightPercent: 0 } : {}),
    };
  }

  /** Activates a tab after the shared Crop page exchanges its current values. @param next - Tab identifier. @returns Nothing. */
  function activate(next: WriterFrameDialogPage): void {
    if (next === page) return;
    if (page === "crop") {
      const exchanged = cropFrameDraft();
      if (exchanged !== draft) {
        setDraft(exchanged);
        setCropSizedFrame(true);
        setOriginalCropSize(crop?.originalSize ?? false);
      }
    } else if (next === "crop" && cropInput) {
      const size = [draft.width, draft.height] as const;
      setCropEntrySize(size);
      setCrop(ActivateGraphicCropPage(cropInput, size, crop));
    }
    setPage(next);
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
    if (style) {
      exchangeStyle("reset");
      return;
    }
    if (page === "crop" && cropInput && cropEntrySize) {
      setCrop(ActivateGraphicCropPage(cropInput, cropEntrySize));
    } else if (page === "picture") {
      setMirror(input.graphic && ResetGraphicMirror(input.graphic.mirror));
      setAngle(originalAngle);
    } else if (page === "wrap") setWrap(originalWrap);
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
      else {
        setDraft({ ...original, ...options });
        setCropSizedFrame(false);
        setPositionSizedFrame(false);
        setOriginalCropSize(false);
      }
    }
    resetControls(resetKey + 1);
  }
  const wrapInput = {
    ...input.wrap,
    anchor: draft.anchor,
    horizontal: draft.horizontal,
    relation: draft.horizontalRelation,
  };
  const selectedPages = style ? stylePages : input.graphic ? graphicPages : pages;
  const bitmap = area.GetFillStyle() === FillStyle.BITMAP ? area.bitmap : undefined;
  /** Collects cumulative native deltas for the frame or its named template. @returns Owned formatting output. */
  function collect(): WriterFramePropertiesResult {
    const attributes = new SfxItemSet(input.attributes.GetPool(), aFrameFormatSetRange);
    const wrapItems = wrap === originalWrap ? undefined : FillWrapItemSet(wrapInput, wrap);
    const exchanged = page === "crop" ? cropFrameDraft() : draft;
    try {
      FillFramePageItemSet(input, exchanged, attributes);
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
    let graphicMirror = mirror && input.graphic ? FillGraphicMirror(mirror) : undefined;
    if (graphicMirror && input.graphic && graphicMirror.equals(input.graphic.mirror)) {
      graphicMirror.Dispose();
      graphicMirror = undefined;
    }
    return {
      attributes,
      ...(crop &&
      cropInput &&
      crop.crop.some(
        /** Compares the captured crop edges. @param value - Draft edge. @param index - Native side. @returns Whether changed. */
        (value, index) => value !== cropInput.crop[index],
      )
        ? { graphicCrop: new SwCropGrf(...crop.crop) }
        : {}),
      ...(crop && cropInput && crop.keepScale !== cropInput.keepScale
        ? { graphicKeepZoom: crop.keepScale }
        : {}),
      ...(cropSizedFrame || exchanged !== draft
        ? {
            graphicFrameSize: {
              size: [exchanged.width, exchanged.height] as const,
              ...(positionSizedFrame || originalCropSize || (page === "crop" && crop?.originalSize)
                ? {
                    relative: [
                      exchanged.widthPercent === SwFormatFrameSize.SYNCED
                        ? 0
                        : exchanged.widthPercent,
                      exchanged.heightPercent === SwFormatFrameSize.SYNCED
                        ? 0
                        : exchanged.heightPercent,
                    ] as const,
                  }
                : {}),
            },
          }
        : {}),
      ...(graphicMirror ? { graphicMirror } : {}),
      ...(angle !== originalAngle ? { graphicRotation: FillGraphicRotation(angle) } : {}),
      anchor: draft.anchor,
      ...(draft.frameName === input.frameName ? {} : { frameName: draft.frameName }),
    };
  }

  /** Formats an original image dimension using the same units and separators as Writer's fields. @param value - Original twips. @returns Locale-aware measure. */
  function formatCropExtent(value: number): string {
    return new MetricSpinBinding({
      value,
      unit,
      minimum: 0,
      maximum: 2147483646,
      decimal: getSystemDecimalSeparator(),
      alternate: getSystemDecimalSeparatorAlternate(),
    }).GetSnapshot().text;
  }

  /** Gives a named style action its page output and releases the temporary item set. @param action - Current template action. @param parent - Newly selected inheritance source. @returns Nothing. */
  function exchangeStyle(action: WriterFrameTemplateAction, parent?: string): void {
    if (!style || page === "picture" || page === "crop") return;
    const result = collect();
    try {
      style.exchange(action, page, result, parent);
    } finally {
      result.attributes.Dispose();
    }
  }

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
        ref={form}
        onChange={
          /** Refreshes effective attributes when a named style changes parent. @param event - General page edit. @returns Nothing. */
          (event) => {
            if (
              style &&
              event.target instanceof HTMLSelectElement &&
              event.target.name === "style-parent"
            )
              exchangeStyle("parent", event.target.value);
          }
        }
        data-writer-modal-panel="true"
        className="w-full max-w-3xl bg-white"
        onSubmit={
          /** Transfers cumulative native deltas to the retained shell. @param event - Native form submission. @returns Nothing. */
          (event) => {
            event.preventDefault();
            if (style) exchangeStyle("accept");
            else onSubmit(collect());
          }
        }
      >
        <WriterDialogHeader title={title} onClose={onCancel} />
        {style?.error}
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
          {selectedPages
            .filter(
              /** Hides the native Crop tab in HTML mode. @param entry - Source page. @returns Whether shown. */
              ([key]) => key !== "crop" || !input.wrap.htmlMode,
            )
            .map(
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
                  onClick={/** Activates the source page. @returns Nothing. */ () => activate(key)}
                >
                  {key === "organizer"
                    ? localization.GetText("writer.style.general", "General")
                    : label(key, fallback)}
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
          {style && page === "organizer" && style.organizer}
          {page === "type" && (
            <WriterFramePositionPage
              input={input}
              value={draft}
              unit={unit}
              resetKey={resetKey}
              formatUsed={!!style}
              change={
                /** Exchanges an explicit position page change. @param values - Edited fields. @returns Nothing. */
                (values) => {
                  if (
                    values.width !== undefined ||
                    values.height !== undefined ||
                    values.widthPercent !== undefined ||
                    values.heightPercent !== undefined
                  ) {
                    setCropSizedFrame(false);
                    setOriginalCropSize(false);
                    setPositionSizedFrame(true);
                  }
                  change(values);
                }
              }
            />
          )}
          {page === "options" && (
            <WriterFrameOptionsPage
              input={input}
              value={draft}
              formatUsed={!!style}
              change={change}
            />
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
          {page === "picture" && mirror && input.graphic && (
            <WriterGraphicMirrorPage
              draft={mirror}
              image={input.graphic.image}
              change={setMirror}
              angle={angle}
              changeAngle={setAngle}
              disabled={draft.protectContent || input.wrap.htmlMode}
            />
          )}
          {page === "crop" && crop && cropInput && input.graphic && (
            <GraphicCropTabPage
              input={cropInput}
              state={crop}
              image={input.graphic.image}
              unit={unit}
              change={setCrop}
              MetricField={MetricSpinButton}
              formatExtent={formatCropExtent}
              disabled={draft.protectContent}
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
          {style && (
            <button
              type="button"
              disabled={page === "organizer"}
              onClick={
                /** Stages removal of the active page's direct items. @returns Nothing. */
                () => exchangeStyle("inherit")
              }
            >
              {localization.GetText("writer.style.reset-to-parent", "Reset to Parent")}
            </button>
          )}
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
          {style && (
            <button
              type="button"
              onClick={
                /** Applies the frame style and retains the current tab. @returns Nothing. */
                () => {
                  if (form.current?.reportValidity()) exchangeStyle("apply");
                }
              }
            >
              {localization.GetText("writer.style.apply", "Apply")}
            </button>
          )}
          <button type="submit" className="rounded bg-indigo-600 px-3 py-1 text-sm text-white">
            {localization.GetText("office.ok", "OK")}
          </button>
        </div>
      </form>
    </div>
  );
}
