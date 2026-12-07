/** @fileoverview Document-owned interpreter parameters for native calculation tables. */
import { ScAddress } from "./address";
import type { ScFormulaCell } from "./formulacell";

/** Original mutable parameters for one evaluation of a calculation-table formula. */
export class ScInterpreterTableOpParams {
  aOld1 = new ScAddress();
  aOld2 = new ScAddress();
  aNew1 = new ScAddress();
  aNew2 = new ScAddress();
  aFormulaPos = new ScAddress();
  bValid = false;
  bRefresh = false;
  bCollectNotifications = true;
  aNotifiedFormulaCells: ScFormulaCell[] = [];
  aNotifiedFormulaPos: ScAddress[] = [];

  /** Tests the original dependency cache key. @param other - Active operation. @returns Whether the notified addresses can be reused. */
  equals(other: ScInterpreterTableOpParams): boolean {
    return (
      this.bValid &&
      other.bValid &&
      this.aOld1.equals(other.aOld1) &&
      this.aOld2.equals(other.aOld2) &&
      this.aFormulaPos.equals(other.aFormulaPos)
    );
  }

  /** Copies the calculation-table parameters without retaining live cell pointers. @returns Dependency cache entry. */
  Copy(): ScInterpreterTableOpParams {
    const copy = Object.assign(new ScInterpreterTableOpParams(), this);
    copy.aNotifiedFormulaCells = [];
    copy.aNotifiedFormulaPos = this.aNotifiedFormulaPos.slice();
    return copy;
  }
}
