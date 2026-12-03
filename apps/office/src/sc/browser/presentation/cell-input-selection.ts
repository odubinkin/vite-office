/** @fileoverview Browser selection offsets for Calc's plain and editable cell input views. */
import type { KeyboardEvent } from "react";
import type { CalcViewController } from "../controller/calc-view-controller";
import { ScInputMode } from "../../inc/global";

/** Reads the active browser selection as UTF-16 offsets in displayed text. @param editor - Actual in-cell editable region. @param directional - Retain original anchor and focus ordering. @returns Current selection or null when it is outside the editor. */
export function readSelection(
  editor: HTMLElement,
  directional = false,
): readonly [number, number] | null {
  if (editor instanceof HTMLInputElement) {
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

/** Restores a native edit selection on either browser input surface. @param editor - Active input element. @param selection - UTF-16 selection. @returns Nothing. */
export function setCellInputSelection(
  editor: HTMLElement,
  [anchor, focus]: readonly [number, number],
): void {
  const start = Math.min(anchor, focus),
    end = Math.max(anchor, focus);
  if (editor instanceof HTMLInputElement) {
    editor.setSelectionRange(start, end, anchor > focus ? "backward" : "forward");
    return;
  }
  const doc = editor.ownerDocument;
  const selection = doc.getSelection();
  if (!selection) return;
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
  selection.removeAllRanges();
  if (anchor > focus && !range.collapsed)
    selection.setBaseAndExtent(
      range.endContainer,
      range.endOffset,
      range.startContainer,
      range.startOffset,
    );
  else selection.addRange(range);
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
  input.focus({ preventScroll: true });
  setCellInputSelection(input, selection);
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

/** Applies native candidate travel before the browser's ordinary Tab path. @param controller - Active Calc controller. @param event - DOM input key. @returns Whether the key was consumed. */
export function HandleColumnAutoInputKey(
  controller: CalcViewController,
  event: KeyboardEvent<HTMLElement>,
): boolean {
  if (
    event.key !== "Tab" ||
    !(event.ctrlKey || event.metaKey) ||
    event.altKey ||
    !controller.scModule.GetAppOptions().GetAutoComplete()
  )
    return false;
  const selection = readSelection(event.currentTarget, true);
  if (selection) controller.SetInputSelection(...selection);
  if (!controller.inputHandler.NextAutoEntry(event.shiftKey)) return false;
  event.preventDefault();
  controller.SyncSheetView();
  return true;
}
