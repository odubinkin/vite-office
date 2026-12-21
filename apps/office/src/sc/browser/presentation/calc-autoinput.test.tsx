/** @fileoverview Native Calc AutoInput and the original column selection list through mounted views. */
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, assert, expect, it } from "vitest";
import { text, unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress } from "../../inc/address";
import type { ScDocument } from "../../inc/document";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

const preference = "org.openoffice.Office.Calc/Input/AutoInput";
let active: ReturnType<typeof createCalcSession> | undefined;
afterEach(
  /** Releases the workbench and its application preference after each case. @returns Nothing. */ () => {
    cleanup();
    active?.Close();
    active = undefined;
    localStorage.removeItem(preference);
  },
);

/** Mounts the complete Calc view. @returns Native session and workbook. */
function mount() {
  const session = createCalcSession();
  active = session;
  render(<CalcWorkbench {...session} />);
  return { ...session, doc: session.controller.shell.GetDocument() };
}

/** Installs source text in a workbook cell without changing the active browser draft. @param doc - Document owner. @param row - Source row. @param value - Stored label. @param col - Source column. @returns Nothing. */
function setText(doc: ScDocument, row: number, value: string, col = 0): void {
  const input = unicode(value);
  try {
    doc.SetTextCell(new ScAddress(col, row), input);
  } finally {
    input.dispose();
  }
}

/** Installs source rich text through the real Calc cell edit engine. @param doc - Document owner. @param row - Source row. @param value - Rich source label. @returns Nothing. */
function setRichText(doc: ScDocument, row: number, value: string): void {
  const engine = doc.GetEditEngine();
  const source = unicode(value);
  try {
    engine.SetTextCurrentDefaults(source);
    doc.SetEditText(new ScAddress(0, row), engine.CreateTextObject());
  } finally {
    source.dispose();
  }
}

/** Selects a position and starts native grid keyboard editing. @param address - A1 position. @param key - First character. @returns Actual inline editor. */
function start(address: string, key: string) {
  const box = screen.getByRole("textbox", { name: "Name Box" });
  fireEvent.change(box, { target: { value: address } });
  fireEvent.keyDown(box, { key: "Enter" });
  fireEvent.keyDown(screen.getByRole("grid"), { key });
  return screen.getByRole("textbox", { name: `Edit cell ${address}` }) as HTMLInputElement;
}

/** Emulates the browser's inserted-text event with its actual draft and caret. @param input - Browser editor. @param value - Draft after the insertion. @returns Nothing. */
function type(input: HTMLInputElement, value: string): void {
  fireEvent.input(input, {
    inputType: "insertText",
    data: value.at(-1),
    target: { value, selectionStart: value.length, selectionEnd: value.length },
  });
}

/** Reads the original stored string at a position. @param doc - Workbook. @param row - Cell row. @returns Plain text. */
function cellText(doc: ScDocument, row: number): string {
  return text(doc.GetSharedString(new ScAddress(0, row)).getString());
}

/** Opens the native Tools checkbox through the mounted menu. @returns Source menu item. */
function autoInputMenu(): HTMLElement {
  fireEvent.click(screen.getByRole("menuitem", { name: "Tools" }));
  return screen.getByRole("menuitemcheckbox", { name: "AutoInput" });
}

it("ports tdf144308 and persists AutoInput as an application preference", /** Tests checkbox admission and real keyboard input. @returns Nothing. */ () => {
  const { doc, frame, controller } = mount();
  setText(doc, 0, "ABC");
  expect(autoInputMenu()).toBeChecked();
  fireEvent.keyDown(screen.getByRole("menuitemcheckbox", { name: "AutoInput" }), { key: "Escape" });
  let editor = start("A2", "a");
  expect(editor).toHaveValue("aBC");
  expect(editor.selectionStart).toBe(1);
  expect(editor.selectionEnd).toBe(3);
  expect(editor.selectionDirection).toBe("backward");
  fireEvent.keyDown(editor, { key: "Enter" });
  expect(cellText(doc, 1)).toBe("ABC");

  const generation = controller.shell.GetContentGeneration();
  fireEvent.click(autoInputMenu());
  expect(frame.GetDispatcher().QueryState(".uno:AutoComplete").checked).toBe(false);
  expect(localStorage.getItem(preference)).toBe("false");
  expect(controller.shell.GetContentGeneration()).toBe(generation);
  editor = start("A3", "A");
  expect(editor).toHaveValue("A");
  fireEvent.keyDown(editor, { key: "Enter" });
  expect(cellText(doc, 2)).toBe("A");

  const later = createCalcSession();
  try {
    expect(later.frame.GetDispatcher().QueryState(".uno:AutoComplete").checked).toBe(false);
  } finally {
    later.Close();
  }
});

