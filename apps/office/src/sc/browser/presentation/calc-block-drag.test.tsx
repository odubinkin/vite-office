/** @fileoverview Moves and copies an actual Calc worksheet block through the mounted native pointer path. */
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { assert, expect, it, vi } from "vitest";
import { text } from "../../../i18nlangtag/source/isolang/isolang.tables";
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
    expect(controller.Position().GetVars()).toEqual([5, 5, 0]);
    controller.viewData.GetSimpleArea(mark);
    expect(mark.GetVars()).toEqual([4, 5, 0, 5, 6, 0]);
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

it("inserts a block above its source and closes the gap through one native history action", /** Checks the Alt edge preview, upstream source correction and undo grouping. @returns Nothing. */ () => {
  const { controller, doc, point, frame, Close } = setup();
  try {
    act(
      /** Marks A5:A6 above a trailing value. @returns Nothing. */ () => {
        doc.SetValue(new ScAddress(0, 2, 0), 30);
        doc.SetValue(new ScAddress(0, 3, 0), 40);
        doc.SetValue(new ScAddress(0, 4, 0), 50);
        doc.SetValue(new ScAddress(0, 5, 0), 60);
        doc.SetValue(new ScAddress(0, 6, 0), 70);
        controller.GetViewShell().MarkRange(new ScRange(0, 4, 0, 0, 5, 0), true);
        controller.Changed();
      },
    );
    const from = screen.getByRole("gridcell", { name: /^A5(?:\s|$)/ });
    fireEvent.pointerDown(from, { ...point(0, 4), button: 0 });
    fireEvent.pointerMove(window, point(0, 1));
    fireEvent.keyDown(window, { key: "Alt", altKey: true });
    expect(document.querySelector("[data-calc-drag-insert='down']")).toBeInTheDocument();
    fireEvent.keyUp(window, { key: "Alt" });
    expect(document.querySelector("[data-calc-drag-insert]")).toBeNull();
    fireEvent.keyDown(window, { key: "Alt", altKey: true });
    fireEvent.pointerUp(window, { ...point(0, 1), altKey: true });
    const addresses = [1, 2, 3, 4, 5, 6];
    /** Reads the actual reordered worksheet stripe. @returns Current column values. */
    function stripe() {
      return addresses.map(
        /** Reads one native position. @param row - Row. @returns Actual cell value. */ (row) =>
          doc.GetValue(new ScAddress(0, row, 0)),
      );
    }
    expect(stripe()).toEqual([50, 60, 11, 30, 40, 70]);
    expect(controller.Position().GetVars()).toEqual([0, 1, 0]);
    expect(controller.shell.GetUndoManager().GetUndoActionCount()).toBe(1);
    expect(controller.shell.GetUndoManager().GetUndoAction()?.GetComment()).toBe("Move");
    act(
      /** Reverts insertion, movement and deletion as one action. @returns Nothing. */ () => {
        frame.GetDispatcher().Execute(".uno:Undo");
      },
    );
    expect(stripe()).toEqual([11, 30, 40, 50, 60, 70]);
    act(
      /** Replays the same original grouped operation. @returns Nothing. */ () => {
        frame.GetDispatcher().Execute(".uno:Redo");
      },
    );
    expect(stripe()).toEqual([50, 60, 11, 30, 40, 70]);
  } finally {
    cleanup();
    Close();
    vi.restoreAllMocks();
  }
});

