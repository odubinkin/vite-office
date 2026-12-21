/** @fileoverview Identifies document clients that retain focus during docked toolbar presses. */

/** Finds the current document editor, excluding separate controls inside a worksheet. @param document - Toolbar document. @returns Focus owner to retain during a command or restore after a popup. */
export function activeToolbarEditor(document: Document): HTMLElement | null {
  const active = document.activeElement;
  if (!(active instanceof HTMLElement)) return null;
  const owner = active.closest("[data-office-retain-editor-focus]");
  return owner && (owner === active || active.isContentEditable) ? active : null;
}
