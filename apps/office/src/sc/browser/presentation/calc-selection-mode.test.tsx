/** @fileoverview Native selection status control, accelerators and live grid geometry. */
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { expect, it } from "vitest";
import { SfxUInt16Item } from "../../../svl/source/items/intitem";
import { KEY_MOD1, KEY_SHIFT } from "../../../vcl/keycodes";
import { ScInputMode } from "../../inc/global";
import { ScAddress } from "../../inc/address";
import { SID_STATUS_SELMODE } from "../../sdi/selection-mode";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

it("binds the three native selection modes to actual status, cursor, and cell marks", /** Exercises real frame slots and the mounted F8 mappings. @returns Nothing. */ () => {
  const session = createCalcSession();
  const { controller, frame } = session;
  const dispatcher = frame.GetDispatcher();
  try {
    render(<CalcWorkbench {...session} />);
    const status = within(screen.getByRole("status", { name: "Calc status bar" }));
    const mode = status.getByRole("button", { name: "Selection mode" });
    const grid = screen.getByRole("grid");
    const marks = controller.viewData.GetMarkData();
    expect(mode).toHaveAttribute("title", "Standard selection. Click to change selection mode.");
    fireEvent.contextMenu(mode);
    expect(
      screen.getAllByRole("menuitemradio").map(
        /** Reads the source entry. @param option - Menu choice. @returns Visible name. */
        (option) => option.lastElementChild?.textContent,
      ),
    ).toEqual(["Standard selection", "Extending selection", "Adding selection"]);
    fireEvent.click(
      screen.getByRole("menuitemradio", { name: "Standard selection", checked: true }),
    );
    expect(grid).toHaveFocus();

    fireEvent.keyDown(grid, { key: "F8" });
    expect(mode).toHaveAttribute("title", "Extending selection. Click to change selection mode.");
    expect(controller.GetViewShell().GetLockedModifiers()).toBe(KEY_SHIFT);
    fireEvent.keyDown(grid, { key: "ArrowDown" });
    expect(marks.IsCellMarked(0, 0)).toBe(true);
    expect(marks.IsCellMarked(0, 1)).toBe(true);
    expect(controller.Position().Row()).toBe(0);

    fireEvent.keyDown(grid, { key: "F8", shiftKey: true });
    expect(mode).toHaveAttribute("title", "Adding selection. Click to change selection mode.");
    expect(controller.GetViewShell().GetLockedModifiers()).toBe(KEY_MOD1);
    fireEvent.keyDown(grid, { key: "ArrowRight" });
    expect(controller.Position().Col()).toBe(1);
    expect(marks.IsCellMarked(0, 1)).toBe(true);
    expect(marks.IsCellMarked(1, 0)).toBe(false);
    fireEvent.keyDown(grid, { key: "ArrowDown", shiftKey: true });
    expect(marks.IsCellMarked(0, 1)).toBe(true);
    expect(marks.IsCellMarked(1, 1)).toBe(true);

    fireEvent.click(mode);
    expect(
      screen.getByRole("menuitemradio", { name: "Adding selection", checked: true }),
    ).toBeVisible();
    fireEvent.click(screen.getByRole("menuitemradio", { name: "Standard selection" }));
    expect(mode).toHaveAttribute("title", "Standard selection. Click to change selection mode.");
    expect(grid).toHaveFocus();
    fireEvent.keyDown(grid, { key: "ArrowRight" });
    expect(marks.IsMarked() || marks.IsMultiMarked()).toBe(false);

    act(
      /** Dispatches the original argument-free cycle and the typed mode requests. @returns Nothing. */
      () => {
        dispatcher.Execute(".uno:StatusSelectionMode");
        expect(dispatcher.QueryState(".uno:StatusSelectionMode").value).toBe(1);
        dispatcher.Execute(".uno:StatusSelectionMode");
        expect(dispatcher.QueryState(".uno:StatusSelectionMode").value).toBe(2);
        dispatcher.Execute(".uno:StatusSelectionMode");
        expect(dispatcher.QueryState(".uno:StatusSelectionMode").value).toBe(0);
        dispatcher.Execute(".uno:StatusSelectionMode", [new SfxUInt16Item(SID_STATUS_SELMODE, 2)]);
        expect(dispatcher.QueryState(".uno:StatusSelectionMode").value).toBe(2);
        dispatcher.Execute(".uno:StatusSelectionMode", { StatusSelectionMode: 3 });
        expect(dispatcher.QueryState(".uno:StatusSelectionMode").value).toBe(0);
      },
    );
  } finally {
    cleanup();
    session.Close();
  }
});

it("locks native cell and header gestures while preserving the original sheet-switch lock lifetime", /** Checks the real function sets independently of layout geometry. @returns Nothing. */ () => {
  const session = createCalcSession();
  const controller = session.controller;
  try {
    controller.InsertSheet();
    controller.SelectTab(0);
    const shell = controller.GetViewShell();
    const marks = controller.viewData.GetMarkData();
    controller.Select(1, 1);
    shell.LockModifiers(KEY_SHIFT);
    controller.StartPointer(new ScAddress(3, 3, 0));
    controller.EndPointer();
    expect(marks.IsCellMarked(1, 1)).toBe(true);
    expect(marks.IsCellMarked(3, 3)).toBe(true);

    shell.LockModifiers(KEY_MOD1);
    controller.StartPointer(new ScAddress(5, 5, 0));
    controller.EndPointer();
    expect(marks.IsCellMarked(1, 1)).toBe(true);
    expect(marks.IsCellMarked(5, 5)).toBe(true);

    shell.LockModifiers(0);
    controller.StartPointer(new ScAddress(1, 0, 0), false, false, "column");
    controller.EndPointer();
    shell.LockModifiers(KEY_MOD1);
    controller.StartPointer(new ScAddress(4, 0, 0), false, false, "column");
    controller.EndPointer();
    expect(marks.IsColumnMarked(1)).toBe(true);
    expect(marks.IsColumnMarked(4)).toBe(true);

    controller.SelectTab(1);
    expect(shell.GetLockedModifiers()).toBe(0);
    expect(shell.GetSelectionMouseModifiers(0, false)).toBe(0);
    expect(shell.GetSelectionMouseModifiers(0, true)).toBe(KEY_MOD1);
  } finally {
    session.Close();
  }
});

it("extends a pointed formula reference through the locked Shift mode without moving the edit cursor", /** Exercises the actual formula owner and reference selection rather than ordinary cell marks. @returns Nothing. */ () => {
  const session = createCalcSession();
  const c = session.controller;
  try {
    c.Select(4, 5);
    c.StartInput(ScInputMode.SC_INPUT_TYPE, "=SUM(");
    c.StartPointer(new ScAddress(1, 1, 0));
    c.EndPointer();
    c.GetViewShell().LockModifiers(KEY_SHIFT);
    c.StartPointer(new ScAddress(3, 3, 0));
    c.EndPointer();
    expect(c.ReferenceRange()?.aStart.GetVars()).toEqual([1, 1, 0]);
    expect(c.ReferenceRange()?.aEnd.GetVars()).toEqual([3, 3, 0]);
    expect(c.Position().GetVars()).toEqual([4, 5, 0]);
    expect(c.viewData.GetMarkData().IsMarked()).toBe(false);
    expect(c.Input()).toContain("B2:D4");
    c.Cancel();
  } finally {
    session.Close();
  }
});
