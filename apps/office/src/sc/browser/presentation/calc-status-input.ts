/** @fileoverview VCL status input for Calc fields and the svx slider. */
import type { DOMAttributes, KeyboardEvent } from "react";

/** Dispatches a status command on first press or keyboard click. @param activate - Field action. @param sliderStep - The svx slider handles every press within its image width. @returns Button bindings. */
export function statusPress(
  activate: () => void,
  sliderStep = false,
): DOMAttributes<HTMLButtonElement> {
  return {
    /** Matches StatusBar::MouseButtonDown and the slider's separate button hit test. @param event - Physical press. @returns Nothing. */
    onMouseDown(event) {
      event.preventDefault();
      if (event.button !== 0) return;
      if (sliderStep) {
        const rect = event.currentTarget.getBoundingClientRect();
        if (Math.abs(event.clientX - rect.left - rect.width / 2) > 5) return;
      } else if (event.detail === 2) return;
      activate();
    },
    /** Retains keyboard and assistive activation without redispatch on release. @param event - Button click. @returns Nothing. */
    onClick(event) {
      if (event.detail === 0) activate();
    },
  };
}

/** Anchors keyboard requests to the focused status field. @param event - Field key. @returns Position for a context request. */
export function statusMenuPosition(
  event: KeyboardEvent<HTMLButtonElement>,
): { x: number; y: number } | undefined {
  if (event.nativeEvent.isComposing || event.ctrlKey || event.metaKey || event.altKey) return;
  if (event.shiftKey ? event.key !== "F10" : event.key !== "ContextMenu") return;
  event.preventDefault();
  event.stopPropagation();
  const rect = event.currentTarget.getBoundingClientRect();
  return { x: rect.left, y: rect.top };
}
