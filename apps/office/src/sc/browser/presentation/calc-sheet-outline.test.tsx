/** @fileoverview Production Calc manual outline commands and model history. */
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, assert, expect, it } from "vitest";
import { ScAddress, ScRange } from "../../inc/address";
import type { ScDocument } from "../../inc/document";
import { unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { readOdsDocument, writeOdsDocument } from "../../source/filter/xml/xmlwrap";
import { changeOutlineDetail } from "../../source/ui/docshell/olinefun";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

afterEach(/** Releases the UI after each test. @returns Nothing. */ () => cleanup());

/** Opens the source outline submenu. @param label - Exact command label. @returns Native menu button. */
function command(label: string): HTMLElement {
  fireEvent.click(screen.getByRole("menuitem", { name: "Data" }));
  fireEvent.click(screen.getByRole("menuitem", { name: "Group and Outline" }));
  return screen.getByRole("menuitem", { name: label });
}

/** Replaces the marked block while retaining the actual Calc view. @param session - Existing document session. @param from - Lower coordinate. @param to - Upper coordinate. @returns Nothing. */
function mark(
  session: ReturnType<typeof createCalcSession>,
  from: [number, number],
  to: [number, number],
): void {
  const view = session.controller.viewData,
    marks = view.GetMarkData();
  marks.ResetMark();
  marks.SetMarkArea(new ScRange(...from, view.GetTabNumber(), ...to, view.GetTabNumber()));
}

it("groups rows through the native radio dialog and shows, hides and clears details with undo", /** Verifies actual menu placements, modal focus, geometry, and history. @returns Completion. */ async () => {
  const s = createCalcSession();
  const { controller, frame, fileWorkflows, sheetWorkflows } = s;
  mark(s, [0, 1], [2, 3]);
  const doc = controller.shell.GetDocument();
  const sheet = doc.FetchTable(0);
  render(<CalcWorkbench {...{ controller, frame, fileWorkflows, sheetWorkflows }} />);
  fireEvent.click(command("Group…"));
  const group = screen.getByRole("dialog", { name: "Group" });
  expect(within(group).getByRole("group", { name: "Include" })).toBeInTheDocument();
  expect(within(group).getByRole("radio", { name: "Rows" })).toBeChecked();
  expect(within(group).getByRole("radio", { name: "Rows" })).toHaveFocus();
  await act(
    /** Groups rows from the selected range. @returns Completion. */ async () => {
      fireEvent.click(within(group).getByRole("button", { name: "OK" }));
    },
  );
  expect(sheet?.GetOutlineTable()?.GetRowArray().GetEntryByPos(0, 2)).toMatchObject({
    start: 1,
    end: 3,
  });
  expect(screen.getByRole("grid")).toHaveFocus();
  fireEvent.click(command("Hide Details"));
  expect(sheet?.RowHidden(2)).toBe(true);
  expect(sheet?.RowHidden(4)).toBe(false);
  fireEvent.click(command("Show Details"));
  expect(sheet?.RowHidden(2)).toBe(false);
  act(
    /** Restores the collapsed visibility. @returns Nothing. */ () => {
      controller.Undo();
    },
  );
  expect(sheet?.RowHidden(2)).toBe(true);
  fireEvent.click(command("Remove Outline"));
  expect(sheet?.GetOutlineTable()).toBeUndefined();
  expect(sheet?.RowHidden(2)).toBe(false);
  act(
    /** Restores groups and their hidden rows. @returns Nothing. */ () => {
      controller.Undo();
    },
  );
  expect(sheet?.GetOutlineTable()?.GetRowArray().GetEntryByPos(0, 2)?.hidden).toBe(true);
  expect(sheet?.RowHidden(2)).toBe(true);
  s.Close();
});

it("ungroups the touched level and promotes its nested groups on the chosen axis", /** Covers the native RowOrCol item and nested undo history. @returns Completion. */ async () => {
  const s = createCalcSession(),
    d = s.frame.GetDispatcher();
  const sheet = s.controller.shell.GetDocument().FetchTable(0);
  mark(s, [1, 0], [7, 2]);
  const outer = d.Execute(".uno:Group", "C");
  if (outer.status !== "executed") throw new Error("Outer Group disabled");
  await outer.value;
  mark(s, [3, 0], [5, 2]);
  const inner = d.Execute(".uno:Group", "C");
  if (inner.status !== "executed") throw new Error("Inner Group disabled");
  await inner.value;
  expect(sheet?.GetOutlineTable()?.GetColArray().GetDepth()).toBe(2);
  mark(s, [1, 0], [7, 2]);
  const remove = d.Execute(".uno:Ungroup", "C");
  if (remove.status !== "executed") throw new Error("Ungroup disabled");
  await remove.value;
  expect(sheet?.GetOutlineTable()?.GetColArray().GetEntries(0)).toMatchObject([
    { start: 3, end: 5 },
  ]);
  expect(sheet?.GetOutlineTable()?.GetColArray().GetDepth()).toBe(1);
  s.controller.Undo();
  expect(sheet?.GetOutlineTable()?.GetColArray().GetDepth()).toBe(2);
  s.controller.Redo();
  expect(sheet?.GetOutlineTable()?.GetColArray().GetDepth()).toBe(1);
  s.Close();
});

it("preserves filtered rows on outline expansion and uses the native outer hull of matching groups", /** Checks source visibility semantics and undo over segmented rows. @returns Nothing. */ () => {
  const s = createCalcSession(),
    shell = s.controller.shell;
  const doc = shell.GetDocument(),
    sheet = doc.FetchTable(0);
  sheet?.StartOutlineTable().GetRowArray().Insert(1, 2, true);
  sheet?.StartOutlineTable().GetRowArray().Insert(5, 6, true);
  doc.ShowRows(1, 6, 0, false);
  doc.SetRowFiltered(2, 2, 0, true);
  expect(changeOutlineDetail(shell, new ScRange(0, 1, 0, 0, 6, 0), "show")).toBe(true);
  expect(doc.RowHidden(1, 0)).toBe(false);
  expect(doc.RowFiltered(2, 0)).toBe(true);
  expect(doc.RowHidden(2, 0)).toBe(true);
  expect(doc.RowHidden(3, 0)).toBe(false);
  expect(doc.RowHidden(6, 0)).toBe(false);
  s.controller.Undo();
  expect(doc.RowHidden(3, 0)).toBe(true);
  expect(doc.RowFiltered(2, 0)).toBe(true);
  s.Close();
});

it("derives automatic row and column outlines through the Data menu and saves them in ODS", /** Verifies title, both axes, replacement, history and package persistence. @returns Completion. */ async () => {
  const session = createCalcSession();
  const { controller } = session;
  const doc = controller.shell.GetDocument();
  const sheet = doc.FetchTable(0);
  assert(sheet);
  const outline = sheet.StartOutlineTable();
  outline.GetRowArray().Insert(8, 10, true);
  doc.ShowRows(8, 10, 0, false);
  doc.SetRowFiltered(9, 9, 0, true);
  putFormula(doc, 0, 4, "=SUM(A1:A3)");
  putFormula(doc, 4, 5, "=SUM(D6;B6:C6)");
  putFormula(doc, 4, 7, "=SUM(F8:H8)");
  render(<CalcWorkbench {...session} />);
  try {
    fireEvent.click(command("AutoOutline"));
    expect(sheet.GetOutlineTable()?.GetRowArray().GetEntries(0)).toMatchObject([
      { start: 0, end: 2 },
    ]);
    expect(sheet.GetOutlineTable()?.GetColArray().GetEntries(0)).toMatchObject([
      { start: 1, end: 3 },
    ]);
    expect(sheet.RowHidden(8)).toBe(false);
    expect(sheet.RowHidden(9)).toBe(true);

    act(
      /** Restores the prior groups and visibility. @returns Nothing. */ () => {
        expect(controller.Undo()).toBe(true);
      },
    );
    expect(sheet.RowHidden(8)).toBe(true);
    expect(sheet.GetOutlineTable()?.GetRowArray().GetEntries(0)).toMatchObject([
      { start: 8, end: 10, hidden: true },
    ]);
    act(
      /** Replays formula-derived grouping. @returns Nothing. */ () => {
        expect(controller.Redo()).toBe(true);
      },
    );
    expect(sheet.GetOutlineTable()?.GetRowArray().GetEntries(0)).toMatchObject([
      { start: 0, end: 2 },
    ]);

    const reopened = await readOdsDocument(await writeOdsDocument(doc));
    try {
      expect(reopened.FetchTable(0)?.GetOutlineTable()?.GetColArray().GetEntries(0)).toMatchObject([
        { start: 1, end: 3 },
      ]);
      expect(reopened.FetchTable(0)?.GetOutlineTable()?.GetRowArray().GetEntries(0)).toMatchObject([
        { start: 0, end: 2 },
      ]);
    } finally {
      reopened.Dispose();
    }
  } finally {
    session.Close();
  }
});

it("scans the enclosing selection and repeats against the new marked area", /** Checks disjoint source selection bounds and repeat target. @returns Completion. */ async () => {
  const session = createCalcSession();
  const { controller, frame } = session;
  try {
    const doc = controller.shell.GetDocument();
    const sheet = doc.FetchTable(0);
    assert(sheet);
    putFormula(doc, 1, 4, "=SUM(B2:B4)");
    putFormula(doc, 5, 6, "=SUM(F2:F6)");
    const marks = controller.viewData.GetMarkData();
    marks.SetMultiMarkArea(new ScRange(0, 3, 0));
    marks.SetMultiMarkArea(new ScRange(2, 5, 0));
    const dispatch = frame.GetDispatcher().Execute(".uno:AutoOutline");
    expect(dispatch.status).toBe("executed");
    if (dispatch.status === "executed") await dispatch.value;
    expect(sheet.GetOutlineTable()?.GetRowArray().GetEntries(0)).toMatchObject([
      { start: 1, end: 3 },
    ]);

    mark(session, [5, 6], [5, 6]);
    expect(controller.CanRepeat()).toBe(true);
    expect(controller.Repeat()).toBe(true);
    expect(sheet.GetOutlineTable()?.GetRowArray().GetEntries(0)).toMatchObject([
      { start: 1, end: 5 },
    ]);
  } finally {
    session.Close();
  }
});

/** Inserts source formula text through the original document compiler. @param doc - Worksheet model. @param col - Formula column. @param row - Formula row. @param formula - Text. @returns Nothing. */
function putFormula(doc: ScDocument, col: number, row: number, formula: string): void {
  const value = unicode(formula);
  try {
    const address = new ScAddress(col, row, 0);
    doc.SetString(address, value);
    expect(doc.GetFormulaCell(address)).toBeDefined();
  } finally {
    value.dispose();
  }
}

it("combines consecutive RPN references only when they tile one range", /** Exercises native adjacency, mixed operands, gaps and duplicate cells. @returns Nothing. */ () => {
  const session = createCalcSession();
  const doc = session.controller.shell.GetDocument();
  try {
    const position = new ScAddress(4, 6, 0);
    const cases = [
      ["=SUBTOTAL(9;E1:E3)", [4, 0, 0, 4, 2, 0]],
      ["=SUM(E3;E1:E2)", [4, 0, 0, 4, 2, 0]],
      ["=SUM(E1;E3)", undefined],
      ["=SUM(E1:E3;E3:E5)", undefined],
      ["=SUM(E1;E1)", undefined],
      ["=SUM(E1;E2;1)", undefined],
      ["=SUM(E1;F2)", undefined],
    ] as const;
    for (const [formula, expected] of cases) {
      putFormula(doc, position.Col(), position.Row(), formula);
      expect(
        doc.GetFormulaCell(position)?.HasRefListExpressibleAsOneReference()?.GetVars(),
      ).toEqual(expected);
    }
  } finally {
    session.Close();
  }
});
