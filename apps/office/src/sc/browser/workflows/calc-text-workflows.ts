/** @fileoverview Groups the Calc text-insertion command surfaces and their modal owners. */
import { CalcFieldWorkflow, createCalcFieldSlots } from "./calc-field-workflow";
import type { CalcViewController } from "../controller/calc-view-controller";
import { CalcHyperlinkWorkflow, createCalcHyperlinkSlots } from "./calc-hyperlink-workflow";
import {
  CalcCharacterMapWorkflow,
  createCalcCharacterMapSlots,
} from "./calc-character-map-workflow";

/** Registers the source Calc text insertion commands. @returns Native slot bindings. */
export function createCalcTextSlots() {
  return [
    ...createCalcHyperlinkSlots(),
    ...createCalcCharacterMapSlots(),
    ...createCalcFieldSlots(),
  ];
}

/** Owns the source cell text and field command workflows in one Calc view. */
export class CalcTextWorkflows {
  readonly hyperlinks: CalcHyperlinkWorkflow;
  readonly characterMap: CalcCharacterMapWorkflow;
  readonly fields: CalcFieldWorkflow;

  /** Connects both text insertions to the same frame. @param view - Calc view. @param canOpen - Sheet modal admission. @returns Workflow. */
  constructor(view: CalcViewController, canOpen: () => boolean) {
    this.hyperlinks = new CalcHyperlinkWorkflow(view, canOpen);
    this.characterMap = new CalcCharacterMapWorkflow(view, canOpen);
    this.fields = new CalcFieldWorkflow(view, canOpen);
  }

  /** Queries the current text insertion modal owner. @returns Whether a request is active. */
  IsOpen(): boolean {
    return !!(this.hyperlinks.dialogs.GetSnapshot() ?? this.characterMap.dialogs.GetSnapshot());
  }

  /** Cancels text insertion requests when closing the view. @returns Nothing. */
  Close(): void {
    this.hyperlinks.Close();
    this.characterMap.Close();
  }
}
