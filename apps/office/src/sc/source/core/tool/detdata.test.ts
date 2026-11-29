/** @fileoverview Native stored Detective commands and structural reference changes. */
import { expect, it } from "vitest";
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress } from "../../../inc/address";
import { ScDocument } from "../../../inc/document";
import { ScDetOpData, ScDetOpList, ScDetOpType } from "./detdata";

it("keeps recorded operation anchors with their sheets when inserting and deleting a tab", /** Tests native ScDocument tab updates using the command list. @returns Nothing. */ () => {
  const doc = new ScDocument();
  const names = [unicode("First"), unicode("Second"), unicode("Inserted")] as const;
  try {
    doc.InsertTab(0, names[0]);
    doc.InsertTab(1, names[1]);
    doc.AddDetectiveOperation(new ScDetOpData(new ScAddress(2, 1, 1), ScDetOpType.SCDETOP_ADDPRED));
    const operations = doc.GetDetOpList();
    expect(doc.InsertTab(1, names[2])).toBe(true);
    expect(operations?.GetDataVector()[0]?.GetPos().GetVars()).toEqual([2, 1, 2]);
    expect(doc.DeleteTab(0)).toBe(true);
    expect(operations?.GetDataVector()[0]?.GetPos().GetVars()).toEqual([2, 1, 1]);
    expect(doc.DeleteTab(1)).toBe(true);
    expect(operations?.Count()).toBe(0);
  } finally {
    for (const name of names) name.dispose();
    doc.Dispose();
  }
});

it("retains the append-only error flag on removal but clears it in a native copy", /** Preserves the native cache edge cases when undoing Detective changes. @returns Nothing. */ () => {
  const original = new ScDetOpList();
  const operation = new ScDetOpData(new ScAddress(), ScDetOpType.SCDETOP_ADDERROR);
  original.Append(operation);
  const copy = new ScDetOpList(original);
  expect(copy.GetDataVector()[0]?.GetOperation()).toBe(ScDetOpType.SCDETOP_ADDERROR);
  expect(copy.HasAddError()).toBe(false);
  original.RemoveLast();
  expect(original.Count()).toBe(0);
  expect(original.HasAddError()).toBe(true);
});
