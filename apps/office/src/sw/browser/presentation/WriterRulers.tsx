/** @fileoverview Browser projection of Writer's SwRuler/SvxRuler page and paragraph handles. */

import {
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type MouseEvent as ReactMouseEvent,
  type Ref,
} from "react";
import { createPortal } from "react-dom";
import { snapRulerDistance } from "../../../svx/source/dialog/svxruler";
import { SvxTabAdjust } from "../../../editeng/inc/tstpitem";

import type { WriterPageDescriptorValue } from "../../source/core/layout/pagedesc";
import type { WriterParagraphProjection } from "./writer-view-projection";
import { useRulerTracking, type RulerTracking } from "./use-ruler-tracking";
import type { WriterParagraphIndentValue } from "../../source/uibase/wrtsh/wrtsh1";

import { WriterRulerTicks } from "./WriterRulerTicks";
import type { RulerUnitData } from "../../../svtools/source/control/ruler";
import { DEFAULT_RULER_UNIT, getRulerTickTwips } from "./writer-ruler-ticks";

const TWIPS_PER_CSS_PIXEL = 15;

/** Native document-origin indent entry point; copied geometry outlives only the gesture. */
export interface WriterRulerDocumentDrag {
  readonly StartDocDrag: (event: ReactMouseEvent<HTMLElement>, textLeft: number) => boolean;
}

/** Model values and Writer command callbacks consumed by both rulers. */
export interface WriterRulersProps {
  readonly documentDragRef?: Ref<WriterRulerDocumentDrag>;
  readonly documentOwner?: object;
  readonly onDocumentIndentChange?: (value: WriterParagraphIndentValue) => void;
  readonly horizontalVisible: boolean;
  readonly active?: boolean;
  readonly unitData?: RulerUnitData;
  readonly onPageChange: (edge: "left" | "right" | "top" | "bottom", deltaTwips: number) => void;
  readonly onParagraphIndentChange: (
    edge: "left" | "firstLine" | "right",
    deltaTwips: number,
  ) => void;
  readonly page: WriterPageDescriptorValue;
  readonly paragraph: WriterParagraphProjection;
  readonly onTabStopAdd?: (positionTwips: number) => void;
  readonly onTabGroupMove?: (positions: ReadonlyMap<number, number>) => void;
  readonly onTabStopMove?: (index: number, deltaTwips: number) => void;
}

