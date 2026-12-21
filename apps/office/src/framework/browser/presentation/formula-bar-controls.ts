/** @fileoverview Shared sw/res/sc20556–8 and sc/res/sc26047,50,51 images from Colibre links.txt. */
import type { KeyboardEvent } from "react";
import functions from "../../../icon-themes/colibre_svg/cmd/sc_dbviewfunctions.svg";
import cancel from "../../../icon-themes/colibre_svg/cmd/sc_cancel.svg";
import apply from "../../../icon-themes/colibre_svg/cmd/sc_ok.svg";
import { glyph } from "./colibre-icon";

export const FormulaFunctions = glyph(functions);
export const FormulaCancel = glyph(cancel);
export const FormulaAccept = glyph(apply);

/** Opens the dropdown part of a horizontal ToolBox item on the same keys as ToolBox::KeyInput. @param event - Focused formula button or split group. @returns Nothing. */
export function openFormulaDropdown(event: KeyboardEvent<HTMLElement>): void {
  if (
    event.defaultPrevented ||
    event.nativeEvent.isComposing ||
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    !["ArrowDown", "ArrowUp", " "].includes(event.key)
  )
    return;
  const control = event.currentTarget;
  const trigger =
    control instanceof HTMLButtonElement
      ? control
      : control.querySelector<HTMLButtonElement>('button[aria-haspopup="menu"]');
  if (!trigger || trigger.disabled || trigger.getAttribute("aria-expanded") !== "false") return;
  event.preventDefault();
  trigger.click();
}
