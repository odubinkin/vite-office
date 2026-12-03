/** @fileoverview Native Calc input-window visibility and focus slots. */
import { SfxBoolItem } from "../../svl/source/items/cenumitm";
import { SfxInterface } from "../../sfx2/source/control/objface";
import type { CalcInputWindow } from "../browser/controller/calc-input-window";

const FID_TOGGLEINPUTLINE = 26241;
const SID_FOCUS_INPUTLINE = 26089;

/** Active frame child consumed by the Calc input-line slots. */
interface ScInputWindowTarget {
  readonly inputWindow: CalcInputWindow;
}

/** Registers the native Calc input-line commands. @returns Calc slot interface. */
export function createCalcInputWindowInterface(): SfxInterface<ScInputWindowTarget> {
  return new SfxInterface<ScInputWindowTarget>([
    {
      commandUrl: ".uno:InputLineVisible",
      slotId: FID_TOGGLEINPUTLINE,
      label: "Formula Bar",
      getState:
        /** Queries the formula bar child. @param target - Active Calc frame target. @returns Command state. */
        ({ inputWindow }) => ({ enabled: true, checked: inputWindow.IsVisible() }),
      execute:
        /** Applies an explicit child state or toggles it. @param target - Active Calc frame target. @param request - Native slot request. @returns Whether handled. */
        ({ inputWindow }, request) => {
          const item = request.GetArgs().find(
            /** Selects the boolean named for this slot. @param argument - Request item. @returns Whether the item is the visibility argument. */
            (argument) => argument.Which() === FID_TOGGLEINPUTLINE,
          );
          const visible = inputWindow.SetVisible(
            item instanceof SfxBoolItem ? item.GetValue() : !inputWindow.IsVisible(),
          );
          request.AppendItem(new SfxBoolItem(FID_TOGGLEINPUTLINE, visible));
          request.Done();
          return true;
        },
    },
    {
      commandUrl: ".uno:FocusInputLine",
      slotId: SID_FOCUS_INPUTLINE,
      label: "Input Line",
      shortcuts: ["Ctrl+Shift+F2", "Meta+Shift+F2"],
      execute:
        /** Activates the visible formula editor. @param target - Active Calc frame target. @returns Whether handled. */
        ({ inputWindow }) => {
          inputWindow.SwitchToTextWin();
          return true;
        },
    },
  ]);
}
