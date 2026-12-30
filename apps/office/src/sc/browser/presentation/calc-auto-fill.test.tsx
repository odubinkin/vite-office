/** @fileoverview Native Calc AutoFill through the worksheet pointer and Sfx command. */
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, assert, expect, it, vi } from "vitest";
import { unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { FN_PARAM_1 } from "../../../sfx2/source/doc/objserv";
import { SfxBoolItem } from "../../../svl/source/items/cenumitm";
import { SfxStringItem } from "../../../svl/source/items/stritem";
import { ScAddress, ScRange } from "../../inc/address";
import { CellType, SetFillModeCopy } from "../../inc/global";
import { ScMarkData } from "../../inc/markdata";
import { FID_FILL_AUTO } from "../../source/ui/view/cellsh1.autofill";
import { ScFillMode } from "../../source/ui/view/viewdata";
import { createCalcSession } from "../composition/calc-module";
import { CalcGridAxis, calcGridInsets } from "./calc-grid-axis";
import { CalcWorkbench } from "./calc-workbench";

afterEach(
  /** Releases native pointer ownership and restores platform state. @returns Nothing. */
  () => {
    cleanup();
    SetFillModeCopy(false);
    vi.useRealTimers();
    vi.restoreAllMocks();
  },
);

/** Mounts an actual view and a measured worksheet client. @param height - Client height. @returns Workbook, native dispatcher and point mapping. */
function setup(height = 520) {
  vi.spyOn(HTMLElement.prototype, "clientHeight", "get").mockReturnValue(height);
  vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(900);
  const session = createCalcSession();
  const { controller, frame, fileWorkflows, sheetWorkflows } = session;
  render(<CalcWorkbench {...{ controller, frame, fileWorkflows, sheetWorkflows }} />);
  const grid = screen.getByRole("grid");
  vi.spyOn(grid, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 0, 900, height));
  const doc = controller.shell.GetDocument();
  const sheet = doc.FetchTable(0);
  assert(sheet);
  const table = sheet;
  /** Measures a native cell edge or a point in the trailing half of the cell. @param column - Original cell column. @param row - Cell row. @param center - Whether to point within the cell. @returns Browser pointer coordinates. */
  function point(column: number, row: number, center = false) {
    const { viewData, viewport } = controller;
    const factor = viewData.GetZoomedPixelsPerTwip();
    const x = new CalcGridAxis(table, viewport, true, doc.MaxCol(), factor);
    const y = new CalcGridAxis(table, viewport, false, doc.MaxRow(), factor);
    const { left, top } = calcGridInsets(viewData, viewport.rowHeight);
    const xp = x.bands.find(
      /** Finds the actual pane containing the column. @param band - Measured browser band. @returns Whether visible. */
      (band) => band.cells.includes(column),
    );
    const yp = y.bands.find(
      /** Finds the actual pane containing the row. @param band - Measured browser band. @returns Whether visible. */
      (band) => band.cells.includes(row),
    );
    assert(xp && yp);
    return {
      clientX: left + x.Position(xp, column) + (center ? 0.75 * x.Extent(column, column) : 0),
      clientY: top + y.Position(yp, row) + (center ? 0.75 * y.Extent(row, row) : 0),
      pointerId: 7,
    };
  }
  return { ...session, controller, doc, grid, dispatch: frame.GetDispatcher(), point };
}

/** Returns the currently exposed original fill marker. @returns Mounted handle. */
function handle(): HTMLElement {
  const marker = document.querySelector<HTMLElement>("[data-calc-auto-fill-handle]");
  assert(marker);
  return marker;
}

/** Releases mounted state before closing the native workbook. @param close - Native session disposer. @returns Nothing. */
function closeFixture(close: () => void): void {
  cleanup();
  close();
}

