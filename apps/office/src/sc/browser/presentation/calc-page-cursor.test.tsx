/** @fileoverview Native Calc page and visible-screen cursor commands in the mounted workbench. */
import { NfIndexTableOffset } from "../../../svl/inc/zforlist";
import { ScAddress } from "../../inc/address";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { SfxRequest } from "../../../sfx2/source/control/request";
import { SfxBoolItem } from "../../../svl/source/items/cenumitm";
import { SfxInt16Item, SfxInt32Item } from "../../../svl/source/items/intitem";
import { KEY_SHIFT } from "../../../vcl/keycodes";
import type { ScTable } from "../../inc/table";
import { ScSplitPos } from "../../source/ui/view/viewdata";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

afterEach(
  /** Restores DOM measurements after each fixture. @returns Nothing. */ () => {
    cleanup();
    vi.useRealTimers();
    vi.restoreAllMocks();
  },
);

/** Prepares a measured sheet with source row heights and column widths. @param width - Grid client width. @param height - Grid client height. @returns Session and sheet. */
function fixture(width: number, height: number) {
  vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(width);
  vi.spyOn(HTMLElement.prototype, "clientHeight", "get").mockReturnValue(height);
  const session = createCalcSession();
  const { controller: c, frame } = session;
  const doc = c.shell.GetDocument();
  const table = doc.FetchTable(0) as ScTable;
  table.SetRowHeightOnly(0, doc.MaxRow(), 300);
  for (let col = 0; col < 16; ++col) table.SetColWidth(col, 900);
  c.MeasureViewport(0, 0, width, height);
  return { session, c, doc, table, dispatch: frame.GetDispatcher() };
}

it("repaints the new page and preserves the source cursor offset across variable hidden rows", /** Ports the page-key invalidation scenario to the mounted browser viewport and checks both directions. @returns Nothing. */ () => {
  const { session, c, table, dispatch } = fixture(300, 122);
  table.SetRowHidden(3, 3, true);
  table.SetRowHeightOnly(4, 4, 600);
  c.Select(0, 2);
  render(<CalcWorkbench {...session} />);
  const grid = screen.getByRole("grid");
  fireEvent.keyDown(grid, { key: "PageDown" });
  expect(c.Address()).toBe("A8");
  expect(c.viewport.firstRow).toBe(5);
  expect(grid.scrollTop).toBe(c.viewport.scrollTop);
  expect(grid.scrollTop).toBeGreaterThan(0);
  expect(screen.getByRole("gridcell", { name: "A8" })).toBeVisible();
  fireEvent.keyDown(grid, { key: "PageUp" });
  expect(c.Address()).toBe("A3");
  expect(c.viewport.firstRow).toBe(0);

  fireEvent.keyDown(grid, { key: "PageDown" });
  act(
    /** Moves to the last then the first fully visible grid row. @returns Nothing. */ () => {
      dispatch.Execute(".uno:CursorEndOfScreen");
      expect(c.Address()).toBe("A10");
      dispatch.Execute(".uno:CursorTopOfScreen");
      expect(c.Address()).toBe("A6");
    },
  );
  cleanup();
  session.Close();
});

it("uses the active normal or frozen pane and keeps the other pane origin", /** Exercises leading normal and trailing frozen geometry and scroll ownership. @returns Nothing. */ () => {
  const { session, c, dispatch } = fixture(300, 222);
  c.Select(0, 5);
  dispatch.Execute(".uno:SplitWindow");
  c.viewData.SetActivePart(ScSplitPos.SC_SPLIT_TOPLEFT);
  c.Select(0, 0);
  render(<CalcWorkbench {...session} />);
  const grid = screen.getByRole("grid");
  expect(c.GetCursorPaneSize()[1]).toBe(100);
  fireEvent.keyDown(grid, { key: "PageDown" });
  expect(c.Address()).toBe("A6");
  expect(c.viewport.splitRows?.first).toBe(5);
  expect(c.viewport.firstRow).toBe(5);
  expect(c.viewData.GetActivePart()).toBe(ScSplitPos.SC_SPLIT_TOPLEFT);
  cleanup();
  session.Close();

  const frozen = fixture(300, 162);
  frozen.dispatch.ExecuteRequest(new SfxRequest(26184, [new SfxInt32Item(21160, 2)]));
  frozen.c.Select(0, 2);
  frozen.c.viewData.SetActivePart(ScSplitPos.SC_SPLIT_BOTTOMLEFT);
  render(<CalcWorkbench {...frozen.session} />);
  expect(frozen.c.GetCursorPaneSize()[1]).toBe(99);
  fireEvent.keyDown(screen.getByRole("grid"), { key: "PageDown" });
  expect(frozen.c.Address()).toBe("A7");
  expect(frozen.c.viewport.firstRow).toBe(6);
  expect(frozen.c.viewport.frozenRows).toMatchObject({ first: 0, last: 1 });
  act(
    /** Moves to the frozen leading pane before crossing its boundary. @returns Nothing. */ () => {
      frozen.c.Select(0, 0);
    },
  );
  expect(frozen.c.GetCursorPaneSize()[1]).toBe(40);
  fireEvent.keyDown(screen.getByRole("grid"), { key: "PageDown" });
  expect(frozen.c.Address()).toBe("A3");
  expect(frozen.c.viewData.GetActivePart()).toBe(ScSplitPos.SC_SPLIT_BOTTOMLEFT);
  cleanup();
  frozen.session.Close();
});

