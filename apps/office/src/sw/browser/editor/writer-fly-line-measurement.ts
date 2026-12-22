/** @fileoverview Device shaping of Writer line portions on around an anchored object. */
import {
  useCallback,
  useLayoutEffect,
  useRef,
  type Dispatch,
  type SetStateAction,
  type RefObject,
} from "react";
import { measureBrowserTextLines } from "../../../vcl/browser/text-line-measurement";
import type { TextRange } from "../../../editeng/source/misc/txtrange";
import { SwRect, type ReadonlySwRect } from "../../inc/swrect";
import type { SwFlyFrameFormat } from "../../source/core/layout/atrfrm";
import type { SwFrameContour } from "../../source/core/doc/notxtfrm";
import {
  CreateTextFlyContourRanger,
  GetSurroundForTextWrap,
  GetTextFlyAnchorBounds,
  GetTextFlyLineSpans,
  type SwTextFlyAnchorBounds,
  type SwTextFlyContext,
  type SwTextFlyLineObject,
} from "../../source/core/text/txtfly";
import type {
  SwTextFrame,
  SwTextFrameMeasurement,
  SwTextLine,
  SwTextLineSegment,
} from "../../source/core/text/txtfrm";
import { WrapTextMode } from "../../../offapi/com/sun/star/text/WrapTextMode";
import type { WriterParagraphProjection } from "../presentation/writer-view-projection";
import { measureDevicePortion, measureWriterTextLines } from "./writer-line-measurement";
import { getWriterParagraphTextNodes } from "./writer-paragraph-text";

/** One mounted anchored object in its paragraph or physical page coordinates. */
export interface WriterFlyLineExclusion {
  readonly id: string | undefined;
  readonly nodeIndex: number | undefined;
  readonly element: HTMLElement;
  readonly horizontal: boolean;
  readonly deviceWrap: boolean;
  readonly fragmentStart: number;
  readonly topSpacing: number;
  readonly needsLineSpans: boolean;
  readonly box: SwRect;
  readonly mode: WrapTextMode;
  readonly contour?: SwFrameContour | undefined;
  readonly format: SwFlyFrameFormat;
  readonly context: SwTextFlyContext;
  readonly stamp: string;
}

/** Publishes and invalidates the actual body fly geometry seen by the measurement surface. */
export type ReportWriterFlyLineExclusion = (
  format: SwFlyFrameFormat,
  value: WriterFlyLineExclusion | undefined,
) => void;

/** Identifies the document layout receiving the fly, with a body fragment for text-bound anchors. */
export interface WriterFlyLineAnchor {
  readonly fragment: SwTextFrame | undefined;
  readonly report: ReportWriterFlyLineExclusion;
}

