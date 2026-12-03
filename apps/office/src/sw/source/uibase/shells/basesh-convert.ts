/** @fileoverview Native BaseShell text-to-table command admission and arguments. */
import { SfxBoolItem } from "../../../../svl/source/items/cenumitm";
import { SfxInt16Item, SfxUInt16Item } from "../../../../svl/source/items/intitem";
import { SfxStringItem } from "../../../../svl/source/items/stritem";
import type { SfxPoolItem } from "../../../../svl/source/items/poolitem";
import {
  FN_PARAM_1,
  FN_PARAM_2,
  FN_PARAM_3,
  FN_PARAM_4,
  FN_PARAM_5,
  FN_PARAM_6,
} from "../../../inc/cmdid";
import { SwInsertTableFlags } from "../../../inc/itabenum";
import type { WriterSlotHandler, WriterViewCommandTarget } from "../../../sdi/swriter";
import { WRITER_COMMAND_IDS } from "../../../uiconfig/swriter/menubar/menubar-commands";
import type { SwConvertTableResult } from "../../ui/table/convert";

/** Interprets the native conversion request when it contains a separator argument. @param items - Dispatcher request arguments. @returns Original conversion output or undefined for a dialog request. */
function GetTextToTableValues(items: readonly SfxPoolItem[]): SwConvertTableResult | undefined {
  const values = new Map<number, SfxPoolItem>();
  for (const item of items) values.set(item.Which(), item);
  const delimiter = values.get(FN_PARAM_1);
  if (!(delimiter instanceof SfxStringItem)) return undefined;
  const autoFormat = values.get(FN_PARAM_2);
  const header = values.get(FN_PARAM_3),
    repeat = values.get(FN_PARAM_4);
  const border = values.get(FN_PARAM_5),
    split = values.get(FN_PARAM_6);
  let flags = SwInsertTableFlags.NONE as number;
  if (header instanceof SfxBoolItem && header.GetValue()) flags |= SwInsertTableFlags.Headline;
  if (
    (border instanceof SfxBoolItem && border.GetValue()) ||
    (autoFormat instanceof SfxStringItem && autoFormat.GetValue() === "Default Style")
  )
    flags |= SwInsertTableFlags.DefaultBorder;
  if (split instanceof SfxBoolItem && !split.GetValue()) flags |= SwInsertTableFlags.SplitLayout;
  return {
    delimiter: delimiter.GetValue().charAt(0),
    options: {
      mnInsMode: flags,
      mnRowsToRepeat:
        repeat instanceof SfxInt16Item || repeat instanceof SfxUInt16Item
          ? repeat.GetValue() & 0xffff
          : 1,
    },
  };
}

/** Registers the original BaseShell native conversion slot across Writer selection shells. @returns Actual dispatcher handler. */
export function createWriterTextToTableSlot(): WriterSlotHandler<WriterViewCommandTarget> {
  return {
    id: WRITER_COMMAND_IDS.convertTextToTable,
    capabilityId: "CAP-0137",
    /** Reads live native text-only selection admission. @param context - Active Writer view. @returns Whether conversion is enabled. */
    isEnabled: (context) => context.GetWrtShell().IsTextToTableAvailable(),
    /** Applies native typed arguments or opens the original conversion dialog. @param context - Active Writer view. @param items - Request items. @returns Whether converted. */
    execute: async (context, items) => {
      const shell = context.GetWrtShell(),
        document = shell.GetDoc();
      const input =
        GetTextToTableValues(items) ?? (await context.GetDialogController().RequestTextToTable());
      return (
        input !== undefined &&
        shell.GetDoc() === document &&
        shell.TextToTable(input.options, input.delimiter, input.columnPositions)
      );
    },
  };
}
