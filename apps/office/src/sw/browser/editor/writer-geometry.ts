/** @fileoverview Resolves Writer pointer and table cursor positions using mounted text frames. */
import { measureWriterCursorTextLines } from "./writer-line-measurement";
import { getWriterDomPosition, getWriterTextCaretPoint } from "./writer-selection";
import type { WriterCursorPosition } from "./writer-selection-types";

/** Browser caret endpoint resolved from viewport coordinates. */
export interface BrowserWriterCaretPoint {
  readonly node: Node;
  readonly offset: number;
  readonly paragraph: HTMLElement;
}

/** Minimal geometry surface injected for deterministic tests. */
export interface BrowserWriterCaretGeometry {
  readonly caretRangeFromPoint?: (x: number, y: number) => Range | null;
  readonly elementFromPoint?: (x: number, y: number) => Element | null;
}

/** Resolves viewport coordinates into a Writer paragraph caret when native range APIs are needed. @param geometry - Injected browser range API. @param x - Viewport x coordinate. @param y - Viewport y coordinate. @returns Writer caret or undefined outside the document projection. */
export function getBrowserWriterCaretFromPoint(
  geometry: BrowserWriterCaretGeometry,
  x: number,
  y: number,
): BrowserWriterCaretPoint | undefined {
  const range = geometry.caretRangeFromPoint?.(x, y);
  const cell = geometry.elementFromPoint?.(x, y)?.closest("[data-writer-table-box]");
  const point = range === null || range === undefined ? undefined : getParagraphCaret(range);
  if (cell === null || cell === undefined) return point;
  if (point !== undefined && cell.contains(point.paragraph)) return point;
  let nearest: HTMLElement | undefined;
  let distance = Infinity;
  for (const paragraph of cell.querySelectorAll<HTMLElement>("[data-writer-paragraph-id]")) {
    const bounds = paragraph.getBoundingClientRect();
    const current = Math.max(bounds.top - y, y - bounds.bottom, 0);
    if (current < distance) {
      nearest = paragraph;
      distance = current;
    }
  }
  if (nearest === undefined) return undefined;
  const bounds = nearest.getBoundingClientRect();
  const clipped = geometry.caretRangeFromPoint?.(
    Math.max(bounds.left, Math.min(x, bounds.right)),
    Math.max(bounds.top, Math.min(y, bounds.bottom)),
  );
  const clippedPoint =
    clipped === null || clipped === undefined ? undefined : getParagraphCaret(clipped);
  if (clippedPoint?.paragraph === nearest) return clippedPoint;
  const offset = y < bounds.top || x < bounds.left ? 0 : Number.MAX_SAFE_INTEGER;
  return { ...getWriterTextCaretPoint(nearest, offset), paragraph: nearest };
}

/** Resolves a browser range only through an actual projected paragraph. @param range - Native range. @returns Projected paragraph caret, or undefined. */
function getParagraphCaret(range: Range): BrowserWriterCaretPoint | undefined {
  const element =
    range.startContainer instanceof HTMLElement
      ? range.startContainer
      : range.startContainer.parentElement;
  const paragraph = element?.closest<HTMLElement>("[data-writer-paragraph-id]");
  return paragraph === null || paragraph === undefined
    ? undefined
    : { node: range.startContainer, offset: range.startOffset, paragraph };
}

/** Stabilizes pointer ranges when controlled DOM projection interrupts the browser drag lifecycle. */
export class BrowserWriterPointerSelectionController {
  private anchor: BrowserWriterCaretPoint | undefined;
  private focus: BrowserWriterCaretPoint | undefined;

  /** Creates a controller over injected geometry and the central selection adapter. @param geometry - Browser hit testing. @param setBaseAndExtent - Native selection writer. @returns Nothing. */
  public constructor(
    private readonly geometry: BrowserWriterCaretGeometry,
    private readonly setBaseAndExtent: (
      anchorNode: Node,
      anchorOffset: number,
      focusNode: Node,
      focusOffset: number,
    ) => boolean,
  ) {}

  /** Captures a primary-button pointer anchor and places its initial collapsed selection. @param button - Mouse button. @param x - Viewport x. @param y - Viewport y. @returns Whether an initial Writer caret was placed. */
  public Start(button: number, x: number, y: number): boolean {
    this.anchor = button === 0 ? getBrowserWriterCaretFromPoint(this.geometry, x, y) : undefined;
    this.focus = undefined;
    if (this.anchor !== undefined)
      return this.setBaseAndExtent(
        this.anchor.node,
        this.anchor.offset,
        this.anchor.node,
        this.anchor.offset,
      );
    return false;
  }

