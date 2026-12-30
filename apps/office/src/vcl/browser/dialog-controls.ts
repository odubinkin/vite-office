/** @fileoverview VCL dlgctrl.cxx keyboard travel for modal inputs and action buttons. */
import { useState, type FocusEvent, type KeyboardEvent } from "react";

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

/** Collects enabled controls for navigation and mnemonic lookup. @param root - Dialog owner. @returns Controls in display order. */
function dialogControls(root: HTMLElement): HTMLElement[] {
  return Array.from(
    root.querySelectorAll<HTMLElement>(
      "input:enabled:not([type=hidden], [hidden]), select:enabled, textarea[aria-keyshortcuts]:enabled, button[data-dialog-preset]:enabled, button[aria-pressed]:enabled:not([tabindex='-1']), button[role=radio][tabindex='0']:enabled, button[aria-keyshortcuts]:enabled, [role=listbox][tabindex='0'][aria-keyshortcuts], .office-dialog-actions button:enabled",
    ),
  );
}

/** Runs an explicit Alt shortcut without taking over a modeless dialog's tab order. @param event - Dialog key. @returns Nothing. */
export function handleDialogMnemonic(event: KeyboardEvent<HTMLElement>): void {
  if (
    !event.altKey ||
    event.defaultPrevented ||
    event.nativeEvent.isComposing ||
    event.ctrlKey ||
    event.metaKey
  )
    return;

  if (event.key.length !== 1 || event.getModifierState("AltGraph")) return;
  const letter = /^[a-z0-9]$/i.test(event.key)
    ? event.key.toUpperCase()
    : event.code.match(/^(?:Key|Digit)([A-Z0-9])$/)?.[1];
  if (!letter) return;
  const controls = dialogControls(event.currentTarget);
  const matches = controls.filter(
    /** Uses explicit resource mnemonics only. @param control - Enabled dialog control. @returns Whether it matches. */
    (control) => control.getAttribute("aria-keyshortcuts") === "Alt+" + letter,
  );
  // ImplControlFocus activates only unique mnemonics. Repeated letters
  // move focus to the next matching control and wrap in dialog order.
  const focus = event.currentTarget.ownerDocument.activeElement;
  const match =
    matches.find(
      /** Finds the next match in document order. @param control - Matching widget. @returns Whether focus precedes it. */ (
        control,
      ) => focus && focus.compareDocumentPosition(control) & Node.DOCUMENT_POSITION_FOLLOWING,
    ) ?? matches[0];
  if (!match) return;
  event.preventDefault();
  event.stopPropagation();
  if (!event.repeat) {
    focusDialogControl(match);
    if (matches.length === 1 && match.matches("button, input[type=radio], input[type=checkbox]"))
      match.click();
  }
}

/** Keeps Tab inside the dialog, arrows within each group, and Alt letters on enabled controls. @param event - Keyboard input from the modal form. @returns Nothing. */
export function handleDialogControls(event: KeyboardEvent<HTMLFormElement>): void {
  if (event.defaultPrevented || event.nativeEvent.isComposing) return;
  // ImplDlgCtrl checks the arrow code before mnemonic dispatch. Keep
  // modified navigation in radio, checkbox and response groups, leaving editing
  // shortcuts to controls that own their own cursor.
  if (!event.key.startsWith("Arrow")) {
    if (event.altKey) return handleDialogMnemonic(event);
    if (event.ctrlKey || event.metaKey) return;
  }
  const form = event.currentTarget;
  const target = event.target;
  if (
    event.key.startsWith("Arrow") &&
    target instanceof Element &&
    target.closest("[data-dialog-cursor]")
  )
    return;
  const step =
    event.key === "ArrowLeft" || event.key === "ArrowUp"
      ? -1
      : event.key === "ArrowRight" || event.key === "ArrowDown"
        ? 1
        : 0;
  const enabled = dialogControls(form);
  // VCL nextInGroup wraps radio travel before Tab collapses the group to one stop.
  if (step && target instanceof HTMLInputElement && target.type === "radio" && target.name) {
    const group = enabled.filter(
      /** Finds visible options owned by this radio group. @param control - Enabled widget. @returns Whether arrows can select it. */
      (control): control is HTMLInputElement =>
        control instanceof HTMLInputElement &&
        control.type === "radio" &&
        control.name === target.name &&
        control.form === target.form &&
        !control.closest("[hidden], [inert]") &&
        control.checkVisibility?.({ visibilityProperty: true }) !== false,
    );
    const current = group.indexOf(target);
    if (current < 0) return;
    event.preventDefault();
    event.stopPropagation();
    const option = group[(current + step + group.length) % group.length];
    if (option) {
      focusDialogControl(option);
      if (!option.checked) option.click();
    }
    return;
  }
  const controls = enabled.filter(
    /** Tab enters a named radio group at its selection, while mnemonics can select any choice. @param control - Enabled widget. @returns Whether this key can reach it. */
    (control) =>
      !(control instanceof HTMLInputElement) ||
      control.type !== "radio" ||
      !control.name ||
      control.checked,
  );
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
  } else if (target instanceof HTMLElement) {
    if (
      ((event.shiftKey || event.ctrlKey || event.metaKey || event.altKey) &&
        !target.matches(
          'input[type="checkbox"], button[data-dialog-preset], .office-dialog-actions button',
        )) ||
      target.matches('select, [role="listbox"], [role="radio"]') ||
      (target instanceof HTMLInputElement && target.type !== "checkbox")
    )
      return;
    if (!step) return;
    const sibling = controls[index + step];
    const group = 'fieldset, [role="group"], .office-dialog-actions';
    if (sibling?.closest(group) === target.closest(group)) next = sibling;
  } else return;
  event.preventDefault();
  event.stopPropagation();
  if (next) focusDialogControl(next);
}

