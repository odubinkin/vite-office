/** @fileoverview Browser selection offsets for Calc's plain and editable cell input views. */
import type { KeyboardEvent as ReactKeyboardEvent } from "react";
import type { OpCode } from "../../../formula/inc/opcode";
import type { CalcInputAction } from "./ScInputWindow";
import type { CalcViewController } from "../controller/calc-view-controller";
import { ScInputMode } from "../../inc/global";
import type { ScInputTyping } from "../../source/ui/app/inputhdl";

/** VCL delivers standalone modifiers as ModKeyChange without moving the EditEngine caret. @param key - Browser key. @returns Whether this is a modifier change. */
export function isCalcInputModifier(key: string): boolean {
  return ["Shift", "Control", "Alt", "Meta", "AltGraph"].includes(key);
}

/** Reads the active browser selection as UTF-16 offsets in displayed text. @param editor - Actual in-cell editable region. @param directional - Retain original anchor and focus ordering. @returns Current selection or null when it is outside the editor. */
export function readSelection(
  editor: HTMLElement,
  directional = false,
): readonly [number, number] | null {
  if (editor instanceof HTMLInputElement || editor instanceof HTMLTextAreaElement) {
    const start = editor.selectionStart ?? 0,
      end = editor.selectionEnd ?? 0;
    return directional && editor.selectionDirection === "backward" ? [end, start] : [start, end];
  }
  const selection = editor.ownerDocument.getSelection();
  if (!selection?.rangeCount) return null;
  const range = selection.getRangeAt(0);
  if (!editor.contains(range.startContainer) || !editor.contains(range.endContainer)) return null;
  const before = editor.ownerDocument.createRange();
  before.selectNodeContents(editor);
  before.setEnd(range.startContainer, range.startOffset);
  const start = before.toString().length;
  const end = start + range.toString().length;
  return directional &&
    selection.anchorNode === range.endContainer &&
    selection.anchorOffset === range.endOffset
    ? [end, start]
    : [start, end];
}

/** Maps ordered UTF-16 offsets through the painted runs without touching browser focus. @param editor - Cell text surface. @param start - Lower offset. @param end - Upper offset. @returns The corresponding DOM range. */
function cellTextRange(editor: HTMLElement, start: number, end: number): Range {
  const doc = editor.ownerDocument;
  const range = doc.createRange();
  range.selectNodeContents(editor);
  const walker = doc.createTreeWalker(editor, NodeFilter.SHOW_TEXT);
  let offset = 0;
  let started = false;
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const length = node.textContent?.length ?? 0;
    if (!started && start <= offset + length) {
      range.setStart(node, Math.max(0, start - offset));
      started = true;
    }
    if (end <= offset + length) {
      range.setEnd(node, Math.max(0, end - offset));
      break;
    }
    offset += length;
  }
  if (!started) range.collapse(false);
  return range;
}

/** Follows ImpEditView::ShowCursor in the local edit area on both axes.
 * @param editor - Cell editor or formula-line mirror.
 * @param range - Ordered DOM endpoints.
 * @param anchor - Fixed UTF-16 position.
 * @param focus - Moving UTF-16 position.
 * @param mirror - Keep short mirrored highlights fully visible.
 * @returns Nothing.
 */
function revealCellSelection(
  editor: HTMLElement,
  range: Range,
  anchor: number,
  focus: number,
  mirror: boolean,
): void {
  const width = editor.clientWidth,
    height = editor.clientHeight;
  if (!width || !height || (editor.scrollWidth <= width && editor.scrollHeight <= height)) return;
  const visible = range.cloneRange();
  if (!visible.collapsed) {
    const span = mirror ? visible.getBoundingClientRect() : undefined;
    if (!span || span.width > width || span.height > height) visible.collapse(focus < anchor);
  }
  // A trailing LF has no text box on the empty line. Vertical carets
  // have width but no height, and can scroll in either direction.
  const placeholder =
    focus === editor.textContent?.length && editor.querySelector("br[data-edit-placeholder]");
  const rect = placeholder ? placeholder.getBoundingClientRect() : visible.getBoundingClientRect();
  if (!rect.width && !rect.height) return;
  const bounds = editor.getBoundingClientRect();
  const left = bounds.left + editor.clientLeft,
    top = bounds.top + editor.clientTop;
  // Return to the original view at the document start when the caret fits
  // there. Otherwise keep the actual offset (e.g. a mixed-direction run).
  if (
    focus === 0 &&
    rect.left + editor.scrollLeft >= left &&
    rect.right + editor.scrollLeft <= left + width
  )
    editor.scrollLeft = 0;
  else if (rect.left < left) editor.scrollLeft -= Math.ceil(left - rect.left);
  else if (rect.right > left + width) editor.scrollLeft += Math.ceil(rect.right - left - width);
  if (
    focus === 0 &&
    rect.top + editor.scrollTop >= top &&
    rect.bottom + editor.scrollTop <= top + height
  )
    editor.scrollTop = 0;
  else if (rect.top < top) editor.scrollTop -= Math.ceil(top - rect.top);
  else if (rect.bottom > top + height) editor.scrollTop += Math.ceil(rect.bottom - top - height);
}

