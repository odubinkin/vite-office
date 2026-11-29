/** @fileoverview Calc's Sfx Sidebar child registration and native View menu command. */
import { SfxInterface } from "../../../sfx2/source/control/objface";
import { createSfxShell, type SfxShell } from "../../../sfx2/source/control/shell";

/** Registered Sfx Sidebar child window command. */
export const SIDEBAR_COMMAND = ".uno:Sidebar";

/** Registered Calc Navigator child window command. */
export const NAVIGATOR_COMMAND = ".uno:Navigator";

/** Creates the Calc frame's original Sidebar child control. @param invalidate - Active Sfx invalidation callback. @param shortcuts - Configured Sidebar shortcuts. @param navigatorShortcuts - Configured Navigator shortcuts. @returns Bound Sfx shell. */
export function createCalcSidebarShell(
  invalidate: () => void,
  shortcuts: readonly string[],
  navigatorShortcuts: readonly string[],
): SfxShell {
  const child = { visible: true, navigator: false };
  return createSfxShell(
    child,
    new SfxInterface<typeof child>([
      {
        slotId: 10336,
        commandUrl: SIDEBAR_COMMAND,
        shortcuts,
        label: "Sidebar",
        /** Reports the native child-window visibility. @param target - Sidebar child. @returns Checked state. */
        getState: (target) => ({ enabled: true, checked: target.visible }),
        /** Toggles the native sidebar child's visibility. @param target - Sidebar child. @param request - Native request. @returns Nothing. */
        execute: (target, request) => {
          target.visible = !target.visible;
          request.Done();
          invalidate();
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
          invalidate();
        },
      },
    ]),
  );
}
