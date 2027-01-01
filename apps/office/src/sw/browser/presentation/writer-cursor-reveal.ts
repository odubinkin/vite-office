/** @fileoverview Reveals Writer's projected native cursor after a browser paint. */
import type { SwPageDescriptorLayout } from "../../source/core/layout/newfrm";
import type { WriterPageDescriptorValue } from "../../source/core/layout/pagedesc";
import { useEffect, useLayoutEffect, useRef, type RefObject } from "react";
import type { SvxBoxItem } from "../../../editeng/source/items/frmitems";
import type { SvxBrushItem } from "../../../editeng/source/items/frmitems.brush";
import { RES_BACKGROUND } from "../../inc/hintids";
import { SvxSearchCmd } from "../../../svl/inc/srchitem";
import type { WriterParagraphProjection } from "./writer-view-projection";
import { getWriterDomPosition, getWriterTextCaretPoint } from "../editor/writer-selection";
import { writerEmptyCaretRect, writerTextCaretRect } from "../editor/writer-empty-caret";
import type { WriterCursorSelection } from "../editor/writer-selection-types";
import type { SwTextNode } from "../../source/core/txtnode/ndtxt";
import type { SwDoc } from "../../source/core/doc/doc";
import type { WriterSearchFeedback } from "../../source/uibase/uiview/viewsrch";

const flyNameAttributes = [
  "data-writer-fly-frame",
  "data-writer-graphic-fly",
  "data-writer-inline-graphic",
] as const;

/** Finds the actual mounted object by its native frame-format name. @param host - Writer editing surface. @param name - Native frame name. @returns Mounted paint owner. */
export function findWriterFlyElement(host: HTMLElement, name: string): HTMLElement | null {
  return host.querySelector<HTMLElement>(
    flyNameAttributes
      .map(
        /** Projects one native object owner. @param attribute - Object geometry selector. @returns Selector with escaped name. */
        (attribute) => `[${attribute}="${CSS.escape(name)}"]`,
      )
      .join(","),
  );
}

/** Aligns a physical page without moving the caret or horizontal origin. @param host - Painted document. @param page - One-based physical page. @returns Nothing. */
export function alignWriterPage(host: HTMLElement, page: number): void {
  const target = host.querySelector<HTMLElement>(`[data-writer-page="${page}"]`);
  const canvas = host.closest<HTMLElement>('[data-layout-mode="paged"]');
  if (target && canvas?.clientHeight) {
    // SwView preserves the horizontal origin when aligning a physical page.
    const y =
      canvas.scrollTop +
      target.getBoundingClientRect().top -
      canvas.getBoundingClientRect().top -
      canvas.clientTop;
    canvas.scrollTop = Math.round(y) + (Number.isInteger(y) ? 0 : 3);
  } else target?.scrollIntoView?.({ block: "start", inline: "nearest" });
}

/** Scrolls to the projected Writer cursor or an explicitly requested physical page. @param host - Retained editing surface. @param target - Physical page, Navigator heading or directional search endpoint. @returns Pending scroll cancellation. */
export function queueWriterCursorReveal(
  host: RefObject<HTMLElement | null>,
  target?: number | "outline" | "match-start" | "match-end",
): () => void {
  const frame = requestAnimationFrame(
    /** Reveals the painted selection after the native cursor update is rendered. @returns Nothing. */
    () => {
      const content = host.current;
      if (!content) return;
      if (typeof target === "number") {
        alignWriterPage(content, target);
        return;
      }
      if (target === "outline") {
        // SwContentTree::GotoContent aligns even an already visible outline (tdf#147041).
        const canvas = content.closest<HTMLElement>('[data-layout-mode="paged"]');
        const caret = getWriterCaretRect(content);
        if (canvas && caret) {
          // Keep the first fractional pixel visible so the next caret move stays on this line.
          const offset = caret.top - canvas.getBoundingClientRect().top - canvas.clientTop;
          canvas.scrollTop = Math.floor(canvas.scrollTop + offset);
        }
        return;
      }
      const object = content.querySelector("[data-writer-object-selected]");
      if (object) {
        object.scrollIntoView?.({ block: "nearest", inline: "nearest" });
        return;
      }
      if (revealFindMatch(content, target === "match-start")) return;
      revealWriterCaret(content, false);
    },
  );
  return /** Cancels an obsolete revealed position. @returns Nothing. */ () =>
    cancelAnimationFrame(frame);
}

