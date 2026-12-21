/** @fileoverview Places Writer comment threads against their physical text frames. */
import type { SwFormatField } from "../../inc/fmtfld";
import { getWriterTextCaretPoint } from "../editor/writer-selection";

/** One measured thread in canvas coordinates. */
interface ThreadBox {
  element: HTMLElement;
  top: number;
  height: number;
}

/** Mirrors SwPostItMgr's initial anchor distance and space between unrelated notes. */
const anchorDistance = 20,
  gap = 8,
  minimumHeight = 60,
  scrollInset = 30;

/** Places a page's notes in document order, shifting collisions back up at the bottom. @param boxes - Threads on this page. @param start - Page top. @param end - Page bottom. @returns Nothing. */
function pack(boxes: ThreadBox[], start: number, end: number): void {
  const available = end - start;
  const needed = boxes.reduce(
    /** Sums thread extents. @param total - Used space. @param box - Next thread. @returns Combined height. */ (
      total,
      box,
    ) => total + box.height + gap,
    0,
  );
  const average = Math.floor(available / boxes.length) - gap;
  const limit = needed > available ? Math.max(minimumHeight, average) : undefined;
  if (average < minimumHeight) {
    // SwPostItMgr::AutoScroll keeps a page-local window over minimum-height notes.
    const count = Math.max(1, Math.floor((available - 2 * scrollInset) / (minimumHeight + gap)));
    const active = boxes.findIndex(
      /** Finds the focused thread. @param box - Thread. @returns Whether active. */ (box) =>
        box.element.contains(box.element.ownerDocument.activeElement),
    );
    const previous = boxes.findIndex(
      /** Retains the visible margin when focus returns to the document. @param box - Thread. @returns Whether shown. */ (
        box,
      ) => box.element.style.maxHeight !== "0px",
    );
    let first = Math.max(0, Math.min(previous, boxes.length - count));
    if (active >= 0) first = Math.max(active - count + 1, Math.min(first, active));
    for (const [index, box] of boxes.entries()) {
      const slot = index - first;
      const visible = slot >= 0 && slot < count;
      box.element.style.top =
        start + scrollInset + Math.max(0, Math.min(count - 1, slot)) * (minimumHeight + gap) + "px";
      box.element.style.maxHeight = visible ? minimumHeight + "px" : "0px";
    }
    return;
  }
  // Move earlier notes up first, then push the remaining overlap down from the page top.
  let bottom = end;
  for (const box of [...boxes].reverse()) {
    if (limit !== undefined) box.height = Math.min(box.height, limit);
    box.top = Math.min(box.top, bottom - box.height);
    bottom = box.top - gap;
  }
  let top = start;
  for (const box of boxes) {
    box.top = Math.max(box.top, top);
    box.element.style.top = Math.round(box.top) + "px";
    box.element.style.maxHeight = limit === undefined ? "" : limit + "px";
    top = box.top + box.height + gap;
  }
}

/** Observes the actual body fragments and card sizes without moving either editor selection. @param lane - Comment margin. @param threads - Fields grouped by their original thread. @returns Observer cleanup. */
export function layoutCommentThreads(
  lane: HTMLElement,
  threads: readonly (readonly SwFormatField[])[],
): (() => void) | undefined {
  const body = lane.parentElement?.querySelector<HTMLElement>('[data-writer-editing-host="true"]');
  if (!body) return;
  const elements = Array.from(lane.children) as HTMLElement[];
  /** Measures before writing offsets so each layout pass uses one consistent page projection. @returns Nothing. */
  function layout(): void {
    if (!body || !lane.isConnected || lane.hidden) return;
    const origin = lane.getBoundingClientRect().top;
    const pages = new Map<HTMLElement, ThreadBox[]>();
    for (const [index, element] of elements.entries()) {
      const height = element.scrollHeight;
      if (!height) continue;
      const hint = threads[index]?.[0]?.GetTextField();
      const node = hint?.GetTextNode();
      if (!hint || !node) continue;
      const offset = hint.GetStart();
      const frames = body.querySelectorAll<HTMLElement>(
        `[data-writer-node-index="${node.GetIndex()}"][data-writer-paragraph-id]`,
      );
      let frame: HTMLElement | undefined;
      for (const candidate of frames) {
        if (
          Number(candidate.dataset.writerFragmentStart ?? 0) <= offset &&
          offset <= Number(candidate.dataset.writerFragmentEnd ?? Infinity)
        )
          frame = candidate;
      }
      const page = frame?.closest<HTMLElement>("[data-writer-page]");
      if (!page || !frame) continue;
      const point = getWriterTextCaretPoint(
        frame,
        offset - Number(frame.dataset.writerFragmentStart ?? 0),
      );
      const range = lane.ownerDocument.createRange();
      range.setStart(point.node, point.offset);
      range.collapse(true);
      const lines = range.getClientRects?.();
      const line = lines?.[lines.length - 1];
      const rect = line?.height ? line : frame.getBoundingClientRect();
      const boxes = pages.get(page) ?? [];
      boxes.push({ element, height, top: rect.bottom - origin - anchorDistance });
      pages.set(page, boxes);
    }
    for (const [page, boxes] of pages) {
      const rect = page.getBoundingClientRect();
      pack(boxes, rect.top - origin + 5, rect.bottom - origin - 5);
    }
  }
  layout();
  lane.addEventListener("focusin", layout);
  const resize = typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(layout);
  resize?.observe(body);
  for (const card of lane.querySelectorAll("article")) resize?.observe(card);
  const changes = new MutationObserver(layout);
  changes.observe(body, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: ["data-writer-fragment-start", "data-writer-fragment-end", "style"],
  });
  return /** Releases observers when the sidebar or document changes. @returns Nothing. */ () => {
    lane.removeEventListener("focusin", layout);
    resize?.disconnect();
    changes.disconnect();
  };
}