/** Mirrors ScInputHandler::SyncViews in the active grid pane while the formula line owns input. @param editor - Painted cell draft. @param selection - Input anchor and focus. @returns Cleanup for this highlight. */
export function mirrorInputSelection(
  editor: HTMLElement,
  [anchor, focus]: readonly [number, number],
): (() => void) | undefined {
  const range = cellTextRange(editor, Math.min(anchor, focus), Math.max(anchor, focus));
  revealCellSelection(editor, range, anchor, focus, true);
  const registry = globalThis.CSS?.highlights;
  if (range.collapsed || !registry || typeof Highlight === "undefined") return;
  const key = "calc-input-selection";
  const highlight = registry.get(key) ?? new Highlight();
  highlight.add(range);
  registry.set(key, highlight);
  return () => {
    highlight.delete(range);
    if (!highlight.size) registry.delete(key);
  };
}

/** Restores a native edit selection on either browser input surface. @param editor - Active input element. @param selection - UTF-16 selection. @returns Nothing. */
export function setCellInputSelection(
  editor: HTMLElement,
  [anchor, focus]: readonly [number, number],
): void {
  const start = Math.min(anchor, focus),
    end = Math.max(anchor, focus);
  if (editor instanceof HTMLInputElement || editor instanceof HTMLTextAreaElement) {
    editor.setSelectionRange(start, end, anchor > focus ? "backward" : "forward");
    if (editor instanceof HTMLInputElement) revealPlainInput(editor, focus);
    return;
  }
  const doc = editor.ownerDocument;
  const selection = doc.getSelection();
  if (!selection) return;
  const range = cellTextRange(editor, start, end);
  selection.removeAllRanges();
  if (anchor > focus && !range.collapsed)
    selection.setBaseAndExtent(
      range.endContainer,
      range.endOffset,
      range.startContainer,
      range.startOffset,
    );
  else selection.addRange(range);

  revealCellSelection(editor, range, anchor, focus, false);
}

/** Maps the synthetic single click from ScGridWindow::MouseButtonUp to a UTF-16 offset after rendering the actual editor. @param editor - Focused edit view. @param x - Client X. @param y - Client Y. @returns Insertion point if the browser resolved a hit in this editor. */
export function cellEditOffsetAtPoint(
  editor: HTMLElement,
  x: number,
  y: number,
): number | undefined {
  const doc = editor.ownerDocument;
  const rect = editor.getBoundingClientRect();
  if (rect.width <= 2 || rect.height <= 2) return undefined;
  x = Math.min(rect.right - 1, Math.max(rect.left + 1, x));
  y = Math.min(rect.bottom - 1, Math.max(rect.top + 1, y));
  // Focus initially reveals the end of a long draft. Hit-test the opening line instead.
  editor.scrollLeft = 0;
  editor.scrollTop = 0;
  const hit = doc.caretPositionFromPoint?.(x, y);
  const range = hit ? undefined : doc.caretRangeFromPoint?.(x, y);
  const node = hit?.offsetNode ?? range?.startContainer;
  const offset = hit?.offset ?? range?.startOffset;
  if (!node || offset === undefined || !editor.contains(node)) return undefined;
  if (editor instanceof HTMLInputElement) return offset;
  const before = doc.createRange();
  before.selectNodeContents(editor);
  before.setEnd(node, offset);
  return before.toString().length;
}

