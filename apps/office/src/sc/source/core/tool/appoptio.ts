/** @fileoverview Calc application input configuration with an injected platform storage boundary. */
import { ScAppOptions } from "../../../inc/appoptio";

/** The represented Office.Calc input configuration property. */
export interface ScAppInputConfig {
  /** Reads the configured value if stored. @returns Configured setting. */
  getDetectiveAuto(): boolean | undefined;
  /** Stores the current value. @param enabled - New preference. @returns Nothing. */
  putDetectiveAuto(enabled: boolean): void;
}

/** Owns the represented application option and synchronizes it with Calc input configuration. */
export class ScAppCfg extends ScAppOptions {
  /** Reads the configuration over the native defaults. @param input - Platform configuration access. @returns App configuration. */
  constructor(private readonly input: ScAppInputConfig) {
    super();
    const enabled = input.getDetectiveAuto();
    if (enabled !== undefined) super.SetDetectiveAuto(enabled);
  }

  /** Applies and commits the changed input property. @param enabled - New option value. @returns Nothing. */
  override SetDetectiveAuto(enabled: boolean): void {
    super.SetDetectiveAuto(enabled);
    this.input.putDetectiveAuto(enabled);
  }
}
