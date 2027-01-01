/** @fileoverview Exercises Writer key sequences that can arrive within a single browser frame. */
import type { Page } from "@playwright/test";

/** Reverses a page step before the browser can paint. @param page - Writer tab. @returns Text reached by PageDown, or null if the caret did not move. */
export function reverseWriterPageStep(page: Page) {
  return page.evaluate(
    /** Dispatches both page keys in a single task. @returns Intermediate caret text. */ () => {
      const selection = window.getSelection();
      if (!selection) throw Error("Missing Writer selection");
      const { focusNode, focusOffset } = selection;
      const press =
        /** Sends one key to the focused editor. @param key - Page key. @returns Whether the event was handled. */ (
          key: string,
        ) =>
          !document.activeElement?.dispatchEvent(
            new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }),
          );
      if (!press("PageDown")) throw Error("Unhandled PageDown");
      const moved = selection.focusNode !== focusNode || selection.focusOffset !== focusOffset;
      const text = selection.focusNode?.textContent;
      if (!press("PageUp")) throw Error("Unhandled PageUp");
      return moved ? text : null;
    },
  );
}