it("dispatches selected pages and preserves the native horizontal RTL direction difference", /** Checks original selection edges, typed repeat and direct page direction in RTL. @returns Nothing. */ () => {
  const { session, c, doc, dispatch } = fixture(228, 122);
  doc.SetLayoutRTL(0, true);
  c.Select(6, 2);
  render(<CalcWorkbench {...session} />);
  const grid = screen.getByRole("grid");
  const marks = c.viewData.GetMarkData();
  fireEvent.keyDown(grid, { key: "PageDown", altKey: true, shiftKey: true });
  expect(marks.IsCellMarked(3, 2)).toBe(true);
  expect(marks.IsCellMarked(7, 2)).toBe(false);
  expect(c.Address()).toBe("G3");
  act(
    /** Resets the marked block at the native active cell. @returns Nothing. */ () => {
      c.Select(6, 2);
    },
  );
  fireEvent.keyDown(grid, { key: "PageDown", altKey: true });
  expect(c.Address()).toBe("J3");

  act(
    /** Sets up native extending selection. @returns Nothing. */ () => {
      c.GetViewShell().LockModifiers(KEY_SHIFT);
    },
  );
  fireEvent.keyDown(grid, { key: "PageDown" });
  expect(marks.IsCellMarked(9, 7)).toBe(true);
  expect(c.Address()).toBe("J3");
  expect(c.viewport.firstRow).toBe(5);
  act(
    /** Sends a typed repeat and an explicit false that overrides the view lock. @returns Nothing. */ () => {
      c.Select(9, 2);
      const request = new SfxRequest(5735, [
        new SfxInt16Item(21160, 2),
        new SfxBoolItem(21161, false),
      ]);
      dispatch.ExecuteRequest(request);
      expect(request.IsDone()).toBe(true);
    },
  );
  expect(c.Address()).toBe("J13");
  cleanup();
  session.Close();
});
it("follows the moving block edge and scrolls back on contraction", /** Checks the mark and both scroll tracks while the anchor stays fixed. @returns Nothing. */ () => {
  const { session, c } = fixture(228, 122);
  render(<CalcWorkbench {...session} />);
  const grid = screen.getByRole("grid");
  for (let n = 0; n < 7; n++) fireEvent.keyDown(grid, { key: "ArrowDown", shiftKey: true });
  expect(c.Address()).toBe("A1");
  expect(c.viewData.GetMarkData().IsCellMarked(0, 7)).toBe(true);
  expect(c.viewport.firstRow).toBe(3);
  expect(grid.scrollTop).toBe(c.viewport.scrollTop);
  expect(grid.scrollTop).toBeGreaterThan(0);
  for (let n = 0; n < 4; n++) fireEvent.keyDown(grid, { key: "ArrowRight", shiftKey: true });
  expect(c.viewport.firstColumn).toBe(2);
  expect(c.viewport.firstRow).toBe(3);
  for (let n = 0; n < 6; n++) fireEvent.keyDown(grid, { key: "ArrowUp", shiftKey: true });
  expect(c.viewport.firstRow).toBe(1);
  fireEvent.keyDown(grid, { key: "ArrowLeft" });
  expect(c.viewport.firstColumn).toBe(2);
  fireEvent.keyDown(grid, { key: "ArrowRight" });
  expect(c.Address()).toBe("B1");
  expect(c.viewport.firstColumn).toBe(1);
  expect(c.viewport.firstRow).toBe(0);
  cleanup();
  session.Close();
});
it("centers a data jump but aligns the used bottom corner for Ctrl+End", /** Checks source follow modes with five rows and three columns. @returns Nothing. */ () => {
  const { session, c, doc } = fixture(228, 122);
  doc.SetValue(new ScAddress(0, 30), 1);
  doc.SetValue(new ScAddress(12, 50), 2);
  render(<CalcWorkbench {...session} />);
  const grid = screen.getByRole("grid");
  fireEvent.keyDown(grid, { key: "ArrowDown", ctrlKey: true });
  expect(c.Address()).toBe("A31");
  expect(c.viewport.firstRow).toBe(28);
  fireEvent.keyDown(grid, { key: "End", ctrlKey: true });
  expect(c.Address()).toBe("M51");
  expect(c.viewport.firstRow).toBe(46);
  expect(c.viewport.firstColumn).toBe(10);
  fireEvent.keyDown(grid, { key: "Home", ctrlKey: true });
  fireEvent.keyDown(grid, { key: "ArrowDown", ctrlKey: true, shiftKey: true });
  expect(c.Address()).toBe("A1");
  expect(c.viewport.firstRow).toBe(28);
  cleanup();
  session.Close();
});
it("moves selection focus across a frozen divider while preserving the two fixed rows", /** Checks the active pane independently from the editing cursor. @returns Nothing. */ () => {
  const { session, c, dispatch } = fixture(300, 162);
  dispatch.ExecuteRequest(new SfxRequest(26184, [new SfxInt32Item(21160, 2)]));
  c.Select(0, 0);
  c.viewData.SetActivePart(ScSplitPos.SC_SPLIT_TOPLEFT);
  render(<CalcWorkbench {...session} />);
  const grid = screen.getByRole("grid");
  for (let i = 0; i < 7; i++) fireEvent.keyDown(grid, { key: "ArrowDown", shiftKey: true });
  expect(c.Address()).toBe("A1");
  expect(c.viewData.GetActivePart()).toBe(ScSplitPos.SC_SPLIT_BOTTOMLEFT);
  expect(c.viewport.firstRow).toBe(4);
  expect(c.viewport.frozenRows).toMatchObject({ first: 0, last: 1 });
  for (let i = 0; i < 6; i++) fireEvent.keyDown(grid, { key: "ArrowUp", shiftKey: true });
  expect(c.viewData.GetActivePart()).toBe(ScSplitPos.SC_SPLIT_TOPLEFT);
  expect(c.viewport.firstRow).toBe(2);
  cleanup();
  session.Close();
});
it("retains the pane origin for whole-axis marks and reveals the row limit for partial columns", /** Verifies full rows and columns without losing the current visible range. @returns Nothing. */ () => {
  const { session, c, doc } = fixture(300, 122);
  render(<CalcWorkbench {...session} />);
  const grid = screen.getByRole("grid");
  fireEvent.keyDown(grid, { key: "ArrowDown", shiftKey: true, ctrlKey: true });
  expect(c.viewData.GetMarkData().IsCellMarked(0, doc.MaxRow())).toBe(true);
  expect(c.viewport.firstRow).toBe(0);
  fireEvent.keyDown(grid, { key: "ArrowDown" });
  fireEvent.keyDown(grid, { key: "ArrowRight", shiftKey: true, ctrlKey: true });
  expect(c.viewData.GetMarkData().IsCellMarked(doc.MaxCol(), 1)).toBe(true);
  expect(c.viewport.firstColumn).toBe(0);
  fireEvent.keyDown(grid, { key: "ArrowRight" });
  fireEvent.keyDown(grid, { key: "ArrowDown", shiftKey: true, ctrlKey: true });
  expect(c.viewport.firstRow).toBe(doc.MaxRow() - 4);
  expect(c.Address()).toBe("B2");
  cleanup();
  session.Close();
});

