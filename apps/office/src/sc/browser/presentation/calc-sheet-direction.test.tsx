/** @fileoverview Native Calc sheet direction, per-sheet state and mirrored browser projection. */
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { ScAddress } from "../../inc/address";
import { ScTableProtection } from "../../source/core/data/tabprotection";
import { readOdsDocument, writeOdsDocument } from "../../source/filter/xml/xmlwrap";
import { createCalcSession } from "../composition/calc-module";
import { calcGridInlineOffset } from "./calc-grid-axis";
import { CalcWorkbench } from "./calc-workbench";

let active: ReturnType<typeof createCalcSession> | undefined;
afterEach(
  /** Releases the mounted sheet and its imported model. @returns Nothing. */ () => {
    cleanup();
    active?.Close();
    active = undefined;
  },
);

/** Mounts native menus and grid with up to three real sheets. @param count - Original sheet count. @returns Live Calc session. */
function mount(count = 1) {
  active = createCalcSession();
  for (let index = 1; index < count; index++) active.controller.InsertSheet();
  active.controller.SelectTab(0);
  render(<CalcWorkbench {...active} />);
  return { ...active, doc: active.controller.shell.GetDocument() };
}

/** Reads the worksheet checkbox from the original Sheet menu. @returns Current command item. */
function menuCommand(): HTMLElement {
  fireEvent.click(screen.getByRole("menuitem", { name: "Sheet" }));
  return screen.getByRole("menuitemcheckbox", { name: "Sheet Right-To-Left" });
}

/** Gives the browser client a stable, measured grid device. @param grid - Actual grid window. @returns Nothing. */
function sizeGrid(grid: HTMLElement): void {
  Object.defineProperties(grid, {
    clientWidth: { value: 800, configurable: true },
    clientHeight: { value: 500, configurable: true },
  });
  grid.getBoundingClientRect =
    /** Returns physical test client bounds. @returns Grid bounds. */ () =>
      new DOMRect(100, 50, 800, 500);
  fireEvent(window, new Event("resize"));
}

it("binds the same sheet direction checkbox to Sheet and tab menus and mirrors grid navigation", /** Checks native command state, browser direction and ODS. @returns Completion. */ async () => {
  const { controller, doc, frame } = mount();
  const dispatcher = frame.GetDispatcher();
  expect(dispatcher.QueryDispatch(".uno:SheetRightToLeft")?.slot.slotId).toBe(26364);
  const command = menuCommand();
  expect(command).not.toBeChecked();
  fireEvent.click(command);
  expect(doc.IsLayoutRTL(0)).toBe(true);
  const grid = screen.getByRole("grid");
  const tab = screen.getByRole("tab", { name: "Sheet1" });
  expect(grid).toHaveAttribute("dir", "rtl");
  expect(screen.getByRole("group", { name: "Sheet controls" })).toHaveAttribute("dir", "rtl");
  const column = screen.getByRole("columnheader", { name: "Column A" });
  const cell = screen.getByRole("gridcell", { name: "A1" });
  expect(column.style.right).not.toBe("");
  expect(cell.style.right).toBe(column.style.right);
  expect(cell.style.left).toBe("");
  sizeGrid(grid);
  expect(calcGridInlineOffset(grid, 880)).toBe(20);
  fireEvent.keyDown(grid, { key: "ArrowLeft" });
  expect(controller.Position()).toEqual(new ScAddress(1, 0, 0));
  fireEvent.keyDown(grid, { key: "ArrowRight" });
  expect(controller.Position()).toEqual(new ScAddress(0, 0, 0));
  fireEvent.contextMenu(tab);
  const popup = within(screen.getByRole("menu", { name: "Calc sheet context menu" }));
  expect(popup.getByRole("menuitemcheckbox", { name: "Sheet Right-To-Left" })).toBeChecked();
  const restored = await readOdsDocument(await writeOdsDocument(doc));
  try {
    expect(restored.IsLayoutRTL(0)).toBe(true);
  } finally {
    restored.Dispose();
  }
});

it("uses one grouped Flip sheet action and respects original typed and protected behavior", /** Exercises native grouped execution, unchanged sheets and history activation. @returns Nothing. */ () => {
  const { controller, doc, frame } = mount(3);
  act(
    /** Sets an already flipped sheet and protects the active sheet. @returns Nothing. */ () => {
      doc.SetLayoutRTL(2, true);
      const protection = new ScTableProtection();
      protection.setProtected(true);
      doc.SetTabProtection(0, protection);
      controller.SelectAllTables();
    },
  );
  expect([...controller.viewData.GetMarkData().GetSelectedTabs()]).toEqual([0, 1, 2]);
  const history = controller.shell.GetUndoManager();
  const count = history.GetUndoActionCount();
  act(
    /** Calls the original typed slot; its boolean does not replace the toggle. @returns Nothing. */ () => {
      frame.GetDispatcher().Execute(".uno:SheetRightToLeft", { RightToLeft: false });
    },
  );
  expect(
    [0, 1, 2].map(
      /** Reads each sheet direction. @param tab - Sheet. @returns Native flag. */ (tab) =>
        doc.IsLayoutRTL(tab),
    ),
  ).toEqual([true, true, true]);
  expect(history.GetUndoActionCount()).toBe(count + 1);
  expect(history.GetUndoAction()?.GetComment()).toBe("Flip sheet");
  act(
    /** Restores only the originally changed flag. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
      expect(doc.IsLayoutRTL(0)).toBe(false);
      expect(doc.IsLayoutRTL(1)).toBe(false);
      expect(doc.IsLayoutRTL(2)).toBe(true);
      expect(controller.Redo()).toBe(true);
    },
  );
  expect(doc.IsLayoutRTL(0)).toBe(true);
  expect(doc.IsTabProtected(0)).toBe(true);
});

it("preserves the frozen inline start when scrolling an RTL worksheet", /** Tests signed browser scroll and independent frozen coordinates. @returns Nothing. */ () => {
  const { controller, frame } = mount();
  const grid = screen.getByRole("grid");
  sizeGrid(grid);
  act(
    /** Freezes the first column before flipping the sheet. @returns Nothing. */ () => {
      const dispatcher = frame.GetDispatcher();
      dispatcher.Execute(".uno:FreezePanesColumn");
      dispatcher.Execute(".uno:SheetRightToLeft");
    },
  );
  const start = screen.getByRole("gridcell", { name: "A1" }).style.right;
  expect(start).not.toBe("");
  grid.scrollLeft = -200;
  fireEvent.scroll(grid);
  expect(controller.viewport.scrollLeft).toBe(200);
  expect(controller.viewport.firstColumn).toBeGreaterThan(1);
  expect(screen.getByRole("gridcell", { name: "A1" }).style.right).toBe(start);
});