/** Renders native unit ticks and draggable Writer margin/indent markers. @param props - Geometry, paragraph, visibility, and commit callbacks. @returns Writer rulers. */
export function WriterRulers(props: WriterRulersProps): React.JSX.Element {
  const unitData = props.unitData ?? DEFAULT_RULER_UNIT;
  const tracking = useRulerTracking(
    props.horizontalVisible && props.active !== false,
    props.documentOwner,
  );
  const frame = {
    start: toRulerPixel(props.page.leftMargin),
    end: toRulerPixel(props.page.width - props.page.rightMargin),
  };
  const rulerSurface = useRef<HTMLDivElement | null>(null);
  const [documentIndent, setDocumentIndent] = useState<WriterParagraphIndentValue | null>(null);
  const [documentDragEdge, setDocumentDragEdge] = useState<"left" | "right">("left");
  const [followingTabs, setFollowingTabs] = useState<ReadonlyMap<number, number> | null>(null);
  const [firstTravel, setFirstTravel] = useState(0);
  const [newTab, setNewTab] = useState<number | null>(null);
  const [newTabWorkspace, setNewTabWorkspace] = useState<HTMLElement | null>(null);
  useImperativeHandle(
    props.documentDragRef,
    /** Supplies native StartDocDrag without synthetic handle events. @returns Document gesture entry point. */ () => ({
      /** Tests bottom indents after tab precedence and starts existing ruler tracking. @param event - Actual document mouse input. @param textLeft - Copied StateTabWin text-left geometry. @returns Whether tracking was admitted. */
      StartDocDrag: (event, textLeft) => {
        const surface = rulerSurface.current,
          apply = props.onDocumentIndentChange;
        if (
          props.active === false ||
          surface === null ||
          apply === undefined ||
          event.button !== 0 ||
          event.detail !== 1 ||
          tracking.IsTracking()
        )
          return false;
        const page = event.currentTarget.querySelectorAll<HTMLElement>("[data-writer-page]");
        const targetPage = (event.target as HTMLElement).closest<HTMLElement>("[data-writer-page]");
        if (targetPage === null || ![...page].includes(targetPage)) return false;
        const x = event.clientX - targetPage.getBoundingClientRect().left;
        const height = surface.getBoundingClientRect().height || 32;
        // Ruler::ImplDoHitTest uses (virHeight/2)-4 on each side, inclusive.
        const halfWidth = Math.trunc((height - 6) / 2) - 4;
        if (x < -halfWidth || x > props.page.width / TWIPS_PER_CSS_PIXEL + halfWidth) return false;
        const right = props.paragraph.computedStyle.rightMarginPt * 20;
        const firstLine = props.paragraph.computedStyle.firstLineIndentPt * 20;
        const tabOrigin =
          props.page.leftMargin +
          ((props.paragraph.rulerTabSettings?.relativeToIndent ?? true) ? textLeft : 0);
        if (
          (props.paragraph.rulerTabStops ?? []).some(
            /** Gives explicit tabs native precedence over indent hits. @param stop - Stored visible tab. @returns Whether its horizontal hit rectangle contains the document point. */ (
              stop,
            ) => {
              const anchor = toRulerPixel(tabOrigin + stop.positionPt * 20);
              const offset =
                stop.adjustment === SvxTabAdjust.Left
                  ? 0
                  : stop.adjustment === SvxTabAdjust.Right
                    ? -8
                    : -3;
              const width =
                stop.adjustment === SvxTabAdjust.Left
                  ? 7
                  : stop.adjustment === SvxTabAdjust.Right
                    ? 9
                    : 8;
              return x >= anchor + offset && x <= anchor + offset + width - 1;
            },
          )
        )
          return false;
        const rightPosition = toRulerPixel(props.page.width - props.page.rightMargin - right);
        const leftPosition = toRulerPixel(props.page.leftMargin + textLeft);
        const edge =
          Math.abs(x - rightPosition) <= halfWidth
            ? "right"
            : Math.abs(x - leftPosition) <= halfWidth
              ? "left"
              : undefined;
        if (edge === undefined) return false;
        const position = edge === "left" ? leftPosition : rightPosition;
        const initial = { left: textLeft, firstLine, right };
        return (
          startDrag(
            event,
            "x",
            position,
            { ...frame, kind: edge, value: initial[edge] },
            /** Paints copied indent geometry without retaining a label node. @param delta - Preview distance or release. @returns Nothing. */ (
              delta,
            ) =>
              setDocumentIndent(
                delta === null
                  ? null
                  : {
                      ...initial,
                      ...(edge === "left"
                        ? { left: initial.left + delta * TWIPS_PER_CSS_PIXEL }
                        : { right: initial.right - delta * TWIPS_PER_CSS_PIXEL }),
                    },
              ),
            /** Applies only changed accepted geometry to current selection as after native immediate label-node reset. @param delta - Final twip distance. @returns Nothing. */ (
              delta,
            ) => {
              if (delta !== 0)
                apply({
                  ...initial,
                  ...(edge === "left"
                    ? { left: initial.left + delta }
                    : { right: initial.right - delta }),
                });
            },
            tracking,
            /** Captures existing workspace guide ownership. @returns Nothing. */ () => {
              setDocumentDragEdge(edge);
              setNewTabWorkspace(surface.closest('[aria-label="Writer workspace"]'));
            },
            unitData,
          ) !== undefined
        );
      },
    }),
  );
  const pageWidth = props.page.width / TWIPS_PER_CSS_PIXEL;
  const paragraphLeft = documentIndent?.left ?? props.paragraph.textLeftMargin;
  const rulerTabStops = props.paragraph.rulerTabStops ?? [];
  const firstLine = props.paragraph.computedStyle.firstLineIndentPt * 20;
  const paragraphRight = documentIndent?.right ?? props.paragraph.computedStyle.rightMarginPt * 20;
  const tabOriginIndent =
    (props.paragraph.rulerTabSettings?.relativeToIndent ?? true) ? paragraphLeft : 0;
  const tabOrigin = props.page.leftMargin + tabOriginIndent;
  const defaultTabs = createRulerDefaultTabs(
    props.page.leftMargin + paragraphLeft,
    props.page.width - props.page.rightMargin - paragraphRight,
    tabOrigin,
    (rulerTabStops.at(-1)?.positionPt ?? 0) * 20,
    props.paragraph.rulerTabSettings?.defaultDistance ?? 1134,
  );
  return (
    <>
      {props.horizontalVisible ? (
        <div
          aria-label="Writer horizontal ruler"
          inert={props.active === false}
          className="col-start-2 row-start-1 h-8 overflow-hidden border-b border-slate-300 bg-slate-100"
          role="toolbar"
        >
          <div
            ref={rulerSurface}
            className="relative mx-auto h-full bg-white text-[9px] text-slate-500"
            style={{ width: pageWidth }}
            onPointerDown={
              /** Handles Writer formatting state. @param event - Input value. @returns Callback result. */ (
                event,
              ) => {
                const addTab = props.onTabStopAdd;
                if (
                  event.button !== 0 ||
                  event.detail > 1 ||
                  tracking.IsTracking() ||
                  event.target !== event.currentTarget ||
                  addTab === undefined
                )
                  return;
                const position = Math.round(
                  (event.clientX - event.currentTarget.getBoundingClientRect().left) *
                    TWIPS_PER_CSS_PIXEL -
                    props.page.leftMargin -
                    tabOriginIndent,
                );
                if (position <= 0) return;
                const owner = event.currentTarget;
                const pagePosition = tabOrigin + position;
                startDrag(
                  event,
                  "x",
                  pagePosition / TWIPS_PER_CSS_PIXEL,
                  { ...frame, kind: "tab" },
                  /** Paints a new tab locally until tracking accepts it. @param delta - Transient pixel delta. @returns Nothing. */
                  (delta) =>
                    setNewTab(delta === null ? null : pagePosition / TWIPS_PER_CSS_PIXEL + delta),
                  /** Creates one model tab only after an accepted gesture. @param delta - Final snapped twip delta. @returns Nothing. */
                  (delta) => addTab(position + delta),
                  tracking,
                  /** Captures document geometry without changing the model. @returns Nothing. */ () =>
                    setNewTabWorkspace(owner.closest('[aria-label="Writer workspace"]')),
                  unitData,
                );
              }
            }
          >
            <div
              className="absolute inset-y-0 left-0 bg-slate-300/80"
              style={{ width: props.page.leftMargin / TWIPS_PER_CSS_PIXEL }}
            />
            <div
              className="absolute inset-y-0 right-0 bg-slate-300/80"
              style={{ width: props.page.rightMargin / TWIPS_PER_CSS_PIXEL }}
            />
            <WriterRulerTicks
              unitData={unitData}
              lengthTwips={props.page.width}
              orientation="horizontal"
              originTwips={props.page.leftMargin}
            />
            <RulerHandle
              tracking={tracking}
              unitData={unitData}
              ariaLabel="Left page margin"
              axis="x"
              className="h-full w-2 bg-indigo-700/70"
              geometry={{ ...frame, kind: "marginStart" }}
              position={props.page.leftMargin / TWIPS_PER_CSS_PIXEL}
              onCommit={
                /** Commits the left page margin. @param delta - Drag delta in twips. @returns Nothing. */ (
                  delta,
                ) => props.onPageChange("left", delta)
              }
            />
            <RulerHandle
              tracking={tracking}
              unitData={unitData}
              ariaLabel="Right page margin"
              axis="x"
              className="h-full w-2 bg-indigo-700/70"
              geometry={{ ...frame, kind: "marginEnd" }}
              position={(props.page.width - props.page.rightMargin) / TWIPS_PER_CSS_PIXEL}
              onCommit={
                /** Commits the right page margin. @param delta - Drag delta in twips. @returns Nothing. */ (
                  delta,
                ) => props.onPageChange("right", delta)
              }
            />
            <RulerHandle
              tracking={tracking}
              unitData={unitData}
              onTravel={setFirstTravel}
              onLeftOnly={
                props.onDocumentIndentChange &&
                /** Keeps the first line anchored for the proportional modifier. @param delta - Left indent change. @returns Nothing. */ ((
                  delta,
                ) => {
                  const left = Math.max(0, paragraphLeft + delta);
                  if (left !== paragraphLeft)
                    props.onDocumentIndentChange?.({
                      left,
                      right: paragraphRight,
                      firstLine: firstLine + paragraphLeft - left,
                    });
                })
              }
              ariaLabel="Paragraph left indent"
              axis="x"
              className="h-0 w-0 border-x-[6px] border-b-[8px] border-x-transparent border-b-slate-950"
              edge="bottom"
              geometry={{ ...frame, kind: "left", value: paragraphLeft }}
              position={toRulerPixel(props.page.leftMargin + paragraphLeft)}
              onCommit={
                /** Commits the paragraph left indent. @param delta - Drag delta in twips. @returns Nothing. */ (
                  delta,
                ) => props.onParagraphIndentChange("left", delta)
              }
            />
            {!props.paragraph.computedStyle.autoFirstLineIndent && (
              <RulerHandle
                tracking={tracking}
                unitData={unitData}
                ariaLabel="First line indent"
                axis="x"
                className="h-0 w-0 border-x-[6px] border-t-[8px] border-x-transparent border-t-indigo-700"
                geometry={{
                  ...frame,
                  kind: "firstLine",
                  value: firstLine,
                  base: toRulerPixel(props.page.leftMargin + paragraphLeft),
                }}
                position={
                  toRulerPixel(props.page.leftMargin + paragraphLeft + firstLine) + firstTravel
                }
                onCommit={
                  /** Commits the first-line indent. @param delta - Drag delta in twips. @returns Nothing. */ (
                    delta,
                  ) => props.onParagraphIndentChange("firstLine", delta)
                }
              />
            )}
            <RulerHandle
              tracking={tracking}
              unitData={unitData}
              ariaLabel="Paragraph right indent"
              axis="x"
              className="h-0 w-0 border-x-[6px] border-b-[8px] border-x-transparent border-b-slate-950"
              edge="bottom"
              geometry={{ ...frame, kind: "right", value: paragraphRight }}
              position={toRulerPixel(props.page.width - props.page.rightMargin - paragraphRight)}
              onCommit={
                /** Commits the paragraph right indent. @param delta - Drag delta in twips. @returns Nothing. */ (
                  delta,
                ) => props.onParagraphIndentChange("right", delta)
              }
            />
            {rulerTabStops.map(
              /** Presents an explicit tab without changing its raw item index. @param stop - Paired model identity and position. @param ordinal - Visible marker ordinal. @returns Ruler handle. */ (
                { positionPt, index, adjustment },
                ordinal,
              ) => (
                <RulerHandle
                  tracking={tracking}
                  unitData={unitData}
                  ariaLabel={`Tab stop ${ordinal + 1}`}
                  axis="x"
                  className="h-3 text-indigo-700"
                  onDelete={
                    /** Removes the original explicit stop through the same history transaction. @returns Nothing. */ () =>
                      props.onTabStopMove?.(index, -Math.round(positionPt * 20))
                  }
                  tabAdjustment={adjustment}
                  edge="bottom"
                  key={`${positionPt}-${index}`}
                  geometry={{
                    ...frame,
                    kind: "tab",
                    value: Math.round(positionPt * 20),
                    base: toRulerPixel(tabOrigin),
                  }}
                  position={followingTabs?.get(index) ?? toRulerPixel(tabOrigin + positionPt * 20)}
                  onGroup={
                    /** Distributes subsequent tabs in device coordinates before converting the accepted group once. @param delta - Pixel movement. @param proportional - Ctrl instead of Shift. @param commit - Whether to write the item. @returns Nothing. */ (
                      delta,
                      proportional,
                      commit,
                    ) => {
                      if (delta === null || delta === 0) {
                        setFollowingTabs(null);
                        return;
                      }
                      const anchor = toRulerPixel(tabOrigin + positionPt * 20);
                      const available = frame.end - anchor;
                      const targets = new Map<number, number>();
                      for (const stop of rulerTabStops.slice(commit ? ordinal : ordinal + 1)) {
                        const pixel = toRulerPixel(tabOrigin + stop.positionPt * 20);
                        const offset = pixel - anchor;
                        const fraction =
                          available > 0 ? Math.trunc((offset * 1000) / available) : 0;
                        const next =
                          anchor +
                          delta +
                          (proportional && available > 0
                            ? Math.trunc(((available - delta) * fraction) / 1000)
                            : offset);
                        targets.set(
                          stop.index,
                          commit ? (next - toRulerPixel(tabOrigin)) * TWIPS_PER_CSS_PIXEL : next,
                        );
                      }
                      if (commit) props.onTabGroupMove?.(targets);
                      else setFollowingTabs(targets);
                    }
                  }
                  onCommit={
                    /** Handles Writer formatting state. @param delta - Input value. @returns Callback result. */ (
                      delta,
                    ) => props.onTabStopMove?.(index, delta)
                  }
                />
              ),
            )}
            {defaultTabs.map(
              /** Displays one generated Default tab without an editing hit target. @param tab - Logical grid and rounded pixel position. @returns Noninteractive marker. */
              (tab) => (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 h-3 text-indigo-700"
                  data-ruler-default-tab={tab.positionTwips}
                  key={tab.positionTwips}
                  style={{ left: tab.positionPixels }}
                >
                  <RulerTabGlyph adjustment={SvxTabAdjust.Default} anchor={0} />
                </span>
              ),
            )}
            {newTab === null ? null : (
              <span
                aria-hidden="true"
                data-ruler-new-tab="true"
                className="pointer-events-none absolute bottom-0 h-3 text-indigo-700"
                style={{ left: newTab }}
              >
                <RulerTabGlyph adjustment={SvxTabAdjust.Left} anchor={0} />
              </span>
            )}
          </div>
        </div>
      ) : null}
      {newTab !== null && newTabWorkspace !== null
        ? createPortal(renderDragGuides(newTabWorkspace, "x", newTab, null), document.body)
        : null}
      {documentIndent !== null && newTabWorkspace !== null
        ? createPortal(
            renderDragGuides(
              newTabWorkspace,
              "x",
              toRulerPixel(
                documentDragEdge === "left"
                  ? props.page.leftMargin + documentIndent.left
                  : props.page.width - props.page.rightMargin - documentIndent.right,
              ),
              null,
            ),
            document.body,
          )
        : null}
    </>
  );
}