it("tracks formula arrows over hidden rows and a merged range without moving the edit origin", /** Exercises native reference expansion through a hidden run and merge, followed by an ordinary step. @returns Nothing. */ () => {
  const { session, c, table } = fixture(300, 122);
  table.SetRowHidden(2, 5, true);
  table.SetMergedCells(1, 7, 1, 13);
  render(<CalcWorkbench {...session} />);
  const grid = screen.getByRole("grid");
  fireEvent.keyDown(grid, { key: "=" });
  const input = screen.getByRole("textbox", { name: "Edit cell A1" });
  fireEvent.keyDown(input, { key: "ArrowRight" });
  expect(input).toHaveValue("=B1");
  for (const expected of ["=B1:B2", "=B1:B7", "=B1:B14"]) {
    fireEvent.keyDown(input, { key: "Shift", shiftKey: true });
    fireEvent.keyDown(input, { key: "ArrowDown", shiftKey: true });
    fireEvent.keyUp(input, { key: "Shift" });
    expect(input).toHaveValue(expected);
  }
  expect(c.viewport.firstRow).toBe(0);
  fireEvent.keyDown(input, { key: "ArrowDown" });
  expect(input).toHaveValue("=B15");
  expect(c.viewport.firstRow).toBeGreaterThan(0);
  expect(grid.scrollTop).toBeGreaterThan(0);
  expect(c.Address()).toBe("A1");
  expect(input).toHaveFocus();
  fireEvent.keyDown(input, { key: "Escape" });
  expect(c.Address()).toBe("A1");
  cleanup();
  session.Close();
});

it("preserves the incoming row and column through a merged block next to hidden lines", /** Exercises both axes and direction changes through the real grid dispatcher. @returns Nothing. */ () => {
  const { session, c, table } = fixture(520, 280);
  table.SetMergedCells(2, 2, 3, 3);
  table.SetRowHidden(4, 5, true);
  table.SetColHidden(4, 5, true);
  c.Select(1, 3);
  render(<CalcWorkbench {...session} />);
  const grid = screen.getByRole("grid");
  for (const [key, address] of [
    ["ArrowRight", "C3"],
    ["ArrowRight", "G4"],
    ["ArrowLeft", "C3"],
    ["ArrowDown", "C7"],
    ["ArrowRight", "D7"],
    ["ArrowUp", "C3"],
    ["ArrowUp", "D2"],
    ["ArrowDown", "C3"],
    ["ArrowLeft", "B3"],
  ] as const) {
    fireEvent.keyDown(grid, { key });
    expect(c.Address()).toBe(address);
  }
  cleanup();
  session.Close();
});

it("moves Shift End directly onto a merged formula endpoint from the edit origin", /** Compares endpoint and block movement on a tall merge. @returns Nothing. */ () => {
  const { session, c, table, doc } = fixture(500, 220);
  doc.SetValue(new ScAddress(2, 1, 0), 7);
  table.SetMergedCells(2, 2, 2, 7);
  c.Select(5, 2);
  render(<CalcWorkbench {...session} />);
  fireEvent.keyDown(screen.getByRole("grid"), { key: "=" });
  const input = screen.getByRole("textbox", { name: "Edit cell F3" });
  fireEvent.keyDown(input, { key: "End", shiftKey: true });
  expect(input).toHaveValue("=C3:F3");
  fireEvent.keyDown(input, { key: "Home", shiftKey: true, ctrlKey: true });
  expect(input).toHaveValue("=A1:F3");
  fireEvent.keyDown(input, { key: "End" });
  expect(input).toHaveValue("=C1");
  expect(c.Address()).toBe("F3");
  expect(input).toHaveFocus();
  fireEvent.keyDown(input, { key: "Escape" });
  cleanup();
  session.Close();
});

it("uses reference endpoints for Home, End and page keys while typing a formula", /** Checks page offsets, selection and edit ownership. @returns Nothing. */ () => {
  const { session, c, doc } = fixture(300, 122);
  doc.SetValue(new ScAddress(6, 10, 0), 42);
  c.Select(2, 2);
  render(<CalcWorkbench {...session} />);
  fireEvent.keyDown(screen.getByRole("grid"), { key: "=" });
  const input = screen.getByRole("textbox", { name: "Edit cell C3" });
  fireEvent.keyDown(input, { key: "Home" });
  expect(input).toHaveValue("=A3");
  fireEvent.keyDown(input, { key: "PageDown", shiftKey: true });
  expect(input).toHaveValue("=A3:A8");
  fireEvent.keyDown(input, { key: "End" });
  expect(input).toHaveValue("=G8");
  fireEvent.keyDown(input, { key: "Home", ctrlKey: true });
  expect(input).toHaveValue("=A1");
  fireEvent.keyDown(input, { key: "End", ctrlKey: true, shiftKey: true });
  expect(input).toHaveValue("=A1:G11");
  fireEvent.keyDown(input, { key: "PageUp" });
  expect(input).toHaveValue("=G6");
  fireEvent.keyDown(input, { key: "PageUp", altKey: true });
  expect(input).toHaveValue("=C6");
  expect(c.Address()).toBe("C3");
  expect(input).toHaveFocus();
  fireEvent.keyDown(input, { key: "Escape" });
  cleanup();
  session.Close();
});

it("temporarily keeps the marked range for Ctrl Alt Shift motion", /** Checks ADD behavior and restoration of the previous EXT lock. @returns Nothing. */ () => {
  const { session, c } = fixture(300, 122);
  c.Select(1, 1);
  render(<CalcWorkbench {...session} />);
  const grid = screen.getByRole("grid");
  fireEvent.keyDown(grid, { key: "ArrowRight", shiftKey: true });
  const view = c.GetViewShell();
  view.LockModifiers(KEY_SHIFT);
  const marks = view.GetViewData().GetMarkData();
  for (const [key, expected] of [
    ["PageDown", "B7"],
    ["Home", "A7"],
    ["ArrowRight", "B7"],
    // CellsAtY counts the last evaluated boundary row when it reaches zero.
    ["PageUp", "B1"],
  ] as const) {
    fireEvent.keyDown(grid, { key, ctrlKey: true, altKey: true, shiftKey: true });
    expect(c.Address()).toBe(expected);
    expect(view.GetLockedModifiers()).toBe(KEY_SHIFT);
    expect(marks.IsCellMarked(1, 1)).toBe(true);
    expect(marks.IsCellMarked(2, 1)).toBe(true);
    expect(marks.IsCellMarked(1, 6)).toBe(false);
  }
  cleanup();
  session.Close();
});

