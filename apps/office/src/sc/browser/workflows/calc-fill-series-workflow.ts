/** @fileoverview Browser request ownership for the original Calc Fill Series slot and modal. */
import { unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import type { SfxSlotDefinition } from "../../../sfx2/source/control/msg";
import type { SfxRequest } from "../../../sfx2/source/control/request";
import { SfxDialogController } from "../../../sfx2/source/dialog/basedlgs";
import { ScRange } from "../../inc/address";
import { FillCmd } from "../../inc/global";
import type {
  FillSeriesDialogRequest,
  FillSeriesDialogResult,
} from "../../source/ui/miscdlgs/filldlg";
import {
  FID_FILL_SERIES,
  GetFillSeriesDialog,
  ReadFillSeries,
  RecordFillSeries,
} from "../../source/ui/view/cellsh1.fill-series";
import { CanFillSeries } from "../../source/ui/view/viewfun2.fill-series";
import type { CalcSheetWorkflows } from "./calc-sheet-workflows";

/** Owns the original asynchronous request at the sheet workflow. */
export type FillSeriesDialogs = SfxDialogController<
  FillSeriesDialogRequest,
  Extract<FillSeriesDialogResult, { options: unknown }>
>;

/** Creates the modal owner for one Calc session. @returns Native dialog controller. */
export function createCalcFillSeriesDialogs(): FillSeriesDialogs {
  return new SfxDialogController();
}

/** Executes a typed request or opens the original modal, then runs Calc's view command. @param target - Active sheet workflow. @param request - Original Sfx request. @returns Whether cells changed. */
async function ExecuteFillSeries(
  target: CalcSheetWorkflows,
  request: SfxRequest,
): Promise<boolean> {
  const { controller } = target;
  if (target.HasSheetDialog() || !controller.Commit()) return false;
  const area = new ScRange();
  if (!CanFillSeries(controller.viewData, area)) return false;
  const revision = controller.GetCommandStateRevision();
  const view = controller.GetViewShell();
  const doc = controller.shell.GetDocument();
  const response = request.GetArgs().length
    ? { options: ReadFillSeries(doc, area, request), startText: "" }
    : await target.fillSeriesDialogs.Request(GetFillSeriesDialog(doc, area)).then(
        /** Extracts confirmed dialog values. @param outcome - Modal response. @returns Accepted fields. */
        (outcome) => (outcome.kind === "accepted" ? outcome.result : undefined),
      );
  if (
    !response ||
    revision !== controller.GetCommandStateRevision() ||
    view !== controller.GetViewShell()
  )
    return false;
  const { options, startText } = response;
  if (options.command === FillCmd.FILL_AUTO && startText) {
    const input = unicode(startText);
    const { aStart } = area;
    try {
      view.EnterData(aStart.Col(), aStart.Row(), aStart.Tab(), input);
    } finally {
      input.dispose();
    }
  }
  const filled = view.FillSeries(options);
  if (filled) controller.SyncSheetView();
  RecordFillSeries(doc, request, options);
  return filled;
}

/** Registers the source Fill Series worksheet slot. @returns Original slot definition. */
export function createCalcFillSeriesSlot(): SfxSlotDefinition<CalcSheetWorkflows> {
  return {
    slotId: FID_FILL_SERIES,
    commandUrl: ".uno:FillSeries",
    label: "Fill Series",
    /** Supplies native block state. @param target - Sheet workflow. @returns Whether enabled. */
    getState: (target) => ({
      enabled: !target.HasSheetDialog() && CanFillSeries(target.controller.viewData),
    }),
    execute: ExecuteFillSeries,
  };
}