/** Renders a page-owned vertical ruler in the same scroll and page coordinate space. @param props - Page descriptor and change callback. @returns Vertical ruler. */
export function WriterVerticalRuler({
  active = true,
  onPageChange,
  page,
  unitData = DEFAULT_RULER_UNIT,
}: Readonly<{
  active?: boolean;
  onPageChange: (edge: "left" | "right" | "top" | "bottom", deltaTwips: number) => void;
  page: WriterPageDescriptorValue;
  unitData?: RulerUnitData;
}>): React.JSX.Element {
  const tracking = useRulerTracking(active);
  const frame = {
    start: toRulerPixel(page.topMargin),
    end: toRulerPixel(page.height - page.bottomMargin),
  };
  return (
    <div
      aria-label="Writer vertical ruler"
      inert={!active}
      className="absolute left-0 top-0 w-8 bg-white text-[9px] text-slate-500"
      contentEditable={false}
      role="toolbar"
      style={{ height: page.height / TWIPS_PER_CSS_PIXEL }}
    >
      <div
        className="absolute inset-x-0 top-0 bg-slate-300/80"
        style={{ height: page.topMargin / TWIPS_PER_CSS_PIXEL }}
      />
      <div
        className="absolute inset-x-0 bottom-0 bg-slate-300/80"
        style={{ height: page.bottomMargin / TWIPS_PER_CSS_PIXEL }}
      />
      <WriterRulerTicks
        unitData={unitData}
        lengthTwips={page.height}
        orientation="vertical"
        originTwips={page.topMargin}
      />
      <RulerHandle
        tracking={tracking}
        unitData={unitData}
        ariaLabel="Top page margin"
        axis="y"
        className="h-2 w-full bg-indigo-700/70"
        geometry={{ ...frame, kind: "marginStart" }}
        position={page.topMargin / TWIPS_PER_CSS_PIXEL}
        onCommit={
          /** Commits the top page margin. @param delta - Drag delta in twips. @returns Nothing. */ (
            delta,
          ) => onPageChange("top", delta)
        }
      />
      <RulerHandle
        tracking={tracking}
        unitData={unitData}
        ariaLabel="Bottom page margin"
        axis="y"
        className="h-2 w-full bg-indigo-700/70"
        geometry={{ ...frame, kind: "marginEnd" }}
        position={(page.height - page.bottomMargin) / TWIPS_PER_CSS_PIXEL}
        onCommit={
          /** Commits the bottom page margin. @param delta - Drag delta in twips. @returns Nothing. */ (
            delta,
          ) => onPageChange("bottom", delta)
        }
      />
    </div>
  );
}