it("commits a signed number but continues a pending signed formula", /** Checks native MayReferenceFollow before moving the editing cell. @returns Nothing. */ () => {
  const { session, c, doc } = fixture(300, 122);
  render(<CalcWorkbench {...session} />);
  const grid = screen.getByRole("grid");
  fireEvent.keyDown(grid, { key: "-" });
  const input = screen.getByRole("textbox", { name: "Edit cell A1" });
  fireEvent.change(input, { target: { value: "-12" } });
  fireEvent.keyDown(input, { key: "PageDown" });
  expect(c.Address()).toBe("A6");
  expect(doc.GetValue(new ScAddress(0, 0, 0))).toBe(-12);
  fireEvent.keyDown(grid, { key: "-" });
  const formula = screen.getByRole("textbox", { name: "Edit cell A6" });
  fireEvent.change(formula, { target: { value: "-12+(" } });
  expect(c.inputText).toBe("-12+(");
  expect(c.IsRefInputMode()).toBe(true);
  expect(c.inputSelection).toEqual([5, 5]);
  fireEvent.keyDown(formula, { key: "ArrowRight" });
  expect(formula).toHaveValue("-12+(B6");
  expect(c.Address()).toBe("A6");
  fireEvent.keyDown(formula, { key: "Escape" });
  cleanup();
  session.Close();
});
it("commits literal formula text in a text-formatted cell", /** Checks the format guard before reference motion. @returns Nothing. */ () => {
  const { session, c, doc } = fixture(300, 122);
  doc.SetNumberFormat(
    new ScAddress(0, 0, 0),
    doc.GetFormatTable().GetFormatIndex(NfIndexTableOffset.NF_TEXT, 0x0409),
  );
  render(<CalcWorkbench {...session} />);
  fireEvent.keyDown(screen.getByRole("grid"), { key: "=" });
  fireEvent.keyDown(screen.getByRole("textbox", { name: "Edit cell A1" }), { key: "ArrowRight" });
  expect(c.Address()).toBe("B1");
  cleanup();
  session.Close();
});
it("falls back to one cell when a page cannot fit even one row", /** Checks a repeated slot applies its fallback after multiplication. @returns Nothing. */ () => {
  const { session, c, table, dispatch } = fixture(300, 122);
  table.SetRowHeightOnly(0, 0, 3000);
  render(<CalcWorkbench {...session} />);
  act(
    /** Runs the represented page command with a repeat. @returns Nothing. */ () => {
      dispatch.ExecuteRequest(new SfxRequest(5735, [new SfxInt16Item(21160, 3)]));
    },
  );
  expect(c.Address()).toBe("A2");
  cleanup();
  session.Close();
});

it("targets the absolute boundary from a merged origin for shifted Home and End", /** Checks reversed selection, hidden neighbors and the fixed cursor. @returns Nothing. */ () => {
  const { session, c, table, doc } = fixture(700, 280);
  table.SetMergedCells(2, 2, 3, 3);
  doc.SetValue(new ScAddress(6, 6, 0), 7);
  c.Select(2, 2);
  render(<CalcWorkbench {...session} />);
  const grid = screen.getByRole("grid"),
    marks = c.viewData.GetMarkData();
  for (const [key, ctrlKey, left, top, right, bottom] of [
    ["Home", false, 0, 2, 3, 3],
    ["End", false, 2, 2, 6, 3],
    ["Home", true, 0, 0, 3, 3],
    ["End", true, 2, 2, 6, 6],
    ["Home", false, 0, 2, 3, 3],
  ] as const) {
    fireEvent.keyDown(grid, { key, ctrlKey, shiftKey: true });
    const { aStart, aEnd } = marks.GetMarkArea();
    expect([aStart.Col(), aStart.Row(), aEnd.Col(), aEnd.Row()]).toEqual([
      left,
      top,
      right,
      bottom,
    ]);
    expect(c.Address()).toBe("C3");
  }
  table.SetColHidden(0, 0, true);
  fireEvent.keyDown(grid, { key: "End", shiftKey: true });
  fireEvent.keyDown(grid, { key: "Home", shiftKey: true });
  expect(marks.GetMarkArea().aStart.Col()).toBe(1);
  expect(marks.GetMarkArea().aEnd.Col()).toBe(3);
  cleanup();
  session.Close();
});

it("scrolls the grid wheel by complete lines and pages through hidden rows", /** Exercises VCL partial line accumulation and pane dimensions through the real event listener. @returns Nothing. */ () => {
  const { session, c, table } = fixture(300, 122);
  table.SetRowHidden(3, 3, true);
  table.SetRowHeightOnly(4, 4, 600);
  render(<CalcWorkbench {...session} />);
  const grid = screen.getByRole("grid");
  try {
    fireEvent.wheel(grid, { deltaMode: 1, deltaY: 0.5 });
    expect(c.viewport.firstRow).toBe(0);
    fireEvent.wheel(grid, { deltaMode: 1, deltaY: 0.5 });
    expect(c.viewport.firstRow).toBe(1);
    fireEvent.wheel(grid, { deltaMode: 1, deltaY: 2 });
    expect(c.viewport.firstRow).toBe(4);
    fireEvent.wheel(grid, { deltaMode: 1, deltaY: -1 });
    expect(c.viewport.firstRow).toBe(2);
    fireEvent.wheel(grid, { deltaMode: 1, deltaY: -2 });
    expect(c.viewport.firstRow).toBe(0);
    fireEvent.wheel(grid, { deltaMode: 2, deltaY: 1 });
    expect(c.viewport.firstRow).toBe(5);
    fireEvent.wheel(grid, { deltaMode: 2, deltaY: -1 });
    expect(c.viewport.firstRow).toBe(0);
    fireEvent.wheel(grid, { deltaMode: 1, deltaY: 2, shiftKey: true });
    expect(c.viewport.firstColumn).toBe(2);
    expect(c.viewport.firstRow).toBe(0);
    expect(c.Address()).toBe("A1");
  } finally {
    cleanup();
    session.Close();
  }
});

it("aligns a blocked Shift edge after scrolling away from the first visible row and column", /** Checks native ExpandBlock even when the range cannot grow. @returns Nothing. */ () => {
  const { session, c, table } = fixture(300, 122);
  table.SetRowHidden(0, 2, true);
  table.SetColHidden(0, 2, true);
  c.Select(3, 3);
  render(<CalcWorkbench {...session} />);
  const grid = screen.getByRole("grid");
  try {
    fireEvent.wheel(grid, { deltaX: 19, deltaY: 9 });
    expect([c.viewport.columnOffset, c.viewport.rowOffset]).toEqual([19, 9]);
    fireEvent.keyDown(grid, { key: "ArrowLeft", shiftKey: true });
    expect([c.viewport.columnOffset, c.viewport.rowOffset]).toEqual([0, 0]);
    fireEvent.wheel(grid, { deltaX: 400, deltaY: 250 });
    expect(c.viewport.firstRow).toBeGreaterThan(3);
    expect(c.viewport.firstColumn).toBeGreaterThan(3);
    fireEvent.keyDown(grid, { key: "ArrowUp", shiftKey: true });
    expect([c.viewport.firstColumn, c.viewport.firstRow]).toEqual([3, 3]);
    expect(c.GetViewShell().IsBlockMode()).toBe(true);
    expect(c.viewData.GetMarkData().IsCellMarked(3, 3)).toBe(true);
    fireEvent.keyDown(grid, { key: "ArrowDown", shiftKey: true });
    expect(c.viewData.GetMarkData().IsCellMarked(3, 4)).toBe(true);
    fireEvent.wheel(grid, { deltaX: 400, deltaY: 250 });
    fireEvent.keyDown(grid, { key: "ArrowLeft", shiftKey: true });
    expect([c.viewport.firstColumn, c.viewport.firstRow]).toEqual([3, 4]);
    expect(c.Address()).toBe("D4");
    expect(c.viewData.GetMarkData().GetMarkArea().aEnd.GetVars()).toEqual([3, 4, 0]);
  } finally {
    cleanup();
    session.Close();
  }
});

