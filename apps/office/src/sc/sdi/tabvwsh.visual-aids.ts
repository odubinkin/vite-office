/** @fileoverview Calc view-shell slots for the two native application display aids. */
import { SfxBoolItem } from "../../svl/source/items/cenumitm";
import { SfxInterface } from "../../sfx2/source/control/objface";
import { ColorConfigEntry } from "../../svtools/source/config/colorcfg";
import type { ScModule } from "../source/ui/app/scmod";

const FID_TOGGLECOLROWHIGHLIGHTING = 26246;
const FID_TOGGLEHIDDENCOLROW = 26307;

/** Active view services consumed by the source slot handlers. */
interface ScWorksheetAidTarget {
  readonly scModule: ScModule;
  Changed(): void;
}

/** Registers the original checked View commands against the application settings. @returns Worksheet visual aid slots. */
export function createCalcWorksheetAidInterface(): SfxInterface<ScWorksheetAidTarget> {
  const entry = ColorConfigEntry.CALCHIDDENROWCOL;
  return new SfxInterface<ScWorksheetAidTarget>([
    {
      commandUrl: ".uno:ViewColumnRowHighlighting",
      slotId: FID_TOGGLECOLROWHIGHLIGHTING,
      label: "Column/Row Highlighting",
      getState:
        /** Reports the current application option. @param target - Active worksheet. @returns Checked slot state. */ ({
          scModule,
        }) => ({
          enabled: true,
          checked: scModule.GetDisplayConfig().GetColumnRowHighlighting(),
        }),
      execute:
        /** Toggles the configured highlight and records the resulting value. @param target - Active worksheet. @param request - Native slot request. @returns Whether handled. */ (
          target,
          request,
        ) => {
          const options = target.scModule.GetDisplayConfig();
          const enabled = !options.GetColumnRowHighlighting();
          options.SetColumnRowHighlighting(enabled);
          request.AppendItem(new SfxBoolItem(FID_TOGGLECOLROWHIGHLIGHTING, enabled));
          request.Done();
          target.Changed();
          return true;
        },
    },
    {
      commandUrl: ".uno:ViewHiddenColRow",
      slotId: FID_TOGGLEHIDDENCOLROW,
      label: "Show Hidden Row/Column Indicator",
      getState:
        /** Reports the resolved scheme visibility. @param target - Active worksheet. @returns Checked slot state. */ ({
          scModule,
        }) => ({
          enabled: true,
          checked: scModule.GetColorConfig().GetColorValue(entry).bIsVisible,
        }),
      execute:
        /** Edits the visibility of the original color configuration entry. @param target - Active worksheet. @returns Whether handled. */ (
          target,
        ) => {
          const config = target.scModule.GetColorConfig();
          config.SetColorVisibility(entry, !config.GetColorValue(entry).bIsVisible);
          target.Changed();
          return true;
        },
    },
  ]);
}
