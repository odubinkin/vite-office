/** @fileoverview Original Calc direct and optimal dimension command and metric dialog bindings. */
import type { SfxSlotDefinition } from "../../../sfx2/source/control/msg";
import type { SfxRequest } from "../../../sfx2/source/control/request";
import { FieldUnit } from "../../../tools/inc/fldunit";
import { STD_COL_WIDTH, MAX_COL_WIDTH, MAX_ROW_HEIGHT } from "../../inc/global";
import { ScOptionsUtil } from "../../source/core/tool/optutil";
import { ScMetricInputDlg } from "../../source/ui/miscdlgs/mtrindlg";
import {
  CompleteOptimalSize,
  ExecuteOptimalSize,
  FID_COL_OPT_DIRECT,
  FID_COL_OPT_WIDTH,
  FID_ROW_OPT_HEIGHT,
  GetOptimalPadding,
  MAX_EXTRA_SIZE,
} from "../../source/ui/view/cellsh3.optimal";
import type { CalcSheetWorkflows } from "./calc-sheet-workflows";

const slots = [
  [".uno:ColumnWidth", 26290, "Width", true, false],
  [".uno:RowHeight", 26286, "Height", false, false],
  [".uno:SetOptimalColumnWidth", FID_COL_OPT_WIDTH, "Optimal Column Width", true, true],
  [".uno:SetOptimalRowHeight", FID_ROW_OPT_HEIGHT, "Optimal Row Height", false, true],
  [".uno:SetOptimalColumnWidthDirect", FID_COL_OPT_DIRECT, "Optimal Column Width", true, true],
] as const;

/** Builds the source metric slots and the immediate optimal width command. @returns Sfx slots. */
export function createCalcDimensionSlots(): SfxSlotDefinition<CalcSheetWorkflows>[] {
  return slots.map(
    /** Binds a native size slot. @param slot - Source identity and axes. @returns Command binding. */
    ([commandUrl, slotId, label, width, optimal]) => ({
      commandUrl,
      slotId,
      label,
      getState:
        /** Admits requests only outside another sheet dialog. @param target - Worksheet commands. @returns Availability. */
        (target) => ({ enabled: !target.HasSheetDialog() }),
      execute:
        /** Routes source args or the missing-args metric dialog. @param target - Worksheet commands. @param request - Sfx request. @returns Dialog completion. */
        (target, request) => Dimension(target, request, width, optimal),
    }),
  );
}

/** Applies the native slot or obtains the source metric value asynchronously. @param target - Worksheet dialogs. @param request - Source request. @param width - Column axis. @param optimal - Extra padding rather than direct size. @returns Completion. */
async function Dimension(
  target: CalcSheetWorkflows,
  request: SfxRequest,
  width: boolean,
  optimal: boolean,
): Promise<void> {
  const controller = target.controller;
  if (!controller.Commit()) return;
  const view = controller.GetViewShell();
  if (optimal) {
    if (ExecuteOptimalSize(view, request, width)) {
      controller.SyncSheetView();
      return;
    }
  } else if (width ? controller.ExecuteColumnWidth(request) : controller.ExecuteRowHeight(request))
    return;

  const data = controller.viewData;
  const doc = data.GetDocument();
  const tab = data.GetTabNumber();
  const [current, initial] = optimal
    ? GetOptimalPadding(width)
    : width
      ? [doc.GetColWidth(data.GetCurX(), tab), STD_COL_WIDTH]
      : [doc.GetRowHeight(data.GetCurY(), tab), doc.GetSheetOptimalMinRowHeight(tab)];
  const dialog = new ScMetricInputDlg(
    optimal
      ? width
        ? "OptimalColWidthDialog"
        : "OptimalRowHeightDialog"
      : width
        ? "ColWidthDialog"
        : "RowHeightDialog",
    current,
    initial,
    ScOptionsUtil.IsMetricSystem() ? FieldUnit.CM : FieldUnit.INCH,
    2,
    optimal ? MAX_EXTRA_SIZE : width ? MAX_COL_WIDTH : MAX_ROW_HEIGHT,
    optimal ? 0 : 2,
  );
  const result = await target.metricDialogs.Request(dialog);
  if (result.kind !== "accepted") return;
  if (optimal) {
    CompleteOptimalSize(view, width, result.result);
    controller.SyncSheetView();
  } else if (width) controller.CompleteColumnWidth(result.result);
  else controller.CompleteRowHeight(result.result);
}
