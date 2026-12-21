/** @fileoverview VCL ComboBox keyboard travel without command dispatch. */

/** Returns the next selectable row, using the visible list edges for paging as in ImplListBoxWindow::ProcessKeyInput. @param key - Browser navigation key. @param current - Highlighted index or -1. @param count - Selectable rows including MRU copies. @param list - Open dropdown if present. @returns New row or undefined for unrelated keys. */
export function comboTravel(
  key: string,
  current: number,
  count: number,
  list: HTMLElement | null,
): number | undefined {
  if (!count) return;
  if (key === "ArrowDown") return Math.min(count - 1, current + 1);
  if (key === "ArrowUp") return Math.max(0, current - 1);
  if (key !== "PageUp" && key !== "PageDown") return;
  if (current < 0) return 0;
  const down = key === "PageDown";
  if (!list?.clientHeight) return down ? count - 1 : 0;
  const top = list.getBoundingClientRect().top + list.clientTop;
  const bottom = top + list.clientHeight;
  let first = -1,
    last = -1;
  const rows = list.querySelectorAll<HTMLElement>('[role="option"]');
  for (let i = 0; i < rows.length; i++) {
    const rect = rows.item(i).getBoundingClientRect();
    if (rect.bottom > bottom + 0.5) break;
    if (rect.top < top - 0.5) continue;
    if (first < 0) first = i;
    last = i;
  }
  if (first < 0) return Math.min(count - 1, Math.max(0, current + (down ? 1 : -1)));
  const step = Math.max(1, last - first);
  if (down) return current === last ? Math.min(count - 1, last + step) : last;
  return current === first ? Math.max(0, first - step) : first;
}
