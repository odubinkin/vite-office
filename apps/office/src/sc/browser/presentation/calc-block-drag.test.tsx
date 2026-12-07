/** @fileoverview Moves and copies an actual Calc worksheet block through the mounted native pointer path. */
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { assert, expect, it, vi } from "vitest";
import { ScAddress, ScRange } from "../../inc/address";
import { createCalcSession } from "../composition/calc-module";
import { CalcGridAxis, calcGridInsets } from "./calc-grid-axis";
import { CalcWorkbench } from "./calc-workbench";

/** Mounts the actual worksheet with a marked source block and deterministic client geometry. @param freeze - Whether to freeze above the source. @returns Native session and points. */
function setup(freeze = false) {
  vi.spyOn(HTMLElement.prototype, "clientHeight", "get").mockReturnValue(520);
  vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(900);
  const session = createCalcSession();
  const { controller, frame } = session;
  render(<CalcWorkbench {...session} />);
  const grid = screen.getByRole("grid");
  vi.spyOn(grid, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 0, 900, 520));
  const doc = controller.shell.GetDocument();
  act(
    /** Creates the source and marks A2:B3 with B2 as the active cursor. @returns Nothing. */ () => {
      if (freeze) {
        controller.Select(0, 2);
        frame.GetDispatcher().Execute(".uno:FreezePanes");
      }
      doc.SetValue(new ScAddress(0, 1, 0), 11);
      doc.SetValue(new ScAddress(1, 2, 0), 22);
      const view = controller.GetViewShell();
      view.MarkRange(new ScRange(0, 1, 0, 1, 2, 0), true);
      view.SetCursor(1, 1);
      controller.Changed();
    },
  );
  /** Locates one native cell inside the actual browser pane. @param col - Column. @param row - Row. @returns Client pointer. */
  function point(col: number, row: number) {
    const { viewport, viewData } = controller;
    const sheet = doc.FetchTable(0);
    assert(sheet);
    const factor = viewData.GetZoomedPixelsPerTwip();
    const x = new CalcGridAxis(sheet, viewport, true, doc.MaxCol(), factor);
    const y = new CalcGridAxis(sheet, viewport, false, doc.MaxRow(), factor);
    const xb = x.bands.find(
      /** Locates the column's projected pane. @param band - Pane. @returns Whether painted. */ (
        band,
      ) => band.cells.includes(col),
    );
    const yb = y.bands.find(
      /** Locates the row's projected pane. @param band - Pane. @returns Whether painted. */ (
        band,
      ) => band.cells.includes(row),
    );
    assert(xb && yb);
    const { left, top } = calcGridInsets(viewData, viewport.rowHeight);
    return {
      clientX: left + x.Position(xb, col) + x.Extent(col, col) / 2,
      clientY: top + y.Position(yb, row) + y.Extent(row, row) / 2,
      pointerId: 34,
    };
  }
  return { ...session, doc, grid, point };
}

it("moves the marked block from its interior and preserves the source cursor offset", /** Exercises actual selection, source and destination paint, cancel, move and native undo. @returns Nothing. */ () => {
  const { controller, doc, grid, point, frame, Close } = setup(true);
  try {
    const from = screen.getByRole("gridcell", { name: /^B3(?:\s|$)/ });
    fireEvent.pointerDown(from, { ...point(1, 2), button: 0 });
    fireEvent.pointerMove(window, point(5, 6));
    expect(grid).toHaveStyle({ cursor: "move" });
    expect(document.querySelector("[data-calc-drag-rect]")).toBeInTheDocument();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(document.querySelector("[data-calc-drag-rect]")).toBeNull();
    expect(doc.GetValue(new ScAddress(0, 1, 0))).toBe(11);

    fireEvent.pointerDown(from, { ...point(1, 2), button: 0 });
    fireEvent.pointerMove(window, point(5, 6));
    fireEvent.pointerUp(window, point(5, 6));
    expect(doc.GetValue(new ScAddress(0, 1, 0))).toBe(0);
    expect(doc.GetValue(new ScAddress(4, 5, 0))).toBe(11);
    expect(doc.GetValue(new ScAddress(5, 6, 0))).toBe(22);
    expect(controller.Position().GetVars()).toEqual([5, 5, 0]);
    const mark = new ScRange();
    controller.viewData.GetSimpleArea(mark);
    expect(mark.GetVars()).toEqual([4, 5, 0, 5, 6, 0]);
    act(
      /** Undoes one worksheet move through the mounted history. @returns Nothing. */ () => {
        frame.GetDispatcher().Execute(".uno:Undo");
      },
    );
    expect(doc.GetValue(new ScAddress(0, 1, 0))).toBe(11);
    expect(doc.GetValue(new ScAddress(4, 5, 0))).toBe(0);
  } finally {
    cleanup();
    Close();
    vi.restoreAllMocks();
  }
});

it("copies on the release modifier and still collapses a marked-area click without a drag", /** Checks the native marked-area wait and current platform drag action. @returns Nothing. */ () => {
  const { controller, doc, grid, point, Close } = setup();
  try {
    const from = screen.getByRole("gridcell", { name: /^A2(?:\s|$)/ });
    fireEvent.pointerDown(from, { ...point(0, 1), button: 0 });
    fireEvent.pointerMove(window, { ...point(4, 4), ctrlKey: true });
    expect(grid).toHaveStyle({ cursor: "copy" });
    fireEvent.pointerUp(window, { ...point(4, 4), ctrlKey: true });
    expect(doc.GetValue(new ScAddress(0, 1, 0))).toBe(11);
    expect(doc.GetValue(new ScAddress(4, 4, 0))).toBe(11);
    const cell = screen.getByRole("gridcell", { name: /^F6(?:\s|$)/ });
    fireEvent.pointerDown(cell, { ...point(5, 5), button: 0 });
    expect(controller.Position().GetVars()).toEqual([5, 4, 0]);
    fireEvent.pointerUp(window, point(5, 5));
    expect(controller.Position().GetVars()).toEqual([5, 5, 0]);
  } finally {
    cleanup();
    Close();
    vi.restoreAllMocks();
  }
});