it("extends a numeric series with the corner marker and copies on the primary modifier", /** Exercises live fill feedback, original key state, two axes and history. @returns Nothing. */ () => {
  const { doc, controller, dispatch, point, Close } = setup();
  try {
    act(
      /** Seeds real numeric cells and restores the source cursor. @returns Nothing. */
      () => {
        doc.SetValue(new ScAddress(0, 0, 0), 2);
        controller.Select(0, 0);
        controller.Changed();
      },
    );
    const from = point(1, 1);
    const down = point(0, 3, true);
    fireEvent.pointerDown(handle(), { ...from, button: 0 });
    fireEvent.pointerMove(window, down);
    expect(controller.viewData.GetFillMode()).toBe(ScFillMode.FILL);
    expect(document.querySelector("[data-calc-fill-preview]")).toBeInTheDocument();
    expect(screen.getByRole("tooltip")).toHaveTextContent("5");
    expect(doc.GetCellType(new ScAddress(0, 3, 0))).toBe(CellType.CELLTYPE_NONE);
    fireEvent.pointerUp(window, down);
    expect(doc.GetValue(new ScAddress(0, 3, 0))).toBe(5);
    expect(controller.viewData.GetFillMode()).toBe(ScFillMode.NONE);
    expect(document.querySelector("[data-calc-fill-preview]")).toBeNull();

    act(
      /** Uses native history to restore and replay the destination. @returns Nothing. */
      () => dispatch.Execute(".uno:Undo"),
    );
    expect(doc.GetCellType(new ScAddress(0, 3, 0))).toBe(CellType.CELLTYPE_NONE);
    act(
      /** Restores the series then targets a single source for a horizontal Copy. @returns Nothing. */
      () => {
        dispatch.Execute(".uno:Redo");
        controller.Select(0, 0);
      },
    );
    expect(doc.GetValue(new ScAddress(0, 3, 0))).toBe(5);
    const right = { ...point(3, 0, true), ctrlKey: true };
    fireEvent.pointerDown(handle(), { ...from, button: 0 });
    fireEvent.pointerMove(window, right);
    fireEvent.pointerUp(window, right);
    expect(doc.GetValue(new ScAddress(3, 0, 0))).toBe(2);
  } finally {
    closeFixture(Close);
  }
});

it("shrinks through native Delete Contents, cancels untouched edits, and double-clicks down an adjacent range", /** Checks reversed drag, Escape and source adjacent-column fill. @returns Nothing. */ () => {
  const { doc, controller, dispatch, point, Close } = setup();
  try {
    act(
      /** Creates a simple source selection and contiguous adjacent data. @returns Nothing. */
      () => {
        for (let row = 0; row <= 6; row++) doc.SetValue(new ScAddress(0, row, 0), row);
        for (let row = 0; row <= 3; row++) doc.SetValue(new ScAddress(1, row, 0), 10 + row);
        controller.Select(1, 0);
        controller.Select(1, 3, true);
        controller.Changed();
      },
    );
    const from = point(2, 4);
    const shrink = point(1, 1, true);
    fireEvent.pointerDown(handle(), { ...from, button: 0 });
    fireEvent.pointerMove(window, shrink);
    expect(document.querySelector("[data-calc-fill-shrink]")).toBeInTheDocument();
    expect(screen.getByRole("tooltip")).toHaveTextContent("Delete contents");
    fireEvent.keyDown(window, { key: "Escape" });
    fireEvent.pointerUp(window, shrink);
    expect(doc.GetValue(new ScAddress(1, 3, 0))).toBe(13);

    fireEvent.pointerDown(handle(), { ...from, button: 0 });
    fireEvent.pointerMove(window, shrink);
    fireEvent.pointerUp(window, shrink);
    expect(doc.GetCellType(new ScAddress(1, 2, 0))).toBe(CellType.CELLTYPE_NONE);
    expect(doc.GetValue(new ScAddress(1, 1, 0))).toBe(11);
    fireEvent.doubleClick(handle(), { ...point(2, 2), button: 0 });
    expect(doc.GetValue(new ScAddress(1, 6, 0))).toBe(16);

    act(
      /** Dispatches the original Sfx item arguments and tests the selected source binding. @returns Nothing. */
      () => {
        controller.Select(1, 0);
        const result = dispatch.Execute(".uno:AutoFill", [
          new SfxStringItem(FID_FILL_AUTO, "$D$1"),
          new SfxBoolItem(FN_PARAM_1, true),
        ]);
        expect(result).toMatchObject({ status: "executed", value: true });
      },
    );
    expect(doc.GetValue(new ScAddress(3, 0, 0))).toBe(10);
    act(
      /** Passes original typed command URL names through the frame bridge. @returns Nothing. */
      () => {
        controller.Select(1, 0);
        dispatch.Execute(".uno:AutoFill?EndCell:string=$F$1&Copy:bool=false");
      },
    );
    expect(doc.GetValue(new ScAddress(5, 0, 0))).toBe(14);
  } finally {
    closeFixture(Close);
  }
});

