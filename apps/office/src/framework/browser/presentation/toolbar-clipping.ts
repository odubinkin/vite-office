/** @fileoverview ToolBox item visibility for navigation and overflow commands. */
/** Keeps split buttons and editable combos together when measuring or revealing an item. @param item - Focus or activation target. @returns Complete placement. */
export function toolbarPlacement(item: HTMLElement): HTMLElement {
  const grouped =
    item.matches("[data-office-combobox-toggle],input[role=combobox]") ||
    item.nextElementSibling?.matches("details:has(> [data-office-split-arrow])");
  return grouped ? (item.parentElement ?? item) : item;
}
/** Tests the whole control against the visible strip, including after horizontal scrolling. @param item - Toolbar item. @returns Whether it belongs in the overflow menu. */
export function clipped(item: HTMLElement): boolean {
  const strip = item.closest("[data-toolbar-strip]");
  if (!strip) return false;
  const bounds = strip.getBoundingClientRect(),
    rect = toolbarPlacement(item).getBoundingClientRect();
  return rect.width > 0 && (rect.left < bounds.left || rect.right > bounds.right);
}

/** Finds only source placements, omitting the descendants of open controllers. @param row - Mounted tools. @returns Command targets in toolbar order. */
export function toolbarCommands(row: HTMLElement): HTMLElement[] {
  return [
    ...row.querySelectorAll<HTMLElement>(
      "button[aria-label],summary[aria-label]:not([data-office-split-arrow])",
    ),
  ].filter(
    (item) =>
      !item.closest('[role="menu"],[role="dialog"],[role="listbox"]') &&
      (item.tagName === "SUMMARY" || !item.closest("details")),
  );
}

/** Shrinks the scroll port to whole items without displacing the row during manual scrolling. @param row - Source placements. @param editor - Active combo to keep visible on resize. @returns Nothing. */
export function fitToolbarEdges(row: HTMLElement, editor?: HTMLElement): void {
  const strip = row.parentElement as HTMLElement;
  const bounds = (strip.parentElement as HTMLElement).getBoundingClientRect();
  const source = row.getBoundingClientRect();
  let offset = Math.max(0, Math.min(bounds.left - source.left, source.width - bounds.width));
  if (editor) {
    // Fit the whole combo before clipping adjacent commands. Moving focus would discard its draft.
    const box = toolbarPlacement(editor).getBoundingClientRect();
    const start = box.left - source.left;
    const end = box.right - source.left;
    if (start < offset || box.width > bounds.width) offset = Math.floor(start);
    else if (end > offset + bounds.width) offset = Math.ceil(end - bounds.width);
  }
  let left = 0,
    right = 0;
  for (const item of toolbarCommands(row)) {
    const box = toolbarPlacement(item).getBoundingClientRect();
    const start = box.left - source.left - offset,
      end = start + box.width;
    if (start < 0 && end > 0) left = Math.ceil(end);
    if (start < bounds.width && end > bounds.width) right = Math.ceil(bounds.width - start);
  }
  if (left + right >= bounds.width) left = right = 0;
  const scroll = Math.round(offset + left);
  if (strip.style.marginLeft !== left + "px") strip.style.marginLeft = left + "px";
  if (strip.style.marginRight !== right + "px") strip.style.marginRight = right + "px";
  if (strip.scrollLeft !== scroll) strip.scrollLeft = scroll;
}
