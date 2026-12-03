/** @fileoverview Exercises pinned Writer structural table redlines in the native model, browser and ODT paths. */
import { readFileSync } from "node:fs";
import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { assert, expect, it, vi } from "vitest";
import { SvxPrintItem } from "../../../editeng/inc/prntitem";
import { RedlineType } from "../../../svx/inc/ctredlin";
import { Date } from "../../../tools/source/datetime/tdate";
import { DateTime } from "../../../tools/source/datetime/datetime";
import { RES_PRINT } from "../../inc/hintids";
import { SwPosition } from "../../source/core/crsr/pam";
import { SwRangeRedline, SwRedlineData } from "../../source/core/doc/docredln";
import type { SwTextNode } from "../../source/core/txtnode/ndtxt";
import { readOdtDocument } from "../../source/filter/xml/swxml";
import { writeOdtDocument } from "../../source/filter/xml/wrtxml";
import { importWriterXml } from "../../source/filter/xml/xmlimp";
import { WRITER_COMMAND_IDS } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { decodeWriterDocument, encodeWriterDocument } from "../filter/xml/writer-document-codec";
import { SEARCH_OPTIONS_KEY } from "../storage/writer-search-options-store";
import { WriterWorkbench } from "./writer-view";

const metadata = { title: "Tracked table changes" };
const show = WRITER_COMMAND_IDS.showTrackedChanges;

/** Loads the original LibreOffice flat XML document. @param file - Pinned source fixture name. @returns Original Writer model. */
function loadFixture(file: string) {
  const content = readFileSync(
    `../../vendor/libreoffice-reference/sw/qa/extras/layout/data/${file}`,
    "utf8",
  ).replaceAll("office:document", "office:document-content");
  return importWriterXml(undefined, content, metadata).document;
}

/** Mounts the actual Writer workbench over a model. @param document - Optional imported model. @returns Original shell and mounted browser workbench. */
function mountTableDocument(document?: ReturnType<typeof loadFixture>) {
  const session = createWriterDocumentSession();
  if (document)
    session.docShell.ReplaceDocument(document, session.docShell.GetDocumentState(), {
      kind: "untitled",
      name: metadata.title,
    });
  const workbench = render(<WriterWorkbench isActive view={session.view} />);
  return { session, workbench };
}

/** Finds painted rows while excluding the browser measurement surface. @param table - Original table name. @returns Displayed rows in physical page order. */
function rows(table: string): HTMLElement[] {
  return screen.queryAllByRole("table", { name: table }).flatMap(
    /** Resolves each represented table fragment. @param fragment - Physical table fragment. @returns Its painted rows. */
    (fragment) => within(fragment).getAllByRole("row"),
  );
}

/** Toggles the actual view command. @param session - Native view owner. @returns Nothing. */
function toggle(session: ReturnType<typeof createWriterDocumentSession>): void {
  act(
    /** Uses the slot dispatched by the Edit menu. @returns Nothing. */ () => {
      expect(session.view.Execute(show).status).toBe("executed");
    },
  );
}

it("hides tracked tables and rows from tdf144057 and restores the original layout owners", /** Ports the pinned table-level and row-level visibility assertions. @returns Completion. */ async () => {
  const measure = HTMLElement.prototype.getBoundingClientRect;
  const device = vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(
    /** Supplies a measured row height for the fixture's 96-point text in jsdom. @param this - Current device element. @returns Measured rectangle. */
    function (this: HTMLElement) {
      return this.dataset.writerTableRow === undefined
        ? measure.call(this)
        : new DOMRect(0, 0, 600, 128);
    },
  );
  const document = loadFixture("tdf144057.fodt");
  const { session, workbench } = mountTableDocument(document);
  try {
    const [first, second] = document.GetTables();
    assert(first && second);
    await waitFor(
      /** Waits for device row measurement and paginated frames. @returns Nothing. */
      () => expect(screen.getAllByRole("document")).toHaveLength(4),
    );
    expect(rows("Table1")).toHaveLength(12);
    expect(rows("Table2")).toHaveLength(12);
    expect(rows("Table1").at(5)).toHaveTextContent("A6");
    expect(rows("Table1").at(-1)).toHaveTextContent("A12");

    toggle(session);
    expect(screen.getAllByRole("document")).toHaveLength(1);
    expect(rows("Table1")).toHaveLength(0);
    const shown = rows("Table2");
    expect(shown).toHaveLength(5);
    expect(
      shown.map(
        /** Reads original table row identity from the compacted physical layout. @param row - Original displayed row. @returns Original coordinate. */
        (row) => row.dataset.writerTableRow,
      ),
    ).toEqual(["0", "2", "5", "10", "11"]);
    expect(shown.at(-1)).toHaveTextContent("B12");
    expect(first.GetTabLines()).toHaveLength(12);
    expect(second.GetTabLines()).toHaveLength(12);

    toggle(session);
    expect(rows("Table1")).toHaveLength(12);
    expect(rows("Table2")).toHaveLength(12);
    expect(rows("Table2").at(5)).toHaveTextContent("B6");
    expect(rows("Table2").at(-1)).toHaveTextContent("B12");
  } finally {
    workbench.unmount();
    session.Close();
    device.mockRestore();
  }
});

