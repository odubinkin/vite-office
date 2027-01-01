/** @fileoverview Shared Writer caret geometry for blank lines and wrapped text. */

/** Locates the insertion bar after alignment, first-line indentation and zoom.
 * @param point - Empty paragraph in the painted document.
 * @returns Caret rectangle in viewport coordinates.
 */
export function writerEmptyCaretRect(point: HTMLElement): DOMRect {
  const line = point.getBoundingClientRect();
  const style = getComputedStyle(point);
  const vertical = /^(vertical|sideways)-/.test(style.writingMode);
  const reversed = (style.direction === "rtl") !== (style.writingMode === "sideways-lr");
  const size = vertical ? point.offsetHeight : point.offsetWidth;
  const extent = vertical ? line.height : line.width;
  const indent = (parseFloat(style.textIndent) || 0) * (size ? extent / size : 1);
  const low = (vertical ? line.top : line.left) + (reversed ? 0 : indent);
  const high = (vertical ? line.bottom : line.right) - (reversed ? indent : 0);
  const align = style.textAlign;
  const inline =
    align === "center"
      ? (low + high) / 2
      : align === "right" || (align === "end" ? !reversed : align !== "left" && reversed)
        ? high
        : low;
  return vertical
    ? new DOMRect(line.left, inline, line.width, 0)
    : new DOMRect(inline, line.top, 0, line.height);
}

/** Measures the two legal insertion edges of a rendered Writer field. @param field - Atomic field portion. @returns Logical edges in viewport coordinates. */
export function writerFieldEdges(field: HTMLElement) {
  const rect = field.getBoundingClientRect();
  const style = getComputedStyle(field);
  const vertical = /^(vertical|sideways)-/.test(style.writingMode);
  const reversed = (style.direction === "rtl") !== (style.writingMode === "sideways-lr");
  const low = vertical ? rect.top : rect.left;
  const high = vertical ? rect.bottom : rect.right;
  return { rect, vertical, start: reversed ? high : low, end: reversed ? low : high };
}

/** Measures a collapsed device range without combining the two sides of a soft wrap.
 * @param range - Detached range at the resolved text portion.
 * @param downstream - Use the next visual line at a wrap.
 * @returns Painted caret or undefined when the device has no geometry.
 */
export function writerTextCaretRect(range: Range, downstream: boolean): DOMRect | undefined {
  // Collapsed ranges beside a noneditable field have no text rectangle.
  if (range.startContainer instanceof Element) {
    const { childNodes } = range.startContainer;
    for (const after of [!downstream, downstream]) {
      const field = childNodes[range.startOffset - Number(after)];
      if (!(field instanceof HTMLElement && field.hasAttribute("data-writer-field"))) continue;
      const { rect, vertical, start, end } = writerFieldEdges(field);
      const edge = after ? end : start;
      return vertical
        ? new DOMRect(rect.left, edge, rect.width, 0)
        : new DOMRect(edge, rect.top, 0, rect.height);
    }
  }
  const rects = range.getClientRects?.();
  const caret = rects?.[downstream ? rects.length - 1 : 0] ?? range.getBoundingClientRect?.();
  if (caret?.height || caret?.width) return caret;
  const node = range.startContainer,
    index = range.startOffset;
  if (!(node instanceof Text)) return;
  // Chromium has no collapsed rectangle between consecutive manual breaks.
  if (node.data[index] === "\n") {
    const line = range.cloneRange();
    line.setEnd(node, index + 1);
    return line.getClientRects?.()[0];
  }
  if (index === node.length && node.data[index - 1] === "\n") {
    // The final paragraph mark is painted by a trailing BR.
    const paragraph = node.parentElement?.closest("[data-writer-paragraph-id]");
    if (paragraph?.lastChild instanceof HTMLBRElement)
      return paragraph.lastChild.getClientRects()[0];
  }
  return;
}
