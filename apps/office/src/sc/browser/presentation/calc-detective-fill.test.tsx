/** @fileoverview Mounted Calc auditing popup, grid input, and native subshell lifetime. */
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { SfxInt32Item } from "../../../svl/source/items/intitem";
import { SfxRequest } from "../../../sfx2/source/control/request";
import { ScRange } from "../../inc/address";
import { ScDocument } from "../../inc/document";
import { ScTableProtectionOption } from "../../inc/tabprotection";
import { SID_FILL_SELECT, SID_RANGE_COL, SID_RANGE_ROW } from "../../sdi/auditsh";
import { ScTableProtection } from "../../source/core/data/tabprotection";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

let active: ReturnType<typeof createCalcSession> | undefined;
afterEach(
  /** Releases the frame and its mounted grid. @returns Nothing. */ () => {
    cleanup();
    active?.Close();
    active = undefined;
  },
);

/** Mounts the shared Calc frame with a three-cell dependency chain. @returns Active session. */
function mount() {
  active = createCalcSession();
  const { controller } = active;
  for (const [column, value] of ["4", "=A1+1", "=B1+1"].entries()) {
    controller.Select(column, 0);
    expect(controller.EnterString(value)).toBe(true);
  }
  controller.Select(0, 0);
  render(<CalcWorkbench {...active} />);
  return active;
}

/** Finds a visible grid cell by its address. @param label - Native A1 address. @returns Grid cell. */
function cell(label: string): HTMLElement {
  return screen.getByRole("gridcell", { name: new RegExp(`^${label}(?:\\s|$)`) });
}

/** Finds the original Tools Detective command. @returns Fill Mode checked menu item. */
function fillMode(): HTMLElement {
  fireEvent.click(screen.getByRole("menuitem", { name: "Tools" }));
  fireEvent.click(screen.getByRole("menuitem", { name: "Detective" }));
  return screen.getByRole("menuitemcheckbox", { name: "Fill Mode" });
}

/** Opens the native auditing context menu without applying a trace. @param label - Context cell. @returns Mounted popup. */
function auditPopup(label: string) {
  fireEvent.contextMenu(cell(label));
  return within(screen.getByRole("menu", { name: "Calc Detective context menu" }));
}