/** Publishes the actual body fly geometry for the original text-fly path. @param lineAnchor - Mounted body fragment or physical page registration. @param format - Original fly format. @param spacedBounds - Actual painted bounds and outer distances. @param contour - Transformed graphic rings. @param context - Native printable area. @param horizontal - Whether the source uses horizontal writing. @param admitted - Whether this anchored object is in front of its text flow. @param paint - Original fly placement wrapper. @param deviceWrap - Whether this object uses measured lines for every surround mode. @returns Whether the fragment already has explicit measured line spans. */
export function useWriterFlyLineExclusion(
  lineAnchor: WriterFlyLineAnchor | undefined,
  format: SwFlyFrameFormat,
  spacedBounds: ReadonlySwRect,
  contour: SwFrameContour | undefined,
  context: SwTextFlyContext,
  horizontal: boolean,
  admitted: boolean,
  paint: RefObject<HTMLDivElement | null>,
  deviceWrap = false,
): boolean {
  const mode = GetSurroundForTextWrap(format, spacedBounds, context);
  const report = lineAnchor?.report;
  const fragment = lineAnchor?.fragment;
  const inlineFormatted =
    fragment?.GetDeviceTextLines().some(
      /** Detects a body fragment already positioned by native fly portions. @param line - Original formatted line. @returns Whether an explicit physical line was measured. */
      (line) => line.segments !== undefined,
    ) ?? false;
  useLayoutEffect(
    /** Registers the real frame geometry with the same device that measures the paragraph. @returns Nothing. */
    () => {
      if (!report || !paint.current) return;
      const anchorOnly = fragment !== undefined && format.GetSurround().IsAnchorOnly();
      if (!admitted || (mode === WrapTextMode.THROUGH && !anchorOnly)) {
        report(format, undefined);
        return;
      }
      const y = fragment?.topSpacing ?? 0;
      const box = new SwRect(
        spacedBounds.Left(),
        spacedBounds.Top() - y,
        spacedBounds.Width(),
        spacedBounds.Height(),
      );
      const polygon = contour?.map(
        /** Expresses a ring in the native paragraph's local coordinates. @param ring - Originally transformed graphic ring. @returns Paragraph contour. */
        (ring) =>
          ring.map(
            /** Removes preceding paragraph spacing. @param point - Graphic point. @returns Paragraph point. */
            ([x, top]) => [x, top - y] as const,
          ),
      );
      const id = fragment?.nodeId;
      const start = fragment?.start ?? 0;
      const spacing = format.GetULSpace();
      const sideSpacing = format.GetLRSpace();
      const stamp = JSON.stringify([
        id,
        start,
        y,
        box.Left(),
        box.Top(),
        box.Width(),
        box.Height(),
        polygon,
        mode,
        context,
        spacing.GetUpper(),
        spacing.GetLower(),
        sideSpacing.ResolveLeft(),
        sideSpacing.ResolveRight(),
        horizontal,
        deviceWrap,
        anchorOnly,
        format.GetVertOrient().GetVertOrient(),
        format.GetSurround().IsOutside(),
      ]);
      report(format, {
        id,
        nodeIndex: fragment?.GetTextNodeFirst().GetIndex(),
        element: paint.current,
        horizontal,
        deviceWrap,
        fragmentStart: start,
        topSpacing: y,
        box,
        mode,
        contour: polygon,
        context,
        format,
        stamp,
        needsLineSpans:
          horizontal &&
          mode !== WrapTextMode.THROUGH &&
          ((deviceWrap && box.Right() >= context.printLeft && box.Left() <= context.printRight) ||
            (anchorOnly && mode === WrapTextMode.NONE) ||
            (mode === WrapTextMode.PARALLEL &&
              box.Left() > context.printLeft &&
              box.Right() < context.printRight)),
      });
    },
  );
  useLayoutEffect(
    /** Releases the measurement record when the original graphic unmounts. @returns Registry cleanup if attached. */
    () =>
      report
        ? /** Removes the original graphic's paint record. @returns Nothing. */ () =>
            report(format, undefined)
        : undefined,
    [format, report],
  );
  return inlineFormatted;
}

/** Maps a source UTF-16 offset to a point in device shaping text. @param nodes - Original ordered owned DOM text. @param offset - Offset relative to this suffix. @returns Physical source position. */
function boundary(nodes: readonly Text[], offset: number): readonly [Text, number] | undefined {
  for (const [index, text] of nodes.entries()) {
    if (offset < text.length || (offset === text.length && index === nodes.length - 1))
      return [text, offset];
    offset -= text.length;
  }
  return undefined;
}

/** Keeps one device text projection and successively shapes suffixes at native line widths. */
class WriterTextPortionDevice {
  readonly element: HTMLElement;
  private offset = 0;
  private width: number;
  private readonly indent: string;

