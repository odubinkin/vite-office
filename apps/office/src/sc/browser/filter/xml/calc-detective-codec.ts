/** @fileoverview Worker transport for native Calc Detective replay commands. */
import { ScAddress } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { ScDetOpData, ScDetOpList, ScDetOpType } from "../../../source/core/tool/detdata";

/** One ordered command and its workbook cell anchor. */
type CalcDetectiveOperation = readonly [type: ScDetOpType, col: number, row: number, tab: number];

/** Structured clone of the native ordered operation list and its cached flag. */
export interface CalcDetectiveRecord {
  readonly operations: readonly CalcDetectiveOperation[];
  readonly hasAddError: boolean;
}

/** Captures the document's native Detective replay state. @param document - Workbook. @returns Worker data when the list is allocated. */
export function EncodeDetectiveOperations(document: ScDocument): CalcDetectiveRecord | undefined {
  const list = document.GetDetOpList();
  if (!list) return undefined;
  return {
    hasAddError: list.HasAddError(),
    operations: list.GetDataVector().map(
      /** Captures one command's ordered data. @param entry - Operation. @returns Worker tuple. */
      (entry) => [entry.GetOperation(), ...entry.GetPos().GetVars()],
    ),
  };
}

/** Restores the ordered native operations without rerunning them. @param document - Target workbook with sheets. @param record - Worker data. @returns Nothing. */
export function DecodeDetectiveOperations(document: ScDocument, record: CalcDetectiveRecord): void {
  if (typeof record.hasAddError !== "boolean" || !Array.isArray(record.operations))
    throw new Error("Invalid Calc Detective operation list.");
  const operations: ScDetOpData[] = [];
  for (const [type, col, row, tab] of record.operations) {
    if (
      !Number.isInteger(type) ||
      type < ScDetOpType.SCDETOP_ADDSUCC ||
      type > ScDetOpType.SCDETOP_ADDERROR ||
      !Number.isInteger(col) ||
      !Number.isInteger(row) ||
      !Number.isInteger(tab) ||
      !document.ValidColRow(col, row) ||
      !document.FetchTable(tab)
    )
      throw new Error("Invalid Calc Detective operation.");
    operations.push(new ScDetOpData(new ScAddress(col, row, tab), type));
  }
  document.SetDetOpList(ScDetOpList.Restore(operations, record.hasAddError));
}
