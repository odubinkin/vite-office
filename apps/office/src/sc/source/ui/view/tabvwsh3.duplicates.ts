/** @fileoverview Typed FID_HANDLEDUPLICATERECORDS command argument decoding. */
import type { SfxRequest } from "../../../../sfx2/source/control/request";
import { FN_PARAM_1, FN_PARAM_2 } from "../../../../sfx2/source/doc/objserv";
import { SfxUnoAnyItem } from "../../../../sfx2/source/view/frame";
import { SfxBoolItem } from "../../../../svl/source/items/cenumitm";
import { SfxInt32Item } from "../../../../svl/source/items/intitem";
import { ScRange } from "../../../inc/address";
import type { DuplicatesResponse } from "../miscdlgs/duplicaterecordsdlg";

export const FID_HANDLEDUPLICATERECORDS = 26243;

/** Original slot identities and exported UNO argument names. */
const args = {
  Remove: FID_HANDLEDUPLICATERECORDS,
  IncludesHeaders: FN_PARAM_1,
  DuplicateRows: FN_PARAM_2,
  StartColumn: FN_PARAM_2 + 1,
  StartRow: FN_PARAM_2 + 2,
  EndColumn: FN_PARAM_2 + 3,
  EndRow: FN_PARAM_2 + 4,
  TabNo: FN_PARAM_2 + 5,
} as const;

/** Resolves typed Sfx items and equivalent original UNO command arguments. @param request - Original command request. @returns Source range, original comparison dimensions and execution mode. */
export function ReadDuplicateRecordsRequest(request: SfxRequest): {
  range: ScRange;
  options: Omit<DuplicatesResponse, "vEntries">;
} {
  const items = request.GetArgs();
  const uno = items
    .find(
      /** Locates the original named UNO dispatch attributes. @param item - Command argument. @returns Whether it is the UNO payload. */
      (item): item is SfxUnoAnyItem => item instanceof SfxUnoAnyItem,
    )
    ?.GetValue();
  const fields = typeof uno === "object" && uno !== null ? (uno as Record<string, unknown>) : {};
  /** Reads a typed boolean or its URL argument representation. @param name - Native parameter name. @returns Boolean property with original default false. */
  function flag(name: "Remove" | "IncludesHeaders" | "DuplicateRows"): boolean {
    const typed = items.find(
      /** Locates the matching original pool item. @param item - Command argument. @returns Whether it matches. */
      (item): item is SfxBoolItem => item.Which() === args[name] && item instanceof SfxBoolItem,
    );
    return typed?.GetValue() ?? (fields[name] === true || fields[name] === "true");
  }
  /** Reads an original Int32 worksheet coordinate. @param name - Native parameter name. @returns Absent coordinates default to zero. */
  function coordinate(name: "StartColumn" | "StartRow" | "EndColumn" | "EndRow" | "TabNo"): number {
    const typed = items.find(
      /** Locates the matching original integer item. @param item - Command argument. @returns Whether it matches. */
      (item): item is SfxInt32Item => item.Which() === args[name] && item instanceof SfxInt32Item,
    );
    const input = fields[name];
    const value =
      typed?.GetValue() ??
      (typeof input === "string" || typeof input === "number" ? Number(input) : 0);
    return Number.isInteger(value) && value >= -2147483648 && value <= 2147483647 ? value : 0;
  }
  const tab = coordinate("TabNo");
  return {
    range: new ScRange(
      coordinate("StartColumn"),
      coordinate("StartRow"),
      tab,
      coordinate("EndColumn"),
      coordinate("EndRow"),
      tab,
    ),
    options: {
      bRemove: flag("Remove"),
      bIncludesHeaders: flag("IncludesHeaders"),
      bDuplicateRows: flag("DuplicateRows"),
    },
  };
}