it("keeps the trailing row and column stationary when wheel travel makes them fit", /** Checks both edges before and after entering a larger cell. @returns Nothing. */ () => {
  const { session, c, table, dispatch } = fixture(300, 134);
  table.SetRowHeightOnly(6, 6, 2400);
  table.SetColWidth(5, 4800);
  c.Select(3, 4);
  render(<CalcWorkbench {...session} />);
  const grid = screen.getByRole("grid");
  try {
    fireEvent.wheel(grid, { deltaX: 54, deltaY: 14 });
    fireEvent.keyDown(grid, { key: "ArrowDown" });
    fireEvent.keyDown(grid, { key: "ArrowRight" });
    expect(c.Address()).toBe("E6");
    expect([c.viewport.columnOffset, c.viewport.rowOffset]).toEqual([54, 14]);
    act(() => {
      dispatch.Execute(".uno:CursorEndOfScreen");
    });
    expect(c.Address()).toBe("E6");
    fireEvent.keyDown(grid, { key: "ArrowDown" });
    fireEvent.keyDown(grid, { key: "ArrowRight" });
    expect(c.Address()).toBe("F7");
    expect([c.viewport.firstColumn, c.viewport.firstRow]).toEqual([5, 6]);
    expect([c.viewport.columnOffset, c.viewport.rowOffset]).toEqual([0, 0]);
  } finally {
    cleanup();
    session.Close();
  }
});

it("uses only the active split or frozen pane offset at the trailing row", /** Checks variable row sizes and separate top and bottom origins. @returns Nothing. */ () => {
  for (const frozen of [false, true]) {
    const { session, c, table, dispatch } = fixture(300, frozen ? 162 : 222);
    if (frozen) {
      dispatch.ExecuteRequest(new SfxRequest(26184, [new SfxInt32Item(21160, 2)]));
      c.viewData.SetActivePart(ScSplitPos.SC_SPLIT_BOTTOMLEFT);
      c.Select(0, 5);
    } else {
      c.Select(0, 5);
      dispatch.Execute(".uno:SplitWindow");
      c.viewData.SetActivePart(ScSplitPos.SC_SPLIT_TOPLEFT);
      table.SetRowHeightOnly(5, 5, 150);
      c.Select(0, 4);
    }
    render(<CalcWorkbench {...session} />);
    try {
      const grid = screen.getByRole("grid");
      act(() => {
        c.ScrollPaneWheel(
          grid.scrollLeft,
          grid.scrollTop,
          grid.clientWidth,
          grid.clientHeight,
          0,
          12,
          false,
          !frozen,
        );
      });
      fireEvent.keyDown(grid, { key: "ArrowDown" });
      expect(c.Address()).toBe(frozen ? "A7" : "A6");
      expect(frozen ? c.viewport.rowOffset : c.viewport.splitRows?.displacement).toBe(12);
      expect(c.viewport.firstRow).toBe(frozen ? 2 : 5);
      act(() => {
        dispatch.Execute(".uno:CursorEndOfScreen");
      });
      expect(c.Address()).toBe(frozen ? "A7" : "A6");
    } finally {
      cleanup();
      session.Close();
    }
  }
});

it("promotes a frozen selection once before reading the scrolled pane", /** Checks the native switch position guard against stationary pointer repeats. @returns Nothing. */ () => {
  const { session, c, dispatch } = fixture(300, 162);
  dispatch.ExecuteRequest(new SfxRequest(26184, [new SfxInt32Item(21160, 2)]));
  c.Select(0, 0);
  c.viewData.SetActivePart(ScSplitPos.SC_SPLIT_TOPLEFT);
  render(<CalcWorkbench {...session} />);
  const grid = screen.getByRole("grid");
  grid.scrollTop = 200;
  fireEvent.scroll(grid);
  const first = c.viewport.firstRow;
  expect(first).toBeGreaterThan(5);
  const seam = c.viewport.rowHeight + (c.viewport.frozenRows?.pixels ?? 0);
  const move = { pointerId: 81, clientX: 58, clientY: seam + 6 };
  fireEvent.pointerDown(screen.getByRole("gridcell", { name: "A1" }), {
    ...move,
    button: 0,
    clientY: c.viewport.rowHeight + 6,
  });
  fireEvent.pointerMove(window, move);
  expect(c.viewData.GetActivePart()).toBe(ScSplitPos.SC_SPLIT_BOTTOMLEFT);
  expect(c.viewport.firstRow).toBe(first);
  expect(c.viewData.GetMarkData().IsCellMarked(0, 2)).toBe(true);
  fireEvent.pointerMove(window, move);
  expect(c.viewData.GetMarkData().IsCellMarked(0, first)).toBe(false);
  fireEvent.pointerMove(window, { ...move, clientY: seam + 9 });
  expect(c.viewData.GetMarkData().IsCellMarked(0, first)).toBe(true);
  fireEvent.pointerUp(window, move);
  cleanup();
  session.Close();
});

