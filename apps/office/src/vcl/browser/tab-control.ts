/** @fileoverview Keyboard routing for horizontal VCL notebook tabs in a browser dialog. */
import type { KeyboardEvent } from "react";
import { tabControlDirection } from "../source/control/tabctrl";

/** Activates the next native page using its existing click handler. @param event - Key from a page or tab. @param list - Notebook that owns page changes. @returns Nothing. */
export function handleTabControlKey(
  event: KeyboardEvent<HTMLElement>,
  list: HTMLElement | null,
): void {
  if (!list || event.defaultPrevented) return;
  const focused =
    event.target instanceof HTMLElement && event.target.closest('[role="tablist"]') === list;
  const direction = tabControlDirection(
    event.key,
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
  next.click();
  next.focus();
}
