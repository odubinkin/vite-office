/** @fileoverview Native pointer-driven page-break preview integration through the browser worksheet. */
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, assert, expect, it, vi } from "vitest";
import { unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange } from "../../inc/address";
import { GetPrintZoom } from "../../source/ui/docshell/docsh4";
import {
  CommitPageBreakDrag,
  HitPageBreak,
  PagebreakMove,
} from "../../source/ui/view/gridwin2.page-break";
import { createCalcSession } from "../composition/calc-module";
import { CalcGridAxis, calcGridInsets } from "./calc-grid-axis";
import { CalcWorkbench } from "./calc-workbench";

afterEach(
  /** Releases platform pointer tracking and concrete client measurements. @returns Nothing. */
  () => {
    cleanup();
    vi.useRealTimers();
    vi.restoreAllMocks();
  },
);

/** Mounts the native worksheet with a measurable browser client. @param height - Available client height. @returns Worksheet fixture and native dispatcher. */
function setup(height = 960) {
  vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(720);
  vi.spyOn(HTMLElement.prototype, "clientHeight", "get").mockReturnValue(height);
  const session = createCalcSession();
  const { controller, frame, fileWorkflows, sheetWorkflows } = session;
  const doc = controller.shell.GetDocument();
  const table = doc.FetchTable(0);
  assert(table);
  const sheet = table;
  render(<CalcWorkbench {...{ controller, frame, fileWorkflows, sheetWorkflows }} />);
  const grid = screen.getByRole("grid");
  vi.spyOn(grid, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 0, 720, height));
  const dispatch = frame.GetDispatcher();
  /** Maps one native cell boundary into the projected current browser grid. @param column - Actual column. @param row - Actual row. @returns Client pointer location. */
  function point(column: number, row: number) {
    const { viewport, viewData } = controller;
    const factor = viewData.GetZoomedPixelsPerTwip();
    const x = new CalcGridAxis(sheet, viewport, true, doc.MaxCol(), factor);
    const y = new CalcGridAxis(sheet, viewport, false, doc.MaxRow(), factor);
    const insets = calcGridInsets(viewData, viewport.rowHeight);
    const [xBand] = x.bands;
    const [yBand] = y.bands;
    assert(xBand && yBand);
    return {
      clientX: insets.left + x.Position(xBand, column),
      clientY: insets.top + y.Position(yBand, row),
      pointerId: 7,
    };
  }
  return { ...session, controller, dispatch, sheet, grid, point };
}

/** Cleans up the mounted component before disposing the native view. @param close - Native session disposer. @returns Nothing. */
function dispose(close: () => void): void {
  cleanup();
  close();
}

