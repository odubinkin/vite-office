/** @fileoverview Resolves the native fly's new content anchor from mounted browser text positions. */
import type { SwFlyFrameFormat } from "../../source/core/layout/atrfrm";
import type { SwTextNode } from "../../source/core/txtnode/ndtxt";
import { getBrowserWriterCaretFromPoint } from "./writer-geometry";
import { getWriterDomPosition } from "./writer-selection";

const paragraphSelector = "[data-writer-paragraph-id][data-writer-node-index]";
const storySelector = "[data-writer-page-story]";

/** Locates the nearest eligible paragraph at the painted fly's top-left position. @param object - Actual mounted fly. @param format - Original native owner. @returns Native paragraph and character offset. */
export function findWriterFlyAnchorPosition(
  object: HTMLElement,
  format: SwFlyFrameFormat,
): { readonly node: SwTextNode; readonly offset: number } | undefined {
  const page = object.closest("[data-writer-page]");
  if (!page) return undefined;
  const paint = object.matches("[data-writer-graphic-fly], [data-writer-inline-graphic]")
    ? (object.querySelector("img") ?? object)
    : object;
  const origin = paint.getBoundingClientRect();
  const x = origin.left - 1 / 15;
  const y = origin.top;
  const story = object.closest(storySelector);
  const containingFly = object.parentElement?.closest("[data-writer-fly-frame]");
  let best: HTMLParagraphElement | undefined;
  let bestDistance = Infinity;

  for (const paragraph of page.querySelectorAll<HTMLParagraphElement>(paragraphSelector)) {
    if (
      object.contains(paragraph) ||
      paragraph.closest(storySelector) !== story ||
      paragraph.closest("[data-writer-fly-frame]") !== containingFly ||
      paragraph.closest("[data-writer-repeated-headline]")
    )
      continue;
    const rect = paragraph.getBoundingClientRect();
    if (!rect.height) continue;
    const dy = Math.max(rect.top - y, y - rect.bottom, 0);
    const dx = Math.max(rect.left - x, x - rect.right, 0);
    const distance = dy * dy + dx * dx;
    if (distance < bestDistance) {
      bestDistance = distance;
      best = paragraph;
    }
  }
  if (!best) return undefined;
  const node = format.GetDoc().nodes.entries()[Number(best.dataset.writerNodeIndex)]?.GetTextNode();
  if (!node) return undefined;

  const rect = best.getBoundingClientRect();
  const document = object.ownerDocument;
  const geometry = {
    ...(document.caretRangeFromPoint
      ? { caretRangeFromPoint: document.caretRangeFromPoint.bind(document) }
      : {}),
  };
  const caret = getBrowserWriterCaretFromPoint(
    geometry,
    Math.max(rect.left + 0.25, Math.min(x, rect.right - 0.25)),
    Math.max(rect.top + 0.25, Math.min(y, rect.bottom - 0.25)),
  );
  const start = Number(best.dataset.writerFragmentStart ?? 0);
  const end = Number(best.dataset.writerFragmentEnd ?? node.Len());
  const offset =
    caret?.paragraph === best ? getWriterDomPosition(caret.node, caret.offset)?.offset : undefined;
  return { node, offset: offset ?? (rect.bottom < y ? start : end) };
}
