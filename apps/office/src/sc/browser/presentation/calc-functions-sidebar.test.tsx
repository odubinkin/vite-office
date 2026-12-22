/** @fileoverview Original Calc Functions sidebar and function-template insertion in the mounted worksheet. */
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { OpCode } from "../../../formula/inc/opcode";
import { ScAddress } from "../../inc/address";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

const profile = "org.openoffice.Office.Calc/Input/";
let session: ReturnType<typeof createCalcSession> | undefined;
afterEach(
  /** Releases the Calc session and per-test application options. @returns Nothing. */
  () => {
    cleanup();
    session?.Close();
    session = undefined;
    for (const key of ["AutoInput", "LastFunctions", "FavouriteFunctions"])
      localStorage.removeItem(profile + key);
  },
);

/** Mounts the source Calc frame and model. @returns Canonical mounted session. */
function mount() {
  session = createCalcSession();
  render(<CalcWorkbench {...session} />);
  return session;
}

/** Returns the original Functions panel while it is active. @returns Sidebar region. */
function functions() {
  return within(screen.getByRole("complementary", { name: "Calc Functions sidebar" }));
}

/** Dispatches the View menu command for Functions. @returns Nothing. */
function showFromView(): void {
  fireEvent.click(screen.getByRole("menuitem", { name: "View" }));
  fireEvent.click(screen.getByRole("menuitemcheckbox", { name: "Function List" }));
}

/** Reads the controlled browser editor. @param name - Input line or actual inline editor. @returns Text control. */
function editor(name: string): HTMLInputElement {
  return screen.getByRole<HTMLInputElement>("textbox", { name });
}

it("shows the Functions deck from View and retains the existing Sidebar rail", /** Exercises source menu and rail state through the active frame. @returns Nothing. */ () => {
  const { frame } = mount();
  expect(frame.GetDispatcher().QueryState(".uno:FunctionBox").checked).toBe(false);
  fireEvent.click(screen.getByRole("menuitem", { name: "View" }));
  fireEvent.click(screen.getByRole("menuitemcheckbox", { name: "Sidebar" }));
  showFromView();
  const panel = functions();
  expect(frame.GetDispatcher().QueryState(".uno:Sidebar").checked).toBe(true);
  expect(frame.GetDispatcher().QueryState(".uno:FunctionBox").checked).toBe(true);
  const search = panel.getByRole("textbox", { name: "Search all functions" });
  expect(search).toHaveFocus();
  expect(panel.getByRole("combobox", { name: "Category" })).toHaveValue("0");
  expect(panel.getByText("Returns the sum of all arguments.", { exact: false })).toBeVisible();

  fireEvent.change(search, { target: { value: "SQRT" } });
  expect(panel.getByRole("combobox", { name: "Category" })).toHaveValue("2");
  const sidebarRail = panel.getByRole("toolbar", { name: "Sidebar deck selection" });
  fireEvent.click(within(sidebarRail).getByRole("button", { name: "Properties" }));
  expect(frame.GetDispatcher().QueryState(".uno:FunctionBox").checked).toBe(false);
  fireEvent.click(screen.getByRole("button", { name: "Functions" }));
  expect(functions().getByRole("textbox", { name: "Search all functions" })).toHaveValue("SQRT");
  fireEvent.keyDown(search, { key: "Escape" });
  expect(search).toHaveValue("");
  fireEvent.keyDown(search, { key: "Escape" });
  expect(screen.getByRole("grid")).toHaveFocus();
});

it("clears the filter only when switching to Favorites or Last Used", /** Verifies the native SelComboHdl and ModifyHdl transitions. @returns Nothing. */ () => {
  mount();
  showFromView();
  const panel = functions();
  const category = panel.getByRole("combobox", { name: "Category" });
  const search = panel.getByRole("textbox", { name: "Search all functions" });
  for (const value of ["1", "0"]) {
    fireEvent.change(search, { target: { value: "SQRT" } });
    expect(category).toHaveValue("2");
    fireEvent.change(category, { target: { value: "9" } });
    expect(search).toHaveValue("SQRT");
    fireEvent.change(category, { target: { value } });
    expect(search).toHaveValue("");
  }
});

it("inserts native fixed and variadic placeholders and commits only after entering arguments", /** Uses the source slot, range selection and original worksheet draft. @returns Nothing. */ () => {
  const { controller } = mount();
  const document = controller.shell.GetDocument();
  fireEvent.click(screen.getByRole("button", { name: "Functions" }));
  const panel = functions();
  fireEvent.click(panel.getByRole("button", { name: "Insert Function into calculation sheet" }));
  const input = editor("Edit cell A1");
  expect(input).toHaveValue("=SUM(Number)");
  expect(input.selectionStart).toBe(5);
  expect(input.selectionEnd).toBe(11);
  expect(document.GetFormulaCell(new ScAddress())).toBeNull();
  fireEvent.input(input, {
    inputType: "insertText",
    target: { value: "=SUM(5)", selectionStart: 6, selectionEnd: 6 },
  });
  fireEvent.keyDown(input, { key: ")" });
  expect(input.selectionStart).toBe(7);
  fireEvent.keyDown(input, { key: "Enter" });
  expect(document.GetValue(new ScAddress())).toBe(5);
  expect(localStorage.getItem(profile + "LastFunctions")?.split(" ")[0]).toBe(String(OpCode.ocSum));
});

