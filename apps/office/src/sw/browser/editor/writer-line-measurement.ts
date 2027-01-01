/** @fileoverview Browser device port supplying shaped visual lines to Writer text frames. */

import { getWriterParagraphTextNodes } from "./writer-paragraph-text";
import { measureBrowserTextLines } from "../../../vcl/browser/text-line-measurement";
import type { SwPageFrame } from "../../source/core/layout/newfrm";
import type { SwTextFrameMeasurement, SwTextLine } from "../../source/core/text/txtfrm";
import type { WriterParagraphProjection } from "../presentation/writer-view-projection";

/** Packages only browser line measurements for the core formatter. @param paragraphs - Immutable view paragraphs. @param measuredFrames - Device measurements by node identity. @returns Device geometry in document order. */
export function createWriterLineMeasurements(
  paragraphs: readonly WriterParagraphProjection[],
  measuredFrames: ReadonlyMap<string, SwTextFrameMeasurement>,
): readonly SwTextFrameMeasurement[] {
  return paragraphs.map(
    /** Converts one measured paragraph to device twips. @param paragraph - View paragraph. @returns Line measurement. */
    (paragraph) => {
      const frame = measuredFrames.get(paragraph.id);
      if (frame?.lines.at(-1)?.end === paragraph.text.length) return frame;
      return {
        id: paragraph.id,
        lines: [
          {
            start: 0,
            end: paragraph.text.length,
            height: paragraph.computedStyle.fontSizePt * paragraph.computedStyle.lineHeight * 20,
          },
        ],
      };
    },
  );
}

/** Reads line boundaries from the actual browser-shaped text, in Writer twips. @param paragraph - Canonical view paragraph. @param element - Offscreen browser layout paragraph. @returns Visual lines. */
export function measureWriterTextLines(
  paragraph: WriterParagraphProjection,
  element: HTMLElement,
): readonly SwTextLine[] {
  const height = paragraph.computedStyle.fontSizePt * paragraph.computedStyle.lineHeight * 20;
  const lines = measureBrowserTextLines(
    element,
    paragraph.text,
    height,
    0,
    measureDevicePortion,
    getWriterParagraphTextNodes(element),
  );
  return withParagraphMark(lines, paragraph.text, height);
}

/** Measures a mounted master/follow paragraph for native cursor movement. @param element - Actual editing projection. @returns UTF16 device lines in source-node coordinates. */
export function measureWriterCursorTextLines(element: HTMLElement): readonly SwTextLine[] {
  const style = element.ownerDocument.defaultView?.getComputedStyle(element),
    height = (Number.parseFloat(style?.lineHeight ?? "") || 16) * 15;
  const textNodes = [...getWriterParagraphTextNodes(element)];
  const text = textNodes
    .map(
      /** Gets owned UTF-16 text. @param node - Actual text node. @returns Native fragment units. */
      (node) => node.data,
    )
    .join("");
  const lines = measureBrowserTextLines(
    element,
    text,
    height,
    Number(element.dataset.writerFragmentStart ?? 0),
    measureDevicePortion,
    textNodes,
    Infinity,
    /^(vertical|sideways)-/.test(style?.writingMode ?? ""),
  );
  return element.dataset.writerHasFollow === "true"
    ? lines
    : withParagraphMark(lines, text, height);
}

/** Keeps the paragraph mark after a final CH_BREAK, which has no following glyph for Range to measure.
 * @param lines - Shaped lines in model coordinates.
 * @param text - Text of the final fragment.
 * @param height - Default line height in twips.
 * @returns Lines including the final empty line when present.
 */
function withParagraphMark(
  lines: readonly SwTextLine[],
  text: string,
  height: number,
): readonly SwTextLine[] {
  const last = lines.at(-1);
  if (!last || last.start === last.end || !text.endsWith("\n")) return lines;
  return Object.freeze([...lines, Object.freeze({ start: last.end, end: last.end, height })]);
}

/** Measures one frame-level portion, including the full box shared by the characters of rotated text. @param text - Rendered text node for the source position. @returns Actual inline box, if any. */
export function measureDevicePortion(text: Text): DOMRect | undefined {
  const element = text.parentElement;
  if (element?.hasAttribute("data-writer-field-marker"))
    return element.closest("[data-writer-field]")?.getBoundingClientRect();
  if (element?.hasAttribute("data-writer-inline-fly-marker"))
    return element.closest("[data-writer-inline-text-frame]")?.getBoundingClientRect();
  return element
    ?.closest(
      '[data-writer-inline-graphic], [data-writer-character-rotation="900"], [data-writer-character-rotation="2700"]',
    )
    ?.getBoundingClientRect();
}

