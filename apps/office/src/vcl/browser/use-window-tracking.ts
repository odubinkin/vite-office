/** @fileoverview Owns browser window tracking admission, input priority and termination. */
import {
  useCallback,
  useEffect,
  useRef,
  type PointerEvent as ReactPointerEvent,
  type MouseEvent as ReactMouseEvent,
} from "react";

const trackingWindows = new WeakMap<Window, { target: HTMLElement; cancel: () => void }>();

/** Stops the current gesture before a command takes over its workspace.
 * @param root - Workspace containing the initiating control.
 * @returns Nothing.
 */
export function cancelWindowTrackingWithin(root: HTMLElement): void {
  const host = root.ownerDocument.defaultView;
  const tracking = host && trackingWindows.get(host);
  if (tracking && root.contains(tracking.target)) tracking.cancel();
}

/** Supplies transient window painting and a single accepted or cancelled termination. */
export interface WindowTrackingCallbacks {
  readonly allowRepeatedPress?: boolean;
  readonly onStart: () => void;
  readonly onMove: (event: PointerEvent) => void;
  readonly onModifierChange?: (event: KeyboardEvent) => void;
  readonly onEnd: (cancelled: boolean, event: PointerEvent | undefined) => void;
}

/** Exposes one window's tracking window without retaining application model state. */
export interface WindowTracking {
  readonly IsTracking: () => boolean;
  readonly StartTracking: (
    event: ReactPointerEvent<HTMLElement> | ReactMouseEvent<HTMLElement>,
    callbacks: WindowTrackingCallbacks,
  ) => (() => void) | undefined;
}

/** Projects Window admission and VCL tracking-key priority onto an owned browser window.
 * @param enabled - Whether the owning window is currently visible.
 * @param owner - Optional document lifetime owning the copied window state.
 * @returns Stable tracking admission for one mounted window.
 */
export function useWindowTracking(enabled = true, owner?: object): WindowTracking {
  const cancelCurrent = useRef<(() => void) | undefined>(undefined);
  const StartTracking = useCallback(
    /** Starts a left-button gesture unless this window already owns tracking.
     * @param event - Initiating pointer input.
     * @param callbacks - Window-specific painting and commit callbacks.
     * @returns Idempotent cancellation for the initiating handle, or no admitted gesture.
     */
    (
      event: ReactPointerEvent<HTMLElement> | ReactMouseEvent<HTMLElement>,
      callbacks: WindowTrackingCallbacks,
    ) => {
      if (
        event.button !== 0 ||
        (event.detail > 1 && !callbacks.allowRepeatedPress) ||
        cancelCurrent.current !== undefined
      )
        return;
      event.preventDefault();
      const target = event.currentTarget;
      const host = target.ownerDocument.defaultView as Window;
      // Legacy mouse entry points may supply only button, without a held mask.
      const primaryDown = Boolean(event.buttons & 1);
      trackingWindows.get(host)?.cancel();
      const pointerId = "pointerId" in event ? event.pointerId : undefined;
      let ended = false;

      /** Releases ownership before notifying window painting or application callbacks.
       * @param cancelled - Whether the preview must be discarded.
       * @param pointer - Final pointer position, absent for a keyboard termination.
       * @returns Nothing.
       */
      function EndTracking(cancelled: boolean, pointer?: PointerEvent): void {
        if (ended) return;
        ended = true;
        host.removeEventListener("pointermove", move);
        host.removeEventListener("pointerup", finish);
        host.removeEventListener("pointercancel", cancelPointer);
        target.removeEventListener("lostpointercapture", lostCapture);
        host.removeEventListener("keydown", keyInput, true);
        host.removeEventListener("keyup", modifierInput, true);
        host.removeEventListener("blur", cancel);
        trackingWindows.delete(host);
        cancelCurrent.current = undefined;
        callbacks.onEnd(cancelled, pointer);
      }
      /** Discards the active gesture without application changes. @returns Nothing. */
      function cancel(): void {
        EndTracking(true);
      }
      /** Delivers only the initiating pointer's movement. @param pointer - Window input. @returns Nothing. */
      function move(pointer: PointerEvent): void {
        if (!matches(pointer)) return;
        // A release outside the window may be followed only by hover on reentry.
        if (primaryDown && !(pointer.buttons & 1)) cancel();
        else callbacks.onMove(pointer);
      }
      /** Accepts the initiating pointer's final position. @param pointer - Window input. @returns Nothing. */
      function finish(pointer: PointerEvent): void {
        if (matches(pointer)) EndTracking(false, pointer);
      }
      /** Cancels only the initiating pointer. @param pointer - Window input. @returns Nothing. */
      function cancelPointer(pointer: PointerEvent): void {
        if (matches(pointer)) cancel();
      }
      /** Ignores capture changes bubbling from unrelated descendants. @param pointer - Lost capture. @returns Nothing. */
      function lostCapture(pointer: PointerEvent): void {
        if (pointer.target === target) cancelPointer(pointer);
      }
      /** Matches a captured pointer or the native document mouse domain. @param pointer - Window input. @returns Whether this gesture owns it. */
      function matches(pointer: PointerEvent): boolean {
        return pointerId === undefined
          ? !pointer.pointerType || pointer.pointerType === "mouse"
          : pointer.pointerId === pointerId;
      }
      /** Owns all key input while tracking, including modified Escape and Return.
       * @param key - Browser input before widget/document fallback.
       * @returns Nothing.
       */
      function keyInput(key: KeyboardEvent): void {
        key.preventDefault();
        key.stopImmediatePropagation();
        if (key.key === "Escape") cancel();
        else if (key.key === "Enter") EndTracking(false);
        else modifierInput(key);
      }
      /** Projects native modifier changes while a drag remains stationary. @param event - Browser key transition. @returns Nothing. */
      function modifierInput(event: KeyboardEvent): void {
        if (!["Alt", "Control", "Meta", "Shift"].includes(event.key)) return;
        callbacks.onModifierChange?.(event);
      }
      cancelCurrent.current = cancel;
      trackingWindows.set(host, { target, cancel });
      host.addEventListener("pointermove", move);
      host.addEventListener("pointerup", finish);
      host.addEventListener("pointercancel", cancelPointer);
      target.addEventListener("lostpointercapture", lostCapture);
      host.addEventListener("keydown", keyInput, true);
      if (callbacks.onModifierChange) host.addEventListener("keyup", modifierInput, true);
      host.addEventListener("blur", cancel);
      callbacks.onStart();
      return cancel;
    },
    [],
  );
  useEffect(
    /** Drops DOM callbacks when their window owner disappears. @returns Owner cleanup. */
    () => /** Cancels retained tracking. @returns Nothing. */ () => cancelCurrent.current?.(),
    [owner],
  );
  useEffect(
    /** Drops a hidden window's transient tracking owner. @returns Nothing. */
    () => {
      if (!enabled) cancelCurrent.current?.();
    },
    [enabled],
  );
  return {
    StartTracking,
    /** Reports whether this window already owns a gesture. @returns Local tracking state. */
    IsTracking: () => cancelCurrent.current !== undefined,
  };
}
