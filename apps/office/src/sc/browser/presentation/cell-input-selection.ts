/** @fileoverview Browser selection offsets for Calc's plain and editable cell input views. */
import type { KeyboardEvent } from "react";
import type { OpCode } from "../../../formula/inc/opcode";
import type { CalcInputAction } from "./ScInputWindow";
import type { CalcViewController } from "../controller/calc-view-controller";
import { ScInputMode } from "../../inc/global";
import type { ScInputTyping } from "../../source/ui/app/inputhdl";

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

/** Mirrors ScInputHandler::SyncViews in the active grid pane while the formula line owns input. @param editor - Painted cell draft. @param selection - Input anchor and focus. @returns Cleanup for this highlight. */
export function mirrorInputSelection(
  editor: HTMLElement,
  [anchor, focus]: readonly [number, number],
): (() => void) | undefined {
  const range = cellTextRange(editor, Math.min(anchor, focus), Math.max(anchor, focus));
  // Keep a short selection entirely visible. For a longer selection follow
  // its moving endpoint without scrolling the worksheet or the input line.
  if (
    editor.clientWidth &&
    editor.clientHeight &&
    (editor.scrollWidth > editor.clientWidth || editor.scrollHeight > editor.clientHeight)
  ) {
    const bounds = editor.getBoundingClientRect();
    const visible = range.cloneRange();
    const span = visible.getBoundingClientRect();
    if (span.width > editor.clientWidth || span.height > editor.clientHeight)
      visible.collapse(focus < anchor);
    const rect = visible.getBoundingClientRect();
    if (rect.height) {
      if (rect.left < bounds.left) editor.scrollLeft -= Math.ceil(bounds.left - rect.left);
      else if (rect.right > bounds.right) editor.scrollLeft += Math.ceil(rect.right - bounds.right);
      if (rect.top < bounds.top) editor.scrollTop -= Math.ceil(bounds.top - rect.top);
      else if (rect.bottom > bounds.bottom)
        editor.scrollTop += Math.ceil(rect.bottom - bounds.bottom);
    }
    if (focus === editor.textContent?.length && editor.querySelector("br[data-edit-placeholder]"))
      editor.scrollTop = editor.scrollHeight;
  }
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

  // ImpEditView::ShowCursor follows the moving endpoint. Scroll only the
  // edit surface, never the worksheet or another pane containing this cell.
  if (editor.clientHeight && editor.scrollHeight > editor.clientHeight && selection.focusNode) {
    if (focus === 0) editor.scrollTop = 0;
    else if (
      focus === editor.textContent?.length &&
      editor.querySelector("br[data-edit-placeholder]")
    )
      editor.scrollTop = editor.scrollHeight;
    else {
      const caret = doc.createRange();
      caret.setStart(selection.focusNode, selection.focusOffset);
      caret.collapse(true);
      const rect = caret.getBoundingClientRect();
      if (!rect.height) return;
      const top = editor.getBoundingClientRect().top + editor.clientTop;
      if (rect.top < top) editor.scrollTop -= Math.ceil(top - rect.top);
      else if (rect.bottom > top + editor.clientHeight)
        editor.scrollTop += Math.ceil(rect.bottom - top - editor.clientHeight);
    }
  }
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

/** Checks for another visual line when there is no hard break in the travel direction. @param editor - Wrapped edit view. @param up - Test preceding lines. @returns Whether the browser can travel vertically. */
function hasWrappedLine(editor: HTMLElement, up: boolean): boolean {
  const doc = editor.ownerDocument;
  const selection = doc.getSelection();
  if (!selection?.focusNode || !editor.contains(selection.focusNode)) return false;
  const range = doc.createRange();
  range.setStart(selection.focusNode, selection.focusOffset);
  range.collapse(true);
  const caret = range.getBoundingClientRect?.();
  if (!caret?.height) return false;
  range.selectNodeContents(editor);
  for (const rect of range.getClientRects()) {
    if (rect.height && (up ? rect.bottom <= caret.top : rect.top >= caret.bottom)) return true;
  }
  return false;
}

/** Applies EditEngine line and document boundaries to the in-cell view. @param controller - Active Calc editor. @param event - Browser key. @returns Whether the key was handled. */
export function handleCellLineBoundary(
  controller: CalcViewController,
  event: KeyboardEvent<HTMLElement>,
): boolean {
  if (controller.mode !== ScInputMode.SC_INPUT_TABLE || event.altKey) return false;
  const key = event.key;
  const vertical = event.currentTarget.style.writingMode === "vertical-rl";
  const across = vertical && (key === "ArrowLeft" || key === "ArrowRight");
  if (!across && !["Home", "End", "ArrowUp", "ArrowDown"].includes(key)) return false;
  const selection = readSelection(event.currentTarget, true);
  if (!selection) return false;
  const [anchor, focus] = selection;
  const text = controller.inputText;
  const whole = event.ctrlKey || event.metaKey;
  const wrapped = event.currentTarget.style.whiteSpace === "pre-wrap";
  let next = focus;
  const visualBoundary = wrapped && !whole && (key === "Home" || key === "End");
  if (vertical && key.startsWith("Arrow")) {
    // VCL maps down/up to logical forward/backward and left/right to
    // next/previous line in top-to-bottom writing.
    const forward = key === "ArrowDown" || key === "ArrowLeft";
    const adjacent = forward
      ? text.includes("\n", focus)
      : focus > 0 && text.lastIndexOf("\n", focus - 1) >= 0;
    if (!across || adjacent) {
      const native = event.currentTarget.ownerDocument.getSelection();
      if (!native?.modify) return false;
      native.modify(
        event.shiftKey ? "extend" : "move",
        forward ? "forward" : "backward",
        across ? "line" : whole ? "word" : "character",
      );
      next = readSelection(event.currentTarget, true)?.[1] ?? focus;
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
  } else {
    if (wrapped && hasWrappedLine(event.currentTarget, key === "ArrowUp")) return false;
    // Let the browser retain the physical X position between adjacent lines.
    // At the first and last lines EditEngine leaves the moving endpoint in place.
    if (
      key === "ArrowUp"
        ? focus > 0 && text.lastIndexOf("\n", focus - 1) >= 0
        : text.includes("\n", focus)
    )
      return false;
  }
  event.preventDefault();
  const fixed = event.shiftKey ? anchor : next;
  if (visualBoundary || fixed !== anchor || next !== focus) {
    setCellInputSelection(event.currentTarget, [fixed, next]);
    controller.SetInputSelection(fixed, next);
  }
  return true;
}

/** Inserts a native edit paragraph for the modifier combination selected by the active view. @param controller - Calc edit owner. @param event - Browser editor key. @returns Whether it inserted a paragraph. */
export function InsertCalcInputParagraph(
  controller: CalcViewController,
  event: KeyboardEvent<HTMLElement>,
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
  event: KeyboardEvent<HTMLElement>,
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