it("moves a block rightward with insertion and corrects the final mark after deleting its source", /** Exercises the native same-row rightward destination correction. @returns Nothing. */ () => {
  const { controller, doc, point, Close } = setup();
  try {
    act(
      /** Marks B2:C2 inside a populated row. @returns Nothing. */ () => {
        for (let col = 1; col <= 5; ++col) doc.SetValue(new ScAddress(col, 1, 0), 10 * (col + 1));
        controller.GetViewShell().MarkRange(new ScRange(1, 1, 0, 2, 1, 0), true);
        controller.Changed();
      },
    );
    fireEvent.pointerDown(screen.getByRole("gridcell", { name: /^B2(?:\s|$)/ }), {
      ...point(1, 1),
      button: 0,
    });
    fireEvent.pointerMove(window, { ...point(5, 1), altKey: true });
    expect(document.querySelector("[data-calc-drag-insert='right']")).toBeInTheDocument();
    fireEvent.pointerUp(window, { ...point(5, 1), altKey: true });
    expect(doc.GetValue(new ScAddress(1, 1, 0))).toBe(40);
    expect(doc.GetValue(new ScAddress(2, 1, 0))).toBe(50);
    expect(doc.GetValue(new ScAddress(3, 1, 0))).toBe(20);
    expect(doc.GetValue(new ScAddress(4, 1, 0))).toBe(30);
    expect(doc.GetValue(new ScAddress(5, 1, 0))).toBe(60);
    const marked = new ScRange();
    controller.viewData.GetSimpleArea(marked);
    expect(marked.GetVars()).toEqual([3, 1, 0, 4, 1, 0]);
  } finally {
    cleanup();
    Close();
    vi.restoreAllMocks();
  }
});

it("copies into a shifted strip and links empty as well as populated source cells", /** Checks copy insertion and the original same-sheet link formula mask. @returns Nothing. */ () => {
  const { controller, doc, grid, point, frame, Close } = setup();
  try {
    act(
      /** Places a value at the destination so insertion must move it. @returns Nothing. */ () => {
        doc.SetValue(new ScAddress(3, 4, 0), 77);
        controller.Changed();
      },
    );
    const from = screen.getByRole("gridcell", { name: /^A2(?:\s|$)/ });
    fireEvent.pointerDown(from, { ...point(0, 1), button: 0 });
    const insertion = { ...point(3, 4), ctrlKey: true, altKey: true };
    fireEvent.pointerMove(window, insertion);
    expect(document.querySelector("[data-calc-drag-insert='down']")).toBeInTheDocument();
    fireEvent.pointerUp(window, insertion);
    expect(doc.GetValue(new ScAddress(0, 1, 0))).toBe(11);
    expect(doc.GetValue(new ScAddress(3, 4, 0))).toBe(11);
    expect(doc.GetValue(new ScAddress(3, 6, 0))).toBe(77);
    act(
      /** Reselects the original two-row source. @returns Nothing. */ () => {
        controller.GetViewShell().MarkRange(new ScRange(0, 1, 0, 1, 2, 0), true);
        controller.Changed();
      },
    );
    fireEvent.pointerDown(from, { ...point(0, 1), button: 0 });
    const link = { ...point(5, 5), ctrlKey: true, shiftKey: true };
    fireEvent.pointerMove(window, link);
    expect(grid).toHaveStyle({ cursor: "alias" });
    fireEvent.pointerUp(window, link);
    const linked = new ScAddress(5, 5, 0);
    const blank = new ScAddress(5, 6, 0);
    const cell = doc.GetFormulaCell(linked);
    const blankCell = doc.GetFormulaCell(blank);
    assert(cell && blankCell);
    expect(text(cell.GetFormula(doc.GetGrammar()))).toMatch(/\$A\$2$/);
    expect(text(blankCell.GetFormula(doc.GetGrammar()))).toMatch(/\$A\$3$/);
    expect(doc.GetValue(linked)).toBe(11);
    act(
      /** Restores the overwritten target without removing the source. @returns Nothing. */ () => {
        frame.GetDispatcher().Execute(".uno:Undo");
      },
    );
    expect(doc.GetFormulaCell(linked)).toBeNull();
    expect(doc.GetValue(new ScAddress(0, 1, 0))).toBe(11);
    act(
      /** Replays link formulas as one action. @returns Nothing. */ () => {
        frame.GetDispatcher().Execute(".uno:Redo");
      },
    );
    expect(doc.GetValue(linked)).toBe(11);
    doc.SetValue(new ScAddress(0, 2, 0), 19);
    expect(doc.GetValue(blank)).toBe(19);
  } finally {
    cleanup();
    Close();
    vi.restoreAllMocks();
  }
});