it("uses the same marker to resize an editable fixed array with compound history", /** Exercises actual matrix entry, resize and restored anchor geometry. @returns Nothing. */ () => {
  const { controller, doc, dispatch, point, Close } = setup();
  try {
    act(
      /** Creates a fixed matrix by native formula entry and selects its full result area. @returns Nothing. */
      () => {
        const source = new ScRange(1, 1, 0, 2, 2, 0);
        const marks = new ScMarkData(doc.GetSheetLimits());
        marks.SelectTable(0, true);
        marks.SetMarkArea(source);
        const formula = unicode("=ROW()");
        try {
          expect(doc.InsertMatrixFormula(source, marks, formula, doc.GetGrammar())).toBe(true);
        } finally {
          formula.dispose();
        }
        controller.GetViewShell().MarkRange(source, true);
        controller.Changed();
      },
    );
    const end = new ScAddress(3, 3, 0);
    expect(doc.GetFormulaCell(end)).toBeNull();
    fireEvent.pointerDown(handle(), { ...point(3, 3), button: 0 });
    expect(controller.viewData.GetFillMode()).toBe(ScFillMode.MATRIX);
    const to = point(3, 3, true);
    fireEvent.pointerMove(window, to);
    expect(screen.getByRole("tooltip")).toHaveTextContent("Array formula 3 R × 3 C");
    fireEvent.keyDown(window, { key: "Control", ctrlKey: true });
    expect(screen.queryByText("Array formula 3 R × 3 C")).toBeNull();
    fireEvent.keyUp(window, { key: "Control" });
    expect(screen.getByRole("tooltip")).toHaveTextContent("Array formula 3 R × 3 C");
    fireEvent.pointerUp(window, to);
    expect(doc.GetFormulaCell(end)?.GetMatrixOrigin()?.GetVars()).toEqual([1, 1, 0]);
    expect(controller.shell.GetUndoManager().GetUndoAction()?.GetComment()).toBe(
      "Adapt array area",
    );
    act(
      /** Restores the matrix through its original compound undo. @returns Nothing. */
      () => dispatch.Execute(".uno:Undo"),
    );
    expect(doc.GetFormulaCell(end)).toBeNull();
    expect(
      doc
        .GetFormulaCell(new ScAddress(2, 2, 0))
        ?.GetMatrixOrigin()
        ?.GetVars(),
    ).toEqual([1, 1, 0]);
  } finally {
    closeFixture(Close);
  }
});

it("uses the current native modifier on redo of an explicit Copy request", /** Records the original distinction between temporary Sfx Copy and the shared mouse state. @returns Nothing. */ () => {
  SetFillModeCopy(false);
  const session = createCalcSession();
  const { controller, frame, Close } = session;
  const doc = controller.shell.GetDocument();
  try {
    const source = new ScAddress(0, 0, 0);
    const target = new ScAddress(0, 2, 0);
    doc.SetValue(source, 7);
    const dispatcher = frame.GetDispatcher();
    dispatcher.Execute(".uno:AutoFill?EndCell:string=$A$3&Copy:bool=true");
    expect(doc.GetValue(target)).toBe(7);
    dispatcher.Execute(".uno:Undo");
    expect(doc.GetCellType(target)).toBe(CellType.CELLTYPE_NONE);
    dispatcher.Execute(".uno:Redo");
    expect(doc.GetValue(target)).toBe(9);
  } finally {
    Close();
  }
});

it("promotes a fixed leading pane and stops native AutoFill scrolling when the pointer is cancelled", /** Exercises fill tracking across frozen rows in Page Break Preview. @returns Nothing. */ () => {
  vi.useFakeTimers();
  const { controller, doc, dispatch, point, Close } = setup(240);
  try {
    act(
      /** Freezes the first four rows and prepares a source inside the fixed pane. @returns Nothing. */
      () => {
        controller.Select(0, 4);
        dispatch.Execute(".uno:FreezePanes");
        controller.Select(0, 0);
        doc.SetValue(new ScAddress(0, 0, 0), 2);
        doc.FetchTable(0)?.AddPrintRange(new ScRange(0, 0, 0, 5, 50, 0));
        controller.Changed();
        dispatch.Execute(".uno:PagebreakMode");
      },
    );
    const from = point(1, 1);
    fireEvent.pointerDown(handle(), { ...from, button: 0 });
    const first = controller.viewport.firstRow;
    fireEvent.pointerMove(window, { ...from, clientY: 250 });
    expect(controller.viewport.firstRow).toBe(first);
    fireEvent.pointerMove(window, { ...from, clientY: 251 });
    expect(controller.viewport.firstRow).toBe(first);
    expect(controller.viewData.GetFillMode()).toBe(ScFillMode.FILL);
    expect(controller.viewport.frozenRows?.first).toBe(0);
    expect(controller.viewData.GetActivePart()).toBe(2);
    act(
      /** Advances one browser-projected native selection timeout. @returns Nothing. */
      () => vi.advanceTimersByTime(50),
    );
    expect(controller.viewport.firstRow).toBeGreaterThan(first);
    fireEvent.pointerCancel(window, from);
    const stopped = controller.viewport.firstRow;
    act(
      /** Verifies the cancelled gesture has no waiting repeat. @returns Nothing. */
      () => vi.advanceTimersByTime(600),
    );
    expect(controller.viewport.firstRow).toBe(stopped);
    expect(doc.GetCellType(new ScAddress(0, 1, 0))).toBe(CellType.CELLTYPE_NONE);
    expect(controller.viewData.GetFillMode()).toBe(ScFillMode.NONE);
  } finally {
    closeFixture(Close);
  }
});

