/** @fileoverview Exercises Calc text command state against real filtered and manually hidden rows. */
import { expect, it } from "vitest";
import { createCalcSession } from "../composition/calc-module";
import { ScAddress } from "../../inc/address";
import { FontWeight } from "../../../tools/inc/fontenum";
import type { SvxWeightItem } from "../../../editeng/inc/wghtitem";

const textCommands = [
  ".uno:Bold",
  ".uno:Italic",
  ".uno:UnderlineDouble",
  ".uno:AlignLeft",
  ".uno:AlignTop",
];

for (const filtered of [true, false])
  it(`Calc text commands read rows hidden by ${filtered ? "filter" : "hand"} with native selection semantics`, /** Checks state, visible-only application and history without rewriting the view marks. @returns Nothing. */ () => {
    const session = createCalcSession(),
      c = session.controller,
      doc = c.shell.GetDocument(),
      dispatch = session.frame.GetDispatcher();
    try {
      doc.SetRowHidden(1, 1, 0, true);
      if (filtered) doc.SetRowFiltered(1, 1, 0, true);
      c.Select(0, 0);
      c.Select(0, 2, true);
      for (const command of textCommands) dispatch.Execute(command);
      const marks = c.viewData.GetMarkData();
      const weight = () =>
        [0, 1, 2].map(
          /** Reads each stored weight. @param row - Selected row. @returns Native weight. */ (
            row,
          ) =>
            (doc.GetPattern(new ScAddress(0, row, 0))?.GetItem(102) as SvxWeightItem).GetWeight(),
        );
      const { WEIGHT_NORMAL: normal, WEIGHT_BOLD: bold } = FontWeight;
      expect(weight()).toEqual([bold, filtered ? normal : bold, bold]);
      for (const command of [...textCommands, ".uno:Underline"]) {
        expect
          .soft(dispatch.QueryState(command), command)
          .toMatchObject({ checked: true, mixed: false });
      }
      expect(dispatch.QueryState(".uno:CommonAlignLeft").checked).toBe(!filtered);
      expect(marks.IsCellMarked(0, 1)).toBe(true);
      c.Undo();
      expect(dispatch.QueryState(".uno:AlignTop").checked).toBe(false);
      c.Redo();
      expect(dispatch.QueryState(".uno:AlignTop").checked).toBe(true);
      // ScUndoSelectionAttr restores the affected marks, excluding filtered rows.
      expect(marks.IsCellMarked(0, 0)).toBe(true);
      expect(marks.IsCellMarked(0, 1)).toBe(!filtered);
      expect(marks.IsCellMarked(0, 2)).toBe(true);
      if (filtered) {
        doc.SetRowFiltered(1, 1, 0, false);
        c.Select(0, 0);
        c.Select(0, 2, true);
        expect(dispatch.QueryState(".uno:Bold").mixed).toBe(true);
      }
    } finally {
      session.Close();
    }
  });

it("skips separate filtered spans in a full column without changing the selection", /** Checks the last occupied rows and the intervening defaults. @returns Nothing. */ () => {
  const session = createCalcSession(),
    c = session.controller,
    doc = c.shell.GetDocument();
  try {
    const last = doc.MaxRow();
    for (const row of [4, last - 1]) {
      c.Select(0, row);
      c.SetCharacterFormat("bold", true);
      doc.SetRowFiltered(row, row + 1, 0, true);
    }
    c.Select(0, 0);
    c.MarkColumns();
    expect(c.GetCharacterState("bold")).toBe(false);
    expect(c.viewData.GetMarkData().IsCellMarked(0, last)).toBe(true);
    doc.SetRowFiltered(last - 1, last, 0, false);
    expect(c.GetCharacterState("bold")).toBeUndefined();
  } finally {
    session.Close();
  }
});
