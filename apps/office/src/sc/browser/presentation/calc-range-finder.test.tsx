/** @fileoverview Native RangeFinder editing through the actual Calc grid and multiline input window. */
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, assert, expect, it, vi } from "vitest";
import { ScInputMode } from "../../inc/global";
import { createCalcSession } from "../composition/calc-module";
import { CalcGridAxis, calcGridInsets } from "./calc-grid-axis";
import { CalcWorkbench } from "./calc-workbench";

afterEach(
  /** Removes platform tracking and restores the original application setting. @returns Nothing. */
  () => {
    cleanup();
    vi.restoreAllMocks();
    localStorage.removeItem("org.openoffice.Office.Calc/Input/ShowReference");
  },
);

/** Mounts a worksheet with known device bounds and an existing formula. @returns Production Calc session, editor and device mapping. */
function setup() {
  vi.spyOn(HTMLElement.prototype, "clientHeight", "get").mockReturnValue(520);
  vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(900);
  const session = createCalcSession();
  const { controller } = session;
  render(<CalcWorkbench {...session} />);
  const grid = screen.getByRole("grid");
  vi.spyOn(grid, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 0, 900, 520));
  act(
    /** Creates an existing native document formula with multiple references. @returns Nothing. */
    () => {
      controller.Select(5, 5);
      controller.EnterString("=SUM($A$1:B2)+C3");
    },
  );

  /** Resolves a pointer within the actual displayed native cell. @param col - Cell column. @param row - Cell row. @param scale - Fraction within the cell. @returns Screen pointer address. */
  function point(col: number, row: number, scale = 0.5) {
    const { viewport, viewData } = controller;
    const doc = controller.shell.GetDocument();
    const sheet = doc.FetchTable(0);
    assert(sheet);
    const factor = viewData.GetZoomedPixelsPerTwip();
    const x = new CalcGridAxis(sheet, viewport, true, doc.MaxCol(), factor);
    const y = new CalcGridAxis(sheet, viewport, false, doc.MaxRow(), factor);
    const [xb] = x.bands;
    const [yb] = y.bands;
    assert(xb && yb);
    const { left, top } = calcGridInsets(viewData, viewport.rowHeight);
    const inline = left + x.Position(xb, col) + scale * x.Extent(col, col);
    return {
      clientX: doc.IsLayoutRTL(0) ? grid.clientWidth - inline : inline,
      clientY: top + y.Position(yb, row) + scale * y.Extent(row, row),
      pointerId: 21,
    };
  }
  return { ...session, grid, point };
}

/** Reads the colored references in the mirrored formula line. @returns Native source lexemes. */
function tokens() {
  return Array.from(
    document.querySelectorAll("[data-calc-range-token]"),
    /** Reads the painted lexeme. @param element - Colored token. @returns Text content. */
    (element) => element.textContent,
  );
}

it("colors the existing formula, resizes the source reference and preserves native tracking cancellation", /** Checks actual draft edits, grips and same-editor focus. @returns Nothing. */ () => {
  const { controller, grid, point, Close } = setup();
  try {
    const editor = screen.getByRole("textbox", { name: "Input line" });
    fireEvent.focus(editor);
    expect(tokens()).toEqual(["$A$1:B2", "C3"]);
    expect(document.querySelectorAll("[data-calc-range-finder]")).toHaveLength(2);
    const from = point(1, 1, 0.92);
    fireEvent.pointerMove(grid, from);
    expect(grid).toHaveStyle({ cursor: "crosshair" });
    fireEvent.pointerDown(grid, { ...from, button: 0 });
    fireEvent.pointerMove(window, point(3, 3));
    expect(editor).toHaveValue("=SUM($A$1:D4)+C3");
    expect(tokens()).toEqual(["$A$1:D4", "C3"]);
    fireEvent.keyDown(window, { key: "Escape" });
    expect(editor).toHaveValue("=SUM($A$1:D4)+C3");

    fireEvent.pointerDown(grid, { ...point(2, 2), button: 0 });
    fireEvent.pointerMove(window, point(4, 3));
    fireEvent.pointerUp(window, point(4, 3));
    expect(editor).toHaveValue("=SUM($A$1:D4)+E4");
    expect(controller.Position().GetVars()).toEqual([5, 5, 0]);
    fireEvent.change(editor, { target: { value: "=SUM($A$1:D4)+E4+1" } });
    expect(document.querySelector("[data-calc-range-finder]")).toBeNull();
    expect(tokens()).toEqual([]);
  } finally {
    cleanup();
    Close();
  }
});