/** Applies the scaled glyph advance and matching inline reservation to an actual text portion. @param element - Real text host. @param scaleWidth - Original Writer width percentage. @param rotation - Native rotation in tenths of a degree. @returns Device observer cleanup. */
export function connectWriterCharacterGeometry(
  element: HTMLSpanElement,
  scaleWidth: number,
  rotation = 0,
): () => void {
  const rotated = rotation === 900 || rotation === 2700;
  const factor = scaleWidth / 100;
  const style = element.style;
  style.display = "inline-block";
  style.whiteSpace = "pre";
  style.inlineSize = "max-content";
  style.writingMode = rotated ? (rotation === 900 ? "sideways-lr" : "sideways-rl") : "";
  style.transform = "";
  style.transformOrigin = "";
  style.marginInlineEnd = "";
  style.marginBottom = "";
  if (factor === 1)
    return /** Unscaled text needs no resize subscription. @returns Nothing. */ () => {};
  style.transform = rotated ? `scaleY(${factor})` : `scaleX(${factor})`;
  const update =
    /** Matches the layout advance to the untransformed shaped text, including font loading changes. @returns Nothing. */ (): void => {
      const computed = getComputedStyle(element);
      const advance = Number.parseFloat(rotated ? computed.height : computed.width);
      if (!Number.isFinite(advance)) return;
      style.transformOrigin = rotated || computed.direction !== "rtl" ? "left top" : "right top";
      const margin = `${advance * (factor - 1)}px`;
      if (rotated) style.marginBottom = margin;
      else style.marginInlineEnd = margin;
    };
  update();
  const observer = typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(update);
  observer?.observe(element);
  return /** Releases the observed glyph geometry. @returns Nothing. */ () =>
    observer?.disconnect();
}

/** Measures the mounted table rows in twips for the next pagination pass. @param tables - Measurement projections. @returns Heights by table and source row. */
export function measureWriterTableRows(
  tables: ReadonlyMap<string, HTMLTableElement>,
): ReadonlyMap<string, readonly number[]> {
  const rows = new Map<string, readonly number[]>();
  // A parent consumes the laid-out child, including its authored heights. Only
  // release constraints for the level being measured, batching layout reads.
  const levels: [string, HTMLTableElement][][] = [];
  for (const entry of tables) {
    let depth = 0;
    let parent = entry[1].parentElement?.closest("table[data-writer-table-node]");
    while (parent) {
      depth++;
      parent = parent.parentElement?.closest("table[data-writer-table-node]");
    }
    (levels[depth] ??= []).push(entry);
  }
  for (const level of levels) {
    if (!level) continue;
    const saved = new Map<HTMLElement, string>();
    try {
      for (const [, table] of level) {
        for (const row of table.rows) {
          if (!row.style.height) continue;
          saved.set(row, row.style.cssText);
          row.style.height = "auto";
          for (const clip of row.querySelectorAll<HTMLElement>(
            ":scope > :is(th, td) > [data-writer-fixed-row-content]",
          )) {
            saved.set(clip, clip.style.cssText);
            clip.style.position = "static";
            clip.style.height = "auto";
          }
        }
      }
      for (const [name, element] of level) {
        const heights: number[] = [];
        for (const row of element.rows)
          heights[Number(row.dataset.writerTableRow)] = Math.round(
            row.getBoundingClientRect().height * 15,
          );
        rows.set(name, heights);
      }
    } finally {
      for (const [element, style] of saved) element.style.cssText = style;
    }
  }
  return rows;
}

/** Checks whether the painted geometry can be retained. @param next - Latest device readings. @param previous - Geometry used to paginate. @returns Whether all frames match. */
export function sameWriterMeasurements<T>(
  next: ReadonlyMap<string, T>,
  previous: ReadonlyMap<string, T>,
): boolean {
  if (next.size !== previous.size) return false;
  for (const [id, frame] of next)
    if (JSON.stringify(previous.get(id)) !== JSON.stringify(frame)) return false;
  return true;
}

/** Retains the measured sheet stack while edited text is being reshaped. @param pages - Paginated Writer sheets. @returns CSS height including inter-page gaps. */
export function writerPageExtent(pages: readonly SwPageFrame[]): string {
  let height = 0;
  for (const page of pages) height += page.descriptor.height / 15;
  return `calc(${height}px + ${Math.max(0, pages.length - 1)} * var(--writer-page-gap))`;
}
