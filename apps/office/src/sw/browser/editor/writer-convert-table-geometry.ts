/** @fileoverview Browser implementation of the one-line tab geometry consumed by native TextToTable. */
import type { SwWrtShell } from "../../source/uibase/wrtsh/wrtsh1";
import { getWriterTextCaretPoint } from "./writer-selection";

/** Reads native DOM tab boundaries in twips for one original, unwrapped paragraph. @param host - Mounted edit host. @param shell - Active native editing shell. @returns Tab endpoints and final print-area endpoint, or the native equal-width fallback. */
export function MeasureWriterTextTableTabs(
  host: HTMLElement | null,
  shell: SwWrtShell,
): readonly number[] | undefined {
  const range = shell.getShellCursor(),
    start = range.Start(),
    end = range.End();
  const original = start.GetNode().GetTextNode();
  if (!host || !original || start.GetContentIndex() !== 0) return undefined;
  const length = original === end.GetNode() ? end.GetContentIndex() : original.Len();
  const text = original.GetText().slice(0, length);
  if (!text.includes("\t")) return undefined;
  const paragraph = host.querySelector<HTMLElement>(
    `[data-writer-node-index="${original.GetIndex()}"][data-writer-fragment-start="0"]`,
  );
  if (!paragraph || Number(paragraph.dataset.writerFragmentEnd) < length) return undefined;
  const style = paragraph.ownerDocument.defaultView?.getComputedStyle(paragraph);
  if (!style || style.direction === "rtl" || style.writingMode?.startsWith("vertical"))
    return undefined;
  const dom = paragraph.ownerDocument.createRange(),
    frame = paragraph.getBoundingClientRect();
  if (typeof dom.getBoundingClientRect !== "function" || frame.width <= 0) return undefined;
  const first = getWriterTextCaretPoint(paragraph, 0),
    last = getWriterTextCaretPoint(paragraph, length);
  dom.setStart(first.node, first.offset);
  dom.setEnd(last.node, last.offset);
  const selection = dom.getBoundingClientRect(),
    lineHeight = Number.parseFloat(style.lineHeight);
  if (selection.height > (Number.isFinite(lineHeight) ? lineHeight * 1.1 : frame.height))
    return undefined;
  const width = paragraph.offsetWidth || frame.width;
  const toTwips = (width / frame.width) * 15;
  const stops: number[] = [];
  for (let i = text.indexOf("\t"); i >= 0; i = text.indexOf("\t", i + 1)) {
    const left = getWriterTextCaretPoint(paragraph, i),
      right = getWriterTextCaretPoint(paragraph, i + 1);
    dom.setStart(left.node, left.offset);
    dom.setEnd(right.node, right.offset);
    const tab = dom.getBoundingClientRect();
    if (tab.top < selection.top - 1 || tab.bottom > selection.bottom + 1) return undefined;
    const stop = Math.round((tab.right - frame.left) * toTwips);
    if (stop <= (stops.at(-1) ?? 0)) return undefined;
    stops.push(stop);
  }
  const printWidth = Math.round(frame.width * toTwips);
  if (printWidth > 0xffff || printWidth <= (stops.at(-1) ?? 0)) return undefined;
  return [...stops, printWidth];
}
