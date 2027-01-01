/** @fileoverview Identifies keyboard events owned by the browser input method. */

/** Checks for an IME-owned key, including composition boundaries. @param event - Native key. @returns Whether to defer to the input method. */
export function isInputMethodKey(event: KeyboardEvent): boolean {
  // VK_PROCESSKEY can precede compositionstart or follow compositionend.
  return event.isComposing || event.key === "Process" || event.keyCode === 229;
}
