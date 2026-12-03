/** @fileoverview Calc CellShell optimal-dimension slot arguments and accepted metric results. */
import { toTwips, Length } from "../../../../o3tl/inc/unit_conversion";
import { SfxRequest } from "../../../../sfx2/source/control/request";
import { SfxUnoAnyItem } from "../../../../sfx2/source/view/frame";
import { SfxUInt16Item } from "../../../../svl/source/items/intitem";
import { ColRowSpan } from "../../../inc/columnspanset";
import { ScSizeMode, STD_EXTRA_WIDTH, TwipsToEvenHMM } from "../../../inc/global";
import type { ScViewFunc } from "./viewfunc";

export const FID_ROW_OPT_HEIGHT = 26287;
export const FID_COL_OPT_WIDTH = 26291;
export const FID_COL_OPT_DIRECT = 26306;
export const MAX_EXTRA_SIZE = Math.round((42 * 1440) / 2.54);

const extra = { columns: STD_EXTRA_WIDTH, rows: 0 };

/** Reads the last padding, following the source default for each axis. @param width - Column axis. @returns Last value and the dialog default in twips. */
export function GetOptimalPadding(width: boolean): readonly [number, number] {
  return width ? [extra.columns, STD_EXTRA_WIDTH] : [extra.rows, 0];
}

/** Applies the original typed optimal-size arguments or the direct width slot. @param view - Native view. @param request - Source request. @param width - Column axis. @returns Whether the request carried executable arguments. */
export function ExecuteOptimalSize(view: ScViewFunc, request: SfxRequest, width: boolean): boolean {
  const mode = ScSizeMode.SC_SIZE_OPTIMAL;
  if (request.GetSlot() === FID_COL_OPT_DIRECT) {
    view.SetMarkedWidthOrHeight(true, mode, STD_EXTRA_WIDTH);
    request.Done();
    return true;
  }
  const slot = request.GetSlot();
  const padding = GetOptimalSizeArgument(request, slot, width ? "aExtraWidth" : "aExtraHeight");
  if (padding === undefined) return false;
  const twips = Number(toTwips(BigInt(padding), Length.mm100));
  const axis = width ? "columns" : "rows";
  extra[axis] = width ? twips : padding;
  const column = width ? GetOptimalSizeArgument(request, 21160, "Column") : undefined;
  if (column !== undefined) {
    const index = column - 1;
    const data = view.GetViewData();
    if (data.GetDocument().ValidCol(index)) {
      const marks = data.GetMarkData();
      view.SetWidthOrHeight(
        true,
        marks.IsColumnMarked(index) ? marks.GetMarkedColSpans() : [new ColRowSpan(index, index)],
        mode,
        twips,
      );
    }
  } else view.SetMarkedWidthOrHeight(width, mode, twips);
  if (!request.IsAPI()) request.Done();
  return true;
}

/** Reads a UInt16 slot item or its UNO dispatch property. @param request - Source request. @param which - Argument identifier. @param name - Source dispatch property. @returns An unsigned 16-bit value when supplied. */
function GetOptimalSizeArgument(
  request: SfxRequest,
  which: number,
  name: string,
): number | undefined {
  for (const item of request.GetArgs()) {
    if (item.Which() === which && item instanceof SfxUInt16Item) return item.GetValue();
    if (item.Which() !== request.GetSlot() || !(item instanceof SfxUnoAnyItem)) continue;
    const payload = item.GetValue();
    if (typeof payload !== "object" || payload === null || !Object.hasOwn(payload, name)) continue;
    const value = (payload as Record<string, unknown>)[name];
    const number = typeof value === "string" && /^\d+$/.test(value) ? Number(value) : value;
    if (typeof number === "number" && Number.isInteger(number) && number >= 0 && number <= 0xffff)
      return number;
  }
  return undefined;
}

/** Applies the accepted dialog and returns the separately recorded native request. @param view - Native view. @param width - Column axis. @param twips - Accepted padding. @returns Completed HMM request. */
export function CompleteOptimalSize(view: ScViewFunc, width: boolean, twips: number): SfxRequest {
  view.SetMarkedWidthOrHeight(width, ScSizeMode.SC_SIZE_OPTIMAL, twips & 0xffff);
  extra[width ? "columns" : "rows"] = twips;
  const slot = width ? FID_COL_OPT_WIDTH : FID_ROW_OPT_HEIGHT;
  const request = new SfxRequest(slot);
  request.AppendItem(new SfxUInt16Item(slot, TwipsToEvenHMM(twips) & 0xffff));
  request.Done();
  return request;
}