/** Finds the active end even when the Find entry owns the native browser selection.
 * @param host - Current document.
 * @param backward - Find Previous leaves the point at the start.
 * @returns Whether the match was found in this canvas.
 */
function revealFindMatch(host: HTMLElement, backward: boolean): boolean {
  const canvas = host.closest<HTMLElement>('[data-layout-mode="paged"]');
  const active = host.ownerDocument.activeElement;
  if (!canvas || !active?.closest("[data-writer-find-bar], [data-writer-find-entry]")) return false;
  const selection = host.ownerDocument.getSelection();
  let range: Range | undefined;
  if (selection?.rangeCount && !selection.isCollapsed && host.contains(selection.focusNode)) {
    range = selection.getRangeAt(0);
  } else {
    for (const candidate of globalThis.CSS?.highlights?.get("writer-additional-selection") ?? []) {
      if (candidate instanceof Range && host.contains(candidate.startContainer)) {
        range = candidate;
        break;
      }
    }
  }
  if (!range) return false;
  // findtxt.cxx exchanges point and mark for backward searches. MakeSelVisible
  // tracks the point, even when the selected text spans several physical pages.
  const point = range.cloneRange();
  point.collapse(backward);
  const caret = writerTextCaretRect(point, backward);
  if (caret) revealWriterRect(canvas, caret, point.startContainer);
  else {
    const lines = range.getClientRects();
    const line = lines[backward ? 0 : lines.length - 1];
    if (line) revealWriterRect(canvas, line, point.startContainer);
  }
  return true;
}

/** Reveals completed search results without moving focus out of the search controls. @param feedback - Current native search operation feedback. @param host - Editing surface. @returns Nothing. */
export function useWriterSearchCursorReveal(
  feedback: WriterSearchFeedback | undefined,
  host: RefObject<HTMLElement | null>,
): void {
  useEffect(
    /** Applies only to operations with a current selected match. @returns Optional scroll cleanup. */
    () => {
      if (
        feedback?.kind !== "result" ||
        feedback.result.matches === 0 ||
        feedback.command === SvxSearchCmd.REPLACE_ALL
      )
        return;
      return queueWriterCursorReveal(host, feedback.backward ? "match-start" : "match-end");
    },
    [feedback, host],
  );
}

/** Mirrors SwView::CalcPt for default cursor movement in a clipped browser canvas. @param start - Cursor start relative to the viewport. @param extent - Cursor size. @param size - Visible axis length. @param crossExtent - Rectangle length along the other axis. @param crossSize - Viewport length along the other axis. @returns Delta on this axis. */
export function writerRevealDelta(
  start: number,
  extent: number,
  size: number,
  crossExtent = 0,
  crossSize = 0,
): number {
  if (size <= 0 || (start >= 0 && start + extent <= size)) return 0;
  // sw/inc/view.hxx specifies 30 percent for nScrollX and nScrollY.
  const margin = size * 0.3;
  // SwView::Scroll selects half of the remaining space on both axes
  // when either dimension cannot accommodate the normal scroll margin.
  if (extent + margin > size || (crossSize > 0 && crossExtent + crossSize * 0.3 > crossSize))
    return start - Math.max(0, (size - extent) / 2);
  return start < 0 ? Math.floor(start - margin) : Math.ceil(start + extent - size + margin);
}

/** Reveals the active cell for table selections or the text caret for ordinary travel. @param host - Painted Writer body. @param downstream - Follow the next line at a soft wrap. @returns Nothing. */
export function revealWriterCaret(host: HTMLElement, downstream: boolean): void {
  const canvas = host.closest<HTMLElement>('[data-layout-mode="paged"]');
  if (!canvas) return;
  // SwCursorShell::UpdateCursor walks up to the innermost cell frame
  // for a table cursor. An outer selected cell may contain another table.
  const focus = host.ownerDocument.getSelection()?.focusNode;
  const element = focus instanceof Element ? focus : focus?.parentElement;
  const cell = element?.closest("[data-writer-table-box]");
  if (cell && host.contains(cell) && cell.getAttribute("data-writer-editor-selected") === "true") {
    const frame = cell.getBoundingClientRect();
    if (frame.width && frame.height) return revealWriterRect(canvas, frame);
  }
  const caret = getWriterCaretRect(host, downstream);
  if (caret) revealWriterRect(canvas, caret);
}