/** Identifies Enter from a radio choice, regardless of modifiers. @param event - Form key. @returns Whether VCL routes this to the default button. */
function radioReturn(event: KeyboardEvent<HTMLFormElement>): boolean {
  return (
    event.key === "Enter" &&
    event.target instanceof HTMLInputElement &&
    event.target.type === "radio"
  );
}

/** Finds the enabled default response for radio activation. @param form - Owning dialog form. @returns The available submit button. */
function defaultResponse(form: HTMLFormElement) {
  return form.querySelector<HTMLButtonElement>('button[type="submit"]:enabled');
}

/** Distinguishes response buttons from buttons used as cursor stops inside a grid or ruler. @param target - Focused widget. @returns Whether Enter or Space clicks this button. */
function isDialogButton(target: EventTarget): target is HTMLButtonElement {
  return target instanceof HTMLButtonElement && !target.closest("[data-dialog-cursor]");
}

/** Tracks checkbox presses and optionally holds button responses until key release. @param onCancel - Enables response handling for simple confirmation forms. @returns Form handlers and visual button state. */
export function useDialogButtonKeys(onCancel?: () => void) {
  const [pressed, setPressed] = useState<{
    key: string;
    cancel?: boolean;
    buttonValue?: string | undefined;
  }>();
  /** Tracks Space on checkboxes and buttons until release or cancellation. @param event - Dialog key. @returns Whether to handle the response here. */
  function responseKey(event: KeyboardEvent<HTMLFormElement>): boolean {
    if (event.key === " " && event.target instanceof HTMLInputElement)
      return event.target.type === "checkbox";
    if (event.key === "Escape") return Boolean(pressed || onCancel);
    if (radioReturn(event)) return true;
    // Forms with editable fields keep their existing submission and cancellation logic.
    return (
      Boolean(onCancel) &&
      (event.key === "Enter" || (event.key === " " && isDialogButton(event.target)))
    );
  }
  return {
    heldCancel: pressed?.cancel,
    heldButtonValue: pressed?.buttonValue,
    handlers: {
      /** Escape disarms either held button without answering the question. @param event - Dialog key. @returns Nothing. */
      onKeyDownCapture(event: KeyboardEvent<HTMLFormElement>) {
        if (!responseKey(event)) return handleDialogControls(event);
        if (event.defaultPrevented || event.nativeEvent.isComposing) return;
        event.preventDefault();
        event.stopPropagation();
        if (event.repeat) return;
        const key = event.key;
        if (radioReturn(event) && !defaultResponse(event.currentTarget)) return;
        if (key === " ") {
          if (event.shiftKey || event.altKey || event.ctrlKey || event.metaKey) return;
          if (event.target instanceof HTMLInputElement) {
            // A checkbox press can be disarmed without pressing either response button.
            setPressed({ key });
            return;
          }
        }
        const cancel =
          key === "Escape" || (isDialogButton(event.target) && event.target.value !== "accept");
        // Escape targets Cancel even when an auxiliary button such as Help has focus.
        const buttonValue =
          key !== "Escape" && isDialogButton(event.target) ? event.target.value : undefined;
        setPressed(key === "Escape" && pressed ? undefined : { key, cancel, buttonValue });
      },
      /** Losing focus cancels a pending click. @returns Nothing. */
      onBlur() {
        setPressed(undefined);
      },
      /** Dispatches only a matching release. @param event - Dialog key. @returns Nothing. */
      onKeyUpCapture(event: KeyboardEvent<HTMLFormElement>) {
        if (!responseKey(event)) return;
        event.preventDefault();
        event.stopPropagation();
        if (pressed?.key !== event.key) return;
        setPressed(undefined);
        if (event.key === "Escape") onCancel?.();
        else if (
          isDialogButton(event.target) ||
          (event.key === " " && event.target instanceof HTMLInputElement)
        )
          event.target.click();
        else if (radioReturn(event)) defaultResponse(event.currentTarget)?.click();
        else event.currentTarget.requestSubmit();
      },
    },
  };
}
