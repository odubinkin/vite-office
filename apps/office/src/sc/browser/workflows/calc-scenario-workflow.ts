/** @fileoverview Sfx binding for the original SID_SELECT_SCENARIO command. */
import { text } from "../../../i18nlangtag/source/isolang/isolang.tables";
import type { SfxSlotDefinition } from "../../../sfx2/source/control/msg";
import { SfxStringItem } from "../../../svl/source/items/stritem";
import { ScScenarioFlags } from "../../inc/global";
import { ScenarioSheets } from "../../source/core/data/documen3.scenario";
import { ReadCellStringArgument } from "../../source/ui/view/cellsh1";
import type { CalcViewController } from "../controller/calc-view-controller";

const SID_SELECT_SCENARIO = 26391;

/** Active sheet target for the original scenario argument. */
interface Target {
  readonly controller: CalcViewController;
}

/** Registers the native name request and Navigator's original scenario state list. @returns Scenario slot. */
export function createCalcScenarioSlot(): SfxSlotDefinition<Target> {
  return {
    commandUrl: ".uno:SelectScenario",
    slotId: SID_SELECT_SCENARIO,
    label: "Select Scenario",
    getState:
      /** Projects original scenario name, comment and protection triples. @param target - Sheet workflow. @returns Original slot state. */ ({
        controller,
      }) => {
        const view = controller.viewData;
        const tab = view.CurrentTabForData();
        const doc = view.GetDocument();
        const sheet = doc.FetchTable(tab);
        if (!sheet) return { enabled: false };
        if (sheet.IsScenario()) return { enabled: true, value: [sheet.GetScenarioData().comment] };
        const value: string[] = [];
        for (const [, scenario] of ScenarioSheets(doc, tab)) {
          const { comment, flags } = scenario.GetScenarioData();
          value.push(
            text(scenario.GetName()),
            comment,
            sheet.IsProtected() && flags & ScScenarioFlags.Protected ? "1" : "0",
          );
        }
        return { enabled: true, value };
      },
    execute:
      /** Passes the native scenario name to the view and returns it as the original typed reply. @param target - Sheet workflow. @param request - Sfx slot request. @returns Whether applied. */ (
        { controller },
        request,
      ) => {
        const name = ReadCellStringArgument(request, SID_SELECT_SCENARIO, "Name");
        if (name === undefined || !controller.Commit()) return false;
        const result = controller.GetViewShell().UseScenario(name);
        request.SetReturnValue(new SfxStringItem(SID_SELECT_SCENARIO, name));
        request.Done();
        return result;
      },
  };
}