/** Measures the active line in the projected document. @param host - Writer body. @param downstream - Prefer the next line at a soft wrap. @returns Painted caret when available. */
export function getWriterCaretRect(host: HTMLElement, downstream = false): DOMRect | undefined {
  const selection = host.ownerDocument.getSelection();
  const point = selection?.focusNode;
  if (!point || !selection || !host.contains(point)) return undefined;
  // The DOM endpoint for SwSpecialPos BEFORE is just after a noneditable
  // list marker. Its collapsed range has no line box, so use the painted bar.
  if (point instanceof HTMLElement && selection.isCollapsed) {
    const marker = point.childNodes[selection.focusOffset - 1];
    if (marker instanceof HTMLElement && marker.hasAttribute("data-writer-list-marker")) {
      const bar = marker.querySelector("[data-writer-label-caret]")?.getBoundingClientRect();
      if (bar?.height || bar?.width) return bar;
    }
  }
  const range = host.ownerDocument.createRange();
  range.setStart(point, selection.focusOffset);
  // The selection may belong to the end of a formatted run even when
  // Writer measures the start of the next line (CharCursorToLine).
  if (
    point instanceof Text &&
    selection.focusOffset === point.length &&
    (downstream || point.data.endsWith("\n"))
  ) {
    const paragraph = point.parentElement?.closest<HTMLElement>("[data-writer-paragraph-id]");
    const position = paragraph && getWriterDomPosition(point, selection.focusOffset);
    if (paragraph && position) {
      const start = getWriterTextCaretPoint(
        paragraph,
        position.offset - Number(paragraph.dataset.writerFragmentStart ?? 0),
        true,
      );
      range.setStart(start.node, start.offset);
    }
  }
  range.collapse(true);
  let caret = writerTextCaretRect(range, downstream);
  // Chrome may keep the caret on the paragraph boundary when a tracked
  // deletion wraps the text in a strikeout span. Measure the adjacent text
  // without changing the live selection.
  if (
    !caret?.height &&
    !caret?.width &&
    point instanceof HTMLElement &&
    point.hasAttribute("data-writer-paragraph-id") &&
    point.textContent
  ) {
    const next = point.childNodes[selection.focusOffset];
    let edge: Node | undefined = next ?? point.lastChild ?? undefined;
    while (edge?.hasChildNodes()) edge = (next ? edge.firstChild : edge.lastChild) ?? undefined;
    if (edge instanceof Text) {
      range.setStart(edge, next ? 0 : edge.length);
      range.collapse(true);
      caret = writerTextCaretRect(range, downstream);
    }
  }
  // A new empty paragraph has no text range, but its line box is already painted.
  if (
    !caret?.height &&
    !caret?.width &&
    point instanceof HTMLElement &&
    point.hasAttribute("data-writer-paragraph-id") &&
    !point.textContent
  ) {
    caret = writerEmptyCaretRect(point);
  }
  // Vertical text has a horizontal insertion bar with zero height.
  return caret?.height || caret?.width ? caret : undefined;
}

/** Converts SwView::CalcPt horizontal travel to a canvas origin, including its left print-area limit.
 * @param canvas - Current scroll port.
 * @param caret - Current painted selection rectangle.
 * @param origin - Scroll position before temporarily exposing an offscreen hit.
 * @param node - Text on the destination page.
 * @param visibleHeight - Available height after excluding the search dialog.
 * @returns Desired horizontal scroll origin.
 */
export function writerHorizontalOrigin(
  canvas: HTMLElement,
  caret: Pick<DOMRect, "left" | "width" | "height">,
  origin = canvas.scrollLeft,
  node = canvas.ownerDocument.getSelection()?.focusNode,
  visibleHeight = canvas.clientHeight,
): number {
  const offset = canvas.scrollLeft - canvas.getBoundingClientRect().left - canvas.clientLeft;
  const left = caret.left + offset;
  const start = left - origin;
  const destination =
    origin + writerRevealDelta(start, caret.width, canvas.clientWidth, caret.height, visibleHeight);
  if (start >= 0 || !canvas.clientWidth) return destination;
  const element = node instanceof Element ? node : node?.parentElement;
  const page = element?.closest<HTMLElement>("[data-writer-page]");
  if (!page || !canvas.contains(page)) return destination;
  const bounds = page.getBoundingClientRect();
  const scale = bounds.width / parseFloat(page.style.width);
  const margin = parseFloat(page.style.paddingLeft);
  if (!Number.isFinite(scale) || scale <= 0 || !Number.isFinite(margin)) return destination;
  // The mounted page origin already includes the space occupied by DOCUMENTBORDER.
  // view.hxx defines nLeftOfst in twips. CalcPt also uses nScrollX as a
  // minimum gap in twips when the text itself protrudes into the margin.
  const print = bounds.left + offset + margin * scale;
  return Math.max(
    0,
    Math.min(left - (30 * scale) / 15, Math.max(print - (370 * scale) / 15, destination)),
  );
}

