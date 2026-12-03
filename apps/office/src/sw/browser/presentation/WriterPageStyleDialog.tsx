/** @fileoverview Renders the bounded browser Page tab from LibreOffice's PageFormatPage. */

import { MetricSpinButton } from "../../../svtools/browser/control/MetricSpinButton";
import { FieldUnit } from "../../../tools/inc/fldunit";
import { SvxBorderTabPage } from "../../../cui/source/tabpages/border";
import { RES_BOX, RES_FRAMEDIR, RES_SHADOW, RES_TEXTGRID } from "../../inc/hintids";
import { SvxBoxItemLine, type SvxBoxItem } from "../../../editeng/source/items/frmitems";
import { SvxFrameDirection } from "../../../editeng/inc/frmdir";
import type { SvxFrameDirectionItem } from "../../../editeng/inc/frmdiritem";
import { WriterFrameBorderPage } from "./WriterFrameBorderPage";
import { WriterPageFootnote } from "./WriterPageFootnote";
import { FN_PARAM_FTN_INFO } from "../../inc/cmdid";
import { SwFootNotePage } from "../../source/ui/misc/pgfnote";
import { WriterTextGridPage } from "./WriterTextGridPage";
import type { WriterPageStyleOrganizer } from "../../source/uibase/dialog/writer-dialog-controller";
import { WriterDialogHeader } from "./WriterDialogHeader";
import { useEffect, useId, useMemo, useRef, useState } from "react";

import { useBrowserLocalization } from "../../../framework/browser/localization/browser-localization-context";
import {
  validateWriterPageDescriptor,
  type WriterPageDescriptorValue,
} from "../../source/core/layout/pagedesc";
import { Paper } from "../../../i18nutil/inc/paper";
import type { SvxNumType } from "../../../editeng/inc/svxenum";
import { SvxPageDescPage, pageNumberingOptions } from "../../../cui/source/tabpages/page";
import { HeaderFooterTabPage } from "../../../svx/browser/dialog/HeaderFooterTabPage";
import {
  SvxHFPage,
  headerFooterSetSlot,
  readHeaderFooterSet,
  type SvxHFPageState,
} from "../../../svx/source/dialog/hdft";
import { SvxPageUsage, type SvxPageItem } from "../../../svx/inc/pageitem";
import {
  SID_ATTR_PAGE,
  SID_SWREGISTER_COLLECTION,
  SID_SWREGISTER_MODE,
} from "../../../svx/inc/svxids";
import { SfxBoolItem } from "../../../svl/inc/eitem";
import { SfxStringItem } from "../../../svl/source/items/stritem";
import { SwRegisterItem } from "../../source/core/para/paratr";
import { writerPageStoryIds } from "../../source/uibase/utlui/uitool.hdft";
import { AreaTabPage } from "../../../cui/browser/tabpages/AreaTabPage";
import { TransparencyTabPage } from "../../../cui/browser/tabpages/TransparencyTabPage";
import { SvxAreaTabPage } from "../../../cui/source/tabpages/tparea";
import { SvxTransparenceTabPage } from "../../../cui/source/tabpages/tptrans";
import { FillStyle } from "../../../offapi/com/sun/star/drawing/FillStyle";
import { SfxItemSet } from "../../../svl/inc/itemset";
import { XATTR_FILL_FIRST, XATTR_FILL_LAST } from "../../../svx/inc/xdef";
import { bitmapFillStyle } from "../editor/page-background";
import { getPageFormatDefaultLimits } from "../../../cui/browser/dialog/page-format-defaults";
import { IsVerticalTextGrid } from "../../source/core/layout/pagechg";
import { SwTextGridPage } from "../../source/ui/misc/pggrid";

/** Inputs and completion callbacks for the bounded Writer Page tab. */
export interface WriterPageStyleDialogProps {
  readonly htmlMode?: boolean;
  readonly unit?: FieldUnit;
  readonly initialValue: WriterPageDescriptorValue;
  readonly pageInput?: SfxItemSet;
  readonly registerStyles?: readonly string[];
  readonly organizer?: WriterPageStyleOrganizer;
  readonly onCancel: () => void;
  readonly onSubmit: (
    value: WriterPageDescriptorValue,
    items?: SfxItemSet,
    followName?: string,
  ) => void;
}

