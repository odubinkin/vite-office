/** @fileoverview Original formula-cell dependency tracking for data and calculation-table changes. */
import { SfxHint, SfxHintId } from "../../../../svl/inc/hint";
import type { SvtDyingHint } from "../../../../svl/source/notify/listener";
import { HardRecalcState } from "./document.modes";
import type { ScFormulaCell } from "../../../inc/formulacell";

/** Receives data and table-operation hints using their separate dirty flags. @param this - Dependent formula. @param hint - Native listener hint. @returns Nothing. */
export function Notify(this: ScFormulaCell, hint: SfxHint | SvtDyingHint): void {
  if (!(hint instanceof SfxHint)) return;
  const doc = this.GetDocument();
  let force: boolean;
  switch (hint.GetId()) {
    case SfxHintId.ScDataChanged:
      force = !this["bDirty"];
      this.SetDirtyVar();
      break;
    case SfxHintId.ScTableOpDirty:
      force = !this["bTableOpDirty"];
      if (force) {
        doc.tableOp.AddTableOpFormulaCell(this);
        this["bTableOpDirty"] = true;
      }
      break;
    default:
      return;
  }
  if (
    (force || !doc.IsInFormulaTree(this) || this.GetCode().IsRecalcModeAlways()) &&
    !doc.IsInFormulaTrack(this)
  )
    doc.AppendToFormulaTrack(this);
}

/** Replays a table-operation dependency notification from a known formula address. @param this - Dependent formula. @returns Nothing. */
export function SetTableOpDirty(this: ScFormulaCell): void {
  const doc = this.GetDocument();
  if (doc.GetHardRecalcState() !== HardRecalcState.OFF) {
    this["bTableOpDirty"] = true;
    return;
  }
  if (!this["bTableOpDirty"] || !doc.IsInFormulaTree(this)) {
    if (!this["bTableOpDirty"]) {
      doc.tableOp.AddTableOpFormulaCell(this);
      this["bTableOpDirty"] = true;
    }
    doc.AppendToFormulaTrack(this);
    doc.TrackFormulas(SfxHintId.ScTableOpDirty);
  }
}
