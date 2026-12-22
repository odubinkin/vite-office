/** @fileoverview Shared VCL browser device measurement of real shaped UTF16 text lines;no document or pagination state is retained. */
/** Device-measured UTF16 range and height in document twips. */
export interface BrowserTextLine {
  readonly start: number;
  readonly end: number;
  readonly height: number;
}

/** Gets a rectangle on the requested line. Chromium may prefix a range after
 * U+00AD with the painted hyphen from the preceding line.
 * @param range - One glyph or a single shaped line.
 * @param previous - Character immediately before the range.
 * @returns A rectangle on this line when the range has geometry.
 */
export function browserTextLineRect(
  range: Range,
  previous: string | undefined,
): DOMRect | undefined {
  const rects = range.getClientRects();
  return previous === "\u00ad" && rects.length > 1 ? rects[1] : rects[0];
}

/** Reads browser-shaped lines without selecting a cursor target. @param element - Device paragraph. @param text - Actual projection text. @param height - Fallback twip height. @param base - Native fragment offset. @param measurePortion - Optional device rectangle for an object occupying one text unit. @param textNodes - Optional owner-filtered text traversal. @param lineLimit - Optional bounded device pass. @param vertical - Whether lines progress across the horizontal axis. @returns Measured native lines. */
export function measureBrowserTextLines(
  element: HTMLElement,
  text: string,
  height: number,
  base: number,
  measurePortion?: (text: Text) => DOMRect | undefined,
  textNodes?: Iterable<Text>,
  lineLimit = Infinity,
  vertical = false,
): readonly BrowserTextLine[] {
  const fallback = Object.freeze([{ start: base, end: base + text.length, height }]);
  if (text.length === 0) return fallback;
  const range = element.ownerDocument.createRange();
  if (typeof range.getClientRects !== "function") return fallback;
  const lines: BrowserTextLine[] = [];
  let offset = base;
  let lineStart = base;
  let lineTop: number | undefined;
  let lineBottom: number | undefined;
  let lastTop: number | undefined;
  let lineHeight = height;
  for (const textNode of textNodes ?? walkDeviceText(element)) {
    for (let index = 0; index < textNode.length;) {
      const size = String.fromCodePoint(textNode.data.codePointAt(index) as number).length;
      range.setStart(textNode, index);
      range.setEnd(textNode, index + size);
      const rect =
        measurePortion?.(textNode) ?? browserTextLineRect(range, text[offset - base - 1]);
      const extent = rect && (vertical ? rect.width : rect.height);
      if (rect && extent && extent > 0) {
        const top = vertical ? rect.left : rect.top;
        const overlap =
          lineTop === undefined || lineBottom === undefined
            ? 0
            : Math.min(lineBottom, top + extent) - Math.max(lineTop, top);
        if (
          lineTop !== undefined &&
          lineBottom !== undefined &&
          overlap < Math.min(lineBottom - lineTop, extent) * 0.5
        ) {
          lines.push({
            start: lineStart,
            end: offset,
            height: Math.max(lineHeight, Math.abs(top - lineTop) * 15),
          });
          if (lines.length >= lineLimit) return freezeDeviceLines(lines);
          lineStart = offset;
          lineHeight = height;
          lineTop = top;
          lineBottom = top + extent;
        } else {
          lineTop = Math.min(lineTop ?? top, top);
          lineBottom = Math.max(lineBottom ?? top + extent, top + extent);
        }
        lastTop = top;
        lineHeight = Math.max(lineHeight, extent * 15);
      }
      index += size;
      offset += size;
    }
  }
  if (lastTop === undefined || offset !== base + text.length) return fallback;
  lines.push({ start: lineStart, end: offset, height: lineHeight });
  return freezeDeviceLines(lines);
}

/** Freezes the device observations before returning them to Writer. @param lines - Newly shaped line boundaries. @returns Immutable lines. */
function freezeDeviceLines(lines: BrowserTextLine[]): readonly BrowserTextLine[] {
  return Object.freeze(
    lines.map(
      /** Freezes one measured line. @param line - Browser-shaped line. @returns Immutable line. */ (
        line,
      ) => Object.freeze(line),
    ),
  );
}

/** Enumerates every DOM text node when the caller does not provide an owned text traversal. @param element - Measured text container. @returns Device text nodes. */
function* walkDeviceText(element: HTMLElement): IterableIterator<Text> {
  const walker = element.ownerDocument.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node instanceof Text; node = walker.nextNode()) yield node;
}