/** Renders one accessible drag handle and commits its final delta. @param props - Handle label, axis, style, position, and callback. @returns Handle button. */
function RulerHandle({
  ariaLabel,
  axis,
  className,
  edge,
  geometry,
  onCommit,
  onDelete,
  onGroup,
  onTravel,
  onLeftOnly,
  position,
  tracking,
  tabAdjustment,
  unitData,
}: Readonly<{
  ariaLabel: string;
  axis: "x" | "y";
  className: string;
  edge?: "top" | "bottom";
  geometry: RulerGeometry;
  onCommit: (deltaTwips: number) => void;
  onDelete?: () => void;
  onGroup?: (delta: number | null, proportional: boolean, commit: boolean) => void;
  onTravel?: (delta: number) => void;
  onLeftOnly?: ((delta: number) => void) | undefined;
  position: number;
  tracking: RulerTracking;
  tabAdjustment?: SvxTabAdjust;
  unitData: RulerUnitData;
}>): React.JSX.Element {
  const cancelDrag = useRef<(() => void) | undefined>(undefined);
  useEffect(
    /** Releases a removed handle while the surrounding ruler may survive. @returns Handle cleanup. */
    () => /** Discards a retained gesture. @returns Nothing. */ () => cancelDrag.current?.(),
    [],
  );
  const [dragDelta, setDragDelta] = useState<number | null>(null);
  const [dragWorkspace, setDragWorkspace] = useState<HTMLElement | null>(null);
  const [dragPageIndex, setDragPageIndex] = useState<number | null>(null);
  // DPI1 horizontal tab bounds from Ruler::ImplHitTest, relative to the stored tab position.
  const tabBounds =
    tabAdjustment === undefined
      ? undefined
      : tabAdjustment === SvxTabAdjust.Left
        ? { adjustment: tabAdjustment, offset: 0, width: 7 }
        : tabAdjustment === SvxTabAdjust.Right
          ? { adjustment: tabAdjustment, offset: -8, width: 9 }
          : { adjustment: tabAdjustment, offset: -3, width: 8 };
  return (
    <>
      <button
        aria-label={ariaLabel}
        className={`absolute z-20 ${className}`}
        onPointerDown={
          /** Starts one handle drag. @param event - Pointer-down event. @returns Nothing. */ (
            event,
          ) => {
            const owner = event.currentTarget;
            const proportional = event.ctrlKey || event.metaKey;
            const group = !event.altKey && proportional !== event.shiftKey ? onGroup : undefined;
            const leftOnly =
              (event.ctrlKey || event.metaKey) &&
              !event.shiftKey &&
              !event.altKey &&
              onLeftOnly !== undefined;
            const cancel = startDrag(
              event,
              axis,
              position,
              geometry,
              /** Follows the left marker with the first line unless Ctrl holds it fixed. @param delta - Transient pixels. @returns Nothing. */
              (delta) => {
                setDragDelta(delta);
                group?.(delta, proportional, false);
                if (!leftOnly) onTravel?.(delta ?? 0);
              },
              group
                ? /** Accepts the selected group in one undo record. @param delta - Item change. @returns Nothing. */ (
                    delta,
                  ) => {
                    if (delta !== 0)
                      group(
                        (delta + (geometry.value ?? 0)) / TWIPS_PER_CSS_PIXEL +
                          (geometry.base ?? 0) -
                          position,
                        proportional,
                        true,
                      );
                  }
                : leftOnly
                  ? onLeftOnly
                  : onCommit,
              tracking,
              /** Captures presentation ownership only for an admitted drag. @returns Nothing. */ () => {
                setDragWorkspace(owner.closest('[aria-label="Writer workspace"]'));
                const pageIndex = owner.closest<HTMLElement>("[data-ruler-page-index]");
                setDragPageIndex(
                  pageIndex === null ? null : Number(pageIndex.dataset.rulerPageIndex),
                );
              },
              unitData,
              onDelete,
            );
            if (cancel !== undefined) cancelDrag.current = cancel;
          }
        }
        style={
          axis === "x"
            ? {
                cursor: "ew-resize",
                left: position + (dragDelta ?? 0),
                ...(edge === "bottom" ? { bottom: 0 } : { top: 0 }),
                transform:
                  tabBounds === undefined
                    ? "translateX(-50%)"
                    : `translateX(${tabBounds.offset}px)`,
                ...(tabBounds === undefined ? {} : { width: tabBounds.width }),
              }
            : {
                cursor: "ns-resize",
                left: 0,
                top: position + (dragDelta ?? 0),
                transform: "translateY(-50%)",
              }
        }
        data-office-tooltip={ariaLabel}
        type="button"
      >
        {tabBounds === undefined ? null : (
          <RulerTabGlyph adjustment={tabBounds.adjustment} anchor={-tabBounds.offset} />
        )}
      </button>
      {dragDelta !== null && dragWorkspace !== null
        ? createPortal(
            renderDragGuides(dragWorkspace, axis, position + dragDelta, dragPageIndex),
            document.body,
          )
        : null}
    </>
  );
}

