/** @fileoverview Actual Calc F2 slot,draft ownership and TYPE/TABLE keyboard behavior. */
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";
import { ScInputMode } from "../../inc/global";
import { ScAddress, ScRange } from "../../inc/address";
afterEach(/** Releases rendered owners. @returns Nothing. */ () => cleanup());
/** Mounts the actual session and all real input/model owners. @returns Active session. */
function fixture() {
  const s = createCalcSession();
  render(
    <CalcWorkbench
      controller={s.controller}
      frame={s.frame}
      fileWorkflows={s.fileWorkflows}
      sheetWorkflows={s.sheetWorkflows}
    />,
  );
  return s;
}
it("dispatches native F2 and shared Cell Edit Mode without committing TABLE TYPE drafts", /** Checks source slot identity,focus and single history action. @returns Nothing. */ () => {
  const s = fixture(),
    c = s.controller,
    d = s.frame.GetDispatcher();
  expect(d.QueryDispatch(".uno:SetInputMode")?.slot.slotId).toBe(26552);
  const grid = screen.getByRole("grid");
  fireEvent.keyDown(grid, { key: "7" });
  const input = screen.getByRole("textbox", { name: "Edit cell A1" }) as HTMLInputElement;
  expect(c.mode).toBe(ScInputMode.SC_INPUT_TYPE);
  fireEvent.change(input, { target: { value: "72" } });
  input.setSelectionRange(0, 0);
  fireEvent.keyDown(input, { key: "F2", isComposing: true });
  expect(c.mode).toBe(ScInputMode.SC_INPUT_TYPE);
  fireEvent.keyDown(input, { key: "F2" });
  expect(c.mode).toBe(ScInputMode.SC_INPUT_TABLE);
  expect(input.selectionStart).toBe(2);
  expect(input).toHaveFocus();
  fireEvent.keyDown(input, { key: "ArrowLeft" });
  expect(c.Address()).toBe("A1");
  fireEvent.click(screen.getByRole("menuitem", { name: "Edit" }));
  fireEvent.click(screen.getByRole("menuitem", { name: "Cell Edit Mode" }));
  expect(c.mode).toBe(ScInputMode.SC_INPUT_TYPE);
  expect(input).toHaveFocus();
  expect(input).toHaveValue("72");
  expect(c.shell.GetUndoManager().GetUndoActionCount()).toBe(0);
  expect(c.shell.GetDocument().GetValue(new ScAddress())).toBe(0);
  fireEvent.keyDown(input, { key: "ArrowRight" });
  expect(c.Address()).toBe("B1");
  expect(c.shell.GetDocument().GetValue(new ScAddress())).toBe(72);
  expect(c.shell.GetUndoManager().GetUndoActionCount()).toBe(1);
  fireEvent.keyDown(grid, { key: "F2" });
  expect(c.mode).toBe(ScInputMode.SC_INPUT_TABLE);
  fireEvent.keyDown(screen.getByRole("textbox", { name: "Edit cell B1" }), { key: "Escape" });
  s.Close();
});
it("commits TOP before F2 and retains rejected drafts instead of entering TABLE", /** Exercises original ExecuteMove mode guard on real model and compiler. @returns Nothing. */ () => {
  const s = fixture(),
    c = s.controller;
  const line = screen.getByRole("textbox", { name: "Input line" });
  fireEvent.focus(line);
  fireEvent.change(line, { target: { value: "42" } });
  fireEvent.keyDown(line, { key: "ArrowLeft" });
  expect(c.mode).toBe(ScInputMode.SC_INPUT_TOP);
  fireEvent.keyDown(line, { key: "F2" });
  expect(c.mode).toBe(ScInputMode.SC_INPUT_TABLE);
  expect(c.shell.GetDocument().GetValue(c.Position())).toBe(42);
  expect(c.shell.GetUndoManager().GetUndoActionCount()).toBe(1);
  expect(screen.getByRole("textbox", { name: "Edit cell A1" })).toHaveFocus();
  fireEvent.focus(line);
  fireEvent.change(line, { target: { value: "=UNPORTED(A1)" } });
  fireEvent.keyDown(line, { key: "F2" });
  expect(c.mode).toBe(ScInputMode.SC_INPUT_TOP);
  expect(line).toHaveValue("=UNPORTED(A1)");
  expect(document.querySelector("[data-calc-edit-mirror]")).toHaveTextContent("=UNPORTED(A1)");
  expect(c.shell.GetDocument().GetValue(c.Position())).toBe(42);
  expect(screen.getByRole("alert")).toBeInTheDocument();
  s.Close();
});
it("routes scalar TYPE arrows to cell movement while modifiers and TABLE retain editing", /** Covers directional,selection,invalid-input and accelerator boundaries. @returns Nothing. */ () => {
  const s = fixture(),
    c = s.controller;
  for (const [key, col, row] of [
    ["ArrowLeft", 1, 2],
    ["ArrowRight", 3, 2],
    ["ArrowUp", 2, 1],
    ["ArrowDown", 2, 3],
  ] as const) {
    act(
      /** Starts a fresh real-cell draft for directional input. @returns Nothing. */ () => {
        c.Select(2, 2);
        c.StartInput(ScInputMode.SC_INPUT_TYPE, "13");
      },
    );
    fireEvent.keyDown(screen.getByRole("textbox", { name: "Edit cell C3" }), { key });
    expect([c.viewData.GetCurX(), c.viewData.GetCurY()]).toEqual([col, row]);
    expect(c.shell.GetDocument().GetValue(new ScAddress(2, 2, 0))).toBe(13);
  }
  act(
    /** Starts a new scalar draft from the anchor of the extended selection. @returns Nothing. */ () => {
      c.Select(2, 2);
      c.StartInput(ScInputMode.SC_INPUT_TYPE, "14");
    },
  );
  fireEvent.keyDown(screen.getByRole("textbox", { name: "Edit cell C3" }), {
    key: "ArrowRight",
    shiftKey: true,
  });
  expect(c.Address()).toBe("C3");
  expect(c.viewData.GetMarkData().GetMarkArea()).toEqual(new ScRange(2, 2, 0, 3, 2, 0));
  expect(c.shell.GetDocument().GetValue(new ScAddress(2, 2, 0))).toBe(14);
  act(
    /** Keeps unsupported input pending in the active real cell. @returns Nothing. */ () => {
      c.Select(2, 2);
      c.StartInput(ScInputMode.SC_INPUT_TYPE, "=UNPORTED(A1)");
    },
  );
  const input = screen.getByRole("textbox", { name: "Edit cell C3" });
  fireEvent.keyDown(input, { key: "ArrowDown" });
  expect(c.Address()).toBe("C3");
  expect(c.mode).toBe(ScInputMode.SC_INPUT_TYPE);
  expect(c.Input()).toBe("=UNPORTED(A1)C4");
  for (const modifier of ["ctrlKey", "metaKey", "altKey"] as const) {
    fireEvent.keyDown(input, { key: "ArrowLeft", [modifier]: true });
    fireEvent.keyDown(input, { key: "F2", [modifier]: true });
    expect(c.mode).toBe(ScInputMode.SC_INPUT_TYPE);
  }
  fireEvent.keyDown(input, { key: "F2", shiftKey: true });
  expect(c.mode).toBe(ScInputMode.SC_INPUT_TYPE);
  s.Close();
});

