/** @fileoverview Native Calc row edit menu, document and history regressions. */
import { readFileSync } from "node:fs";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, assert, expect, it } from "vitest";
import { unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange } from "../../inc/address";
import { FormulaError } from "../../../formula/inc/errorcodes";
import { ScAreaLink } from "../../source/ui/docshell/arealink";
import { ScTableProtection } from "../../source/core/data/tabprotection";
import { ScTableProtectionOption } from "../../inc/tabprotection";
import { ScPostIt } from "../../source/core/data/postit";
import { RegisterAreaLink } from "../../source/ui/undo/undoblk.arealink";
import { DocumentArchive } from "../../../package/source/zippackage/document-archive";
import { createDocument } from "../../../sfx2/source/doc/objsh";
import { readOdsDocument, writeOdsDocument } from "../../source/filter/xml/xmlwrap";
import { GetMergeFlags } from "../../source/core/data/document10";
import { ScPatternAttr } from "../../inc/patattr";
import { ScMF } from "../../inc/attrib";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

afterEach(cleanup);

it("updates ROW references on Insert Rows Above and undo (tdf83901)", /** Ports the native uicalc regression through the source Sheet menu. @returns Nothing. */ () => {
  const session = createCalcSession();
  const { controller, frame, fileWorkflows, sheetWorkflows } = session;
  try {
    const doc = controller.shell.GetDocument();
    const pos = new ScAddress(0, 1, 0);
    doc.SetFormula(pos, unicode("=ROW(A3)"), doc.GetGrammar());
    controller.Header("row", 2);
    render(<CalcWorkbench {...{ controller, frame, fileWorkflows, sheetWorkflows }} />);
    expect(doc.GetValue(pos)).toBe(3);
    fireEvent.click(screen.getByRole("menuitem", { name: "Sheet" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Insert Rows" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Insert Rows Above" }));
    expect(doc.GetValue(pos)).toBe(4);
    act(
      /** Applies native undo. @returns Nothing. */ () => {
        expect(controller.Undo()).toBe(true);
      },
    );
    expect(doc.GetValue(pos)).toBe(3);
    act(
      /** Applies native redo. @returns Nothing. */ () => {
        expect(controller.Redo()).toBe(true);
      },
    );
    expect(doc.GetValue(pos)).toBe(4);
  } finally {
    cleanup();
    session.Close();
  }
});

it("retains a multirow header selection and inserts its full height below", /** Drives the original row-header popup against an actual mark. @returns Nothing. */ () => {
  const session = createCalcSession();
  const { controller, frame, fileWorkflows, sheetWorkflows } = session;
  try {
    const doc = controller.shell.GetDocument();
    const addr = new ScAddress(0, 3, 0);
    doc.SetValue(addr, 15);
    controller.Header("row", 1);
    controller.viewData.GetMarkData().SetMarkArea(new ScRange(0, 1, 0, doc.MaxCol(), 2, 0));
    render(<CalcWorkbench {...{ controller, frame, fileWorkflows, sheetWorkflows }} />);
    fireEvent.contextMenu(screen.getByRole("rowheader", { name: "Row 3" }));
    const popup = within(screen.getByRole("menu", { name: "Calc row header context menu" }));
    const commands = popup.getAllByRole("menuitem").map(
      /** Reads the source menu caption. @param item - Visible command. @returns Caption. */
      (item) => item.textContent,
    );
    const above = commands.indexOf("Insert Rows Above");
    expect(above).toBeGreaterThanOrEqual(0);
    expect(commands.slice(above, above + 3)).toEqual([
      "Insert Rows Above",
      "Insert Rows Below",
      "Delete Rows",
    ]);
    fireEvent.click(popup.getByRole("menuitem", { name: "Insert Rows Below" }));
    expect(doc.GetValue(addr)).toBe(0);
    expect(doc.GetValue(new ScAddress(0, 5, 0))).toBe(15);
  } finally {
    cleanup();
    session.Close();
  }
});

