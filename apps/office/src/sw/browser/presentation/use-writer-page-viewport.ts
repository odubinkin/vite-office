/** @fileoverview Supplies one native physical viewport binding for the entire Writer workbench. */
import { useEffect, type RefObject } from "react";
import { SwTextCursor } from "../../source/core/text/itrtxt";
import type { SwView } from "../../source/uibase/uiview/view";
import type { SwVisiblePageNumbers } from "../../source/uibase/uiview/viewmdi";
import {
  alignWriterPage,
  getWriterCaretRect,
  queueWriterCursorReveal,
} from "./writer-cursor-reveal";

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

      const canvas = host.closest<HTMLElement>('[data-layout-mode="paged"]');
      let partialX = 0,
        partialY = 0;
      /** Applies the Writer scrollbar line size and SwView::PhyPageUp/Down. @param event - Discrete browser scroll request. @returns Nothing. */
      function wheel(event: WheelEvent): void {
        if (
          !canvas ||
          event.defaultPrevented ||
          !event.cancelable ||
          event.ctrlKey ||
          event.metaKey ||
          event.altKey ||
          canvas.closest("[inert]") ||
          (event.target instanceof Element &&
            event.target.closest('textarea,input,[role="listbox"]'))
        )
          return;
        const mode = event.deltaMode;
        if (mode !== WheelEvent.DOM_DELTA_LINE && mode !== WheelEvent.DOM_DELTA_PAGE) return;
        const dx = event.deltaX || (event.shiftKey ? event.deltaY : 0);
        const dy = event.shiftKey ? 0 : event.deltaY;
        if (!dx && !dy) return;
        event.preventDefault();
        if (mode === WheelEvent.DOM_DELTA_PAGE) {
          const first = read()?.first;
          if (first !== undefined) {
            const step = Math.sign(dy || dx);
            const pages = view.GetLayout().GetFormattedPages();
            let target = first + step;
            while (pages[target - 1]?.empty) target += step;
            if (pages[target - 1]) alignWriterPage(host, target);
          }
          return;
        }
        // SwScrollbar::DocSzChgd uses 250 twips per line at 15 twips
        // per CSS pixel. Keep subpixel motion across integer DOM offsets.
        const line = 250 / 15;
        if (dx) {
          const x = canvas.scrollLeft + dx * line + partialX;
          canvas.scrollLeft = x;
          partialX = Math.abs(x - canvas.scrollLeft) < 1 ? x - canvas.scrollLeft : 0;
        }
        if (dy) {
          const y = canvas.scrollTop + dy * line + partialY;
          canvas.scrollTop = y;
          partialY = Math.abs(y - canvas.scrollTop) < 1 ? y - canvas.scrollTop : 0;
        }
      }
      canvas?.addEventListener("wheel", wheel, { passive: false });
      view.SetNavigationViewport({
        GetVisiblePageNumbers: read,
        GetCursorPage:
          /** Resolves the current physical copy even after a menu takes focus. @param nodeIndex - Shell point node. @returns Page if the selection still belongs to the node. */
          (nodeIndex) => {
            const node = host.ownerDocument.getSelection()?.focusNode;
            const element = node instanceof Element ? node : node?.parentElement;
            const paragraph = element?.closest<HTMLElement>("[data-writer-paragraph-id]");
            if (
              !paragraph ||
              !host.contains(paragraph) ||
              Number(paragraph.dataset.writerNodeIndex) !== nodeIndex
            )
              return;
            const page = paragraph.closest<HTMLElement>("[data-writer-page]")?.dataset.writerPage;
            return page ? Number(page) : undefined;
          },
        IsCursorVisible:
          /** Distinguishes a visible page from a caret scrolled outside that page's visible portion. @returns Whether the browser can see the projected caret. */ () => {
            const caret = getWriterCaretRect(host, !SwTextCursor.IsRightMargin());
            if (!caret) return undefined;
            const { top, bottom } = getVerticalClip(host, browser);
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
        canvas?.removeEventListener("wheel", wheel);
        browser.cancelAnimationFrame(initial);
        browser.removeEventListener("scroll", sync, true);
        browser.removeEventListener("resize", sync);
        view.SetNavigationViewport();
      };
    },
    [editingHost, view],
  );
}