it("keeps inspection out of Undo and records changed-and-reverted input through production controls", /** Actual events distinguish unmodified F2 inspection from an edited draft with the same final value. @returns Nothing. */ () => {
  const s = fixture(),
    c = s.controller;
  const grid = screen.getByRole("grid");
  fireEvent.keyDown(grid, { key: "4" });
  let input = screen.getByRole("textbox", { name: "Edit cell A1" });
  fireEvent.change(input, { target: { value: "42" } });
  fireEvent.keyDown(input, { key: "Enter" });
  const generation = c.shell.GetContentGeneration();
  fireEvent.doubleClick(screen.getByRole("gridcell", { name: /^A1(?:\s|$)/ }));
  input = screen.getByRole("textbox", { name: "Edit cell A1" });
  fireEvent.keyDown(input, { key: "F2" });
  fireEvent.keyDown(input, { key: "Enter" });
  expect(c.shell.GetContentGeneration()).toBe(generation);
  expect(c.shell.GetUndoManager().GetUndoActionCount()).toBe(1);
  fireEvent.doubleClick(screen.getByRole("gridcell", { name: /^A1(?:\s|$)/ }));
  input = screen.getByRole("textbox", { name: "Edit cell A1" });
  fireEvent.change(input, { target: { value: "43" } });
  fireEvent.change(input, { target: { value: "42" } });
  fireEvent.keyDown(input, { key: "Enter" });
  expect(c.shell.GetUndoManager().GetUndoActionCount()).toBe(2);
  fireEvent.click(screen.getByRole("button", { name: "Undo" }));
  expect(screen.getByRole("gridcell", { name: /^A1(?:\s|$)/ })).toHaveTextContent("42");
  fireEvent.click(screen.getByRole("button", { name: "Undo" }));
  expect(screen.getByRole("gridcell", { name: /^A1(?:\s|$)/ })).toHaveTextContent("");
  expect(screen.getByRole("button", { name: "Undo" })).toBeDisabled();
  expect(c.inputHandler.IsModified()).toBe(false);
  s.Close();
});