/** Draws the inspected DPI1 horizontal tab rectangles around their model anchor. @param props - Explicit adjustment and anchor within the hit target. @returns Tab glyph. */
function RulerTabGlyph({
  adjustment,
  anchor,
}: Readonly<{ adjustment: SvxTabAdjust; anchor: number }>): React.JSX.Element {
  const left = adjustment === SvxTabAdjust.Left;
  const right = adjustment === SvxTabAdjust.Right;
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute bottom-0"
      fill="currentColor"
      height={6}
      width={13}
      viewBox="-6 -5 13 6"
      shapeRendering="crispEdges"
      style={{ left: anchor - 6 }}
    >
      {adjustment === SvxTabAdjust.Default ? (
        <>
          <rect x={-2} y={0} width={5} height={1} />
          <rect x={0} y={-3} width={1} height={4} />
        </>
      ) : (
        <>
          <rect x={left ? 0 : right ? -6 : -3} y={-1} width={left || right ? 7 : 8} height={2} />
          <rect x={right ? -1 : 0} y={-5} width={2} height={6} />
          {adjustment === SvxTabAdjust.Decimal ? <rect x={3} y={-4} width={2} height={2} /> : null}
        </>
      )}
    </svg>
  );
}

/** Converts twips at CSS96dpi with VCL's signed llround rule. @param twips - Logical size. @returns DPI1 pixel. */
function toRulerPixel(twips: number): number {
  return Math.sign(twips) * Math.round(Math.abs(twips) / TWIPS_PER_CSS_PIXEL);
}