it("gives tracked rows precedence over cell fills in changed_table_rows", /** Ports the native redline color assertions through the browser and Worker graph. @returns Completion. */ async () => {
  const imported = loadFixture("changed_table_rows.fodt");
  const document = decodeWriterDocument(structuredClone(encodeWriterDocument(imported)));
  imported.Dispose();
  const { session, workbench } = mountTableDocument(document);
  try {
    const [deleted, plain, inserted] = rows("Table1");
    assert(deleted && plain && inserted);
    expect(deleted).toHaveStyle({ backgroundColor: "#fce6f4" });
    expect(inserted).toHaveStyle({ backgroundColor: "#e1f2fa" });
    expect(within(deleted).getAllByRole("cell").at(-1)).toHaveStyle({
      backgroundColor: "transparent",
    });
    expect(within(inserted).getAllByRole("cell").at(-1)).toHaveStyle({
      backgroundColor: "transparent",
    });
    expect(within(plain).getAllByRole("cell").at(-1)).toHaveStyle({ backgroundColor: "#3faf46" });
    const reopened = await readOdtDocument(await writeOdtDocument(document, metadata), metadata);
    try {
      const [table] = reopened.document.GetTables();
      expect(
        table?.GetTabLines().map(
          /** Inspects the restored row type, including the ODF extension. @param row - Model line. @returns Its redline type. */
          (row) => row.GetRedlineType(),
        ),
      ).toEqual([RedlineType.Delete, RedlineType.None, RedlineType.Insert]);
    } finally {
      reopened.document.Dispose();
    }
  } finally {
    workbench.unmount();
    session.Close();
  }
});

/** Registers a deletion in the original cell contents. @param node - Actual paragraph. @param length - Number of initial characters deleted. @returns Nothing. */
function deleteCellText(node: SwTextNode, length: number): void {
  const start = new SwPosition(node);
  const end = new SwPosition(node, length);
  node
    .GetDoc()
    .GetIDocumentRedlineAccess()
    .GetRedlineTable()
    .Insert(
      new SwRangeRedline(
        new SwRedlineData(RedlineType.Delete, 0, new DateTime(new Date(2, 1, 2024)), 0, ""),
        end,
        start,
      ),
    );
  end.Dispose();
  start.Dispose();
}

it("omits a tracked cell from layout and search while leaving sibling model coordinates intact", /** Checks the native first-redline rule through the Worker, ODT and the Find toolbar. @returns Completion. */ async () => {
  localStorage.removeItem(SEARCH_OPTIONS_KEY);
  const session = createWriterDocumentSession();
  const document = session.docShell.GetDoc();
  const table = document.nodes.MakeTableNode("Tracked cells");
  table.AddColumnWidth(1800);
  table.AddColumnWidth(1800);
  const [gone, kept] = document.nodes.AppendTableRow(table, 2).GetTabBoxes();
  assert(gone && kept);
  const [first] = gone.GetParagraphs();
  const [second] = kept.GetParagraphs();
  assert(first && second);
  first.SetText("prefix needle");
  second.SetText("kept needle");
  gone.ClaimFrameFormat().SetFormatAttr(new SvxPrintItem(RES_PRINT, false));
  deleteCellText(first, 6);
  const worker = decodeWriterDocument(structuredClone(encodeWriterDocument(document)));
  try {
    const reopened = await readOdtDocument(await writeOdtDocument(worker, metadata), metadata);
    try {
      const box = reopened.document.GetTables()[0]?.GetTabLines()[0]?.GetTabBoxes()[0];
      expect(box?.GetFormat().hasTextChangesOnly).toBe(false);
      expect(box?.GetRedlineType()).toBe(RedlineType.Delete);
      expect(box?.GetParagraphs()[0]?.GetText()).toBe("prefix needle");
    } finally {
      reopened.document.Dispose();
    }
  } finally {
    worker.Dispose();
  }
  const workbench = render(<WriterWorkbench isActive view={session.view} />);
  try {
    const cell = screen.getByRole("textbox", { name: "Row 1 column 1 paragraph 1" });
    expect(cell.closest("[data-writer-table-box]")).toHaveStyle({ backgroundColor: "#fce6f4" });
    toggle(session);
    expect(screen.queryByRole("textbox", { name: "Row 1 column 1 paragraph 1" })).toBeNull();
    expect(screen.getByRole("textbox", { name: "Row 1 column 2 paragraph 1" })).toHaveTextContent(
      "kept needle",
    );
    expect(first.GetText()).toBe("prefix needle");
    fireEvent.keyDown(window, { key: "f", ctrlKey: true });
    const toolbar = within(screen.getByRole("toolbar", { name: "Find" }));
    fireEvent.change(toolbar.getByRole("combobox", { name: "Find" }), {
      target: { value: "needle" },
    });
    fireEvent.click(toolbar.getByRole("button", { name: "Find All" }));
    expect(toolbar.getByRole("status")).toHaveTextContent("One match found.");
    expect(session.view.GetWrtShell().GetCursor().Start().GetNode()).toBe(second);
    toggle(session);
    expect(screen.getByRole("textbox", { name: "Row 1 column 1 paragraph 1" })).toHaveTextContent(
      "prefix needle",
    );
  } finally {
    workbench.unmount();
    session.Close();
  }
});

