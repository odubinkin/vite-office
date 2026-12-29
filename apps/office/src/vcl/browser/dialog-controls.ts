/** @fileoverview VCL dlgctrl.cxx keyboard travel for modal inputs and action buttons. */
import type { FocusEvent, KeyboardEvent } from "react";

/** Reveals the whole option when keyboard focus reaches a checkbox or radio in a scrolling dialog. @param event - Focused control. @returns Nothing. */
export function revealDialogOption(event: FocusEvent<HTMLFieldSetElement>): void {
  if (event.target.matches(":focus-visible"))
    event.target.closest("label")?.scrollIntoView?.({ block: "nearest", inline: "nearest" });
}

/** Selects editable text on VCL keyboard travel, preserving pointer caret placement. @param control - Next focus owner. @returns Nothing. */
function focusDialogControl(control: HTMLElement): void {
  control.focus();
  if (
    control instanceof HTMLInputElement &&
    !control.readOnly &&
    (control.type === "text" || control.type === "number")
  )
    control.select();
}

/** Keeps Tab inside the dialog, arrows within each group, and Alt letters on enabled controls. @param event - Keyboard input from the modal form. @returns Nothing. */
export function handleDialogControls(event: KeyboardEvent<HTMLFormElement>): void {
  if (event.defaultPrevented || event.nativeEvent.isComposing || event.ctrlKey || event.metaKey)
    return;
  const form = event.currentTarget;
  const target = event.target;
  const controls = Array.from(
    form.querySelectorAll<HTMLElement>(
      "input:enabled:not([type=hidden], [hidden]), select:enabled, button[aria-pressed]:enabled, button[role=radio][tabindex='0']:enabled, button[aria-keyshortcuts]:enabled, [role=listbox][tabindex='0'][aria-keyshortcuts], .office-dialog-actions button:enabled",
    ),
  ).filter(
    /** Tab enters a named radio group at its selection, while mnemonics can select any choice. @param control - Enabled widget. @returns Whether this key can reach it. */
    (control) =>
      event.altKey ||
      !(control instanceof HTMLInputElement) ||
      control.type !== "radio" ||
      !control.name ||
      control.checked,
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
      focusDialogControl(match);
      if (match.matches("button, input[type=radio], input[type=checkbox]")) match.click();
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
    if (
      target.matches('select, [role="listbox"], [role="radio"]') ||
      (target instanceof HTMLInputElement && target.type !== "checkbox")
    )
      return;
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
  if (next) focusDialogControl(next);
}