it("moves a row break and its print percentage in one native undo action", /** Exercises hover, release, Undo, Redo and Repeat on the actual grid and print style. @returns Nothing. */ () => {
  const { controller, Close, dispatch, grid, sheet, point } = setup(1450);
  const history = controller.shell.GetUndoManager();
  try {
    act(
      /** Creates an explicit print area with measured oversized rows and one manual break. @returns Nothing. */
      () => {
        sheet.AddPrintRange(new ScRange(0, 0, 0, 4, 7, 0));
        sheet.SetRowHeightOnly(0, 7, 5000);
        sheet.SetRowBreak(2, false, true);
        controller.Changed();
        dispatch.Execute(".uno:PagebreakMode");
      },
    );
    const from = point(1, 2);
    const to = point(1, 4);
    from.clientX += 12;
    to.clientX += 12;
    fireEvent.pointerMove(grid, from);
    expect(grid).toHaveStyle({ cursor: "ns-resize" });
    expect(controller.Position().GetVars()).toEqual([0, 0, 0]);
    const previous = history.GetUndoAction();
    fireEvent.pointerDown(grid, { ...from, button: 0 });
    fireEvent.pointerUp(window, from);
    expect(history.GetUndoAction()).toBe(previous);
    expect(sheet.HasRowManualBreak(2)).toBe(true);
    fireEvent.pointerDown(grid, { ...from, button: 0 });
    fireEvent.pointerMove(window, to);
    expect(document.querySelector("[data-calc-page-break-drag]")).toBeInTheDocument();
    expect(controller.Position().GetVars()).toEqual([0, 0, 0]);
    fireEvent.pointerUp(window, to);

    const scaled = GetPrintZoom(controller.shell, 0)?.[0] ?? 100;
    expect(scaled).toBeLessThan(100);
    expect(sheet.HasRowManualBreak(2)).toBe(false);
    expect(sheet.HasRowManualBreak(4)).toBe(true);
    expect(history.GetUndoAction()?.GetComment()).toBe("Move Page Break");
    expect(document.querySelector("[data-calc-page-break-drag]")).toBeNull();

    act(
      /** Reverts the original manual break and percentage as one action. @returns Nothing. */
      () => dispatch.Execute(".uno:Undo"),
    );
    expect(sheet.HasRowManualBreak(2)).toBe(true);
    expect(sheet.HasRowManualBreak(4)).toBe(false);
    expect(GetPrintZoom(controller.shell, 0)).toEqual([100, 0]);
    act(
      /** Replays the original stored print percentage and break. @returns Nothing. */
      () => dispatch.Execute(".uno:Redo"),
    );
    expect(sheet.HasRowManualBreak(4)).toBe(true);
    expect(GetPrintZoom(controller.shell, 0)).toEqual([scaled, 0]);

    act(
      /** Repeats the source child actions on the current view cursor. @returns Nothing. */
      () => {
        controller.Select(1, 5);
        dispatch.Execute(".uno:Repeat");
      },
    );
    expect(sheet.HasRowManualBreak(5)).toBe(true);
  } finally {
    dispose(Close);
  }
});

it("resizes an explicit print area while Escape and whole-sheet mode preserve their source state", /** Exercises accepted and aborted native range resizing. @returns Nothing. */ () => {
  const { controller, Close, dispatch, grid, sheet, point } = setup();
  try {
    act(
      /** Enters the original preview mode with a local print range. @returns Nothing. */
      () => {
        sheet.AddPrintRange(new ScRange(0, 0, 0, 4, 7, 0));
        controller.Changed();
        dispatch.Execute(".uno:PagebreakMode");
      },
    );
    const from = point(5, 4);
    const to = point(7, 4);
    from.clientY += 4;
    to.clientY += 4;
    fireEvent.pointerDown(grid, { ...from, button: 0 });
    fireEvent.pointerMove(window, to);
    fireEvent.keyDown(window, { key: "Escape" });
    fireEvent.pointerUp(window, to);
    expect(sheet.GetPrintRange(0)?.aEnd.Col()).toBe(4);
    expect(document.querySelector("[data-calc-page-break-drag]")).toBeNull();

    fireEvent.pointerDown(grid, { ...from, button: 0 });
    fireEvent.pointerMove(window, to);
    fireEvent.keyDown(window, { key: "Enter" });
    expect(sheet.GetPrintRange(0)?.aEnd.Col()).toBe(6);
    fireEvent.pointerUp(window, from);
    expect(sheet.GetPrintRange(0)?.aEnd.Col()).toBe(6);
    act(
      /** Restores the original print area through view history. @returns Nothing. */
      () => dispatch.Execute(".uno:Undo"),
    );
    expect(sheet.GetPrintRange(0)?.aEnd.Col()).toBe(4);

    fireEvent.pointerDown(grid, { ...from, button: 0 });
    fireEvent.pointerMove(window, to);
    fireEvent.pointerUp(window, to);
    expect(sheet.GetPrintRange(0)?.aEnd.Col()).toBe(6);
    act(
      /** Restores the original print area through view history. @returns Nothing. */
      () => dispatch.Execute(".uno:Undo"),
    );
    expect(sheet.GetPrintRange(0)?.aEnd.Col()).toBe(4);

    act(
      /** Makes the native whole-sheet used area reach the same resize edge. @returns Nothing. */
      () => {
        const value = unicode("printed");
        try {
          controller.shell.GetDocument().SetString(new ScAddress(4, 7, 0), value);
        } finally {
          value.dispose();
        }
        controller.GetViewShell().SetPrintRanges(true, "", undefined, undefined, false);
      },
    );
    expect(sheet.IsPrintEntireSheet()).toBe(true);
    fireEvent.pointerDown(grid, { ...from, button: 0 });
    fireEvent.pointerMove(window, to);
    expect(document.querySelector("[data-calc-page-break-drag]")).toBeInTheDocument();
    fireEvent.pointerUp(window, to);
    expect(sheet.IsPrintEntireSheet()).toBe(true);
    expect(sheet.GetPrintRangeCount()).toBe(0);
  } finally {
    dispose(Close);
  }
});