it("dispatches unmodified cell presses through the default precedent tool without starting a drag or edit", /** Exercises the mounted pointer mode, drawing undo and return to ordinary selection. @returns Nothing. */ () => {
  const { controller, frame } = mount();
  const page = controller.shell.GetDocument().FetchTable(0)?.drawPage;
  const toggle = fillMode();
  expect(toggle).toHaveAttribute("aria-checked", "false");
  fireEvent.click(toggle);
  const grid = screen.getByRole("grid", { name: "Spreadsheet" });
  expect(grid).toHaveStyle({ cursor: "crosshair" });
  fireEvent.pointerDown(cell("B1"), { button: 0, shiftKey: true, pointerId: 1 });
  fireEvent.pointerDown(cell("B1"), { button: 0, ctrlKey: true, pointerId: 2 });
  fireEvent.pointerDown(cell("B1"), { button: 0, metaKey: true, pointerId: 3 });
  fireEvent.pointerDown(cell("B1"), { button: 0, altKey: true, pointerId: 4 });
  expect(controller.Address()).toBe("A1");
  expect(page?.GetDetectiveArrows()).toEqual([]);
  fireEvent.pointerDown(cell("B1"), { button: 0, pointerId: 5 });
  fireEvent.pointerMove(cell("C1"), { pointerId: 5, clientX: 150 });
  fireEvent.pointerUp(cell("C1"), { pointerId: 5, clientX: 150 });
  fireEvent.doubleClick(cell("B1"));
  expect(controller.Address()).toBe("B1");
  expect(screen.queryByRole("textbox", { name: "Edit cell B1" })).toBeNull();
  expect(page?.GetDetectiveArrows()).toEqual([
    { source: [0, 0, 0, 0], destination: [1, 0], error: false },
  ]);
  act(
    /** Uses the existing drawing undo without exiting fill mode. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
    },
  );
  expect(page?.GetDetectiveArrows()).toEqual([]);
  expect(frame.GetDispatcher().QueryState(".uno:AuditingFillMode").checked).toBe(true);
  fireEvent.keyDown(grid, { key: "Escape" });
  expect(frame.GetDispatcher().QueryState(".uno:AuditingFillMode").checked).toBe(false);
  expect(grid).not.toHaveStyle({ cursor: "crosshair" });
  fireEvent.pointerDown(cell("C1"), { button: 0, pointerId: 6 });
  fireEvent.pointerUp(cell("C1"), { button: 0, pointerId: 6 });
  expect(controller.Address()).toBe("C1");
  expect(page?.GetDetectiveArrows()).toEqual([]);
});

it("chooses the active tool through the native popup and retains it for the view lifetime", /** Exercises checked choices, keyboard popup and both explicit exit paths. @returns Nothing. */ () => {
  const { controller, frame } = mount();
  const page = controller.shell.GetDocument().FetchTable(0)?.drawPage;
  act(
    /** Gives the predecessor test two source cells, as in the native audit fixture. @returns Nothing. */ () => {
      controller.Select(1, 0);
      controller.EnterString("=A1+C2");
      controller.Select(0, 0);
    },
  );
  fireEvent.click(fillMode());
  const popup = auditPopup("A1");
  expect(popup.getByRole("menuitem", { name: "Cut" })).toBeDisabled();
  expect(popup.getByRole("menuitemcheckbox", { name: "Trace Precedent" })).toHaveAttribute(
    "aria-checked",
    "true",
  );
  expect(popup.getByRole("menuitemcheckbox", { name: "Remove Precedent" })).toHaveAttribute(
    "aria-checked",
    "false",
  );
  fireEvent.click(popup.getByRole("menuitemcheckbox", { name: "Trace Dependent" }));
  fireEvent.pointerDown(cell("A1"), { button: 0, pointerId: 1 });
  expect(page?.GetDetectiveArrows()).toHaveLength(1);
  const grid = screen.getByRole("grid", { name: "Spreadsheet" });
  fireEvent.keyDown(grid, { key: "F10", shiftKey: true });
  const keyboardPopup = within(screen.getByRole("menu", { name: "Calc Detective context menu" }));
  expect(keyboardPopup.getByRole("menuitemcheckbox", { name: "Trace Dependent" })).toHaveAttribute(
    "aria-checked",
    "true",
  );
  fireEvent.click(keyboardPopup.getByRole("menuitemcheckbox", { name: "Remove Dependent" }));
  fireEvent.pointerDown(cell("A1"), { button: 0, pointerId: 2 });
  expect(page?.GetDetectiveArrows()).toEqual([]);
  fireEvent.click(auditPopup("A1").getByRole("menuitem", { name: "Exit Fill Mode" }));
  expect(frame.GetDispatcher().QueryDispatch(".uno:FillModeTraceSuccessor")).toBeUndefined();
  const enter = fillMode();
  expect(enter).toHaveAttribute("aria-checked", "false");
  fireEvent.click(enter);
  expect(
    auditPopup("B1").getByRole("menuitemcheckbox", { name: "Remove Dependent" }),
  ).toHaveAttribute("aria-checked", "true");
  fireEvent.click(screen.getByRole("menuitemcheckbox", { name: "Trace Precedent" }));
  fireEvent.pointerDown(cell("B1"), { button: 0, pointerId: 3 });
  expect(page?.GetDetectiveArrows()).toHaveLength(2);
  fireEvent.click(auditPopup("B1").getByRole("menuitemcheckbox", { name: "Remove Precedent" }));
  fireEvent.pointerDown(cell("B1"), { button: 0, pointerId: 4 });
  expect(page?.GetDetectiveArrows()).toEqual([]);
  fireEvent.click(fillMode());
  expect(frame.GetDispatcher().QueryState(".uno:AuditingFillMode").checked).toBe(false);
});

it("uses typed slot coordinates and the original cursor when protection refuses a move", /** Verifies native item types, the protected-sheet behavior and disposal when the document is replaced. @returns Nothing. */ () => {
  const { controller, frame } = mount();
  const dispatcher = frame.GetDispatcher();
  const { shell } = controller;
  const doc = shell.GetDocument();
  const page = doc.FetchTable(0)?.drawPage;
  fireEvent.click(fillMode());
  act(
    /** Sends an invalid PosX item type to the native slot. @returns Nothing. */ () => {
      dispatcher.ExecuteRequest(
        new SfxRequest(SID_FILL_SELECT, [
          new SfxInt32Item(SID_RANGE_COL, 1),
          new SfxInt32Item(SID_RANGE_ROW, 0),
        ]),
      );
    },
  );
  expect(controller.Address()).toBe("A1");
  expect(page?.GetDetectiveArrows()).toEqual([]);
  act(
    /** Protects locked cells from selection while the existing cursor is on B1. @returns Nothing. */ () => {
      controller.Select(1, 0);
      controller.viewData.GetMarkData().SetMarkArea(new ScRange(1, 0, 0, 2, 0, 0));
      const protection = new ScTableProtection();
      protection.setProtected(true);
      protection.setOption(ScTableProtectionOption.SELECT_LOCKED_CELLS, false);
      doc.SetTabProtection(0, protection);
    },
  );
  fireEvent.pointerDown(cell("C1"), { button: 0, pointerId: 1 });
  expect(controller.Address()).toBe("B1");
  expect(controller.viewData.GetMarkData().IsMarked()).toBe(false);
  expect(page?.GetDetectiveArrows()).toEqual([
    { source: [0, 0, 0, 0], destination: [1, 0], error: false },
  ]);
  act(
    /** Replaces the workbook in the same browser frame. @returns Nothing. */ () => {
      shell.ReplaceDocument(new ScDocument(), shell.GetDocumentState(), {
        kind: "untitled",
        name: "New Calc",
      });
    },
  );
  expect(dispatcher.QueryDispatch(".uno:FillModeSelect")).toBeUndefined();
  expect(dispatcher.QueryState(".uno:AuditingFillMode").checked).toBe(false);
  fireEvent.click(fillMode());
  expect(dispatcher.QueryState(".uno:FillModeTracePredescessor").checked).toBe(true);
});
