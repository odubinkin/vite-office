/** @fileoverview Original cell-shell AutoFill slot arguments and directional release contract. */
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { FN_PARAM_1 } from "../../../../sfx2/source/doc/objserv";
import { SfxUnoAnyItem } from "../../../../sfx2/source/view/frame";
import type { SfxRequest } from "../../../../sfx2/source/control/request";
import { SfxBoolItem } from "../../../../svl/source/items/cenumitm";
import { SfxStringItem } from "../../../../svl/source/items/stritem";
import { ScAddress, ScRefFlags } from "../../../inc/address";
import { FillDir, IsFillModeCopy, SetFillModeCopy } from "../../../inc/global";
import { ReadCellStringArgument } from "./cellsh1";
import type { ScViewFunc } from "./viewfunc";

/** Original native Sfx slot and typed EndCell item identity. */
export const FID_FILL_AUTO = 26556;

/** Resolves a capture or explicit EndCell from the source Sfx contract. @param view - Active worksheet shell. @param request - Original native slot and items. @returns Whether the operation filled cells. */
export function ExecuteAutoFill(view: ScViewFunc, request: SfxRequest): boolean {
  const data = view.GetViewData();
  const doc = data.GetDocument();
  const area = data.GetFillData();
  let column = data.GetRefEndX();
  let row = data.GetRefEndY();
  const details = new ScAddress.Details(doc.GetAddressConvention(), 0, 0);
  const args = request.GetArgs();
  const end = ReadCellStringArgument(request, FID_FILL_AUTO, "EndCell");
  if (end !== undefined) {
    const position = new ScAddress();
    const value = unicode(end);
    try {
      if (position.Parse(value, doc, details) & ScRefFlags.VALID) {
        column = position.Col();
        row = position.Row();
      }
    } finally {
      value.dispose();
    }
    data.GetSimpleArea(area);
  } else if (area.aStart.equals(area.aEnd)) {
    const [left, top] = area.GetVars();
    const lastCol: [number] = [left];
    const lastRow: [number] = [top];
    if (doc.ExtendMerge(left, top, lastCol, lastRow, data.CurrentTabForData())) {
      if (column >= left && column <= lastCol[0] && row === top) column = left;
      if (row >= top && row <= lastRow[0] && column === left) row = top;
    }
  }

  const [left, top, , right, bottom] = area.GetVars();
  let direction = FillDir.FILL_TO_BOTTOM;
  let count = 0;
  if (column === right) {
    if (row > bottom) count = row - bottom;
    else if (row < top) {
      direction = FillDir.FILL_TO_TOP;
      count = top - row;
    }
  } else if (row === bottom) {
    if (column > right) {
      direction = FillDir.FILL_TO_RIGHT;
      count = column - right;
    } else if (column < left) {
      direction = FillDir.FILL_TO_LEFT;
      count = left - column;
    }
  }
  if (!count) return false;

  let copy: boolean | undefined;
  for (const item of args) {
    if (item.Which() === FN_PARAM_1 && item instanceof SfxBoolItem) copy = item.GetValue();
    else if (item instanceof SfxUnoAnyItem) {
      const payload = item.GetValue();
      if (payload && typeof payload === "object" && "Copy" in payload) {
        const raw = payload.Copy;
        if (raw === true || raw === "true") copy = true;
        if (raw === false || raw === "false") copy = false;
      }
    }
  }
  const previous = IsFillModeCopy();
  if (copy !== undefined) SetFillModeCopy(copy);
  try {
    const changed = view.FillAuto(area, direction, count);
    if (!request.IsAPI()) {
      const address = new ScAddress(column, row, 0).Format(ScRefFlags.RANGE_ABS, doc, details);
      try {
        request.AppendItem(new SfxStringItem(FID_FILL_AUTO, text(address)));
        request.Done();
      } finally {
        address.dispose();
      }
    }
    return changed;
  } finally {
    SetFillModeCopy(previous);
  }
}