it("repeats native out-of-pane scrolling until cancellation and keeps frozen rows fixed", /** Exercises timer cadence, fixed-pane promotion and native capture cleanup. @returns Nothing. */ () => {
  vi.useFakeTimers();
  const { controller, Close, dispatch, grid, sheet, point } = setup(240);
  try {
    act(
      /** Freezes a leading row block above an extended preview. @returns Nothing. */
      () => {
        sheet.AddPrintRange(new ScRange(0, 0, 0, 4, 100, 0));
        sheet.SetRowBreak(2, false, true);
        controller.Changed();
        controller.Select(0, 4);
        dispatch.Execute(".uno:FreezePanes");
        dispatch.Execute(".uno:PagebreakMode");
      },
    );
    const start = point(1, 2);
    start.clientX += 12;
    fireEvent.pointerDown(grid, { ...start, button: 0 });
    expect(controller.viewData.GetActivePart()).toBe(0);
    const first = controller.viewport.firstRow;
    fireEvent.pointerMove(window, { ...start, clientY: 250 });
    expect(controller.viewData.GetActivePart()).toBe(2);
    expect(controller.viewport.firstRow).toBe(first);
    act(
      /** Lets the source scroll timer deliver its next tick. @returns Nothing. */
      () => vi.advanceTimersByTime(10),
    );
    expect(controller.viewport.firstRow).toBeGreaterThan(first);
    expect(controller.viewport.frozenRows?.first).toBe(0);
    fireEvent.pointerCancel(window, start);
    const stopped = controller.viewport.firstRow;
    act(
      /** Confirms cancellation releases the source timer. @returns Nothing. */
      () => vi.advanceTimersByTime(30),
    );
    expect(controller.viewport.firstRow).toBe(stopped);
    expect(sheet.HasRowManualBreak(2)).toBe(true);
  } finally {
    dispose(Close);
  }
});

it("hardens the previous automatic break and uses the native Adjust Scale slot for marked cells", /** Checks original automatic-boundary growth and command dispatch through one shell. @returns Nothing. */ () => {
  const { controller, Close, dispatch, sheet } = setup();
  const view = controller.GetViewShell();
  const shell = controller.shell;
  try {
    act(
      /** Sets an area large enough to calculate multiple horizontal page boundaries. @returns Nothing. */
      () => {
        sheet.AddPrintRange(new ScRange(0, 0, 0, 12, 4, 0));
        for (let column = 0; column <= 12; column++) sheet.SetColWidth(column, 3000);
        controller.Changed();
        dispatch.Execute(".uno:PagebreakMode");
      },
    );
    const data = view.GetPageBreakData();
    const area = data?.GetRanges()[0];
    const previousEnd = area?.columns[0];
    const currentEnd = area?.columns[1];
    assert(data && area && previousEnd !== undefined && currentEnd !== undefined);
    const previous = previousEnd + 1;
    const current = currentEnd + 1;
    expect(sheet.HasColManualBreak(previous)).toBe(false);
    const point = { column: current, row: 1, x: 0, y: 8, width: 100, height: 20 };
    const hit = HitPageBreak(data, point);
    assert(hit);
    act(
      /** Moves the automatic column break forward through the native view. @returns Nothing. */
      () =>
        CommitPageBreakDrag(
          view,
          shell,
          hit,
          PagebreakMove(hit, { ...point, column: current + 1 }),
        ),
    );
    expect(sheet.HasColManualBreak(previous)).toBe(true);
    expect(sheet.HasColManualBreak(current + 1)).toBe(true);
    expect(GetPrintZoom(shell, 0)?.[0]).toBeLessThan(100);

    act(
      /** Drops the manual replacement beyond the original range to remove it. @returns Nothing. */
      () => {
        const updated = view.GetPageBreakData();
        assert(updated);
        const replacement = HitPageBreak(updated, { ...point, column: current + 1 });
        assert(replacement);
        CommitPageBreakDrag(
          view,
          shell,
          replacement,
          PagebreakMove(replacement, { ...point, column: 15 }),
        );
      },
    );
    expect(sheet.HasColManualBreak(current + 1)).toBe(false);
    expect(sheet.HasColManualBreak(previous)).toBe(true);

    expect(dispatch.QueryDispatch(".uno:AdjustPrintZoom")?.slot.slotId).toBe(26652);
    act(
      /** Applies the actual Sfx command to a wide marked range at normal scale. @returns Nothing. */
      () => {
        dispatch.Execute(".uno:ResetPrintZoom");
        controller.Select(0, 1);
        controller.Select(12, 1, true);
        dispatch.Execute(".uno:AdjustPrintZoom");
      },
    );
    expect(GetPrintZoom(shell, 0)?.[0]).toBeLessThan(50);
  } finally {
    dispose(Close);
  }
});

