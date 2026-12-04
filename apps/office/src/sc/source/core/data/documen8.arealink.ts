/** @fileoverview Original Calc document area-link destination reference updates. */
import { ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import type { RefUpdateContext } from "../../../inc/refupdatecontext";
import { ScAreaLink } from "../../ui/docshell/arealink";
import { ScRefUpdate, ScRefUpdateRes } from "../inc/refupdat";

/** Updates registered destinations and retains the later link on collisions, as in the native link manager. @param doc - Actual workbook. @param context - Reference update. @returns Nothing. */
export function UpdateRefAreaLinks(doc: ScDocument, context: RefUpdateContext): void {
  const manager = doc.GetDocLinkManager().getExistingLinkManager();
  if (!manager) return;
  const { meMode: mode, maRange, mnColDelta: dx, mnRowDelta: dy, mnTabDelta: dz } = context;
  const shifted = maRange.GetVars();
  let changed = false;
  for (const link of manager.GetLinks()) {
    if (!(link instanceof ScAreaLink)) continue;
    const [result, ...coords] = ScRefUpdate.Update(
      doc,
      mode,
      ...shifted,
      dx,
      dy,
      dz,
      ...link.GetDestArea().GetVars(),
    );
    if (result !== ScRefUpdateRes.UR_NOTHING) {
      link.SetDestArea(new ScRange(...coords));
      changed = true;
    }
  }
  if (!changed) return;
  const anchors = new Set<string>();
  const duplicates: ScAreaLink[] = [];
  for (const link of [...manager.GetLinks()].reverse()) {
    if (!(link instanceof ScAreaLink)) continue;
    const start = link.GetDestArea().aStart;
    const key = `${start.Tab()}:${start.Col()}:${start.Row()}`;
    if (anchors.has(key)) duplicates.push(link);
    else anchors.add(key);
  }
  for (const link of duplicates.reverse()) manager.Remove(link);
}
