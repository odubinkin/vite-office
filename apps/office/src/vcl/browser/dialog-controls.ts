/** @fileoverview VCL dlgctrl.cxx keyboard travel for modal inputs and action buttons. */
import type { KeyboardEvent } from "react";

/** Keeps Tab inside the dialog, arrows within each group, and Alt letters on enabled controls. @param event - Keyboard input from the modal form. @returns Nothing. */
export function handleDialogControls(event: KeyboardEvent<HTMLFormElement>): void {
  if (event.defaultPrevented || event.nativeEvent.isComposing || event.ctrlKey || event.metaKey)
    return;
  const form = event.currentTarget;
  const target = event.target;
  const controls = Array.from(
    form.querySelectorAll<HTMLInputElement | HTMLButtonElement>(
      "input:enabled:not([type=hidden]), button[aria-keyshortcuts]:enabled, .office-dialog-actions button:enabled",
    ),
  );
  if (event.altKey) {
    if (event.key.length !== 1 || event.getModifierState("AltGraph")) return;
    const letter = /^[a-z]$/i.test(event.key)
      ? event.key.toUpperCase()
      : event.code.match(/^Key([A-Z])$/)?.[1];
    if (!letter) return;
    const match = controls.find(
      /** Uses explicit resource mnemonics only. @param control - Enabled dialog control. @returns Whether it matches. */
      (control) => control.getAttribute("aria-keyshortcuts") === "Alt+" + letter,
    );
    if (!match) return;
    event.preventDefault();
    event.stopPropagation();
    if (!event.repeat) {
      match.focus();
      match.click();
    }
    return;
  }
  if (event.key === "Enter" && target instanceof HTMLInputElement && target.type === "checkbox") {
    event.preventDefault();
    event.stopPropagation();
    form.requestSubmit();
    return;
  }
  const index = controls.findIndex(
    /** Identifies the key owner. @param control - Enabled control. @returns Whether focused. */
    (control) => control === target,
  );
  if (index < 0) return;
  let next: HTMLElement | undefined;
  if (event.key === "Tab") {
    next = controls[(index + (event.shiftKey ? -1 : 1) + controls.length) % controls.length];
  } else if (!event.shiftKey && target instanceof HTMLElement) {
    if (target instanceof HTMLInputElement && target.type !== "checkbox") return;
    const step =
      event.key === "ArrowLeft" || event.key === "ArrowUp"
        ? -1
        : event.key === "ArrowRight" || event.key === "ArrowDown"
          ? 1
          : 0;
    if (!step) return;
    const sibling = controls[index + step];
    const group = 'fieldset, [role="group"], .office-dialog-actions';
    if (sibling?.closest(group) === target.closest(group)) next = sibling;
  } else return;
  event.preventDefault();
  event.stopPropagation();
  next?.focus();
}
