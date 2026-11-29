/** @fileoverview Mounted Calc applies saved scenario marks, contents and history. */
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, assert, expect, it } from "vitest";
import { createDocument } from "../../../sfx2/source/doc/objsh";
import { ScAddress } from "../../inc/address";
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
