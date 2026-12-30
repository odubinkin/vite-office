/** @fileoverview Identifies document clients that retain focus during docked toolbar presses. */

/** Finds the current document editor, excluding separate controls inside a worksheet. @param document - Toolbar document. @returns Focus owner to retain during a command or restore after a popup. */
export function activeToolbarEditor(document: Document): HTMLElement | null {
  const active = document.activeElement;
  if (!(active instanceof HTMLElement)) return null;
  const owner = active.closest("[data-office-retain-editor-focus]");
  return owner && (owner === active || active.isContentEditable) ? active : null;
}

export const toolbarControls = 'button, input[role="combobox"], summary';

/** Excludes popup contents and nested toolbars. @param item - Candidate control. @param bar - Owning toolbar. @returns Whether this toolbar owns the item. */
export function ownsToolbarItem(item: HTMLElement, bar: HTMLElement): boolean {
  return (
    item.closest('[role="toolbar"]') === bar &&
    !item.closest('[role="dialog"],[role="menu"],[role="listbox"]') &&
    (item.tagName === "SUMMARY" || !item.closest("details"))
  );
}

/** Filters the live control order like ImplIsValidItem. @param item - Candidate control. @param bar - Owning toolbar. @returns Whether keyboard traversal visits this item. */
export function validToolbarItem(item: HTMLElement, bar: HTMLElement): boolean {
  return (
    item.tabIndex >= 0 &&
    !item.matches(":disabled,[aria-disabled=true],[data-office-split-arrow]") &&
    !item.closest("[hidden],[inert]") &&
    ownsToolbarItem(item, bar) &&
    (item.checkVisibility?.({ visibilityProperty: true }) ?? true)
  );
}
