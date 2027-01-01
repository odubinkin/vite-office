/** @fileoverview Resolves Writer pointer and table cursor positions using mounted text frames. */
import { browserTextLineRect } from "../../../vcl/browser/text-line-measurement";
import { SwTextCursor } from "../../source/core/text/itrtxt";
import type { SwTextNode } from "../../source/core/txtnode/ndtxt";
import type { SwCursor } from "../../source/core/crsr/swcrsr";
import {
  writerSentenceRange,
  wordSpace,
  writerWordRange,
  writerWordStop,
} from "../../source/uibase/wrtsh/wrtsh-word";
import { writerEmptyCaretRect, writerFieldEdges, writerTextCaretRect } from "./writer-empty-caret";
import { getWriterParagraphTextNodes } from "./writer-paragraph-text";
import { measureWriterCursorTextLines } from "./writer-line-measurement";
import { getWriterDomPosition, getWriterTextCaretPoint } from "./writer-selection";
import type { WriterCursorPosition, WriterCursorSelection } from "./writer-selection-types";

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

/** Maps a click or line traversal to the SwFieldPortion endpoint. @param field - Rendered field. @param x - Client x, logical inline coordinate or a direct field press. @param y - Client y for physical pointer hits. @returns Paragraph caret for hits within the field. */
function fieldCaret(
  field: HTMLElement,
  x: number | "press",
  y?: number,
): BrowserWriterCaretPoint | undefined {
  const paragraph = field.closest<HTMLElement>("[data-writer-paragraph-id]");
  if (!paragraph || !field.parentNode) return;
  const index = Array.from(field.parentNode.childNodes).indexOf(field);
  // SwEditWin::MouseButtonDown resets a direct hit on a non-input field to its start.
  if (x === "press") return { node: field.parentNode, offset: index, paragraph };
  const edges = writerFieldEdges(field);
  const inline = edges.vertical && y !== undefined ? y : x;
  const width = Math.abs(edges.end - edges.start);
  const distance = Math.abs(inline - edges.end);
  if (distance > width || Math.abs(inline - edges.start) > width) return;
  // SwTextCursor advances only in the last half-height of the portion.
  const height = edges.vertical ? edges.rect.width : edges.rect.height;
  const after = distance <= Math.min(height || width, width) / 2;
  return { node: field.parentNode, offset: index + Number(after), paragraph };
}