/** Returns focus to a live Calc editor after a formatting control closes. @param root - Workbench root. @param top - Formula-line edit mode. @param selection - Last native editor selection. @returns Whether the editor was found. */
export function focusCellInput(
  root: HTMLElement | null,
  top: boolean,
  selection: readonly [number, number],
): boolean {
  const input = root?.querySelector<HTMLElement>(
    top ? '[aria-label="Input line"]' : '[aria-label^="Edit cell "]',
  );
  if (!input) return false;
  // Reapplying a DOM selection can end an active IME session.
  if (input.dataset.calcComposing) return true;
  input.focus({ preventScroll: true });
  setCellInputSelection(input, selection);
  // preventScroll also suppresses revealing the last wrapped line on Ctrl+Shift+F2.
  if (
    top &&
    input instanceof HTMLTextAreaElement &&
    selection[0] === input.value.length &&
    selection[1] === selection[0]
  )
    input.scrollTop = input.scrollHeight;
  return true;
}

/** Returns toolbar keyboard focus to the active input or worksheet. @param root - Workbench. @param mode - Current input mode. @param selection - Browser editor selection. @returns Nothing. */
export function focusCellFormattingTarget(
  root: HTMLElement | null,
  mode: ScInputMode,
  selection: readonly [number, number],
): void {
  if (
    mode === ScInputMode.SC_INPUT_NONE ||
    !focusCellInput(root, mode === ScInputMode.SC_INPUT_TOP, selection)
  )
    root?.querySelector<HTMLElement>('[role="grid"]')?.focus();
}

/** Maps editing keys to the optional native callback argument. @param event - Browser input event. @returns Typing classification when present. */
export function GetInputTyping(event: InputEvent): [] | [ScInputTyping] {
  if (event.isComposing) return [];
  if (event.inputType === "deleteContentBackward") return ["backspace"];
  return event.inputType === "insertText" ? [true] : [];
}

/** Reproduces text metrics for controls without DOM ranges. @param editor - Input line or plain cell. @returns Detached measurement surface. */
function inputMirror(editor: HTMLTextAreaElement | HTMLInputElement): HTMLDivElement {
  const doc = editor.ownerDocument;
  const style = getComputedStyle(editor);
  const mirror = doc.createElement("div");

  Object.assign(mirror.style, {
    position: "fixed",
    left: "0",
    top: "0",
    visibility: "hidden",
    pointerEvents: "none",
    boxSizing: "border-box",
    width: editor.clientWidth + "px",
    padding: style.padding,
    font: style.font,
    lineHeight: style.lineHeight,
    letterSpacing: style.letterSpacing,
    whiteSpace: style.whiteSpace,
    overflowWrap: style.overflowWrap,
    wordBreak: style.wordBreak,
    tabSize: style.tabSize,
    direction: style.direction,
  });
  return mirror;
}

/** Reveals the moving endpoint when preventScroll or a keyboard command bypasses native scrolling.
 * @param editor - Single-line cell input.
 * @param focus - Active UTF-16 offset.
 * @returns Nothing.
 */
function revealPlainInput(editor: HTMLInputElement, focus: number): void {
  if (
    !editor.clientWidth ||
    editor.scrollWidth <= editor.clientWidth ||
    editor.dataset.calcComposing
  )
    return;
  if (focus === 0 || focus === editor.value.length) {
    const rtl = getComputedStyle(editor).direction === "rtl";
    editor.scrollLeft = focus === 0 ? 0 : rtl ? -editor.scrollWidth : editor.scrollWidth;
    return;
  }
  const mirror = inputMirror(editor);
  mirror.style.whiteSpace = "pre";
  mirror.style.overflow = "hidden";
  mirror.textContent = editor.value;
  editor.ownerDocument.body.append(mirror);
  try {
    mirror.scrollLeft = editor.scrollLeft;
    revealCellSelection(mirror, cellTextRange(mirror, focus, focus), focus, focus, false);
    editor.scrollLeft = mirror.scrollLeft;
  } finally {
    mirror.remove();
  }
}

const travel = new WeakMap<HTMLElement, { focus: number; text: string; x: number }>();

/** Finds visual line boundaries and keeps EditView travel X across short and empty lines.
 * @param editor - Current edit view.
 * @param text - Displayed draft.
 * @param focus - Moving endpoint.
 * @param key - Visual line command.
 * @returns Destination or null if layout is unavailable.
 */