it("toggles the original Formula Bar child and preserves the active edit when closing it", /** Checks slot arguments, caret handoff and frame visibility. @returns Nothing. */ () => {
  const s = fixture();
  const dispatcher = s.frame.GetDispatcher();
  const grid = screen.getByRole("grid");
  expect(dispatcher.QueryDispatch(".uno:InputLineVisible")?.slot.slotId).toBe(26241);
  expect(dispatcher.QueryDispatch(".uno:FocusInputLine")?.slot.slotId).toBe(26089);
  expect(dispatcher.QueryState(".uno:InputLineVisible").checked).toBe(true);
  fireEvent.click(screen.getByRole("menuitem", { name: "View" }));
  fireEvent.click(screen.getByRole("menuitemcheckbox", { name: "Formula Bar" }));
  expect(screen.queryByRole("textbox", { name: "Input line" })).toBeNull();
  expect(dispatcher.QueryState(".uno:InputLineVisible").checked).toBe(false);
  fireEvent.keyDown(grid, { key: "F2", ctrlKey: true, shiftKey: true });
  expect(s.controller.mode).toBe(ScInputMode.SC_INPUT_NONE);

  act(
    /** Applies an explicit typed frame setting. @returns Nothing. */ () => {
      dispatcher.Execute(".uno:InputLineVisible", true);
    },
  );
  fireEvent.keyDown(grid, { key: "F2", ctrlKey: true, shiftKey: true });
  const line = screen.getByRole<HTMLTextAreaElement>("textbox", { name: "Input line" });
  expect(line).toHaveFocus();
  fireEvent.change(line, { target: { value: "draft" } });
  act(
    /** Moves the shared caret before detaching the top editor. @returns Nothing. */ () => {
      s.controller.SetInputSelection(1, 3);
      dispatcher.Execute(".uno:InputLineVisible", false);
    },
  );
  expect(screen.queryByRole("textbox", { name: "Input line" })).toBeNull();
  const inline = screen.getByRole<HTMLInputElement>("textbox", { name: "Edit cell A1" });
  expect(inline).toHaveFocus();
  expect(inline).toHaveValue("draft");
  expect([inline.selectionStart, inline.selectionEnd]).toEqual([1, 3]);
  act(
    /** Reopens the frame child without committing the cell. @returns Nothing. */ () => {
      dispatcher.Execute(".uno:InputLineVisible", true);
    },
  );
  fireEvent.keyDown(inline, { key: "F2", ctrlKey: true, shiftKey: true });
  const reopened = screen.getByRole<HTMLTextAreaElement>("textbox", { name: "Input line" });
  expect(reopened).toHaveFocus();
  expect([reopened.selectionStart, reopened.selectionEnd]).toEqual([5, 5]);
  expect(s.controller.shell.GetUndoManager().GetUndoActionCount()).toBe(0);
  s.Close();
});

it("expands and resizes the native input view while retaining the directional selection", /** Exercises the remembered expanded height and in-place browser edit control. @returns Nothing. */ () => {
  const s = fixture();
  const line = screen.getByRole<HTMLTextAreaElement>("textbox", { name: "Input line" });
  fireEvent.focus(line);
  fireEvent.change(line, { target: { value: "alpha beta" } });
  line.setSelectionRange(1, 4, "backward");
  expect(line.rows).toBe(1);
  fireEvent.click(screen.getByRole("button", { name: "Expand formula bar" }));
  expect(screen.getByRole("textbox", { name: "Input line" })).toBe(line);
  expect(line.rows).toBe(6);
  expect([line.selectionStart, line.selectionEnd, line.selectionDirection]).toEqual([
    1,
    4,
    "backward",
  ]);
  const splitter = screen.getByRole("separator", { name: "Resize formula bar" });
  fireEvent.keyDown(splitter, { key: "ArrowDown" });
  expect(s.controller.viewData.GetFormulaBarLines()).toBe(7);
  fireEvent.click(screen.getByRole("button", { name: "Collapse formula bar" }));
  expect(line.rows).toBe(1);
  fireEvent.click(screen.getByRole("button", { name: "Expand formula bar" }));
  expect(line.rows).toBe(7);
  expect(line).toHaveValue("alpha beta");
  s.Close();
});

