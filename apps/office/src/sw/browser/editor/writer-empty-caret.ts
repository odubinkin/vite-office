/** @fileoverview Shared Writer caret geometry for paragraphs without a text range. */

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