function visualLineTarget(
  editor: HTMLElement,
  text: string,
  focus: number,
  key: "ArrowUp" | "ArrowDown" | "Home" | "End" | "PageUp" | "PageDown",
): number | null {
  const mirror = editor instanceof HTMLTextAreaElement ? inputMirror(editor) : null;
  if (mirror) {
    mirror.textContent = text + "\u200b";
    editor.ownerDocument.body.append(mirror);
  }
  const surface = mirror ?? editor;
  try {
    const vertical = editor.style.writingMode === "vertical-rl";
    const inline = vertical ? "top" : "left";
    const origin =
      surface.getBoundingClientRect()[inline] - (vertical ? surface.scrollTop : surface.scrollLeft);
    /** Uses downstream affinity at soft breaks. @param index - Display offset. @returns Caret geometry. */
    function rect(index: number): DOMRect | undefined {
      if (!mirror && index === text.length && text.endsWith("\n"))
        return editor.querySelector("br[data-edit-placeholder]")?.getBoundingClientRect();
      const boxes = cellTextRange(surface, index, index).getClientRects?.();
      return boxes?.[boxes.length - 1];
    }
    // A collapsed range has zero height in vertical writing and zero width otherwise.
    const current = rect(focus);
    if (!current || !(vertical ? current.width : current.height)) return null;
    if (key === "PageUp" || key === "PageDown") {
      // ImpEditEngine::PageUp/PageDown hit-tests 90% of the visible edit area
      // from the leading/trailing caret edge, preserving the inline position.
      const style = getComputedStyle(editor);
      const extent = vertical
        ? editor.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight)
        : editor.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
      if (!(extent > 0)) return null;
      const up = key === "PageUp";
      const leading = vertical ? -current.right : current.top;
      const trailing = vertical ? -current.left : current.bottom;
      const point = up ? leading - 0.9 * extent : trailing + 0.9 * extent;
      let low = 0;
      let high = text.length;
      // Clamp overshoots to an outer line, then find the nearest grapheme on it.
      while (low < high) {
        const mid = Math.floor((low + high) / 2);
        const box = rect(mid);
        if (!box || !(vertical ? box.width : box.height)) return null;
        if ((vertical ? -box.left : box.bottom) <= point) low = mid + 1;
        else high = mid;
      }
      const target = rect(low);
      if (!target || !(vertical ? target.width : target.height)) return null;
      if (
        vertical
          ? target.left < current.right && target.right > current.left
          : target.top < current.bottom && target.bottom > current.top
      )
        return focus;
      const clusters = new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(text);
      let best = focus;
      let distance = Infinity;
      for (const direction of [-1, 1]) {
        for (let pos = low; ;) {
          const box = rect(pos);
          if (
            !box ||
            !(vertical ? box.width : box.height) ||
            (vertical
              ? box.right <= target.left || box.left >= target.right
              : box.bottom <= target.top || box.top >= target.bottom)
          )
            break;
          const delta = Math.abs(vertical ? box.top - current.top : box.left - current.left);
          if (delta < distance) {
            best = pos;
            distance = delta;
            if (delta === 0) return best;
          }
          const cluster = clusters.containing(direction < 0 ? pos - 1 : pos);
          if (!cluster) break;
          pos = direction < 0 ? cluster.index : cluster.index + cluster.segment.length;
        }
      }
      return best;
    }
    if (key === "Home" || key === "End") {
      // All text in the formula bar uses the same line height. Locate the first
      // offset on this or the next line without scanning a long draft.
      const end = key === "End";
      const limit = end ? text.indexOf("\n", focus) : focus;
      let high = limit < 0 ? text.length : limit;
      let low = end ? focus : focus ? text.lastIndexOf("\n", focus - 1) + 1 : 0;
      while (low < high) {
        const mid = Math.floor((low + high) / 2);
        const box = rect(mid);
        if (!box?.height) return null;
        if (end ? box.top < current.bottom : box.bottom <= current.top) low = mid + 1;
        else high = mid;
      }
      return end && low < text.length && text[low] !== "\n" && text[low - 1] === " "
        ? low - 1
        : low;
    }
    const up = key === "ArrowUp";
    const low = vertical ? "left" : "top";
    const high = vertical ? "right" : "bottom";
    const last = travel.get(editor);
    if (!last) {
      /** An independent edit or pointer action starts a new vertical run. @returns Nothing. */
      const reset = () => {
        travel.delete(editor);
        for (const name of ["pointerdown", "blur", "input", "keydown"])
          editor.removeEventListener(name, resetIfNeeded);
      };
      const lineKeys = vertical ? ["ArrowLeft", "ArrowRight"] : ["ArrowUp", "ArrowDown"];
      /** Retains the remembered column only for consecutive arrows. @param event - Native editor event. @returns Nothing. */
      function resetIfNeeded(event: Event): void {
        if (
          event instanceof KeyboardEvent &&
          (isCalcInputModifier(event.key) || lineKeys.includes(event.key))
        )
          return;
        reset();
      }
      for (const name of ["pointerdown", "blur", "input", "keydown"])
        editor.addEventListener(name, resetIfNeeded);
    }
    const x = last?.focus === focus && last.text === text ? last.x : current[inline] - origin;
    let target: DOMRect | undefined;
    let best = focus;
    let distance = Infinity;
    const clusters = new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(text);
    // An unwrapped cell can contain thousands of characters before its first break.
    const unwrapped = !mirror && editor.style.whiteSpace !== "pre-wrap";
    const edge = up
      ? focus
        ? text.lastIndexOf("\n", focus - 1) + 1
        : 0
      : text.indexOf("\n", focus);
    const start = unwrapped ? (edge < 0 ? text.length : edge) : focus;
    for (let pos = start; up ? pos > 0 : pos < text.length;) {
      const cluster = clusters.containing(up ? pos - 1 : pos);
      if (!cluster) break;
      pos = up ? cluster.index : cluster.index + cluster.segment.length;
      const box = rect(pos);
      if (!box || box[high] <= box[low]) continue;
      if (box[high] > current[low] && box[low] < current[high]) continue;
      target ??= box;
      if (box[high] <= target[low] || box[low] >= target[high]) break;
      const delta = Math.abs(box[inline] - origin - x);
      if (delta < distance) {
        best = pos;
        distance = delta;
        if (delta === 0) break;
      }
    }
    travel.set(editor, { focus: best, text, x });
    return best;
  } finally {
    mirror?.remove();
  }
}

