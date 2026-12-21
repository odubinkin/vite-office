/** @fileoverview Horizontal VCL ToolBox travel for docked document toolbars. */
import type { KeyboardEvent, MouseEvent, ReactNode } from "react";

import { clipped, toolbarPlacement } from "./toolbar-clipping";
import { ToolbarOverflow } from "./ToolbarOverflow";
const controls = 'button, input[role="combobox"], summary';

/** Excludes popup contents and nested toolbars. @param item - Candidate control. @param bar - Owning toolbar. @returns Whether this toolbar owns the item. */
function owned(item: HTMLElement, bar: HTMLElement): boolean {
  return (
    item.closest('[role="toolbar"]') === bar &&
    !item.closest('[role="dialog"],[role="menu"],[role="listbox"]') &&
    (item.tagName === "SUMMARY" || !item.closest("details"))
  );
}

/** Filters the live control order like ImplIsValidItem. @param item - Candidate control. @param bar - Owning toolbar. @returns Whether keyboard traversal visits this item. */
function valid(item: HTMLElement, bar: HTMLElement): boolean {
  return (
    item.tabIndex >= 0 &&
    !item.matches(":disabled,[aria-disabled=true],[data-office-split-arrow]") &&
    !item.closest("[hidden],[inert]") &&
    owned(item, bar) &&
    (item.checkVisibility?.({ visibilityProperty: true }) ?? true)
  );
}

/** Renders one existing toolbox without maintaining a separate list of commands. @param props - Toolbar region. @param props.label - Accessible name. @param props.children - Existing command placements. @param props.className - Layout styles. @param props.focusDocument - Current document client. @returns Toolbar region. */
export function OfficeToolbar({
  label,
  children,
  className,
  focusDocument,
}: {
  label: string;
  children: ReactNode;
  className: string;
  focusDocument?: (() => void) | undefined;
}): React.JSX.Element {
  /** Keep the current edit client while pressing a primary tool. Popup controls and keyboard traversal manage their own focus. @param event - Toolbox press. @returns Nothing. */
  function mouseDown(event: MouseEvent<HTMLDivElement>): void {
    if (event.button !== 0 || !(event.target instanceof Element)) return;
    const bar = event.currentTarget;
    const button = event.target.closest("button");
    if (!button || !owned(button, bar) || button.matches("[aria-haspopup], [aria-expanded]"))
      return;
    const active = bar.ownerDocument.activeElement;
    if (
      active?.matches("[data-office-retain-editor-focus]") ||
      (active instanceof HTMLElement &&
        active.isContentEditable &&
        active.closest("[data-office-retain-editor-focus]"))
    )
      event.preventDefault();
  }
  /** Routes unconsumed toolbox keys, preserving native text editing and popup ownership. @param event - Actual key. @returns Nothing. */
  function keyDown(event: KeyboardEvent<HTMLDivElement>): void {
    const bar = event.currentTarget,
      target = event.target;
    if (
      event.defaultPrevented ||
      event.nativeEvent.isComposing ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      (event.shiftKey && event.key !== "Tab") ||
      !(target instanceof HTMLElement) ||
      !bar.contains(target)
    )
      return;
    const item = target.closest<HTMLElement>(controls);
    if (!item || !owned(item, bar)) return;
    if (item.tagName === "INPUT" && event.key !== "Tab") return;
    if (item.matches("[aria-expanded=true]") || item.closest("details[open]")) return;
    if (event.key === "Escape") {
      if (focusDocument) {
        event.preventDefault();
        focusDocument();
      }
      return;
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === " ") {
      // Space opens a dropdown. Return activates the command itself.
      event.preventDefault();
      if (item.matches("[aria-expanded=false]")) item.click();
      return;
    }
    if (!["ArrowLeft", "ArrowRight", "Home", "End", "Tab"].includes(event.key)) return;
    const items = Array.from(bar.querySelectorAll<HTMLElement>(controls)).filter(
      /** Uses the current enabled state, including updates after dispatch. @param node - Toolbar element. @returns Eligible control. */ (
        node,
      ) => valid(node, bar) && (node === item || !clipped(node)),
    );
    const primary = item.hasAttribute("data-office-split-arrow")
      ? item.closest("details")?.previousElementSibling
      : item;
    const index = items.findIndex(
      /** Locates the single stop for split tools. @param node - Command. @returns Matching stop. */ (
        node,
      ) => node === primary,
    );
    if (index < 0) return;
    const backwards = event.key === "ArrowLeft" || event.shiftKey;
    // Arrow keys cycle. The surrounding workspace owns Tab at either end of a docked group.
    if (event.key === "Tab" && index === (backwards ? 0 : items.length - 1)) return;
    const next =
      event.key === "Home"
        ? items[0]
        : event.key === "End"
          ? items.at(-1)
          : items[(index + (backwards ? -1 : 1) + items.length) % items.length];
    if (!next) return;
    event.preventDefault();
    next.focus({ preventScroll: true });
    toolbarPlacement(next).scrollIntoView?.({ block: "nearest", inline: "nearest" });
  }
  return (
    <div
      role="toolbar"
      aria-label={label}
      className={className}
      onKeyDown={keyDown}
      onMouseDown={mouseDown}
    >
      <ToolbarOverflow key={label}>{children}</ToolbarOverflow>
    </div>
  );
}
