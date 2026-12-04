/** @fileoverview Exercises original Writer AutoSum selection and the bound formula toolbar. */
import { act, fireEvent, render, screen } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { RES_BOXATR_FORMULA } from "../../inc/hintids";
import {
  SwTableBoxFormula,
  SwTableBoxNumFormat,
  SwTableBoxValue,
} from "../../source/core/attr/cellatr";
import { GetAutoSum } from "../../source/core/frmedt/fetab-autosum";
import type { SwTableBox } from "../../source/core/table/swtable";
import { WRITER_COMMAND_IDS } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { WriterWorkbench } from "./writer-view";

/** Builds a native table with the cached numeric items created by Writer number recognition. @param source - Box contents or subtotal formula. @returns Original document owners. */
function makeTable(source: readonly (readonly (number | string | SwTableBoxFormula)[])[]) {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const table = doc.nodes.MakeTableNode("Operands", { width: 7200 }, doc.paragraphs[0]);
  const columns = source[0]?.length ?? 0;
  for (let column = 0; column < columns; ++column) table.AddColumnWidth(7200 / columns);
  const boxes: SwTableBox[] = [];
  for (const row of source) {
    const cells = doc.nodes.AppendTableRow(table, columns).GetTabBoxes();
    for (const [index, value] of row.entries()) {
      const box = cells[index];
      const node = box?.GetParagraphs()[0];
      assert(box && node);
      if (typeof value === "string") node.SetText(value);
      else if (typeof value === "number") {
        node.SetText(String(value));
        const format = box.ClaimFrameFormat();
        format.SetFormatAttr(new SwTableBoxNumFormat(0));
        format.SetFormatAttr(new SwTableBoxValue(value));
      } else box.ClaimFrameFormat().SetFormatAttr(value);
      boxes.push(box);
    }
  }
  return { session, view, shell, doc, boxes };
}

it("opens Sum on the contextual toolbar and preserves native empty-cell history", /** Exercises generated placement, original formula input, cancel and native history. @returns Nothing. */ () => {
  const { session, view, shell, doc, boxes } = makeTable([[2, 4, ""]]);
  const cell = boxes[2];
  const node = cell?.GetParagraphs()[0];
  assert(cell && node);
  shell.FocusNode(node);
  const mounted = render(<WriterWorkbench isActive view={view} />);
  try {
    expect(WRITER_COMMAND_IDS.autoSum).toBe(".uno:AutoSum");
    const sum = screen.getByRole("button", { name: "Sum" });
    fireEvent.click(sum);
    let entry = screen.getByRole("textbox", { name: "Formula Text" });
    expect(entry).toHaveValue("=sum(<A1>|<B1>)");
    expect(entry).toHaveFocus();
    expect(doc.GetUndoManager().GetUndoActionCount()).toBe(0);
    expect(node.GetText()).toBe("");
    fireEvent.keyDown(entry, { key: "Escape" });
    expect(screen.queryByRole("textbox", { name: "Formula Text" })).toBeNull();
    expect(
      cell.GetFrameFormat().GetAttrSet().GetItemIfSet(RES_BOXATR_FORMULA, false),
    ).toBeUndefined();

    fireEvent.click(sum);
    entry = screen.getByRole("textbox", { name: "Formula Text" });
    fireEvent.keyDown(entry, { key: "F2" });
    expect(node.GetText()).toBe("6");
    const formula = cell.GetFrameFormat().GetAttrSet().GetItemIfSet(RES_BOXATR_FORMULA, false);
    assert(formula instanceof SwTableBoxFormula);
    expect(formula.GetFormula()).toBe("sum(<A1>|<B1>)");
    act(
      /** Removes and reinstalls the source formula item while retaining the empty-string undo behavior. @returns Nothing. */
      () => {
        expect(shell.Undo()).toBe(true);
        expect(
          cell.GetFrameFormat().GetAttrSet().GetItemIfSet(RES_BOXATR_FORMULA, false),
        ).toBeUndefined();
        expect(node.GetText()).toBe("6");
        expect(shell.Redo()).toBe(true);
        expect(
          cell.GetFrameFormat().GetAttrSet().GetItemIfSet(RES_BOXATR_FORMULA, false),
        ).toBeInstanceOf(SwTableBoxFormula);
        expect(node.GetText()).toBe("6");
      },
    );
  } finally {
    mounted.unmount();
    session.Close();
  }
});

it("chooses the column before the row, skips trailing blanks and selects contained subtotals", /** Uses original row order and explicit box reference identities. @returns Nothing. */ () => {
  const subtotal = new SwTableBoxFormula("sum(<B1:B2>)");
  const { session, view, shell, boxes } = makeTable([
    ["", 2],
    ["", 4],
    ["", subtotal],
    ["", ""],
    [9, ""],
  ]);
  const total = boxes.at(-1)?.GetParagraphs()[0];
  assert(total);
  try {
    shell.FocusNode(total);
    expect(GetAutoSum(shell)).toBe("sum(<B3>)");
    expect(view.Execute(WRITER_COMMAND_IDS.autoSum).status).toBe("executed");
    expect(view.GetInputWindow().GetSnapshot()?.initial).toBe("=sum(<B3>)");
    view.GetInputWindow().Close(true);
    const empty = boxes[0]?.GetParagraphs()[0];
    assert(empty);
    shell.FocusNode(empty);
    expect(GetAutoSum(shell)).toBe("sum");
  } finally {
    session.Close();
  }
});

it("uses a row instead of a column across a text boundary and retains blanks after an external subtotal", /** Exercises native boxed value admission, including formulas referring outside the candidate cells. @returns Nothing. */ () => {
  const formula = new SwTableBoxFormula("<External.A1>");
  const { session, shell, doc, boxes } = makeTable([
    ["", "", "text", ""],
    [formula, "", "", ""],
  ]);
  const external = doc.nodes.MakeTableNode("External", { width: 2400 });
  external.AddColumnWidth(2400);
  doc.nodes.AppendTableRow(external, 1);
  const active = boxes[6]?.GetParagraphs()[0];
  assert(active);
  try {
    shell.FocusNode(active);
    expect(GetAutoSum(shell)).toBe("sum(<A2>|<B2>)");
  } finally {
    session.Close();
  }
});
