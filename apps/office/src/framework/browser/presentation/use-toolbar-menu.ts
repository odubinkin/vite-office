/** @fileoverview Mouse and keyboard activation for ToolBox dropdown menus. */
import { useState, type MouseEvent, type RefObject } from "react";
import { activeToolbarEditor } from "./toolbar-focus";

/** Opens the dropdown on the initial press, retaining keyboard and assistive click activation.
 * @param options - Optional formula entry or split-button anchor.
 * @param options.entry - Writer formula input that owns the selection.
 * @param options.split - Use the combined button bounds for AutoSum.
 * @returns Popup position, dismissal and button handlers.
 */
export function useToolbarMenu(
  options: { entry?: RefObject<HTMLInputElement | null>; split?: boolean } = {},
) {
  const [position, setPosition] = useState<{ x: number; y: number; trigger: HTMLButtonElement }>();
  /** Anchors the menu and preserves its return focus. @param trigger - Dropdown button. @param mouse - Whether to retain the active editor. @returns Nothing. */
  function open(trigger: HTMLButtonElement, mouse: boolean): void {
    if (position) return;
    const anchor = options.split ? (trigger.parentElement ?? trigger) : trigger;
    const rect = anchor.getBoundingClientRect();
    if (options.entry) options.entry.current?.focus({ preventScroll: true });
    else if (
      (!mouse || !activeToolbarEditor(trigger.ownerDocument)) &&
      !anchor.contains(trigger.ownerDocument.activeElement)
    )
      trigger.focus({ preventScroll: true });
    setPosition({ x: rect.left, y: rect.bottom, trigger });
  }
  return {
    position,
    open,
    close: /** Releases this toolbar menu. @returns Nothing. */ () => setPosition(undefined),
    triggerProps: {
      "aria-haspopup": "menu" as const,
      "aria-expanded": position !== undefined,
      ...toolbarDropdownHandlers(open),
    },
  };
}

/** Shares the ToolBox press gesture with non-menu toolbar popovers.
 * @param activate - Handles a dropdown press or keyboard activation.
 * @returns Toolbar button event handlers.
 */
export function toolbarDropdownHandlers(
  activate: (trigger: HTMLButtonElement, mouse: boolean) => void,
) {
  return {
    /** Handles ToolBox::MouseButtonDown before browser focus changes. @param event - Mouse press. @returns Nothing. */
    onMouseDown(event: MouseEvent<HTMLButtonElement>) {
      if (event.button !== 0 || event.defaultPrevented) return;
      event.preventDefault();
      activate(event.currentTarget, true);
    },
    /** The release following a mouse press must not reopen a dismissed menu. @param event - Synthesized activation. @returns Nothing. */
    onClick(event: MouseEvent<HTMLButtonElement>) {
      if (event.detail === 0) activate(event.currentTarget, false);
    },
  };
}
