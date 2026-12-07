/** @fileoverview Native Calc Fill Cells direction slots owned by the worksheet shell. */
import type { SfxSlotDefinition } from "../../sfx2/source/control/msg";
import { SfxInterface } from "../../sfx2/source/control/objface";
import { FillDir } from "../inc/global";
import { ExecuteAutoFill, FID_FILL_AUTO } from "../source/ui/view/cellsh1.autofill";
import type { ScViewData } from "../source/ui/view/viewdata";
import type { ScTabViewShell } from "../source/ui/view/tabvwsh4";
import { CanFillSimple } from "../source/ui/view/viewfun2";

/** Actual view services needed by the original fill commands. */
interface ScFillTarget {
  readonly viewData: ScViewData;
  GetViewShell(): ScTabViewShell;
  Commit(): boolean;
  Changed(): void;
}

const directions = [
  [".uno:FillDown", 26224, "Fill Down", FillDir.FILL_TO_BOTTOM],
  [".uno:FillRight", 26225, "Fill Right", FillDir.FILL_TO_RIGHT],
  [".uno:FillUp", 26226, "Fill Up", FillDir.FILL_TO_TOP],
  [".uno:FillLeft", 26227, "Fill Left", FillDir.FILL_TO_LEFT],
] as const;

/** Registers the original directional worksheet fill commands. @param fillDownKeys - Pinned Fill Down accelerators. @returns Slot interface. */
export function createCalcFillInterface(
  fillDownKeys: readonly string[],
): SfxInterface<ScFillTarget> {
  return new SfxInterface<ScFillTarget>([
    ...directions.map<SfxSlotDefinition<ScFillTarget>>(
      /** Binds one direction to native fill state and execution. @param slot - Source command, ID, label and direction. @returns Sfx slot. */
      ([commandUrl, slotId, label, direction]) => ({
        commandUrl,
        slotId,
        label,
        shortcuts: direction === FillDir.FILL_TO_BOTTOM ? fillDownKeys : [],
        getState:
          /** Reads source worksheet block admission. @param target - Active view. @returns Native slot state. */
          (target) => ({ enabled: CanFillSimple(target.viewData, direction) }),
        execute:
          /** Executes the view fill and invalidates cell contents shown in the input line. @param target - Active view. @param request - Original dispatch request. @returns Whether handled. */
          (target, request) => {
            if (!target.Commit()) return false;
            if (target.GetViewShell().FillSimple(direction)) target.Changed();
            request.Done();
            return true;
          },
      }),
    ),
    {
      commandUrl: ".uno:AutoFill",
      slotId: FID_FILL_AUTO,
      label: "AutoFill Data Series: automatic",
      execute:
        /** Applies the native AutoFill request to the current sheet and updates cell content UI. @param target - Live worksheet. @param request - Original AutoFill items. @returns Whether cells were filled. */
        (target, request) => {
          if (!target.Commit()) return false;
          const changed = ExecuteAutoFill(target.GetViewShell(), request);
          if (changed) target.Changed();
          return changed;
        },
    },
  ]);
}
