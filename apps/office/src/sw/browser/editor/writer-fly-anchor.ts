/** @fileoverview Resolves the native fly's new content anchor from mounted browser text positions. */
import { IsFlyAnchorCycle } from "../../source/core/doc/docfly-anchor";
import type { SwStartNode } from "../../source/core/docnode/node";
import type { SwFlyFrameFormat } from "../../source/core/layout/atrfrm";
import { GetRedlineMerge } from "../../source/core/text/redlnitr";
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
    ? (object.querySelector(
        ":scope > [data-writer-crop-surface], :scope > [data-writer-cropped-graphic], :scope > img",
      ) ?? object)
    : object;
  const origin = paint.getBoundingClientRect();
  const x = origin.left - 1 / 15;
  const y = origin.top;
  const story = object.closest(storySelector);
  const containingFly = object.parentElement?.closest("[data-writer-fly-frame]");
  let best: HTMLElement | undefined;
  let bestDistance = Infinity;

  for (const paragraph of page.querySelectorAll<HTMLElement>(paragraphSelector)) {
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
  const merge = GetRedlineMerge(node);
  const start = Number(best.dataset.writerFragmentStart ?? 0);
  const end = Number(best.dataset.writerFragmentEnd ?? merge?.text.length ?? node.Len());
  const offset =
    caret?.paragraph === best ? getWriterDomPosition(caret.node, caret.offset)?.offset : undefined;
  const viewOffset = offset ?? (rect.bottom < y ? start : end);
  const [owner, modelOffset] = merge?.MapViewToModel(viewOffset) ?? [node, viewOffset];
  return { node: owner, offset: modelOffset };
}

/** Hits the outer fly at the selected object's top-left, excluding the selected fly and its descendants. @param object - Mounted selected fly. @param format - Original Writer owner. @returns Actual parent section when hit. */
export function findWriterFlyFrameAnchor(
  object: HTMLElement,
  format: SwFlyFrameFormat,
): SwStartNode | undefined {
  const image = object.querySelector(
    ":scope > [data-writer-crop-surface], :scope > [data-writer-cropped-graphic], :scope > img",
  );
  const origin = (image ?? object).getBoundingClientRect();
  const frames = object.ownerDocument.elementsFromPoint(origin.left - 1 / 15, origin.top);
  const current = object.parentElement?.closest<HTMLElement>("[data-writer-fly-frame]");
  for (const element of current ? [...frames, current] : frames) {
    if (object.contains(element)) continue;
    const frame = element.closest<HTMLElement>("[data-writer-fly-frame]");
    const name = frame?.dataset.writerFlyFrame;
    if (!name || frame?.closest("[data-writer-page]") !== object.closest("[data-writer-page]"))
      continue;
    const owner = format.GetDoc().GetSpzFrameFormats().FindFormatByName(name);
    const start = owner?.GetContent().GetContentIdx()?.GetNode();
    if (start?.IsStartNode() && !IsFlyAnchorCycle(format, start)) return start;
  }
  return undefined;
}