it("ports the native partial-prefix and exact-match input cases", /** Exercises common prefixes, forward and reverse travel, and the input line. @returns Nothing. */ () => {
  const { doc, controller } = mount();
  setText(doc, 1, "Simple");
  setText(doc, 2, "Simple");
  setText(doc, 3, "Sing");
  setText(doc, 4, "case");
  setText(doc, 5, "Time");
  setText(doc, 6, "Castle");
  let editor = start("A8", "S");
  expect(editor).toHaveValue("Si");
  fireEvent.keyDown(editor, { key: "Tab", ctrlKey: true });
  expect(editor).toHaveValue("Simple");
  fireEvent.keyDown(editor, { key: "Tab", ctrlKey: true });
  expect(editor).toHaveValue("Sing");
  fireEvent.keyDown(editor, { key: "Tab", ctrlKey: true, shiftKey: true });
  expect(editor).toHaveValue("Simple");
  fireEvent.keyDown(editor, { key: "Escape" });

  editor = start("A8", "S");
  type(editor, "Si");
  expect(editor).toHaveValue("Si");
  type(editor, "Sim");
  expect(editor).toHaveValue("Simple");
  fireEvent.keyDown(editor, { key: "Enter" });
  expect(cellText(doc, 7)).toBe("Simple");

  for (const [prefix, expected] of [
    ["Sin", "Sing"],
    ["C", "Cas"],
    ["Cast", "Castle"],
    ["T", "Time"],
  ] as const) {
    editor = start("A8", prefix.charAt(0));
    if (prefix.length > 1) type(editor, prefix);
    expect(editor).toHaveValue(expected);
    fireEvent.keyDown(editor, { key: "Enter" });
    expect(cellText(doc, 7)).toBe(expected);
  }

  act(
    /** Moves to the blank cell for the formula-line edit. @returns Nothing. */ () => {
      controller.Select(0, 8);
    },
  );
  const line = screen.getByRole("textbox", { name: "Input line" }) as HTMLInputElement;
  fireEvent.focus(line);
  type(line, "cast");
  expect(line).toHaveValue("castle");
  fireEvent.keyDown(line, { key: "Enter" });
  expect(cellText(doc, 8)).toBe("Castle");
});

it("ports the native rich string block and tdf98913 multiline acceptance", /** Checks nonadjacent candidates and exact multiline restoration. @returns Nothing. */ () => {
  const { doc } = mount();
  setText(doc, 3, "ABC");
  setRichText(doc, 5, "XYZ");
  doc.SetValue(new ScAddress(0, 6), 123);
  setText(doc, 7, "ZZZ");
  for (const [address, row] of [
    ["A1", 0],
    ["A3", 2],
    ["A9", 8],
    ["A11", 10],
  ] as const) {
    const editor = start(address, "X");
    expect(editor).toHaveValue("XYZ");
    fireEvent.keyDown(editor, { key: "Enter" });
    expect(cellText(doc, row)).toBe("XYZ");
  }
  setRichText(doc, 0, "Hello\nWorld");
  const editor = start("A2", "H");
  type(editor, "Hello");
  expect(editor).toHaveValue("Hello World");
  fireEvent.keyDown(editor, { key: "Enter" });
  const result = doc.GetRefCellValue(new ScAddress(0, 1)).getEditText()?.GetText();
  assert(result);
  try {
    expect(text(result)).toBe("Hello\nWorld");
  } finally {
    result.dispose();
  }
});