  /** Creates a hidden clone with the already projected formatting and portions. @param source - Original offscreen paragraph. @param text - Original projected UTF-16 text. @param height - Original default line pitch in twips. @returns Browser shaping owner. */
  constructor(
    source: HTMLElement,
    private readonly text: string,
    readonly height: number,
  ) {
    const probe = source.cloneNode(true) as HTMLElement;
    this.element = probe;
    this.width = source.getBoundingClientRect().width * 15;
    this.indent = source.style.textIndent;
    probe.removeAttribute("data-writer-paragraph-id");
    probe.removeAttribute("role");
    probe.style.position = "absolute";
    probe.style.visibility = "hidden";
    probe.style.margin = "0";
    probe.style.boxSizing = "content-box";
    probe.style.textAlign = "start";
    probe.style.textAlignLast = "start";
    source.parentElement?.append(probe);
  }

  /** Shapes the rest of the original text at a requested width. @param offset - Original source offset. @param width - Available writing dimension in twips. @param first - Whether only the first width-limited span is required. @returns The browser's native lines. */
  Shape(offset: number, width = this.width, first = false): readonly SwTextLine[] {
    const element = this.element;
    if (offset > this.offset) {
      const position = boundary([...getWriterParagraphTextNodes(element)], offset - this.offset);
      if (!position) return [];
      const cut = element.ownerDocument.createRange();
      cut.setStart(element, 0);
      cut.setEnd(...position);
      cut.deleteContents();
      this.offset = offset;
    }
    element.style.width = `${width / 15}px`;
    element.style.textIndent = offset === 0 ? this.indent : "0";
    return measureBrowserTextLines(
      element,
      this.text.slice(offset),
      this.height,
      offset,
      measureDevicePortion,
      getWriterParagraphTextNodes(element),
      first ? 1 : undefined,
    );
  }

  /** Checks for a browser overflow caused by an indivisible word in a narrow span. @param line - Original shaped line. @param width - Available span in twips. @returns Whether the browser placed text across the fly edge. */
  Overflows(line: SwTextLine, width: number): boolean {
    const nodes = [...getWriterParagraphTextNodes(this.element)];
    const visible = this.text.slice(line.start, line.end).replace(/[ \t\r\n]+$/u, "").length;
    if (!visible) return false;
    const start = boundary(nodes, line.start - this.offset);
    const end = boundary(nodes, line.start - this.offset + visible);
    if (!start || !end) return false;
    const range = this.element.ownerDocument.createRange();
    range.setStart(...start);
    range.setEnd(...end);
    return range.getBoundingClientRect().width * 15 > width + 1;
  }

  /** Removes the device subtree and its cloned formatting. @returns Nothing. */
  Dispose(): void {
    this.element.remove();
  }
}

/** Transfers mounted native fly bounds into paragraph-relative line coordinates. @param flow - One mounted fly geometry. @param lines - Previous device line layout. @returns Original surround geometry shifted to the source paragraph. */
function lineObject(
  flow: WriterFlyLineExclusion,
  lines: readonly SwTextLine[],
): SwTextFlyLineObject {
  let prefix = 0;
  for (const line of lines) {
    if (line.end > flow.fragmentStart || line.start >= flow.fragmentStart) break;
    prefix += line.height;
  }
  const box = flow.box;
  // SwTextFly collects objects on the current page. A fly protruding
  // above a follow must not reflow the master and move its own anchor
  // across the break. Clip the line exclusion, leaving the contour and
  // painted origin in the original coordinate system.
  const clipped = flow.fragmentStart > 0 ? Math.min(box.Height(), Math.max(0, -box.Top())) : 0;
  const contour = flow.contour?.map(
    /** Shifts one ring to the full source paragraph's line coordinates. @param ring - Local polygon. @returns Paragraph polygon. */
    (ring) =>
      ring.map(
        /** Applies a common shift in the cross-line dimension. @param point - Original device coordinates. @returns Paragraph point. */
        ([x, y]) => [x, y + prefix] as const,
      ),
  );
  return {
    bounds: new SwRect(
      box.Left(),
      box.Top() + prefix + clipped,
      box.Width(),
      box.Height() - clipped,
    ),
    mode: flow.mode,
    ...(contour === undefined ? {} : { ranger: CreateTextFlyContourRanger(flow.format, contour) }),
  };
}