/** Collects the supported Page Style physical geometry with a live upstream-shaped preview. @param props - Initial geometry and completion callbacks. @returns Page Style dialog. */
export function WriterPageStyleDialog({
  htmlMode = false,
  initialValue,
  pageInput,
  registerStyles = [],
  unit = FieldUnit.CM,
  organizer,
  onCancel,
  onSubmit,
}: WriterPageStyleDialogProps): React.JSX.Element {
  const initialControl = useRef<HTMLSelectElement>(null);
  const followControl = useRef<HTMLSelectElement>(null);
  const named = organizer !== undefined;
  useEffect(
    /** Focuses the General or Page tab input and restores the originating named style list. @returns Optional focus cleanup. */ () => {
      const previous = document.activeElement;
      (named ? followControl : initialControl).current?.focus();
      if (!named) return;
      return /** Restores focus to the initiating list after the modal closes. @returns Nothing. */ () =>
        queueMicrotask(
          /** Focuses the live invoker after leaving the modal. @returns Nothing. */ () => {
            if (previous instanceof HTMLElement && previous.isConnected) previous.focus();
          },
        );
    },
    [named],
  );
  const localization = useBrowserLocalization();
  const id = useId();
  const [active, setActive] = useState(named ? "organizer" : "page");
  const [followName, setFollowName] = useState(organizer?.followName);
  const changedFollow = followName === organizer?.followName ? undefined : followName;
  const baseTitle = localization.GetText("writer.page-style.title", "Page Style");
  const title = organizer ? `${baseTitle}: ${organizer.name}` : baseTitle;
  const registerModeItem = pageInput?.GetItemIfSet(SID_SWREGISTER_MODE, false);
  const initialRegister = registerModeItem instanceof SfxBoolItem && registerModeItem.GetValue();
  const referenceStyle = pageInput?.GetItemIfSet(SID_SWREGISTER_COLLECTION, false);
  const [registerMode, setRegisterMode] = useState(initialRegister);
  const [registerStyle, setRegisterStyle] = useState(
    referenceStyle instanceof SfxStringItem ? referenceStyle.GetValue() : (registerStyles[0] ?? ""),
  );
  const hasRegister = !htmlMode && registerStyles.length > 1 && pageInput !== undefined;
  const [area] = useState(
    /** Captures the actual Area page items for this request. @returns Native page owner. */
    () => pageInput && new SvxAreaTabPage(pageInput, true),
  );
  const [transparency] = useState(
    /** Captures the actual Transparency items for this request. @returns Native page owner. */
    () => pageInput && new SvxTransparenceTabPage(pageInput, true),
  );
  const [header] = useState(
    /** Opens the original Header tab item owner. @returns Header owner. */ () =>
      pageInput && new SvxHFPage(pageInput, true, writerPageStoryIds),
  );
  const [footer] = useState(
    /** Opens the original Footer tab item owner. @returns Footer owner. */ () =>
      pageInput && new SvxHFPage(pageInput, false, writerPageStoryIds),
  );
  const [borders] = useState(
    /** Opens the common native Borders page without a paragraph merge slot. @returns Page owner. */
    () => (!htmlMode && pageInput ? new SvxBorderTabPage(pageInput, RES_BOX) : undefined),
  );
  const [borderOutput] = useState(
    /** Retains the frame border and shadow deltas across tab visits. @returns Owned native items. */
    () =>
      borders && pageInput
        ? new SfxItemSet(pageInput.GetPool(), [[RES_BOX, RES_SHADOW]])
        : undefined,
  );
  useEffect(
    /** Releases the input and output clones at dialog unmount. @returns Cleanup. */
    () => {
      /** Releases the native Borders page owned by this request. @returns Nothing. */
      function dispose(): void {
        borderOutput?.Dispose();
        borders?.Dispose();
      }
      return dispose;
    },
    [borders, borderOutput],
  );
  const [headerState, setHeaderState] = useState(
    /** Retains the header draft across tab switches. @returns Header values. */
    () => header?.initial ?? readHeaderFooterSet(undefined, true, writerPageStoryIds),
  );
  const [footerState, setFooterState] = useState(
    /** Retains the footer draft across tab switches. @returns Footer values. */
    () => footer?.initial ?? readHeaderFooterSet(undefined, false, writerPageStoryIds),
  );
  const usage = (
    pageInput?.GetItemIfSet(SID_ATTR_PAGE, false) as SvxPageItem | undefined
  )?.GetPageUsage();
  const allowSideSharing = usage !== SvxPageUsage.Left && usage !== SvxPageUsage.Right;
  /** Synchronizes the original first-page sharing bit across both tabs. @param isHeader - Edited tab. @param state - Native tab controls. @returns Nothing. */
  function changeStory(isHeader: boolean, state: SvxHFPageState): void {
    if (isHeader) {
      setHeaderState(state);
      if (state.sharedFirst !== headerState.sharedFirst)
        setFooterState({ ...footerState, sharedFirst: state.sharedFirst });
    } else {
      setFooterState(state);
      if (state.sharedFirst !== footerState.sharedFirst)
        setHeaderState({ ...headerState, sharedFirst: state.sharedFirst });
    }
  }
  const [, redraw] = useState(0);
  /** Renders the current item-owner draft. @returns Nothing. */
  function onFillChange(): void {
    redraw(
      /** Increments the widget version. @param version - Current version. @returns Next version. */ (
        version,
      ) => version + 1,
    );
  }
  /** Resolves labels using the current Writer localization port. @param key - UI resource key. @param fallback - Source label. @returns Localized label. */
  function pageLabel(key: string, fallback: string): string {
    return localization.GetText(`writer.page-style.${key}`, fallback);
  }
  const pages: readonly (readonly [string, string])[] = [
    ...(organizer ? [["organizer", pageLabel("general-tab", "General")] as const] : []),
    ["page", pageLabel("page-tab", "Page")],
    ["area", pageLabel("area-tab", "Area")],
    ["transparence", pageLabel("transparency-tab", "Transparency")],
    ["header", pageLabel("header", "Header")],
    ["footer", pageLabel("footer", "Footer")],
    ...(!htmlMode && pageInput
      ? ([
          ["borders", pageLabel("borders", "Borders")],
          ["footnotes", pageLabel("footnote-tab", "Footnote")],
          ["textgrid", pageLabel("text-grid", "Text Grid")],
        ] as const)
      : []),
  ];
  const bitmap = area?.GetFillStyle() === FillStyle.BITMAP ? area.bitmap : undefined;
  const [page] = useState(
    /** Creates the original page-geometry and list owners for this request. @returns Page tab. */ () =>
      new SvxPageDescPage(
        initialValue,
        getPageFormatDefaultLimits(),
        /** Resolves original resource context and label through the actual platform localization port. @param context - Source context. @param text - Source label. @returns Translated label or source fallback. */ (
          context,
          text,
        ) => localization.GetText(`${context}.${text}`, text),
        pageInput,
      ),
  );
  const [draft, setDraft] = useState(page.GetGeometry());
  const direction =
    (pageInput?.Get(RES_FRAMEDIR) as SvxFrameDirectionItem | undefined)?.GetValue() ??
    SvxFrameDirection.Horizontal_LR_TB;
  const gridPreview = {
    ...draft,
    topMargin:
      draft.topMargin + (headerState.enabled ? headerState.height + headerState.spacing : 0),
    bottomMargin:
      draft.bottomMargin + (footerState.enabled ? footerState.height + footerState.spacing : 0),
  };
  const box = (borderOutput?.GetItemIfSet(RES_BOX, false) ?? pageInput?.Get(RES_BOX)) as
    SvxBoxItem | undefined;
  const gridWidth =
    gridPreview.width -
    gridPreview.leftMargin -
    gridPreview.rightMargin -
    (box?.GetDistance(SvxBoxItemLine.LEFT) ?? 0) -
    (box?.GetDistance(SvxBoxItemLine.RIGHT) ?? 0);
  const gridHeight =
    gridPreview.height -
    gridPreview.topMargin -
    gridPreview.bottomMargin -
    (box?.GetDistance(SvxBoxItemLine.TOP) ?? 0) -
    (box?.GetDistance(SvxBoxItemLine.BOTTOM) ?? 0);
  const gridSize = IsVerticalTextGrid(direction)
    ? { width: gridHeight, height: gridWidth }
    : { width: gridWidth, height: gridHeight };
  const [textGrid] = useState(
    /** Retains the original Text Grid tab state throughout the request. @returns Native Text Grid owner. */
    () => (!htmlMode && pageInput ? new SwTextGridPage(pageInput, gridSize) : undefined),
  );
  useEffect(
    /** Releases the original Text Grid owner when the request ends. @returns Cleanup. */
    () => {
      return /** Releases the grid draft. @returns Nothing. */ () => textGrid?.Dispose();
    },
    [textGrid],
  );
  const [footnote] = useState(
    /** Retains the page-owned footnote settings across tab visits. @returns Native Footnote tab owner. */
    () => (!htmlMode && pageInput ? new SwFootNotePage(pageInput) : undefined),
  );
  /** Activates the original notebook page and exchanges the current geometry. @param tab - Native tab identity. @returns Nothing. */
  function activate(tab: string): void {
    if (tab === "textgrid") textGrid?.UpdatePageSize(gridSize);
    if (tab === "footnotes")
      footnote?.ActivatePage(gridPreview.height - gridPreview.topMargin - gridPreview.bottomMargin);
    setActive(tab);
  }
  const [paper, setPaper] = useState(page.GetPaperSizeBox().get_active_id());
  const ranges = page.GetFieldRanges();
  /** Publishes original geometry and selection after one source event. @returns Nothing. */
  function sync(): void {
    setDraft(page.GetGeometry());
    setPaper(page.GetPaperSizeBox().get_active_id());
    setError(undefined);
  }
  const [error, setError] = useState<string>();
  const previewScale = 150 / Math.max(draft.width, draft.height);
  const preview = useMemo(
    /** Projects the page preview dimensions. @returns Preview CSS dimensions. */ () => ({
      height: draft.height * previewScale,
      width: draft.width * previewScale,
    }),
    [draft.height, draft.width, previewScale],
  );

  /** Delegates a physical axis or margin edit to its original source handler. @param key - Page field. @param twips - Accepted physical length. @returns Nothing. */
  function updateLength(
    key: "width" | "height" | "leftMargin" | "rightMargin" | "topMargin" | "bottomMargin",
    twips: number,
  ): void {
    if (key === "width" || key === "height") page.PaperSizeModify_Impl(key, twips);
    else page.SetMargin(key, twips);
    sync();
  }

  /** Emits the accepted geometry and only the changed native dialog items. @param value - Accepted geometry. @param items - Optional owned output. @returns Nothing. */
  function accept(value: WriterPageDescriptorValue, items?: SfxItemSet): void {
    if (changedFollow !== undefined) onSubmit(value, items, changedFollow);
    else if (items) onSubmit(value, items);
    else onSubmit(value);
  }

  return (
    <div
      aria-label={title}
      aria-modal="true"
      data-writer-modal="true"
      className="fixed inset-0 z-50 grid place-items-center bg-slate-950/40 p-4"
      onKeyDown={
        /** Cancels the exact active page-style request. @param event - Native key. @returns Nothing. */ (
          event,
        ) => {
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
        className="w-full max-w-2xl bg-white"
        onSubmit={
          /** Validates and accepts the draft. @param event - Form submission. @returns Nothing. */ (
            event,
          ) => {
            event.preventDefault();
            try {
              const geometry = validateWriterPageDescriptor({
                ...initialValue,
                ...page.GetAcceptedGeometry(),
              });
              if (!pageInput) {
                accept(geometry);
                return;
              }
              const output = new SfxItemSet(pageInput.GetPool(), [
                [RES_BOX, RES_SHADOW],
                [RES_TEXTGRID, RES_TEXTGRID],
                [XATTR_FILL_FIRST, XATTR_FILL_LAST],
                [SID_ATTR_PAGE, SID_ATTR_PAGE],
                [headerFooterSetSlot(true), headerFooterSetSlot(false)],
                [SID_SWREGISTER_COLLECTION, SID_SWREGISTER_COLLECTION],
                [SID_SWREGISTER_MODE, SID_SWREGISTER_MODE],
                [FN_PARAM_FTN_INFO, FN_PARAM_FTN_INFO],
              ]);
              page.FillPageItemSet(output);
              area?.FillItemSet(output);
              transparency?.FillItemSet(output);
              header?.FillItemSet(headerState, output);
              footer?.FillItemSet(footerState, output);
              if (borderOutput) output.PutSet(borderOutput);
              textGrid?.FillItemSet(output);
              footnote?.FillItemSet(output);
              if (hasRegister && (registerMode || registerMode !== initialRegister)) {
                output.Put(new SwRegisterItem(registerMode, SID_SWREGISTER_MODE), true);
                if (registerMode)
                  output.Put(new SfxStringItem(SID_SWREGISTER_COLLECTION, registerStyle), true);
              }
              if (output.Count()) accept(geometry, output);
              else {
                output.Dispose();
                accept(geometry);
              }
            } catch (caught) {
              setError(caught instanceof Error ? caught.message : "Invalid page geometry.");
            }
          }
        }
      >
        <WriterDialogHeader title={title} onClose={onCancel} />
        <div className="writer-dialog-content">
          {area && (
            <div
              role="tablist"
              aria-label={pageLabel("title", "Page Style")}
              className="writer-dialog-tabs"
            >
              {pages.map(
                /** Renders one page listed by the native controller. @param entry - Tab ID and label. @param index - Tab order. @returns Tab. */
                ([tab, title], index) => (
                  <button
                    type="button"
                    role="tab"
                    key={tab}
                    id={`${id}-${tab}`}
                    aria-selected={active === tab}
                    aria-controls={`${id}-panel-${tab}`}
                    tabIndex={active === tab ? 0 : -1}
                    className="rounded-t border-b px-3 py-2 text-sm aria-selected:border-indigo-600 aria-selected:text-indigo-700"
                    onClick={/** Activates this page. @returns Nothing. */ () => activate(tab)}
                    onKeyDown={
                      /** Walks the native notebook order. @param event - Tab key action. @returns Nothing. */
                      (event) => {
                        const direction =
                          event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0;
                        const next =
                          event.key === "Home"
                            ? pages[0]
                            : event.key === "End"
                              ? pages.at(-1)
                              : direction
                                ? pages[(index + direction + pages.length) % pages.length]
                                : undefined;
                        if (!next) return;
                        event.preventDefault();
                        activate(next[0]);
                        globalThis.document.getElementById(`${id}-${next[0]}`)?.focus();
                      }
                    }
                  >
                    {title}
                  </button>
                ),
              )}
            </div>
          )}
          {organizer && (
            <div
              role="tabpanel"
              id={`${id}-panel-organizer`}
              aria-labelledby={`${id}-organizer`}
              hidden={active !== "organizer"}
            >
              <div className="grid gap-3">
                <label className="grid gap-1 text-sm font-semibold">
                  {pageLabel("name", "Name")}
                  <input
                    className="rounded border border-slate-300 px-3 py-2 font-normal"
                    readOnly
                    value={organizer.name}
                  />
                </label>
                <label className="grid gap-1 text-sm font-semibold">
                  {pageLabel("next-style", "Next style")}
                  <select
                    ref={followControl}
                    value={followName}
                    onChange={
                      /** Selects the next page style in the original General tab. @param event - Native choice. @returns Nothing. */ (
                        event,
                      ) => setFollowName(event.currentTarget.value)
                    }
                    className="rounded border border-slate-300 px-3 py-2 font-normal"
                  >
                    {organizer.pageStyleNames.map(
                      /** Adds an available named page template. @param name - Style name. @returns Style option. */
                      (name) => (
                        <option key={name} value={name}>
                          {name}
                        </option>
                      ),
                    )}
                  </select>
                </label>
              </div>
            </div>
          )}
          <div
            role={area && "tabpanel"}
            id={`${id}-panel-page`}
            aria-labelledby={area && `${id}-page`}
            className={
              active === "page" ? "grid gap-6 md:grid-cols-[minmax(0,1fr)_190px]" : "hidden"
            }
          >
            <div className="grid gap-4">
              <fieldset className="grid grid-cols-2 gap-3 rounded-lg border border-slate-200 p-3">
                <legend className="px-1 text-sm font-bold text-slate-700">Paper format</legend>
                <label className="col-span-2 grid gap-1 text-sm font-semibold text-slate-700">
                  Format
                  <select
                    ref={initialControl}
                    aria-label="Paper format"
                    className="rounded-md border border-slate-300 px-3 py-2 font-normal"
                    onChange={
                      /** Applies one paper-format selection. @param event - Select change. @returns Nothing. */ (
                        event,
                      ) => {
                        page.PaperSizeSelect_Impl(Number(event.target.value) as Paper);
                        sync();
                      }
                    }
                    value={paper}
                  >
                    {page
                      .GetPaperSizeBox()
                      .GetEntries()
                      .map(
                        /** Retains the actual source list order and IDs. @param entry - Native paper row. @returns Platform option. */ (
                          entry,
                        ) => (
                          <option key={entry.paper} value={entry.paper}>
                            {entry.label}
                          </option>
                        ),
                      )}
                  </select>
                </label>
                <MetricField
                  unit={unit}
                  label="Width"
                  minimum={ranges.width.minimum}
                  maximum={ranges.width.maximum}
                  value={draft.width}
                  onChange={
                    /** Updates custom width. @param value - Physical twips. @returns Nothing. */ (
                      value,
                    ) => updateLength("width", value)
                  }
                />
                <MetricField
                  unit={unit}
                  label="Height"
                  minimum={ranges.height.minimum}
                  maximum={ranges.height.maximum}
                  value={draft.height}
                  onChange={
                    /** Updates custom height. @param value - Physical twips. @returns Nothing. */ (
                      value,
                    ) => updateLength("height", value)
                  }
                />
                <label className="flex items-center gap-2 text-sm text-slate-700">
                  <input
                    checked={!draft.landscape}
                    name="orientation"
                    onChange={
                      /** Selects portrait orientation. @returns Nothing. */ () => {
                        page.SwapOrientation_Impl(false);
                        sync();
                      }
                    }
                    type="radio"
                  />
                  Portrait
                </label>
                <label className="flex items-center gap-2 text-sm text-slate-700">
                  <input
                    checked={draft.landscape}
                    name="orientation"
                    onChange={
                      /** Selects landscape orientation. @returns Nothing. */ () => {
                        page.SwapOrientation_Impl(true);
                        sync();
                      }
                    }
                    type="radio"
                  />
                  Landscape
                </label>
              </fieldset>
              <fieldset className="grid grid-cols-2 gap-3 rounded-lg border border-slate-200 p-3">
                <legend className="px-1 text-sm font-bold text-slate-700">Margins</legend>
                <MetricField
                  unit={unit}
                  label="Left"
                  minimum={ranges.leftMargin.minimum}
                  maximum={ranges.leftMargin.maximum}
                  value={draft.leftMargin}
                  onChange={
                    /** Updates the left margin. @param value - Physical twips. @returns Nothing. */ (
                      value,
                    ) => updateLength("leftMargin", value)
                  }
                />
                <MetricField
                  unit={unit}
                  label="Right"
                  minimum={ranges.rightMargin.minimum}
                  maximum={ranges.rightMargin.maximum}
                  value={draft.rightMargin}
                  onChange={
                    /** Updates the right margin. @param value - Physical twips. @returns Nothing. */ (
                      value,
                    ) => updateLength("rightMargin", value)
                  }
                />
                <MetricField
                  unit={unit}
                  label="Top"
                  minimum={ranges.topMargin.minimum}
                  maximum={ranges.topMargin.maximum}
                  value={draft.topMargin}
                  onChange={
                    /** Updates the top margin. @param value - Physical twips. @returns Nothing. */ (
                      value,
                    ) => updateLength("topMargin", value)
                  }
                />
                <MetricField
                  unit={unit}
                  label="Bottom"
                  minimum={ranges.bottomMargin.minimum}
                  maximum={ranges.bottomMargin.maximum}
                  value={draft.bottomMargin}
                  onChange={
                    /** Updates the bottom margin. @param value - Physical twips. @returns Nothing. */ (
                      value,
                    ) => updateLength("bottomMargin", value)
                  }
                />
              </fieldset>
              {pageInput && (
                <fieldset className="grid gap-2 rounded-lg border border-slate-200 p-3 text-sm">
                  <legend className="px-1 font-bold text-slate-700">
                    {pageLabel("layout-settings", "Layout settings")}
                  </legend>
                  <label className="grid gap-1">
                    {pageLabel("page-numbers", "Page numbers:")}
                    <select
                      className="rounded border px-2 py-1"
                      defaultValue={page.GetNumberingType()}
                      onChange={
                        /** Writes the selected native numbering type to the Page tab owner. @param event - Format selection. @returns Nothing. */ (
                          event,
                        ) => page.SetNumberingType(Number(event.currentTarget.value) as SvxNumType)
                      }
                    >
                      {!pageNumberingOptions.some(
                        /** Recognizes an imported number format the picker can display. @param option - Supported entry. @returns Whether present. */ ([
                          type,
                        ]) => type === page.GetNumberingType(),
                      ) && <option value={page.GetNumberingType()} disabled />}
                      {pageNumberingOptions.map(
                        /** Projects the localized native numbering example. @param option - Numbering entry. @returns Select option. */ ([
                          type,
                          label,
                        ]) => (
                          <option key={type} value={type}>
                            {localization.GetText(`RID_SVXSTRARY_NUMBERINGTYPE.${label}`, label)}
                          </option>
                        ),
                      )}
                    </select>
                  </label>
                  {hasRegister && (
                    <>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={registerMode}
                          onChange={
                            /** Toggles the Page tab's original register controls. @param event - Checkbox edit. @returns Nothing. */
                            (event) => setRegisterMode(event.currentTarget.checked)
                          }
                        />
                        {pageLabel("use-page-line-spacing", "Use page line-spacing")}
                      </label>
                      <label className="grid gap-1 ps-5">
                        {pageLabel("reference-style", "Reference Style:")}
                        <select
                          className="rounded border px-2 py-1"
                          disabled={!registerMode}
                          value={registerStyle}
                          onChange={
                            /** Selects the original reference paragraph style. @param event - Style edit. @returns Nothing. */
                            (event) => setRegisterStyle(event.currentTarget.value)
                          }
                        >
                          {registerStyles.slice(1).map(
                            /** Presents a visible paragraph style. @param name - Name. @returns Picker entry. */
                            (name) => (
                              <option key={name}>{name}</option>
                            ),
                          )}
                        </select>
                      </label>
                    </>
                  )}
                </fieldset>
              )}
            </div>
            <div className="grid content-start justify-items-center gap-3 rounded-lg bg-slate-100 p-4">
              <span className="text-xs font-bold uppercase tracking-wide text-slate-500">
                Preview
              </span>
              <div
                className="relative border border-slate-500 bg-white shadow-md"
                style={{ height: preview.height, width: preview.width }}
              >
                <div
                  className="absolute border border-dashed border-indigo-400 bg-indigo-50/40"
                  style={{
                    bottom: draft.bottomMargin * previewScale,
                    left: draft.leftMargin * previewScale,
                    right: draft.rightMargin * previewScale,
                    top: draft.topMargin * previewScale,
                  }}
                />
              </div>
            </div>
          </div>
          {area && active === "area" && (
            <div role="tabpanel" id={`${id}-panel-area`} aria-labelledby={`${id}-area`}>
              <AreaTabPage page={area} changed={onFillChange} label={pageLabel} />
            </div>
          )}
          {area && transparency && active === "transparence" && (
            <div
              role="tabpanel"
              id={`${id}-panel-transparence`}
              aria-labelledby={`${id}-transparence`}
            >
              <TransparencyTabPage
                page={transparency}
                changed={onFillChange}
                label={pageLabel}
                color={area.GetFillStyle() === FillStyle.SOLID ? area.GetColor() : undefined}
                bitmap={
                  bitmap &&
                  bitmapFillStyle(bitmap.GetBitmap(), bitmap.GetMode(), bitmap.GetPosition())
                }
              />
            </div>
          )}
          {(active === "header" || active === "footer") && header && footer && (
            <div role="tabpanel" id={`${id}-panel-${active}`} aria-labelledby={`${id}-${active}`}>
              <HeaderFooterTabPage
                key={active}
                state={active === "header" ? headerState : footerState}
                other={active === "header" ? footerState : headerState}
                header={active === "header"}
                originallyEnabled={(active === "header" ? header : footer).initial.enabled}
                allowSideSharing={allowSideSharing}
                geometry={draft}
                unit={unit}
                label={pageLabel}
                onChange={
                  /** Saves this tab's native values. @param state - New draft. @returns Nothing. */ (
                    state,
                  ) => changeStory(active === "header", state)
                }
              />
            </div>
          )}
          {active === "borders" && pageInput && borders && borderOutput && (
            <div role="tabpanel" id={`${id}-panel-borders`} aria-labelledby={`${id}-borders`}>
              <WriterFrameBorderPage
                page={borders}
                input={pageInput}
                output={borderOutput}
                unit={unit}
                label={pageLabel}
              />
            </div>
          )}
          {active === "footnotes" && footnote && (
            <div role="tabpanel" id={`${id}-panel-footnotes`} aria-labelledby={`${id}-footnotes`}>
              <WriterPageFootnote
                page={footnote}
                unit={unit}
                label={pageLabel}
                onChange={onFillChange}
              />
            </div>
          )}
          {active === "textgrid" && textGrid && (
            <div role="tabpanel" id={`${id}-panel-textgrid`} aria-labelledby={`${id}-textgrid`}>
              <WriterTextGridPage
                page={textGrid}
                layout={gridPreview}
                direction={direction}
                label={pageLabel}
              />
            </div>
          )}
          {error === undefined ? null : (
            <p role="alert" className="text-sm font-semibold text-red-700">
              {error}
            </p>
          )}
        </div>
        <div className="writer-dialog-actions">
          <button
            className="rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold"
            onClick={onCancel}
            type="button"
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

/** Renders one source metric entry over a physical Writer value. @param props - Label,unit,twips and callback. @returns Metric field. */
function MetricField({
  label,
  onChange,
  value,
  unit,
  minimum,
  maximum,
}: Readonly<{
  label: string;
  onChange: (twips: number) => void;
  value: number;
  unit: FieldUnit;
  minimum: number;
  maximum: number;
}>): React.JSX.Element {
  return (
    <label className="grid gap-1 text-sm font-semibold text-slate-700">
      {label}
      <MetricSpinButton
        aria-label={`${label} (${unit === FieldUnit.INCH ? "in" : unit === FieldUnit.CM ? "cm" : FieldUnit[unit].toLowerCase()})`}
        unit={unit}
        value={value}
        minimum={minimum}
        maximum={maximum}
        onValueChange={onChange}
        className="min-w-0 rounded-md border border-slate-300 px-2 py-1.5 font-normal"
      />
    </label>
  );
}
