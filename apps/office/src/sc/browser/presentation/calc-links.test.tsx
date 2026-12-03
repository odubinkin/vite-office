/** @fileoverview Native Calc Edit Links, area registration history, and Navigator routing. */
import { readFile } from "node:fs/promises";
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, assert, expect, it } from "vitest";
import { DocumentArchive } from "../../../package/source/zippackage/document-archive";
import { createDocument } from "../../../sfx2/source/doc/objsh";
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