it("restores real cells, merge spans, geometry and references to deleted rows", /** Verifies delete, undo, redo and repeat against the document and history manager. @returns Nothing. */ () => {
  const session = createCalcSession();
  const { controller, frame } = session;
  try {
    const doc = controller.shell.GetDocument(),
      sheet = doc.FetchTable(0);
    assert(sheet);
    const deleted = new ScAddress(2, 2, 0),
      dependent = new ScAddress(0, 0, 0);
    doc.SetValue(deleted, 27);
    doc.SetFormula(dependent, unicode("=C3"), doc.GetGrammar());
    doc.DoMerge(4, 1, 5, 3, 0);
    sheet.SetRowHeightOnly(2, 2, 765);
    sheet.SetManualHeight(2, 2, true);
    sheet.SetRowBreak(2, false, true);
    sheet.StartOutlineTable().GetRowArray().Insert(2, 2, true);
    controller.Header("row", 2);
    const dispatcher = frame.GetDispatcher();
    expect(dispatcher.Execute(".uno:DeleteRows").status).toBe("executed");
    expect(doc.GetValue(deleted)).toBe(0);
    expect(doc.GetFormulaCell(dependent)?.GetErrCode()).not.toBe(0);
    const merged = new ScRange(4, 1, 0);
    doc.ExtendMergeRange(merged);
    expect(merged.aEnd.Row()).toBe(2);
    expect(controller.Undo()).toBe(true);
    expect(doc.GetValue(deleted)).toBe(27);
    expect(doc.GetValue(dependent)).toBe(27);
    doc.ExtendMergeRange(merged);
    expect(merged.aEnd.Row()).toBe(3);
    expect(sheet.GetRowHeight(2)).toBe(765);
    const breaks = new Set<number>();
    sheet.GetAllRowBreaks(breaks, false, true);
    expect(breaks.has(2)).toBe(true);
    expect(sheet.GetOutlineTable()?.GetRowArray().GetEntryByPos(0, 2)).toBeDefined();
    expect(controller.Redo()).toBe(true);
    expect(doc.GetValue(deleted)).toBe(0);
    expect(controller.Undo()).toBe(true);
    expect(dispatcher.Execute(".uno:Redo").status).toBe("executed");
    act(
      /** Repeats deletion on the new selected row. @returns Nothing. */ () => {
        controller.Header("row", 1);
        expect(dispatcher.Execute(".uno:Repeat").status).toBe("executed");
      },
    );
    expect(doc.IsMerged(new ScAddress(4, 1, 0))).toBe(false);
  } finally {
    session.Close();
  }
});

it("deletes every selected row, including the last, and restores their content (tdf138710)", /** Ports the native full-height deletion and two undo cycles. @returns Nothing. */ () => {
  const session = createCalcSession();
  const { controller, frame } = session;
  try {
    const doc = controller.shell.GetDocument();
    const first = new ScAddress(0, 0, 0),
      last = new ScAddress(0, doc.MaxRow(), 0);
    doc.SetValue(first, 123);
    doc.SetValue(last, 456);
    controller.Header("all", 0);
    for (let cycle = 0; cycle < 2; cycle++) {
      expect(frame.GetDispatcher().Execute(".uno:DeleteRows").status).toBe("executed");
      expect(doc.GetValue(first)).toBe(0);
      expect(doc.GetValue(last)).toBe(0);
      expect(controller.Undo()).toBe(true);
      expect(doc.GetValue(first)).toBe(123);
      expect(doc.GetValue(last)).toBe(456);
    }
  } finally {
    session.Close();
  }
});

