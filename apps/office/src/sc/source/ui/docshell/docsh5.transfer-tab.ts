/** @fileoverview Document shell transfer of a source worksheet and its non-cell state. */
import { ScRange } from "../../../inc/address";
import { ScClipParam } from "../../../inc/clipparam";
import type { ScDocShell } from "./docsh";

/** Stages the current source area and copies the selected sheet into an existing destination. @param target - Receiving shell. @param source - Detached source shell. @param sourceTab - Selected source table. @param destination - Inserted target table. @returns Whether transferred. */
export function TransferTab(
  target: ScDocShell,
  source: ScDocShell,
  sourceTab: number,
  destination: number,
): boolean {
  const original = source.GetDocument();
  const workbook = target.GetDocument();
  const from = original.FetchTable(sourceTab);
  const to = workbook.FetchTable(destination);
  if (!from || !to) return false;
  original.SetClipParam(
    new ScClipParam(
      new ScRange(0, 0, sourceTab, workbook.MaxCol(), workbook.MaxRow(), sourceTab),
      false,
    ),
  );
  if (!workbook.TransferTab(original, sourceTab, destination)) return false;
  to.drawPage.RestoreDetective({
    arrows: from.drawPage.GetDetectiveArrows(),
    circles: from.drawPage.GetValidationCircles(),
  });
  if (from.IsScenario()) {
    const { comment, color, flags } = from.GetScenarioData();
    to.SetScenario(true);
    to.SetScenarioData(comment, color, flags);
    to.SetActiveScenario(from.IsActiveScenario());
    to.SetVisible(from.IsVisible());
  }
  if (original.IsTabProtected(sourceTab))
    workbook.SetTabProtection(destination, from.GetProtection()?.Clone());
  return true;
}
