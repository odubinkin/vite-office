/** @fileoverview ScFunctionData accumulator from native subtotal.cxx. */
import { ScSubTotalFunc as Func } from "../../../inc/global";

/** Native numeric accumulator shared by the status bar and consolidation. */
export class ScFunctionData {
  private count = 0;
  private value = 0;
  private error = false;
  private mean = 0;
  private squaredDeviation = 0;

  /** Binds the selected source function. @param func - Status function ordinal. @returns Accumulator. */
  constructor(readonly func: Func) {}

  /** Records original formula or numeric overflow failure. @returns Nothing. */
  SetError(): void {
    this.error = true;
  }

  /** Checks the source early termination condition. @returns Whether failed. */
  HasError(): boolean {
    return this.error;
  }

  /** Accumulates one visible value or a count of selected rows. @param next - Numeric value or selected rows. @param occurrences - Number of occupied values in a count-only block. @returns Nothing. */
  update(next: number, occurrences = 1): void {
    if (this.error) return;
    switch (this.func) {
      case Func.CNT:
      case Func.CNT2:
        this.count += occurrences;
        break;
      case Func.SELECTION_COUNT:
        this.count += next;
        break;
      case Func.AVE:
      case Func.SUM:
        this.value += next;
        if (!Number.isFinite(this.value)) this.SetError();
        else if (this.func === Func.AVE) ++this.count;
        break;
      case Func.PROD:
        if (!this.count) {
          this.value = next;
          this.count = 1;
        } else {
          this.value *= next;
          if (!Number.isFinite(this.value)) this.SetError();
        }
        break;
      case Func.VAR:
      case Func.STD:
      case Func.VARP:
      case Func.STDP: {
        const delta = next - this.mean;
        this.mean += delta / ++this.count;
        this.squaredDeviation += delta * (next - this.mean);
        break;
      }
      case Func.MIN:
        this.value = this.count ? Math.min(this.value, next) : next;
        this.count = 1;
        break;
      case Func.MAX:
        this.value = this.count ? Math.max(this.value, next) : next;
        this.count = 1;
        break;
      default:
        this.SetError();
    }
  }

  /** Projects the original result and its error condition. @returns Result or no value on source failure. */
  getResult(): number | undefined {
    if (this.error) return undefined;
    switch (this.func) {
      case Func.CNT:
      case Func.CNT2:
      case Func.SELECTION_COUNT:
        return this.count;
      case Func.AVE:
        return this.count ? this.value / this.count : undefined;
      case Func.VAR:
      case Func.STD:
      case Func.VARP:
      case Func.STDP: {
        const sample = this.func === Func.VAR || this.func === Func.STD;
        const denominator = this.count - Number(sample);
        if (denominator < 1) return;
        if (this.count === 1) return 0;
        const variance = this.squaredDeviation / denominator;
        if (variance < 0) return;
        return this.func === Func.STD || this.func === Func.STDP ? Math.sqrt(variance) : variance;
      }
      default:
        return this.value;
    }
  }
}
