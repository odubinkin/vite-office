/** @fileoverview Shared MenuFloatingWindow release handling for menu bars and standalone popups. */
import {
  useEffectEvent,
  useLayoutEffect,
  useRef,
  type RefObject,
  type MouseEventHandler,
} from "react";

/** Tracks a single gesture across nested menus. @param root - Menu tree. @param open - Whether a popup is mounted. @param close - Outside release callback. @param trigger - Toolbar button that may still be held at mount. @returns Press handler for the menu tree. */
export function useMenuDragRelease(
  root: RefObject<HTMLElement | null>,
  open: boolean,
  close: () => void,
  trigger?: HTMLButtonElement,
): MouseEventHandler<HTMLElement> {
  const pressed = useRef<HTMLButtonElement | null>(trigger ?? null);
  const origin = useRef<{ x: number; y: number } | null>(null);
  const dismiss = useEffectEvent(close);
  useLayoutEffect(
    /** Captures release even when the pointer leaves the menu. @returns Listener cleanup. */
    () => {
      if (!open) return;
      if (trigger) pressed.current = trigger;
      /** Forgets a gesture whose release was lost. @returns Nothing. */
      function cancel(): void {
        pressed.current = null;
        origin.current = null;
      }
      /** Activates the enabled command under the pointer. @param event - Physical release. @returns Nothing. */
      function release(event: MouseEvent): void {
        const start = pressed.current;
        const down = origin.current;
        cancel();
        if (!start) return;
        const target = event.target;
        if (!(target instanceof Element) || !root.current?.contains(target)) {
          // Releasing the toolbar button itself leaves its new dropdown open.
          if (start !== trigger) dismiss();
          return;
        }
        const button = target.closest("button");
        // Same-button gestures already produce click or auxclick.
        if (!button || button === start || button.disabled || button.hasAttribute("aria-haspopup"))
          return;
        // A narrow popup can cover its parent on press. VCL ignores
        // synthetic pointer entry, so the new leaf requires real travel.
        if (down && down.x === event.clientX && down.y === event.clientY) return;
        button.dispatchEvent(
          new MouseEvent("click", {
            bubbles: true,
            cancelable: true,
            ctrlKey: event.ctrlKey,
            altKey: event.altKey,
            metaKey: event.metaKey,
            shiftKey: event.shiftKey,
          }),
        );
      }
      window.addEventListener("blur", cancel);
      document.addEventListener("pointercancel", cancel);
      document.addEventListener("mouseup", release, true);
      return /** Releases listeners with the popup. @returns Nothing. */ () => {
        cancel();
        window.removeEventListener("blur", cancel);
        document.removeEventListener("pointercancel", cancel);
        document.removeEventListener("mouseup", release, true);
      };
    },
    [open, root, trigger],
  );
  return /** Keeps the gesture origin across child popup changes. @param event - Menu press. @returns Nothing. */ (
    event,
  ) => {
    pressed.current = (event.target as HTMLElement).closest("button");
    origin.current = { x: event.clientX, y: event.clientY };
  };
}
