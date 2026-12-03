/** @fileoverview Original formula AutoInput and argument quick help through both mounted edit views. */
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { FormulaGrammar } from "../../../formula/inc/grammar";
import { OpCode } from "../../../formula/inc/opcode";
import { unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange, ScRangePair } from "../../inc/address";
import { ScInputMode } from "../../inc/global";
import { ScDBData } from "../../source/core/tool/dbdata";
import { ScRangeData } from "../../source/core/tool/rangenam";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

const preferences = "org.openoffice.Office.Calc/Input/";
let active: ReturnType<typeof createCalcSession> | undefined;
afterEach(
  /** Releases the mounted editing session and application preferences. @returns Nothing. */ () => {
    cleanup();
    active?.Close();
    active = undefined;
    localStorage.removeItem(preferences + "LastFunctions");
    localStorage.removeItem(preferences + "AutoInput");
  },
);

/** Mounts both actual native edit surfaces. @returns Calc session and workbook. */
function mount() {
  const session = (active = createCalcSession());
  render(<CalcWorkbench {...session} />);
  return { ...session, doc: session.controller.shell.GetDocument() };
}

/** Retrieves a rendered edit control. @param name - Accessible control name. @returns Input view. */
function textbox(name: string): HTMLInputElement {
  return screen.getByRole<HTMLInputElement>("textbox", { name });
}

/** Enters the active formula bar. @returns Active input control. */
function startTop(): HTMLInputElement {
  const input = textbox("Input line");
  fireEvent.focus(input);
  return input;
}

/** Dispatches actual browser input with its UTF-16 edit selection. @param input - Active edit view. @param value - Draft. @param caret - Actual cursor. @param inputType - Browser editing action. @returns Nothing. */
function type(
  input: HTMLInputElement,
  value: string,
  caret = value.length,
  inputType = "insertText",
): void {
  fireEvent.input(input, {
    inputType,
    target: { value, selectionStart: caret, selectionEnd: caret },
  });
}

it("ports tdf142031 and completes an accented range name from the formula bar", /** Follows the native accented range test through Add Name and both Enter keys. @returns Nothing. */ () => {
  const { doc, controller } = mount();
  fireEvent.click(screen.getByRole("menuitem", { name: "Sheet" }));
  fireEvent.click(screen.getByRole("menuitem", { name: "Named Ranges and Expressions" }));
  fireEvent.click(screen.getByRole("menuitem", { name: /^Define Name/ }));
  const dialog = screen.getByRole("dialog", { name: "Define Name" });
  fireEvent.change(within(dialog).getByRole("textbox", { name: "Name" }), {
    target: { value: "crédit" },
  });
  fireEvent.click(within(dialog).getByRole("button", { name: "Add" }));
  expect(textbox("Name Box")).toHaveValue("crédit");
  act(
    /** Selects the original B1 target. @returns Nothing. */ () => {
      controller.Select(1, 0);
    },
  );
  const input = startTop();
  type(input, "=cré");
  expect(screen.getByRole("tooltip")).toHaveTextContent("[crédit]");
  fireEvent.keyDown(input, { key: "Enter" });
  expect(input).toHaveValue("=crédit");
  expect(doc.GetFormulaCell(new ScAddress(1, 0))).toBeNull();
  fireEvent.keyDown(input, { key: "Enter" });
  expect(doc.GetValue(new ScAddress(1, 0))).toBe(0);
});

it("cycles native candidates and accepts a function in the actual worksheet edit", /** Covers native completion, current argument help, auto-closing and final commit. @returns Nothing. */ () => {
  const { controller, doc } = mount();
  fireEvent.keyDown(screen.getByRole("grid"), { key: "=" });
  const input = textbox("Edit cell A1");
  type(input, "=su");
  expect(screen.getByRole("tooltip")).toHaveTextContent("[SUM], SUBTOTAL, SUMSQ");
  fireEvent.keyDown(input, { key: "Tab", ctrlKey: true });
  expect(screen.getByRole("tooltip")).toHaveTextContent("[SUBTOTAL]");
  fireEvent.keyDown(input, { key: "Tab", ctrlKey: true, shiftKey: true });
  expect(screen.getByRole("tooltip")).toHaveTextContent("[SUM]");
  fireEvent.keyDown(input, { key: "Enter" });
  expect(input).toHaveValue("=SUM()");
  expect(input.selectionStart).toBe(5);
  expect(screen.getByRole("tooltip")).toHaveTextContent("SUM( ►Number 1; Number 2; ...");
  expect(doc.GetFormulaCell(new ScAddress())).toBeNull();
  type(input, "=SUM(2;3)", 8);
  expect(screen.getByRole("tooltip")).toHaveTextContent("►Number 2");
  expect(fireEvent.keyDown(input, { key: ")", shiftKey: true })).toBe(false);
  expect(controller.inputSelection).toEqual([9, 9]);
  expect(input).toHaveValue("=SUM(2;3)");
  expect(input.selectionStart).toBe(9);
  fireEvent.keyDown(input, { key: "Enter" });
  expect(controller.mode).toBe(ScInputMode.SC_INPUT_NONE);
  expect(doc.GetValue(new ScAddress())).toBe(5);
});

