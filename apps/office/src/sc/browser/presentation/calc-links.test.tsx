/** @fileoverview Native Calc Edit Links, area registration history, and Navigator routing. */
import { readFile } from "node:fs/promises";
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, assert, expect, it } from "vitest";
import { DocumentArchive } from "../../../package/source/zippackage/document-archive";
import { createDocument } from "../../../sfx2/source/doc/objsh";
import { text, unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { FormulaError } from "../../../formula/inc/errorcodes";
import { ScAreaLink } from "../../source/ui/docshell/arealink";
import { RegisterAreaLink } from "../../source/ui/undo/undoblk.arealink";
import { ScDocShell } from "../../source/ui/docshell/docsh";
import { ScPostIt } from "../../inc/postit";
import { ScLinkMode } from "../../inc/global";
import { ScAddress, ScRange } from "../../inc/address";
import type { ScDocument } from "../../inc/document";
import { GetLinkNames } from "../../source/ui/navipi/content";
import { readOdsDocument, writeOdsDocument } from "../../source/filter/xml/xmlwrap";
import { createCalcSession } from "../composition/calc-module";
import { cellPresentation } from "../editor/cell-input";
import { decodeCalcDocument, encodeCalcDocument } from "../filter/xml/calc-document-codec";
import { CalcWorkbench } from "./calc-workbench";

const command = ".uno:EditLinks";
const source = "file:///fixtures/bug-link-to-external-data-better.ods";
let active: ReturnType<typeof createCalcSession> | undefined;
afterEach(
  /** Releases the mounted Calc workspace. @returns Nothing. */
  () => {
    cleanup();
    active?.Close();
    active = undefined;
  },
);

/** Loads the original area-link fixture with its represented cached cell values. @returns Active workbook and browser frame. */
async function loadFixture() {
  const archive = await DocumentArchive.open(
    new Uint8Array(
      await readFile("../../vendor/libreoffice-reference/sc/qa/uitest/data/tdf124829.ods"),
    ),
  );
  const xml = await archive.readTextEntry("content.xml");
  const doc = await readOdsDocument(
    {
      format: "xml",
      files: {
        mimetype: await archive.readTextEntry("mimetype"),
        "content.xml": xml.replace(/ table:formula="[^"]*"/gu, ""),
        "styles.xml": await archive.readTextEntry("styles.xml"),
        "META-INF/manifest.xml": await archive.readTextEntry("META-INF/manifest.xml"),
      },
    },
    { baseUrl: "file:///fixtures/main/tdf124829.ods" },
  );
  active = createCalcSession();
  active.controller.shell.ReplaceDocument(
    doc,
    createDocument({ id: "area-links-fixture", suiteId: "calc", title: "External range workbook" }),
    { kind: "input", name: "tdf124829.ods", source: { kind: "external", reference: {} } },
  );
  render(<CalcWorkbench {...active} />);
  return { ...active, doc };
}

/** Lists the native registered source expressions. @param doc - Workbook. @returns Sources in display order. */
function links(doc: ScDocument): string[] {
  return GetLinkNames(doc).map(
    /** Reports the linked area expression. @param link - Registered area link. @returns Source range. */
    (link) => link.GetSource(),
  );
}

/** Opens the source Edit command via its visible menu. @returns Links dialog. */
async function openLinks(): Promise<HTMLElement> {
  fireEvent.click(screen.getByRole("menuitem", { name: "Edit" }));
  const item = screen.getByRole("menuitem", { name: /^Links to External Files/ });
  await waitFor(
    /** Waits for the preceding native asynchronous close to finish. @returns Nothing. */
    () => expect(item).toBeEnabled(),
  );
  fireEvent.click(item);
  return screen.findByRole("dialog", { name: "Edit Links" });
}

it("opens the native link list and details and cancels a break without a document edit", /** Checks original first selection, manual state, modal lifecycle and cancellation. @returns Completion. */ async () => {
  const { controller, frame, doc } = await loadFixture();
  const dispatcher = frame.GetDispatcher();
  expect(dispatcher.QueryDispatch(command)?.slot.slotId).toBe(26060);
  expect(dispatcher.QueryState(command).enabled).toBe(true);
  const dialog = await openLinks();
  const scopes = within(dialog);
  const rows = within(scopes.getByRole("table", { name: "External links" })).getAllByRole("row");
  expect(rows).toHaveLength(3);
  expect(rows[1]).toHaveTextContent("CSVlinked");
  expect(rows[2]).toHaveTextContent("CSVdirect");
  expect(rows[1]).toHaveTextContent("Not available");
  expect(scopes.getByText(source)).toBeVisible();
  expect(scopes.getByRole("radio", { name: "Manual" })).toBeChecked();
  expect(scopes.getByRole("radio", { name: "Automatic" })).toBeDisabled();
  expect(screen.getByRole("grid", { hidden: true }).closest("[inert]")).toBeTruthy();
  fireEvent.click(scopes.getByRole("button", { name: "Break Link" }));
  const prompt = screen.getByRole("alertdialog", { name: "Break Link" });
  fireEvent.click(within(prompt).getByRole("button", { name: "No" }));
  expect(links(doc)).toEqual(["CSVlinked", "CSVdirect"]);
  expect(controller.shell.GetUndoManager().GetUndoActionCount()).toBe(0);
  fireEvent.keyDown(dialog, { key: "Escape" });
  expect(screen.queryByRole("dialog", { name: "Edit Links" })).toBeNull();
  await openLinks();
});

it("breaks and restores ODS area link registrations while retaining the destination cells", /** Checks actual persistence, history, and live Navigator destination selection. @returns Completion. */ async () => {
  const { controller, frame, doc } = await loadFixture();
  const dispatcher = frame.GetDispatcher();
  const first = GetLinkNames(doc)[0];
  assert(first);
  const destination = new ScRange(first.GetDestArea());
  act(
    /** Opens the original Navigator deck. @returns Nothing. */
    () => {
      dispatcher.Execute(".uno:Navigator");
    },
  );
  const navigator = within(screen.getByRole("tree", { name: "Contents" }));
  fireEvent.keyDown(navigator.getByRole("treeitem", { name: "Linked areas" }), { key: "Enter" });
  const entry = navigator.getByRole("treeitem", { name: "CSVlinked" });
  expect(entry).toHaveAttribute("title", source);
  fireEvent.keyDown(entry, { key: "Enter" });
  const mark = new ScRange();
  controller.viewData.GetSimpleArea(mark);
  expect(mark.equals(destination)).toBe(true);

  const dialog = await openLinks();
  fireEvent.click(within(dialog).getByRole("button", { name: "Break Link" }));
  fireEvent.click(within(screen.getByRole("alertdialog")).getByRole("button", { name: "Yes" }));
  expect(links(doc)).toEqual(["CSVdirect"]);
  expect(first.GetLinkManager()).toBeUndefined();
  fireEvent.keyDown(dialog, { key: "Escape" });
  expect(navigator.queryByRole("treeitem", { name: "CSVlinked" })).toBeNull();
  expect(cellPresentation(doc, destination.aStart).text).toBe("First Name");
  expect(controller.shell.GetUndoManager().GetUndoActionCount()).toBe(1);

  const detached = decodeCalcDocument(structuredClone(encodeCalcDocument(doc)));
  const saved = await readOdsDocument(await writeOdsDocument(detached));
  try {
    expect(links(saved)).toEqual(["CSVdirect"]);
    expect(cellPresentation(saved, destination.aStart).text).toBe("First Name");
  } finally {
    saved.Dispose();
    detached.Dispose();
  }
  act(
    /** Restores the link's native registration. @returns Nothing. */
    () => {
      dispatcher.Execute(".uno:Undo");
    },
  );
  const restored = GetLinkNames(doc).at(-1);
  expect(links(doc)).toEqual(["CSVdirect", "CSVlinked"]);
  expect(restored?.GetDestArea().equals(destination)).toBe(true);
  expect(restored?.GetRefreshDelaySeconds()).toBe(1);
  expect(navigator.getByRole("treeitem", { name: "CSVlinked" })).toBeInTheDocument();
  const reopened = await readOdsDocument(await writeOdsDocument(doc));
  try {
    expect(links(reopened).sort()).toEqual(["CSVdirect", "CSVlinked"]);
    expect(cellPresentation(reopened, destination.aStart).text).toBe("First Name");
  } finally {
    reopened.Dispose();
  }
  act(
    /** Replays link removal. @returns Nothing. */
    () => {
      dispatcher.Execute(".uno:Redo");
    },
  );
  expect(links(doc)).toEqual(["CSVdirect"]);
  expect(cellPresentation(doc, destination.aStart).text).toBe("First Name");
});

it("breaks multiple selected area links and disables the source command when no links remain", /** Uses native range selection and records each removal. @returns Completion. */ async () => {
  const { controller, frame, doc } = await loadFixture();
  const dialog = await openLinks();
  const table = within(dialog).getByRole("table");
  const first = within(table).getAllByRole("button")[0];
  assert(first);
  fireEvent.keyDown(first, { key: "ArrowDown", shiftKey: true });
  expect(within(table).getAllByRole("button", { pressed: true })).toHaveLength(2);
  fireEvent.click(within(dialog).getByRole("button", { name: "Break Link" }));
  fireEvent.click(within(screen.getByRole("alertdialog")).getByRole("button", { name: "Yes" }));
  expect(links(doc)).toEqual([]);
  expect(controller.shell.GetUndoManager().GetUndoActionCount()).toBe(2);
  expect(within(dialog).getByRole("button", { name: "Break Link" })).toBeDisabled();
  fireEvent.keyDown(dialog, { key: "Escape" });
  expect(frame.GetDispatcher().QueryState(command).enabled).toBe(false);
  for (const tab of [4, 5])
    expect(cellPresentation(doc, new ScAddress(0, 0, tab)).text).toBe("First Name");
});

/** Loads the pinned linked-sheet workbook before mounting its native Edit Links command. @returns Mounted session and linked workbook. */
async function loadLinkedSheets() {
  const name = "tdf157897_main.ods";
  const bytes = new Uint8Array(
    await readFile("../../vendor/libreoffice-reference/sc/qa/unit/uicalc/data/" + name),
  );
  const doc = await readOdsDocument(bytes, { baseUrl: "file:///fixtures/main/" + name });
  active = createCalcSession();
  active.controller.shell.ReplaceDocument(
    doc,
    createDocument({ id: "sheet-link-refresh", suiteId: "calc", title: name }),
    { kind: "input", name, source: { kind: "external", reference: {} } },
  );
  render(<CalcWorkbench {...active} />);
  return { ...active, doc };
}

/** Grants the browser picker a local file for one native link action. @param dialog - Current Links dialog. @param name - Original dialog action. @param file - Selected local file. @returns Nothing. */
function chooseFile(dialog: HTMLElement, name: string, file: File): void {
  fireEvent.click(within(dialog).getByRole("button", { name }));
  fireEvent.change(within(dialog).getByLabelText("Linked source file"), {
    target: { files: [file] },
  });
}

/** Creates an independent source whose first sheet includes cached formula results. @param tab - Source sheet name. @returns Browser source file. */
async function replacementFile(tab = "Sheet1"): Promise<File> {
  const source = new ScDocShell();
  try {
    const document = source.GetDocument();
    document.RenameTab(0, unicode(tab));
    document.SetValue(new ScAddress(0, 0, 0), 37);
    document.SetString(new ScAddress(1, 0, 0), unicode("=A1+5"));
    const engine = document.GetEditEngine();
    engine.SetTextCurrentDefaults(unicode("first\nsecond"));
    document.FetchTable(0)?.CreateColumnIfNotExists(0).SetEditText(1, engine.CreateTextObject());
    document.SetString(new ScAddress(2, 0, 0), unicode("=A2"));
    return new File([new Uint8Array(await writeOdsDocument(document))], "revised source.ods");
  } finally {
    source.Close();
  }
}

it("ports tdf157897 through Edit Links Update and restores refreshed data with native history", /** Reloads the original source file and checks print range and workbook history. @returns Completion. */ async () => {
  const { doc, frame } = await loadLinkedSheets();
  const original = doc.FetchTable(0);
  assert(original);
  const range = original.GetPrintRange(0);
  assert(range);
  const cell = new ScAddress(2, 1, 0);
  doc.SetValue(cell, 97);
  const dialog = await openLinks();
  const bytes = new Uint8Array(
    await readFile(
      "../../vendor/libreoffice-reference/sc/qa/unit/uicalc/data/tdf157897_linked.ods",
    ),
  );
  chooseFile(dialog, "Update", new File([bytes], "tdf157897_linked.ods"));
  await waitFor(
    /** Waits for the source update to apply. @returns Nothing. */
    () => expect(doc.GetValue(cell)).toBe(6),
  );
  expect(doc.FetchTable(0)).toBe(original);
  expect(within(dialog).getByRole("row", { name: /tdf157897_linked/ })).toHaveTextContent("Manual");
  expect(original.GetPrintRangeCount()).toBe(1);
  expect(original.GetPrintRange(0)?.equals(range)).toBe(true);
  fireEvent.keyDown(dialog, { key: "Escape" });
  const dispatch = frame.GetDispatcher();
  act(
    /** Recovers the old linked cell and replays the refreshed copy. @returns Nothing. */
    () => {
      dispatch.Execute(".uno:Undo");
      expect(doc.GetValue(cell)).toBe(97);
      dispatch.Execute(".uno:Redo");
    },
  );
  expect(doc.GetValue(cell)).toBe(6);
});

it("modifies a linked source with normal and values-only sheets and preserves the new source on export", /** Verifies the same native client updates all worksheets in its group. @returns Completion. */ async () => {
  const { doc, frame } = await loadLinkedSheets();
  const first = doc.FetchTable(0);
  const second = doc.FetchTable(1);
  assert(first && second);
  const originalFile = text(first.GetLinkDoc());
  expect(first.GetPrintRangeCount()).toBe(1);
  second.SetLink(
    ScLinkMode.VALUE,
    first.GetLinkDoc(),
    first.GetLinkFlt(),
    first.GetLinkOpt(),
    first.GetLinkTab(),
    0,
  );
  const dialog = await openLinks();
  chooseFile(dialog, "Modify…", await replacementFile());
  await waitFor(
    /** Waits for both linked sheet modes to be refreshed. @returns Nothing. */
    () => expect(doc.GetValue(new ScAddress(1, 0, 1))).toBe(42),
  );
  expect(doc.GetFormulaCell(new ScAddress(1, 0, 0))).toBeTruthy();
  expect(doc.GetFormulaCell(new ScAddress(1, 0, 1))).toBeNull();
  expect(cellPresentation(doc, new ScAddress(2, 0, 1)).text).toBe("first\nsecond");
  expect(doc.GetFormulaCell(new ScAddress(2, 0, 1))).toBeNull();
  expect(within(dialog).getByRole("button", { name: "Update" })).toBeEnabled();
  expect(text(first.GetLinkDoc())).toBe("revised%20source.ods");
  expect(text(second.GetLinkDoc())).toBe("revised%20source.ods");
  fireEvent.keyDown(dialog, { key: "Escape" });
  const dispatch = frame.GetDispatcher();
  act(
    /** Returns the link metadata and file registration together. @returns Nothing. */
    () => {
      dispatch.Execute(".uno:Undo");
      expect(text(first.GetLinkDoc())).toBe(originalFile);
      expect(first.GetPrintRangeCount()).toBe(0);
      dispatch.Execute(".uno:Redo");
    },
  );
  expect(text(second.GetLinkDoc())).toBe("revised%20source.ods");
  const saved = await readOdsDocument(await writeOdsDocument(doc));
  try {
    expect(saved.GetLinkMode(1)).toBe(ScLinkMode.VALUE);
    expect(saved.GetValue(new ScAddress(1, 0, 1))).toBe(42);
  } finally {
    saved.Dispose();
  }
});

it("preserves the original sheet when the wrong file is picked, then writes the native missing-sheet diagnostic on Modify", /** Covers browser file confirmation and the source sheet lookup failure. @returns Completion. */ async () => {
  const { doc, controller } = await loadLinkedSheets();
  const dialog = await openLinks();
  const file = await replacementFile("Different");
  chooseFile(dialog, "Update", file);
  expect(await within(dialog).findByRole("alert")).toHaveTextContent("tdf157897_linked.ods");
  expect(doc.GetValue(new ScAddress(2, 1, 0))).toBe(6);
  expect(controller.shell.GetUndoManager().GetUndoActionCount()).toBe(0);
  chooseFile(dialog, "Modify…", file);
  await waitFor(
    /** Asserts the original linked-sheet failure output. @returns Nothing. */
    () =>
      expect(cellPresentation(doc, new ScAddress()).text).toBe("The link could not be updated."),
  );
  expect(cellPresentation(doc, new ScAddress(1, 2, 0)).text).toBe("Sheet1");
  expect(doc.GetValue(new ScAddress(2, 1, 0))).toBe(0);
  expect(controller.shell.GetUndoManager().GetUndoActionCount()).toBe(1);
});

it("writes #N/A only at referenced locations when a value link loses its source sheet", /** Ports reference-dependent failure marking from ScTableLink refresh. @returns Completion. */ async () => {
  const { doc } = await loadLinkedSheets();
  const target = doc.FetchTable(0);
  assert(target);
  target.SetLink(
    ScLinkMode.VALUE,
    target.GetLinkDoc(),
    target.GetLinkFlt(),
    target.GetLinkOpt(),
    target.GetLinkTab(),
    0,
  );
  const dependence = new ScAddress(0, 4, 1);
  const formula = unicode("=$Sheet1_2.$C$2+1");
  try {
    doc.SetString(dependence, formula);
  } finally {
    formula.dispose();
  }
  expect(doc.GetValue(dependence)).toBe(7);
  const dialog = await openLinks();
  chooseFile(dialog, "Modify…", await replacementFile("Different"));
  await waitFor(
    /** Checks the dependent formula after the missing source is applied. @returns Nothing. */
    () => expect(doc.GetFormulaCell(dependence)?.GetErrCode()).toBe(FormulaError.NotAvailable),
  );
  expect(doc.GetFormulaCell(new ScAddress(2, 1, 0))?.GetErrCode()).toBe(FormulaError.NotAvailable);
  expect(cellPresentation(doc, new ScAddress()).text).toBe("");
});

it("updates an existing external area, moves the two neighboring strips and restores formulas on undo", /** Exercises the original area link resize from Edit Links Update with the browser source picker. @returns Completion. */ async () => {
  active = createCalcSession();
  const { controller, frame } = active;
  const doc = controller.shell.GetDocument();
  const oldArea = new ScRange(1, 1, 0, 2, 2, 0);
  const data = new ScAreaLink("data.csv", ScDocShell.CSV_FILTER_NAME, "", "CSV_all", oldArea, 15);
  RegisterAreaLink(doc, data);
  doc.InsertTab(1, unicode("Other"));
  const formula = new ScAddress(0, 0, 1);
  const anchor = new ScAddress(1, 1, 0);
  const right = new ScAddress(3, 1, 0);
  const below = new ScAddress(2, 3, 0);
  doc.SetValue(anchor, 16);
  doc.SetNote(anchor, new ScPostIt(false, "Local linked-cell note"));
  doc.SetNote(right, new ScPostIt(false, "Adjacent note"));
  doc.SetValue(right, 21);
  doc.SetValue(below, 22);
  doc.SetFormula(formula, unicode("=SUM(Sheet1.B2:C3)"), doc.GetGrammar());
  render(<CalcWorkbench {...active} />);
  const dialog = await openLinks();
  chooseFile(dialog, "Update", new File(["1,2,3\n4,5,6\n7,8,9"], "data.csv"));
  await waitFor(
    /** Waits for the native source data to reach the original anchor. @returns Nothing. */
    () => expect(doc.GetValue(anchor)).toBe(1),
  );
  expect(data.GetDestArea().GetVars()).toEqual([1, 1, 0, 3, 3, 0]);
  expect(doc.GetValue(new ScAddress(4, 1, 0))).toBe(21);
  expect(doc.GetValue(new ScAddress(2, 4, 0))).toBe(22);
  expect(doc.GetValue(formula)).toBe(45);
  expect(data.GetRefreshDelaySeconds()).toBe(15);
  fireEvent.keyDown(dialog, { key: "Escape" });
  act(
    /** Restores the native linked area, cells, and formula extent without reopening the source. @returns Nothing. */
    () => {
      frame.GetDispatcher().Execute(".uno:Undo");
      expect(data.GetDestArea().equals(oldArea)).toBe(true);
      expect(doc.GetValue(anchor)).toBe(16);
      expect(doc.GetValue(right)).toBe(21);
      expect(doc.GetNote(right)).toBeTruthy();
      // CALC-1016: The native FitBlock clears notes inside the link and history omits them.
      expect(doc.GetNote(anchor)).toBeNull();
      expect(doc.GetValue(below)).toBe(22);
      expect(doc.GetValue(formula)).toBe(16);
      frame.GetDispatcher().Execute(".uno:Redo");
    },
  );
  expect(doc.GetValue(formula)).toBe(45);
  // The native history sets the link bounds before shifting cells again.
  expect(data.GetDestArea().GetVars()).toEqual([1, 1, 0, 3, 4, 0]);
});

it("changes an external area source from Edit Links and restores its prior source (CALC-1014)", /** Exercises a smaller source and the native file-name undo/redo. @returns Completion. */ async () => {
  active = createCalcSession();
  const { controller, frame } = active;
  const doc = controller.shell.GetDocument();
  const oldArea = new ScRange(0, 0, 0, 1, 1, 0);
  const data = new ScAreaLink("old.csv", ScDocShell.CSV_FILTER_NAME, "", "CSV_all", oldArea, 0);
  RegisterAreaLink(doc, data);
  const beside = new ScAddress(2, 0, 0);
  const below = new ScAddress(0, 2, 0);
  doc.SetValue(beside, 55);
  doc.SetValue(below, 54);
  render(<CalcWorkbench {...active} />);
  const dialog = await openLinks();
  chooseFile(dialog, "Modify…", new File(["42"], "new.csv"));
  await waitFor(
    /** Waits for the native list to report the replacement source. @returns Nothing. */
    () => expect(within(dialog).getByRole("row", { name: /new\.csv/u })).toBeVisible(),
  );
  expect(data.GetDestArea().GetVars()).toEqual([0, 0, 0, 0, 0, 0]);
  expect(doc.GetValue(new ScAddress(0, 0, 0))).toBe(42);
  expect(doc.GetValue(new ScAddress(1, 0, 0))).toBe(55);
  expect(doc.GetValue(new ScAddress(0, 1, 0))).toBe(54);
  fireEvent.keyDown(dialog, { key: "Escape" });
  act(
    /** Replays original update metadata and shrink geometry through the history manager. @returns Nothing. */
    () => {
      frame.GetDispatcher().Execute(".uno:Undo");
      expect(data.GetFile()).toBe("old.csv");
      expect(data.GetDestArea().GetVars()).toEqual([0, 0, 0, 1, 2, 0]);
      expect(doc.GetValue(beside)).toBe(55);
      expect(doc.GetValue(below)).toBe(54);
      frame.GetDispatcher().Execute(".uno:Redo");
      expect(data.GetFile()).toBe("new.csv");
    },
  );
  const reopened = await readOdsDocument(await writeOdsDocument(doc));
  try {
    const restored = GetLinkNames(reopened)[0];
    assert(restored);
    expect(restored.GetFile()).toContain("new.csv");
    expect(restored.GetDestArea().GetVars()).toEqual([0, 0, 0, 0, 0, 0]);
    expect(reopened.GetValue(new ScAddress(0, 0, 0))).toBe(42);
  } finally {
    reopened.Dispose();
  }
});
