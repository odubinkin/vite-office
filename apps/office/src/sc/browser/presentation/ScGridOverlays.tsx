/** @fileoverview Worksheet paint overlays for the actual pane rectangles. */
import type { ScRange } from "../../inc/address";
import type { ScTable } from "../../inc/table";
import type { ScViewData } from "../../source/ui/inc/viewdata";
import { ScChangeTrackMarks } from "./ScChangeTrackMarks";
import { ScCopySourceOverlay } from "./ScCopySourceOverlay";
import { ScDetectiveArrows } from "./ScDetectiveArrows";
import { ScGridVisualAids, type ScWorksheetVisualAids } from "./ScGridVisualAids";
import { ScScenarioFrames } from "./ScScenarioFrames";
import type { CalcGridAxis } from "./calc-grid-axis";

/** Data borrowed from the actual grid for its visual overlays. */
interface Props {
  readonly view: ScViewData;
  readonly table: ScTable;
  readonly axes: readonly [CalcGridAxis, CalcGridAxis];
  readonly inset: readonly [number, number];
  readonly inactive: boolean;
  readonly copySource: Iterable<ScRange> | undefined;
  readonly visualAids: ScWorksheetVisualAids | undefined;
}

/** Composes the grid's original independent paint overlays. @param props - Native view, ranges and measured axes. @returns Worksheet overlays. */
export function ScGridOverlays({
  view,
  table,
  axes,
  inset,
  inactive,
  copySource,
  visualAids,
}: Props): React.JSX.Element {
  const tab = view.GetTabNumber();
  const doc = view.GetDocument();
  return (
    <>
      {visualAids && <ScGridVisualAids {...{ view, table, axes, inset, visualAids }} />}
      <ScChangeTrackMarks doc={doc} tab={tab} axes={axes} inset={inset} />
      <ScDetectiveArrows table={table} axes={axes} inset={inset} />
      <ScScenarioFrames view={view} axes={axes} inset={inset} inactive={inactive} />
      {copySource && (
        <ScCopySourceOverlay
          ranges={copySource}
          tab={tab}
          rtl={doc.IsLayoutRTL(tab)}
          axes={axes}
          inset={inset}
        />
      )}
    </>
  );
}