it("opens the native View option and honors the stored Show references in color flag", /** Exercises original checkbox placement and current workbook input state. @returns Completion. */ async () => {
  const { controller, Close } = setup();
  try {
    fireEvent.click(screen.getByRole("menuitem", { name: "Tools" }));
    fireEvent.click(screen.getByRole("menuitem", { name: /^Options/ }));
    const options = within(screen.getByRole("dialog", { name: "Options" }));
    fireEvent.click(options.getByRole("treeitem", { name: "View" }));
    const toggle = options.getByRole("checkbox", { name: "Show references in color" });
    expect(toggle).toBeChecked();
    fireEvent.click(toggle);
    await act(
      /** Accepts the original View page item. @returns Completion. */
      async () => fireEvent.click(options.getByRole("button", { name: "OK" })),
    );
    expect(controller.scModule.GetInputOptions().GetRangeFinder()).toBe(false);
    act(
      /** Edits the existing formula in the worksheet. @returns Nothing. */
      () => {
        controller.StartInput(ScInputMode.SC_INPUT_TABLE);
      },
    );
    expect(screen.getByRole("textbox", { name: "Edit cell F6" })).toBeInTheDocument();
    expect(document.querySelector("[data-calc-range-finder]")).toBeNull();
  } finally {
    cleanup();
    Close();
  }
});

it("projects source marks in both frozen panes and colors the in-cell edit", /** Checks the same RangeFinder owner in the split worksheet and inline editor. @returns Nothing. */ () => {
  const { controller, frame, Close } = setup();
  try {
    act(
      /** Freezes the first rows above part of the formula's true reference. @returns Nothing. */
      () => {
        controller.Select(0, 1);
        frame.GetDispatcher().Execute(".uno:FreezePanes");
        controller.Select(5, 5);
        controller.StartInput(ScInputMode.SC_INPUT_TABLE);
      },
    );
    expect(document.querySelectorAll("[data-calc-range-finder='0']")).toHaveLength(2);
    const editor = screen.getByRole("textbox", { name: "Edit cell F6" });
    expect(within(editor).getByText("$A$1:B2")).toHaveStyle({ color: "rgb(0, 0, 255)" });
    fireEvent.keyDown(editor, { key: "Escape" });
    expect(document.querySelector("[data-calc-range-finder]")).toBeNull();
  } finally {
    cleanup();
    Close();
  }
});

it("resizes references at the scrolled position on motion and release", /** Checks each outside sample against the new row origin. @returns Nothing. */ () => {
  vi.useFakeTimers();
  const { controller, grid, point, Close } = setup();
  try {
    const editor = screen.getByRole("textbox", { name: "Input line" });
    fireEvent.focus(editor);
    const from = point(1, 1, 0.92);
    let row = 2;
    while (point(1, row).clientY < 520) row++;
    const outside = point(1, row);
    fireEvent.pointerDown(grid, { ...from, button: 0 });
    fireEvent.pointerMove(window, outside);
    expect(controller.viewport.firstRow).toBe(1);
    expect(editor).toHaveValue("=SUM($A$1:B" + (row + 2) + ")+C3");
    fireEvent.pointerUp(window, outside);
    expect(controller.viewport.firstRow).toBe(2);
    expect(editor).toHaveValue("=SUM($A$1:B" + (row + 3) + ")+C3");
    act(
      /** Checks that release stopped replay. @returns Nothing. */ () => vi.advanceTimersByTime(30),
    );
    expect(controller.viewport.firstRow).toBe(2);
  } finally {
    cleanup();
    Close();
    vi.useRealTimers();
  }
});

it.each([
  [false, false],
  [true, false],
  [false, true],
  [true, true],
] as const)(
  "scrolls the captured split while resizing a merged reference grip rtl=%s horizontal=%s",
  /** Checks the real corner, pane scroll and formula on motion and release. @param rtl - Mirrored worksheet. @param horizontal - Scroll columns instead of rows. @returns Nothing. */
  (rtl, horizontal) => {
    vi.useFakeTimers();
    const { controller, grid, frame, point, Close } = setup();
    try {
      act(
        /** Splits after D or row five and merges the formula's C3 reference. @returns Nothing. */
        () => {
          const doc = controller.shell.GetDocument();
          doc.SetLayoutRTL(0, rtl);
          doc.FetchTable(0)?.SetMergedCells(2, 2, 3, 3);
          controller.Select(horizontal ? 4 : 0, horizontal ? 0 : 5);
          frame.GetDispatcher().Execute(".uno:SplitWindow");
          controller.Select(5, 5);
        },
      );
      const editor = screen.getByRole("textbox", { name: "Input line" });
      fireEvent.focus(editor);
      /** Checks both pane origins. @param offset - Expected leading pane origin. @returns Nothing. */
      function checkPanes(offset: number) {
        const viewport = controller.viewport;
        expect(horizontal ? viewport.splitColumns?.first : viewport.splitRows?.first).toBe(offset);
        expect(horizontal ? viewport.firstColumn : viewport.firstRow).toBe(horizontal ? 4 : 5);
      }
      checkPanes(0);
      const from = point(3, 3, 0.96);
      fireEvent.pointerMove(grid, from);
      expect(grid).toHaveStyle({ cursor: "crosshair" });
      const outside = point(4, horizontal ? 4 : 5);
      fireEvent.pointerDown(grid, { ...from, button: 0 });
      fireEvent.pointerMove(window, outside);
      checkPanes(1);
      expect(editor).toHaveValue(horizontal ? "=SUM($A$1:B2)+C3:F5" : "=SUM($A$1:B2)+C3:E7");
      fireEvent.pointerUp(window, outside);
      checkPanes(2);
      expect(editor).toHaveValue(horizontal ? "=SUM($A$1:B2)+C3:G5" : "=SUM($A$1:B2)+C3:E8");
      expect(controller.Address()).toBe("F6");
    } finally {
      cleanup();
      Close();
      vi.useRealTimers();
    }
  },
);

