/** @fileoverview VCL quick help shared by office icon controls. */
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

/** Tooltip text and its control's viewport anchor. */
interface Tooltip {
  readonly control: HTMLElement;
  readonly text: string;
  readonly pointer?: { x: number; y: number };
}

/** Finds a control with explicit tooltip text or an accessible name for its icon. @param target - Pointer or focus target. @returns Tooltip details if available. */
function findTooltip(target: EventTarget | null): Tooltip | undefined {
  if (!(target instanceof Element)) return undefined;
  const control = target.closest<HTMLElement>("[data-office-tooltip], button[aria-label]");
  if (control === null || control.hasAttribute("title")) return undefined;
  const text =
    control.dataset.officeTooltip ??
    (control.querySelector("svg") === null ? null : control.getAttribute("aria-label"));
  return text ? { control, text } : undefined;
}

// HelpSettings::GetTipDelay and Common.xcs Accessibility/HelpTipSeconds.
const tipDelay = 500;
const tipTimeout = 4000;

/** Shows quick help for office controls and preserves immediate dialog hints. @returns Active tooltip, when one is requested. */
export function OfficeTooltips(): React.JSX.Element | null {
  const [tooltip, setTooltip] = useState<Tooltip>();
  const bubble = useRef<HTMLDivElement>(null);
  useEffect(
    /** Tracks pointer and keyboard focus across workspace chrome and its portals. @returns Listener cleanup. */ () => {
      let showTimer: number | undefined;
      let hideTimer: number | undefined;
      let pending: Tooltip | undefined;
      let visible: Tooltip | undefined;
      let lastHide = -Infinity;
      const observer = new MutationObserver(
        /** Releases the timer and bubble if its anchor is removed or made inert. @returns Nothing. */ () => {
          const anchor = visible?.control;
          if (anchor && (!anchor.isConnected || anchor.closest("[hidden],[inert]"))) dismiss();
        },
      );
      /** Clears both timers, remembering only a visible quick-help transition. @param warm - Allow a nearby icon to show immediately. @returns Nothing. */
      function clear(warm: boolean): void {
        window.clearTimeout(showTimer);
        window.clearTimeout(hideTimer);
        pending = undefined;
        if (visible) {
          observer.disconnect();
          if (warm) lastHide = performance.now();
          visible = undefined;
          setTooltip(undefined);
        }
      }
      /** Cancels active and delayed hints on an input transition. @returns Nothing. */
      function dismiss(): void {
        clear(false);
      }
      /** Starts the next quick-help grace period. @returns Nothing. */
      function hide(): void {
        clear(true);
      }
      /** Extends the visible tip on repeated help requests. @returns Nothing. */
      function resetHideTimer(): void {
        window.clearTimeout(hideTimer);
        hideTimer = window.setTimeout(hide, tipTimeout);
      }
      /** Reads state at display time so a stale or detached target cannot appear. @returns Nothing. */
      function show(): void {
        const request = pending;
        pending = undefined;
        if (!request?.control.isConnected || request.control.closest("[hidden],[inert]")) return;
        const current = findTooltip(request.control);
        if (!current || current.control !== request.control) return;
        visible = { ...request, text: current.text };
        setTooltip(visible);
        observer.observe(document.body, {
          attributeFilter: ["hidden", "inert"],
          childList: true,
          subtree: true,
        });
        if (!current.control.closest("dialog,[role=dialog]")) resetHideTimer();
      }
      /** Starts delayed pointer help, preserving an existing toolbox deadline. @param event - Pointer transition. @returns Nothing. */
      function enter(event: PointerEvent): void {
        if (event.pointerType === "touch" || event.buttons) return;
        const next = findTooltip(event.target);
        if (!next || next.control === findTooltip(event.relatedTarget)?.control) return;
        const dialog = next.control.closest("dialog,[role=dialog]");
        const request = dialog
          ? next
          : { ...next, pointer: { x: event.clientX, y: event.clientY } };
        if (pending?.control === next.control) {
          pending = request;
          return;
        }
        clear(true);
        pending = request;
        if (dialog || performance.now() - lastHide < tipDelay) show();
        else showTimer = window.setTimeout(show, tipDelay);
      }
      /** Keeps the same deadline across adjacent buttons of one ToolBox. @param event - Pointer transition. @returns Nothing. */
      function leave(event: PointerEvent): void {
        const prior = findTooltip(event.target)?.control;
        const next = findTooltip(event.relatedTarget);
        if (!prior || prior === next?.control) return;
        const toolbar = prior.closest('[role="toolbar"]');
        if (pending?.control === prior && next && toolbar?.contains(next.control)) {
          pending = next;
          return;
        }
        if (prior === visible?.control || prior === pending?.control) hide();
      }
      /** A repeated help request in the same area restarts the hide timer. @param event - Pointer movement. @returns Nothing. */
      function move(event: PointerEvent): void {
        if (
          visible?.pointer &&
          event.target instanceof Node &&
          visible.control.contains(event.target)
        )
          resetHideTimer();
      }
      /** Gives keyboard users help without activating the command. @param event - Focus transition. @returns Nothing. */
      function focus(event: FocusEvent): void {
        const next = findTooltip(event.target);
        if (next?.control.matches(":focus-visible")) {
          dismiss();
          pending = next;
          show();
        }
      }
      /** Keeps the existing dialog keyboard policy. @param event - Key input. @returns Nothing. */
      function key(event: KeyboardEvent): void {
        if (
          event.key === "Escape" ||
          !(visible ?? pending)?.control.closest("dialog,[role=dialog]")
        )
          dismiss();
      }
      document.addEventListener("pointermove", move, true);
      document.addEventListener("pointerover", enter, true);
      document.addEventListener("pointerout", leave, true);
      document.addEventListener("pointerdown", dismiss, true);
      document.addEventListener("focusin", focus, true);
      document.addEventListener("focusout", dismiss, true);
      document.addEventListener("keydown", key, true);
      document.addEventListener("scroll", dismiss, true);
      window.addEventListener("blur", dismiss);
      window.addEventListener("resize", dismiss);
      return /** Releases the workspace listeners. @returns Nothing. */ () => {
        window.clearTimeout(showTimer);
        window.clearTimeout(hideTimer);
        observer.disconnect();
        document.removeEventListener("pointermove", move, true);
        document.removeEventListener("pointerover", enter, true);
        document.removeEventListener("pointerout", leave, true);
        document.removeEventListener("pointerdown", dismiss, true);
        document.removeEventListener("focusin", focus, true);
        document.removeEventListener("focusout", dismiss, true);
        document.removeEventListener("keydown", key, true);
        document.removeEventListener("scroll", dismiss, true);
        window.removeEventListener("blur", dismiss);
        window.removeEventListener("resize", dismiss);
      };
    },
    [],
  );
  useLayoutEffect(
    /** Positions the help within the viewport before it paints. @returns Nothing. */ () => {
      const element = bubble.current;
      if (tooltip === undefined || element === null) return;
      const { control } = tooltip;
      const rect = control.getBoundingClientRect();
      const { offsetWidth: width, offsetHeight: height } = element;
      const pointer = tooltip.pointer;
      const gap = 6;
      const x = pointer ? pointer.x - 4 : rect.left;
      const y = pointer
        ? pointer.y > window.innerHeight * 0.75
          ? pointer.y - height - 4
          : pointer.y + 21
        : rect.bottom + height + 2 * gap <= window.innerHeight
          ? rect.bottom + gap
          : rect.top - height - gap;
      const margin = pointer ? 0 : gap;
      element.style.left = Math.max(margin, Math.min(x, window.innerWidth - width - margin)) + "px";
      element.style.top =
        Math.max(margin, Math.min(y, window.innerHeight - height - margin)) + "px";
    },
    [tooltip],
  );
  return tooltip === undefined
    ? null
    : createPortal(
        <div
          className="pointer-events-none fixed top-0 left-0 z-[100] max-w-[min(24rem,calc(100vw_-_12px))] rounded bg-slate-950 px-2 py-1 text-xs break-words text-white shadow"
          ref={bubble}
          role="tooltip"
        >
          {tooltip.text}
        </div>,
        document.body,
      );
}