/** Fills the inspected SvxRuler buffer/grid after Writer has stripped Default and zero stops. @param paragraphLeft - Paragraph left edge in twips. @param paragraphRight - Paragraph right edge in twips. @param origin - Native relative/frame tab origin. @param lastTab - Last supplied explicit offset. @param distance - Effective document/item spacing. @returns Logical offsets paired with native rounded pixel positions. */
function createRulerDefaultTabs(
  paragraphLeft: number,
  paragraphRight: number,
  origin: number,
  lastTab: number,
  distance: number,
): readonly Readonly<{ positionTwips: number; positionPixels: number }>[] {
  const lastPixel = toRulerPixel(lastTab);
  const startPixel = toRulerPixel(paragraphLeft) + lastPixel;
  const rightPixel = toRulerPixel(paragraphRight);
  const distancePixel = toRulerPixel(distance);
  const count =
    startPixel > rightPixel || lastPixel > rightPixel || distancePixel === 0
      ? 0
      : Math.trunc((rightPixel - startPixel) / distancePixel) & 0xffff;
  const tabs: { positionTwips: number; positionPixels: number }[] = [];
  let offset = lastTab - (lastTab % distance);
  for (let index = 0; index < count; index += 1) {
    offset += distance;
    const pixel = toRulerPixel(origin + offset);
    if (pixel >= rightPixel) break;
    tabs.push({ positionTwips: offset, positionPixels: pixel });
  }
  return tabs;
}

