/** @fileoverview Shared reference gesture and keyboard handling for the Calc filter editors. */
import { useImperativeHandle, useRef, type Ref, type KeyboardEvent } from "react";
import type { ScFilterOptionsMgr } from "../../../source/ui/dbgui/foptmgr";
import { ScAddress, type ScRange } from "../../../inc/address";
import type { ScPrintReferenceInput } from "../ScPrintAreasDlg";

/** Binds a filter RefEdit and its button to the current grid gesture. @param model - Filter reference owner. @param referenceInput - Sheet reference handler. @param picking - Whether the editor is collapsed. @param onPick - Updates the dialog layout. @param accept - Writes the ordered grid range. @returns Input ref and native completion handlers. */
export function useFilterReference(
  model: ScFilterOptionsMgr,
  referenceInput: Ref<ScPrintReferenceInput>,
  picking: boolean,
  onPick: (active: boolean) => void,
  accept: (range: ScRange) => void,
) {
  const edit = useRef<HTMLInputElement>(null);
  const drag = useRef<
    { anchor: ScAddress; kind: "cell" | "row" | "column"; manual: boolean } | undefined
  >(undefined);
  /** Uses the full range for criteria and its ordered start for copy destinations. @param position - Current worksheet cell. @returns Nothing. */
  function Move(position: ScAddress) {
    const gesture = drag.current;
    if (!gesture) return;
    const range = model.GetReferenceRange(gesture.anchor, position, gesture.kind);
    if (!gesture.manual && !range.aStart.equals(range.aEnd)) onPick(true);
    accept(range);
  }
  useImperativeHandle(
    referenceInput,
    /** Connects the live edit to worksheet selection. @returns Picker actions. */ () => ({
      /** Only the active reference edit can start a gesture. @param position - Anchor cell. @param kind - Worksheet surface. @returns Nothing. */
      Start(position, kind) {
        if (kind === "all") return;
        const field = edit.current;
        if (!field || field.disabled || (!picking && field.ownerDocument.activeElement !== field))
          return;
        drag.current = { anchor: new ScAddress(position), kind, manual: picking };
        Move(position);
      },
      Move,
      /** CanInputDone(false) restores temporary drags only. @returns Nothing. */
      End() {
        const gesture = drag.current;
        if (!gesture) return;
        drag.current = undefined;
        if (!gesture.manual) onPick(false);
        edit.current?.focus();
      },
    }),
  );
  /** Mirrors the button click and forced completion of RefInputDone. @returns Nothing. */
  function toggle() {
    drag.current = undefined;
    edit.current?.focus();
    onPick(!picking);
  }
  /** Keeps Enter and Escape within the collapsed edit and button. @param event - Editor key. @returns Nothing. */
  function onKeyDown(event: KeyboardEvent) {
    if (
      !picking ||
      event.nativeEvent.isComposing ||
      (event.key !== "Enter" && event.key !== "Escape")
    )
      return;
    event.preventDefault();
    event.stopPropagation();
    toggle();
  }
  return { edit, toggle, onKeyDown };
}
