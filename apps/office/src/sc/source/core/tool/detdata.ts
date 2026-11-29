/** @fileoverview Native Calc document auditing operations and their replay order. */
import { ScAddress, type ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import type { UpdateRefMode } from "../../../inc/global";
import { ScRefUpdateRes } from "../inc/refupdat";
import { ScRefUpdate } from "./refupdat";

/** Native operation identifiers in ScDetOpType order. */
export enum ScDetOpType {
  SCDETOP_ADDSUCC,
  SCDETOP_DELSUCC,
  SCDETOP_ADDPRED,
  SCDETOP_DELPRED,
  SCDETOP_ADDERROR,
}

/** Stores a single command's original document anchor and operation. */
export class ScDetOpData {
  private readonly position: ScAddress;

  /** Copies a command's anchor into document ownership. @param position - Original cursor. @param operation - Successful native command. @returns Operation. */
  constructor(
    position: ScAddress,
    private readonly operation: ScDetOpType,
  ) {
    this.position = new ScAddress(position);
  }

  /** Reads the native command anchor. @returns Operation address. */
  GetPos(): ScAddress {
    return this.position;
  }

  /** Reads the native command identifier. @returns Operation type. */
  GetOperation(): ScDetOpType {
    return this.operation;
  }
}

/** Native ordered command history used to rebuild drawing objects. */
export class ScDetOpList {
  private readonly operations: ScDetOpData[];
  private hasAddError = false;

  /** Copies native list contents. The original copy constructor clears the cached error flag. @param source - Existing list for reference or drawing undo. @returns Owned list. */
  constructor(source?: ScDetOpList) {
    this.operations =
      source?.operations.map(
        /** Copies a command into the new owner's address storage. @param entry - Original command. @returns Owned command. */
        (entry) => new ScDetOpData(entry.GetPos(), entry.GetOperation()),
      ) ?? [];
  }

  /** Reconstitutes a retained list and its native flag from an in-memory snapshot. @param operations - Original replay operations. @param hasAddError - Captured cache state. @returns Restored list. */
  static Restore(operations: readonly ScDetOpData[], hasAddError: boolean): ScDetOpList {
    const list = new ScDetOpList();
    for (const operation of operations) list.Append(operation);
    list.hasAddError = hasAddError;
    return list;
  }

  /** Appends the latest successful operation. @param entry - Command to retain. @returns Nothing. */
  Append(entry: ScDetOpData): void {
    if (entry.GetOperation() === ScDetOpType.SCDETOP_ADDERROR) this.hasAddError = true;
    this.operations.push(new ScDetOpData(entry.GetPos(), entry.GetOperation()));
  }

  /** Removes the newest command during drawing undo, retaining the original cached flag. @returns Nothing. */
  RemoveLast(): void {
    this.operations.pop();
  }

  /** Removes operations belonging to a deleted worksheet. @param tab - Removed sheet index. @returns Nothing. */
  DeleteOnTab(tab: number): void {
    for (let index = this.operations.length - 1; index >= 0; index--)
      if (this.operations[index]?.GetPos().Tab() === tab) this.operations.splice(index, 1);
  }

  /** Updates recorded addresses through Calc's structural reference transform. @param doc - Workbook. @param mode - Native transform mode. @param area - Transformed range. @param dx - Column displacement. @param dy - Row displacement. @param dz - Sheet displacement. @returns Nothing. */
  UpdateReference(
    doc: ScDocument,
    mode: UpdateRefMode,
    area: ScRange,
    dx: number,
    dy: number,
    dz: number,
  ): void {
    for (const entry of this.operations) {
      const position = entry.GetPos();
      const coords = position.GetVars();
      const [result, col, row, tab] = ScRefUpdate.Update(
        doc,
        mode,
        ...area.GetVars(),
        dx,
        dy,
        dz,
        ...coords,
        ...coords,
      );
      if (result !== ScRefUpdateRes.UR_NOTHING) position.Set(col, row, tab);
    }
  }

  /** Compares the original ordered command contents for reference undo. @param other - Replacement operation list. @returns Whether all operations match. */
  equals(other: ScDetOpList): boolean {
    return (
      this.Count() === other.Count() &&
      this.operations.every(
        /** Checks the original position and operation, not the cached error flag. @param entry - Original command. @param index - Replay index. @returns Whether the command matches. */
        (entry, index) => {
          const next = other.operations[index];
          return (
            next?.GetOperation() === entry.GetOperation() && next.GetPos().equals(entry.GetPos())
          );
        },
      )
    );
  }

  /** Reports whether an error command has been appended. @returns Native cached flag. */
  HasAddError(): boolean {
    return this.hasAddError;
  }

  /** Reports the number of stored operations. @returns List size. */
  Count(): number {
    return this.operations.length;
  }

  /** Returns the operations in native execution order. @returns Borrowed command sequence. */
  GetDataVector(): readonly ScDetOpData[] {
    return this.operations;
  }
}
