/** @fileoverview Native Advanced Filter criteria ranges, persisted descriptors and browser references. */
import { readFileSync } from "node:fs";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, assert, expect, it } from "vitest";
import { createBrowserRegexMatcher } from "../../../i18npool/browser/regex-matcher";
import { DocumentArchive } from "../../../package/source/zippackage/document-archive";
import { unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { createDocument } from "../../../sfx2/source/doc/objsh";
import { ScAddress, ScRange } from "../../inc/address";
import type { ScDocument } from "../../inc/document";
import { ScQueryConnect, ScQueryOp } from "../../inc/global";
import { ScDBInternalRange } from "../../source/core/tool/doubleref";
import { readOdsDocument, writeOdsDocument } from "../../source/filter/xml/xmlwrap";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

let session: ReturnType<typeof createCalcSession> | undefined;

afterEach(
  /** Releases each original workbook session. @returns Nothing. */ () => {
    cleanup();
    session?.Close();
    session = undefined;
  },
);

/** Mounts an original workbook and initializes the real sheet workflow. @param workbook - Optional pinned input. @returns Active Calc session. */
function mount(workbook?: ScDocument) {
  const active = createCalcSession();
  session = active;
  if (workbook) {
    active.controller.shell.ReplaceDocument(
      workbook,
      createDocument({ id: "advanced-filter-test", suiteId: "calc", title: "Criteria" }),
      { kind: "input", name: "Criteria.ods", source: { kind: "external", reference: {} } },
    );
  } else {
    active.controller.InsertSheet();
    active.controller.SelectTab(0);
    writeRows(0, 0, 0, [
      ["Dept", "Amount"],
      ["West", "2"],
      ["East", "3"],
      ["West", "7"],
      ["North", "8"],
    ]);
  }
  render(<CalcWorkbench {...active} />);
  return active;
}

/** Writes an authored worksheet table through original Calc input semantics. @param tab - Sheet index. @param col - Left column. @param row - First row. @param rows - Worksheet data. @returns Nothing. */
function writeRows(
  tab: number,
  col: number,
  row: number,
  rows: readonly (readonly string[])[],
): void {
  const doc = session?.controller.shell.GetDocument();
  for (const [dy, line] of rows.entries())
    for (const [dx, value] of line.entries()) {
      if (!value) continue;
      const source = unicode(value);
      try {
        doc?.SetString(new ScAddress(col + dx, row + dy, tab), source);
      } finally {
        source.dispose();
      }
    }
}

/** Invokes the original Advanced Filter slot. @returns Open dialog controls. */
async function open() {
  await act(
    /** Opens the modeless child without awaiting its reply. @returns Nothing. */ async () => {
      void session?.frame.GetDispatcher().Execute(".uno:DataFilterSpecialFilter");
    },
  );
  return within(screen.getByRole("dialog", { name: "Advanced Filter" }));
}

/** Applies the current original advanced query. @param dialog - Active view. @returns Completion. */
async function accept(dialog: Awaited<ReturnType<typeof open>>): Promise<void> {
  await act(
    /** Submits the native options. @returns Click result. */ async () =>
      fireEvent.click(dialog.getByRole("button", { name: "OK" })),
  );
}

it("ports tdf147830 named Advanced Filter criteria from the pinned workbook", /** Uses the native wide Excel criteria fixture and original visible rows. @returns Completion. */ async () => {
  const archive = await DocumentArchive.open(
    new Uint8Array(
      readFileSync("../../vendor/libreoffice-reference/sc/qa/uitest/data/tdf147830.ods"),
    ),
  );
  const content = await archive.readTextEntry("content.xml");
  // The fixture's form controls do not participate in worksheet criteria evaluation.
  const workbook = await readOdsDocument(
    {
      format: "xml",
      files: {
        mimetype: await archive.readTextEntry("mimetype"),
        "META-INF/manifest.xml": await archive.readTextEntry("META-INF/manifest.xml"),
        "settings.xml": await archive.readTextEntry("settings.xml"),
        "meta.xml": await archive.readTextEntry("meta.xml"),
        "content.xml": content.replace(/<office:forms\b[^>]*>[\s\S]*?<\/office:forms>/gu, ""),
      },
    },
    { regexMatcherFactory: createBrowserRegexMatcher },
  );
  const { controller } = mount(workbook);
  const dialog = await open();
  const criteria = dialog.getByRole("combobox", { name: "Criteria range" });
  expect(within(criteria).getAllByRole("option")).toHaveLength(5);
  const selection = within(criteria).getByRole("option", { name: "Irgendwo" }) as HTMLOptionElement;
  fireEvent.change(criteria, { target: { value: selection.value } });
  expect(dialog.getByRole("textbox", { name: "Read Filter Criteria From" })).toHaveValue(
    "$Filterkriterien.$A$40:$AMF$60",
  );
  await accept(dialog);
  expect(workbook.RowHidden(0, 0)).toBe(false);
  for (let row = 1; row <= 16; row++) expect(workbook.RowHidden(row, 0)).toBe(true);
  expect(workbook.RowHidden(17, 0)).toBe(false);
  expect(workbook.RowHidden(18, 0)).toBe(true);
  expect(workbook.RowHidden(21, 0)).toBe(false);
  expect(workbook.RowHidden(27, 0)).toBe(true);
  expect(workbook.RowHidden(28, 0)).toBe(false);
  // These trailing empty rows are outside the stored A1:S28 database area.
  expect(workbook.RowHidden(29, 0)).toBe(false);
  act(
    /** Restores the original rows via ScUndoQuery. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
    },
  );
  for (let row = 0; row < 30; row++) expect(workbook.RowHidden(row, 0)).toBe(false);
});

it("parses StarOffice criteria from another sheet and persists their source through ODS and redo", /** Replays explicitly connected rows with the native output item. @returns Completion. */ async () => {
  const { controller } = mount();
  const doc = controller.shell.GetDocument();
  writeRows(1, 0, 0, [
    ["", "Dept", "=", "West"],
    ["AND", "Amount", ">", "4"],
    ["OR", "Dept", "=", "East"],
  ]);
  const dialog = await open();
  fireEvent.click(dialog.getByText("Options"));
  const header = dialog.getByRole("checkbox", { name: "Range contains column labels" });
  expect(header).toBeChecked();
  expect(header).toBeDisabled();
  const reference = dialog.getByRole("textbox", { name: "Read Filter Criteria From" });
  fireEvent.change(reference, { target: { value: "$Sheet2.$A$1:$D$3" } });
  await accept(dialog);
  expect(doc.RowFiltered(1, 0)).toBe(true);
  expect(doc.RowFiltered(2, 0)).toBe(false);
  expect(doc.RowFiltered(3, 0)).toBe(false);
  expect(doc.RowFiltered(4, 0)).toBe(true);
  const criteria = new ScRange(0, 0, 1, 3, 2, 1);
  expect(doc.GetAnonymousDBData(0)?.GetAdvancedQuerySource()?.equals(criteria)).toBe(true);
  expect(doc.GetAnonymousDBData(0)?.GetQueryParam().entries[1]).toMatchObject({
    eConnect: ScQueryConnect.SC_AND,
    eOp: ScQueryOp.SC_GREATER,
  });
  const saved = await readOdsDocument(await writeOdsDocument(doc));
  try {
    expect(saved.GetAnonymousDBData(0)?.GetAdvancedQuerySource()?.equals(criteria)).toBe(true);
  } finally {
    saved.Dispose();
  }
  const reopened = await open();
  expect(reopened.getByRole("textbox", { name: "Read Filter Criteria From" })).toHaveValue(
    "$Sheet2.$A$1:$D$3",
  );
  fireEvent.click(reopened.getByRole("button", { name: "Cancel" }));
  act(
    /** Restores and then reapplies the saved criteria source with the worksheet rows. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
      expect(doc.GetAnonymousDBData(0)?.GetAdvancedQuerySource()).toBeNull();
      expect(controller.Redo()).toBe(true);
    },
  );
  expect(doc.GetAnonymousDBData(0)?.GetAdvancedQuerySource()?.equals(criteria)).toBe(true);
});

it("picks the Advanced Filter criteria sheet, validates fields, and copies matches to a fixed result range", /** Exercises the same modeless reference channel for criteria and output. @returns Completion. */ async () => {
  const { controller } = mount();
  const doc = controller.shell.GetDocument();
  writeRows(1, 0, 0, [["Dept"], ["West"], ["East"]]);
  const dialog = await open();
  const reference = dialog.getByRole("textbox", { name: "Read Filter Criteria From" });
  fireEvent.change(reference, { target: { value: "$Sheet2.$B$1:$B$3" } });
  await accept(dialog);
  expect(dialog.getByRole("alert")).toHaveTextContent("Enter a valid filter criteria range.");
  fireEvent.click(dialog.getByRole("button", { name: "Pick criteria range" }));
  fireEvent.click(screen.getByRole("tab", { name: "Sheet2" }));
  const cell = screen.getByRole("gridcell", { name: /^A1(?:\s|$)/u });
  fireEvent.pointerDown(cell, { pointerId: 1, button: 0 });
  fireEvent.pointerUp(cell, { pointerId: 1, button: 0 });
  expect(reference).toHaveValue("$Sheet2.$A$1");
  expect(dialog.queryByRole("button", { name: "OK" })).toBeNull();
  fireEvent.keyDown(reference, { key: "Enter" });
  expect(reference).toHaveFocus();
  fireEvent.change(reference, { target: { value: "$Sheet2.$A$1:$A$3" } });
  fireEvent.click(dialog.getByText("Options"));
  fireEvent.click(dialog.getByRole("checkbox", { name: "Copy results to:" }));
  fireEvent.change(dialog.getByRole("textbox", { name: "Copy results to" }), {
    target: { value: "$Sheet2.$D$1:$E$4" },
  });
  await accept(dialog);
  expect(controller.viewData.GetTabNumber()).toBe(1);
  expect(doc.GetValue(new ScAddress(4, 1, 1))).toBe(2);
  expect(doc.GetValue(new ScAddress(4, 3, 1))).toBe(7);
  expect(doc.RowFiltered(4, 0)).toBe(false);
  expect(
    doc
      .GetAnonymousDBData(0)
      ?.GetAdvancedQuerySource()
      ?.equals(new ScRange(0, 0, 1, 0, 2, 1)),
  ).toBe(true);
});

it("shares Excel criteria grouping with database formulas and extends an anonymous source downward", /** Covers the existing formula owner and the original appended source data behavior. @returns Completion. */ async () => {
  const { controller, frame } = mount();
  const doc = controller.shell.GetDocument();
  writeRows(0, 4, 0, [["Dept", "Amount"], ["West", ">2"], ["East"]]);
  const database = new ScDBInternalRange(doc, new ScRange(0, 0, 0, 1, 4, 0));
  const criteria = new ScDBInternalRange(doc, new ScRange(4, 0, 0, 5, 2, 0));
  const query = database.createQueryParam(criteria);
  assert(query);
  expect(
    [1, 2, 3, 4].filter(
      /** Evaluates the query as a database formula would. @param row - Source row. @returns Whether the row matches. */ (
        row,
      ) => database.matches(query, row),
    ),
  ).toEqual([2, 3]);
  await act(
    /** Creates the anonymous source before contiguous rows are appended. @returns Dispatch result. */ async () =>
      frame.GetDispatcher().Execute(".uno:DataFilterAutoFilter"),
  );
  const original = doc.GetAnonymousDBData(0)?.GetArea();
  expect(original?.aEnd.Row()).toBe(4);
  writeRows(0, 0, 5, [["North", "9"]]);
  if (original)
    act(
      /** Selects precisely the original source rectangle. @returns Nothing. */ () =>
        controller.GetViewShell().MarkRange(original, false),
    );
  const dialog = await open();
  fireEvent.change(dialog.getByRole("textbox", { name: "Read Filter Criteria From" }), {
    target: { value: "$Sheet1.$E$1:$F$3" },
  });
  await accept(dialog);
  expect(doc.GetAnonymousDBData(0)?.GetArea().aEnd.Row()).toBe(5);
  expect(doc.RowFiltered(1, 0)).toBe(true);
  expect(doc.RowFiltered(2, 0)).toBe(false);
  expect(doc.RowFiltered(3, 0)).toBe(false);
  expect(doc.RowFiltered(5, 0)).toBe(true);
});

it("keeps Advanced Filter empty comparisons as string criteria", /** Distinguishes empty strings from interpreter-only cell emptiness tests. @returns Completion. */ async () => {
  const { controller } = mount();
  const doc = controller.shell.GetDocument();
  writeRows(0, 0, 5, [
    ["", "9"],
    ['=""', "10"],
  ]);
  writeRows(0, 4, 0, [["Dept"], ["<>"]]);
  const dialog = await open();
  fireEvent.change(dialog.getByRole("textbox", { name: "Read Filter Criteria From" }), {
    target: { value: "$Sheet1.$E$1:$E$2" },
  });
  await accept(dialog);
  expect(doc.GetAnonymousDBData(0)?.GetQueryParam().entries[0]).toEqual({
    nField: 0,
    eConnect: ScQueryConnect.SC_AND,
    eOp: ScQueryOp.SC_NOT_EQUAL,
    items: [{ type: "string", value: "" }],
  });
  expect(doc.RowFiltered(4, 0)).toBe(false);
  expect(doc.RowFiltered(5, 0)).toBe(true);
  expect(doc.RowFiltered(6, 0)).toBe(true);
});