it("scrolls a marked block back from the first 20 pixels of the worksheet body", /** Exercises both axes without allowing a drop on a header. @returns Nothing. */ () => {
  const { controller, point, Close } = setup();
  try {
    const from = point(1, 2);
    fireEvent.pointerDown(screen.getByRole("gridcell", { name: /^B3(?:\s|$)/ }), {
      ...from,
      button: 0,
    });
    fireEvent.pointerMove(window, { ...from, clientX: 899, clientY: 519 });
    const { firstRow, firstColumn } = controller.viewport;
    expect(firstRow).toBeGreaterThan(0);
    expect(firstColumn).toBeGreaterThan(0);
    const { left, top } = calcGridInsets(controller.viewData, controller.viewport.rowHeight);
    fireEvent.pointerMove(window, { ...from, clientX: left + 20, clientY: top + 20 });
    expect(controller.viewport.firstRow).toBe(firstRow);
    expect(controller.viewport.firstColumn).toBe(firstColumn);
    fireEvent.pointerMove(window, { ...from, clientX: left + 19, clientY: top + 19 });
    expect(controller.viewport.firstRow).toBeLessThan(firstRow);
    expect(controller.viewport.firstColumn).toBeLessThan(firstColumn);
    fireEvent.pointerCancel(window, from);
  } finally {
    cleanup();
    Close();
    vi.restoreAllMocks();
  }
});

it("paints the drop frame at the post-scroll row and copies exactly that block", /** Checks the handle against the displayed sheet after DropScroll. @returns Nothing. */ () => {
  vi.useFakeTimers();
  const { controller, grid, doc, point, Close } = setup();
  try {
    const from = point(1, 2);
    const step = point(1, 3).clientY - from.clientY;
    const row = 2 + Math.floor((519 - from.clientY) / step);
    const edge = { ...from, clientY: from.clientY + (row - 2) * step };
    fireEvent.pointerDown(screen.getByRole("gridcell", { name: /^B3(?:\s|$)/ }), {
      ...from,
      button: 0,
    });
    fireEvent.pointerMove(window, edge);
    expect(controller.viewport.firstRow).toBe(1);
    const frame = document.querySelector<HTMLElement>("[data-calc-drag-rect] > div");
    expect(frame?.style.top).toBe(edge.clientY - 1.5 * step + "px");
    fireEvent.keyDown(window, { key: "Control", ctrlKey: true });
    expect(grid).toHaveStyle({ cursor: "copy" });
    const last = controller.viewport.firstRow + row;
    fireEvent.pointerUp(window, { ...edge, ctrlKey: true });
    expect(doc.GetValue(new ScAddress(1, last, 0))).toBe(22);
    expect(doc.GetValue(new ScAddress(1, 2, 0))).toBe(22);
  } finally {
    cleanup();
    Close();
    vi.useRealTimers();
    vi.restoreAllMocks();
  }
});

it("scrolls back at the moving pane edge below frozen rows", /** Checks pane-local sensitivity and cancellation. @returns Nothing. */ () => {
  vi.useFakeTimers();
  const { controller, point, Close } = setup(true);
  try {
    const from = point(1, 2);
    fireEvent.pointerDown(screen.getByRole("gridcell", { name: /^B3(?:\s|$)/ }), {
      ...from,
      button: 0,
    });
    fireEvent.pointerMove(window, { ...from, clientY: 519 });
    const first = controller.viewport.firstRow;
    expect(first).toBeGreaterThan(2);
    const seam =
      calcGridInsets(controller.viewData, controller.viewport.rowHeight).top +
      (controller.viewport.frozenRows?.pixels ?? 0);
    fireEvent.pointerMove(window, { ...from, clientY: seam + 20 });
    expect(controller.viewport.firstRow).toBe(first);
    fireEvent.pointerMove(window, { ...from, clientY: seam + 19 });
    expect(controller.viewport.firstRow).toBe(first - 1);
    fireEvent.pointerCancel(window, from);
    act(/** Runs past the pending repeat. @returns Nothing. */ () => vi.advanceTimersByTime(300));
    expect(controller.viewport.firstRow).toBe(first - 1);
    expect(controller.viewport.frozenRows?.first).toBe(0);
  } finally {
    cleanup();
    Close();
    vi.useRealTimers();
    vi.restoreAllMocks();
  }
});
