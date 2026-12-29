/** @fileoverview Pinned Calc Function Wizard scenarios through the mounted Calc workbench. */
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { FormulaGrammar } from "../../../formula/inc/grammar";
import { ScMatrixMode } from "../../inc/formulacell";
import { ScAddress } from "../../inc/address";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

let active: ReturnType<typeof createCalcSession> | undefined;
const preference = "org.openoffice.Office.Calc/Input/";
afterEach(
  /** Releases the exact modeless workflow and application state. @returns Nothing. */ () => {
    cleanup();
    active?.Close();
    active = undefined;
    localStorage.removeItem(preference + "LastFunctions");
    localStorage.removeItem(preference + "FavouriteFunctions");
  },
);

/** Mounts the original Calc command frame. @returns Active worksheet and model. */
function mount() {
  const session = (active = createCalcSession());
  render(<CalcWorkbench {...session} />);
  return { ...session, document: session.controller.shell.GetDocument() };
}

/** Opens the original Calc function child from the toolbar. @returns Actual wizard. */
function openFunctionWizard() {
  fireEvent.click(screen.getByRole("button", { name: "Function Wizard" }));
  return within(screen.getByRole("dialog", { name: "Function Wizard" }));
}

it("ports function_wizard.py and tdf104487 for Array, Cancel and the remembered category", /** Checks the source shortcut, modeless worksheet visibility, array toggle and retained category. @returns Nothing. */ () => {
  const { document } = mount();
  fireEvent.keyDown(screen.getByRole("grid"), { key: "F2", ctrlKey: true });
  let dialog = within(screen.getByRole("dialog", { name: "Function Wizard" }));
  const array = dialog.getByRole("checkbox", { name: "Array" });
  expect(array).not.toBeChecked();
  fireEvent.click(array);
  expect(array).toBeChecked();
  fireEvent.change(dialog.getByRole("combobox", { name: "Category" }), { target: { value: "3" } });
  fireEvent.click(dialog.getByRole("button", { name: "Cancel" }));
  expect(screen.queryByRole("dialog", { name: "Function Wizard" })).toBeNull();
  expect(document.GetFormulaCell(new ScAddress())).toBeNull();
  dialog = openFunctionWizard();
  expect(dialog.getByRole("combobox", { name: "Category" })).toHaveValue("3");
  fireEvent.change(dialog.getByRole("combobox", { name: "Category" }), { target: { value: "2" } });
});

it("selects an actual function, calculates arguments, and writes the document only after OK", /** Checks the pinned Functions and Structure pages and writes the original committed expression. @returns The acceptance result. */ async () => {
  const { document } = mount();
  const dialog = openFunctionWizard();
  fireEvent.change(dialog.getByRole("combobox", { name: "Category" }), { target: { value: "2" } });
  fireEvent.change(dialog.getByRole("textbox", { name: "Search" }), { target: { value: "SUM" } });
  fireEvent.change(dialog.getByRole("listbox", { name: "Function" }), { target: { value: "SUM" } });
  expect(dialog.getByText("Returns the sum of all arguments.")).toBeVisible();
  fireEvent.click(dialog.getByRole("button", { name: "Favorite function" }));
  expect(dialog.getByRole("button", { name: "Favorite function" })).toBePressed();
  fireEvent.click(dialog.getByRole("button", { name: "Next >" }));
  expect(dialog.getByRole("textbox", { name: "Formula" })).toHaveValue("=SUM()");
  fireEvent.pointerDown(screen.getByRole("button", { name: "Row 2" }), { button: 0, pointerId: 1 });
  fireEvent.pointerUp(window, { pointerId: 1 });
  expect(dialog.getByRole("textbox", { name: "Number 1" })).toHaveValue("$A2:$XFD2");
  fireEvent.change(dialog.getByRole("textbox", { name: "Number 1" }), { target: { value: "3" } });
  fireEvent.change(dialog.getByRole("textbox", { name: "Number 2" }), { target: { value: "5" } });
  expect(dialog.getByRole("textbox", { name: "Function result" })).toHaveValue("8");
  expect(dialog.getByRole("textbox", { name: "Result" })).toHaveValue("8");
  fireEvent.click(dialog.getByRole("tab", { name: "Structure" }));
  expect(
    within(dialog.getByRole("tabpanel", { name: "Structure" })).getByRole("button", {
      name: "SUM",
    }),
  ).toBeVisible();
  expect(document.GetFormulaCell(new ScAddress())).toBeNull();
  fireEvent.click(dialog.getByRole("button", { name: "OK" }));
  await waitFor(
    /** Reads the accepted value from the real Calc document. @returns Nothing. */ () =>
      expect(document.GetValue(new ScAddress())).toBe(8),
  );
});

