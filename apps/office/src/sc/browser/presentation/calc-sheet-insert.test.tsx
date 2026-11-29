/** @fileoverview Source-backed Calc blank-sheet insertion, append and structural history. */
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, assert, expect, it } from "vitest";
import { text, unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { SfxRequest } from "../../../sfx2/source/control/request";
import { ScAddress } from "../../inc/address";
import type { ScDocument } from "../../inc/document";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

let active: ReturnType<typeof createCalcSession> | undefined;

afterEach(
  /** Releases the source workbook and modal state. @returns Nothing. */ () => {
    cleanup();
    active?.Close();
    active = undefined;
  },
);

/** Mounts stable source tabs for the insertion commands. @param count - Initial visible sheet count. @returns Current session and document. */
function mount(count = 1) {
  active = createCalcSession();
  const doc = active.controller.shell.GetDocument();
  for (let tab = 1; tab < count; tab++) {
    const name = unicode(`Sheet${tab + 1}`);
    try {
      expect(doc.InsertTab(tab, name)).toBe(true);
    } finally {
      name.dispose();
    }
  }
  render(<CalcWorkbench {...active} />);
  return { ...active, doc };
}

/** Reads the original workbook sheet names. @param doc - Active document. @returns Sheet names in index order. */
function names(doc: ScDocument): string[] {
  const result: string[] = [];
  for (let tab = 0; tab < doc.GetTableCount(); tab++) {
    const sheet = doc.FetchTable(tab);
    assert(sheet);
    result.push(text(sheet.GetName()));
  }
  return result;
}

/** Opens a connected command in the original Sheet menu. @param label - Visible command label. @returns Nothing. */
function openSheetCommand(label: string): void {
  fireEvent.click(screen.getByRole("menuitem", { name: "Sheet" }));
  fireEvent.click(screen.getByRole("menuitem", { name: label }));
}

/** Accepts a modal through its actual default button. @param dialog - Modal title. @returns Completion. */
async function accept(dialog: string): Promise<void> {
  await act(
    /** Dispatches the asynchronous UI completion. @returns Nothing. */ async () => {
      fireEvent.click(
        within(screen.getByRole("dialog", { name: dialog })).getByRole("button", { name: "OK" }),
      );
    },
  );
}

it("inserts three default sheets before the current tab as in native Go to Sheet setup", /** Exercises native position, count and generated names. @returns Completion. */ async () => {
  const { doc, controller } = mount();
  openSheetCommand("Insert Sheet…");
  fireEvent.keyDown(screen.getByRole("dialog", { name: "Insert Sheet" }), { key: "Escape" });
  await act(/** Settles the cancelled native request. @returns Completion. */ async () => {});
  expect(screen.queryByRole("dialog", { name: "Insert Sheet" })).toBeNull();
  expect(names(doc)).toEqual(["Sheet1"]);
  for (let index = 2; index <= 4; index++) {
    openSheetCommand("Insert Sheet…");
    const dialog = within(screen.getByRole("dialog", { name: "Insert Sheet" }));
    expect(dialog.getByRole("radio", { name: "Before current sheet" })).toBeChecked();
    expect(dialog.getByRole("radio", { name: "New sheet" })).toBeChecked();
    expect(dialog.getByRole("spinbutton", { name: "No. of sheets" })).toHaveValue(1);
    expect(dialog.getByRole("textbox", { name: "Name" })).toHaveValue(`Sheet${index}`);
    await accept("Insert Sheet");
    expect(controller.viewData.GetTabNumber()).toBe(0);
  }
  expect(names(doc)).toEqual(["Sheet4", "Sheet3", "Sheet2", "Sheet1"]);
});

it("inserts a marked group in one action and preserves inter-sheet references in both history directions", /** Covers group defaults and the original reference ownership. @returns Completion. */ async () => {
  const { doc, controller } = mount(3);
  const formula = unicode("=$Sheet3.$A$1");
  try {
    act(
      /** Places a cross-sheet formula in the sheet that will move. @returns Nothing. */ () => {
        doc.SetValue(new ScAddress(0, 0, 2), 19);
        doc.SetString(new ScAddress(0, 0, 0), formula);
        controller.SelectTab(2, true);
        controller.SelectTab(0, true);
      },
    );
  } finally {
    formula.dispose();
  }
  fireEvent.contextMenu(screen.getByRole("tab", { name: "Sheet1" }));
  fireEvent.click(
    within(screen.getByRole("menu", { name: "Calc sheet context menu" })).getByRole("menuitem", {
      name: "Insert Sheet…",
    }),
  );
  const dialog = within(screen.getByRole("dialog", { name: "Insert Sheet" }));
  expect(controller.viewData.GetTabNumber()).toBe(0);
  expect([...controller.viewData.GetMarkData().GetSelectedTabs()]).toEqual([0, 2]);
  fireEvent.click(dialog.getByRole("radio", { name: "After current sheet" }));
  const count = dialog.getByRole("spinbutton", { name: "No. of sheets" });
  const name = dialog.getByRole("textbox", { name: "Name" });
  expect(count).toHaveValue(2);
  expect(name).toBeDisabled();
  expect(name).toHaveValue("Sheet...");
  fireEvent.change(count, { target: { value: "1" } });
  expect(name).toBeEnabled();
  expect(name).toHaveValue("Sheet4");
  fireEvent.change(count, { target: { value: "2" } });
  await accept("Insert Sheet");
  expect(names(doc)).toEqual(["Sheet1", "Sheet4", "Sheet5", "Sheet2", "Sheet3"]);
  expect(controller.shell.GetUndoManager().GetUndoActionCount()).toBe(1);
  expect(doc.GetValue(new ScAddress(0, 0, 0))).toBe(19);
  act(
    /** Undoes the entire inserted range. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
    },
  );
  expect(names(doc)).toEqual(["Sheet1", "Sheet2", "Sheet3"]);
  expect(doc.GetValue(new ScAddress(0, 0, 0))).toBe(19);
  act(
    /** Restores both names and their reference shifts. @returns Nothing. */ () => {
      expect(controller.Redo()).toBe(true);
    },
  );
  expect(names(doc)).toEqual(["Sheet1", "Sheet4", "Sheet5", "Sheet2", "Sheet3"]);
  expect(doc.GetValue(new ScAddress(0, 0, 0))).toBe(19);
});

it("validates the insert draft and places an after insertion beyond attached scenario sheets", /** Checks syntax warning and native placement around scenarios. @returns Completion. */ async () => {
  const { doc } = mount(3);
  doc.FetchTable(1)?.SetScenario(true);
  openSheetCommand("Insert Sheet…");
  const dialog = within(screen.getByRole("dialog", { name: "Insert Sheet" }));
  fireEvent.click(dialog.getByRole("radio", { name: "After current sheet" }));
  const name = dialog.getByRole("textbox", { name: "Name" });
  fireEvent.change(name, { target: { value: "bad/name" } });
  await accept("Insert Sheet");
  expect(screen.getByRole("alertdialog", { name: "Invalid sheet name." })).toBeVisible();
  fireEvent.click(
    within(screen.getByRole("alertdialog", { name: "Invalid sheet name." })).getByRole("button", {
      name: "OK",
    }),
  );
  expect(name).toHaveValue("bad/name");
  fireEvent.change(name, { target: { value: "Following" } });
  await accept("Insert Sheet");
  expect(names(doc)).toEqual(["Sheet1", "Sheet2", "Following", "Sheet3"]);
});

it("records the native single-sheet dialog request before reporting a duplicate", /** Preserves command completion ordering and the native document error. @returns Completion. */ async () => {
  const { doc, frame } = mount();
  const request = new SfxRequest(26269);
  act(
    /** Executes a caller-owned native insertion request. @returns Nothing. */ () => {
      frame.GetDispatcher().ExecuteRequest(request);
    },
  );
  const dialog = within(screen.getByRole("dialog", { name: "Insert Sheet" }));
  fireEvent.change(dialog.getByRole("textbox", { name: "Name" }), { target: { value: "Sheet1" } });
  await accept("Insert Sheet");
  expect(request.IsDone()).toBe(true);
  expect(names(doc)).toEqual(["Sheet1"]);
  expect(screen.getByRole("alert")).toHaveTextContent("The table could not be inserted.");
});

it("opens the native Append Sheet name, retries a duplicate and adds a default sheet with the plus button", /** Ports the native Add dialog default and tests direct append history. @returns Completion. */ async () => {
  const { doc, controller } = mount();
  openSheetCommand("Insert Sheet at End…");
  const name = screen.getByRole("textbox", { name: "Name" });
  expect(name).toHaveValue("Sheet2");
  fireEvent.change(name, { target: { value: "Sheet1" } });
  await accept("Append Sheet");
  expect(names(doc)).toEqual(["Sheet1"]);
  fireEvent.click(
    within(screen.getByRole("alertdialog", { name: "Invalid sheet name." })).getByRole("button", {
      name: "OK",
    }),
  );
  fireEvent.change(screen.getByRole("textbox", { name: "Name" }), { target: { value: "Archive" } });
  await accept("Append Sheet");
  expect(names(doc)).toEqual(["Sheet1", "Archive"]);
  fireEvent.click(screen.getByRole("button", { name: "Insert Sheet" }));
  expect(names(doc)).toEqual(["Sheet1", "Archive", "Sheet3"]);
  expect(screen.queryByRole("dialog")).toBeNull();
  act(
    /** Reconciles active tab after undoing the final sheet. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
      expect(controller.viewData.GetTabNumber()).toBe(1);
    },
  );
  expect(names(doc)).toEqual(["Sheet1", "Archive"]);
  act(
    /** Reselects the native appended sheet on redo. @returns Nothing. */ () => {
      expect(controller.Redo()).toBe(true);
      expect(controller.viewData.GetTabNumber()).toBe(2);
    },
  );
  expect(names(doc)).toEqual(["Sheet1", "Archive", "Sheet3"]);
});

it("routes native typed names and insertion indices with count-based name generation", /** Checks argument completeness, default generation and collision suffixes. @returns Nothing. */ () => {
  const { frame, doc } = mount();
  const dispatch = frame.GetDispatcher();
  expect(dispatch.QueryDispatch(".uno:Insert")?.slot.slotId).toBe(26269);
  expect(dispatch.QueryDispatch(".uno:Add")?.slot.slotId).toBe(26362);
  act(
    /** Exercises both native argument-bearing paths. @returns Nothing. */ () => {
      dispatch.Execute(".uno:Insert", { Name: "Ignored" });
      expect(names(doc)).toEqual(["Sheet1"]);
      dispatch.Execute(".uno:Insert", { Name: "sheet1", Index: 1 });
      dispatch.Execute(".uno:Insert", { Name: "bad/name", Index: 0 });
      dispatch.Execute(".uno:Add", { Name: "End" });
    },
  );
  expect(names(doc)).toEqual(["sheet1_2", "Sheet1", "Sheet3", "End"]);
  expect(screen.queryByRole("dialog")).toBeNull();
});