/** Reveals a programmatically moved input-line caret without scrolling the sheet.
 * @param editor - Formula bar textarea.
 * @param focus - Moving UTF-16 endpoint.
 * @returns Nothing.
 */
function revealInputLine(editor: HTMLTextAreaElement, focus: number): void {
  if (!editor.clientHeight || editor.scrollHeight <= editor.clientHeight) return;
  if (focus === 0 || focus === editor.value.length) {
    editor.scrollTop = focus ? editor.scrollHeight : 0;
    return;
  }
  const doc = editor.ownerDocument;
  const mirror = inputMirror(editor);
  const marker = doc.createElement("span");
  marker.textContent = "\u200b";
  mirror.append(editor.value.slice(0, focus), marker, editor.value.slice(focus));
  doc.body.append(mirror);
  try {
    const lineHeight = parseFloat(mirror.style.lineHeight);
    const top = marker.offsetTop - Math.max(0, (lineHeight - marker.offsetHeight) / 2);
    const bottom = top + lineHeight;
    if (top < editor.scrollTop) editor.scrollTop = Math.floor(top);
    else if (bottom > editor.scrollTop + editor.clientHeight)
      editor.scrollTop = Math.ceil(bottom - editor.clientHeight);
  } finally {
    mirror.remove();
  }
}

