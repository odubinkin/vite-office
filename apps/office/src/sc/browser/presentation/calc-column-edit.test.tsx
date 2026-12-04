/** @fileoverview Calc whole-column command regressions over existing view, document and history owners. */
import { readFileSync } from "node:fs";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { text, unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { DocumentArchive } from "../../../package/source/zippackage/document-archive";
import { createDocument } from "../../../sfx2/source/doc/objsh";
import { ScAddress, ScRange } from "../../inc/address";
import { ScTableProtection } from "../../source/core/data/tabprotection";
import { ScTableProtectionOption } from "../../inc/tabprotection";
import { ScPostIt } from "../../inc/postit";
import { ScDBData } from "../../source/core/tool/dbdata";
import { readOdsDocument } from "../../source/filter/xml/xmlwrap";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

/** Adopts an upstream ODS fixture and bounds its repeated empty tail. @param session - Native Calc session. @param name - Pinned fixture filename. @param count - Empty repeated row count to bound. @returns Imported workbook. */
async function loadColumnFixture(
  session: ReturnType<typeof createCalcSession>,
  name: string,
  count?: string,
) {
  const archive = await DocumentArchive.open(
    new Uint8Array(
      readFileSync(`../../vendor/libreoffice-reference/sc/qa/unit/uicalc/data/${name}`),
    ),
  );
  let content = await archive.readTextEntry("content.xml");
  // The cross-sheet range regression uses the cells and names independently of form controls.
  if (name === "tdf118983.ods")
    content = content.replace(
      /<office:forms\b[^>]*?\/>|<office:forms\b[^>]*>[\s\S]*?<\/office:forms>/gu,
      "",
    );
  const doc = await readOdsDocument({
    format: "xml",
    files: {
      mimetype: await archive.readTextEntry("mimetype"),
      "content.xml": count
        ? content.replace(
            `table:number-rows-repeated="${count}"`,
            'table:number-rows-repeated="32"',
          )
        : content,
      "styles.xml": await archive.readTextEntry("styles.xml"),
      "META-INF/manifest.xml": await archive.readTextEntry("META-INF/manifest.xml"),
    },
  });
  session.controller.shell.ReplaceDocument(
    doc,
    createDocument({ id: name, suiteId: "calc", title: name }),
    { kind: "input", name, source: { kind: "external", reference: {} } },
  );
  return doc;
}

it("inserts a whole column from the native Sheet menu and restores the original ODS value (tdf124815)", /** Ports the native column insert and undo regression with the pinned sheet. @returns Completion. */ async () => {
  const session = createCalcSession();
  try {
    const doc = await loadColumnFixture(session, "tdf124815.ods", "1047061");
    session.controller.Select(0, 0);
    const from = new ScAddress(2, 0, 0),
      to = new ScAddress(3, 0, 0);
    expect(text(doc.GetSharedString(from).getString())).toBe("Rakennukset");
    render(<CalcWorkbench {...session} />);
    fireEvent.click(screen.getByRole("menuitem", { name: "Sheet" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Insert Columns" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Insert Columns Before" }));
    expect(text(doc.GetSharedString(to).getString())).toBe("Rakennukset");
    act(
      /** Undoes insertion through the original worksheet history. @returns Nothing. */ () => {
        expect(session.controller.Undo()).toBe(true);
      },
    );
    expect(text(doc.GetSharedString(from).getString())).toBe("Rakennukset");
  } finally {
    cleanup();
    session.Close();
  }
});

it("keeps a column selection on the native popup and inserts its full width after it", /** Exercises contiguous selection retention and original popup order. @returns Nothing. */ () => {
  const session = createCalcSession();
  const { controller } = session;
  try {
    const doc = controller.shell.GetDocument();
    doc.SetValue(new ScAddress(3, 0, 0), 17);
    controller.Header("column", 1);
    controller.viewData.GetMarkData().SetMarkArea(new ScRange(1, 0, 0, 2, doc.MaxRow(), 0));
    render(<CalcWorkbench {...session} />);
    fireEvent.contextMenu(screen.getByRole("columnheader", { name: "Column C" }));
    const popup = within(screen.getByRole("menu", { name: "Calc column header context menu" }));
    const commands = popup.getAllByRole("menuitem").map(
      /** Reads the visible source caption. @param item - Popup item. @returns Caption. */
      (item) => item.textContent,
    );
    const before = commands.indexOf("Insert Columns Before");
    expect(before).toBeGreaterThanOrEqual(0);
    expect(commands.slice(before, before + 3)).toEqual([
      "Insert Columns Before",
      "Insert Columns After",
      "Delete Columns",
    ]);
    fireEvent.click(popup.getByRole("menuitem", { name: "Insert Columns After" }));
    expect(doc.GetValue(new ScAddress(3, 0, 0))).toBe(0);
    expect(doc.GetValue(new ScAddress(5, 0, 0))).toBe(17);
  } finally {
    cleanup();
    session.Close();
  }
});

it("restores deleted column cells, widths, horizontal merges, references, and repeats the same command", /** Verifies native content undo and repeat from the existing history manager. @returns Nothing. */ () => {
  const session = createCalcSession();
  const { controller, frame } = session;
  try {
    const doc = controller.shell.GetDocument(),
      sheet = doc.FetchTable(0);
    assert(sheet);
    const deleted = new ScAddress(2, 1, 0),
      formula = new ScAddress(0, 0, 0);
    doc.SetValue(deleted, 26);
    doc.SetFormula(formula, unicode("=C2"), doc.GetGrammar());
    doc.SetNote(deleted, new ScPostIt(false, "column metadata"));
    doc.DoMerge(1, 3, 3, 4, 0);
    sheet.SetColWidth(2, 1740);
    sheet.SetColBreak(2, false, true);
    sheet.StartOutlineTable().GetColArray().Insert(2, 2, true);
    controller.Header("column", 2);
    const dispatcher = frame.GetDispatcher();
    expect(dispatcher.Execute(".uno:DeleteColumns").status).toBe("executed");
    expect(doc.GetValue(deleted)).toBe(0);
    const merge = new ScRange(1, 3, 0);
    doc.ExtendMergeRange(merge);
    expect(merge.aEnd.Col()).toBe(2);
    expect(controller.Undo()).toBe(true);
    expect(doc.GetValue(formula)).toBe(26);
    expect(doc.GetNote(deleted)?.GetText()).toBe("column metadata");
    expect(sheet.GetColWidth(2)).toBe(1740);
    const breaks = new Set<number>();
    sheet.GetAllColBreaks(breaks, false, true);
    expect([...breaks]).toEqual([2]);
    expect(sheet.GetOutlineTable()?.GetColArray().GetEntryByPos(0, 2)).toBeDefined();
    doc.ExtendMergeRange(merge);
    expect(merge.aEnd.Col()).toBe(3);
    expect(controller.Redo()).toBe(true);
    expect(doc.GetValue(deleted)).toBe(0);
    controller.Header("column", 1);
    expect(dispatcher.Execute(".uno:Repeat").status).toBe("executed");
    expect(doc.IsMerged(new ScAddress(1, 3, 0))).toBe(false);
  } finally {
    session.Close();
  }
});

it("deletes every selected column and restores the original ODS cells (tdf156286)", /** Exercises the native all-sheet undo restoration from the pinned fixture. @returns Completion. */ async () => {
  const session = createCalcSession();
  try {
    const doc = await loadColumnFixture(session, "tdf156286.ods");
    const pos = new ScAddress(12, 2, 0);
    expect(text(doc.GetSharedString(pos).getString())).toBe("xxxxxxxxxxxx");
    const dispatcher = session.frame.GetDispatcher();
    expect(dispatcher.Execute(".uno:SelectAll").status).toBe("executed");
    expect(dispatcher.Execute(".uno:DeleteColumns").status).toBe("executed");
    expect(doc.GetSharedString(pos).getString().isEmpty()).toBe(true);
    expect(session.controller.Undo()).toBe(true);
    expect(text(doc.GetSharedString(pos).getString())).toBe("xxxxxxxxxxxx");
  } finally {
    session.Close();
  }
});

it("deletes the original database range from a partial-row selection and restores it on undo (tdf126926)", /** Ports native whole-column removal of an intersecting database range. @returns Nothing. */ () => {
  const session = createCalcSession();
  const { controller, frame } = session;
  try {
    const doc = controller.shell.GetDocument();
    for (const [col, row, value] of [
      [0, 0, 1],
      [0, 1, 2],
      [1, 0, 3],
      [1, 1, 4],
    ] as const)
      doc.SetValue(new ScAddress(col, row, 0), value);
    const area = new ScRange(0, 0, 0, 1, 1, 0);
    const collection = doc.GetDBCollection();
    expect(collection.getNamedDBs().insert(new ScDBData("testDB", area))).toBe(true);
    controller.viewData.GetMarkData().SetMarkArea(new ScRange(0, 0, 0, 1, 0, 0));
    expect(frame.GetDispatcher().Execute(".uno:DeleteColumns").status).toBe("executed");
    expect(collection.GetDBAtArea(0, 0, 0, 1, 1)).toBeNull();
    expect(controller.Undo()).toBe(true);
    expect(collection.GetDBAtArea(0, 0, 0, 1, 1)?.GetName()).toBe("testDB");
  } finally {
    session.Close();
  }
});

it("keeps the absolute name on the other sheet at a column insertion boundary (tdf118983)", /** Ports the original fixture and source active Demo tab. @returns Completion. */ async () => {
  const session = createCalcSession();
  const { controller, frame } = session;
  try {
    const doc = await loadColumnFixture(session, "tdf118983.ods");
    controller.SelectTab(1);
    const range = doc.GetRangeName()?.findByUpperName("TEST");
    assert(range);
    expect(range.GetSymbol(doc.GetGrammar())).toBe("$Test.$A$3:$D$7");
    doc.SetValue(new ScAddress(4, 0, 1), 47);
    doc.SetExpandRefs(true);
    controller.viewData.GetMarkData().SetMarkArea(new ScRange(4, 0, 1, 6, doc.MaxRow(), 1));
    expect(frame.GetDispatcher().Execute(".uno:InsertColumnsBefore").status).toBe("executed");
    expect(doc.GetValue(new ScAddress(7, 0, 1))).toBe(47);
    expect(range.GetSymbol(doc.GetGrammar())).toBe("$Test.$A$3:$D$7");
  } finally {
    session.Close();
  }
});

it("moves columns on a contiguous group of selected sheets and preserves an unselected sheet", /** Exercises actual tab masks and cross-sheet references in the browser command layer. @returns Nothing. */ () => {
  const session = createCalcSession();
  const { controller, frame } = session;
  try {
    const doc = controller.shell.GetDocument();
    doc.InsertTab(1, unicode("Middle"));
    doc.InsertTab(2, unicode("Last"));
    for (const tab of [0, 1, 2]) doc.SetValue(new ScAddress(1, 0, tab), tab + 1);
    const dependent = new ScAddress(0, 2, 2);
    doc.SetFormula(dependent, unicode("=Sheet1.B1+Middle.B1"), doc.GetGrammar());
    controller.Header("column", 1);
    controller.viewData.GetMarkData().SetSelectedTabs([0, 1]);
    expect(frame.GetDispatcher().Execute(".uno:InsertColumnsBefore").status).toBe("executed");
    expect(doc.GetValue(new ScAddress(2, 0, 0))).toBe(1);
    expect(doc.GetValue(new ScAddress(2, 0, 1))).toBe(2);
    expect(doc.GetValue(new ScAddress(1, 0, 2))).toBe(3);
    expect(doc.GetValue(dependent)).toBe(3);
    expect(controller.Undo()).toBe(true);
    expect(doc.GetValue(new ScAddress(1, 0, 0))).toBe(1);
    expect(doc.GetValue(new ScAddress(1, 0, 1))).toBe(2);
  } finally {
    session.Close();
  }
});

it("matches native column undo's hidden and filtered snapshot behavior (CALC-1010)", /** Captures independent column filter data against the original copy contract. @returns Nothing. */ () => {
  const session = createCalcSession();
  const { controller, frame } = session;
  try {
    const sheet = controller.shell.GetDocument().FetchTable(0);
    assert(sheet);
    const filter = sheet.getFilterData();
    sheet.SetColHidden(2, 2, true);
    filter.setColFiltered(2, 2, true);
    controller.Header("column", 2);
    expect(frame.GetDispatcher().Execute(".uno:DeleteColumns").status).toBe("executed");
    expect(controller.Undo()).toBe(true);
    expect(sheet.ColHidden(2)).toBe(true);
    expect(filter.columnFiltered(2)).toBe(false);
  } finally {
    session.Close();
  }
});

it("uses the original column-specific protection and selection options in the popup", /** Exercises the horizontal protection and header admission paths. @returns Nothing. */ () => {
  const session = createCalcSession();
  const { controller } = session;
  try {
    const doc = controller.shell.GetDocument();
    const protection = new ScTableProtection();
    protection.setProtected(true);
    protection.setOption(ScTableProtectionOption.SELECT_LOCKED_CELLS, false);
    protection.setOption(ScTableProtectionOption.INSERT_COLUMNS, true);
    protection.setOption(ScTableProtectionOption.DELETE_COLUMNS, true);
    doc.SetTabProtection(0, protection);
    render(<CalcWorkbench {...session} />);
    const header = screen.getByRole("columnheader", { name: "Column B" });
    fireEvent.contextMenu(header);
    expect(screen.queryByRole("menu", { name: "Calc column header context menu" })).toBeNull();
    protection.setOption(ScTableProtectionOption.SELECT_LOCKED_CELLS, true);
    doc.SetTabProtection(0, protection);
    fireEvent.contextMenu(header);
    const popup = within(screen.getByRole("menu", { name: "Calc column header context menu" }));
    expect(popup.getByRole("menuitem", { name: "Insert Columns Before" })).toBeEnabled();
    expect(popup.getByRole("menuitem", { name: "Delete Columns" })).toBeDisabled();
  } finally {
    cleanup();
    session.Close();
  }
});
