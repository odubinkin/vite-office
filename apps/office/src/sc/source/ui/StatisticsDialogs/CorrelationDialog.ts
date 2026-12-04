/** @fileoverview Original Calc Correlation comparison tool. */
import { ScMatrixComparisonGenerator } from "./MatrixComparisonGenerator";

export const SID_CORRELATION_DIALOG = 26174;
export const correlationTitle = "Correlation";

/** Connects the original correlation heading and formula to the comparison generator. */
export class ScCorrelationDialog extends ScMatrixComparisonGenerator {
  /** Gets the source matrix heading. @returns Original header. */
  protected override GetLabel(): string {
    return "Correlations";
  }
  /** Gets the source paired formula. @returns Correlation template. */
  protected override GetTemplate(): string {
    return "=CORREL(%VAR1%; %VAR2%)";
  }
}
