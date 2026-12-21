/** @fileoverview Mounted Calc applies saved scenario marks, contents and history. */
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, assert, expect, it } from "vitest";
import { createDocument } from "../../../sfx2/source/doc/objsh";
import { text, unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { FormulaError } from "../../../formula/inc/errorcodes";
import { FormulaGrammar } from "../../../formula/inc/grammar";
import { ScAddress, ScRange } from "../../inc/address";
import { ScScenarioFlags } from "../../inc/global";
import { ScDBData } from "../../source/core/tool/dbdata";
import { ScTableProtection } from "../../source/core/data/tabprotection";
import { readOdsDocument, writeOdsDocument } from "../../source/filter/xml/xmlwrap";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

let active: ReturnType<typeof createCalcSession> | undefined;
afterEach(
  /** Releases the active workbook and its history snapshots. @returns Nothing. */ () => {
    cleanup();
    active?.Close();
    active = undefined;
  },
);

/** Encodes a row in the marked B1:B4 range from LibreOffice's scenario UI fixture. @param cell - Original cell XML. @returns Worksheet row. */
function row(cell: string): string {
  return `<table:table-row><table:table-cell/>${cell}</table:table-row>`;
}

/** Produces a numeric table cell with optional native formula or note. @param value - Displayed scalar. @param body - Native content subtree. @param formula - ODF formula when authored. @returns ODF cell. */
function valueCell(value: number, body = "", formula?: string): string {
  return `<table:table-cell office:value-type="float" office:value="${value}"${formula ? ` table:formula="${formula}"` : ""}>${body}</table:table-cell>`;
}

/** Mounts a saved workbook with two alternatives and one independent active range. @returns Live scenario document and session. */
async function mount() {
  const odf = "urn:oasis:names:tc:opendocument:xmlns";
  const cellNote = "<office:annotation><text:p>Base note</text:p></office:annotation>";
  const base = [
    valueCell(11, cellNote),
    valueCell(22, "", "of:=[.B1]*2"),
    valueCell(99),
    valueCell(5),
  ]
    .map(row)
    .join("");
  const alpha = [valueCell(7), valueCell(14, "", "of:=[.B1]*2"), valueCell(33), valueCell(5)]
    .map(row)
    .join("");
  const beta = [
    valueCell(4),
    valueCell(
      5,
      "<office:annotation><text:p>Beta note</text:p></office:annotation>",
      "of:=[.B1]+1",
    ),
    "<table:table-cell/>",
    valueCell(6),
  ]
    .map(row)
    .join("");
  const settings = 'table:scenario-ranges="Base.B1:Base.B4" table:display-border="true"';
  const xml = `<office:document-content xmlns:office="${odf}:office:1.0" xmlns:table="${odf}:table:1.0" xmlns:text="${odf}:text:1.0" xmlns:of="${odf}:of:1.2" office:version="1.3"><office:body><office:spreadsheet>
<table:table table:name="Base">${base}</table:table>
<table:table table:name="A1"><table:scenario ${settings} table:copy-back="true" table:is-active="true" table:comment="First"/>${alpha}</table:table>
<table:table table:name="B1"><table:scenario ${settings} table:copy-back="false" table:is-active="false" table:comment="Second"/>${beta}</table:table>
<table:table table:name="Independent"><table:scenario table:scenario-ranges="Base.D2:Base.D3" table:display-border="false" table:is-active="true" table:comment="Independent range"/></table:table>
<table:table table:name="Other"/>
<table:table table:name="Other scenario"><table:scenario ${settings}/></table:table>
</office:spreadsheet></office:body></office:document-content>`;
  const doc = await readOdsDocument({
    format: "xml",
    files: {
      mimetype: "application/vnd.oasis.opendocument.spreadsheet",
      "content.xml": xml,
      "META-INF/manifest.xml": `<manifest:manifest xmlns:manifest="${odf}:manifest:1.0"><manifest:file-entry manifest:full-path="/" manifest:media-type="application/vnd.oasis.opendocument.spreadsheet"/><manifest:file-entry manifest:full-path="content.xml" manifest:media-type="text/xml"/></manifest:manifest>`,
    },
  });
  const session = createCalcSession();
  active = session;
  session.controller.shell.ReplaceDocument(
    doc,
    createDocument({ id: "calc-scenarios", suiteId: "calc", title: "Scenarios" }),
    { kind: "input", name: "Scenarios.ods", source: { kind: "external", reference: {} } },
  );
  render(<CalcWorkbench {...session} />);
  return { doc, session };
}

it("switches saved scenarios in the frame and restores two-way content on Undo and Redo", /** Exercises the importer, grid picker, copy-back and native history on B1:B4. @returns Completion. */ async () => {
  const { doc, session } = await mount();
  const picker = screen.getByRole("combobox", { name: "Scenario for B1:B4" });
  const frame = picker.closest("[data-calc-scenario-frame]");
  assert(frame instanceof HTMLElement);
  expect(within(frame).getByText("A1", { selector: "span" })).toBeInTheDocument();
  expect(within(picker).getByRole("option", { name: "B1" })).toBeInTheDocument();
  expect(within(picker).queryByRole("option", { name: "Other scenario" })).toBeNull();
  expect(screen.queryByRole("combobox", { name: "Scenario for D2:D3" })).toBeNull();

  const b1 = new ScAddress(1, 0, 0);
  const b2 = new ScAddress(1, 1, 0);
  const b3 = new ScAddress(1, 2, 0);
  const savedA1 = new ScAddress(1, 0, 1);
  fireEvent.change(picker, { target: { value: "B1" } });
  expect(within(frame).getByText("B1", { selector: "span" })).toBeInTheDocument();
  expect(doc.GetValue(b1)).toBe(4);
  expect(doc.GetValue(b2)).toBe(5);
  expect(doc.GetRefCellValue(b3).isEmpty()).toBe(true);
  expect(doc.GetNote(b1)).toBeNull();
  expect(doc.GetNote(b2)?.GetText()).toBe("Beta note");
  expect(doc.GetValue(savedA1)).toBe(11);
  expect(doc.IsScenario(2)).toBe(true);
  expect(doc.FetchTable(1)?.IsActiveScenario()).toBe(false);
  expect(doc.FetchTable(2)?.IsActiveScenario()).toBe(true);
  expect(doc.FetchTable(3)?.IsActiveScenario()).toBe(true);

  act(
    /** Reverses the switch and its copy-back side effects. @returns Nothing. */ () =>
      expect(session.controller.Undo()).toBe(true),
  );
  expect(doc.GetValue(b1)).toBe(11);
  expect(doc.GetValue(b2)).toBe(22);
  expect(doc.GetValue(b3)).toBe(99);
  expect(doc.GetValue(savedA1)).toBe(7);
  expect(doc.GetNote(b1)?.GetText()).toBe("Base note");
  expect(doc.FetchTable(1)?.IsActiveScenario()).toBe(true);
  expect(doc.FetchTable(2)?.IsActiveScenario()).toBe(false);
  expect(session.controller.GetViewShell().IsBlockMode()).toBe(true);

  act(
    /** Replays the original source scenario rather than the old widget state. @returns Nothing. */ () =>
      expect(session.controller.Redo()).toBe(true),
  );
  expect(doc.GetValue(b2)).toBe(5);
  expect(doc.GetValue(savedA1)).toBe(11);
  const reopened = await readOdsDocument(await writeOdsDocument(doc));
  try {
    expect(reopened.GetValue(b1)).toBe(4);
    expect(reopened.GetValue(b2)).toBe(5);
    expect(reopened.GetValue(savedA1)).toBe(11);
    expect(reopened.FetchTable(2)?.IsActiveScenario()).toBe(true);
    expect(reopened.GetNote(b2)?.GetText()).toBe("Beta note");
  } finally {
    reopened.Dispose();
  }
});

it("dispatches the native scenario name and rejects protected base cells", /** Exercises slot state, explicit names and protection without changing the scenario owner. @returns Completion. */ async () => {
  const { doc, session } = await mount();
  const dispatcher = session.frame.GetDispatcher();
  expect(dispatcher.QueryDispatch(".uno:SelectScenario")?.slot.slotId).toBe(26391);
  expect(dispatcher.QueryState(".uno:SelectScenario").value).toEqual([
    "A1",
    "First",
    "0",
    "B1",
    "Second",
    "0",
    "Independent",
    "Independent range",
    "0",
  ]);
  const protection = new ScTableProtection();
  protection.setProtected(true);
  doc.SetTabProtection(0, protection);
  act(
    /** Confirms protection rejects the entire scenario before writing back. @returns Nothing. */ () => {
      expect(dispatcher.Execute(".uno:SelectScenario", { Name: "B1" })).toMatchObject({
        status: "executed",
        value: false,
      });
    },
  );
  expect(session.controller.error).toMatch(/Protected cells/u);
  expect(doc.GetValue(new ScAddress(1, 0, 0))).toBe(11);
  expect(doc.FetchTable(1)?.IsActiveScenario()).toBe(true);
  doc.SetTabProtection(0);
  act(
    /** Executes the original parameterized UNO slot. @returns Nothing. */ () => {
      expect(dispatcher.Execute(".uno:SelectScenario?Name:string=B1")).toMatchObject({
        status: "executed",
        value: true,
      });
    },
  );
  expect(doc.GetValue(new ScAddress(1, 0, 0))).toBe(4);
  expect(doc.FetchTable(2)?.IsActiveScenario()).toBe(true);
});

/** Opens the native Scenario Manager slot against the real selection. @param session - Active Calc frame. @returns Modal or question. */
function openScenarioManager(session: ReturnType<typeof createCalcSession>): void {
  act(
    /** Starts the asynchronous slot without awaiting a reply. @returns Nothing. */ () => {
      session.frame.GetDispatcher().Execute(".uno:ScenarioManager");
    },
  );
}

/** Accepts the requested native dialog response. @param dialog - Original dialog. @param label - Response label. @returns Completion. */
async function respond(dialog: HTMLElement, label: string): Promise<void> {
  await act(
    /** Delivers the modal response to the originating request. @returns Nothing. */ async () => {
      fireEvent.click(within(dialog).getByRole("button", { name: label }));
    },
  );
}

it("ports the two native Scenario Manager interactions for B1:B4", /** Creates the two saved scenarios from the original marked range. @returns Completion. */ async () => {
  const session = createCalcSession();
  active = session;
  const doc = session.controller.shell.GetDocument();
  const range = new ScRange(1, 0, 0, 1, 3, 0);
  const other = unicode("Other");
  try {
    expect(doc.InsertTab(1, other)).toBe(true);
  } finally {
    other.dispose();
  }
  doc.SetValue(new ScAddress(0, 0, 1), 41);
  const databases = doc.GetDBCollection().getNamedDBs();
  const otherData = new ScDBData("OtherData", new ScRange(0, 0, 1));
  databases.insert(otherData);
  databases.insert(new ScDBData("ScenarioSource", range));
  const source = new ScAddress(0, 0, 0);
  const formula = unicode("=$Other.$A$1");
  try {
    doc.SetString(source, formula);
  } finally {
    formula.dispose();
  }
  for (let row = 0; row < 4; row++) doc.SetValue(new ScAddress(1, row, 0), 1);
  expect(doc.GetValue(source)).toBe(41);
  render(<CalcWorkbench {...session} />);

  const dispatcher = session.frame.GetDispatcher();
  expect(dispatcher.QueryState(".uno:ScenarioManager").enabled).toBe(false);
  act(
    /** Marks the range from scenarios.py. @returns Nothing. */ () =>
      session.controller.GetViewShell().MarkRange(range, false),
  );
  expect(dispatcher.QueryState(".uno:ScenarioManager").enabled).toBe(true);
  openScenarioManager(session);
  const first = screen.getByRole("dialog", { name: "Create Scenario" });
  const firstFields = within(first);
  expect(firstFields.getByRole("textbox", { name: "Name of Scenario" })).toHaveValue(
    "Sheet1_Scenario_1",
  );
  expect(firstFields.getByRole("checkbox", { name: "Display border" })).toBeChecked();
  expect(firstFields.getByRole("checkbox", { name: "Copy back" })).toBeChecked();
  expect(firstFields.getByRole("checkbox", { name: "Copy entire sheet" })).not.toBeChecked();
  expect(firstFields.getByRole("checkbox", { name: "Prevent changes" })).toBeChecked();
  fireEvent.change(firstFields.getByRole("textbox", { name: "Name of Scenario" }), {
    target: { value: "Other" },
  });
  await respond(first, "OK");
  const warning = screen.getByRole("alertdialog", { name: "Scenario name" });
  expect(warning).toHaveTextContent("This name already exists.");
  await respond(warning, "OK");
  fireEvent.change(firstFields.getByRole("textbox", { name: "Name of Scenario" }), {
    target: { value: " A1 " },
  });
  await respond(first, "OK");
  const firstScenario = doc.FetchTable(1);
  assert(firstScenario);
  expect(text(firstScenario.GetName())).toBe("A1");
  expect(firstScenario.IsActiveScenario()).toBe(true);
  expect(firstScenario.IsVisible()).toBe(false);
  expect(firstScenario.GetScenarioRanges().Combine().aEnd.Row()).toBe(3);
  expect(doc.GetRefCellValue(new ScAddress(0, 0, 1)).isEmpty()).toBe(true);
  expect(doc.GetValue(new ScAddress(1, 3, 1))).toBe(1);
  expect(doc.GetValue(source)).toBe(41);

  expect(otherData.GetArea().aStart.Tab()).toBe(2);
  expect(databases.findByUpperName("SCENARIOSOURCE_2")?.GetArea().aStart.Tab()).toBe(1);
  doc.SetValue(new ScAddress(0, 0, 2), 42);
  expect(doc.GetValue(source)).toBe(42);

  doc.SetValue(new ScAddress(1, 0, 0), 2);
  openScenarioManager(session);
  const second = screen.getByRole("dialog", { name: "Create Scenario" });
  expect(within(second).getByRole("textbox", { name: "Name of Scenario" })).toHaveValue(
    "Sheet1_Scenario_2",
  );
  fireEvent.change(within(second).getByRole("textbox", { name: "Name of Scenario" }), {
    target: { value: "B1" },
  });
  await respond(second, "OK");
  const secondScenario = doc.FetchTable(2);
  assert(secondScenario);
  expect(text(secondScenario.GetName())).toBe("B1");
  expect(secondScenario.IsActiveScenario()).toBe(true);
  expect(doc.GetValue(source)).toBe(42);
  expect(doc.GetValue(new ScAddress(1, 0, 1))).toBe(2);
  expect(firstScenario.IsActiveScenario()).toBe(false);

  act(
    /** Undoes native scenario insertion. @returns Nothing. */ () =>
      expect(session.controller.Undo()).toBe(true),
  );
  expect(doc.GetTableCount()).toBe(3);
  expect(databases.findByUpperName("SCENARIOSOURCE_3")).toBeNull();
  expect(otherData.GetArea().aStart.Tab()).toBe(2);
  expect(firstScenario.IsActiveScenario()).toBe(false);
  expect(doc.GetValue(source)).toBe(42);
  act(
    /** Recreates the second scenario as one operation. @returns Nothing. */ () =>
      expect(session.controller.Redo()).toBe(true),
  );
  expect(doc.GetTableCount()).toBe(4);
  expect(session.controller.viewData.GetTabNumber()).toBe(3);
  expect(doc.GetValue(source)).toBe(42);
  const reopened = await readOdsDocument(await writeOdsDocument(doc));
  try {
    expect(reopened.IsScenario(1)).toBe(true);
    expect(reopened.IsScenario(2)).toBe(true);
    expect(reopened.GetValue(source)).toBe(42);
    expect(reopened.FetchTable(2)?.IsActiveScenario()).toBe(true);
  } finally {
    reopened.Dispose();
  }
});

it("copies a visible entire scenario sheet and extends its protected marks", /** Verifies the alternate native copy mode and the same command on a scenario sheet. @returns Completion. */ async () => {
  const session = createCalcSession();
  active = session;
  const doc = session.controller.shell.GetDocument();
  doc.SetValue(new ScAddress(0, 0, 0), 88);
  doc.SetValue(new ScAddress(1, 0, 0), 10);
  render(<CalcWorkbench {...session} />);
  act(
    /** Selects only B1 for scenario membership. @returns Nothing. */ () =>
      session.controller.GetViewShell().MarkRange(new ScRange(1, 0, 0), false),
  );
  openScenarioManager(session);
  const dialog = screen.getByRole("dialog", { name: "Create Scenario" });
  fireEvent.click(within(dialog).getByRole("checkbox", { name: "Copy entire sheet" }));
  await respond(dialog, "OK");
  const scenario = doc.FetchTable(1);
  assert(scenario);
  expect(scenario.IsVisible()).toBe(true);
  expect(scenario.GetScenarioData().flags & ScScenarioFlags.CopyAll).toBeTruthy();
  expect(session.controller.viewData.GetTabNumber()).toBe(1);
  expect(doc.GetValue(new ScAddress(0, 0, 1))).toBe(88);
  act(
    /** Selects an adjacent cell to extend the original scenario. @returns Nothing. */ () =>
      session.controller.GetViewShell().MarkRange(new ScRange(1, 1, 1), false),
  );
  openScenarioManager(session);
  await respond(screen.getByRole("alertdialog", { name: "Extend Scenario" }), "Yes");
  expect(scenario.GetScenarioRanges().Combine().aEnd.Row()).toBe(1);
  act(
    /** Restores the original scenario membership via Undo. @returns Nothing. */ () =>
      expect(session.controller.Undo()).toBe(true),
  );
  expect(scenario.GetScenarioRanges().Combine().aEnd.Row()).toBe(0);
});

it("creates a scenario through the native Name and Comment arguments", /** Verifies the source API uses no interactive copy-back or frame flags. @returns Completion. */ async () => {
  const session = createCalcSession();
  active = session;
  const doc = session.controller.shell.GetDocument();
  doc.SetValue(new ScAddress(1, 0, 0), 10);
  render(<CalcWorkbench {...session} />);
  act(
    /** Sets the original marked cells before dispatch. @returns Nothing. */ () =>
      session.controller.GetViewShell().MarkRange(new ScRange(1, 0, 0), false),
  );
  await act(
    /** Waits for the typed Scenario Manager result from the real dispatcher. @returns Completion. */ async () => {
      const result = session.frame
        .GetDispatcher()
        .Execute(".uno:ScenarioManager?Name:string=API&Comment:string=Test");
      assert(result.status === "executed");
      expect(await result.value).toBe(true);
    },
  );
  expect(screen.queryByRole("dialog", { name: "Create Scenario" })).toBeNull();
  const table = doc.FetchTable(1);
  assert(table);
  expect(table.IsScenario()).toBe(true);
  expect(text(table.GetName())).toBe("API");
  expect(table.GetScenarioData()).toMatchObject({ flags: ScScenarioFlags.NONE, comment: "Test" });
  expect(table.IsVisible()).toBe(false);
});

it("uses the Navigator scenario list and comment to activate a saved scenario", /** Exercises both Navigator list modes and native Return activation. @returns Completion. */ async () => {
  const { doc, session } = await mount();
  const grid = screen.getByRole("grid");
  fireEvent.keyDown(grid, { key: "F5", code: "F5" });
  const navigator = within(screen.getByRole("complementary", { name: "Calc Navigator" }));
  expect(navigator.getByText("Sheets")).toBeVisible();
  fireEvent.keyDown(navigator.getByRole("treeitem", { name: "Sheets" }), { key: "Enter" });
  fireEvent.doubleClick(navigator.getByRole("treeitem", { name: "B1" }));
  expect(session.controller.viewData.GetTabNumber()).toBe(0);
  fireEvent.keyDown(navigator.getByRole("treeitem", { name: "Other" }), { key: "Enter" });
  expect(session.controller.viewData.GetTabNumber()).toBe(4);
  fireEvent.keyDown(navigator.getByRole("treeitem", { name: "Base" }), { key: "Enter" });
  fireEvent.click(navigator.getByRole("button", { name: "Scenarios" }));
  const list = navigator.getByRole("listbox", { name: "Available scenarios" });
  expect(within(list).getAllByRole("option")).toHaveLength(3);
  const comment = navigator.getByRole("textbox", { name: "Scenario comment" });
  expect(comment).toHaveValue("");
  fireEvent.change(list, { target: { value: "B1" } });
  expect(comment).toHaveValue("Second");
  expect(doc.GetValue(new ScAddress(1, 0, 0))).toBe(11);
  fireEvent.keyDown(list, { key: "Enter" });
  expect(doc.GetValue(new ScAddress(1, 0, 0))).toBe(4);

  act(
    /** Visits the visible scenario sheet to exercise the comment-only state. @returns Nothing. */ () => {
      session.controller.SelectTab(2);
    },
  );
  expect(navigator.getByRole("textbox", { name: "Scenario comment" })).toHaveValue("Second");
  expect(within(navigator.getByRole("listbox")).queryAllByRole("option")).toHaveLength(0);
  fireEvent.click(navigator.getByRole("button", { name: "Close Navigator" }));
  expect(screen.queryByRole("complementary", { name: "Calc Navigator" })).toBeNull();
});

it("edits scenario properties through the Navigator and preserves native name collision behavior", /** Checks properties, native protection, history and ODS. @returns Completion. */ async () => {
  const { doc, session } = await mount();
  const dispatcher = session.frame.GetDispatcher();
  expect(dispatcher.QueryDispatch(".uno:EditScenario")?.slot.slotId).toBe(26667);
  const menu = screen.getByRole("menubar");
  fireEvent.click(within(menu).getByRole("menuitem", { name: "View" }));
  fireEvent.click(screen.getByRole("menuitemcheckbox", { name: /Navigator/u }));
  const navigator = within(screen.getByRole("complementary", { name: "Calc Navigator" }));
  fireEvent.click(navigator.getByRole("button", { name: "Scenarios" }));
  const list = navigator.getByRole("listbox");
  fireEvent.change(list, { target: { value: "A1" } });
  fireEvent.contextMenu(list);
  fireEvent.click(screen.getByRole("menuitem", { name: "Properties..." }));
  const dialog = within(screen.getByRole("dialog", { name: "Edit Scenario" }));
  expect(dialog.getByRole("checkbox", { name: "Copy back" })).toBeChecked();
  expect(dialog.getByRole("checkbox", { name: "Copy entire sheet" })).not.toBeChecked();
  const title = dialog.getByRole("textbox", { name: "Name of Scenario" });
  fireEvent.change(title, { target: { value: "B1" } });
  fireEvent.change(dialog.getByRole("textbox", { name: "Comment" }), {
    target: { value: "Revised" },
  });
  fireEvent.click(dialog.getByRole("checkbox", { name: "Prevent changes" }));
  fireEvent.click(dialog.getByRole("button", { name: "OK" }));
  await act(
    /** Waits for the document shell to consume the modal response. @returns Completion. */ async () => {},
  );
  const scenario = doc.FetchTable(1);
  assert(scenario);
  expect(text(scenario.GetName())).toBe("A1");
  expect(scenario.GetScenarioData().comment).toBe("Revised");
  const protection = new ScTableProtection();
  protection.setProtected(true);
  act(
    /** Invalidates the Navigator when its base sheet becomes protected. @returns Nothing. */ () => {
      doc.SetTabProtection(0, protection);
      session.controller.SyncSheetView();
    },
  );
  const revisedList = navigator.getByRole("listbox");
  fireEvent.change(revisedList, { target: { value: "A1" } });
  fireEvent.contextMenu(revisedList);
  expect(screen.queryByRole("menu", { name: "Scenario context menu" })).toBeNull();
  act(
    /** Reverses scenario metadata without reverting cell values. @returns Nothing. */ () => {
      expect(session.controller.Undo()).toBe(true);
    },
  );
  expect(scenario.GetScenarioData().comment).toBe("First");
  act(
    /** Replays the metadata update despite the colliding requested name. @returns Nothing. */ () => {
      expect(session.controller.Redo()).toBe(true);
    },
  );
  expect(scenario.GetScenarioData().comment).toBe("Revised");
  expect(doc.GetValue(new ScAddress(1, 0, 0))).toBe(11);
  const reopened = await readOdsDocument(await writeOdsDocument(doc));
  try {
    const saved = reopened.FetchTable(1);
    assert(saved);
    expect(saved.GetScenarioData().comment).toBe("Revised");
    expect(text(saved.GetName())).toBe("A1");
  } finally {
    reopened.Dispose();
  }
});

it("opens saved scenario properties with the native unchecked copy sheet option", /** Ports original edit initialization, cancel and renaming behavior. @returns Completion. */ async () => {
  const { doc, session } = await mount();
  const dispatcher = session.frame.GetDispatcher();
  const scenario = doc.FetchTable(1);
  assert(scenario);
  const previous = scenario.GetScenarioData();
  scenario.SetScenarioData(
    previous.comment,
    previous.color,
    previous.flags | ScScenarioFlags.CopyAll,
  );
  act(
    /** Opens the original document-shell command by its typed parameter. @returns Nothing. */ () => {
      dispatcher.Execute(".uno:EditScenario?ScenarioName:string=A1");
    },
  );
  const editor = within(screen.getByRole("dialog", { name: "Edit Scenario" }));
  expect(editor.getByRole("checkbox", { name: "Copy entire sheet" })).not.toBeChecked();
  fireEvent.click(editor.getByRole("button", { name: "Cancel" }));
  await act(
    /** Waits for cancellation before starting a new edit. @returns Completion. */ async () => {},
  );
  expect(scenario.GetScenarioData().flags & ScScenarioFlags.CopyAll).toBeTruthy();

  act(
    /** Opens the scenario again. @returns Nothing. */ () => {
      dispatcher.Execute(".uno:EditScenario", { ScenarioName: "A1" });
    },
  );
  const dialog = within(screen.getByRole("dialog", { name: "Edit Scenario" }));
  fireEvent.change(dialog.getByRole("textbox", { name: "Name of Scenario" }), {
    target: { value: "Revised case" },
  });
  fireEvent.click(dialog.getByRole("button", { name: "OK" }));
  await act(
    /** Waits for native metadata and rename application. @returns Completion. */ async () => {},
  );
  expect(text(scenario.GetName())).toBe("Revised case");
  expect(scenario.IsVisible()).toBe(true);
  expect(scenario.GetScenarioData().flags & ScScenarioFlags.CopyAll).toBeFalsy();
  act(
    /** Restores the original name and metadata together. @returns Nothing. */ () => {
      expect(session.controller.Undo()).toBe(true);
    },
  );
  expect(text(scenario.GetName())).toBe("A1");
  expect(scenario.GetScenarioData().flags & ScScenarioFlags.CopyAll).toBeTruthy();
});

it("deletes a hidden scenario from Navigator and restores its cells and references on Undo", /** Exercises the native question, document deletion and native tab history. @returns Completion. */ async () => {
  const { doc, session } = await mount();
  doc.SetVisible(2, false);
  doc.SetActiveScenario(1, false);
  doc.SetActiveScenario(2, true);
  doc.FetchTable(2)?.StartOutlineTable().GetRowArray().Insert(6, 7, true);
  doc.ShowRows(6, 7, 2, false);
  const database = new ScDBData("ScenarioLocalData", new ScRange(1, 0, 2, 1, 2, 2));
  const named = doc.GetDBCollection().getNamedDBs();
  expect(named.insert(database)).toBe(true);
  const linked = new ScAddress(0, 0, 4);
  const formula = unicode("=[B1.B1]");
  try {
    doc.SetFormula(linked, formula, FormulaGrammar.Grammar.GRAM_ODFF);
  } finally {
    formula.dispose();
  }
  expect(doc.GetValue(linked)).toBe(4);
  fireEvent.keyDown(screen.getByRole("grid"), { key: "F5", code: "F5" });
  const navigator = within(screen.getByRole("complementary", { name: "Calc Navigator" }));
  fireEvent.click(navigator.getByRole("button", { name: "Scenarios" }));
  const list = navigator.getByRole("listbox");
  fireEvent.change(list, { target: { value: "B1" } });
  fireEvent.contextMenu(list);
  fireEvent.click(screen.getByRole("menuitem", { name: "Delete" }));
  let question = within(screen.getByRole("alertdialog", { name: "Delete Scenario" }));
  expect(
    question.getByText("Are you sure you want to delete the selected scenario?"),
  ).toBeVisible();
  expect(question.getByRole("button", { name: "Yes" })).toHaveFocus();
  fireEvent.click(question.getByRole("button", { name: "No" }));
  await act(/** Lets the native cancellation settle. @returns Completion. */ async () => {});
  expect(doc.GetTableCount()).toBe(6);
  expect(doc.GetValue(linked)).toBe(4);

  fireEvent.keyDown(navigator.getByRole("listbox"), { key: "Delete" });
  question = within(screen.getByRole("alertdialog", { name: "Delete Scenario" }));
  fireEvent.click(question.getByRole("button", { name: "Yes" }));
  await act(
    /** Lets the native command consume the accepted response. @returns Completion. */ async () => {},
  );
  expect(doc.GetTableCount()).toBe(5);
  expect(session.controller.viewData.GetTabNumber()).toBe(0);
  expect(named.findByUpperName("SCENARIOLOCALDATA")).toBeNull();
  expect(doc.GetErrCode(new ScAddress(0, 0, 3))).toBe(FormulaError.NoRef);
  expect(navigator.queryByRole("option", { name: "B1" })).toBeNull();

  act(
    /** Restores the removed document sheet and affected formulas. @returns Nothing. */ () => {
      expect(session.controller.Undo()).toBe(true);
    },
  );
  const restored = doc.FetchTable(2);
  assert(restored);
  expect(text(restored.GetName())).toBe("B1");
  expect(restored.IsScenario()).toBe(true);
  expect(restored.IsVisible()).toBe(false);
  expect(restored.IsActiveScenario()).toBe(true);
  expect(restored.GetScenarioData().comment).toBe("Second");
  expect(restored.GetOutlineTable()?.GetRowArray().GetEntryByPos(0, 6)?.hidden).toBe(true);
  expect(restored.RowHidden(6)).toBe(true);
  expect(doc.GetNote(new ScAddress(1, 1, 2))?.GetText()).toBe("Beta note");
  expect(named.findByUpperName("SCENARIOLOCALDATA")?.GetArea().aStart.Tab()).toBe(2);
  expect(doc.GetValue(linked)).toBe(4);
  doc.SetValue(new ScAddress(1, 0, 2), 16);
  expect(doc.GetValue(linked)).toBe(16);

  const reopened = await readOdsDocument(await writeOdsDocument(doc));
  try {
    expect(reopened.FetchTable(2)?.GetScenarioData().comment).toBe("Second");
    expect(reopened.GetValue(linked)).toBe(16);
  } finally {
    reopened.Dispose();
  }

  act(
    /** Replays the original deletion. @returns Nothing. */ () => {
      expect(session.controller.Redo()).toBe(true);
    },
  );
  expect(doc.GetErrCode(new ScAddress(0, 0, 3))).toBe(FormulaError.NoRef);
  expect(doc.GetTableCount()).toBe(5);
});

it("keeps the native Delete key behavior for protected Navigator scenario rows", /** Confirms the native keyboard and context menu difference. @returns Completion. */ async () => {
  const { doc, session } = await mount();
  const protection = new ScTableProtection();
  protection.setProtected(true);
  const scenario = doc.FetchTable(1);
  assert(scenario);
  const { comment, color, flags } = scenario.GetScenarioData();
  act(
    /** Prepares both protected flags and opens the Navigator. @returns Nothing. */ () => {
      doc.SetTabProtection(0, protection);
      scenario.SetScenarioData(comment, color, flags | ScScenarioFlags.Protected);
      session.controller.SyncSheetView();
    },
  );
  fireEvent.keyDown(screen.getByRole("grid"), { key: "F5", code: "F5" });
  const navigator = within(screen.getByRole("complementary", { name: "Calc Navigator" }));
  fireEvent.click(navigator.getByRole("button", { name: "Scenarios" }));
  const list = navigator.getByRole("listbox");
  fireEvent.change(list, { target: { value: "A1" } });
  fireEvent.contextMenu(list);
  expect(screen.queryByRole("menu", { name: "Scenario context menu" })).toBeNull();
  fireEvent.keyDown(list, { key: "Delete" });
  fireEvent.click(
    within(screen.getByRole("alertdialog", { name: "Delete Scenario" })).getByRole("button", {
      name: "Yes",
    }),
  );
  await act(
    /** Lets native protected scenario deletion complete. @returns Completion. */ async () => {},
  );
  expect(doc.GetTableCount()).toBe(5);
  expect(navigator.queryByRole("option", { name: "A1" })).toBeNull();
  expect(doc.IsTabProtected(0)).toBe(true);
});

it("ports single-sheet deletion history for the original B2 text through the typed scenario slot", /** Ports the native single-sheet history assertions using the Navigator document command. @returns Nothing. */ () => {
  const session = createCalcSession();
  active = session;
  const doc = session.controller.shell.GetDocument();
  const count = doc.GetTableCount();
  session.controller.InsertSheet();
  session.controller.InsertSheet();
  expect(doc.GetTableCount()).toBe(count + 2);
  const tab = count + 1;
  const sheet = doc.FetchTable(tab);
  assert(sheet);
  expect(sheet.IsScenario()).toBe(false);
  const b2 = new ScAddress(1, 1, tab);
  const value = unicode("abcd");
  try {
    doc.SetString(b2, value);
  } finally {
    value.dispose();
  }

  const dispatcher = session.frame.GetDispatcher();
  expect(dispatcher.QueryDispatch(".uno:DeleteScenario")?.slot.slotId).toBe(26666);
  const command =
    ".uno:DeleteScenario?ScenarioName:string=" + encodeURIComponent(text(sheet.GetName()));
  expect(dispatcher.Execute(command)).toMatchObject({ status: "executed", value: true });
  expect(doc.GetTableCount()).toBe(count + 1);
  expect(session.controller.Undo()).toBe(true);
  expect(doc.GetTableCount()).toBe(count + 2);
  const restored = doc.GetRefCellValue(b2).getSharedString();
  assert(restored);
  expect(text(restored.getString())).toBe("abcd");
  expect(session.controller.Redo()).toBe(true);
  expect(doc.GetTableCount()).toBe(count + 1);
});