it.each([false, true])(
  "transfers a reference drag across a frozen corner in native order rtl=%s",
  /** Checks the active window on each tracking sample. @param rtl - Mirrored worksheet. @returns Nothing. */
  (rtl) => {
    vi.useFakeTimers();
    const { controller, grid, frame, point, Close } = setup();
    try {
      act(
        /** Locks the first three rows and columns around B2. @returns Nothing. */
        () => {
          controller.shell.GetDocument().SetLayoutRTL(0, rtl);
          controller.Select(3, 3);
          frame.GetDispatcher().Execute(".uno:FreezePanes");
          controller.Select(5, 5);
        },
      );
      const editor = screen.getByRole("textbox", { name: "Input line" });
      fireEvent.focus(editor);
      const from = point(1, 1, 0.96);
      const outside = point(4, 4);
      fireEvent.pointerDown(grid, { ...from, button: 0 });
      expect(controller.viewData.GetActivePart()).toBe(0);
      fireEvent.pointerMove(window, outside);
      expect(controller.viewData.GetActivePart()).toBe(2);
      expect(editor).toHaveValue("=SUM($A$1:E5)+C3");
      act(
        /** Replays the stationary pointer in the newly active pane. @returns Nothing. */
        () => vi.advanceTimersByTime(10),
      );
      expect(controller.viewData.GetActivePart()).toBe(3);
      fireEvent.pointerUp(window, outside);
      expect(editor).toHaveValue("=SUM($A$1:E5)+C3");
      expect(controller.viewport.firstColumn).toBe(3);
      expect(controller.viewport.firstRow).toBe(3);
    } finally {
      cleanup();
      Close();
      vi.useRealTimers();
    }
  },
);

it.each([false, true])(
  "draws only visible spans at hidden reference boundaries columns=%s",
  /** Compares hidden endpoints and fully collapsed marks before and after a drag. @param columns - Hide columns instead of rows. @returns Nothing. */
  (columns) => {
    const { controller, grid, point, Close } = setup();
    try {
      act(
        /** Hides the last cell of the first range and all of the second. @returns Nothing. */
        () => {
          const doc = controller.shell.GetDocument();
          if (columns) doc.SetColHidden(1, 2, 0, true);
          else doc.SetRowHidden(1, 2, 0, true);
          controller.Scroll(0, 0, 900, 520);
        },
      );
      const editor = screen.getByRole("textbox", { name: "Input line" });
      fireEvent.focus(editor);
      expect(tokens()).toEqual(["$A$1:B2", "C3"]);
      expect.soft(document.querySelector("[data-calc-range-finder='1']")).toBeNull();
      expect.soft(document.querySelectorAll("[data-calc-range-finder='0'] span")).toHaveLength(4);
      const from = point(0, 0, 0.02);
      const to = point(3, 3);
      fireEvent.pointerDown(grid, { ...from, button: 0 });
      fireEvent.pointerMove(window, to);
      fireEvent.pointerUp(window, to);
      expect(editor).toHaveValue("=SUM($B$2:D4)+C3");
      expect(document.querySelectorAll("[data-calc-range-finder='0'] span")).toHaveLength(4);
      expect(document.querySelector("[data-calc-range-finder='1']")).toBeNull();
    } finally {
      cleanup();
      Close();
    }
  },
);

it("retains range finder capture on a repeated corner press", /** Uses a second press on the merged grip before crossing the anchor. @returns Nothing. */ () => {
  const { controller, grid, point, Close } = setup();
  try {
    act(
      /** Sets the merge under the last reference. @returns Nothing. */ () => {
        controller.shell.GetDocument().FetchTable(0)?.SetMergedCells(2, 2, 3, 3);
        controller.Scroll(0, 0, 900, 520);
      },
    );
    const editor = screen.getByRole("textbox", { name: "Input line" });
    fireEvent.focus(editor);
    const grip = point(3, 3, 0.96);
    fireEvent.pointerDown(grid, { ...grip, button: 0, detail: 2 });
    fireEvent.pointerMove(window, point(4, 4));
    expect(editor).toHaveValue("=SUM($A$1:B2)+C3:E5");
    fireEvent.pointerUp(window, point(1, 1));
    expect(editor).toHaveValue("=SUM($A$1:B2)+B2:C3");
    expect(controller.Address()).toBe("F6");
  } finally {
    cleanup();
    Close();
  }
});
