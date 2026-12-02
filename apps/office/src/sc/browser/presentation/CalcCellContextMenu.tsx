/** @fileoverview Native Calc cell popup over the active grid position and shared command presenter. */
import { useEffect, useState, type RefObject } from "react";
import type { BrowserCommandSource } from "../../../framework/browser/presentation/command-surface";
import type { SfxViewFrame } from "../../../sfx2/source/view/viewfrm";
import { CommandPopupMenu } from "../../../framework/browser/presentation/CommandPopupMenu";
import { selectAvailableMenuItems } from "../../../framework/browser/presentation/available-menu-items";
import {
  calcAuditingPopupItems,
  calcCellPopupItems,
  getCalcPopupCommandResource,
} from "../../uiconfig/scalc/menubar/menubar";
import type { CalcViewController } from "../controller/calc-view-controller";
import { resolveCalcCommandArguments } from "./calc-workbench-keys";

/** Connects the cell popup only within this frame's admitted grid.
 * @param props - Active view ports.
 * @param props.root - Actual Calc workspace.
 * @param props.controller - Native Calc selection owner.
 * @param props.source - Active Sfx command source.
 * @param props.frame - Original popup dispatch frame.
 * @param props.inactive - Another owner currently has the grid.
 * @returns Native cell popup if open.
 */
export function CalcCellContextMenu({
  root,
  controller,
  source,
  frame,
  inactive,
}: {
  readonly root: RefObject<HTMLElement | null>;
  readonly controller: CalcViewController;
  readonly source: BrowserCommandSource;
  readonly frame: SfxViewFrame<CalcViewController>;
  readonly inactive: boolean;
}): React.JSX.Element | null {
  const [popup, setPopup] = useState<{
    position: { x: number; y: number };
    view: CalcViewController["viewData"];
    auditing: boolean;
  }>();
  useEffect(
    /** Binds the native context request to this workspace and its actual grid. @returns Listener cleanup. */
    () => {
      const workspace = root.current;
      if (!workspace || inactive) return;
      /** Resolves the popup from the active native shell stack. @param x - Browser horizontal anchor. @param y - Browser vertical anchor. @returns Nothing. */
      function show(x: number, y: number): void {
        frame.GetDispatcher().ExecutePopup(
          /** Projects the original registered popup. @param name - Native popup resource. @returns Nothing. */
          (name) =>
            setPopup({ position: { x, y }, view: controller.viewData, auditing: name === "audit" }),
        );
      }
      /** Preserves an existing mark that contains the clicked cell. @param event - Native context request. @returns Nothing. */
      function open(event: MouseEvent): void {
        if (
          !(event.target instanceof HTMLElement) ||
          event.target.closest('input,textarea,[contenteditable="plaintext-only"]')
        )
          return;
        const grid = event.target.closest<HTMLElement>('[role="grid"]');
        if (!grid) return;
        const cell = event.target.closest<HTMLElement>("[data-calc-column][data-calc-row]");
        if (cell) {
          const col = Number(cell.dataset.calcColumn),
            row = Number(cell.dataset.calcRow);
          if (
            !controller.viewData.GetMarkData().IsCellMarked(col, row) &&
            !controller.Select(col, row)
          )
            return;
        }
        event.preventDefault();
        const corner = cell?.getBoundingClientRect() ?? grid.getBoundingClientRect();
        show(event.clientX || corner.left, event.clientY || corner.bottom);
      }
      /** Opens the active sheet context popup at the keyboard cursor. @param event - Keyboard context request. @returns Nothing. */
      function openFromKeyboard(event: KeyboardEvent): void {
        if (
          event.ctrlKey ||
          event.metaKey ||
          event.altKey ||
          event.isComposing ||
          event.defaultPrevented
        )
          return;
        if (!(
          (event.key === "ContextMenu" && !event.shiftKey) ||
          (event.key === "F10" && event.shiftKey)
        ))
          return;
        if (
          !(event.target instanceof HTMLElement) ||
          event.target.closest('input,textarea,[contenteditable="plaintext-only"]')
        )
          return;
        const grid = event.target.closest<HTMLElement>('[role="grid"]');
        if (!grid) return;
        const active = grid.getAttribute("aria-activedescendant");
        const cell = active ? grid.ownerDocument.getElementById(active) : null;
        const corner = (cell ?? grid).getBoundingClientRect();
        event.preventDefault();
        show(corner.right, corner.bottom);
      }
      workspace.addEventListener("contextmenu", open);
      workspace.addEventListener("keydown", openFromKeyboard);
      return /** Removes the grid context listeners on unmount. @returns Nothing. */ () => {
        workspace.removeEventListener("contextmenu", open);
        workspace.removeEventListener("keydown", openFromKeyboard);
      };
    },
    [controller, frame, inactive, root],
  );
  if (
    inactive ||
    !popup ||
    popup.view !== controller.viewData ||
    popup.auditing !== controller.GetViewShell().IsAuditShell()
  )
    return null;
  return (
    <CommandPopupMenu
      ariaLabel={popup.auditing ? "Calc Detective context menu" : "Calc cell context menu"}
      commandSource={source}
      position={popup.position}
      resolveArguments={resolveCalcCommandArguments}
      getCommandResource={getCalcPopupCommandResource}
      items={
        popup.auditing
          ? calcAuditingPopupItems
          : selectAvailableMenuItems(calcCellPopupItems, source)
      }
      onClose={/** Closes the active cell popup. @returns Nothing. */ () => setPopup(undefined)}
    />
  );
}