/** Advances one physical line through all available text spans in reading order. @param device - Original browser text shaping surface. @param text - Full Writer text. @param start - Original line start. @param spans - Native allowed intervals around fly portions. @param printLeft - Paragraph origin in the writing surface. @returns One visual line including its device segment placements. */
function shapeLine(
  device: WriterTextPortionDevice,
  text: string,
  start: number,
  spans: readonly TextRange[],
  printLeft: number,
): SwTextLine {
  const segments: SwTextLineSegment[] = [];
  let end = start;
  let height = device.height;
  for (const [left, right] of spans) {
    const width = right - left;
    const line = device.Shape(end, width, true)[0];
    if (!line || line.end <= end || device.Overflows(line, width)) continue;
    segments.push({ start: end, end: line.end, left: left - printLeft, width });
    height = Math.max(height, line.height);
    end = line.end;
    if (end === text.length || text[end - 1] === "\n") break;
  }
  return { start, end, height, segments };
}

/** Measures the body paragraph around the actual anchored object exclusions. @param paragraph - Current projected source node. @param element - Original offscreen styled projection. @param natural - Lines from the ordinary browser formatter. @param previous - Earlier device line placement for fragment origins. @param exclusions - Mounted paragraph fly requests. @param retainedEnd - Last stable master offset before an oscillating follow. @returns Original or fly-formatted device lines. */
export function measureWriterFlyTextLines(
  paragraph: WriterParagraphProjection,
  element: HTMLElement,
  natural: readonly SwTextLine[],
  previous: readonly SwTextLine[],
  exclusions: readonly WriterFlyLineExclusion[],
  retainedEnd = 0,
): readonly SwTextLine[] {
  const deviceExclusion = exclusions.find(
    /** Finds the first fly that requires device-shaped lines. @param flow - Actual fly geometry. @returns Whether explicit spans are needed. */
    (flow) => flow.needsLineSpans,
  );
  const range = element.ownerDocument.createRange();
  if (
    !deviceExclusion ||
    !element.getBoundingClientRect().width ||
    typeof range.getClientRects !== "function"
  )
    return natural;
  const objects = exclusions.map(
    /** Resolves each object against its actual fragment's native offset. @param flow - Mounted object. @returns Model geometry. */
    (flow) => lineObject(flow, previous),
  );
  const first = Math.min(
    ...objects.map(
      /** Reads the first potential intersecting line band. @param object - Wrap shape. @returns Native top. */
      (object) => object.bounds.Top(),
    ),
  );
  const last = Math.max(
    ...objects.map(
      /** Reads the last potential line band. @param object - Wrap shape. @returns Native bottom. */
      (object) => object.bounds.Bottom() + 1,
    ),
  );
  const height = paragraph.computedStyle.fontSizePt * paragraph.computedStyle.lineHeight * 20;
  if (!Number.isFinite(height) || height <= 0 || paragraph.list.kind !== "none") return natural;
  const lines: SwTextLine[] = [];
  let y = 0;
  let current = 0;
  for (const line of retainedEnd ? previous : natural) {
    if (retainedEnd ? line.end > retainedEnd || line.start >= retainedEnd : y + line.height > first)
      break;
    y += line.height;
    current = line.end;
    lines.push(line);
  }
  if (current === paragraph.text.length || y >= last) return natural;
  const device = new WriterTextPortionDevice(element, paragraph.text, height);
  try {
    while (current < paragraph.text.length && y < last) {
      const spans = GetTextFlyLineSpans(deviceExclusion.context, [y, y + height], objects);
      const line = shapeLine(
        device,
        paragraph.text,
        current,
        spans,
        deviceExclusion.context.printLeft,
      );
      lines.push(line);
      current = line.end;
      y += line.height;
    }
    if (current < paragraph.text.length) lines.push(...device.Shape(current));
    return lines;
  } finally {
    device.Dispose();
  }
}