  /** Extends a range across paragraph projections. @param x - Viewport x. @param y - Viewport y. @returns Whether native selection was stabilized. */
  public Move(x: number, y: number): boolean {
    const focus = getBrowserWriterCaretFromPoint(this.geometry, x, y);
    if (
      this.anchor === undefined ||
      focus === undefined ||
      this.anchor.paragraph === focus.paragraph
    )
      return false;
    this.focus = focus;
    return this.setBaseAndExtent(this.anchor.node, this.anchor.offset, focus.node, focus.offset);
  }

  /** Places a collapsed native caret at a browser drop point. @param x - Viewport x. @param y - Viewport y. @returns Whether the point belongs to Writer. */
  public Place(x: number, y: number): boolean {
    const point = getBrowserWriterCaretFromPoint(this.geometry, x, y);
    return (
      point !== undefined &&
      this.setBaseAndExtent(point.node, point.offset, point.node, point.offset)
    );
  }

  /** Reapplies the completed cross-paragraph range and clears transient geometry state. @returns Whether a range was reapplied. */
  public End(): boolean {
    const completed = this.anchor !== undefined && this.focus !== undefined;
    const restored =
      completed &&
      this.setBaseAndExtent(
        (this.anchor as BrowserWriterCaretPoint).node,
        (this.anchor as BrowserWriterCaretPoint).offset,
        (this.focus as BrowserWriterCaretPoint).node,
        (this.focus as BrowserWriterCaretPoint).offset,
      );
    this.anchor = undefined;
    this.focus = undefined;
    return restored;
  }
}

/** Returns the caret's device coordinate, including empty paragraphs. @param paragraph - Mounted text frame. @param offset - Fragment-relative index. @returns Horizontal position. */
function caretX(paragraph: HTMLElement, offset: number): number {
  const { node, offset: index } = getWriterTextCaretPoint(paragraph, offset);
  const range = paragraph.ownerDocument.createRange();
  range.setStart(node, index);
  range.collapse(true);
  return (
    range.getClientRects()[0]?.left ??
    paragraph.getBoundingClientRect()[paragraph.dir === "rtl" ? "right" : "left"]
  );
}

/** Moves through paragraphs and then through boxes covering the same inline coordinate, including row spans and follow frames. @param source - Current text frame. @param down - Travel direction. @param x - Device coordinate within the viewport, omitted for logical order. @param selecting - Whether a box selection spans multiple cells. @returns Next text frame, if present. */
function adjacentFrame(
  source: HTMLElement,
  down: boolean,
  x: number | undefined,
  selecting = false,
): HTMLElement | undefined {
  const cell = source.closest("[data-writer-table-box]");
  let table = source.closest<HTMLElement>("[data-writer-table-node]");
  const host = source.closest("[data-writer-editing-host]");
  if (!host) return;
  const bounds = cell?.getBoundingClientRect();
  const middle =
    bounds && table
      ? (bounds.left + bounds.right) / 2 - table.getBoundingClientRect().left
      : undefined;
  const walker = source.ownerDocument.createTreeWalker(host, NodeFilter.SHOW_ELEMENT, {
    /** Visits only text frames. @param node - Candidate element. @returns Traversal decision. */
    acceptNode(node) {
      return node instanceof HTMLElement && node.hasAttribute("data-writer-paragraph-id")
        ? NodeFilter.FILTER_ACCEPT
        : NodeFilter.FILTER_SKIP;
    },
  });
  walker.currentNode = source;
  for (;;) {
    const frame = down ? walker.nextNode() : walker.previousNode();
    if (!(frame instanceof HTMLElement)) return;
    const owner = frame.closest<HTMLElement>("[data-writer-table-node]");
    if (!owner) return cell ? frame : undefined;
    if (frame.closest('[data-writer-repeated-headline="true"]')) continue;
    if (x === undefined) return frame;
    table ??= owner;
    if (owner.dataset.writerTableNode !== table.dataset.writerTableNode) continue;
    const box = frame.closest("[data-writer-table-box]");
    if (box === cell) {
      if (selecting) continue;
      return frame;
    }
    if (!box) continue;
    const rect = box.getBoundingClientRect();
    const bounds = owner.getBoundingClientRect();
    const target = Math.max(
      bounds.left + 1,
      Math.min(bounds.right - 1, middle === undefined ? x : bounds.left + middle),
    );
    if (rect.left <= target && target < rect.right) return frame;
  }
}

