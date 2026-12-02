/** @fileoverview Native Calc Unicode notation editing on both input surfaces. */
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import * as FieldType from "../../../offapi/com/sun/star/text/textfield/Type";
import { ScInputMode } from "../../inc/global";
import { createCalcSession } from "../composition/calc-module";
import { cellPresentation } from "../editor/cell-input";
import { CalcWorkbench } from "./calc-workbench";
import { readSelection, setCellInputSelection } from "./cell-input-selection";

const command = ".uno:UnicodeNotationToggle";
let session: ReturnType<typeof createCalcSession> | undefined;

afterEach(
  /** Disposes browser and native test resources. @returns Nothing. */ () => {
    cleanup();
    session?.Close();
    session = undefined;
    vi.restoreAllMocks();
  },
);

/** Creates the native Calc frame with an optional mounted workbench. @param browser - Whether to mount Calc. @returns The session. */
function mount(browser = false) {
  session = createCalcSession();
  if (browser) render(<CalcWorkbench {...session} />);
  return session;
}

it("converts at the in-cell caret and selects the result so the next key toggles it back", /** Checks original Linux and Windows shortcut, untouched surrounding text, and active shell state. @returns Nothing. */ () => {
  vi.spyOn(navigator, "platform", "get").mockReturnValue("Linux x86_64");
  const { controller, frame } = mount(true);
  const dispatch = frame.GetDispatcher();
  expect(dispatch.QueryState(command).enabled).toBe(false);
  const grid = screen.getByRole("grid", { name: "Spreadsheet" });
  expect(fireEvent.keyDown(grid, { key: "x", code: "KeyX", altKey: true })).toBe(true);
  expect(controller.mode).toBe(ScInputMode.SC_INPUT_NONE);
  act(
    /** Starts in-cell editing. @returns Nothing. */ () => {
      controller.StartInput(ScInputMode.SC_INPUT_TABLE, "left U+1f600 right");
    },
  );
  expect(dispatch.QueryState(command).enabled).toBe(true);
  const input = screen.getByRole("textbox", { name: "Edit cell A1" });
  setCellInputSelection(input, [12, 12]);
  fireEvent.keyDown(input, { key: "x", code: "KeyX", altKey: true });
  const editor = screen.getByRole("textbox", { name: "Edit cell A1" });
  expect(editor.textContent).toBe("left 😀 right");
  expect(readSelection(editor)).toEqual([5, 7]);
  fireEvent.keyDown(editor, { key: "x", code: "KeyX", altKey: true });
  expect(editor.textContent).toBe("left U+1f600 right");
  expect(readSelection(editor)).toEqual([5, 12]);
});

it("uses Command+Option+X in the input line and round-trips the saved change through document undo", /** Checks macOS modifiers, option glyph, native commit, and document history. @returns Nothing. */ () => {
  vi.spyOn(navigator, "platform", "get").mockReturnValue("MacIntel");
  const { controller } = mount(true);
  act(
    /** Saves an initial value then opens the input line. @returns Nothing. */ () => {
      controller.StartInput(ScInputMode.SC_INPUT_TOP, "left U+002b right");
      expect(controller.Commit()).toBe(true);
      controller.StartInput(ScInputMode.SC_INPUT_TOP);
    },
  );
  const input = screen.getByRole<HTMLInputElement>("textbox", { name: "Input line" });
  input.focus();
  input.setSelectionRange(5, 11);
  fireEvent.keyDown(input, { key: "≈", code: "KeyX", altKey: true });
  expect(input.value).toBe("left U+002b right");
  fireEvent.keyDown(input, { key: "≈", code: "KeyX", altKey: true, metaKey: true });
  expect(input.value).toBe("left + right");
  expect(readSelection(input)).toEqual([5, 6]);
  const doc = controller.shell.GetDocument();
  const position = controller.Position();
  act(
    /** Writes the converted value. @returns Nothing. */ () => {
      expect(controller.Commit()).toBe(true);
    },
  );
  expect(cellPresentation(doc, position).text).toBe("left + right");
  act(
    /** Undoes the cell edit as a single document action. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
    },
  );
  expect(cellPresentation(doc, position).text).toBe("left U+002b right");
});

it("keeps a native adjacent sheet field when toggling a separate selection", /** Drives the UNO command over an actual native EditEngine field and commits the draft. @returns Nothing. */ () => {
  const { controller, frame } = mount();
  const dispatch = frame.GetDispatcher();
  controller.StartInput(ScInputMode.SC_INPUT_TABLE, " U+0041");
  controller.SetInputSelection(0, 0);
  dispatch.Execute(".uno:InsertFieldSheet");
  const input = controller.Input();
  controller.SetInputSelection(input.length - 6, input.length);
  dispatch.Execute(command);
  expect(controller.Input()).toBe(input.slice(0, -6) + "A");
  expect(controller.inputSelection).toEqual([input.length - 6, input.length - 5]);
  expect(controller.Commit()).toBe(true);
  const doc = controller.shell.GetDocument();
  expect(
    doc.GetRefCellValue(controller.Position()).getEditText()?.GetFieldData(0, 0, FieldType.TABLE),
  ).toBeTruthy();
});

it("retains the pinned paragraph-relative scan and handles an empty draft or split surrogate", /** Reproduces the upstream multi-paragraph caret rule and verifies safe UTF-16 selection. @returns Nothing. */ () => {
  const { controller, frame } = mount();
  const dispatch = frame.GetDispatcher();
  controller.StartInput(ScInputMode.SC_INPUT_TABLE, "");
  dispatch.Execute(command);
  expect(controller.Input()).toBe("");
  controller.ChangeInput("😀", [1, 1]);
  dispatch.Execute(command);
  expect(controller.Input()).toBe("U+1f600");
  expect(controller.inputSelection).toEqual([0, 7]);
  controller.ChangeInput("U+0041\nsecond");
  dispatch.Execute(command);
  expect(controller.Input()).toBe("U+0041\nA");
  expect(controller.inputSelection).toEqual([7, 8]);
});
