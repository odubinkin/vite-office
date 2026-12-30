/** @fileoverview Keyboard routing for VCL notebook tabs in a browser dialog. */
import {
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type RefObject,
} from "react";
import { tabControlDirection } from "../source/control/tabctrl";

/** Activates the next native page using its existing click handler. @param event - Key from a page or tab. @param list - Notebook that owns page changes. @param verticalKeys - Preserve Up and Down shortcuts even in a collapsed sidebar. @returns Nothing. */
export function handleTabControlKey(
  event: KeyboardEvent<HTMLElement>,
  list: HTMLElement | null,
  verticalKeys = false,
): void {
  if (!list || event.defaultPrevented) return;
  const focused =
    event.target instanceof HTMLElement && event.target.closest('[role="tablist"]') === list;
  const vertical =
    focused && (verticalKeys || list.getAttribute("aria-orientation") === "vertical");
  const key =
    vertical && event.key === "ArrowDown"
      ? "ArrowRight"
      : vertical && event.key === "ArrowUp"
        ? "ArrowLeft"
        : event.key;
  const direction = tabControlDirection(
    key,
    event.ctrlKey || event.metaKey,
    event.shiftKey,
    focused,
  );
  const edge = focused && (event.key === "Home" || event.key === "End");
  if (!direction && !edge) return;
  const tabs = Array.from(
    list.querySelectorAll<HTMLButtonElement>(':scope > button[role="tab"]:enabled'),
  );
  const current = tabs.findIndex(
    /** Reads the native page selection. @param tab - Tab button. @returns Whether selected. */ (
      tab,
    ) => tab.getAttribute("aria-selected") === "true",
  );
  if (current < 0 || tabs.length < 2) return;
  const index = direction
    ? (current + direction + tabs.length) % tabs.length
    : event.key === "Home"
      ? 0
      : tabs.length - 1;
  const next = tabs[index];
  if (!next) return;
  event.preventDefault();
  event.stopPropagation();
  // Match pointer activation so validation can redirect focus to an invalid field.
  next.focus();
  // Browsers can leave a partially visible tab clipped after focus moves.
  if (list.scrollWidth > list.clientWidth || list.scrollHeight > list.clientHeight)
    next.scrollIntoView?.({ block: "nearest", inline: "nearest" });
  next.click();
}

/** Keeps the selected page label in its own scroll strip without focusing it. @param list - Notebook header. @param activeTab - Current page identifier. @returns The rendered tab direction. */
export function useTabVisibility(
  list: RefObject<HTMLDivElement | null>,
  activeTab: string | number,
): "vertical" | "horizontal" {
  const [orientation, setOrientation] = useState<"vertical" | "horizontal">("horizontal");
  useLayoutEffect(
    /** Recheck the selected tab when its strip or label changes size. @returns Observer cleanup. */ () => {
      const strip = list.current;
      const selected = strip?.querySelector<HTMLElement>(
        ':scope > [role="tab"][aria-selected="true"]',
      );
      if (!strip || !selected) return;
      /** Scrolls only the tab strip so the document and page retain their positions. @returns Nothing. */
      const reveal = (): void => {
        const vertical = getComputedStyle(strip).flexDirection === "column";
        setOrientation(vertical ? "vertical" : "horizontal");
        const size = vertical ? strip.clientHeight : strip.clientWidth;
        if (!size || (vertical ? strip.scrollHeight : strip.scrollWidth) <= size) return;
        const bounds = strip.getBoundingClientRect();
        const origin = vertical ? bounds.top + strip.clientTop : bounds.left + strip.clientLeft;
        const rect = selected.getBoundingClientRect();
        const inset = Math.min(4, Math.max(0, (size - (vertical ? rect.height : rect.width)) / 2));
        const start = (vertical ? rect.top : rect.left) - origin - inset;
        const end = (vertical ? rect.bottom : rect.right) - origin - size + inset;
        const delta = start < 0 ? Math.floor(start) : end > 0 ? Math.ceil(end) : 0;
        if (delta) strip.scrollBy(vertical ? 0 : delta, vertical ? delta : 0);
      };
      reveal();
      if (typeof ResizeObserver === "undefined") return;
      const observer = new ResizeObserver(reveal);
      observer.observe(strip);
      observer.observe(selected);
      return /** Releases both observed nodes on page changes and close. @returns Nothing. */ () =>
        observer.disconnect();
    },
    [list, activeTab],
  );
  return orientation;
}

/** Keeps a single shared panel at the last scroll position of each notebook page. @param initial - Opening page. @param focusTab - Whether this hook owns focus instead of dialog-specific fields. @returns Page state and bindings for the dialog. */
export function useDialogTabs<Page extends string>(initial: Page, focusTab = true) {
  const tabIdentity = useId();
  const [activeTab, select] = useState<Page>(initial);
  const list = useRef<HTMLDivElement>(null);
  const orientation = useTabVisibility(list, activeTab);
  const panel = useRef<HTMLDivElement>(null);
  const offsets = useRef(new Map<Page, number>());
  useLayoutEffect(
    /** Restores the page before paint. @returns Nothing. */ () => {
      if (focusTab)
        list.current
          ?.querySelector<HTMLButtonElement>(':scope > [role="tab"][aria-selected="true"]')
          ?.focus();
      if (panel.current) panel.current.scrollTop = offsets.current.get(activeTab) ?? 0;
    },
    [activeTab, focusTab],
  );
  /** Switches after successful deactivation. @param next - Accepted page. @returns Nothing. */
  function setActiveTab(next: Page): void {
    if (panel.current) offsets.current.set(activeTab, panel.current.scrollTop);
    select(next);
  }
  /** Routes notebook shortcuts within this dialog. @param event - Keyboard input. @returns Nothing. */
  function onKeyDownCapture(event: KeyboardEvent<HTMLElement>): void {
    handleTabControlKey(event, list.current);
  }
  return { tabIdentity, orientation, activeTab, setActiveTab, list, panel, onKeyDownCapture };
}
