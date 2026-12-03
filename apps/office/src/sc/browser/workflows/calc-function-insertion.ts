/** @fileoverview Calc SID_INS_FUNCTION catalog dispatch to the active input handler. */
import { SfxInt16Item } from "../../../svl/source/items/intitem";
import { SfxStringItem } from "../../../svl/source/items/stritem";
import type { SfxSlotDefinition } from "../../../sfx2/source/control/msg";
import { ScFunctionList, type ScFuncDesc } from "../../source/core/data/funcdesc";
import { ScInputMode } from "../../inc/global";
import type { CalcViewController } from "../controller/calc-view-controller";

/** Native Calc slot accepting selected function, category and descriptor identity. */
export const INSERT_FUNCTION_COMMAND = ".uno:InsertFunction";
const FN_PARAM_1 = 21160;
const FN_PARAM_2 = 21161;
const FN_PARAM_3 = 21162;

/** Builds the original sidebar activation arguments with a stable descriptor ID. @param entry - Selected native function. @returns Original slot argument items. */
export function CreateInsertFunctionArguments(
  entry: ScFuncDesc,
): readonly (SfxStringItem | SfxInt16Item)[] {
  return [
    new SfxStringItem(FN_PARAM_1, entry.name),
    new SfxInt16Item(FN_PARAM_2, -1),
    new SfxStringItem(FN_PARAM_3, String(entry.opcode)),
  ];
}

/** Native dispatcher registration and workbook editing ownership. @param controller - Frame's worksheet controller. @param canInsert - Shared admission for other child dialogs. @returns Native slot. */
export function CreateInsertFunctionSlot<Context>(
  controller: CalcViewController,
  canInsert: () => boolean,
): SfxSlotDefinition<Context> {
  return {
    slotId: 26270,
    commandUrl: INSERT_FUNCTION_COMMAND,
    label: "Insert Function",
    /** Checks whether the worksheet may accept a new function draft. @returns Slot state. */
    getState: () => ({ enabled: canInsert() }),
    /** Resolves the original slot arguments and inserts without committing the cell. @param _context - Native shell. @param request - Source slot arguments. @returns Whether inserted. */
    execute: (_context, request) => {
      const args = new Map(
        request.GetArgs().map(
          /** Looks up the native argument item by WhichId. @param item - Slot argument. @returns Indexed item. */
          (item) => [item.Which(), item],
        ),
      );
      const name = args.get(FN_PARAM_1);
      const category = args.get(FN_PARAM_2);
      const id = args.get(FN_PARAM_3);
      if (!(name instanceof SfxStringItem) || !(category instanceof SfxInt16Item)) return false;
      const spelling = name.GetValue();
      const entry = ScFunctionList.find(
        /** Resolves the stable descriptor or original category and function spelling. @param candidate - Native descriptor. @returns Whether selected by the slot request. */
        (candidate) =>
          category.GetValue() === -1
            ? id instanceof SfxStringItem && id.GetValue() === String(candidate.opcode)
            : candidate.category === category.GetValue() && candidate.name === spelling,
      );
      if (!entry) return false;
      if (
        !controller.inputHandler.IsEditMode() &&
        !controller.StartInput(ScInputMode.SC_INPUT_TABLE, "")
      )
        return false;
      const formula = controller.Input() ? entry.name : "=" + entry.name;
      const inserted = controller.inputHandler.InsertFunction(formula, entry.GetInsertParameters());
      if (inserted) {
        request.Ignore();
        controller.SyncSheetView();
      }
      return inserted;
    },
  };
}