it("applies the vertical switch last at a frozen corner", /** Checks the original pane for both axis decisions. @returns Nothing. */ () => {
  vi.useFakeTimers();
  const { session, c, dispatch } = fixture(360, 202);
  c.Select(2, 2);
  dispatch.Execute(".uno:FreezePanes");
  c.Select(0, 0);
  c.viewData.SetActivePart(ScSplitPos.SC_SPLIT_TOPLEFT);
  render(<CalcWorkbench {...session} />);
  const move = {
    pointerId: 82,
    clientX: 48 + (c.viewport.frozenColumns?.pixels ?? 0) + 8,
    clientY: c.viewport.rowHeight + (c.viewport.frozenRows?.pixels ?? 0) + 7,
  };
  fireEvent.pointerDown(screen.getByRole("gridcell", { name: "A1" }), {
    pointerId: 82,
    button: 0,
    clientX: 56,
    clientY: 30,
  });
  fireEvent.pointerMove(window, move);
  expect(c.viewData.GetActivePart()).toBe(ScSplitPos.SC_SPLIT_BOTTOMLEFT);
  fireEvent.pointerMove(window, { ...move, clientX: move.clientX + 2 });
  act(
    /** Outside moves share the reset selection deadline. @returns Nothing. */ () =>
      vi.advanceTimersByTime(49),
  );
  expect(c.viewData.GetActivePart()).toBe(ScSplitPos.SC_SPLIT_BOTTOMLEFT);
  act(
    /** Replays the latest pointer on the next tick. @returns Nothing. */ () =>
      vi.advanceTimersByTime(1),
  );
  expect(c.viewData.GetActivePart()).toBe(ScSplitPos.SC_SPLIT_BOTTOMRIGHT);
  fireEvent.pointerUp(window, move);
  cleanup();
  session.Close();
});

for (const columns of [false, true])
  it(`transfers the frozen ${columns ? "column" : "row"} header before marking a new endpoint`, /** Checks activation and zero at the moving pane origin. @returns Nothing. */ () => {
    vi.useFakeTimers();
    const { session, c, dispatch } = fixture(360, 202);
    c.Select(2, 2);
    dispatch.Execute(".uno:FreezePanes");
    c.Select(0, 0);
    c.viewData.SetActivePart(ScSplitPos.SC_SPLIT_TOPLEFT);
    render(<CalcWorkbench {...session} />);
    const grid = screen.getByRole("grid");
    grid.scrollTop = 200;
    grid.scrollLeft = 400;
    fireEvent.scroll(grid);
    const first = columns ? c.viewport.firstColumn : c.viewport.firstRow;
    expect(first).toBeGreaterThan(3);
    const seam = columns
      ? 48 + (c.viewport.frozenColumns?.pixels ?? 0)
      : c.viewport.rowHeight + (c.viewport.frozenRows?.pixels ?? 0);
    const move = {
      pointerId: 85,
      clientX: columns ? seam + 6 : 12,
      clientY: columns ? 8 : seam + 6,
    };
    fireEvent.pointerDown(screen.getByRole("button", { name: columns ? "Column A" : "Row 1" }), {
      ...move,
      button: 0,
      clientX: columns ? 55 : 12,
      clientY: columns ? 8 : c.viewport.rowHeight + 5,
    });
    fireEvent.pointerMove(window, move);
    expect(c.viewData.GetActivePart()).toBe(ScSplitPos.SC_SPLIT_TOPLEFT);
    act(/** Advances the selection timer. @returns Nothing. */ () => vi.advanceTimersByTime(50));
    expect(c.viewData.GetActivePart()).toBe(
      columns ? ScSplitPos.SC_SPLIT_TOPRIGHT : ScSplitPos.SC_SPLIT_BOTTOMLEFT,
    );
    const marks = c.viewData.GetMarkData();
    expect(marks.IsCellMarked(columns ? 2 : 0, columns ? 0 : 2)).toBe(false);
    fireEvent.pointerMove(window, move);
    expect(marks.IsCellMarked(columns ? first : 0, columns ? 0 : first)).toBe(false);
    fireEvent.pointerMove(window, { ...move, [columns ? "clientX" : "clientY"]: seam });
    expect(c.viewData.GetMarkData().IsCellMarked(columns ? first : 0, columns ? 0 : first)).toBe(
      true,
    );
    expect(columns ? c.viewport.firstColumn : c.viewport.firstRow).toBe(first);
    fireEvent.pointerUp(window, move);
    cleanup();
    session.Close();
  });

it.each([false, true])(
  "resolves the screen edge inside a merge and resumes the covered row bottom=%s",
  /** Verifies absolute screen motion, hidden lines and subsequent lateral travel. @param bottom - Target the last fully visible row. @returns Nothing. */ (
    bottom,
  ) => {
    const { session, c, table, dispatch } = fixture(520, 122);
    table.SetRowHidden(1, 1, true);
    table.SetMergedCells(2, 4, 3, 6);
    c.Select(3, bottom ? 0 : 8);
    render(<CalcWorkbench {...session} />);
    const grid = screen.getByRole("grid");
    try {
      if (!bottom) fireEvent.wheel(grid, { deltaY: 20 });
      expect(c.viewport.firstRow).toBe(bottom ? 0 : 5);
      act(() => {
        dispatch.Execute(bottom ? ".uno:CursorEndOfScreen" : ".uno:CursorTopOfScreen");
      });
      expect(c.Address()).toBe("C5");
      expect([c.viewData.GetOldCurX(), c.viewData.GetOldCurY()]).toEqual([3, 5]);
      fireEvent.keyDown(grid, { key: "ArrowRight" });
      expect(c.Address()).toBe("E6");
    } finally {
      cleanup();
      session.Close();
    }
  },
);

it("moves a live formula reference to the merged screen edge without committing input", /** Checks reference end ownership and editor focus. @returns Nothing. */ () => {
  const { session, c, table, dispatch } = fixture(520, 122);
  table.SetRowHidden(1, 1, true);
  table.SetMergedCells(2, 4, 3, 6);
  render(<CalcWorkbench {...session} />);
  try {
    fireEvent.keyDown(screen.getByRole("grid"), { key: "=" });
    const input = screen.getByRole("textbox", { name: "Edit cell A1" });
    for (let i = 0; i < 3; ++i) fireEvent.keyDown(input, { key: "ArrowRight" });
    expect(input).toHaveValue("=D1");
    act(() => {
      dispatch.Execute(".uno:CursorEndOfScreen");
    });
    expect(input).toHaveValue("=C5");
    expect(c.Address()).toBe("A1");
    expect(input).toHaveFocus();
    act(() => {
      dispatch.Execute(".uno:CursorTopOfScreen");
    });
    expect(input).toHaveValue("=C1");
    expect(c.Address()).toBe("A1");
  } finally {
    cleanup();
    session.Close();
  }
});