/** Routes modified inline arrows and deletion through the active Calc EditEngine. @param controller - Draft owner. @param event - Editor key. @returns Whether the key was consumed. */
export function handleCellWordKey(
  controller: CalcViewController,
  event: ReactKeyboardEvent<HTMLElement>,
): boolean {
  if (
    !event.ctrlKey ||
    event.altKey ||
    event.metaKey ||
    controller.mode === ScInputMode.SC_INPUT_NONE
  )
    return false;
  const editor = event.currentTarget;
  const key = event.key;
  const vertical = editor.style.writingMode === "vertical-rl";
  const deleting = key === "Backspace" || key === "Delete";
  const whole = key === "Home" || key === "End" || key === "PageUp" || key === "PageDown";
  if (
    !deleting &&
    !whole &&
    !(vertical
      ? key === "ArrowUp" || key === "ArrowDown"
      : key === "ArrowLeft" || key === "ArrowRight")
  )
    return false;
  const selection = readSelection(editor, true);
  if (!selection) return false;
  const [anchor, focus] = selection;
  const text = controller.inputText;
  event.preventDefault();
  let next = anchor;
  if (whole) next = key === "Home" || key === "PageUp" ? 0 : text.length;
  else if (!deleting || anchor === focus) {
    const forward = deleting
      ? key === "Delete"
      : vertical
        ? key === "ArrowDown"
        : (key === "ArrowRight") !==
          (editor.ownerDocument.defaultView?.getComputedStyle(editor).direction === "rtl");
    const engine = controller.inputHandler.EnsureEditEngine(
      controller.shell.GetDocument(),
      controller.Position(),
      text,
    );
    next = engine.WordTarget(
      focus,
      forward,
      deleting ? (event.shiftKey ? "paragraph" : "delete") : "move",
    );
  }
  if (deleting) {
    // RestOfWord connects paragraphs without deleting content on either side.
    const join = anchor === focus && !event.shiftKey && next > focus && text[next - 1] === "\n";
    const start = join ? next - 1 : Math.min(next, focus),
      end = Math.max(next, focus);
    if (start !== end)
      controller.ChangeInput(text.slice(0, start) + text.slice(end), [start, start]);
  } else {
    const fixed = event.shiftKey ? anchor : next;
    setCellInputSelection(editor, [fixed, next]);
    if (editor instanceof HTMLTextAreaElement) revealInputLine(editor, next);
    controller.SetInputSelection(fixed, next);
  }
  return true;
}

/** Applies EditEngine line and document boundaries to the in-cell view. @param controller - Active Calc editor. @param event - Browser key. @returns Whether the key was handled. */
export function handleCellLineBoundary(
  controller: CalcViewController,
  event: ReactKeyboardEvent<HTMLElement>,
): boolean {
  const key = event.key;
  const arrow = key === "ArrowUp" || key === "ArrowDown";
  const page = key === "PageUp" || key === "PageDown";
  const horizontal = key === "ArrowLeft" || key === "ArrowRight";

  if (
    event.altKey ||
    (controller.mode !== ScInputMode.SC_INPUT_TABLE && controller.mode !== ScInputMode.SC_INPUT_TOP)
  )
    return false;
  const vertical = event.currentTarget.style.writingMode === "vertical-rl";
  const across = vertical && horizontal;
  if (horizontal && !vertical) {
    // MoveCursor steps from EditSelection::Max() before dropping the anchor.
    // Give the browser that endpoint for its native grapheme and bidi step.
    if (!event.shiftKey && !event.ctrlKey && !event.metaKey) {
      const range = readSelection(event.currentTarget, true);
      if (range && range[0] !== range[1])
        setCellInputSelection(event.currentTarget, [range[1], range[1]]);
    }
    return false;
  }
  if (!across && !arrow && !page && key !== "Home" && key !== "End") return false;
  const selection = readSelection(event.currentTarget, true);
  if (!selection) return false;
  const [anchor, focus] = selection;
  const text = controller.inputText;
  const whole = event.ctrlKey || event.metaKey;
  const wrapped = event.currentTarget.style.whiteSpace === "pre-wrap";
  let next = focus;
  const visualBoundary = wrapped && !whole && (key === "Home" || key === "End");
  if (vertical && arrow) {
    const native = event.currentTarget.ownerDocument.getSelection();
    if (!native?.modify) return false;
    if (!event.shiftKey && !whole && anchor !== focus)
      native.collapse(native.focusNode, native.focusOffset);
    native.modify(
      event.shiftKey ? "extend" : "move",
      key === "ArrowDown" ? "forward" : "backward",
      whole ? "word" : "character",
    );
    next = readSelection(event.currentTarget, true)?.[1] ?? focus;
  } else if (
    across ||
    arrow ||
    page ||
    ((key === "Home" || key === "End") && event.currentTarget instanceof HTMLTextAreaElement)
  ) {
    if (event.metaKey) return false;
    if (!(event.currentTarget instanceof HTMLInputElement)) {
      // VCL maps right to the preceding line in top-to-bottom, right-to-left writing.
      const logical = key === "ArrowRight" ? "ArrowUp" : key === "ArrowLeft" ? "ArrowDown" : key;
      const destination = visualLineTarget(event.currentTarget, text, focus, logical);
      if (destination === null) return false;
      next = destination;
    }
  } else if (visualBoundary) {
    const native = event.currentTarget.ownerDocument.getSelection();
    if (!native?.modify) return false;
    native.modify("extend", key === "Home" ? "backward" : "forward", "lineboundary");
    next = readSelection(event.currentTarget, true)?.[1] ?? focus;
    // CursorEndOfLine stops before a space at a soft wrap, but keeps
    // trailing spaces at a paragraph or document boundary.
    if (key === "End" && next < text.length && text[next] !== "\n" && text[next - 1] === " ")
      next--;
  } else if (key === "Home") next = whole || !focus ? 0 : text.lastIndexOf("\n", focus - 1) + 1;
  else if (key === "End") {
    const end = whole ? -1 : text.indexOf("\n", focus);
    next = end < 0 ? text.length : end;
  }
  event.preventDefault();
  const fixed = event.shiftKey ? anchor : next;
  if (visualBoundary || fixed !== anchor || next !== focus) {
    setCellInputSelection(event.currentTarget, [fixed, next]);
    if (event.currentTarget instanceof HTMLTextAreaElement)
      revealInputLine(event.currentTarget, next);
    controller.SetInputSelection(fixed, next);
  }
  return true;
}