it("snaps a released page break after scrolling the final row", /** Checks a drag beyond the lower viewport edge. @returns Nothing. */ () => {
  vi.useFakeTimers();
  const { controller, Close, dispatch, grid, sheet, point } = setup(240);
  try {
    act(
      /** Prepares a manual break inside a tall print area. @returns Nothing. */ () => {
        sheet.AddPrintRange(new ScRange(0, 0, 0, 4, 100, 0));
        sheet.SetRowBreak(2, false, true);
        controller.Changed();
        dispatch.Execute(".uno:PagebreakMode");
      },
    );
    const from = point(1, 2);
    from.clientX += 12;
    let row = 3;
    while (point(1, row).clientY < 240) row++;
    const outside = { ...from, clientY: point(1, row).clientY };
    fireEvent.pointerDown(grid, { ...from, button: 0 });
    fireEvent.pointerMove(window, outside);
    expect(controller.viewport.firstRow).toBe(1);
    fireEvent.pointerUp(window, outside);
    expect(sheet.HasRowManualBreak(row + 2)).toBe(true);
    expect(sheet.HasRowManualBreak(2)).toBe(false);
  } finally {
    dispose(Close);
  }
});

it("snaps an RTL column break to the near edge on the exact middle pixel", /** Exercises the same mirrored coordinates on press, drag and release. @returns Nothing. */ () => {
  const { controller, Close, dispatch, grid, sheet, point } = setup();
  try {
    act(
      /** Creates a break before C on a mirrored worksheet. @returns Nothing. */ () => {
        controller.shell.GetDocument().SetLayoutRTL(0, true);
        sheet.AddPrintRange(new ScRange(0, 0, 0, 7, 7, 0));
        sheet.SetColBreak(2, false, true);
        controller.Changed();
        dispatch.Execute(".uno:PagebreakMode");
      },
    );
    const from = point(2, 2);
    const to = point(4, 2);
    const midpoint = Math.trunc((point(5, 2).clientX - to.clientX) / 2);
    from.clientX = grid.clientWidth - 1 - from.clientX;
    to.clientX = grid.clientWidth - 1 - to.clientX - midpoint;
    from.clientY += 6;
    to.clientY += 6;
    fireEvent.pointerMove(grid, from);
    expect(grid).toHaveStyle({ cursor: "ew-resize" });
    fireEvent.pointerDown(grid, { ...from, button: 0 });
    fireEvent.pointerMove(window, to);
    fireEvent.pointerUp(window, to);
    expect(sheet.HasColManualBreak(2)).toBe(false);
    expect(sheet.HasColManualBreak(4)).toBe(true);
    expect(sheet.HasColManualBreak(5)).toBe(false);
  } finally {
    dispose(Close);
  }
});