it("keeps an existing formula transactional and parses punctuation inside a quoted argument", /** Exercises the formula re-entry and Cancel path without injecting a secondary draft. @returns Nothing. */ () => {
  const { controller, document } = mount();
  act(
    /** Writes the initial committed formula to A1. @returns Nothing. */ () => {
      controller.EnterString('=IF(1;"a;b";"c")');
    },
  );
  const dialog = openFunctionWizard();
  expect(dialog.getByRole("textbox", { name: "Formula" })).toHaveValue('=IF(1;"a;b";"c")');
  expect(dialog.getByRole("textbox", { name: "Then value" })).toHaveValue('"a;b"');
  fireEvent.click(dialog.getByRole("tab", { name: "Structure" }));
  const tree = dialog.getByRole("tabpanel", { name: "Structure" });
  expect(within(tree).getByRole("button", { name: "IF" })).toBeVisible();
  expect(tree).not.toHaveTextContent('"a;b"');
  expect(tree).toHaveTextContent('"c"');
  fireEvent.change(dialog.getByRole("textbox", { name: "Then value" }), {
    target: { value: '"changed"' },
  });
  fireEvent.click(dialog.getByRole("button", { name: "Cancel" }));
  expect(document.GetFormulaCell(new ScAddress())).not.toBeNull();
  expect(screen.getByRole("textbox", { name: "Input line" })).toHaveValue('=IF(1;"a;b";"c")');
});

it("ports the tdf132173 direct formula edit with inline array separators", /** Keeps source array punctuation in the wizard and calculates FIND in the actual cell. @returns Completion. */ async () => {
  const { document } = mount();
  document.SetGrammar(FormulaGrammar.Grammar.GRAM_OOXML);
  const dialog = openFunctionWizard();
  const formula = dialog.getByRole("textbox", { name: "Formula" });
  const entered = 'FIND({"A";"B";"C"},"SAMPLE TEXT")';
  fireEvent.input(formula, { inputType: "insertText", target: { value: entered } });
  expect(formula).toHaveValue("=" + entered);
  fireEvent.click(dialog.getByRole("button", { name: "OK" }));
  await waitFor(
    /** Checks the real compiler and worksheet result. @returns Nothing. */ () =>
      expect(document.GetValue(new ScAddress())).toBe(2),
  );
});

it("ports the tdf37864 independent paste into the wizard expression", /** Preserves the leading equals in the original editable formula after pasting text. @returns Nothing. */ () => {
  mount();
  const dialog = openFunctionWizard();
  const formula = dialog.getByRole("textbox", { name: "Formula" });
  fireEvent.input(formula, { inputType: "insertFromPaste", target: { value: "test" } });
  expect(formula).toHaveValue("=test");
});

it("uses the formula wizard Array flag for a native matrix commit", /** Confirms that checking Array keeps the same transient result and commits native matrix state. @returns Completion. */ async () => {
  const { document } = mount();
  const dialog = openFunctionWizard();
  fireEvent.change(dialog.getByRole("textbox", { name: "Formula" }), {
    target: { value: "=SUM(1;2)" },
  });
  fireEvent.click(dialog.getByRole("checkbox", { name: "Array" }));
  expect(dialog.getByRole("textbox", { name: "Result" })).toHaveValue("3");
  fireEvent.click(dialog.getByRole("button", { name: "OK" }));
  await waitFor(
    /** Reads the accepted formula from the original Calc cell owner. @returns Nothing. */ () =>
      expect(document.GetFormulaCell(new ScAddress())?.GetMatrixFlag()).toBe(ScMatrixMode.Formula),
  );
});