/** Mirrors SwView::Scroll when CareChildWin reports a visible Find and Replace window.
 * @param clip - Inner canvas bounds in client coordinates.
 * @param caret - Active end of the selection.
 * @param dialog - Search panel belonging to this document.
 * @returns Vertical interval used for both scroll margins.
 */
export function writerRevealArea(clip: DOMRect, caret: DOMRect, dialog?: DOMRect): DOMRect {
  if (
    !dialog ||
    !dialog.width ||
    !dialog.height ||
    dialog.left >= clip.right ||
    dialog.right <= clip.left
  )
    return clip;
  const visible =
    caret.left >= clip.left &&
    caret.right <= clip.right &&
    caret.top >= clip.top &&
    caret.bottom <= clip.bottom;
  if (
    visible &&
    (caret.left > dialog.right ||
      caret.right < dialog.left ||
      caret.top > dialog.bottom ||
      caret.bottom < dialog.top)
  )
    return clip;
  const above = dialog.top - clip.top;
  const below = clip.bottom - dialog.bottom;
  if (below > above && below > 0) return new DOMRect(clip.left, dialog.bottom, clip.width, below);
  if (above > 0) return new DOMRect(clip.left, clip.top, clip.width, above);
  return clip;
}

/** Scrolls only the Writer canvas by the distance needed to show a selection or caret.
 * @param canvas - Scroll port.
 * @param caret - Painted rectangle in client coordinates.
 * @param node - Range start when search owns the selection.
 * @returns Nothing.
 */
function revealWriterRect(canvas: HTMLElement, caret: DOMRect, node?: Node): void {
  const bounds = canvas.getBoundingClientRect();
  const dialog = canvas
    .closest("[data-writer-view]")
    ?.querySelector(":scope > [data-writer-search-dialog]");
  const clip = writerRevealArea(
    new DOMRect(
      bounds.left + canvas.clientLeft,
      bounds.top + canvas.clientTop,
      canvas.clientWidth,
      canvas.clientHeight,
    ),
    caret,
    dialog?.getBoundingClientRect(),
  );
  const dy = writerRevealDelta(
    caret.top - clip.top,
    caret.height,
    clip.height,
    caret.width,
    canvas.clientWidth,
  );
  const left = writerHorizontalOrigin(canvas, caret, canvas.scrollLeft, node, clip.height);
  if (dy) canvas.scrollTop += dy;
  if (left !== canvas.scrollLeft) canvas.scrollLeft = left;
}

/** Reveals the formula preview while the docked entry owns focus.
 * @param host - Current document surface.
 * @returns Nothing.
 */
export function revealWriterFormula(host: HTMLElement): void {
  const canvas = host.closest<HTMLElement>('[data-layout-mode="paged"]');
  if (!canvas) return;
  // Repeated table headings can paint the same formula on several pages.
  const bounds = canvas.getBoundingClientRect();
  let nearest: HTMLElement | undefined;
  let distance = Infinity;
  for (const preview of host.querySelectorAll<HTMLElement>("[data-writer-formula-preview]")) {
    const rect = preview.getBoundingClientRect();
    if (!rect.height) continue;
    const gap = Math.max(0, bounds.top - rect.bottom, rect.top - bounds.bottom);
    if (gap < distance) {
      nearest = preview;
      distance = gap;
    }
  }
  if (!nearest) return;
  const lines = nearest.getClientRects();
  const end = lines[lines.length - 1];
  if (end) revealWriterRect(canvas, end, nearest);
}

/** Follows the projected focus after a keyboard move or edit has reached the DOM.
 * @param body - Body editing host.
 * @param downstream - Use the leading edge of a wrapped line during vertical travel.
 * @returns Pending frame cleanup when the device is mounted.
 */