it("uses favorite functions and preserves the formula-line selection for native insertion", /** Exercises current formula-line selection and a parameterless favorite. @returns Nothing. */ () => {
  localStorage.setItem(profile + "FavouriteFunctions", String(OpCode.ocPi));
  mount();
  fireEvent.click(screen.getByRole("button", { name: "Functions" }));
  const panel = functions();
  fireEvent.change(panel.getByRole("combobox", { name: "Category" }), { target: { value: "1" } });
  const input = editor("Input line");
  fireEvent.focus(input);
  fireEvent.change(input, { target: { value: "=1+X" } });
  input.setSelectionRange(3, 4);
  fireEvent.select(input);
  fireEvent.doubleClick(panel.getByText("PI", { exact: true }));
  expect(input).toHaveValue("=1+PI()");
  expect(input.selectionStart).toBe(7);
  expect(input.selectionEnd).toBe(7);
});

it("selects the first fixed argument even with AutoInput disabled", /** Exercises the independent native inserted-closing-parenthesis state. @returns Nothing. */ () => {
  localStorage.setItem(profile + "AutoInput", "false");
  localStorage.setItem(profile + "LastFunctions", String(OpCode.ocIf));
  const { controller } = mount();
  fireEvent.click(screen.getByRole("button", { name: "Functions" }));
  const panel = functions();
  fireEvent.click(panel.getByRole("button", { name: "Insert Function into calculation sheet" }));
  const input = editor("Edit cell A1");
  expect(input).toHaveValue("=IF(Test)");
  expect(input.value.slice(input.selectionStart ?? 0, input.selectionEnd ?? 0)).toBe("Test");
  act(
    /** Enters a complete formula while keeping the native automatic close. @returns Nothing. */
    () => controller.ChangeInput("=IF(1;2;3)", [9, 9], true),
  );
  fireEvent.keyDown(input, { key: ")" });
  expect(input.selectionStart).toBe(10);
});

it("replaces transient TYPE input when inserting a function into the worksheet", /** Preserves the ScModule edit-mode distinction for source slot insertion. @returns Nothing. */ () => {
  mount();
  fireEvent.keyDown(screen.getByRole("grid"), { key: "x" });
  expect(editor("Edit cell A1")).toHaveValue("x");
  fireEvent.click(screen.getByRole("button", { name: "Functions" }));
  fireEvent.click(
    functions().getByRole("button", { name: "Insert Function into calculation sheet" }),
  );
  expect(editor("Edit cell A1")).toHaveValue("=SUM(Number)");
});

it("navigates the tree model with End and search siblings with Up and Down", /** Checks collapsed ancestors and the search handler's parent-relative index. @returns Nothing. */ () => {
  mount();
  showFromView();
  const panel = functions();
  const search = panel.getByRole("textbox", { name: "Search all functions" });
  const tree = panel.getByRole("tree", { name: "Function list" });
  fireEvent.change(panel.getByRole("combobox", { name: "Category" }), { target: { value: "2" } });
  const first = tree.firstElementChild;
  const last = tree.lastElementChild;
  fireEvent.keyDown(tree, { key: "End" });
  expect(last).toHaveAttribute("aria-expanded", "true");
  expect(last?.querySelector("ul")?.lastElementChild).toHaveAttribute("aria-selected", "true");
  fireEvent.keyDown(tree, { key: "Home" });
  expect(first).toHaveAttribute("aria-selected", "true");
  fireEvent.keyDown(tree, { key: "+" });
  expect(first).toHaveAttribute("aria-expanded", "true");
  fireEvent.keyDown(tree, { key: "ArrowDown" });
  fireEvent.keyDown(tree, { key: "ArrowDown" });
  expect(first?.querySelector("ul")?.children[1]).toHaveAttribute("aria-selected", "true");
  fireEvent.keyDown(search, { key: "ArrowDown" });
  expect(tree.children[2]).toHaveAttribute("aria-selected", "true");
  fireEvent.keyDown(search, { key: "ArrowUp" });
  expect(tree.children[1]).toHaveAttribute("aria-selected", "true");
  fireEvent.keyDown(tree, { key: "*", ctrlKey: true });
  expect(tree.children[1]).toHaveAttribute("aria-expanded", "true");
  fireEvent.keyDown(tree, { key: "*", ctrlKey: true });
  expect(tree.children[1]).toHaveAttribute("aria-expanded", "false");
});