it.each([
  { rtl: false, hidden: false },
  { rtl: true, hidden: false },
  { rtl: false, hidden: true },
  { rtl: true, hidden: true },
])(
  "scrolls AutoFill back at the worksheet origin (rtl=$rtl, hidden=$hidden)",
  /** Tracks both leading worksheet edges inside the same browser grid. @param options - Layout. @param options.rtl - Mirrored columns. @param options.hidden - Hide both headers. @returns Nothing. */ ({
    rtl,
    hidden,
  }) => {
    vi.useFakeTimers();
    const { controller, point, dispatch, Close } = setup();
    try {
      act(
        /** Sets the actual sheet direction and header visibility. @returns Nothing. */ () => {
          if (rtl) dispatch.Execute(".uno:SheetRightToLeft");
          if (hidden) dispatch.Execute(".uno:ViewRowColumnHeaders");
        },
      );
      const from = point(1, 1);
      if (rtl) from.clientX = 900 - from.clientX;
      fireEvent.pointerDown(handle(), { ...from, button: 0 });
      fireEvent.pointerMove(window, { ...from, clientX: rtl ? -10 : 910, clientY: 530 });
      const { firstRow, firstColumn } = controller.viewport;
      expect(firstRow).toBeGreaterThan(0);
      expect(firstColumn).toBeGreaterThan(0);
      const { left, top } = calcGridInsets(controller.viewData, controller.viewport.rowHeight);
      expect(left === 0 && top === 0).toBe(hidden);
      if (rtl && hidden) {
        // The point just beyond the right edge still shares the outside timer.
        fireEvent.pointerMove(window, { ...from, clientX: 900, clientY: 0 });
        expect(controller.viewport.firstColumn).toBe(firstColumn);
        expect(controller.viewport.firstRow).toBe(firstRow);
      }
      const edgeX = hidden ? 0 : left - 1;
      fireEvent.pointerMove(window, {
        ...from,
        clientX: rtl ? 899 - edgeX : edgeX,
        clientY: hidden ? 0 : top - 1,
      });
      if (!hidden) {
        expect(controller.viewport.firstRow).toBe(firstRow);
        act(
          /** Samples the latest outside point at the next deadline. @returns Nothing. */ () =>
            vi.advanceTimersByTime(300),
        );
      }
      expect(controller.viewport.firstRow).toBeLessThan(firstRow);
      expect(controller.viewport.firstColumn).toBeLessThan(firstColumn);
      fireEvent.pointerCancel(window, from);
    } finally {
      closeFixture(Close);
    }
  },
);

it("accepts the current copy modifier on Return without another mouse event", /** Checks VCL modifier replay and keyboard completion. @returns Nothing. */ () => {
  const { doc, controller, point, Close } = setup();
  try {
    act(
      /** Creates the numeric seed. @returns Nothing. */ () => {
        doc.SetValue(new ScAddress(0, 0, 0), 2);
        controller.Select(0, 0);
        controller.Changed();
      },
    );
    fireEvent.pointerDown(handle(), { ...point(1, 1), button: 0 });
    fireEvent.pointerMove(window, point(0, 3, true));
    expect(screen.getByRole("tooltip")).toHaveTextContent("5");
    fireEvent.keyDown(window, { key: "Meta", metaKey: true });
    expect(screen.getByRole("tooltip")).toHaveTextContent("2");
    fireEvent.keyDown(window, { key: "Enter", metaKey: true });
    expect(doc.GetValue(new ScAddress(0, 3, 0))).toBe(2);
    expect(controller.viewData.GetFillMode()).toBe(ScFillMode.NONE);
    expect(screen.queryByRole("tooltip")).toBeNull();
    fireEvent.pointerUp(window, point(0, 6, true));
    expect(doc.GetCellType(new ScAddress(0, 6, 0))).toBe(CellType.CELLTYPE_NONE);
  } finally {
    closeFixture(Close);
  }
});
