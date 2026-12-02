/** @fileoverview Browser selection offsets for Calc's plain and editable cell input views. */
/** Reads the active browser selection as UTF-16 offsets in displayed text. @param editor - Actual in-cell editable region. @returns Current selection or null when it is outside the editor. */
export function readSelection(editor: HTMLElement): readonly [number, number] | null {
  if (editor instanceof HTMLInputElement)
    return [editor.selectionStart ?? 0, editor.selectionEnd ?? 0];
  const selection = editor.ownerDocument.getSelection();
  if (!selection?.rangeCount) return null;
  const range = selection.getRangeAt(0);
  if (!editor.contains(range.startContainer) || !editor.contains(range.endContainer)) return null;
  const before = editor.ownerDocument.createRange();
  before.selectNodeContents(editor);
  before.setEnd(range.startContainer, range.startOffset);
  const start = before.toString().length;
  return [start, start + range.toString().length];
}

/** Restores a native edit selection on either browser input surface. @param editor - Active input element. @param selection - UTF-16 selection. @returns Nothing. */
export function setCellInputSelection(
  editor: HTMLElement,
  [start, end]: readonly [number, number],
): void {
  if (editor instanceof HTMLInputElement) {
    editor.setSelectionRange(start, end);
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
  selection.addRange(range);
}