it("uses native paragraphs for modifier Enter and keeps multiline formulas as formulas", /** Checks top Shift+Enter, in-cell Ctrl+Enter, normal commit, and native cell representation. @returns Nothing. */ () => {
  const s = fixture();
  const controller = s.controller;
  const doc = controller.shell.GetDocument();
  const top = screen.getByRole<HTMLTextAreaElement>("textbox", { name: "Input line" });
  fireEvent.focus(top);
  fireEvent.change(top, { target: { value: "alpha beta" } });
  top.setSelectionRange(5, 6);
  fireEvent.keyDown(top, { key: "Enter", shiftKey: true });
  expect(top).toHaveValue("alpha\nbeta");
  expect(document.querySelector("[data-calc-edit-mirror]")?.textContent).toBe("alpha\nbeta");
  expect(top.selectionStart).toBe(6);
  expect(controller.mode).toBe(ScInputMode.SC_INPUT_TOP);
  fireEvent.keyDown(top, { key: "Enter" });
  expect(doc.GetRefCellValue(new ScAddress()).getEditText()).toBeTruthy();
  expect(document.querySelector("[data-calc-edit-mirror]")).toBeNull();

  fireEvent.focus(top);
  fireEvent.change(top, { target: { value: "=1+2" } });
  top.setSelectionRange(3, 3);
  fireEvent.keyDown(top, { key: "Enter", ctrlKey: true });
  expect(top).toHaveValue("=1+\n2");
  fireEvent.keyDown(top, { key: "Enter" });
  expect(doc.GetFormulaCell(new ScAddress(0, 1, 0))).toBeTruthy();
  expect(doc.GetValue(new ScAddress(0, 1, 0))).toBe(3);

  const grid = screen.getByRole("grid");
  fireEvent.keyDown(grid, { key: "F2" });
  const inline = screen.getByRole("textbox", { name: "Edit cell A3" });
  fireEvent.change(inline, { target: { value: "first" } });
  fireEvent.keyDown(inline, { key: "Enter", ctrlKey: true });
  expect(controller.Input()).toBe("first\n");
  expect(controller.mode).toBe(ScInputMode.SC_INPUT_TABLE);
  fireEvent.keyDown(screen.getByRole("textbox", { name: "Edit cell A3" }), { key: "Enter" });
  expect(doc.GetRefCellValue(new ScAddress(0, 2, 0)).getEditText()).toBeTruthy();
  s.Close();
});

it.each([false, true])(
  "respects manual row height across multiline input and history manual=%s",
  /** Checks automatic paragraph measurement without forcing manual sizing. @param manual - Fixed row. @returns Nothing. */ (
    manual,
  ) => {
    const s = fixture(),
      c = s.controller,
      sheet = c.shell.GetDocument().FetchTable(0);
    if (!sheet) throw Error("Missing sheet");
    if (manual) {
      sheet.SetRowHeightOnly(0, 0, 350);
      sheet.SetManualHeight(0, 0, true);
    }
    const before = sheet.GetRowHeight(0);
    act(
      /** Edits one cell with three paragraphs. @returns Nothing. */ () => {
        c.StartInput(ScInputMode.SC_INPUT_TABLE);
        c.ChangeInput("first\nsecond\nthird");
        expect(c.Commit()).toBe(true);
      },
    );
    const after = sheet.GetRowHeight(0);
    if (manual) expect(after).toBe(before);
    else expect(after).toBeGreaterThan(2 * before);
    act(
      /** Restores the initial row. @returns Nothing. */ () => {
        expect(c.Undo()).toBe(true);
      },
    );
    expect(sheet.GetRowHeight(0)).toBe(before);
    act(
      /** Restores the multiline content. @returns Nothing. */ () => {
        expect(c.Redo()).toBe(true);
      },
    );
    expect(sheet.GetRowHeight(0)).toBe(after);
    s.Close();
  },
);
