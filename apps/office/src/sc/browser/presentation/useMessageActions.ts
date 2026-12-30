/** @fileoverview Calc message responses follow the focused VCL push button. */
import { useState, type FocusEvent } from "react";
import { useDialogMnemonics } from "../../../vcl/browser/dialog-mnemonics";
import { useDialogButtonKeys } from "../../../vcl/browser/dialog-controls";

/** Tracks the highlighted answer independently of the caller's default. @param cancel - Dismissal callback. @param defaultCancel - Whether rejection is the default. @returns Form and action bindings. */
export function useMessageActions(cancel: () => void, defaultCancel: boolean) {
  const [highlightCancel, setHighlightCancel] = useState(defaultCancel);
  const { caption, onKeyDown, onKeyUp } = useDialogMnemonics();
  const { handlers, heldCancel } = useDialogButtonKeys(cancel);
  return {
    caption,
    heldCancel,
    handlers: { ...handlers, onKeyDown, onKeyUp },
    actions: {
      /** Highlight the focused response. @param event - Focused button. @returns Nothing. */
      onFocus(event: FocusEvent<HTMLDivElement>) {
        setHighlightCancel(event.target.getAttribute("value") !== "accept");
      },
      /** Restore the default on leaving the button row. @param event - Focus change. @returns Nothing. */
      onBlur(event: FocusEvent<HTMLDivElement>) {
        if (!event.currentTarget.contains(event.relatedTarget)) setHighlightCancel(defaultCancel);
      },
    },
    /** Styles the current VCL default. @param reject - Whether this is a negative response. @returns Button classes. */
    buttonClass(reject: boolean) {
      return (
        (reject === highlightCancel ? "office-dialog-primary" : "office-dialog-secondary") +
        " data-[held=true]:brightness-90"
      );
    },
  };
}
