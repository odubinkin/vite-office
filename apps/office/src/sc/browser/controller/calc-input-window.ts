/** @fileoverview Browser frame child and edit-view switching for the native Calc input window. */
import { ScInputMode } from "../../inc/global";
import { FORMULA_BAR_MIN_LINES } from "../../source/ui/view/viewdata.formula-bar";
import type { CalcViewController } from "./calc-view-controller";

const INPUTWIN_MULTILINES = 6;

/** Owns the Formula Bar frame child and its current expansion preference. */
export class CalcInputWindow {
  private visible = true;
  private lastExpandedLines = INPUTWIN_MULTILINES;
  private focusRevision = 0;

  /** Attaches the input-window state to its Calc frame. @param controller - Shared edit-view owner. @returns Input window. */
  constructor(private readonly controller: CalcViewController) {}

  /** Reports the original checked child-window state. @returns Whether the child is visible. */
  IsVisible(): boolean {
    return this.visible;
  }

  /** Projects one request to focus the top edit view even when the caret did not move. @returns Focus sequence. */
  GetFocusRevision(): number {
    return this.focusRevision;
  }

  /** Creates or disposes the input-window child. @param visible - Requested child state. @returns Effective state. */
  SetVisible(visible: boolean): boolean {
    if (this.visible === visible) return visible;
    this.visible = visible;
    if (!visible) {
      this.lastExpandedLines = INPUTWIN_MULTILINES;
      if (this.controller.mode === ScInputMode.SC_INPUT_TOP)
        this.controller.inputHandler.SetMode(ScInputMode.SC_INPUT_TABLE);
    }
    this.controller.Changed();
    return visible;
  }

  /** Switches to the top edit view and moves its caret to the end. @returns Nothing. */
  SwitchToTextWin(): void {
    const view = this.controller;
    if (!this.visible || !view.StartInput(ScInputMode.SC_INPUT_TOP)) return;
    const end = view.inputText.length;
    view.SetInputSelection(end, end);
    this.focusRevision++;
    view.Changed();
  }

  /** Applies the native view height after a pointer resize or a toggle. @param lines - Requested height in lines. @returns Nothing. */
  SetLines(lines: number): void {
    const view = this.controller.viewData;
    const previous = view.GetFormulaBarLines();
    view.SetFormulaBarLines(lines);
    const height = view.GetFormulaBarLines();
    if (height === previous) return;
    if (height > FORMULA_BAR_MIN_LINES) this.lastExpandedLines = height;
    else this.lastExpandedLines = previous;
    this.controller.Changed();
  }

  /** Collapses to one line or restores the previous expanded height. @returns Nothing. */
  ToggleLines(): void {
    const lines = this.controller.viewData.GetFormulaBarLines();
    this.SetLines(lines > FORMULA_BAR_MIN_LINES ? FORMULA_BAR_MIN_LINES : this.lastExpandedLines);
  }
}