/** Draws the current snapped position across the visible portions of document pages. @param workspace - Writer workspace. @param axis - Active ruler axis. @param position - Snapped page position in pixels. @param pageIndex - Active page for vertical drags. @returns Guide overlay. */
function renderDragGuides(
  workspace: HTMLElement,
  axis: "x" | "y",
  position: number,
  pageIndex: number | null,
): React.JSX.Element {
  const canvas = workspace.querySelector<HTMLElement>(
    '[aria-label="Writer document canvas"]',
  ) as HTMLElement;
  const canvasRect = canvas.getBoundingClientRect();
  const pages = canvas.querySelectorAll<HTMLElement>("[data-writer-page]");
  return (
    <div aria-hidden="true" data-ruler-guide-layer="true">
      {[...pages].map(
        /** Draws one page guide. @param page - Rendered document page. @param index - Page index. @returns Guide or null. */ (
          page,
          index,
        ) => {
          if (axis === "y" && pageIndex !== null && index !== pageIndex) return null;
          const rect = page.getBoundingClientRect();
          const top = Math.max(rect.top, canvasRect.top);
          const bottom = Math.min(rect.bottom, canvasRect.bottom);
          if (bottom <= top && rect.height > 0) return null;
          if (
            axis === "y" &&
            rect.height > 0 &&
            (rect.top + position < canvasRect.top || rect.top + position > canvasRect.bottom)
          )
            return null;
          return (
            <div
              data-ruler-guide={axis}
              key={index}
              style={
                axis === "x"
                  ? {
                      position: "fixed",
                      pointerEvents: "none",
                      zIndex: 100,
                      borderLeft: "1px dashed #4f46e5",
                      left: rect.left + position,
                      top,
                      height: Math.max(0, bottom - top),
                    }
                  : {
                      position: "fixed",
                      pointerEvents: "none",
                      zIndex: 100,
                      borderTop: "1px dashed #4f46e5",
                      left: rect.left,
                      top: rect.top + position,
                      width: rect.width,
                    }
              }
            />
          );
        },
      )}
    </div>
  );
}

/** Device frame bounds and the original logical value for a dragged item. */
interface RulerGeometry {
  readonly value?: number;
  readonly base?: number;
  readonly start: number;
  readonly end: number;
  readonly kind: "marginStart" | "marginEnd" | "left" | "right" | "firstLine" | "tab";
}

