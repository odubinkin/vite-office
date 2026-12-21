/** @fileoverview Supplies one native physical viewport binding for the entire Writer workbench. */
import { useEffect, type RefObject } from "react";
import { SwTextCursor } from "../../source/core/text/itrtxt";
import type { SwView } from "../../source/uibase/uiview/view";
import type { SwVisiblePageNumbers } from "../../source/uibase/uiview/viewmdi";
import { getWriterCaretRect, queueWriterCursorReveal } from "./writer-cursor-reveal";

/** Resolves the actual vertical clipping bounds for the editing surface. @param host - Mounted Writer editing host. @param window - Owner window. @returns Visible vertical interval. */
function getVerticalClip(host: HTMLElement, window: Window): { top: number; bottom: number } {
  let top = 0;
  let bottom = window.innerHeight;
  for (let parent = host.parentElement; parent; parent = parent.parentElement) {
    if (!/^(auto|scroll|hidden|clip)$/u.test(window.getComputedStyle(parent).overflowY)) continue;
    const bounds = parent.getBoundingClientRect();
    top = Math.max(top, bounds.top + parent.clientTop);
    bottom = Math.min(bottom, bounds.top + parent.clientTop + parent.clientHeight);
  }
  return { top, bottom };
}

/** Reads the displayed page interval through the browser's actual scroll clipping. @param host - Mounted Writer editing host. @param window - Owner window. @returns Visible physical page range. */
function getVisiblePages(host: HTMLElement, window: Window): SwVisiblePageNumbers | undefined {
  const { top, bottom } = getVerticalClip(host, window);
  let first: number | undefined;
  let last: number | undefined;
  for (const page of host.querySelectorAll<HTMLElement>("[data-writer-page]")) {
    const bounds = page.getBoundingClientRect();
    if (bounds.bottom <= top || bounds.top >= bottom || bounds.height <= 0) continue;
    const number = Number(page.dataset.writerPage);
    first ??= number;
    last = number;
  }
  return first === undefined || last === undefined ? undefined : { first, last };
}

/** Registers the editing viewport independently of the status bar and Navigator. @param view - Writer command owner. @param editingHost - Mounted document surface. @returns Nothing. */
export function useWriterPageViewport(
  view: SwView,
  editingHost: RefObject<HTMLElement | null>,
): void {
  useEffect(
    /** Owns viewport notifications for the entire workbench lifetime. @returns Listener cleanup. */ () => {
      const element = editingHost.current;
      if (!element?.ownerDocument.defaultView) return;
      const host = element;
      const browser = element.ownerDocument.defaultView;
      let visible: SwVisiblePageNumbers | undefined;
      let cancelReveal: (() => void) | undefined;

      /** Reports the physical interval at the instant a native slot reads it. @returns Visible pages. */
      function read(): SwVisiblePageNumbers | undefined {
        return getVisiblePages(host, browser);
      }

      /** Invalidates bindings when the painted physical interval changes. @returns Nothing. */
      function sync(): void {
        const current = read();
        if (current?.first === visible?.first && current?.last === visible?.last) return;
        visible = current;
        view.UpdatePageViewport();
      }

      view.SetNavigationViewport({
        GetVisiblePageNumbers: read,
        IsCursorVisible:
          /** Distinguishes a visible page from a caret scrolled outside that page's visible portion. @returns Whether the browser can see the projected caret. */ () => {
            const caret = getWriterCaretRect(host, !SwTextCursor.IsRightMargin());
            if (!caret) return undefined;
            const { top, bottom } = getVerticalClip(host, browser);
            const canvas = host.closest<HTMLElement>('[data-layout-mode="paged"]');
            if (canvas?.clientWidth) {
              const left = canvas.getBoundingClientRect().left + canvas.clientLeft;
              if (caret.right < left || caret.left >= left + canvas.clientWidth) return false;
            }
            return caret.bottom > top && caret.top < bottom;
          },
        GoToPage:
          /** Reveals the corresponding painted physical page without moving the model cursor. @param number - Selected physical page. @returns Nothing. */ (
            number,
          ) => {
            cancelReveal?.();
            cancelReveal = queueWriterCursorReveal(editingHost, number);
          },
      });
      const initial = browser.requestAnimationFrame(sync);
      browser.addEventListener("scroll", sync, true);
      browser.addEventListener("resize", sync);
      return /** Removes this view's original physical viewport binding. @returns Nothing. */ () => {
        cancelReveal?.();
        browser.cancelAnimationFrame(initial);
        browser.removeEventListener("scroll", sync, true);
        browser.removeEventListener("resize", sync);
        view.SetNavigationViewport();
      };
    },
    [editingHost, view],
  );
}