it("uses the clamped data boundary for Ctrl arrows from a reversed block", /** Keeps the cursor at the anchor while computing the jump from the selection edge. @returns Nothing. */ () => {
  const { session, c, table, doc } = fixture(520, 280);
  for (let index = 0; index <= 6; index++) {
    doc.SetValue(new ScAddress(index, 6, 0), 1);
    doc.SetValue(new ScAddress(6, index, 0), 1);
  }
  table.SetColHidden(0, 0, true);
  table.SetRowHidden(0, 0, true);
  c.Select(6, 6);
  render(<CalcWorkbench {...session} />);
  const grid = screen.getByRole("grid");
  fireEvent.keyDown(grid, { key: "ArrowLeft", shiftKey: true });
  fireEvent.keyDown(grid, { key: "ArrowLeft", ctrlKey: true });
  expect(c.Address()).toBe("B7");
  act(
    /** Starts the corresponding vertical selection. @returns Nothing. */ () => {
      c.Select(6, 6);
    },
  );
  fireEvent.keyDown(grid, { key: "ArrowUp", shiftKey: true });
  fireEvent.keyDown(grid, { key: "ArrowUp", ctrlKey: true });
  expect(c.Address()).toBe("G2");
  cleanup();
  session.Close();
});

/** Sends the platform indicator state with an existing grid accelerator. @param key - Navigation key. @param options - Other key modifiers. @param target - Grid or active cell editor. @returns Nothing. */
function scrollLockedKey(
  key: string,
  options: KeyboardEventInit = {},
  target = screen.getByRole("grid"),
): void {
  const event = new KeyboardEvent("keydown", {
    key,
    bubbles: true,
    cancelable: true,
    ...options,
    modifierScrollLock: true,
  });
  expect(event.getModifierState("ScrollLock")).toBe(true);
  fireEvent(target, event);
  expect(event.defaultPrevented).toBe(true);
}

it("scrolls with Scroll Lock while typing without inserting or replacing a reference", /** Checks page movement off the edit cell, reference expansion and resumed travel. @returns Nothing. */ () => {
  const { session, c } = fixture(300, 122);
  c.Select(2, 2);
  render(<CalcWorkbench {...session} />);
  fireEvent.keyDown(screen.getByRole("grid"), { key: "=" });
  const input = screen.getByRole("textbox", { name: "Edit cell C3" });
  scrollLockedKey("ArrowRight", {}, input);
  expect(input).toHaveValue("=");
  expect(c.viewData.IsRefMode()).toBe(false);
  expect(c.viewport.firstColumn).toBe(1);
  fireEvent.keyDown(input, { key: "ArrowDown" });
  expect(input).toHaveValue("=C4");
  scrollLockedKey("PageDown", {}, input);
  expect(c.viewport.firstRow).toBe(5);
  expect(input).toHaveValue("=C4");
  expect(input).toHaveFocus();
  scrollLockedKey("PageUp", {}, input);
  expect(c.viewport.firstRow).toBe(0);
  scrollLockedKey("ArrowRight", { shiftKey: true }, input);
  expect(input).toHaveValue("=C4:D4");
  scrollLockedKey("ArrowDown", {}, input);
  expect(c.viewport.firstRow).toBe(1);
  expect(input).toHaveValue("=C4:D4");
  fireEvent.keyDown(input, { key: "ArrowRight" });
  expect(input).toHaveValue("=E4");
  expect(c.Address()).toBe("C3");
  expect(input).toHaveFocus();
  fireEvent.keyDown(input, { key: "Escape" });
  cleanup();
  session.Close();
});

it("keeps Scroll Lock active during temporary ADD navigation", /** Checks arrows, pages, retained marks and restoration of EXT mode. @returns Nothing. */ () => {
  const { session, c } = fixture(300, 122);
  c.Select(1, 1);
  render(<CalcWorkbench {...session} />);
  const grid = screen.getByRole("grid");
  fireEvent.keyDown(grid, { key: "ArrowRight", shiftKey: true });
  const view = c.GetViewShell();
  view.LockModifiers(KEY_SHIFT);
  const marks = c.viewData.GetMarkData();
  const modifiers = { ctrlKey: true, altKey: true, shiftKey: true };
  for (const [key, column, row] of [
    ["ArrowRight", 1, 0],
    ["ArrowLeft", 0, 0],
    ["PageDown", 0, 5],
    ["PageUp", 0, 0],
    ["ArrowDown", 0, 1],
    ["ArrowUp", 0, 0],
  ] as const) {
    scrollLockedKey(key, modifiers);
    expect(c.Address()).toBe("B2");
    expect(c.viewport.firstColumn).toBe(column);
    expect(c.viewport.firstRow).toBe(row);
    expect(view.GetLockedModifiers()).toBe(KEY_SHIFT);
    expect(c.IsScrollLocked()).toBe(false);
    expect(marks.IsCellMarked(1, 1)).toBe(true);
    expect(marks.IsCellMarked(2, 1)).toBe(true);
    expect(marks.IsCellMarked(1, 2)).toBe(false);
  }
  fireEvent.keyDown(grid, { key: "ArrowDown", ...modifiers });
  expect(c.Address()).toBe("B3");
  expect(marks.IsCellMarked(1, 2)).toBe(false);
  cleanup();
  session.Close();
});

it("scrolls visible rows and columns without leaving a merge under Scroll Lock", /** Verifies hidden spans, opposing arrows and release of the indicator. @returns Nothing. */ () => {
  const { session, c, table } = fixture(420, 222);
  table.SetRowHidden(1, 2, true);
  table.SetColHidden(1, 2, true);
  table.SetMergedCells(3, 3, 4, 4);
  c.Select(3, 3);
  render(<CalcWorkbench {...session} />);
  scrollLockedKey("ArrowRight");
  expect(c.Address()).toBe("D4");
  expect(c.viewport.firstColumn).toBe(3);
  scrollLockedKey("ArrowDown");
  expect(c.viewport.firstRow).toBe(3);
  const grid = screen.getByRole("grid");
  expect(grid.scrollTop).toBe(c.viewport.scrollTop);
  expect(grid.scrollLeft).toBe(c.viewport.scrollLeft);
  scrollLockedKey("ArrowLeft");
  scrollLockedKey("ArrowUp");
  expect([c.viewport.firstColumn, c.viewport.firstRow]).toEqual([0, 0]);
  expect(c.Address()).toBe("D4");
  fireEvent.keyDown(grid, { key: "ArrowRight" });
  expect(c.Address()).toBe("F4");
  cleanup();
  session.Close();
});