it("restores deleted error formulas and notes with their worksheet coordinates (tdf90694)", /** Ports the native delete/undo regression over rows 30 through 60. @returns Nothing. */ () => {
  const session = createCalcSession();
  const { controller, frame } = session;
  try {
    const doc = controller.shell.GetDocument();
    const first = new ScAddress(0, 29, 0),
      last = new ScAddress(0, 59, 0);
    for (const position of [first, last])
      doc.SetFormula(position, unicode("=#REF!"), doc.GetGrammar());
    doc.SetNote(first, new ScPostIt(false, "Review this row"));
    controller.Header("row", 29);
    controller.viewData.GetMarkData().SetMarkArea(new ScRange(0, 29, 0, doc.MaxCol(), 59, 0));
    expect(frame.GetDispatcher().Execute(".uno:DeleteRows").status).toBe("executed");
    for (const position of [first, last]) expect(doc.GetFormulaCell(position)).toBeNull();
    expect(controller.Undo()).toBe(true);
    for (const position of [first, last])
      expect(doc.GetFormulaCell(position)?.GetErrCode()).toBe(FormulaError.NoRef);
    expect(doc.GetNote(first)?.GetText()).toBe("Review this row");
  } finally {
    session.Close();
  }
});

it("restores the earlier area link and keeps the later winner on redo", /** Preserves the native destination collision order through undo. @returns Nothing. */ () => {
  const session = createCalcSession();
  const { controller, frame } = session;
  try {
    const doc = controller.shell.GetDocument();
    const early = new ScAreaLink("earlier", "", "", "A1", new ScRange(0, 3, 0, 0, 6, 0), 0);
    const late = new ScAreaLink("later", "", "", "A1", new ScRange(0, 4, 0, 0, 6, 0), 0);
    RegisterAreaLink(doc, early);
    RegisterAreaLink(doc, late);
    controller.Header("row", 2);
    controller.viewData.GetMarkData().SetMarkArea(new ScRange(0, 2, 0, doc.MaxCol(), 3, 0));
    expect(frame.GetDispatcher().Execute(".uno:DeleteRows").status).toBe("executed");
    expect(doc.GetLinkManager().GetLinks()).toEqual([late]);
    expect(controller.Undo()).toBe(true);
    expect(doc.GetLinkManager().GetLinks()).toEqual([early, late]);
    expect(late.GetDestArea().aStart.Row()).toBe(4);
    expect(controller.Redo()).toBe(true);
    expect(doc.GetLinkManager().GetLinks()).toEqual([late]);
  } finally {
    session.Close();
  }
});

it("deletes selected disjoint rows only on the active sheet and undoes them together", /** Checks the native DeleteMulti row path. @returns Nothing. */ () => {
  const session = createCalcSession();
  const { controller, frame } = session;
  try {
    const doc = controller.shell.GetDocument();
    doc.InsertTab(1, unicode("Other"));
    for (let row = 0; row < 5; row++)
      for (const tab of [0, 1]) doc.SetValue(new ScAddress(0, row, tab), row + 1);
    const marks = controller.viewData.GetMarkData();
    marks.SetSelectedTabs([0, 1]);
    marks.SetMultiMarkArea(new ScRange(0, 1, 0, doc.MaxCol(), 1, 0));
    marks.SetMultiMarkArea(new ScRange(0, 3, 0, doc.MaxCol(), 3, 0));
    expect(frame.GetDispatcher().Execute(".uno:DeleteRows").status).toBe("executed");
    expect(doc.GetValue(new ScAddress(0, 1, 0))).toBe(3);
    expect(doc.GetValue(new ScAddress(0, 2, 0))).toBe(5);
    expect(doc.GetValue(new ScAddress(0, 1, 1))).toBe(2);
    expect(controller.Undo()).toBe(true);
    expect(doc.GetValue(new ScAddress(0, 1, 0))).toBe(2);
    expect(doc.GetValue(new ScAddress(0, 3, 0))).toBe(4);
  } finally {
    session.Close();
  }
});