/** Resolves one vertical arrow through the measured lines of the current and adjacent frame. @param source - Mounted table paragraph. @param point - Current Writer endpoint. @param down - Travel direction. @param retainedX - Previous inline coordinate in the same run. @param selecting - Whether a box selection spans multiple cells. @returns Device target and native endpoint, or no move at the document edge. */
function verticalTableTarget(
  source: HTMLElement,
  point: WriterCursorPosition,
  down: boolean,
  retainedX?: number,
  selecting = false,
) {
  const table = source.closest("[data-writer-table-node]");
  const host = source.closest("[data-writer-editing-host]");
  if (!host || (!table && !host.querySelector("[data-writer-table-node]"))) return;
  const left = host.getBoundingClientRect().left;
  const x =
    retainedX ??
    caretX(source, point.offset - Number(source.dataset.writerFragmentStart ?? 0)) - left;
  const adjacent = table ? undefined : adjacentFrame(source, down, left + x);
  if (!table && !adjacent) return;
  const lines = measureWriterCursorTextLines(source);
  let index = lines.length - 1;
  while (index > 0 && (lines[index]?.start ?? 0) > point.offset) index--;
  let line = selecting ? undefined : lines[index + (down ? 1 : -1)];
  if (!table && line) return;
  const frame = line ? source : (adjacent ?? adjacentFrame(source, down, left + x, selecting));
  if (!frame) return;
  line ??= measureWriterCursorTextLines(frame).at(down ? 0 : -1);
  const start = Number(frame.dataset.writerFragmentStart ?? 0);
  const targetX = left + x;
  let offset = (line?.start ?? start) - start;
  if (line && line.end > line.start) {
    const range = frame.ownerDocument.createRange();
    const anchor = getWriterTextCaretPoint(frame, offset);
    const end = getWriterTextCaretPoint(frame, line.end - start);
    range.setStart(anchor.node, anchor.offset);
    range.setEnd(end.node, end.offset);
    const rect = range.getClientRects()[0];
    if (rect) {
      const hit = frame.ownerDocument.caretRangeFromPoint?.(targetX, rect.top + rect.height / 2);
      if (hit && frame.contains(hit.startContainer)) {
        const position = getWriterDomPosition(hit.startContainer, hit.startOffset);
        if (position) return { point: position, frame, x };
      }
    }
    // Outside the viewport the browser cannot hit-test. Compare actual grapheme boundaries.
    const segmenter = new Intl.Segmenter(undefined, { granularity: "grapheme" });
    let distance = Infinity;
    for (const part of segmenter.segment(range.toString() + " ")) {
      const candidate = line.start - start + part.index;
      const delta = Math.abs(caretX(frame, candidate) - targetX);
      if (delta < distance) {
        distance = delta;
        offset = candidate;
      }
    }
  }
  const target = getWriterTextCaretPoint(frame, offset);
  const position = getWriterDomPosition(target.node, target.offset);
  return position && { point: position, frame, x };
}

/** Skips non-editable table wrappers at paragraph boundaries, leaving ordinary character motion to the browser. @param source - Current paragraph. @param point - Native cursor. @param key - Physical arrow. @param retainedX - Inline coordinate from the preceding vertical move. @param selecting - Whether the shell has selected boxes. @returns A destination, null at a consumed edge, or undefined for browser movement. */
export function tableArrowTarget(
  source: HTMLElement,
  point: WriterCursorPosition,
  key: string,
  retainedX: number | undefined,
  selecting: boolean,
) {
  const inCell = source.dataset.writerTableCell !== undefined;
  if (key === "ArrowUp" || key === "ArrowDown") {
    return (
      verticalTableTarget(source, point, key === "ArrowDown", retainedX, selecting) ??
      (inCell ? null : undefined)
    );
  }
  if (key !== "ArrowLeft" && key !== "ArrowRight") return;
  const forward = (key === "ArrowRight") !== (source.dir === "rtl");
  const edge = forward ? source.dataset.writerFragmentEnd : source.dataset.writerFragmentStart;
  if (point.offset !== Number(edge) || point.inFrontOfLabel) return;
  const frame = adjacentFrame(source, forward, undefined);
  if (!frame || frame.dataset.writerParagraphId === point.paragraphId) return;
  const caret = getWriterTextCaretPoint(frame, forward ? 0 : Number.MAX_SAFE_INTEGER);
  const position = getWriterDomPosition(caret.node, caret.offset);
  if (position) return { point: position, frame, x: undefined };
}
