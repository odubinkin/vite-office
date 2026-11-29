/** @fileoverview Native Detective Fill Mode command state for one Calc view. */
import { ScAddress } from "../../../inc/address";
import type { ScDocFunc } from "../docshell/docfunc";
import type { ScViewData } from "../inc/viewdata";

/** Native SID_FILL operation identifiers from sc.hrc. */
export enum ScAuditTool {
  AddPrecedent = 26476,
  DeletePrecedent = 26477,
  AddDependent = 26478,
  DeleteDependent = 26479,
}

/** Retains the selected auditing tool for the native view's lifetime. */
export class ScAuditingShell {
  private tool = ScAuditTool.AddPrecedent;

  /** Borrows the view cursor and shared document trace owner. @param view - Active Calc view data. @param docFunc - Document operation owner. @returns Auditing shell. */
  constructor(
    private readonly view: ScViewData,
    private readonly docFunc: ScDocFunc,
  ) {}

  /** Selects a tool without changing cells or drawings. @param tool - Native fill tool. @returns Nothing. */
  SetFunction(tool: ScAuditTool): void {
    this.tool = tool;
  }

  /** Reads the one selected tool. @returns Active fill tool. */
  GetFunction(): ScAuditTool {
    return this.tool;
  }

  /** Moves the cursor and executes the selected native trace operation. @param col - Clicked column. @param row - Clicked row. @param moveCursor - Active view's ordinary cursor movement. @returns Nothing. */
  Select(col: number, row: number, moveCursor: (col: number, row: number) => void): void {
    moveCursor(col, row);
    this.docFunc.DetectiveTrace(
      new ScAddress(this.view.GetCurX(), this.view.GetCurY(), this.view.CurrentTabForData()),
      this.tool === ScAuditTool.AddPrecedent || this.tool === ScAuditTool.DeletePrecedent
        ? "precedents"
        : "dependents",
      this.tool === ScAuditTool.DeletePrecedent || this.tool === ScAuditTool.DeleteDependent,
    );
  }
}
