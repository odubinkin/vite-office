/**
 * @fileoverview Adapts native browser selections to Writer model positions without claiming
 * ownership of LibreOffice `sw/source/uibase/wrtsh/select.cxx` model selection behavior.
 */

import { getWriterParagraphTextNodes } from "./writer-paragraph-text";
import type { WriterCursorSelection } from "./writer-selection-types";

/** Resolves a rendered editable paragraph from its stable Writer text-node identity. */
export type WriterParagraphElementResolver = (
  paragraphId: string,
  offset: number,
) => HTMLElement | undefined;

/** Replaceable browser selection surface used by the document editor. */
export interface BrowserWriterSelectionEnvironment {
  readonly document: Document;
  readonly getSelection: () => Selection | null;
}

/** Converts native browser selection state to and from canonical Writer positions. */
export class BrowserWriterSelectionMapper {
  /** Creates a mapper without capturing browser globals in React code. @param environment - Injected DOM surface. @param resolveParagraph - Mounted paragraph lookup. @returns Nothing. */
  public constructor(
    private readonly environment: BrowserWriterSelectionEnvironment,
    private readonly resolveParagraph: WriterParagraphElementResolver,
  ) {}

  /** Reads the current direction-preserving Writer selection. @returns Canonical coordinates or undefined outside the projection. */
  public Read(): WriterCursorSelection | undefined {
    return getWriterDomSelection(this.environment.getSelection());
  }

  /** Restores canonical selection into the single browser editing host. @param cursor - Writer cursor projection. @returns Whether restoration succeeded. */
  public Restore(cursor: WriterCursorSelection): boolean {
    const current = this.Read();
    if (
      current !== undefined &&
      current.point.paragraphId === cursor.point.paragraphId &&
      current.point.offset === cursor.point.offset &&
      (current.point.inFrontOfLabel === true) === (cursor.point.inFrontOfLabel === true) &&
      current.mark?.paragraphId === cursor.mark?.paragraphId &&
      current.mark?.offset === cursor.mark?.offset &&
      // A repeated heading shares its source coordinates with the original cell.
      (!current.point.inRepeatedHeadline ||
        this.resolveParagraph(cursor.point.paragraphId, cursor.point.offset)?.contains(
          this.environment.getSelection()?.focusNode ?? null,
        ))
    )
      return true;
    return restoreWriterDomSelection(
      cursor,
      this.resolveParagraph,
      this.environment.getSelection(),
    );
  }

  /** Displays extra SwPaM ranges using the CSS Custom Highlight API. @param selections - Additional canonical ranges. @returns Cleanup for the registered ranges. */
  public HighlightSelections(
    selections: readonly WriterCursorSelection[],
  ): (() => void) | undefined {
    const registry = globalThis.CSS?.highlights;
    if (registry === undefined || typeof Highlight === "undefined") return undefined;
    const key = "writer-additional-selection";
    const highlight = registry.get(key) ?? new Highlight();
    const ranges: Range[] = [];
    for (const { point, mark } of selections) {
      if (mark === undefined) continue;
      const start = this.resolveParagraph(point.paragraphId, point.offset);
      const end = this.resolveParagraph(mark.paragraphId, mark.offset);
      if (start === undefined || end === undefined) continue;
      const pointDom = getWriterTextCaretPoint(
        start,
        point.offset - Number(start.dataset.writerFragmentStart ?? 0),
      );
      const markDom = getWriterTextCaretPoint(
        end,
        mark.offset - Number(end.dataset.writerFragmentStart ?? 0),
      );
      const range = this.environment.document.createRange();
      range.setStart(pointDom.node, pointDom.offset);
      range.setEnd(markDom.node, markDom.offset);
      if (range.collapsed) {
        range.setStart(markDom.node, markDom.offset);
        range.setEnd(pointDom.node, pointDom.offset);
      }
      if (range.collapsed) continue;
      ranges.push(range);
      highlight.add(range);
    }
    if (ranges.length === 0) return undefined;
    registry.set(key, highlight);
    return /** Removes this editor's ranges only. @returns Nothing. */ () => {
      for (const range of ranges) highlight.delete(range);
      if (highlight.size === 0) registry.delete(key);
    };
  }