it("refreshes argument help, respects quoted and partial words and dismisses the tip with Escape", /** Covers nested scopes, separators in strings, mid-word exclusion and the native Backspace path. @returns Nothing. */ () => {
  const { controller } = mount();
  const input = startTop();
  type(input, '=IF(1;SUM("su;";2);3', 16);
  expect(screen.getByRole("tooltip")).toHaveTextContent("SUM(");
  type(input, '=IF(1;"su', 9);
  expect(screen.getByRole("tooltip")).toHaveTextContent("►Then value");
  expect(screen.getByRole("tooltip")).not.toHaveTextContent("[SUM]");
  type(input, "=SUM", 2);
  expect(screen.queryByRole("tooltip")).toBeNull();
  type(input, "=su", 3, "deleteContentBackward");
  expect(screen.getByRole("tooltip")).toHaveTextContent("[SUM]");
  fireEvent.keyDown(input, { key: "Escape" });
  expect(screen.queryByRole("tooltip")).toBeNull();
  expect(controller.mode).toBe(ScInputMode.SC_INPUT_TOP);
  fireEvent.keyDown(input, { key: "Escape" });
  expect(controller.mode).toBe(ScInputMode.SC_INPUT_NONE);
});

it("collects native database and label entries and preserves sheet-local name scope", /** Verifies the pinned document candidate categories and the CALC-994 omission. @returns Nothing. */ () => {
  const { controller, doc } = mount();
  const range = new ScRange(0, 1, 0, 0, 4, 0);
  const local = new ScRangeData(doc, "JulyLocal", new ScAddress());
  local.CompileRangeData("$A$2", FormulaGrammar.Grammar.GRAM_NATIVE);
  expect(doc.GetRangeName(0)?.insert(local)).toBe(true);
  expect(doc.GetDBCollection().getNamedDBs().insert(new ScDBData("JulyDatabase", range))).toBe(
    true,
  );
  const header = new ScRange(0, 1, 0);
  doc.GetColNameRanges().Append(new ScRangePair(header, new ScRange(0, 2, 0, 0, 4, 0)));
  const label = unicode("JulyHeader");
  try {
    doc.SetTextCell(header.aStart, label);
  } finally {
    label.dispose();
  }
  const input = startTop();
  type(input, "=July");
  expect(screen.getByRole("tooltip")).toHaveTextContent("[JulyDatabase], JulyHeader");
  expect(screen.getByRole("tooltip")).not.toHaveTextContent("JulyLocal");
  fireEvent.keyDown(input, { key: "Tab", ctrlKey: true });
  fireEvent.keyDown(input, { key: "Enter" });
  expect(controller.Input()).toBe("=JulyHeader");
});

it("applies the original recent function priority and completes over existing parentheses", /** Checks app-scope priority and native grammar spellings through a real edit. @returns Nothing. */ () => {
  localStorage.setItem(preferences + "LastFunctions", String(OpCode.ocSumSQ));
  const { doc } = mount();
  const input = startTop();
  type(input, "=su");
  expect(screen.getByRole("tooltip")).toHaveTextContent("[SUMSQ], SUBTOTAL, SUM");
  type(input, "=rand.n()", 7);
  expect(screen.getByRole("tooltip")).toHaveTextContent("[RAND.NV]");
  fireEvent.keyDown(input, { key: "Enter" });
  expect(input).toHaveValue("=RAND.NV()");
  fireEvent.keyDown(input, { key: "Enter" });
  expect(doc.GetFormulaCell(new ScAddress())?.GetCode().GetCodeError()).toBe(0);
});

it("honors the disabled native AutoInput configuration in both edit surfaces", /** Keeps completion and argument tips disabled through the application profile. @returns Nothing. */ () => {
  localStorage.setItem(preferences + "AutoInput", "false");
  mount();
  fireEvent.keyDown(screen.getByRole("grid"), { key: "=" });
  const input = textbox("Edit cell A1");
  type(input, "=su");
  expect(screen.queryByRole("tooltip")).toBeNull();
  const top = startTop();
  type(top, "=SUM(");
  expect(screen.queryByRole("tooltip")).toBeNull();
});
