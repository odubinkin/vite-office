/** @fileoverview Mounted formula-line and inline pointer reference entry over the production Calc owners. */
import { afterEach, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { createCalcSession, createCalcModuleFactory } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";
afterEach(/** Releases document and VCL tracking lifetime. @returns Nothing. */ () => cleanup());
it("retains the input line while clicking and dragging actual grid references", /** Actual React controls keep caret,draft and source cursor owners synchronized. @returns Nothing. */ () => {
  render(createCalcModuleFactory().createWorkspace());
  const grid = screen.getByRole("grid");
  fireEvent.pointerDown(screen.getByRole("gridcell", { name: /^D5(?:\s|$)/ }), { button: 0 });
  fireEvent.pointerUp(screen.getByRole("gridcell", { name: /^D5(?:\s|$)/ }));
  fireEvent.click(screen.getByRole("button", { name: "Formula" }));
  const line = screen.getByRole("textbox", { name: "Input line" }) as HTMLInputElement;
  fireEvent.change(line, { target: { value: "=SUM(" } });
  const first = screen.getByRole("gridcell", { name: /^A1(?:\s|$)/ }),
    last = screen.getByRole("gridcell", { name: /^B3(?:\s|$)/ });
  fireEvent.pointerDown(first, { button: 0, pointerId: 1 });
  fireEvent.pointerMove(last, { pointerId: 1, clientX: 100, clientY: 80 });
  fireEvent.pointerUp(last, { pointerId: 1, clientX: 100, clientY: 80 });
  expect(line).toHaveValue("=SUM(A1:B3");
  expect(line).toHaveFocus();
  expect([line.selectionStart, line.selectionEnd]).toEqual([5, 10]);
  expect(grid.querySelectorAll('[data-calc-reference="true"]').length).toBe(6);
  fireEvent.keyDown(line, { key: ")" });
  expect([line.selectionStart, line.selectionEnd]).toEqual([10, 10]);
  fireEvent.change(line, { target: { value: "=SUM(A1:B3)" } });
  fireEvent.click(screen.getByRole("button", { name: "Accept input" }));
  expect(screen.getByRole("gridcell", { name: /^D5(?:\s|$)/ })).toHaveTextContent("0");
});
it("points whole columns and replaces inline references without leaving the edited cell", /** Full-axis reference formatting uses native OOO endpoint notation. @returns Nothing. */ () => {
  render(createCalcModuleFactory().createWorkspace());
  const grid = screen.getByRole("grid");
  fireEvent.keyDown(grid, { key: "=" });
  const editor = screen.getByRole("textbox", { name: "Edit cell A1" });
  fireEvent.pointerDown(screen.getByRole("gridcell", { name: /^B2(?:\s|$)/ }), {
    button: 0,
    pointerId: 2,
  });
  fireEvent.pointerUp(screen.getByRole("gridcell", { name: /^B2(?:\s|$)/ }), { pointerId: 2 });
  expect(editor).toHaveValue("=B2");
  fireEvent.click(screen.getByRole("button", { name: "Column C" }));
  expect(editor).toHaveValue("=C1:C1048576");
  fireEvent.keyDown(editor, { key: "Escape" });
  expect(screen.queryByRole("textbox", { name: "Edit cell A1" })).toBe(null);
});

it.each([false, true])(
  "paints the entire merged reference outline during arrow travel rtl=%s",
  /** Verifies the single-cell reference and a reversed Shift range. @param rtl - Mirrored grid. @returns Nothing. */
  (rtl) => {
    const session = createCalcSession();
    const c = session.controller;
    try {
      const doc = c.shell.GetDocument();
      doc.SetLayoutRTL(0, rtl);
      doc.FetchTable(0)?.SetMergedCells(3, 3, 4, 4);
      c.Select(2, 3);
      render(<CalcWorkbench {...session} />);
      const grid = screen.getByRole("grid");
      fireEvent.keyDown(grid, { key: "=" });
      const editor = screen.getByRole("textbox", { name: "Edit cell C4" });
      fireEvent.keyDown(editor, { key: rtl ? "ArrowLeft" : "ArrowRight" });
      expect(editor).toHaveValue("=D4");
      const cell = screen.getByRole("gridcell", { name: /^D4(?:\s|$)/ });
      const selector = '[data-calc-reference="true"]';
      const outline = cell.querySelector<HTMLElement>(selector);
      expect(outline?.style.borderTopWidth).toBe("2px");
      expect(outline?.style.borderLeftWidth).toBe("2px");
      expect(outline?.style.borderRightWidth).toBe("2px");
      expect(outline?.style.borderBottomWidth).toBe("2px");
      expect(c.ReferenceRange()?.aEnd.GetVars()).toEqual([3, 3, 0]);
      fireEvent.keyDown(editor, { key: rtl ? "ArrowRight" : "ArrowLeft", shiftKey: true });
      expect(editor).toHaveValue("=C4:E5");
      expect(grid.querySelectorAll(selector)).toHaveLength(3);
      const bottom = screen
        .getByRole("gridcell", { name: /^C5(?:\s|$)/ })
        .querySelector<HTMLElement>(selector);
      expect(bottom?.style.borderBottomWidth).toBe("2px");
      expect(
        cell.querySelector<HTMLElement>(selector)?.style[
          rtl ? "borderLeftWidth" : "borderRightWidth"
        ],
      ).toBe("2px");
      expect(c.viewData.GetRefEndX()).toBe(2);
      expect(c.viewData.GetRefEndY()).toBe(3);
      expect(c.Address()).toBe("C4");
    } finally {
      session.Close();
    }
  },
);

it.each([false, true])(
  "outlines whole axes past hidden leading cells rtl=%s",
  /** Checks visible edges without trimming the formula. @param rtl - Mirrored grid. @returns Nothing. */
  (rtl) => {
    const session = createCalcSession();
    const c = session.controller;
    try {
      const doc = c.shell.GetDocument();
      doc.SetLayoutRTL(0, rtl);
      doc.SetRowHidden(0, 1, 0, true);
      doc.SetColHidden(0, 1, 0, true);
      c.Select(4, 4);
      render(<CalcWorkbench {...session} />);
      fireEvent.keyDown(screen.getByRole("grid"), { key: "=" });
      const editor = screen.getByRole("textbox", { name: "Edit cell E5" });
      const cell = screen.getByRole("gridcell", { name: /^C3(?:\s|$)/ });
      const selector = '[data-calc-reference="true"]';
      fireEvent.click(screen.getByRole("button", { name: "Column C" }));
      expect(editor).toHaveValue("=C1:C1048576");
      expect.soft(cell.querySelector<HTMLElement>(selector)?.style.borderTopWidth).toBe("2px");
      fireEvent.click(screen.getByRole("button", { name: "Row 3" }));
      expect(editor).toHaveValue("=A3:XFD3");
      expect(
        cell.querySelector<HTMLElement>(selector)?.style[
          rtl ? "borderRightWidth" : "borderLeftWidth"
        ],
      ).toBe("2px");
    } finally {
      session.Close();
    }
  },
);

it.each([false, true])(
  "clips whole-column references inside a merge rtl=%s",
  /** Checks the anchor and covered column against the same visible width. @param rtl - Mirrored grid. @returns Nothing. */
  (rtl) => {
    const session = createCalcSession();
    const c = session.controller;
    try {
      const doc = c.shell.GetDocument();
      doc.SetLayoutRTL(0, rtl);
      doc.FetchTable(0)?.SetMergedCells(2, 2, 3, 3);
      c.Select(0, 0);
      render(<CalcWorkbench {...session} />);
      fireEvent.keyDown(screen.getByRole("grid"), { key: "=" });
      const merged = screen.getByRole("gridcell", { name: /^C3\b/ });
      for (const [column, side] of [
        ["C", rtl ? "left" : "right"],
        ["D", rtl ? "right" : "left"],
      ] as const) {
        fireEvent.click(screen.getByRole("button", { name: "Column " + column }));
        const outline = merged.querySelector<HTMLElement>('[data-calc-reference="true"]');
        expect(parseFloat(outline?.style[side] ?? "")).toBeGreaterThan(0);
        expect(outline?.style[side === "left" ? "right" : "left"]).toBe("");
        expect(outline?.style.borderLeftWidth).toBe("2px");
        expect(outline?.style.borderRightWidth).toBe("2px");
      }
    } finally {
      session.Close();
    }
  },
);
