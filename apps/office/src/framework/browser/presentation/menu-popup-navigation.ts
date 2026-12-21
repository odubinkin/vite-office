/** @fileoverview Native MenuFloatingWindow::ImplCursorUpDown over a single mounted popup level. */

/** Returns selectable entries in resource order including disabled commands and excluding child windows. @param menu - Popup window. @returns Direct entries. */
export function popupEntries(menu: HTMLElement): HTMLElement[] {
  return [...menu.querySelectorAll<HTMLElement>('[role^="menuitem"]')].filter(
    /** Tests ownership. @param item - Rendered command. @returns Whether in this popup. */
    (item) => item.closest('[role="menu"]') === menu,
  );
}

/** Resolves a direct item event or the current native highlight for keyboard input delivered to the focus owner. A pointer may have moved the highlight independently of DOM focus. @param menu - Receiving popup. @param target - Event recipient. @param highlighted - Current highlight. @returns Entry if selected. */
export function popupKeyTarget(
  menu: HTMLElement,
  target: HTMLElement,
  highlighted?: HTMLElement,
): HTMLElement | undefined {
  if (target === menu || (highlighted && target === menu.ownerDocument.activeElement))
    return highlighted;
  return popupEntries(menu).includes(target) ? target : undefined;
}

/** Resolves one VCL popup move. A scroll menu stops at the edge once a selection exists. @param menu - Popup. @param key - Navigation key. @param current - Actual highlight. @returns Destination or no move. */
export function popupDestination(
  menu: HTMLElement,
  key: string,
  current?: HTMLElement,
): HTMLElement | undefined {
  const items = popupEntries(menu);
  if (key === "Home") return items[0];
  if (key === "End") return items.at(-1);
  const index = current ? items.indexOf(current) : -1;
  const up = key === "ArrowUp";
  const next = items[index + (up ? -1 : 1)];
  if (next) return next;
  if (index >= 0 && menu.scrollHeight > menu.clientHeight) return;
  return up ? items.at(-1) : items[0];
}

/** Reveals the entire highlighted row even when disabled commands leave DOM focus on the popup. @param menu - Popup scroll port. @param item - Highlighted entry. @returns Nothing. */
export function focusPopupEntry(menu: HTMLElement, item: HTMLElement): void {
  (item.hasAttribute("disabled") ? menu : item).focus({ preventScroll: true });
  if (menu.scrollHeight <= menu.clientHeight) return;
  const style = getComputedStyle(menu);
  const bounds = menu.getBoundingClientRect();
  const top = bounds.top + menu.clientTop + (parseFloat(style.paddingTop) || 0);
  const bottom = bounds.bottom - menu.clientTop - (parseFloat(style.paddingBottom) || 0);
  const row = item.getBoundingClientRect();
  if (row.top < top) menu.scrollTop -= Math.ceil(top - row.top);
  else if (row.bottom > bottom) menu.scrollTop += Math.ceil(row.bottom - bottom);
}
