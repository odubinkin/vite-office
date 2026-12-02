/** @fileoverview Browser keyboard regression for native Calc cursor boundary slots. */
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { SfxRequest } from "../../../sfx2/source/control/request";
import { SfxBoolItem } from "../../../svl/source/items/cenumitm";
import { SfxInt16Item } from "../../../svl/source/items/intitem";
import { KEY_SHIFT } from "../../../vcl/keycodes";
import { ScAddress } from "../../inc/address";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

afterEach(/** Releases mounted view bindings. @returns Nothing. */ () => cleanup());

it("routes row and document endpoints through the grid and fixed splitters", /** Checks Home, End and the document variants with distinct native destinations. @returns Nothing. */ () => {
  const session = createCalcSession();
  const { controller: c, frame } = session;
  const doc = c.shell.GetDocument(),
    dispatcher = frame.GetDispatcher();
  doc.SetValue(new ScAddress(6, 8, 0), 1);
  c.MeasureViewport(0, 0, 820, 690);
  c.Select(2, 3);
  dispatcher.Execute(".uno:FreezePanes");
  c.Select(4, 5);
  render(<CalcWorkbench {...session} />);
  const grid = screen.getByRole("grid");
  fireEvent.keyDown(grid, { key: "Home" });
  expect(c.Address()).toBe("C6");
  fireEvent.keyDown(grid, { key: "End" });
  expect(c.Address()).toBe("G6");
  fireEvent.keyDown(grid, { key: "End", ctrlKey: true });
  expect(c.Address()).toBe("G9");
  fireEvent.keyDown(grid, { key: "Home", ctrlKey: true });
  expect(c.Address()).toBe("C4");
  const editor = screen.getByRole("textbox", { name: "Input line" });
  expect(fireEvent.keyDown(editor, { key: "End", ctrlKey: true })).toBe(true);
  expect(c.Address()).toBe("C4");
  cleanup();
  session.Close();
});

it("continues the live selection edge across data and honors typed cursor arguments", /** Checks native Shift variants, the extending lock and an explicit false override. @returns Nothing. */ () => {
  const session = createCalcSession();
  const { controller: c, frame } = session;
  const doc = c.shell.GetDocument(),
    dispatcher = frame.GetDispatcher();
  for (const col of [1, 2, 5]) doc.SetValue(new ScAddress(col, 1, 0), 1);
  c.Select(1, 1);
  render(<CalcWorkbench {...session} />);
  const grid = screen.getByRole("grid");
  const marks = c.viewData.GetMarkData();
  fireEvent.keyDown(grid, { key: "ArrowRight", ctrlKey: true, shiftKey: true });
  expect(marks.IsCellMarked(2, 1)).toBe(true);
  expect(marks.IsCellMarked(3, 1)).toBe(false);
  fireEvent.keyDown(grid, { key: "ArrowRight", ctrlKey: true, shiftKey: true });
  expect(marks.IsCellMarked(5, 1)).toBe(true);
  expect(c.Address()).toBe("B2");
  fireEvent.keyDown(grid, { key: "Home", shiftKey: true });
  expect(marks.IsCellMarked(0, 1)).toBe(true);
  expect(marks.IsCellMarked(2, 1)).toBe(false);

  c.Select(1, 1);
  fireEvent.keyDown(grid, { key: "ArrowDown", shiftKey: true });
  expect(marks.IsCellMarked(1, 2)).toBe(true);
  fireEvent.keyDown(grid, { key: "End", shiftKey: true });
  expect(marks.IsCellMarked(1, 2)).toBe(false);
  expect(marks.IsCellMarked(5, 1)).toBe(true);
  c.Select(1, 1);
  c.GetViewShell().LockModifiers(KEY_SHIFT);
  fireEvent.keyDown(grid, { key: "End" });
  expect(marks.IsCellMarked(5, 1)).toBe(true);
  expect(c.Address()).toBe("B2");
  dispatcher.ExecuteRequest(new SfxRequest(5745, [new SfxBoolItem(21161, false)]));
  expect(c.Address()).toBe("A2");
  dispatcher.ExecuteRequest(new SfxRequest(26538, [new SfxInt16Item(21160, 2)]));
  expect(c.Address()).toBe("C2");
  cleanup();
  session.Close();
});
