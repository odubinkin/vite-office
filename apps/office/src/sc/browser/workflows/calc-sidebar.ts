/** @fileoverview Calc's Sfx Sidebar child registration and native View menu command. */
import type { SidebarDeckState } from "../../../sfx2/browser/presentation/SidebarDeck";
import { CreateInsertFunctionSlot } from "./calc-function-insertion";
import type { CalcViewController } from "../controller/calc-view-controller";
import { SfxInterface } from "../../../sfx2/source/control/objface";
import { createSfxShell, type SfxShell } from "../../../sfx2/source/control/shell";

/** Registered Sfx Sidebar child window command. */
export const SIDEBAR_COMMAND = ".uno:Sidebar";

/** Registered Calc Navigator child window command. */
export const NAVIGATOR_COMMAND = ".uno:Navigator";

/** Original Function List command bringing the Functions panel into view. */
export const FUNCTION_BOX_COMMAND = ".uno:FunctionBox";

/** View-owned native sidebar child state, shared by commands and the tab rail. */
export class CalcSidebarController {
  visible = true;
  navigator = false;
  deck: SidebarDeckState = { styles: false, open: false };
  functionFocus = 0;

  /** Connects the child to the active Sfx invalidation owner. @param invalidate - Frame invalidation. @returns Sidebar child. */
  constructor(readonly invalidate: () => void) {}

  /** Applies a native deck activation or closure. @param deck - Active deck and openness. @param focusFunctions - Move focus to the Functions control even if already selected. @returns Nothing. */
  SetDeck(deck: SidebarDeckState, focusFunctions = false): void {
    const enterFunctions =
      deck.styles && deck.open && (focusFunctions || !this.deck.styles || !this.deck.open);
    this.deck = deck;
    if (enterFunctions) this.functionFocus++;
    this.invalidate();
  }
}

/** Creates the Calc frame's Sidebar child control. @param child - Active Calc Sidebar. @param controller - Actual worksheet view. @param canInsert - Whether the worksheet edit is available. @param shortcuts - Sidebar shortcuts. @param navigatorShortcuts - Navigator shortcuts. @returns Bound Sfx shell. */
export function createCalcSidebarShell(
  child: CalcSidebarController,
  controller: CalcViewController,
  canInsert: () => boolean,
  shortcuts: readonly string[],
  navigatorShortcuts: readonly string[],
): SfxShell {
  return createSfxShell(
    child,
    new SfxInterface<typeof child>([
      {
        slotId: 10336,
        commandUrl: SIDEBAR_COMMAND,
        shortcuts,
        label: "Sidebar",
        /** Reports the native child-window visibility. @param target - Sidebar child. @returns Checked state. */
        getState: (target) => ({ enabled: true, checked: target.visible, value: target.deck }),
        /** Toggles the native sidebar child's visibility. @param target - Sidebar child. @param request - Native request. @returns Nothing. */
        execute: (target, request) => {
          target.visible = !target.visible;
          request.Done();
          target.invalidate();
        },
      },
      {
        slotId: 10366,
        commandUrl: NAVIGATOR_COMMAND,
        shortcuts: navigatorShortcuts,
        label: "Navigator",
        /** Reports whether Navigator is open. @param target - Sidebar child. @returns Native checked state. */
        getState: (target) => ({ enabled: true, checked: target.navigator }),
        /** Toggles the independent Navigator child. @param target - Sidebar child. @param request - Native request. @returns Nothing. */
        execute: (target, request) => {
          target.navigator = !target.navigator;
          request.Done();
          target.invalidate();
        },
      },
      {
        slotId: 26248,
        commandUrl: FUNCTION_BOX_COMMAND,
        label: "Function List",
        /** Checks original panel visibility and supplies its focus request. @param target - Sidebar child. @returns Bindings state. */
        getState: (target) => ({
          enabled: true,
          checked: target.visible && target.deck.styles && target.deck.open,
          value: target.functionFocus,
        }),
        /** Shows the original Functions panel even from a hidden sidebar. @param target - Sidebar child. @param request - Source command. @returns Nothing. */
        execute: (target, request) => {
          target.visible = true;
          target.SetDeck({ styles: true, open: true }, true);
          request.Done();
        },
      },
      CreateInsertFunctionSlot<typeof child>(controller, canInsert),
    ]),
  );
}