  /** Installs native point-and-mark endpoints owned by a browser geometry adapter. @param anchorNode - Fixed endpoint node. @param anchorOffset - Fixed endpoint offset. @param focusNode - Moving endpoint node. @param focusOffset - Moving endpoint offset. @returns Whether the browser exposes a selection surface. */
  public SetBaseAndExtent(
    anchorNode: Node,
    anchorOffset: number,
    focusNode: Node,
    focusOffset: number,
  ): boolean {
    const selection = this.environment.getSelection();
    if (selection === null) return false;
    selection.setBaseAndExtent(anchorNode, anchorOffset, focusNode, focusOffset);
    return true;
  }

  /** Subscribes to native selection changes. @param listener - Canonical selection consumer. @returns Cleanup callback. */
  public Subscribe(listener: (selection: WriterCursorSelection) => void): () => void {
    const synchronize =
      /** Converts and publishes one native selection change. @returns Nothing. */ (): void => {
        const selection = this.Read();
        if (selection !== undefined) listener(selection);
      };
    this.environment.document.addEventListener("selectionchange", synchronize);
    return /** Removes the native selection listener. @returns Nothing. */ () =>
      this.environment.document.removeEventListener("selectionchange", synchronize);
  }
}

/**
 * Converts one native browser selection to Writer point-and-mark coordinates.
 *
 * Selection.focus is Writer's moving point and Selection.anchor is its fixed mark, matching
 * SwPaM direction rather than flattening every range to ordered start/end offsets.
 *
 * @param selection - Current browser selection or null when unavailable.
 * @returns Direction-preserving Writer selection, or undefined outside mounted Writer paragraphs.
 */
export function getWriterDomSelection(
  selection: Selection | null,
): WriterCursorSelection | undefined {
  if (
    selection === null ||
    selection.rangeCount !== 1 ||
    !(selection.focusNode instanceof Node) ||
    !(selection.anchorNode instanceof Node)
  )
    return undefined;
  const point = getWriterDomPosition(selection.focusNode, selection.focusOffset);
  if (point === undefined) return undefined;
  if (selection.isCollapsed) return { point };
  const mark = getWriterDomPosition(selection.anchorNode, selection.anchorOffset);
  return mark === undefined ? undefined : { mark, point };
}

/**
 * Restores one shell-owned SwPaM projection into the native browser Selection.
 *
 * @param cursor - Canonical point-and-mark coordinates.
 * @param resolveParagraph - Mounted paragraph lookup owned by the view adapter.
 * @param browserSelection - Injected native selection surface.
 * @returns True when every endpoint was mounted and the native selection was restored.
 */
export function restoreWriterDomSelection(
  cursor: WriterCursorSelection,
  resolveParagraph: WriterParagraphElementResolver,
  browserSelection: Selection | null,
): boolean {
  const selection = browserSelection;
  /* istanbul ignore next -- Writer requires browser selection support to mount its editable body. */
  if (selection === null) return false;
  const pointParagraph = resolveParagraph(cursor.point.paragraphId, cursor.point.offset);
  const markParagraph =
    cursor.mark === undefined
      ? undefined
      : resolveParagraph(cursor.mark.paragraphId, cursor.mark.offset);
  if (pointParagraph === undefined || (cursor.mark !== undefined && markParagraph === undefined))
    return false;
  const marker =
    cursor.point.inFrontOfLabel === true && cursor.mark === undefined
      ? pointParagraph.parentElement?.querySelector<HTMLElement>("[data-writer-list-marker]")
      : undefined;
  if (
    cursor.point.inFrontOfLabel === true &&
    cursor.mark === undefined &&
    (marker == null || marker.dataset.writerListMarker !== cursor.point.paragraphId)
  )
    return false;
  const point =
    marker == null
      ? getWriterTextCaretPoint(
          pointParagraph,
          cursor.point.offset - Number(pointParagraph.dataset.writerFragmentStart ?? 0),
        )
      : {
          node: marker.parentNode as Node,
          offset: Array.from((marker.parentNode as Node).childNodes).indexOf(marker) + 1,
        };
  if (cursor.mark === undefined || markParagraph === undefined) {
    const editingHost = pointParagraph.closest("[data-writer-editing-host]");
    if (editingHost === null || editingHost !== pointParagraph.ownerDocument.activeElement)
      pointParagraph.focus({ preventScroll: true });
    selection.setBaseAndExtent(point.node, point.offset, point.node, point.offset);
    return true;
  }
  const mark = getWriterTextCaretPoint(
    markParagraph,
    cursor.mark.offset - Number(markParagraph.dataset.writerFragmentStart ?? 0),
  );
  selection.setBaseAndExtent(mark.node, mark.offset, point.node, point.offset);
  return true;
}

