/** @fileoverview Represented Calc application settings shared across documents in a Calc host. */

/** The application-level Detective refresh option. */
export class ScAppOptions {
  private detectiveAuto = true;

  /** Returns the native automatic refresh preference. @returns Whether refresh follows edits. */
  GetDetectiveAuto(): boolean {
    return this.detectiveAuto;
  }

  /** Sets the native automatic refresh preference. @param enabled - Explicit checked state. @returns Nothing. */
  SetDetectiveAuto(enabled: boolean): void {
    this.detectiveAuto = enabled;
  }
}