/** Inserts a native edit paragraph for the modifier combination selected by the active view. @param controller - Calc edit owner. @param event - Browser editor key. @returns Whether it inserted a paragraph. */
export function InsertCalcInputParagraph(
  controller: CalcViewController,
  event: ReactKeyboardEvent<HTMLElement>,
): boolean {
  if (event.key !== "Enter") return false;
  const control = event.ctrlKey || event.metaKey;
  const insert =
    controller.mode === ScInputMode.SC_INPUT_TOP
      ? control !== event.shiftKey
      : control && !event.shiftKey;
  if (!insert) return false;
  if (controller.inputHandler.IsReferenceSelection())
    controller.inputHandler.PrepareReferenceInput();
  else {
    const selection = readSelection(event.currentTarget, true);
    if (selection) controller.SetInputSelection(...selection);
  }
  const [anchor, focus] = controller.inputSelection;
  const start = Math.min(anchor, focus);
  const end = Math.max(anchor, focus);
  const draft = controller.inputText;
  controller.ChangeInput(draft.slice(0, start) + "\n" + draft.slice(end), [start + 1, start + 1]);
  event.preventDefault();
  return true;
}

/** Applies formula tips and candidate travel before ordinary browser editing. @param controller - Active Calc controller. @param event - DOM input key. @returns Whether the key was consumed. */
export function HandleAutoInputKey(
  controller: CalcViewController,
  event: ReactKeyboardEvent<HTMLElement>,
): boolean {
  const control = event.ctrlKey || event.metaKey;
  if (
    event.key === "ArrowRight" &&
    !control &&
    !event.shiftKey &&
    !event.altKey &&
    controller.inputHandler.AcceptPartialPrefix()
  ) {
    event.preventDefault();
    setCellInputSelection(event.currentTarget, controller.inputSelection);
    controller.SyncSheetView();
    return true;
  }
  const cycle = event.key === "Tab" && control && !event.altKey;
  const formula =
    !control &&
    !event.altKey &&
    (event.key === "Escape" ||
      (event.key === "Enter" && !event.shiftKey) ||
      event.key === "(" ||
      event.key === ")");
  if (!cycle && !formula) return false;
  const selection = readSelection(event.currentTarget, true);
  if (selection) controller.SetInputSelection(...selection);
  const input = controller.inputHandler;
  const consumed = cycle
    ? controller.scModule.GetAppOptions().GetAutoComplete() && input.NextAutoEntry(event.shiftKey)
    : event.key === "Escape"
      ? input.HideInputTip()
      : input.FormulaTipKey(event.key);
  if (!consumed) return false;
  event.preventDefault();
  if (event.key === ")") setCellInputSelection(event.currentTarget, controller.inputSelection);
  controller.SyncSheetView();
  return true;
}

/** Handles the native input-window actions. @param controller - Calc view. @param focusGrid - Restores grid focus. @param action - Native toolbar action. @param code - Optional AutoSum function. @returns Nothing. */
export function HandleCalcInputAction(
  controller: CalcViewController,
  focusGrid: () => void,
  action: CalcInputAction,
  code?: OpCode,
): void {
  if (action === "cancel") {
    controller.Cancel();
    focusGrid();
  }
  if (action === "accept") controller.Commit(focusGrid);
  if (action === "sum") {
    const selection = controller.AutoSum(code);
    if (selection) controller.SetInputSelection(...selection);
    else focusGrid();
  }
  if (action === "equals") controller.SetInputSelection(...controller.StartFormula());
}
