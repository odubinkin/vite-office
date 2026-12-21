/** @fileoverview Original Duplicate Sheet menu, sheet references, Navigator names and history. */
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, assert, expect, it } from "vitest";
import { text, unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { Color } from "../../../tools/inc/color";
import { ScAddress, ScRange } from "../../inc/address";
import { ScScenarioFlags } from "../../inc/global";
import type { ScDocument } from "../../inc/document";
import { ScRangeData } from "../../source/core/tool/rangenam";
import { ScChangeTrack } from "../../source/core/tool/chgtrack";
import { ScDBData } from "../../source/core/tool/dbdata";
import { ScDocProtection, ScTableProtection } from "../../source/core/data/tabprotection";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

let current: ReturnType<typeof createCalcSession> | undefined;

afterEach(
  /** Releases the attached Calc view and its history. @returns Nothing. */ () => {
    cleanup();
    current?.Close();
    current = undefined;
  },
);

/** Opens a workbook with the desired ordered sheets. @param count - Number of original sheets. @returns Native view and workbook. */
function mount(count = 1) {
  current = createCalcSession();
  const doc = current.controller.shell.GetDocument();
  for (let index = 1; index < count; index++) {
    const name = unicode(`Sheet${index + 1}`);
    try {
      assert(doc.InsertTab(index, name));
    } finally {
      name.dispose();
    }
  }
  render(<CalcWorkbench {...current} />);
  return { ...current, doc };
}

/** Reads the current sheet names in tab order and releases the owned names. @param doc - Active workbook. @returns Sheet names. */
function sheetNames(doc: ScDocument): string[] {
  const names = doc.GetAllTableNames();
  try {
    return names.map(
      /** Projects one native tab name. @param name - Tab name. @returns Visible label. */ (name) =>
        text(name),
    );
  } finally {
    for (const name of names) name.dispose();
  }
}

/** Writes a live formula to the actual document. @param doc - Workbook. @param col - Output column. @param tab - Worksheet. @param source - Formula. @returns Nothing. */
function putFormula(doc: ScDocument, col: number, tab: number, source: string): void {
  const value = unicode(source);
  try {
    doc.SetFormula(new ScAddress(col, 0, tab), value, doc.GetGrammar());
  } finally {
    value.dispose();
  }
}

/** Dispatches and flushes one original command. @param url - Native command. @returns Nothing. */
async function dispatch(url: string): Promise<void> {
  await act(
    /** Updates the command frame and mounted worksheet. @returns Nothing. */ async () => {
      current?.frame.GetDispatcher().Execute(url);
    },
  );
}

it("ports tdf150307 and tdf150829 Navigator names through duplicate, delete, and undo", /** Runs the original independent named range browser operations. @returns Completion. */ async () => {
  const { doc } = mount();
  await dispatch(".uno:AddName");
  const dialog = within(screen.getByRole("dialog", { name: "Define Name" }));
  fireEvent.change(dialog.getByRole("textbox", { name: "Name" }), { target: { value: "Test" } });
  await act(
    /** Confirms the original add-range dialog. @returns Completion. */ async () => {
      fireEvent.click(dialog.getByRole("button", { name: "Add" }));
    },
  );
  fireEvent.keyDown(screen.getByRole("grid"), { key: "F5", code: "F5" });
  const nav = within(screen.getByRole("complementary", { name: "Calc Navigator" }));
  fireEvent.keyDown(nav.getByRole("treeitem", { name: "Range names" }), { key: "Enter" });
  expect(nav.getByRole("treeitem", { name: /^Test$/ })).toBeVisible();
  fireEvent.click(screen.getByRole("menuitem", { name: "Sheet" }));
  fireEvent.click(screen.getByRole("menuitem", { name: "Duplicate Sheet" }));
  expect(sheetNames(doc)).toEqual(["Sheet1", "Sheet1_2"]);
  expect(nav.getByRole("treeitem", { name: "Test (Sheet1_2)" })).toBeVisible();
  await dispatch(".uno:Remove");
  expect(sheetNames(doc)).toEqual(["Sheet1"]);
  expect(nav.queryByRole("treeitem", { name: "Test (Sheet1_2)" })).toBeNull();
  await dispatch(".uno:DuplicateSheet");
  expect(nav.getByRole("treeitem", { name: "Test (Sheet1_2)" })).toBeVisible();
  await dispatch(".uno:Undo");
  expect(sheetNames(doc)).toEqual(["Sheet1"]);
  expect(nav.queryByRole("treeitem", { name: "Test (Sheet1_2)" })).toBeNull();
  await dispatch(".uno:Redo");
  expect(nav.getByRole("treeitem", { name: "Test (Sheet1_2)" })).toBeVisible();
});

it("copies marked sheets in order with independent names, formulas and sheet metadata", /** Checks the source copy gates and grouped browser history. @returns Completion. */ async () => {
  const { doc, controller, frame } = mount(3);
  const base = doc.FetchTable(0);
  assert(base);
  doc.SetValue(new ScAddress(0, 0, 0), 7);
  doc.SetValue(new ScAddress(0, 0, 2), 19);
  const first = new ScRangeData(doc, "Local", new ScAddress(0, 0, 0));
  first.CompileRangeData("$Sheet1.$A$1", doc.GetGrammar());
  assert(doc.GetRangeName(0)?.insert(first));
  const global = new ScRangeData(doc, "GlobalBase", new ScAddress(0, 0, 0));
  global.CompileRangeData("$Sheet1.$A$1", doc.GetGrammar());
  assert(doc.GetRangeName()?.insert(global));
  putFormula(doc, 1, 0, "=Local+GlobalBase+Sheet3.A1");
  putFormula(doc, 2, 2, "=Sheet1.A1+A1");
  const databases = doc.GetDBCollection().getNamedDBs();
  assert(databases.insert(new ScDBData("SourceData", new ScRange(0, 0, 0))));
  putFormula(doc, 3, 0, "=SUM(SourceData)");
  const protection = new ScTableProtection();
  protection.setProtected(true);
  base.SetProtection(protection);
  base.SetLayoutRTL(true);
  base.SetTabBgColor(new Color(0xa1b2c3));
  base.SetRowBreak(12, false, true);
  base.AddPrintRange(new ScRange(0, 0, 0, 4, 5, 0));
  controller.GetViewShell().SelectTables([0, 2]);
  controller.SyncSheetView();
  expect(frame.GetDispatcher().QueryDispatch(".uno:DuplicateSheet")?.slot.slotId).toBe(26369);
  await dispatch(".uno:DuplicateSheet");
  expect(sheetNames(doc)).toEqual(["Sheet1", "Sheet1_2", "Sheet3_2", "Sheet2", "Sheet3"]);
  expect(controller.viewData.GetTabNumber()).toBe(1);
  const copy = doc.FetchTable(1);
  assert(copy);
  expect(copy.IsProtected()).toBe(true);
  expect(copy.IsLayoutRTL()).toBe(true);
  expect(copy.GetTabBgColor().equals(base.GetTabBgColor())).toBe(true);
  expect(copy.HasRowManualBreak(12)).toBe(true);
  expect(copy.GetPrintRange(0)?.aStart.Tab()).toBe(1);
  expect(doc.GetRangeName(1)?.findByUpperName("GLOBALBASE")).toBeDefined();
  doc.SetValue(new ScAddress(0, 0, 1), 11);
  doc.SetValue(new ScAddress(0, 0, 2), 29);
  expect(doc.GetValue(new ScAddress(1, 0, 0))).toBe(33);
  expect(doc.GetValue(new ScAddress(1, 0, 1))).toBe(41);
  expect(doc.GetValue(new ScAddress(2, 0, 2))).toBe(36);
  expect(databases.findByUpperName("SOURCEDATA_2")?.GetArea().aStart.Tab()).toBe(1);
  expect(doc.GetValue(new ScAddress(3, 0, 0))).toBe(7);
  expect(doc.GetValue(new ScAddress(3, 0, 1))).toBe(7);
  expect(controller.shell.GetUndoManager().GetUndoAction()?.GetComment()).toBe("Copy Sheet");
  await dispatch(".uno:Undo");
  expect(sheetNames(doc)).toEqual(["Sheet1", "Sheet2", "Sheet3"]);
  expect(doc.GetValue(new ScAddress(2, 0, 2))).toBe(26);
  expect(databases.findByUpperName("SOURCEDATA_2")).toBeNull();
  await dispatch(".uno:Redo");
  expect(databases.findByUpperName("SOURCEDATA_2")?.GetArea().aStart.Tab()).toBe(1);
  expect(sheetNames(doc)).toEqual(["Sheet1", "Sheet1_2", "Sheet3_2", "Sheet2", "Sheet3"]);
  expect(doc.GetValue(new ScAddress(1, 0, 1))).toBe(33);
});

it("opens the same Duplicate Sheet slot through the tab context menu", /** Copies the clicked unselected worksheet. @returns Nothing. */ () => {
  const { doc } = mount(2);
  fireEvent.contextMenu(screen.getByRole("tab", { name: "Sheet2" }));
  const popup = within(screen.getByRole("menu", { name: "Calc sheet context menu" }));
  fireEvent.click(popup.getByRole("menuitem", { name: "Duplicate Sheet" }));
  expect(sheetNames(doc)).toEqual(["Sheet1", "Sheet2", "Sheet2_2"]);
});

it("disables duplication when workbook protection or change tracking is active", /** Checks the native slot state and leaves the document unchanged. @returns Completion. */ async () => {
  const { doc, frame } = mount();
  const dispatcher = frame.GetDispatcher();
  const protection = new ScDocProtection();
  protection.setProtected(true);
  doc.SetDocProtection(protection);
  expect(dispatcher.QueryState(".uno:DuplicateSheet").enabled).toBe(false);
  await dispatch(".uno:DuplicateSheet");
  expect(sheetNames(doc)).toEqual(["Sheet1"]);
  doc.SetDocProtection();
  expect(dispatcher.QueryState(".uno:DuplicateSheet").enabled).toBe(true);
  doc.SetChangeTrack(new ScChangeTrack(doc));
  expect(dispatcher.QueryState(".uno:DuplicateSheet").enabled).toBe(false);
  await dispatch(".uno:DuplicateSheet");
  expect(sheetNames(doc)).toEqual(["Sheet1"]);
});

it("preserves the original hidden scenario settings difference between copy and redo", /** Copies a hidden scenario whose original index shifts, then exercises history. @returns Completion. */ async () => {
  const { doc, controller } = mount(4);
  const scenario = doc.FetchTable(3);
  assert(scenario);
  scenario.SetScenario(true);
  scenario.SetScenarioData("Sensitivity", new Color(0xa1b2c3), ScScenarioFlags.CopyAll);
  scenario.SetVisible(false);
  controller.GetViewShell().SelectTables([0, 2]);
  controller.SyncSheetView();
  await dispatch(".uno:DuplicateSheet");
  expect(sheetNames(doc)).toEqual([
    "Sheet1",
    "Sheet1_2",
    "Sheet3_2",
    "Sheet4_2",
    "Sheet2",
    "Sheet3",
    "Sheet4",
  ]);
  expect(doc.IsVisible(3)).toBe(true);
  expect(doc.FetchTable(3)?.IsScenario()).toBe(false);
  await dispatch(".uno:Undo");
  await dispatch(".uno:Redo");
  expect(doc.IsVisible(3)).toBe(false);
  expect(doc.FetchTable(3)?.IsScenario()).toBe(true);
  expect(doc.FetchTable(3)?.GetScenarioData().comment).toBe("Sensitivity");
});

it("replays the original sheet view relocation on redo", /** Verifies distinct cursor positions survive copy, undo and native replay. @returns Completion. */ async () => {
  const { controller } = mount(2);
  const view = controller.GetViewShell();
  view.SetTabNo(1, true);
  controller.viewData.SetCurX(5);
  view.SetTabNo(0, true);
  controller.viewData.SetCurX(2);
  await dispatch(".uno:DuplicateSheet");
  expect(controller.viewData.GetCurXForTab(0)).toBe(2);
  expect(controller.viewData.GetCurXForTab(1)).toBe(2);
  expect(controller.viewData.GetCurXForTab(2)).toBe(5);
  await dispatch(".uno:Undo");
  await dispatch(".uno:Redo");
  expect(controller.viewData.GetCurXForTab(0)).toBe(5);
  expect(controller.viewData.GetCurXForTab(1)).toBe(2);
});