/** Adopts a pinned native ODS fixture in the actual Calc session. @param session - Workbook session. @param name - Original test fixture filename. @returns Imported workbook. */
async function loadRowFixture(session: ReturnType<typeof createCalcSession>, name: string) {
  const bytes = new Uint8Array(
    readFileSync(`../../vendor/libreoffice-reference/sc/qa/unit/uicalc/data/${name}`),
  );
  const archive = await DocumentArchive.open(bytes);
  let content = await archive.readTextEntry("content.xml");
  // Bound the original empty tail and omit pivot-table definitions outside the filter regression.
  if (name === "tdf143940.ods")
    content = content.replace(
      'table:number-rows-repeated="1047734"',
      'table:number-rows-repeated="32"',
    );
  if (name === "tdf140027.ods")
    content = content.replace(/<table:data-pilot-tables>[\s\S]*?<\/table:data-pilot-tables>/u, "");
  const doc = await readOdsDocument({
    format: "xml",
    files: {
      mimetype: await archive.readTextEntry("mimetype"),
      "content.xml": content,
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

it("inserts above the original merged ODS selection and survives saving (tdf143940)", /** Uses the pinned native ODS fixture and round-trips the modified file. @returns Completion. */ async () => {
  const session = createCalcSession();
  try {
    const doc = await loadRowFixture(session, "tdf143940.ods");
    const at = new ScAddress(0, 827, 0);
    expect(doc.GetSharedString(at).getString().equals(unicode("One Onza"))).toBe(true);
    session.controller.Select(0, 827);
    expect(session.frame.GetDispatcher().Execute(".uno:InsertRowsBefore").status).toBe("executed");
    expect(doc.GetSharedString(at).getString().isEmpty()).toBe(true);
    const reopened = await readOdsDocument(await writeOdsDocument(doc));
    try {
      expect(reopened.GetSharedString(at).getString().isEmpty()).toBe(true);
    } finally {
      reopened.Dispose();
    }
  } finally {
    session.Close();
  }
}, 90_000);

it("keeps the default pattern and clears inherited filter flags on the first row (tdf140027)", /** Ports the original multi-sheet ODS filter regression. @returns Completion. */ async () => {
  const session = createCalcSession();
  try {
    const doc = await loadRowFixture(session, "tdf140027.ods");
    session.controller.SelectTab(1);
    session.controller.Header("row", 0);
    expect(session.frame.GetDispatcher().Execute(".uno:InsertRowsBefore").status).toBe("executed");
    expect(GetMergeFlags.call(doc, 0, 0, 1)?.GetValue()).toBe(ScMF.NONE);
    const pattern = doc.GetPattern(new ScAddress(1, 0, 1));
    expect(
      ScPatternAttr.areSame(pattern, doc.getCellAttributeHelper().getDefaultCellAttribute()),
    ).toBe(true);
  } finally {
    session.Close();
  }
});

it("checks row-header selection separately from protected-sheet edit permissions", /** Exercises the native protected-row popup and slot admission. @returns Nothing. */ () => {
  const session = createCalcSession();
  const { controller, frame, fileWorkflows, sheetWorkflows } = session;
  try {
    const doc = controller.shell.GetDocument();
    const protection = new ScTableProtection();
    protection.setProtected(true);
    protection.setOption(ScTableProtectionOption.SELECT_LOCKED_CELLS, false);
    protection.setOption(ScTableProtectionOption.INSERT_ROWS, true);
    protection.setOption(ScTableProtectionOption.DELETE_ROWS, true);
    doc.SetTabProtection(0, protection);
    render(<CalcWorkbench {...{ controller, frame, fileWorkflows, sheetWorkflows }} />);
    fireEvent.contextMenu(screen.getByRole("rowheader", { name: "Row 2" }));
    expect(screen.queryByRole("menu", { name: "Calc row header context menu" })).toBeNull();
    protection.setOption(ScTableProtectionOption.SELECT_LOCKED_CELLS, true);
    doc.SetTabProtection(0, protection);
    fireEvent.contextMenu(screen.getByRole("rowheader", { name: "Row 2" }));
    const popup = within(screen.getByRole("menu", { name: "Calc row header context menu" }));
    expect(popup.getByRole("menuitem", { name: "Insert Rows Above" })).toBeEnabled();
    expect(popup.getByRole("menuitem", { name: "Delete Rows" })).toBeDisabled();
  } finally {
    cleanup();
    session.Close();
  }
});
