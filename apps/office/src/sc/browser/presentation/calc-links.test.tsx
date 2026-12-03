/** @fileoverview Native Calc Edit Links, area registration history, and Navigator routing. */
import { readFile } from "node:fs/promises";
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, assert, expect, it } from "vitest";
import { DocumentArchive } from "../../../package/source/zippackage/document-archive";
import { createDocument } from "../../../sfx2/source/doc/objsh";
import { text, unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { FormulaError } from "../../../formula/inc/errorcodes";
import { ScDocShell } from "../../source/ui/docshell/docsh";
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
  const linkedAreas = screen.getByText("Linked areas").closest("details");
  assert(linkedAreas);
  const navigator = within(linkedAreas);
  const entry = navigator.getByRole("button", { name: "CSVlinked" });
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
  expect(navigator.queryByRole("button", { name: "CSVlinked" })).toBeNull();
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
  expect(navigator.getByRole("button", { name: "CSVlinked" })).toBeInTheDocument();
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
  fireEvent.change(within(dialog).getByLabelText("Linked sheet source file"), {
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
