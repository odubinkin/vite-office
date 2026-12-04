/** @fileoverview Original Calc Covariance comparison tool. */
import { ScMatrixComparisonGenerator } from "./MatrixComparisonGenerator";

export const SID_COVARIANCE_DIALOG = 26175;
export const covarianceTitle = "Covariance";

/** Connects the original population covariance heading and formula to the comparison generator. */
export class ScCovarianceDialog extends ScMatrixComparisonGenerator {
  /** Gets the original covariance undo caption. @returns History name. */
  protected override GetUndoName(): string {
    return covarianceTitle;
  }
  /** Gets the source matrix heading. @returns Original header. */
  protected override GetLabel(): string {
    return "Covariances";
  }
  /** Gets the source paired formula. @returns Covariance template. */
  protected override GetTemplate(): string {
    return "=COVAR(%VAR1%; %VAR2%)";
  }
}
