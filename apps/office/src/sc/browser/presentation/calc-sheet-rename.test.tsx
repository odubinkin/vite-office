/** @fileoverview Native Calc sheet rename, its input warning and Navigator state. */
import { readFileSync } from "node:fs";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { text, unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { createDocument } from "../../../sfx2/source/doc/objsh";
import { DocumentArchive } from "../../../package/source/zippackage/document-archive";
import { ScAddress } from "../../inc/address";
import { ScTableProtection } from "../../source/core/data/tabprotection";
import { readOdsDocument, writeOdsDocument } from "../../source/filter/xml/xmlwrap";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

let session: ReturnType<typeof createCalcSession> | undefined;
afterEach(
  /** Releases mounted Calc windows and workbook resources. @returns Nothing. */ () => {
    cleanup();
    session?.Close();
    session = undefined;
  },
);

/** Resolves the current rename input. @returns Dialog input. */
function renameInput(): HTMLInputElement {
  return within(screen.getByRole("dialog", { name: "Rename Sheet" })).getByRole("textbox", {
    name: "Name",
  });
}

/** Responds to the displayed original string or warning dialog. @param button - Native caption. @param dialog - Optional warning. @returns Completion. */
async function respond(
  button: string,
  dialog = screen.getByRole("dialog", { name: "Rename Sheet" }),
): Promise<void> {
  await act(
    /** Signals the native async dialog result. @returns Completion. */ async () => {
      fireEvent.click(within(dialog).getByRole("button", { name: button }));
    },
  );
}

it("ports native Rename Sheet, input warning and retry interactions", /** Runs both rename acceptance cases through the actual workbench. @returns Completion. */ async () => {
  const calc = createCalcSession();
  session = calc;
  render(<CalcWorkbench {...calc} />);
  const dispatcher = calc.frame.GetDispatcher();
  expect(dispatcher.QueryDispatch(".uno:RenameTable")?.slot.slotId).toBe(26358);
  fireEvent.click(screen.getByRole("menuitem", { name: "Sheet" }));
  fireEvent.click(screen.getByRole("menuitem", { name: /Rename Sheet/u }));
  expect(renameInput()).toHaveValue("Sheet1");
  expect(renameInput().selectionEnd).toBe(renameInput().value.length);
  fireEvent.change(renameInput(), { target: { value: "NewName" } });
  await respond("OK");
  const tab = screen.getByRole("tab", { name: "NewName" });
  fireEvent.doubleClick(tab);
  expect(renameInput()).toHaveValue("NewName");
  await respond("Cancel");
  fireEvent.contextMenu(tab);
  fireEvent.click(
    within(screen.getByRole("menu", { name: "Calc sheet context menu" })).getByRole("menuitem", {
      name: /Rename Sheet/u,
    }),
  );
  fireEvent.change(renameInput(), { target: { value: "NewName**" } });
  await respond("OK");
  const warning = screen.getByRole("alertdialog", { name: "Invalid sheet name." });
  expect(warning).toBeVisible();
  await respond("OK", warning);
  expect(renameInput()).toHaveValue("NewName**");
  await respond("Cancel");
  fireEvent.doubleClick(tab);
  expect(renameInput()).toHaveValue("NewName");
  await respond("Cancel");
});

it("ports the native Navigator rename assertions for sheets, local scopes and comments", /** Reads the pinned original Navigator fixture and tests live state and history. @returns Completion. */ async () => {
  const calc = createCalcSession();
  session = calc;
  const bytes = new Uint8Array(
    readFileSync("../../vendor/libreoffice-reference/sc/qa/uitest/data/navigator.ods"),
  );
  const archive = await DocumentArchive.open(bytes);
  const content = await archive.readTextEntry("content.xml");
  const doc = await readOdsDocument({
    format: "xml",
    files: {
      mimetype: await archive.readTextEntry("mimetype"),
      "content.xml": content.replace(/ table:formula="of:=(?:SHEET\(\)|FORMULA\()[^"]*"/gu, ""),
      "styles.xml": await archive.readTextEntry("styles.xml"),
      "META-INF/manifest.xml": await archive.readTextEntry("META-INF/manifest.xml"),
    },
  });
  calc.controller.shell.ReplaceDocument(
    doc,
    createDocument({ id: "calc-navigator-rename", suiteId: "calc", title: "Navigator" }),
    { kind: "input", name: "Navigator.ods", source: { kind: "external", reference: {} } },
  );
  render(<CalcWorkbench {...calc} />);
  fireEvent.keyDown(screen.getByRole("grid"), { key: "F5", code: "F5" });
  const navigator = within(screen.getByRole("complementary", { name: "Calc Navigator" }));
  fireEvent.keyDown(navigator.getByRole("treeitem", { name: "Sheets" }), { key: "Enter" });
  fireEvent.keyDown(navigator.getByRole("treeitem", { name: "Range names" }), { key: "Enter" });
  fireEvent.keyDown(navigator.getByRole("treeitem", { name: "Comments" }), { key: "Enter" });
  expect(navigator.getByRole("treeitem", { name: "Sheet1" })).toBeVisible();
  expect(navigator.getByRole("treeitem", { name: "S2" })).toBeVisible();
  expect(navigator.getByRole("treeitem", { name: "first (Sheet1)" })).toBeVisible();
  expect(navigator.getByRole("treeitem", { name: "second (Sheet1)" })).toBeVisible();
  expect(navigator.getByRole("treeitem", { name: "Test Comment" })).toBeVisible();
  act(
    /** Performs the same native dialog invocation as the original test. @returns Nothing. */ () => {
      calc.frame.GetDispatcher().Execute(".uno:RenameTable");
    },
  );
  fireEvent.change(renameInput(), { target: { value: "S1" } });
  await respond("OK");
  expect(navigator.getByRole("treeitem", { name: "S1" })).toBeVisible();
  expect(navigator.getByRole("treeitem", { name: "first (S1)" })).toBeVisible();
  expect(navigator.getByRole("treeitem", { name: "second (S1)" })).toBeVisible();
  act(
    /** Restores the name and range labels while retaining the workbook. @returns Nothing. */ () => {
      expect(calc.controller.Undo()).toBe(true);
    },
  );
  expect(navigator.getByRole("treeitem", { name: "Sheet1" })).toBeVisible();
  act(
    /** Replays the sheet name change. @returns Nothing. */ () => {
      expect(calc.controller.Redo()).toBe(true);
    },
  );
  expect(navigator.getByRole("treeitem", { name: "first (S1)" })).toBeVisible();
  fireEvent.doubleClick(navigator.getByRole("treeitem", { name: "first (S1)" }));
  expect(calc.controller.addressText).toBe("first (S1)");
  const box = screen.getByRole("textbox", { name: "Name Box" });
  fireEvent.change(box, { target: { value: "E7:G9" } });
  fireEvent.keyDown(box, { key: "Enter" });
  fireEvent.doubleClick(navigator.getByRole("treeitem", { name: "Test Comment" }));
  expect(box).toHaveValue("E7:G9");
  const position = calc.controller.Position();
  expect(position.GetVars()).toEqual([5, 7, 0]);
  expect(doc.GetNote(position)?.GetText()).toBe("Test Comment");
  expect(doc.GetNote(position)?.IsCaptionShown()).toBe(true);
  expect(doc.IsBlockEditable(0, 5, 7, 5, 7)).toBe(true);
  const editor = screen.getByRole("textbox", { name: "Comment text" });
  expect(editor).toHaveValue("Test Comment");
  expect(editor).toHaveFocus();
  fireEvent.keyDown(editor, { key: "Escape" });
  const reopened = await readOdsDocument(await writeOdsDocument(doc));
  try {
    const sheet = reopened.FetchTable(0);
    if (!sheet) throw new Error("Missing renamed sheet");
    expect(text(sheet.GetName())).toBe("S1");
    expect(reopened.GetRangeName(0)?.findByUpperName("FIRST")).toBeDefined();
  } finally {
    reopened.Dispose();
  }
});

it("keeps the native Name Index behavior and recalculates the original formula reference", /** Verifies macro dispatch, protection and live cross-tab formula references. @returns Completion. */ async () => {
  const calc = createCalcSession();
  session = calc;
  const { controller } = calc;
  controller.InsertSheet();
  controller.SelectTab(0);
  const doc = controller.shell.GetDocument();
  const target = new ScAddress(0, 0, 1);
  const source = new ScAddress(0, 0, 0);
  const expression = unicode("=$Sheet2.$A$1");
  try {
    doc.SetString(source, expression);
  } finally {
    expression.dispose();
  }
  doc.SetValue(target, 8);
  const protection = new ScTableProtection();
  protection.setProtected(true);
  doc.SetTabProtection(1, protection);
  const dispatcher = calc.frame.GetDispatcher();
  expect(dispatcher.QueryDispatch(".uno:Name")?.slot.slotId).toBe(26359);
  const renamed = dispatcher.Execute(".uno:Name", { Name: "Data Sheet", Index: 2 });
  if (renamed.status !== "executed") throw new Error("Name command did not execute");
  expect(await renamed.value).toBe(true);
  expect(doc.GetValue(source)).toBe(8);
  doc.SetValue(target, 12);
  expect(doc.GetValue(source)).toBe(12);
  controller.SelectTab(1);
  expect(dispatcher.QueryState(".uno:RenameTable").enabled).toBe(false);
  expect(dispatcher.QueryState(".uno:Name").value).toBe("Data Sheet");
  expect(controller.Undo()).toBe(true);
  expect(dispatcher.QueryState(".uno:Name").value).toBe("Sheet2");
  expect(controller.Redo()).toBe(true);
  expect(dispatcher.QueryState(".uno:Name").value).toBe("Data Sheet");
  controller.SelectTab(0);
  controller.SelectTab(1, true);
  expect(dispatcher.QueryState(".uno:RenameTable").enabled).toBe(false);
});
