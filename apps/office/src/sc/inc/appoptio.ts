/** @fileoverview Represented Calc application settings shared across documents in a Calc host. */

import { ScSubTotalFunc } from "./global";

/** The application-level Detective refresh option. */
export class ScAppOptions {
  private detectiveAuto = true;
  private autoComplete = true;

  /** Reads the original AutoInput preference. @returns Whether AutoInput is enabled. */
  GetAutoComplete(): boolean {
    return this.autoComplete;
  }

  /** Sets the original AutoInput preference. @param enabled - New preference. @returns Nothing. */
  SetAutoComplete(enabled: boolean): void {
    this.autoComplete = enabled;
  }
  private statusFunc = 1 << ScSubTotalFunc.SUM;

  /** Reads the original status bar function bitset. @returns Unsigned mask. */
  GetStatusFunc(): number {
    return this.statusFunc;
  }

  /** Sets the original status bar function bitset. @param mask - Unsigned preference. @returns Nothing. */
  SetStatusFunc(mask: number): void {
    this.statusFunc = mask >>> 0;
  }

  /** Returns the native automatic refresh preference. @returns Whether refresh follows edits. */
  GetDetectiveAuto(): boolean {
    return this.detectiveAuto;
  }

  /** Sets the native automatic refresh preference. @param enabled - Explicit checked state. @returns Nothing. */
  SetDetectiveAuto(enabled: boolean): void {
    this.detectiveAuto = enabled;
  }
}