it("measures Scroll Lock pages forward and leaves Shift selection independent", /** Exercises hidden rows, RTL, horizontal pages and selected movement. @returns Nothing. */ () => {
  const { session, c, doc, table } = fixture(240, 122);
  doc.SetLayoutRTL(0, true);
  table.SetRowHidden(3, 3, true);
  c.Select(0, 2);
  render(<CalcWorkbench {...session} />);
  scrollLockedKey("PageDown");
  expect(c.viewport.firstRow).toBe(6);
  scrollLockedKey("PageUp");
  expect(c.viewport.firstRow).toBe(0);
  scrollLockedKey("ArrowLeft");
  expect(c.viewport.firstColumn).toBe(1);
  scrollLockedKey("ArrowRight");
  expect(c.viewport.firstColumn).toBe(0);
  scrollLockedKey("PageDown", { altKey: true });
  expect(c.viewport.firstColumn).toBe(3);
  scrollLockedKey("PageUp", { altKey: true });
  expect(c.viewport.firstColumn).toBe(0);
  scrollLockedKey("ArrowDown", { shiftKey: true });
  const marks = c.viewData.GetMarkData();
  expect(marks.GetMarkArea().aEnd.Row()).toBe(4);
  scrollLockedKey("ArrowDown");
  expect(c.viewport.firstRow).toBe(1);
  expect(marks.IsMarked()).toBe(true);
  expect(marks.GetMarkArea().aEnd.Row()).toBe(4);
  expect(c.Address()).toBe("A3");
  cleanup();
  session.Close();
});

it("routes Scroll Lock to the left and bottom panes and respects frozen columns", /** Checks the fixed split guards and the opposite axis. @returns Nothing. */ () => {
  const { session, c, dispatch } = fixture(540, 342);
  c.Select(3, 5);
  dispatch.Execute(".uno:SplitWindow");
  render(<CalcWorkbench {...session} />);
  const right = c.viewport.firstColumn;
  const bottom = c.viewport.firstRow;
  scrollLockedKey("ArrowRight");
  expect(c.viewport.splitColumns?.first).toBe(1);
  expect(c.viewport.firstColumn).toBe(right);
  scrollLockedKey("ArrowDown");
  expect(c.viewport.splitRows?.first).toBe(0);
  expect(c.viewport.firstRow).toBe(bottom + 1);
  expect(c.Address()).toBe("D6");
  cleanup();
  session.Close();

  const frozen = fixture(540, 342);
  frozen.c.Select(2, 2);
  frozen.dispatch.Execute(".uno:FreezePanes");
  render(<CalcWorkbench {...frozen.session} />);
  scrollLockedKey("ArrowRight");
  expect(frozen.c.viewport.firstColumn).toBe(2);
  scrollLockedKey("ArrowDown");
  expect(frozen.c.viewport.firstRow).toBe(3);
  scrollLockedKey("ArrowUp");
  scrollLockedKey("ArrowUp");
  expect(frozen.c.viewport.firstRow).toBe(2);
  expect(frozen.c.Address()).toBe("C3");
  cleanup();
  frozen.session.Close();
});

it("centers position box jumps only on axes outside the pane", /** Checks exact three-column and five-row worksheet origins. @returns Nothing. */ () => {
  const { session, c } = fixture(228, 122);
  render(<CalcWorkbench {...session} />);
  const box = screen.getByRole("textbox", { name: "Name Box" });
  /** Moves the editing cursor using the mounted entry. @param address - Cell destination. @returns First column and row. */
  function jump(address: string) {
    fireEvent.change(box, { target: { value: address } });
    fireEvent.keyDown(box, { key: "Enter" });
    return [c.viewport.firstColumn, c.viewport.firstRow];
  }
  expect(jump("M51")).toEqual([11, 48]);
  expect(jump("N52")).toEqual([11, 48]);
  expect(jump("N100")).toEqual([11, 97]);
  expect(jump("D101")).toEqual([2, 97]);
  cleanup();
  session.Close();
});

it("keeps the frozen corner active for whole rows and columns", /** Checks ExpandBlock alignment before and after reversal. @returns Nothing. */ () => {
  const { session, c, dispatch } = fixture(540, 342);
  c.Select(2, 2);
  dispatch.Execute(".uno:FreezePanes");
  c.Select(0, 0);
  c.viewData.SetActivePart(ScSplitPos.SC_SPLIT_TOPLEFT);
  render(<CalcWorkbench {...session} />);
  const grid = screen.getByRole("grid");
  act(() => c.MeasureViewport(235, 157, 540, 342));
  for (const key of ["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft"]) {
    fireEvent.keyDown(grid, { key, ctrlKey: true, shiftKey: true });
    expect(c.viewData.GetActivePart()).toBe(ScSplitPos.SC_SPLIT_TOPLEFT);
    expect(c.viewport.scrollLeft).toBe(235);
    expect(c.viewport.scrollTop).toBe(157);
  }
  cleanup();
  session.Close();
});

it("realigns only when selection enters the frozen rows from the scrolling pane", /** Checks the outgoing pane independently of the selected endpoint. @returns Nothing. */ () => {
  const { session, c, dispatch } = fixture(540, 342);
  c.Select(2, 2);
  dispatch.Execute(".uno:FreezePanes");
  render(<CalcWorkbench {...session} />);
  const grid = screen.getByRole("grid");
  act(() => c.ScrollByCells(0, 10));
  expect(c.viewport.firstRow).toBe(12);
  fireEvent.keyDown(grid, { key: "ArrowUp", shiftKey: true });
  expect(c.viewport.firstRow).toBe(2);
  expect(c.viewData.GetActivePart()).toBe(ScSplitPos.SC_SPLIT_TOPRIGHT);
  act(() => c.ScrollByCells(0, 10));
  fireEvent.keyDown(grid, { key: "ArrowUp", shiftKey: true });
  expect(c.viewport.firstRow).toBe(12);
  expect(c.Address()).toBe("C3");
  cleanup();
  session.Close();
});

it("shows the cursor in every visible fragment of a merge crossing a split", /** Checks the clipped portions and the unique active cell. @returns Nothing. */ () => {
  const { session, c, table, dispatch } = fixture(540, 342);
  c.Select(3, 5);
  dispatch.Execute(".uno:SplitWindow");
  table.SetMergedCells(2, 4, 4, 6);
  c.Select(2, 4);
  c.viewData.SetActivePart(ScSplitPos.SC_SPLIT_TOPLEFT);
  render(<CalcWorkbench {...session} />);
  try {
    const grid = screen.getByRole("grid");
    const copies = grid.querySelectorAll('[data-calc-pane][aria-label="C5"]');
    expect(copies).toHaveLength(4);
    for (const cell of copies) {
      expect(cell).toHaveAttribute("aria-selected", "true");
      expect(cell).toHaveClass(
        cell.id === grid.getAttribute("aria-activedescendant")
          ? "outline-indigo-700"
          : "outline-sky-500",
      );
    }
    expect(grid.querySelectorAll(".outline-indigo-700[role=gridcell]")).toHaveLength(1);
  } finally {
    cleanup();
    session.Close();
  }
});