it("paints and hides whole tables covered by text changes", /** Ports testTdf155187_TableInTextChange and checks the surviving joined body text. @returns Nothing. */ () => {
  const document = loadFixture("table_in_text_change.fodt");
  const { session, workbench } = mountTableDocument(document);
  try {
    for (const row of rows("Table1")) expect(row).toHaveStyle({ backgroundColor: "#fce6f4" });
    for (const row of rows("Table2")) expect(row).toHaveStyle({ backgroundColor: "#e1f2fa" });
    expect(rows("Table1")).toHaveLength(2);
    expect(rows("Table2")).toHaveLength(2);
    toggle(session);
    expect(rows("Table1")).toHaveLength(0);
    expect(rows("Table2")).toHaveLength(2);
    expect(screen.getByRole("textbox", { name: "Writer document text" })).toHaveTextContent(
      /^tables in tracked text insertion$/u,
    );
    expect(document.GetTables()).toHaveLength(2);
    toggle(session);
    expect(rows("Table1")).toHaveLength(2);
  } finally {
    workbench.unmount();
    session.Close();
  }
});

it("retains the native row scan boundary when the last redline is in an early cell", /** Characterizes WRITER-824 with an unrelated later change and checks the original document text. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  try {
    const document = session.docShell.GetDoc();
    const table = document.nodes.MakeTableNode("Tracked row");
    table.AddColumnWidth(1800);
    table.AddColumnWidth(1800);
    const row = document.nodes.AppendTableRow(table, 2);
    const [left, right] = row.GetTabBoxes();
    const first = left?.GetParagraphs()[0];
    const second = right?.GetParagraphs()[0];
    assert(first && second);
    first.SetText("deleted");
    second.SetText("plain");
    row.ClaimFrameFormat().SetFormatAttr(new SvxPrintItem(RES_PRINT, false));
    deleteCellText(first, first.Len());
    expect(row.GetRedlineType()).toBe(RedlineType.Delete);
    const later = document.nodes.MakeTextNode("unrelated");
    deleteCellText(later, later.Len());
    expect(row.GetRedlineType()).toBe(RedlineType.None);
    expect(second.GetText()).toBe("plain");
  } finally {
    session.Close();
  }
});

it("accepts an imported structural row from the Track Changes menu and restores its rendered state", /** Uses the pinned changed_table_rows data through the mounted menu and native history. @returns Nothing. */ () => {
  const document = loadFixture("changed_table_rows.fodt");
  const { session, workbench } = mountTableDocument(document);
  try {
    const shell = session.view.GetWrtShell(),
      tracked = document.GetTables()[0]?.GetTabLines()[0]?.GetTabBoxes()[0]?.GetParagraphs()[0];
    assert(tracked);
    expect(rows("Table1")).toHaveLength(3);
    act(
      /** Moves outside the inline redline so the row state admits the command. @returns Nothing. */ () => {
        const end = new SwPosition(tracked, tracked.Len());
        try {
          shell.UpdateCursor(end);
        } finally {
          end.Dispose();
        }
      },
    );
    fireEvent.click(screen.getByRole("menuitem", { name: "Edit" }));
    const submenu = screen.getByRole("menuitem", { name: "Track Changes" });
    submenu.focus();
    fireEvent.keyDown(submenu, { key: "ArrowRight" });
    fireEvent.click(screen.getByRole("menuitem", { name: "Accept" }));
    expect(rows("Table1")).toHaveLength(2);
    act(
      /** Restores the original deleted row in native history. @returns Nothing. */ () => {
        expect(shell.Undo()).toBe(true);
      },
    );
    expect(rows("Table1")).toHaveLength(3);
    expect(rows("Table1")[0]).toHaveStyle({ backgroundColor: "#fce6f4" });
  } finally {
    workbench.unmount();
    session.Close();
  }
});