/**
 * Reads a collapsed browser selection as a UTF-16 offset relative to one editable Writer paragraph.
 *
 * @param paragraphElement - Editable paragraph that must contain the selection's caret endpoint.
 * @param selection - Current native selection.
 * @returns Caret offset for a collapsed in-paragraph selection, or undefined when the browser selection cannot be safely split.
 */
export function getWriterCollapsedCaretOffset(
  paragraphElement: HTMLElement,
  selection: Selection | null,
): number | undefined {
  if (selection === null || !selection.isCollapsed || selection.rangeCount !== 1) return undefined;
  const caretRange = selection.getRangeAt(0);
  if (!paragraphElement.contains(caretRange.startContainer)) return undefined;
  const nested = getWriterSelectionParagraph(caretRange.startContainer);
  if (nested && nested !== paragraphElement) return undefined;
  const range = paragraphElement.ownerDocument.createRange();
  range.selectNodeContents(paragraphElement);
  const offset = getWriterRangeOffset(
    paragraphElement,
    range,
    caretRange.startContainer,
    caretRange.startOffset,
  );
  return offset === undefined
    ? undefined
    : offset + Number(paragraphElement.dataset.writerFragmentStart ?? 0);
}

/**
 * Focuses one Writer paragraph and restores a bounded collapsed caret offset across its text-run body.
 *
 * @param paragraph - Rendered Writer paragraph that should receive browser focus.
 * @param offset - Requested UTF-16 caret offset, clamped to the currently rendered text length.
 * @param selection - Native selection surface to update.
 * @returns Nothing; selection is left unchanged when the browser cannot safely restore a text caret.
 */
export function restoreWriterCollapsedCaret(
  paragraph: HTMLElement,
  offset: number,
  selection: Selection | null,
): void {
  restoreWriterDomSelection(
    {
      point: { offset, paragraphId: paragraph.dataset.writerParagraphId as string },
    },
    /** Resolves the one supplied paragraph whose identity constructed the cursor above. @returns Supplied paragraph. */ () =>
      paragraph,
    selection,
  );
}

/**
 * Resolves one clamped paragraph-relative text offset to a browser Range boundary point.
 *
 * @param paragraph - Editable Writer paragraph whose descendant text nodes are inspected.
 * @param requestedOffset - Requested UTF-16 offset from the paragraph's visible-text start.
 * @param preferNext - At a shared offset, measure the start of the following text portion.
 * @returns A text-node position when visible text exists, otherwise the paragraph start.
 */
export function getWriterTextCaretPoint(
  paragraph: HTMLElement,
  requestedOffset: number,
  preferNext = false,
): Readonly<{ node: Node; offset: number }> {
  let remaining = Math.max(0, requestedOffset);
  let lastTextNode: Text | undefined;
  for (const textNode of getWriterParagraphTextNodes(paragraph)) {
    lastTextNode = textNode;
    if (remaining < textNode.length || (!preferNext && remaining === textNode.length)) {
      const field = textNode.parentElement?.closest("[data-writer-field]");
      if (field?.parentNode) {
        const index = Array.from(field.parentNode.childNodes).indexOf(field);
        return { node: field.parentNode, offset: index + Number(remaining > 0) };
      }
      return { node: textNode, offset: remaining };
    }
    remaining -= textNode.length;
  }
  if (lastTextNode !== undefined) return { node: lastTextNode, offset: lastTextNode.length };
  return { node: paragraph, offset: 0 };
}

/**
 * Resolves one non-empty native selection to bounded UTF-16 offsets inside a single Writer paragraph host.
 *
 * @param selection - Current browser selection or null when unavailable.
 * @returns Paragraph identity and range offsets, or undefined for collapsed, cross-paragraph, or non-Writer selections.
 */
export function getWriterSameParagraphSelection(
  selection: Selection | null,
): Readonly<{ end: number; paragraphId: string; start: number }> | undefined {
  const cursor = getWriterDomSelection(selection);
  if (
    cursor?.mark === undefined ||
    cursor.point.paragraphId !== cursor.mark.paragraphId ||
    cursor.point.offset === cursor.mark.offset
  )
    return undefined;
  return {
    end: Math.max(cursor.mark.offset, cursor.point.offset),
    paragraphId: cursor.point.paragraphId,
    start: Math.min(cursor.mark.offset, cursor.point.offset),
  };
}

