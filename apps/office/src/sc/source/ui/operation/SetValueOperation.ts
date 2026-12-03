/** @fileoverview Numeric ScDocFunc mutation using the original SetValueOperation and cell undo owner. */
import { ScRange, type ScAddress } from "../../../inc/address";
import { ScCellValue } from "../../../inc/cellvalue";
import { HasAttrFlags } from "../../../inc/global";
import type { ScDocFunc } from "../docshell/docfunc";
import type { ScDocShell } from "../docshell/docsh";
import { ScUndoSetCell } from "../undo/undocell";
import { Operation, OperationType } from "./Operation";

/** Writes a native scalar and records the complete prior cell in the current sheet view. */
export class SetValueOperation extends Operation {
  /** Prepares a value insertion. @param docFunc - Document operation owner. @param shell - Document shell. @param position - Source cell address. @param value - Numeric value. @param api - API rather than interactive invocation. @returns Operation. */
  constructor(
    private readonly docFunc: ScDocFunc,
    private readonly shell: ScDocShell,
    private readonly position: ScAddress,
    private readonly value: number,
    api: boolean,
  ) {
    super(OperationType.SetValue, true, api);
  }

  /** Samples the old value before writing and performs the original post-write height and shell updates. @returns Success. */
  protected override runImplementation(): boolean {
    const doc = this.shell.GetDocument();
    const range = new ScRange(this.position);
    const height = doc.HasAttrib(range, HasAttrFlags.NeedHeight);
    const previous = new ScCellValue(doc.GetRefCellValue(this.position));
    doc.SetValue(this.position, this.value);
    this.shell
      .GetUndoManager()
      .AddUndoAction(
        new ScUndoSetCell(
          this.shell,
          this.position,
          previous,
          new ScCellValue(doc.GetRefCellValue(this.position)),
        ),
      );
    if (height) this.docFunc.AdjustRowHeight(range, true, this.mbApi);
    this.shell.ResolveSpilledOutputs();
    this.shell.SetDocumentModified();
    return true;
  }
}