/** Projects a page-registered fly into every intersecting fragment of another body master. @param flow - Original anchored object geometry. @param paragraph - Target master. @param fragments - Mounted fragments of the target master. @param context - Printable context if this master already owns a graphic. @returns Surround requests in target fragment coordinates. */
function neighborExclusions(
  flow: WriterFlyLineExclusion,
  paragraph: WriterParagraphProjection,
  fragments: readonly HTMLElement[],
  context: SwTextFlyContext | undefined,
): readonly WriterFlyLineExclusion[] {
  if (!flow.horizontal || (flow.nodeIndex !== undefined && flow.nodeIndex >= paragraph.nodeIndex))
    return [];
  const page = flow.element.closest("[data-writer-page]");
  if (!page) return [];
  const pageRect = page.getBoundingClientRect();
  const pageBound = flow.nodeIndex === undefined;
  const origin = pageBound ? pageRect : flow.element.getBoundingClientRect();
  const pageBottom =
    pageRect.bottom -
    (pageBound ? Number.parseFloat(getComputedStyle(page).paddingBottom) || 0 : 0);
  const box = flow.box;
  const result: WriterFlyLineExclusion[] = [];
  for (const target of fragments) {
    if (target.closest("[data-writer-page]") !== page) continue;
    const rect = target.getBoundingClientRect();
    if (!rect.width || !rect.height) continue;
    const isRtl = paragraph.computedStyle.direction === "rtl";
    const printLeft = context?.printLeft ?? 0;
    const targetContext = {
      printLeft,
      printRight: printLeft + Math.round(rect.width * 15) - 1,
      rightToLeft: isRtl,
      atAnchor: false,
    };
    const x = Math.round((origin.left - rect.left) * 15) + printLeft;
    const y = Math.round((origin.top - rect.top) * 15);
    const { topSpacing } = flow;
    const top = box.Top() + y + topSpacing;
    const bottom = Math.min(
      box.Bottom() + y + topSpacing + 1,
      Math.round((pageBottom - rect.top) * 15),
    );
    if (bottom <= 0 || top >= Math.round(rect.height * 15) || top >= bottom) continue;
    const bounds = new SwRect(box.Left() + x, top, box.Width(), bottom - top);
    const mode = GetSurroundForTextWrap(flow.format, bounds, targetContext);
    if (
      mode === WrapTextMode.THROUGH ||
      bounds.Right() < targetContext.printLeft ||
      bounds.Left() > targetContext.printRight
    )
      continue;
    const contour = flow.contour?.map(
      /** Transfers a ring into the target line surface. @param ring - Local polygon. @returns Translated ring. */
      (ring) =>
        ring.map(
          /** Applies the common physical translation. @param point - Graphic point. @returns Target point. */
          ([left, top]) => [left + x, top + y + topSpacing] as const,
        ),
    );
    result.push({
      ...flow,
      fragmentStart: Number(target.dataset.writerFragmentStart),
      box: bounds,
      contour,
      mode,
      context: targetContext,
      needsLineSpans:
        flow.deviceWrap ||
        flow.format.GetSurround().IsAnchorOnly() ||
        (mode === WrapTextMode.PARALLEL &&
          bounds.Left() > targetContext.printLeft &&
          bounds.Right() < targetContext.printRight),
    });
  }
  return result;
}