/** Paints one admitted gesture and converts its selected-axis delta to twips. @param event - Pointer-down event. @param axis - Active axis. @param position - Handle position in pixels. @param geometry - Frame edges and native handle kind. @param onPreview - Transient pixel delta callback. @param onCommit - Final twip delta callback. @param tracking - Owning ruler tracking. @param onBegin - Captures presentation ownership. @param unitData - Actual selected ruler map unit. @param onDelete - Removes an existing tab dropped below the strip. @returns Admitted gesture cancellation. */
function startDrag(
  event: ReactPointerEvent<HTMLElement> | ReactMouseEvent<HTMLElement>,
  axis: "x" | "y",
  position: number,
  geometry: RulerGeometry,
  onPreview: (deltaPixels: number | null) => void,
  onCommit: (deltaTwips: number) => void,
  tracking: RulerTracking,
  onBegin: () => void,
  unitData: RulerUnitData,
  onDelete?: () => void,
): (() => void) | undefined {
  const { kind } = geometry;
  const margin = kind === "marginStart" || kind === "marginEnd";
  const alt =
    event.altKey && !event.ctrlKey && !event.metaKey && kind !== "right" && kind !== "firstLine";
  const tick = alt && event.shiftKey ? unitData.nTick2 : unitData.nTick1;
  const scale = getRulerTickTwips(unitData) / unitData.nTick1 / TWIPS_PER_CSS_PIXEL;
  const half = Math.round(Math.trunc(tick) * scale) / 2;
  const origin = kind === "marginStart" || kind === "right" ? geometry.end : geometry.start;
  const bounds = event.currentTarget.closest('[role="toolbar"]')?.getBoundingClientRect();
  const start = axis === "x" ? event.clientX : event.clientY;
  let last = start;
  let outside = false,
    deleting = false;
  /** Remembers the last tracking state so Enter accepts exactly the preview. @param pointer - Owned input. */
  function track(pointer: PointerEvent): void {
    last = axis === "x" ? pointer.clientX : pointer.clientY;
    if (!bounds) return;
    const cross = axis === "x" ? pointer.clientY - bounds.top : pointer.clientX - bounds.left;
    const extent = axis === "x" ? bounds.height : bounds.width;
    outside = extent > 0 && cross < 0;
    deleting = extent > 0 && kind === "tab" && cross > extent + 2;
  }
  /** Applies frame magnets before the optional map unit grid. @returns Device pixel delta. */
  function snap(): number {
    if (last === start) return 0;
    const pixel = Math.round(position + last - start);
    if (!margin) {
      if (Math.abs(pixel - geometry.start) < half) return geometry.start - position;
      if (Math.abs(pixel - geometry.end) < half) return geometry.end - position;
    }
    if (alt && !event.shiftKey) return pixel - position;
    return origin + snapRulerDistance(pixel - origin, tick, scale) - position;
  }
  return tracking.StartTracking(event, {
    /** Starts transient painting after tracking admission. @returns Nothing. */
    onStart: () => {
      onBegin();
      onPreview(0);
    },
    /** Updates the retained position and snapped preview. @param pointer - Owned input. @returns Nothing. */
    onMove: (pointer) => {
      track(pointer);
      onPreview(outside || deleting ? null : snap());
    },
    /** Discards cancellation or applies one accepted final position. @param cancelled - Cancellation flag. @param pointer - Optional final pointer input. @returns Nothing. */
    onEnd: (cancelled, pointer) => {
      onPreview(null);
      if (cancelled) return;
      if (pointer) track(pointer);
      if (outside) return;
      if (deleting) {
        onDelete?.();
        return;
      }
      const delta = snap();
      if (!delta || geometry.value === undefined) {
        onCommit(Math.round(delta * TWIPS_PER_CSS_PIXEL));
        return;
      }
      const sign = kind === "right" ? -1 : 1;
      const logical = sign * (position + delta - (geometry.base ?? origin)) * TWIPS_PER_CSS_PIXEL;
      // ApplyIndents rounds only after converting the device position to the ruler map.
      const value =
        kind === "tab" || (alt && !event.shiftKey) ? logical : roundIndent(logical, unitData);
      onCommit(sign * (value - geometry.value));
    },
  });
}

/** Projects the changed indent through SvxRuler::RoundToCurrentMapMode. @param value - Signed twips. @param unit - Current map. @returns Twips on the fine grid. */
function roundIndent(value: number, unit: RulerUnitData): number {
  const scale = getRulerTickTwips(unit) / unit.nTick1;
  const logical = Math.round(Math.abs(value) / scale);
  const factor = unit.nTickUnit / unit.nTick1;
  const rounded = Math.trunc(
    (Math.round((logical / unit.nTickUnit) * factor) / factor) * unit.nTickUnit,
  );
  return Math.sign(value) * Math.round(rounded * scale);
}
