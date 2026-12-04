/** @fileoverview React subscription to the existing Calc and Sfx dialog stores. */
import { useSyncExternalStore } from "react";
import type { CalcSheetWorkflows } from "../workflows/calc-sheet-workflows";

/** Subscribes to a native dialog owner for the workspace's inert and reference state. @param dialog - Original request owner. @returns Active request. */
export function useCalcDialog<Snapshot>(dialog: {
  Subscribe: (notify: () => void) => () => void;
  GetSnapshot: () => Snapshot;
}) {
  return useSyncExternalStore(dialog.Subscribe, dialog.GetSnapshot, dialog.GetSnapshot);
}

/** Subscribes to the Calc edit dialogs for the workbench inert state. @param workflows - Active sheet workflow owner. @returns Current secondary modal, if any. */
export function useCalcSecondaryDialogs(workflows: CalcSheetWorkflows) {
  const character = useCalcDialog(workflows.cellFormat.characterDialog.dialogs);
  const hyperlink = useCalcDialog(workflows.textCommands.hyperlinks.dialogs);
  const characterMap = useCalcDialog(workflows.textCommands.characterMap.dialogs);
  const cellShift = useCalcDialog(workflows.cellShift.dialogs);
  const fillSeries = useCalcDialog(workflows.fillSeriesDialogs);
  const links = useCalcDialog(workflows.controller.links.dialogs);
  const externalData = useCalcDialog(workflows.controller.links.externalData.dialogs);
  return character ?? hyperlink ?? characterMap ?? cellShift ?? fillSeries ?? links ?? externalData;
}