/** Connects mounted anchored objects to the active body's browser shaping pass. @param invalidate - Advances the existing measurement revision. @param mounted - Actual editor paragraph fragments. @returns Registration and per-paragraph measurement. */
export function useWriterFlyLineMeasurement(
  invalidate: Dispatch<SetStateAction<number>>,
  mounted: ReadonlyMap<string, HTMLElement>,
) {
  const positions = useRef(
    new WeakMap<
      SwFlyFrameFormat,
      { layout: string; start: number; previous?: number; retain: boolean }
    >(),
  );
  const geometry = useRef(new Map<SwFlyFrameFormat, WriterFlyLineExclusion>());
  const report = useCallback<ReportWriterFlyLineExclusion>(
    /** Rechecks the native line device when an anchored object changes a line exclusion. @param format - Original fly identity. @param value - Paint geometry or absence. @returns Nothing. */
    (format, value) => {
      const previous = geometry.current.get(format);
      if (previous?.stamp === value?.stamp && previous?.element === value?.element) return;
      if (value) geometry.current.set(format, value);
      else geometry.current.delete(format);
      if (value?.horizontal || previous?.horizontal)
        invalidate(
          /** Advances the current device geometry revision. @param revision - Previous revision. @returns Updated revision. */
          (revision) => revision + 1,
        );
    },
    [invalidate],
  );
  const measure = useCallback(
    /** Measures body masters with the currently mounted page geometry. @param paragraphs - Body projection. @param device - Offscreen measurement elements. @param previous - Earlier line placement by source master. @param revision - Native document revision. @returns Device lines for each source master. */
    (
      paragraphs: readonly WriterParagraphProjection[],
      device: ReadonlyMap<string, HTMLElement>,
      previous: ReadonlyMap<string, SwTextFrameMeasurement>,
      revision: number,
    ) => {
      const fragments = new Map<string, HTMLElement[]>();
      if (geometry.current.size > 0)
        for (const [key, element] of mounted) {
          const { writerParagraphId: id, writerFragmentStart: start } = element.dataset;
          if (id === undefined || start === undefined || key !== `${id}:${start}`) continue;
          const elements = fragments.get(id);
          if (elements) elements.push(element);
          else fragments.set(id, [element]);
        }
      const measurements = new Map<string, SwTextFrameMeasurement>();
      for (const paragraph of paragraphs) {
        const element = device.get(paragraph.id);
        if (!element) continue;
        const natural = measureWriterTextLines(paragraph, element);
        const exclusions: WriterFlyLineExclusion[] = [];
        const anchorBounds: SwTextFlyAnchorBounds[] = [];
        let context: SwTextFlyContext | undefined;
        let retainedEnd = 0;
        for (const object of geometry.current.values()) {
          if (object.id !== paragraph.id) continue;
          if (object.horizontal) {
            const bounds = GetTextFlyAnchorBounds(object.format, object.box, object.fragmentStart);
            if (bounds) anchorBounds.push(bounds);
          }
          if (object.mode === WrapTextMode.THROUGH) continue;
          // Like SwOszControl, detect a return to an earlier placement.
          // A character anchor can push itself onto a follow and then
          // remove its own wrapping from the master. Preserve that break
          // when the same move repeats, and shape the follow independently.
          const start = object.fragmentStart;
          const layout = JSON.stringify([
            revision,
            paragraph.id,
            natural,
            object.context.printRight,
          ]);
          const prior = positions.current.get(object.format);
          if (!prior || prior.layout !== layout) {
            positions.current.set(object.format, { layout, start, retain: false });
          } else {
            if (prior.start !== start) {
              prior.retain = start > prior.start && prior.previous === start;
              prior.previous = prior.start;
              prior.start = start;
            }
            if (prior.retain) retainedEnd = Math.max(retainedEnd, start);
          }
          exclusions.push(object);
          context ??= object.context;
        }
        const targets = fragments.get(paragraph.id);
        if (targets && paragraph.list.kind === "none")
          for (const object of geometry.current.values()) {
            if (object.id === paragraph.id) continue;
            exclusions.push(...neighborExclusions(object, paragraph, targets, context));
          }
        measurements.set(paragraph.id, {
          id: paragraph.id,
          ...(anchorBounds.length > 0 ? { anchorBounds } : {}),
          lines: measureWriterFlyTextLines(
            paragraph,
            element,
            natural,
            previous.get(paragraph.id)?.lines ?? natural,
            exclusions,
            retainedEnd,
          ),
        });
      }
      return measurements;
    },
    [mounted],
  );
  return { report, measure };
}