it("opens the native keyboard selection list from column text and skips the current cell", /** Checks column ordering, representative casing and popup selection. @returns Nothing. */ () => {
  const { doc, controller, frame } = mount();
  setText(doc, 0, "Only here", 1);
  act(
    /** Selects the one text entry in its column. @returns Nothing. */ () => {
      controller.Select(1, 0);
    },
  );
  expect(frame.GetDispatcher().QueryState(".uno:DataSelect").enabled).toBe(true);
  fireEvent.keyDown(screen.getByRole("grid"), { key: "ArrowDown", altKey: true });
  expect(screen.queryByRole("listbox", { name: "Selection list values" })).toBeNull();

  setText(doc, 0, "APPLE");
  setText(doc, 1, "Apple");
  setText(doc, 3, "Banana");
  doc.SetValue(new ScAddress(0, 5), 12);
  act(
    /** Opens the list at a blank cell between the sources. @returns Nothing. */ () => {
      controller.Select(0, 2);
    },
  );
  fireEvent.keyDown(screen.getByRole("grid"), { key: "ArrowDown", altKey: true });
  const list = screen.getByRole("listbox", { name: "Selection list values" });
  expect(within(list).getAllByRole("option")).toHaveLength(2);
  expect(within(list).getByRole("option", { name: "Apple" })).toBeVisible();
  expect(within(list).getByRole("option", { name: "Banana" })).toBeVisible();
  fireEvent.keyDown(list, { key: "ArrowDown" });
  fireEvent.keyDown(list, { key: "Enter" });
  expect(cellText(doc, 2)).toBe("Banana");
});

it("routes Alt+Down on an AutoFilter header to its existing checklist", /** Covers the original StartDataSelect AutoFilter branch. @returns Completion. */ async () => {
  const { doc, frame, controller } = mount();
  act(
    /** Seeds and selects a native database header. @returns Nothing. */ () => {
      setText(doc, 0, "Region");
      setText(doc, 1, "East");
      setText(doc, 2, "West");
      setText(doc, 0, "Quantity", 1);
      doc.SetValue(new ScAddress(1, 1), 3);
      doc.SetValue(new ScAddress(1, 2), 5);
      controller.Select(0, 0);
    },
  );
  await act(
    /** Enables the existing AutoFilter header. @returns Nothing. */ async () => {
      frame.GetDispatcher().Execute(".uno:DataFilterAutoFilter");
    },
  );
  expect(frame.GetDispatcher().QueryState(".uno:DataFilterAutoFilter").checked).toBe(true);
  expect(screen.getByRole("button", { name: "AutoFilter A1" })).toBeVisible();
  expect(frame.GetDispatcher().QueryState(".uno:DataSelect").enabled).toBe(true);
  fireEvent.keyDown(screen.getByRole("grid"), { key: "ArrowDown", altKey: true });
  const filter = await screen.findByRole("dialog", { name: "AutoFilter A1" });
  expect(within(filter).getByRole("checkbox", { name: "East" })).toBeVisible();
  expect(screen.queryByRole("listbox", { name: "Selection list values" })).toBeNull();
});

it("accepts a shared prefix only on the first unmodified Right and hands unmatched Ctrl+Tab to sheet navigation", /** Exercises native input precedence over grid movement. @returns Nothing. */ () => {
  const { doc, controller } = mount();
  const sheet = unicode("Second");
  try {
    expect(doc.InsertTab(1, sheet)).toBe(true);
  } finally {
    sheet.dispose();
  }
  setText(doc, 0, "Simple");
  setText(doc, 1, "Sing");
  const editor = start("A3", "S");
  expect(editor).toHaveValue("Si");
  fireEvent.keyDown(editor, { key: "ArrowRight" });
  expect(editor).toHaveFocus();
  expect(editor.selectionStart).toBe(2);
  expect(editor.selectionEnd).toBe(2);
  fireEvent.keyDown(editor, { key: "ArrowRight" });
  expect(cellText(doc, 2)).toBe("Si");
  expect(screen.getByRole("textbox", { name: "Name Box" })).toHaveValue("B3");
  const unmatched = start("A4", "Z");
  fireEvent.keyDown(unmatched, { key: "Tab", ctrlKey: true });
  expect(controller.viewData.GetTabNumber()).toBe(1);
  expect(cellText(doc, 3)).toBe("Z");
});