/** Resolves viewport coordinates into a Writer paragraph caret when native range APIs are needed. @param geometry - Injected browser range API. @param x - Viewport x coordinate. @param y - Viewport y coordinate. @param press - Initial mouse press on an atomic field. @returns Writer caret or undefined outside the document projection. */
export function getBrowserWriterCaretFromPoint(
  geometry: BrowserWriterCaretGeometry,
  x: number,
  y: number,
  press = false,
): BrowserWriterCaretPoint | undefined {
  const hit = geometry.elementFromPoint?.(x, y);
  const field = hit?.closest<HTMLElement>("[data-writer-field]");
  if (field) {
    const caret = fieldCaret(field, press ? "press" : x, y);
    if (caret) return caret;
  }
  const range = geometry.caretRangeFromPoint?.(x, y);
  const cell = hit?.closest("[data-writer-table-box]");
  const point = range === null || range === undefined ? undefined : getParagraphCaret(range);
  if (cell === null || cell === undefined) return point;
  // A split merge paints a continuation box without an independent text
  // frame. SwPageFrame falls back to GetContentPos in the same page area.
  const covered = cell.hasAttribute("data-writer-covered-cell");
  if (!covered && point !== undefined && cell.contains(point.paragraph)) return point;
  const area = "[data-writer-page-story], [data-writer-fly-frame], [data-writer-page]";
  const scope = covered ? cell.closest(area) : cell;
  if (!scope) return undefined;
  let nearest: HTMLElement | undefined;
  let distance = Infinity;
  for (const paragraph of scope.querySelectorAll<HTMLElement>("[data-writer-paragraph-id]")) {
    if (
      paragraph.closest("[data-writer-covered-cell]") ||
      (covered && paragraph.closest(area) !== scope)
    )
      continue;
    const bounds = paragraph.getBoundingClientRect();
    if (covered && (!bounds.width || !bounds.height)) continue;
    const dx = covered ? Math.max(bounds.left - x, x - bounds.right, 0) : 0;
    const dy = Math.max(bounds.top - y, y - bounds.bottom, 0);
    const current = dx * dx + dy * dy;
    if (current < distance) {
      nearest = paragraph;
      distance = current;
    }
  }
  if (nearest === undefined) return undefined;
  const bounds = nearest.getBoundingClientRect();
  if (covered) {
    // GetContentPos snaps outside the first/last text frame to its logical edge.
    const mode = writingMode(nearest);
    const horizontal = mode === "horizontal-tb";
    const reverse = mode.endsWith("-rl");
    const before = horizontal ? y < bounds.top : reverse ? x > bounds.right : x < bounds.left;
    const after = horizontal ? y > bounds.bottom : reverse ? x < bounds.left : x > bounds.right;
    if ((before && !nearest.previousElementSibling) || (after && !nearest.nextElementSibling)) {
      return {
        ...getWriterTextCaretPoint(nearest, before ? 0 : Number.MAX_SAFE_INTEGER),
        paragraph: nearest,
      };
    }
  }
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
function getParagraphCaret(
  range: Pick<Range, "startContainer" | "startOffset">,
): BrowserWriterCaretPoint | undefined {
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

  /** Places the initial pointer endpoint, retaining the fixed endpoint on Shift. @param button - Mouse button. @param x - Client x. @param y - Client y. @param base - Existing Writer selection to extend. @returns Whether the caret was placed. */
  public Start(button: number, x: number, y: number, base?: Selection | null): boolean {
    const hit =
      button === 0 ? getBrowserWriterCaretFromPoint(this.geometry, x, y, true) : undefined;
    const anchor =
      hit && base?.anchorNode
        ? getParagraphCaret({ startContainer: base.anchorNode, startOffset: base.anchorOffset })
        : undefined;
    this.anchor = anchor ?? hit;
    this.focus = anchor ? hit : undefined;
    if (!hit || !this.anchor) return false;
    return this.setBaseAndExtent(this.anchor.node, this.anchor.offset, hit.node, hit.offset);
  }

  /** Extends a range across paragraph projections. @param x - Viewport x. @param y - Viewport y. @param captured - The gesture owns same-paragraph hits as well. @returns Whether native selection was stabilized. */
  public Move(x: number, y: number, captured = false): boolean {
    if (!this.anchor) return false;
    const focus = getBrowserWriterCaretFromPoint(this.geometry, x, y);
    // After crossing a frame, keep tracking on return so End cannot replay a stale cell.
    if (!focus || (!captured && !this.focus && this.anchor.paragraph === focus.paragraph))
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

/** Resolves inherited table axes once for hit testing and captured drag projection. @param table - Mounted table. @returns Physical row and column edge orientation. */
export function tableSelectionAxes(table: HTMLTableElement) {
  const style = table.ownerDocument.defaultView?.getComputedStyle(table);
  const mode = style?.writingMode || "horizontal-tb";
  const vertical = mode !== "horizontal-tb";
  return {
    vertical,
    selectionOnRight: vertical ? mode.endsWith("-rl") : style?.direction === "rtl",
  };
}

/** Reads the rendered writing mode, including inherited table and box directions. @param frame - Mounted text or table. @returns Effective writing mode. */
function writingMode(frame: Element): string {
  return frame.ownerDocument.defaultView?.getComputedStyle(frame).writingMode || "horizontal-tb";
}

/** Returns the caret's inline coordinate, including empty paragraphs. @param paragraph - Mounted text frame. @param offset - Fragment-relative index. @param vertical - Whether the inline axis is vertical. @param edge - Visual line owning a shared character offset. @returns Device position. */
function inlineCaret(
  paragraph: HTMLElement,
  offset: number,
  vertical: boolean,
  edge?: "start" | "end",
): number {
  // A format boundary can put the same offset in two different line boxes.
  const { node, offset: index } = getWriterTextCaretPoint(paragraph, offset, edge === "start");
  // SwCursorShell retains the painted insertion coordinate for UpDown.
  // An empty paragraph has no DOM text range to supply that coordinate.
  if (node === paragraph && !paragraph.textContent) {
    const caret = writerEmptyCaretRect(paragraph);
    return vertical ? caret.top : caret.left;
  }
  const range = paragraph.ownerDocument.createRange();
  range.setStart(node, index);
  range.collapse(true);
  const rect = writerTextCaretRect(range, edge !== "end");
  if (vertical)
    return (
      rect?.top ??
      paragraph.getBoundingClientRect()[writingMode(paragraph) === "sideways-lr" ? "bottom" : "top"]
    );
  return (
    rect?.left ?? paragraph.getBoundingClientRect()[paragraph.dir === "rtl" ? "right" : "left"]
  );
}

/** Measures the inline distance from the master frame print edge to the first non-space caret. @param frame - Rendered paragraph. @param offset - UTF-16 end of the prefix. @returns Writer twips. */
export function writerLeadingTabWidth(frame: HTMLElement, offset: number): number {
  const bounds = frame.getBoundingClientRect();
  if (!bounds.width || !bounds.height) return 0;
  const mode = writingMode(frame),
    vertical = mode !== "horizontal-tb";
  const rtl = frame.ownerDocument.defaultView?.getComputedStyle(frame).direction === "rtl";
  const reverse = vertical ? rtl !== (mode === "sideways-lr") : rtl;
  const edge = vertical
    ? reverse
      ? bounds.bottom
      : bounds.top
    : reverse
      ? bounds.right
      : bounds.left;
  const caret = inlineCaret(frame, offset, vertical);
  return Math.round((reverse ? edge - caret : caret - edge) * 15);
}

/** Walks visible frames of the current body, fly or page story without visiting repeated table headings. @param source - Current frame. @param down - Forward travel. @yields Adjacent text frames in reading order. */
function* adjacentTextFrames(source: HTMLElement, down: boolean): Generator<HTMLElement> {
  const host = source.closest("[data-writer-editing-host]");
  if (!host) return;
  const story = "[data-writer-page-story], [data-writer-fly-frame], [data-writer-editing-host]";
  const scope = source.closest(story);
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
    if (frame.closest(story) !== scope) continue;
    // A page break can expose a covered box at the top of a follow table.
    // Its layout span paints the border but adds no editable text position.
    if (!frame.closest('[data-writer-repeated-headline="true"], [data-writer-covered-cell]'))
      yield frame;
  }
}

/** Resolves a model node in the current follow table when its headline is repeated. @param source - Active text frame. @param index - Destination node. @returns Physical copy if available. */
function headlineCopy(source: HTMLElement, index: string | undefined): HTMLElement | undefined {
  if (!index || !source.closest('[data-writer-repeated-headline="true"]')) return;
  const table = source.closest("[data-writer-table-node]");
  return (
    table?.querySelector<HTMLElement>(
      `[data-writer-repeated-headline="true"] [data-writer-paragraph-id][data-writer-node-index="${index}"]`,
    ) ?? undefined
  );
}

/** Follows document order for character, word and paragraph movement, preserving the physical headline where possible. @param source - Active text frame. @param forward - Document direction. @yields Adjacent text frames. */
function* logicalTextFrames(source: HTMLElement, forward: boolean): Generator<HTMLElement> {
  if (!source.closest('[data-writer-repeated-headline="true"]')) {
    yield* adjacentTextFrames(source, forward);
    return;
  }
  // SwCursor::LeftRight walks nodes. UpdateCursor then resolves the nearest layout copy.
  const original = source
    .closest("[data-writer-editing-host]")
    ?.querySelector<HTMLElement>(
      `[data-writer-paragraph-id][data-writer-node-index="${source.dataset.writerNodeIndex}"]`,
    );
  for (const frame of adjacentTextFrames(original ?? source, forward)) {
    yield headlineCopy(source, frame.dataset.writerNodeIndex) ?? frame;
  }
}

/** Finds a whole-table selection boundary in the current story, skipping adjacent tables and their follow frames. @param source - Current paragraph. @param forward - Movement direction. @returns First body position beyond the tables, if reachable. */
export function writerTableSelectionBoundary(
  source: HTMLElement,
  forward: boolean,
): WriterCursorPosition | undefined {
  for (const frame of adjacentTextFrames(source, forward)) {
    if (
      frame.dataset.writerParagraphId === source.dataset.writerParagraphId ||
      frame.closest("[data-writer-table-node]")
    )
      continue;
    const caret = getWriterTextCaretPoint(frame, forward ? 0 : Number.MAX_SAFE_INTEGER);
    return getWriterDomPosition(caret.node, caret.offset);
  }
  return;
}

/** Moves through paragraphs and then through boxes covering the same inline coordinate, including row spans and follow frames. @param source - Current text frame. @param down - Travel direction. @param x - Device coordinate within the viewport, omitted for logical order. @param selecting - Whether a box selection spans multiple cells. @returns Next text frame, if present. */
function adjacentFrame(
  source: HTMLElement,
  down: boolean,
  x: number | undefined,
  selecting = false,
): HTMLElement | undefined {
  const cell = source.closest("[data-writer-table-box]");
  const table = source.closest<HTMLElement>("[data-writer-table-node]");
  // lcl_UpDown keeps one coordinate system throughout the frame walk.
  // A rotated cell in a horizontal grid still moves between physical rows.
  const gridMode = writingMode(table ?? source);
  const vertical = gridMode !== "horizontal-tb";
  const low = vertical ? "top" : "left",
    high = vertical ? "bottom" : "right";
  // SwRectFnSet::GetLeft maps to the bottom edge for bottom-to-top text.
  // Box selections take their direction from the table instead of its text.
  const origin =
    vertical && (selecting ? gridMode : writingMode(source)) === "sideways-lr" ? "bottom" : low;
  const bounds = cell?.getBoundingClientRect();
  const middle =
    bounds && table && !table.parentElement?.closest("[data-writer-table-box]")
      ? (bounds[low] + bounds[high]) / 2 - table.getBoundingClientRect()[origin]
      : undefined;
  let target: number | undefined;
  let previousTable: HTMLElement | undefined;
  let previousLeft: number | undefined;
  for (const frame of adjacentTextFrames(source, down)) {
    const owner = frame.closest<HTMLElement>("[data-writer-table-node]");
    if (!owner) return cell || x !== undefined ? frame : undefined;
    if (x === undefined) return frame;
    // lcl_UpDown follows the content chain across table boundaries. A nested
    // frame uses the real inline coordinate rather than its parent box centre.
    const nested = owner.parentElement?.closest("[data-writer-table-box]");
    if (selecting && cell?.contains(frame)) continue;
    const box = frame.closest("[data-writer-table-box]");
    if (box === cell) return frame;
    if (!box) continue;
    const rect = box.getBoundingClientRect();
    // lcl_UpDown clamps once in the first candidate table. Later outer
    // tables translate the hit without pulling it into a narrower row.
    if (target === undefined || owner !== previousTable) {
      const bounds = owner.getBoundingClientRect();
      if (target === undefined) {
        target = nested
          ? x
          : Math.max(
              bounds[low] + 1,
              Math.min(bounds[high] - 1, middle === undefined ? x : bounds[origin] + middle),
            );
      } else if (!nested && previousLeft !== undefined) {
        // Later transitions in lcl_UpDown use SwRect::Left directly.
        target += bounds.left - previousLeft;
      }
      previousTable = owner;
      previousLeft = nested ? undefined : bounds.left;
    }
    if (rect[low] <= target && target < rect[high]) return frame;
  }
}

/** Distinguishes a soft wrap from a forced line break at the same UTF16 position. @param frame - Text fragment. @param offset - Model offset. @returns Whether the preceding line can own this caret. */
function softBoundary(frame: HTMLElement, offset: number): boolean {
  const local = offset - Number(frame.dataset.writerFragmentStart ?? 0);
  if (local <= 0) return false;
  const caret = getWriterTextCaretPoint(frame, local);
  return !(caret.node instanceof Text && caret.node.data[caret.offset - 1] === "\n");
}

/** Resolves the last paragraph in this displayed box without crossing into a repeated heading. @param source - Active paragraph. @returns Last text frame. */
function lastBoxFrame(source: HTMLElement): HTMLElement {
  const frames = source
    .closest("[data-writer-table-box]")
    ?.querySelectorAll<HTMLElement>("[data-writer-paragraph-id]");
  return frames?.[frames.length - 1] ?? source;
}

/** Reads the SwTextFrame origin before paragraph indents and list labels.
 * @param paragraph - Mounted text portion of the frame.
 * @param vertical - Whether text advances on the vertical axis.
 * @returns Frame origin in viewport pixels.
 */
function writerFrameOrigin(paragraph: HTMLElement, vertical: boolean): number {
  const frame = paragraph.closest("[data-writer-text-frame]") ?? paragraph;
  return frame.getBoundingClientRect()[vertical ? "top" : "left"];
}

/** Resolves one vertical arrow through the measured lines of the current and adjacent frame. @param source - Mounted text frame. @param point - Current Writer endpoint. @param down - Travel direction. @param retainedX - Previous inline coordinate in the same run. @param selecting - Whether the table cursor is active. @param sameBox - Whether both endpoints are in one box. @returns Device target and native endpoint, or no move at the document edge. */
function verticalTarget(
  source: HTMLElement,
  point: WriterCursorPosition,
  down: boolean,
  retainedX?: number,
  selecting = false,
  sameBox = false,
) {
  const vertical = writingMode(source) !== "horizontal-tb";
  const origin = writerFrameOrigin(source, vertical);
  const lines = measureWriterCursorTextLines(source);
  let index = lines.length - 1;
  while (index > 0 && (lines[index]?.start ?? 0) > point.offset) index--;
  // SwTextCursor::CharCursorToLine keeps End on the preceding nonempty line.
  const current = lines[index],
    previous = lines[index - 1];
  const trailing =
    SwTextCursor.IsRightMargin() &&
    current?.start === point.offset &&
    current.end > current.start &&
    previous !== undefined &&
    previous.end > previous.start &&
    softBoundary(source, point.offset);
  if (trailing) index--;
  // lcl_UpDown chooses the cell using GetCharRect. SwCursor::UpDown
  // then projects the retained offset onto the destination text line.
  const label = point.inFrontOfLabel
    ? source.previousElementSibling
        ?.querySelector("[data-writer-label-caret]")
        ?.getBoundingClientRect()
    : undefined;
  const caretInline =
    label?.[vertical ? "top" : "left"] ??
    inlineCaret(
      source,
      point.offset - Number(source.dataset.writerFragmentStart ?? 0),
      vertical,
      trailing ? "end" : current?.start === point.offset ? "start" : undefined,
    );
  const x = retainedX ?? caretInline - origin;
  // SwTextFrame::UnitUp_ still visits lines inside a single selected box.
  // UnitDown starts from the last content of that box (SwCursor::UpDown).
  const skipBox = selecting && (down || !sameBox);
  let line = skipBox ? undefined : lines[index + (down ? 1 : -1)];
  // SwCursor::UpDown moves a single-box cursor to the end of its last
  // paragraph before UnitDown. A failed step at story end keeps that point.
  const start = sameBox && down ? lastBoxFrame(source) : source;
  const inline =
    sameBox && down
      ? inlineCaret(start, Number.MAX_SAFE_INTEGER, writingMode(start) !== "horizontal-tb")
      : caretInline;
  const frame = line ? source : adjacentFrame(start, down, inline, skipBox);
  // SwCursor::UpDown falls back to the paragraph boundary at document edges.
  if (!frame || (selecting && !line)) {
    const destination = frame ?? start;
    const edge = frame ? !down : down;
    const caret = getWriterTextCaretPoint(destination, edge ? Number.MAX_SAFE_INTEGER : 0);
    const position = getWriterDomPosition(caret.node, caret.offset);
    if (
      !position ||
      (!frame &&
        position.paragraphId === point.paragraphId &&
        position.offset === point.offset &&
        !point.inFrontOfLabel)
    )
      return;
    // SwCursorShell retains UpDownX on a successful boundary move and resets it on a second press.
    return { point: position, x };
  }
  const targetLines = frame === source ? lines : measureWriterCursorTextLines(frame);
  line ??= targetLines.at(down ? 0 : -1);
  const targetOrigin =
    frame === source ? origin : writerFrameOrigin(frame, writingMode(frame) !== "horizontal-tb");
  const destination = writerLineTarget(frame, line, targetOrigin + x);
  if (!destination) return;
  const target = { point: destination, x };
  if (
    line &&
    line.end > line.start &&
    target.point.offset === line.end &&
    (line !== targetLines.at(-1) || frame.dataset.writerHasFollow === "true") &&
    softBoundary(frame, line.end)
  )
    return { ...target, rightMargin: true };
  return target;
}

/** Resolves a viewport coordinate on a measured Writer line, including off-screen graphemes. @param frame - Painted paragraph fragment. @param line - Source line. @param inline - Absolute inline coordinate in CSS pixels. @returns Projected Writer point. */
export function writerLineTarget(
  frame: HTMLElement,
  line: ReturnType<typeof measureWriterCursorTextLines>[number] | undefined,
  inline: number,
) {
  const start = Number(frame.dataset.writerFragmentStart ?? 0);
  const targetVertical = writingMode(frame) !== "horizontal-tb";
  let offset = (line?.start ?? start) - start;
  if (line && line.end > line.start) {
    const range = frame.ownerDocument.createRange();
    const anchor = getWriterTextCaretPoint(frame, offset, true);
    const end = getWriterTextCaretPoint(frame, line.end - start);
    // SwTextCursor::GetModelPositionForViewPoint stops before a break
    // portion or the last space of a line that continues in another line or frame.
    const last = end.node instanceof Text ? end.node.data[end.offset - 1] : undefined;
    const continues =
      line.end < Number(frame.dataset.writerFragmentEnd) ||
      frame.dataset.writerHasFollow === "true";
    const skip = last === "\n" || (last === " " && continues);
    const limit = line.end - Number(skip);
    if (limit === line.start) return getWriterDomPosition(anchor.node, anchor.offset);
    range.setStart(anchor.node, anchor.offset);
    range.setEnd(end.node, end.offset - Number(skip));
    // Browser hit testing can enter the painted expansion.
    for (const field of frame.querySelectorAll<HTMLElement>("[data-writer-field]")) {
      if (!range.intersectsNode(field)) continue;
      const caret = fieldCaret(field, inline);
      if (caret?.paragraph === frame) return getWriterDomPosition(caret.node, caret.offset);
    }
    const rect = browserTextLineRect(
      range,
      anchor.node instanceof Text ? anchor.node.data[anchor.offset - 1] : undefined,
    );
    if (rect) {
      const hit = frame.ownerDocument.caretRangeFromPoint?.(
        targetVertical ? rect.left + rect.width / 2 : inline,
        targetVertical ? inline : rect.top + rect.height / 2,
      );
      if (hit && frame.contains(hit.startContainer)) {
        const position = getWriterDomPosition(hit.startContainer, hit.startOffset);
        if (position && position.offset >= line.start && position.offset <= limit) return position;
      }
    }
    // Outside the viewport the browser cannot hit-test. Compare actual grapheme boundaries.
    let distance = Infinity;
    const text = fragmentText(frame).slice(offset, limit - start);
    for (const part of graphemes.segment(text + " ")) {
      const candidate = line.start - start + part.index;
      const delta = Math.abs(
        inlineCaret(
          frame,
          candidate,
          targetVertical,
          candidate === line.end - start
            ? "end"
            : candidate === line.start - start
              ? "start"
              : undefined,
        ) - inline,
      );
      if (delta < distance) {
        distance = delta;
        offset = candidate;
      }
    }
  }
  const target = getWriterTextCaretPoint(frame, offset);
  return getWriterDomPosition(target.node, target.offset);
}

/** Extracts model text without counting field expansions or fly contents. @param source - Text fragment. @returns Writer text units. */
function fragmentText(source: HTMLElement): string {
  return Array.from(
    getWriterParagraphTextNodes(source),
    /** Preserves only the model text, excluding painted expansions. @param node - Text portion. @returns Native units. */
    (node) => node.data,
  ).join("");
}

/** Moves by one grapheme when vertical text or a selection requires logical movement. @param source - Current frame. @param point - Source node position. @param forward - Logical direction. @returns A grapheme boundary in the source node. */
function stepInlineText(source: HTMLElement, point: WriterCursorPosition, forward: boolean) {
  const start = Number(source.dataset.writerFragmentStart ?? 0);
  const text = fragmentText(source);
  const segment = graphemes.segment(text).containing(point.offset - start - (forward ? 0 : 1));
  if (!segment) return;
  const offset = start + segment.index + (forward ? segment.segment.length : 0);
  return { point: { ...point, offset }, x: undefined };
}

const graphemes = new Intl.Segmenter(undefined, { granularity: "grapheme" });

/** Selection and visible-text context for a word or paragraph command. */
interface ModifiedTravel {
  readonly extend: boolean;
  readonly text: (point: WriterCursorPosition) => string | undefined;
}

/** Finds a projected table boundary, retaining a repeated heading on the active page.
 * @param source - Current text frame.
 * @param index - Destination model node.
 * @param first - Choose the first fragment for a start position.
 * @returns Matching mounted frame.
 */
function tableNodeFrame(
  source: HTMLElement,
  index: number,
  first: boolean,
): HTMLElement | undefined {
  const frames = source
    .closest("[data-writer-editing-host]")
    ?.querySelectorAll<HTMLElement>(
      `[data-writer-paragraph-id][data-writer-node-index="${index}"]`,
    );
  const visible = Array.from(frames ?? []).filter(
    /** Skip repeated headline copies. @param item - Mounted frame. @returns Whether original. */ (
      item,
    ) => !item.closest('[data-writer-repeated-headline="true"]'),
  );
  return headlineCopy(source, String(index)) ?? (first ? visible[0] : visible.at(-1));
}

/** Projects a horizontal step through a vertical merge for character and word travel.
 * @param source - Current painted frame.
 * @param point - Visible cursor position.
 * @param forward - Logical direction.
 * @param cursor - Writer cursor resolving merged cells.
 * @param pendingOffset - Row of a skipped empty cell.
 * @returns Corrected frame and row, null at a blocked edge, or undefined for ordinary travel.
 */
function horizontalSpanFrame(
  source: HTMLElement,
  point: WriterCursorPosition,
  forward: boolean,
  cursor?: SwCursor,
  pendingOffset?: number,
) {
  if (!cursor || point.nodeIndex === undefined || !source.closest("[data-writer-table-box]"))
    return;
  const span = cursor.HorizontalSpanTarget(point.nodeIndex, forward, pendingOffset);
  if (!span) return span;
  const dest = tableNodeFrame(source, span.nodeIndex, forward);
  if (!dest) return null;
  return { frame: dest, rowSpanOffset: span.rowSpanOffset };
}

/** Resolves the visible paragraph while the shell cursor update may still be pending. @param point - Browser caret. @param cursor - Document cursor. @returns Text node if mounted. */
function travelNode(point: WriterCursorPosition, cursor?: SwCursor) {
  if (point.nodeIndex === undefined) return;
  return (
    cursor?.GetPoint().GetNode().GetDoc().GetNodes().at(point.nodeIndex)?.GetTextNode() ?? undefined
  );
}

/** Follows SwWrtShell word and paragraph commands in text order across table boxes and page fragments. @param frame - Current text projection. @param point - Current view offset. @param key - Logical key. @param travel - Selection mode and visible paragraph reader. @param cursor - Resolves horizontal steps across merged cells. @returns Destination or a consumed document edge. */
function modifiedTarget(
  frame: HTMLElement,
  point: WriterCursorPosition,
  key: string,
  travel: ModifiedTravel,
  cursor?: SwCursor,
) {
  const text = travel.text(point);
  if (text === undefined) return null;
  const word = key === "ArrowRight" || key === "ArrowLeft";
  const forward = word ? (key === "ArrowRight") !== (frame.dir === "rtl") : key === "ArrowDown";
  const edge = forward ? text.length : 0;
  const local = word
    ? writerWordStop(text, point.offset, forward, travelNode(point, cursor))
    : (!forward || travel.extend) && point.offset !== edge
      ? edge
      : undefined;
  if (local !== undefined)
    return { point: { ...point, inFrontOfLabel: false, offset: local }, x: undefined };
  if (!word && cursor && point.nodeIndex !== undefined) {
    const index = cursor.CoveredParagraphTarget(point.nodeIndex, forward);
    if (index === null) return null;
    if (index !== undefined) {
      const destination = tableNodeFrame(frame, index, true);
      if (!destination) return null;
      const caret = getWriterTextCaretPoint(destination, 0);
      const target = getWriterDomPosition(caret.node, caret.offset);
      return target ? { point: target, x: undefined } : null;
    }
  }
  // NxtWrd and PrvWrd skip empty text nodes, unlike GoCurrPara and GoNextPara.
  // PrvWrd_ stops at the preceding paragraph end only if the cursor
  // started at offset zero. After leading whitespace, keep looking for a word.
  const seekPrevious = word && !forward && point.offset > 0;
  let boundary: WriterCursorPosition | undefined = seekPrevious
    ? { ...point, offset: 0, inFrontOfLabel: false }
    : undefined;
  let rowSpanOffset: number | undefined;
  let frames = logicalTextFrames(frame, forward);
  const visited = new Set<string>();
  for (;;) {
    const current = boundary ?? point;
    const span = word
      ? horizontalSpanFrame(frame, current, forward, cursor, rowSpanOffset)
      : undefined;
    if (span === null) break;
    let adjacent = span?.frame;
    if (span) {
      rowSpanOffset = span.rowSpanOffset;
      frames = logicalTextFrames(span.frame, forward);
    } else {
      do {
        adjacent = frames.next().value;
      } while (adjacent && adjacent.dataset.writerParagraphId === current.paragraphId);
      if (!adjacent) break;
      if (
        rowSpanOffset !== undefined &&
        frame.closest("[data-writer-table-box]") !== adjacent.closest("[data-writer-table-box]")
      )
        rowSpanOffset = 0;
    }
    if (!adjacent) break;
    const caret = getWriterTextCaretPoint(adjacent, 0);
    const target = getWriterDomPosition(caret.node, caret.offset);
    if (!target) return null;
    const value = travel.text(target);
    if (value === undefined) return null;
    const previous = seekPrevious
      ? writerWordStop(value, value.length, false, travelNode(target, cursor))
      : undefined;
    if (word && (!value.length || (seekPrevious && previous === undefined))) {
      const id = target.paragraphId + ":" + (rowSpanOffset ?? 0);
      if (visited.has(id)) break;
      visited.add(id);
      frame = adjacent;
      boundary = { ...target, offset: 0 };
      continue;
    }
    let offset = 0;
    if (word) {
      if (forward) while (offset < value.length && wordSpace.test(value.charAt(offset))) offset++;
      else offset = previous ?? value.length;
    } else if (forward && travel.extend) offset = value.length;
    return { point: { ...target, offset }, x: undefined, rowSpanOffset };
  }
  // At a story edge keep the last paragraph boundary reached by the search.
  return boundary ? { point: boundary, x: undefined, rowSpanOffset } : null;
}

/** Maps physical arrow directions to the active writing mode for travel and resizing. @param source - Text frame. @param key - Physical key. @param selecting - Table selection. @returns Rotated arrow. */
export function writerTextArrow(source: HTMLElement, key: string, selecting: boolean): string {
  // SwEditWin::KeyInput rotates text arrows, but box selections follow the
  // table's writing mode even if individual cells use a different one.
  const table = source.closest("[data-writer-table-node]");
  const mode = writingMode(source);
  if ((selecting && table ? writingMode(table) : mode) !== "horizontal-tb") {
    const clockwise = mode === "sideways-lr";
    const rotation = clockwise
      ? {
          ArrowUp: "ArrowRight",
          ArrowRight: "ArrowDown",
          ArrowDown: "ArrowLeft",
          ArrowLeft: "ArrowUp",
        }
      : {
          ArrowUp: "ArrowLeft",
          ArrowLeft: "ArrowDown",
          ArrowDown: "ArrowRight",
          ArrowRight: "ArrowUp",
        };
    key = rotation[key as keyof typeof rotation] ?? key;
  }
  return key;
}

/** Resolves visual line travel and table boundaries, leaving ordinary character motion to the browser. @param source - Current paragraph. @param point - Native cursor. @param key - Physical arrow. @param retainedX - Inline coordinate from the preceding vertical move. @param selection - Which selection will extend or be released before the move. @param modified - Word and paragraph movement context. @param cursor - Native cursor for covered cells. @returns A destination, null at a consumed edge, or undefined for browser movement. */
export function writerArrowTarget(
  source: HTMLElement,
  point: WriterCursorPosition,
  key: string,
  retainedX: number | undefined,
  selection:
    false | "extendSingleBox" | "extendBoxes" | "releaseBoxes" | "releaseText" | "extendText",
  modified?: ModifiedTravel,
  cursor?: SwCursor,
) {
  const mode = writingMode(source);
  // SwEditWin maps the key before ShellMoveCursor releases the table cursor.
  const selecting = selection === "extendBoxes" || selection === "extendSingleBox";
  const releasing = selection === "releaseBoxes" || selection === "releaseText";
  key = writerTextArrow(source, key, selecting || selection === "releaseBoxes");
  if (modified) return modifiedTarget(source, point, key, modified, cursor);
  if (key === "ArrowUp" || key === "ArrowDown") {
    const target = verticalTarget(
      source,
      point,
      key === "ArrowDown",
      retainedX,
      selecting,
      selection === "extendSingleBox",
    );
    // Box travel has no retained inline offset but still uses the vertical
    // paragraph-edge fallback when IsSelOvr rejects a different table.
    return target ? { ...target, x: selecting ? undefined : target.x, lineTravel: true } : null;
  }
  if (key !== "ArrowLeft" && key !== "ArrowRight") return;
  const forward = (key === "ArrowRight") !== (source.dir === "rtl");
  if (selecting) return forward ? ("next" as const) : ("previous" as const);
  const edge = forward ? source.dataset.writerFragmentEnd : source.dataset.writerFragmentStart;
  // SwCursorShell::LeftRight treats the visible label as a separate stop
  // at offset zero. Extending a text selection must cross the paragraph edge.
  if (forward && point.inFrontOfLabel)
    return { point: { ...point, inFrontOfLabel: false }, x: undefined };
  if (
    !forward &&
    !point.inFrontOfLabel &&
    point.offset === 0 &&
    selection !== "extendText" &&
    point.nodeIndex !== undefined
  ) {
    const node = travelNode(point, cursor);
    if (node?.HasVisibleNumberingOrBullet())
      return { point: { ...point, inFrontOfLabel: true }, x: undefined };
  }
  if (point.offset !== Number(edge)) {
    if (mode !== "horizontal-tb" || releasing) return stepInlineText(source, point, forward);
    // SwTextFrame::GetFrameAtPos assigns the shared offset to the follow.
    // A native DOM step would leave the caret at the preceding page's end.
    if (forward && source.dataset.writerHasFollow) {
      const step = stepInlineText(source, point, true);
      if (step?.point.offset === Number(edge)) return step;
    }
    return;
  }
  // ShellMoveCursor clears the mark at the moving point before LeftRight.
  // Browser range collapse would instead stop at an ordered selection edge.
  const split = forward ? !!source.dataset.writerHasFollow : point.offset > 0;
  const repeated = source.closest('[data-writer-repeated-headline="true"]');
  const frame: HTMLElement | undefined =
    releasing || split || repeated
      ? logicalTextFrames(source, forward).next().value
      : adjacentFrame(source, forward, undefined);
  // A page boundary inside one paragraph consumes no model character.
  if (frame?.dataset.writerParagraphId === point.paragraphId)
    return stepInlineText(frame, point, forward);
  const span = horizontalSpanFrame(source, point, forward, cursor);
  if (span === null) return null;
  if (span) {
    const edgeCaret = getWriterTextCaretPoint(span.frame, forward ? 0 : Number.MAX_SAFE_INTEGER);
    const end = getWriterDomPosition(edgeCaret.node, edgeCaret.offset);
    return end ? { point: end, x: undefined, rowSpanOffset: span.rowSpanOffset } : null;
  }
  // SwCursor::LeftRight cannot leave the story. A browser step at an outer
  // table edge can place the caret on the table wrapper outside any text node.
  if (!frame)
    return source.closest("[data-writer-table-box]") || repeated || point.inFrontOfLabel
      ? null
      : undefined;
  const caret = getWriterTextCaretPoint(frame, forward ? 0 : Number.MAX_SAFE_INTEGER);
  const position = getWriterDomPosition(caret.node, caret.offset);
  if (position) return { point: position, x: undefined };
}

/** Resolves the four-click cycle from SwEditWin::MouseButtonDown against the entire visible paragraph.
 * @param text - Paragraph text across all fragments.
 * @param offset - Hit in UTF-16 view coordinates.
 * @param clicks - Consecutive primary clicks.
 * @param node - Source of language attributes for word and sentence selection.
 * @returns Selection endpoints in view coordinates.
 */
export function writerClickRange(
  text: string,
  offset: number,
  clicks: number,
  node?: SwTextNode,
): readonly [number, number] {
  const count = ((clicks - 1) % 4) + 1;
  if (count === 4) return [0, text.length];
  if (count === 1 || !text) return [offset, offset];
  if (count === 2) return writerWordRange(text, offset, node);
  return writerSentenceRange(text, offset, node);
}

/** Combines units as in SwWrtShell::ExtSelWrd and ExtSelLn, reversing the mark on backward drags.
 * @param origin - Whole unit under the initial press.
 * @param target - Whole unit under the moving pointer.
 * @returns Directional selection for the current drag.
 */
export function extendWriterClickSelection(
  origin: Required<WriterCursorSelection>,
  target: Required<WriterCursorSelection>,
): WriterCursorSelection {
  const backward =
    target.mark.nodeIndex === origin.mark.nodeIndex
      ? target.mark.offset < origin.mark.offset
      : (target.mark.nodeIndex ?? 0) < (origin.mark.nodeIndex ?? 0);
  return backward
    ? { mark: origin.point, point: target.mark }
    : { mark: origin.mark, point: target.point };
}
