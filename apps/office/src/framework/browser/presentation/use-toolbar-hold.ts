/** @fileoverview Shared VCL ToolBox split-button long press tracking. */
import { useEffect, useRef, type MouseEvent } from "react";

/** Distinguishes the ordinary command from ToolBox::ImplDropdownLongClickHdl.
 * @param disabled - Cancel tracking on admission changes.
 * @param open - Activate the dropdown portion.
 * @param apply - Execute a short press or keyboard action.
 * @returns Main button handlers.
 */
export function useToolbarHold(disabled: boolean, open: () => void, apply: () => void) {
  const held = useRef(false);
  const cancel = useRef<() => void>(undefined);
  useEffect(
    /** Releases tracking on disposal or disable. @returns Listener cleanup. */ () => () =>
      cancel.current?.(),
    [disabled],
  );
  return {
    /** Starts the VCL dropdown timer. @param event - Primary toolbar press. @returns Nothing. */
    onMouseDown(event: MouseEvent<HTMLButtonElement>) {
      if (disabled || event.button !== 0) return;
      event.preventDefault();
      cancel.current?.();
      held.current = false;
      const listeners = new AbortController();
      const timer = setTimeout(
        /** Opens once and consumes the ensuing mouse click. @returns Nothing. */ () => {
          stop();
          held.current = true;
          open();
        },
        250,
      );
      /** Stops tracking even on release outside the originating button. @returns Nothing. */
      function stop(): void {
        clearTimeout(timer);
        listeners.abort();
        cancel.current = undefined;
      }
      cancel.current = stop;
      for (const type of ["mouseup", "pointercancel", "blur"])
        window.addEventListener(type, stop, { capture: type !== "blur", signal: listeners.signal });
    },
    /** Keeps Enter and programmatic activation independent of a prior hold. @param event - Main action. @returns Nothing. */
    onClick(event: MouseEvent<HTMLButtonElement>) {
      if (!disabled && (!held.current || event.detail === 0)) apply();
    },
  };
}
