/** @fileoverview Consumed ScFunctionData accumulator from native subtotal.cxx. */
import { ScSubTotalFunc as Func } from "../../../inc/global";

/** Native status function accumulator for the supported numeric and count metrics. */
export class ScFunctionData {
  private count = 0;
  private value = 0;
  private error = false;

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
      default:
        return this.value;
    }
  }
}