export function queueWriterCaretReveal(
  body: HTMLElement,
  downstream = false,
): (() => void) | undefined {
  const browser = body.ownerDocument.defaultView;
  if (!browser?.requestAnimationFrame) return;
  const frame = browser.requestAnimationFrame(
    /** Leaves other editing hosts and detached documents untouched. @returns Nothing. */ () => {
      const active = body.ownerDocument.activeElement;
      // Clicking a cell can leave focus on its paragraph until the next selection update.
      if (
        active === body ||
        (active?.matches("[data-writer-paragraph-id]") &&
          active.closest("[data-writer-editing-host]") === body)
      )
        revealWriterCaret(body, downstream);
    },
  );
  return /** Cancels a superseded cursor update. @returns Nothing. */ () =>
    browser.cancelAnimationFrame(frame);
}

/** Captures table changes that request SCROLLWIN even when the point stays fixed. Exclude resize geometry so a border drag does not pull the viewport back. @param node - Active text node. @returns Table and cell state, or undefined in body text. */
function tableRevealState(
  node: SwTextNode,
): { attributes: string; borders?: SvxBoxItem } | undefined {
  const table = node.FindTableNode()?.GetTable();
  if (!table) return undefined;
  const box = node.GetTableBox();
  const row = box?.GetUpper();
  const cell = box?.GetFrameFormat();
  const background = cell?.GetAttrSet().Get(RES_BACKGROUND) as SvxBrushItem | undefined;
  return {
    ...(box && { borders: box.GetBox() }),
    attributes: JSON.stringify([
      table.GetTabSortBoxes().size(),
      table.GetRowsToRepeat(),
      row?.GetFrameFormat().GetRowSplit().GetValue(),
      cell?.GetVertOrient().GetVertOrient(),
      background?.GetColor().toUInt32(),
      row?.GetRedlineType(),
      box?.GetRedlineType(),
    ]),
  };
}

/** Follows focused body edits after the measurement pass has projected the new physical pages. @param host - Writer body. @param document - Current Writer document. @param revision - Native document revision. @param history - Completed undo and redo revision. @param revealRevision - Explicit cursor reveal requests. @param selection - Projected point and optional mark. @param node - Paragraph owning the current caret. @param paragraph - Active paragraph layout and numbering. @param pageStyles - Model page geometry independent of provisional pagination. @returns Nothing. */
export function useWriterEditReveal(
  host: RefObject<HTMLElement | null>,
  document: SwDoc,
  revision: number,
  history: number,
  revealRevision: number,
  selection: WriterCursorSelection,
  node: SwTextNode,
  paragraph: WriterParagraphProjection | undefined,
  pageStyles: SwPageDescriptorLayout["descriptors"] | WriterPageDescriptorValue,
): void {
  const text = node.GetText();
  // EndAction requests SCROLLWIN for formatting too. Compare the active
  // paragraph's layout inputs, since every projection recreates the objects.
  const format =
    paragraph &&
    JSON.stringify([
      paragraph.style,
      paragraph.alignment,
      paragraph.textLeftMargin,
      paragraph.computedStyle,
      paragraph.list,
      paragraph.listLayout,
      paragraph.uncountedListTextLeftPt,
      pageStyles,
    ]);
  const { paragraphId, offset } = selection.point;
  const marked = selection.mark !== undefined;
  const previous = useRef({
    document,
    revision,
    history,
    revealRevision,
    paragraphId,
    offset,
    text,
    format,
    table: undefined as ReturnType<typeof tableRevealState>,
  });
  useLayoutEffect(
    /** Leaves initial mounting and passive viewport changes untouched. @returns Scheduled frame cleanup. */ () => {
      const last = previous.current;
      const table = tableRevealState(node);
      previous.current = {
        document,
        revision,
        history,
        revealRevision,
        paragraphId,
        offset,
        text,
        format,
        table,
      };
      if (last.document !== document) return;
      // SwWrtShell::Do reveals a restored selection even if its text and point
      // were unchanged. Keep a stationary caret out of table resize history.
      if (last.revealRevision === revealRevision && (!marked || last.history === history)) {
        if (last.revision === revision) return;
        if (
          last.paragraphId === paragraphId &&
          last.offset === offset &&
          last.text === text &&
          last.format === format &&
          last.table?.attributes === table?.attributes &&
          (last.table?.borders === table?.borders ||
            (table?.borders && last.table?.borders?.equals(table.borders)))
        )
          return;
      }
      if (host.current) return queueWriterCaretReveal(host.current);
    },
    [
      host,
      document,
      revision,
      history,
      revealRevision,
      marked,
      paragraphId,
      offset,
      text,
      format,
      node,
    ],
  );
}