/**
 * Resolves a collapsed native selection to one editable Writer paragraph caret.
 *
 * @param selection - Current browser selection or null when the browser exposes none.
 * @returns Stable Writer paragraph identity and UTF-16 caret offset, or undefined outside one editable Writer paragraph.
 */
export function getWriterCollapsedParagraphCaret(
  selection: Selection | null,
): Readonly<{ offset: number; paragraphId: string }> | undefined {
  const cursor = getWriterDomSelection(selection);
  return cursor?.mark === undefined ? cursor?.point : undefined;
}

/** Converts one native endpoint to a paragraph-relative Writer model position. @param node - Native endpoint node. @param offset - Native endpoint offset. @returns Writer position or undefined outside the editable body. */
export function getWriterDomPosition(
  node: Node,
  offset: number,
): WriterCursorSelection["point"] | undefined {
  const element = node instanceof HTMLElement ? node : node.parentElement,
    following = node.childNodes[offset],
    preceding = node.childNodes[offset - 1],
    marker =
      element?.closest<HTMLElement>("[data-writer-list-marker]") ??
      (following instanceof HTMLElement && following.hasAttribute("data-writer-list-marker")
        ? following
        : preceding instanceof HTMLElement && preceding.hasAttribute("data-writer-list-marker")
          ? preceding
          : undefined),
    paragraph =
      marker == null
        ? getWriterSelectionParagraph(node)
        : marker.nextElementSibling instanceof HTMLElement &&
            marker.nextElementSibling.dataset.writerParagraphId === marker.dataset.writerListMarker
          ? marker.nextElementSibling
          : undefined;
  if (paragraph === undefined) return undefined;
  const paragraphRange = paragraph.ownerDocument.createRange();
  paragraphRange.selectNodeContents(paragraph);
  const writerOffset =
    marker == null ? getWriterRangeOffset(paragraph, paragraphRange, node, offset) : 0;
  /* istanbul ignore next -- A live native Selection endpoint is a valid Range endpoint by construction. */
  return writerOffset === undefined
    ? undefined
    : {
        ...(marker == null ? {} : { inFrontOfLabel: true }),
        ...(paragraph.dataset.writerNodeIndex === undefined
          ? {}
          : { nodeIndex: Number(paragraph.dataset.writerNodeIndex) }),
        ...(paragraph.closest("[data-writer-table-box]") === null
          ? {}
          : {
              inRepeatedHeadline:
                paragraph.closest('[data-writer-repeated-headline="true"]') !== null,
            }),
        offset: writerOffset + Number(paragraph.dataset.writerFragmentStart ?? 0),
        paragraphId: paragraph.dataset.writerParagraphId as string,
      };
}

/** Finds the Writer editable paragraph enclosing one selection container. @param node - Browser text or element node from a selection endpoint. @returns Enclosing Writer paragraph, or undefined outside the editor. */
function getWriterSelectionParagraph(node: Node): HTMLElement | undefined {
  const element = node instanceof HTMLElement ? node : node.parentElement;
  /* istanbul ignore next -- Native Range endpoint nodes supplied here always expose a parent element. */
  return element?.closest<HTMLElement>("[data-writer-paragraph-id]") ?? undefined;
}

/** Converts one range endpoint to a UTF-16 offset from an editable paragraph start. @param paragraph - The paragraph that owns the measured text. @param paragraphRange - Complete editable paragraph range. @param node - Endpoint node contained by the paragraph. @param offset - Native endpoint offset. @returns UTF-16 offset, or undefined when the endpoint cannot be represented safely. */
function getWriterRangeOffset(
  paragraph: HTMLElement,
  paragraphRange: Range,
  node: Node,
  offset: number,
): number | undefined {
  try {
    const prefix = paragraphRange.cloneRange();
    prefix.setEnd(node, offset);
    if (!paragraph.querySelector("[data-writer-inline-fly-content], [data-writer-field-expansion]"))
      return prefix.toString().length;
    let length = 0;
    for (const text of getWriterParagraphTextNodes(paragraph)) {
      if (text === node) return length + offset;
      if (prefix.comparePoint(text, 0) > 0) break;
      length += text.length;
    }
    return length;
    /* istanbul ignore next -- Browser Range endpoint validation is defensive; selections returned by a live Range cannot otherwise be invalid here. */
  } catch {
    /* istanbul ignore next -- The fallback is only reachable if a browser violates the live Range endpoint contract. */
    return undefined;
  }
}
