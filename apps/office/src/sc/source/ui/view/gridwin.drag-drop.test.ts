/** @fileoverview Pinned Calc private drop placement, structural history and source boundary behavior. */
import { assert, expect, it } from "vitest";
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange } from "../../../inc/address";
import { InsCellCmd } from "../../../inc/global";
import { ScTableProtection } from "../../core/data/tabprotection";
import { ScDocShell } from "../docshell/docsh";
import { ScTabViewShell } from "./tabvwsh4";
import { AcceptPrivateDrop, DropTransferObj } from "./gridwin.drag-drop";

/** Builds the original zero-offset private transfer for a marked source. @param range - Source cells. @returns Native transfer. */
function drag(range: ScRange) {
  return {
    range,
    cursor: range.aStart,
    rowOffset: 0,
    columnOffset: 0,
    moveAllowed: true,
  };
}

it("moves down or left in the original stripe and rejects a crossing insertion", /** Checks opposite direction, overlap checks and original post-deletion correction. @returns Nothing. */ () => {
  for (const vertical of [true, false]) {
    const shell = new ScDocShell();
    try {
      const doc = shell.GetDocument();
      const view = new ScTabViewShell(shell);
      /** Resolves the test's horizontal or vertical stripe. @param index - Cell index. @returns Native location. */
      function address(index: number): ScAddress {
        return new ScAddress(vertical ? 0 : index, vertical ? index : 0, 0);
      }
      for (let index = 0; index < 7; ++index) doc.SetValue(address(index), index + 1);
      const start = vertical ? 1 : 4;
      const source = drag(new ScRange(address(start), address(start + 1)));
      view.MarkRange(source.range, true);
      expect(AcceptPrivateDrop(doc, source, address(start + 1), "move", true)).toBeUndefined();
      const offLane = vertical ? new ScAddress(1, start + 1, 0) : new ScAddress(start + 1, 1, 0);
      const overlap = {
        ...source,
        range: vertical
          ? new ScRange(0, start, 0, 1, start + 1, 0)
          : new ScRange(start, 0, 0, start + 1, 1, 0),
      };
      expect(AcceptPrivateDrop(doc, overlap, offLane, "move", true)).toBeUndefined();
      const accepted = AcceptPrivateDrop(doc, source, address(vertical ? 5 : 1), "move", true);
      assert(accepted);
      expect(accepted.insert).toBe(vertical ? InsCellCmd.INS_CELLSDOWN : InsCellCmd.INS_CELLSRIGHT);
      expect(DropTransferObj(view, shell, source, accepted)).toBe(true);
      /** Reads the actual moved document stripe. @returns Current values. */
      function stripe() {
        return [0, 1, 2, 3, 4, 5, 6].map(
          /** Reads one cell in the stripe. @param index - Axis coordinate. @returns Actual value. */ (
            index,
          ) => doc.GetValue(address(index)),
        );
      }
      const expected = vertical ? [1, 4, 5, 2, 3, 6, 7] : [1, 5, 6, 2, 3, 4, 7];
      expect(stripe()).toEqual(expected);
      expect(shell.GetUndoManager().GetUndoActionCount()).toBe(1);
      expect(shell.Undo()).toBe(true);
      expect(stripe()).toEqual([1, 2, 3, 4, 5, 6, 7]);
      expect(shell.Redo()).toBe(true);
      expect(stripe()).toEqual(expected);
    } finally {
      shell.Close();
    }
  }
});

it("retains an already completed insertion when the source range correction exceeds the sheet", /** Preserves the native compound action's partial-completion boundary. @returns Nothing. */ () => {
  const shell = new ScDocShell();
  try {
    const doc = shell.GetDocument();
    const view = new ScTabViewShell(shell);
    const source = drag(new ScRange(0, doc.MaxRow() - 1, 0, 0, doc.MaxRow(), 0));
    const prior = new ScAddress(0, 2, 0);
    doc.SetValue(prior, 11);
    const target = AcceptPrivateDrop(doc, source, new ScAddress(0, 1, 0), "move", true);
    assert(target);
    expect(DropTransferObj(view, shell, source, target)).toBe(false);
    expect(doc.GetValue(prior)).toBe(0);
    expect(doc.GetValue(new ScAddress(0, 4, 0))).toBe(11);
    expect(shell.GetUndoManager().GetUndoActionCount()).toBe(1);
    expect(shell.Undo()).toBe(true);
    expect(doc.GetValue(prior)).toBe(11);
  } finally {
    shell.Close();
  }
});

it("reports an admitted LinkBlock after the native paste rejects a protected destination", /** Preserves LinkBlock's upstream return value and overlapping source rejection. @returns Nothing. */ () => {
  const shell = new ScDocShell();
  try {
    const doc = shell.GetDocument();
    const view = new ScTabViewShell(shell);
    const source = new ScRange(0, 0, 0, 0, 1, 0);
    const target = new ScAddress(2, 3, 0);
    doc.SetValue(source.aStart, 42);
    const protection = new ScTableProtection();
    protection.setProtected(true);
    doc.SetTabProtection(0, protection);
    expect(view.LinkBlock(source, new ScAddress(0, 1, 0))).toBe(false);
    expect(view.LinkBlock(source, target)).toBe(true);
    expect(doc.GetFormulaCell(target)).toBeNull();
    expect(view.GetViewData().GetCurX()).toBe(target.Col());
    expect(view.GetViewData().GetCurY()).toBe(target.Row());
    expect(shell.GetUndoManager().GetUndoActionCount()).toBe(0);
  } finally {
    shell.Close();
  }
});

it("ports the original link paste into B2:B4 on a second sheet", /** Checks testCopyPasteAsLink values through the actual same-document LinkBlock owner. @returns Nothing. */ () => {
  const shell = new ScDocShell();
  const name = unicode("Sheet2");
  try {
    const doc = shell.GetDocument();
    const view = new ScTabViewShell(shell);
    expect(doc.InsertTab(1, name)).toBe(true);
    for (let row = 0; row < 3; ++row) doc.SetValue(new ScAddress(0, row, 0), row + 1);
    expect(view.LinkBlock(new ScRange(0, 0, 0, 0, 2, 0), new ScAddress(1, 1, 1))).toBe(true);
    for (let row = 1; row <= 3; ++row) {
      const result = doc.GetFormulaCell(new ScAddress(1, row, 1));
      assert(result);
      expect(result.GetValue()).toBe(row);
    }
  } finally {
    name.dispose();
    shell.Close();
  }
});
