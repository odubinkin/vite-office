/** @fileoverview Mounted Formula Bar AutoSum menu over actual Calc view and formula owners. */
import { afterEach, expect, it } from "vitest";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";
import { ScAddress, ScRange } from "../../inc/address";
import { FormulaError } from "../../../formula/inc/errorcodes";
import { text } from "../../../i18nlangtag/source/isolang/isolang.tables";

afterEach(cleanup);

it("uses the source menu order and executes all aggregate choices through native selected-range AutoSum", /** Runs real formulas for every original input-window menu entry. @returns Nothing. */ () => {
  const session = createCalcSession();
  const { controller } = session;
  const doc = controller.shell.GetDocument();
  const choices = [
    ["Sum", "SUM", 8],
    ["Average", "AVERAGE", 4],
    ["Min", "MIN", 2],
    ["Max", "MAX", 6],
    ["Count", "COUNT", 2],
    ["CountA", "COUNTA", 2],
    ["Product", "PRODUCT", 12],
    ["Stdev", "STDEV", Math.sqrt(8)],
    ["StdevP", "STDEVP", 2],
    ["Var", "VAR", 8],
    ["VarP", "VARP", 4],
  ] as const;
  doc.SetValue(new ScAddress(0, 0, 0), 2);
  doc.SetValue(new ScAddress(0, 1, 0), 6);
  render(<CalcWorkbench {...session} />);
  const trigger = screen.getByRole("button", { name: "Select AutoSum function" });
  const grid = screen.getByRole("grid");
  fireEvent.click(trigger);
  expect(
    within(screen.getByRole("menu", { name: "AutoSum" }))
      .getAllByRole("menuitem")
      .map(
        /** Reads the displayed native menu caption. @param item - Menu entry. @returns Caption. */ (
          item,
        ) => item.textContent,
      ),
  ).toEqual(
    choices.map(
      /** Reads the expected original caption. @param choice - Menu entry and result. @returns Caption. */ ([
        label,
      ]) => label,
    ),
  );
  fireEvent.keyDown(screen.getByRole("menu", { name: "AutoSum" }), { key: "Escape" });
  expect(trigger).toHaveFocus();
  expect(screen.queryByRole("menu", { name: "AutoSum" })).toBeNull();
  const destination = new ScAddress(0, 2, 0);
  for (const [label, name, expected] of choices) {
    act(
      /** Restores the same selected range and removes the prior result. @returns Nothing. */ () => {
        doc.SetEmptyCell(destination);
        controller.viewData.GetMarkData().SetMarkArea(new ScRange(0, 0, 0, 0, 1, 0));
      },
    );
    fireEvent.click(trigger);
    const menu = screen.getByRole("menu", { name: "AutoSum" });
    fireEvent.click(within(menu).getByRole("menuitem", { name: label }));
    expect(doc.GetErrCode(destination), label).toBe(FormulaError.NONE);
    expect(doc.GetValue(destination), label).toBeCloseTo(expected);
    const formula = doc.GetFormulaCell(destination);
    expect(formula && text(formula.GetFormula(doc.GetGrammar())), label).toBe(`=${name}(A1:A2)`);
    expect(grid).toHaveFocus();
  }
  cleanup();
  session.Close();
}, 60_000);

it("opens a filtered SUBTOTAL draft through keyboard navigation and focuses its range selection", /** Uses actual filtered rows and top-mode input caret. @returns Nothing. */ () => {
  const session = createCalcSession();
  const { controller } = session;
  const doc = controller.shell.GetDocument();
  doc.SetValue(new ScAddress(0, 0, 0), 2);
  doc.SetValue(new ScAddress(0, 1, 0), 9);
  doc.SetValue(new ScAddress(0, 2, 0), 6);
  doc.SetRowFiltered(1, 1, 0, true);
  controller.viewData.SetCurY(3);
  render(<CalcWorkbench {...session} />);
  fireEvent.click(screen.getByRole("button", { name: "Select AutoSum function" }));
  fireEvent.keyDown(screen.getByRole("menu", { name: "AutoSum" }), { key: "ArrowDown" });
  fireEvent.keyDown(screen.getByRole("menuitem", { name: "Sum" }), { key: "ArrowDown" });
  const average = screen.getByRole("menuitem", { name: "Average" });
  expect(average).toHaveFocus();
  fireEvent.keyDown(average, { key: "Enter" });
  const line = screen.getByRole<HTMLInputElement>("textbox", { name: "Input line" });
  expect(line).toHaveFocus();
  expect(line).toHaveValue("=SUBTOTAL(1;A1:A3)");
  expect(line.value.slice(line.selectionStart ?? 0, line.selectionEnd ?? 0)).toBe("A1:A3");
  expect(screen.queryByRole("button", { name: "Select AutoSum function" })).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Accept input" }));
  expect(doc.GetValue(new ScAddress(0, 3, 0))).toBe(4);
  act(
    /** Restores the unfilled formula destination. @returns Nothing. */ () => {
      doc.SetEmptyCell(new ScAddress(0, 3, 0));
      controller.ChangeAddress("A4");
      expect(controller.GoToAddress()).toBe(true);
    },
  );
  fireEvent.click(screen.getByRole("button", { name: "Select AutoSum function" }));
  fireEvent.click(screen.getByRole("menuitem", { name: "Var" }));
  expect(line).toHaveValue("=SUBTOTAL(10;A1:A3)");
  expect(line.value.slice(line.selectionStart ?? 0, line.selectionEnd ?? 0)).toBe(";A1:A3");
  fireEvent.click(screen.getByRole("button", { name: "Accept input" }));
  expect(doc.GetValue(new ScAddress(0, 3, 0))).toBe(8);
  cleanup();
  session.Close();
});
