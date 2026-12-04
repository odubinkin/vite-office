/** @fileoverview Exercises pinned Writer structural table redlines in the native model, browser and ODT paths. */
import { readFileSync } from "node:fs";
import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { assert, expect, it, vi } from "vitest";
import { SvxPrintItem } from "../../../editeng/inc/prntitem";
import { RedlineType } from "../../../svx/inc/ctredlin";
import { Date } from "../../../tools/source/datetime/tdate";
import { DateTime } from "../../../tools/source/datetime/datetime";
import { RES_PRINT } from "../../inc/hintids";
import { DocumentArchive } from "../../../package/source/zippackage/document-archive";
import { SwPaM, SwPosition } from "../../source/core/crsr/pam";
import { SwRangeRedline, SwRedlineData } from "../../source/core/doc/docredln";
import type { SwDoc } from "../../source/core/doc/doc";
import { SectionType, SwSectionData } from "../../source/core/docnode/section";
import { SwTableNode, type SwNode } from "../../source/core/docnode/node";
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

it.each(["text", "table", "end"] as const)(
  "reopens and reviews a saved whole-table deletion before %s",
  /** Exercises native deletion payloads and the actual Writer review slots. @param next - Original block or story end following the deleted table. @returns Completion. */
  async (next) => {
    const source = createWriterDocumentSession();
    const document = source.view.GetWrtShell().GetDoc();
    const preceding = document.paragraphs[0];
    assert(preceding);
    preceding.SetText("Before");
    const table = document.nodes.MakeTableNode("Whole deletion", {}, preceding);
    const row = document.nodes.AppendTableRow(table, 2);
    const left = row.GetTabBoxes()[0]?.GetParagraphs()[0];
    const right = row.GetTabBoxes()[1]?.GetParagraphs()[0];
    assert(left && right);
    left.SetText("First cell");
    right.SetText("Second cell");
    const tableNode = table.GetTableNode();
    let anchor: SwNode = tableNode.EndOfSectionNode();
    if (next === "text") anchor = document.nodes.MakeTextNode("After");
    else if (next === "table") {
      const following = document.nodes.MakeTableNode("Following table");
      document.nodes.AppendTableRow(following, 1);
      anchor = following.GetTableNode();
    }
    const start = new SwPosition(tableNode);
    const end = new SwPosition(anchor);
    const markStart = new SwPosition(left, 1);
    const markEnd = new SwPosition(left, 4);
    const mark = new SwPaM(markEnd, markStart);
    const changes = document.GetIDocumentRedlineAccess().GetRedlineTable();
    const stamp = new DateTime(DateTime.SYSTEM);
    const inserted =
      next === "end" ? new SwRedlineData(RedlineType.Insert, 0, stamp, 0, "") : undefined;
    const redline = new SwRangeRedline(
      new SwRedlineData(RedlineType.Delete, 0, stamp, 0, "", inserted),
      end,
      start,
    );
    changes.Insert(redline);
    let reopened: ReturnType<typeof mountTableDocument> | undefined;
    try {
      const bookmark = document.GetIDocumentMarkAccess().MakeBookmark(mark, "Table text");
      assert(bookmark);
      const originalNodes = document.nodes.entries();
      const bytes = await writeOdtDocument(document, metadata);
      const archive = await DocumentArchive.open(bytes);
      const content = await archive.readTextEntry("content.xml");
      const deletion = /<text:deletion>([\s\S]*?)<\/text:deletion>/u.exec(content)?.[1];
      expect(deletion).toContain('<table:table table:name="Whole deletion"');
      expect(deletion).toContain('<text:bookmark-start text:name="Table text"');
      expect(content.split("</text:tracked-changes>")[1]).not.toContain("Whole deletion");
      expect(document.nodes.entries()).toEqual(originalNodes);
      expect(redline.Start().GetNode()).toBe(tableNode);
      expect(redline.End().GetNode()).toBe(anchor);
      expect(document.GetIDocumentMarkAccess().FindMark("Table text")).toBe(bookmark);
      expect(bookmark.GetMarkStart().GetNode()).toBe(left);

      const model = (await readOdtDocument(bytes, metadata)).document;
      reopened = mountTableDocument(model);
      const { session } = reopened;
      const shell = session.view.GetWrtShell();
      const restored = model.GetTables()[0];
      assert(restored);
      const restoredNode = restored.GetTableNode();
      const cell = restored.GetTabLines()[0]?.GetTabBoxes()[0]?.GetParagraphs()[0];
      assert(cell);
      const records = model.GetIDocumentRedlineAccess().GetRedlineTable();
      expect(records.entries()).toHaveLength(1);
      expect(records.entries()[0]?.Start().GetNode()).toBe(restoredNode);
      expect(model.GetIDocumentMarkAccess().FindMark("Table text")?.GetMarkStart().GetNode()).toBe(
        cell,
      );
      expect(rows("Whole deletion")).toHaveLength(1);
      toggle(session);
      expect(rows("Whole deletion")).toHaveLength(0);
      toggle(session);
      const position = new SwPosition(cell);
      try {
        act(
          /** Accepts the actual structural deletion and restores it through Undo. @returns Nothing. */
          () => {
            shell.SetCursor(position);
            expect(session.view.Execute(WRITER_COMMAND_IDS.acceptTrackedChange).status).toBe(
              "executed",
            );
            expect(model.GetTables()).toHaveLength(next === "table" ? 1 : 0);
            expect(shell.Undo()).toBe(true);
            expect(model.GetTables()[0]).toBe(restored);
          },
        );
        if (next === "table") {
          act(
            /** Opens the original review dialog for the restored table deletion. @returns Nothing. */
            () =>
              expect(session.view.Execute(WRITER_COMMAND_IDS.acceptTrackedChanges).status).toBe(
                "executed",
              ),
          );
          const manage = within(screen.getByRole("dialog", { name: "Manage Changes" }));
          fireEvent.click(manage.getByRole("button", { name: "Deleted" }));
          fireEvent.click(manage.getByRole("button", { name: "Reject" }));
        } else
          act(
            /** Rejects the same tracked deletion through its restored cell caret. @returns Nothing. */
            () => {
              position.Assign(cell, 0);
              shell.SetCursor(position);
              expect(session.view.Execute(WRITER_COMMAND_IDS.rejectTrackedChange).status).toBe(
                "executed",
              );
            },
          );
        expect(model.GetTables()[0]).toBe(restored);
        expect(records.entries()).toHaveLength(inserted ? 1 : 0);
        if (inserted) {
          expect(records.entries()[0]?.GetRedlineData().GetType()).toBe(RedlineType.Insert);
          act(
            /** Reinstates both tracked layers before a second structural review. @returns Nothing. */
            () => expect(shell.Undo()).toBe(true),
          );
          expect(records.entries()[0]?.GetRedlineData().GetType()).toBe(RedlineType.Delete);
          expect(records.entries()[0]?.GetRedlineData().GetNext()?.GetType()).toBe(
            RedlineType.Insert,
          );
        }
      } finally {
        position.Dispose();
      }
    } finally {
      reopened?.workbench.unmount();
      reopened?.session.Close();
      mark.Dispose();
      markEnd.Dispose();
      markStart.Dispose();
      end.Dispose();
      start.Dispose();
      source.Close();
    }
  },
);

it.each([false, true])(
  "records and accepts a deletion spanning text and a complete table, trailing survivor %s",
  /** Drives actual tracked deletion and review through Writer's text selection and verifies the stored ODT graph. @param joinPrev - Whether the leading paragraph is selected from its start. @returns Completion. */
  async (joinPrev) => {
    const source = createWriterDocumentSession();
    const { view } = source;
    const shell = view.GetWrtShell();
    const doc = shell.GetDoc();
    const first = doc.paragraphs[0];
    assert(first);
    first.SetText("Left selected");
    const last = doc.nodes.MakeTextNode("removed Right");
    const table = doc.nodes.MakeTableNode("Between endpoints", {}, first);
    const row = doc.nodes.AppendTableRow(table, 2);
    const wrapper = joinPrev
      ? doc.nodes.InsertTextSection(
          table.GetTableNode(),
          new SwSectionData(SectionType.Content, "Table wrapper"),
          undefined,
          table.GetTableNode(),
        )
      : undefined;
    const cell = row.GetTabBoxes()[0]?.GetParagraphs()[0];
    const other = row.GetTabBoxes()[1]?.GetParagraphs()[0];
    assert(cell && other);
    cell.SetText("Marked cell");
    other.SetText("Second cell");
    const nodes = doc.nodes;
    const originalNodes = nodes.entries();
    const access = doc.GetIDocumentRedlineAccess();
    const changes = access.GetRedlineTable();
    const start = new SwPosition(first, joinPrev ? 0 : 4);
    const end = new SwPosition(last, 7);
    const bookmarkStart = new SwPosition(cell, 1);
    const bookmarkEnd = new SwPosition(cell, 4);
    const bookmarkRange = new SwPaM(bookmarkEnd, bookmarkStart);
    const mounted = render(<WriterWorkbench isActive view={view} />);
    let reopened: SwDoc | undefined;
    let worker: SwDoc | undefined;
    try {
      const bookmark = doc.GetIDocumentMarkAccess().MakeBookmark(bookmarkRange, "Table selection");
      assert(bookmark);
      act(
        /** Turns on native change recording and deletes the selected text range. @returns Nothing. */
        () => {
          expect(view.Execute(WRITER_COMMAND_IDS.trackChanges).status).toBe("executed");
          shell.SetPaM(end, start);
          expect(shell.DeleteSelection()).toBe(true);
        },
      );
      const original = changes.entries()[0];
      assert(original);
      expect(changes.entries()).toHaveLength(1);
      expect(original.Start().GetNode()).toBe(first);
      expect(original.End().GetNode()).toBe(last);
      expect(original.GetRedlineData().GetType()).toBe(RedlineType.Delete);
      expect(doc.GetTables()).toEqual([table]);

      toggle(source);
      expect(rows("Between endpoints")).toHaveLength(0);
      expect(screen.getByRole("textbox", { name: "Writer document text" })).toHaveTextContent(
        joinPrev ? "Right" : "Left Right",
      );
      toggle(source);
      expect(rows("Between endpoints")).toHaveLength(1);

      const bytes = await writeOdtDocument(doc, metadata);
      const archive = await DocumentArchive.open(bytes);
      const content = await archive.readTextEntry("content.xml");
      const payload = /<text:deletion>([\s\S]*?)<\/text:deletion>/u.exec(content)?.[1];
      expect(payload).toContain('<table:table table:name="Between endpoints"');
      expect(payload).toContain('<text:bookmark-start text:name="Table selection"');
      if (wrapper) expect(payload).toContain('<text:section text:name="Table wrapper"');
      expect(content.split("</text:tracked-changes>")[1]).not.toContain("Between endpoints");
      expect(nodes.entries()).toEqual(originalNodes);
      expect(doc.GetIDocumentMarkAccess().FindMark("Table selection")).toBe(bookmark);
      expect(changes.entries()).toEqual([original]);
      expect(original.Start().GetNode()).toBe(first);
      expect(original.End().GetNode()).toBe(last);
      let reopenedBytes = bytes;
      if (joinPrev) {
        worker = decodeWriterDocument(structuredClone(encodeWriterDocument(doc)));
        reopenedBytes = await writeOdtDocument(worker, metadata);
      }
      reopened = (await readOdtDocument(reopenedBytes, metadata)).document;
      const restoredTable = reopened.GetTables()[0];
      const restoredRange = reopened.GetIDocumentRedlineAccess().GetRedlineTable().entries()[0];
      assert(restoredTable && restoredRange);
      const restoredCells = restoredTable.GetTabLines()[0]?.GetTabBoxes();
      expect(restoredCells?.[0]?.GetParagraphs()[0]?.GetText()).toBe("Marked cell");
      expect(restoredCells?.[1]?.GetParagraphs()[0]?.GetText()).toBe("Second cell");
      expect(
        restoredTable.GetTableNode().FindSectionNode()?.GetSection().GetSectionData().name,
      ).toBe(wrapper ? "Table wrapper" : undefined);
      expect(restoredRange.Start().GetContentIndex()).toBe(start.GetContentIndex());
      expect(restoredRange.End().GetContentIndex()).toBe(7);
      expect(restoredRange.Start().GetNode().GetTextNode()?.GetText()).toBe("Left selected");
      expect(restoredRange.End().GetNode().GetTextNode()?.GetText()).toBe("removed Right");
      expect(
        reopened
          .GetIDocumentMarkAccess()
          .FindMark("Table selection")
          ?.GetMarkStart()
          .GetNode()
          .FindTableNode(),
      ).toBe(restoredTable.GetTableNode());

      act(
        /** Applies the single whole range through native Writer change review. @returns Nothing. */
        () => {
          shell.SetCursor(start);
          expect(view.Execute(WRITER_COMMAND_IDS.acceptTrackedChange).status).toBe("executed");
        },
      );
      expect(doc.GetTables()).toHaveLength(0);
      const survivor = joinPrev ? last : first;
      expect(doc.paragraphs).toEqual([survivor]);
      expect(survivor.GetText()).toBe(joinPrev ? " Right" : "Left Right");
      expect(changes.entries()).toHaveLength(0);
      act(
        /** Restores the original table, text endpoints, and cell mark. @returns Nothing. */
        () => expect(shell.Undo()).toBe(true),
      );
      expect(doc.GetTables()).toEqual([table]);
      expect(nodes.entries()).toEqual(originalNodes);
      expect(changes.entries()).toEqual([original]);
      expect(
        doc.GetIDocumentMarkAccess().FindMark("Table selection")?.GetMarkStart().GetNode(),
      ).toBe(cell);
      act(
        /** Replays accept, then verifies ordinary deletion after undoing the recording. @returns Nothing. */
        () => {
          expect(shell.Redo()).toBe(true);
          expect(doc.GetTables()).toHaveLength(0);
          expect(shell.Undo()).toBe(true);
          expect(shell.Undo()).toBe(true);
          expect(view.Execute(WRITER_COMMAND_IDS.trackChanges).status).toBe("executed");
          expect(access.IsRedlineOn()).toBe(false);
          start.Assign(first, joinPrev ? 0 : 4);
          end.Assign(last, 7);
          shell.SetPaM(end, start);
          expect(shell.DeleteSelection()).toBe(true);
        },
      );
      expect(doc.GetTables()).toHaveLength(0);
      expect(doc.paragraphs).toEqual([survivor]);
      expect(changes.entries()).toHaveLength(0);
      act(
        /** Restores the selected table after ordinary Delete. @returns Nothing. */
        () => expect(shell.Undo()).toBe(true),
      );
      expect(nodes.entries()).toEqual(originalNodes);
    } finally {
      reopened?.Dispose();
      worker?.Dispose();
      bookmarkRange.Dispose();
      bookmarkEnd.Dispose();
      bookmarkStart.Dispose();
      end.Dispose();
      start.Dispose();
      mounted.unmount();
      source.Close();
    }
  },
);

it("keeps the pinned paragraph-start fallback when a cross-owner deletion reaches a section's final table", /** Exercises the i60396 correction and the resulting valid reversed bounds. @returns Nothing. */ () => {
  const source = createWriterDocumentSession();
  const shell = source.view.GetWrtShell();
  const doc = shell.GetDoc();
  const first = doc.paragraphs[0];
  assert(first);
  first.SetText("Left selected");
  const last = doc.nodes.MakeTextNode("removed Right");
  const table = doc.nodes.MakeTableNode("Section's final table", {}, first);
  const row = doc.nodes.AppendTableRow(table, 2);
  const left = row.GetTabBoxes()[0]?.GetParagraphs()[0];
  const right = row.GetTabBoxes()[1]?.GetParagraphs()[0];
  assert(left && right);
  left.SetText("First cell");
  right.SetText("Second cell");
  doc.nodes.InsertTextSection(
    first,
    new SwSectionData(SectionType.Content, "Section ending with a table"),
    undefined,
    table.GetTableNode(),
  );
  const start = new SwPosition(first, 4);
  const end = new SwPosition(last, 7);
  try {
    expect(source.view.Execute(WRITER_COMMAND_IDS.trackChanges).status).toBe("executed");
    shell.SetPaM(end, start);
    expect(shell.DeleteSelection()).toBe(true);
    const entries = doc.GetIDocumentRedlineAccess().GetRedlineTable().entries();
    expect(entries).toHaveLength(4);
    expect(entries[0]?.Start().GetNode()).toBe(first);
    expect(entries[0]?.Start().GetContentIndex()).toBe(0);
    expect(entries[0]?.End().GetNode()).toBe(first);
    expect(entries[0]?.End().GetContentIndex()).toBe(4);
    expect(entries[1]?.Start().GetNode()).toBe(left);
    expect(entries[2]?.Start().GetNode()).toBe(right);
    expect(entries[3]?.Start().GetNode()).toBe(last);
    expect(entries[3]?.End().GetContentIndex()).toBe(7);
  } finally {
    end.Dispose();
    start.Dispose();
    source.Close();
  }
});

it("merges the visible text around the deleted table from redline_table.fodt", /** Ports testRedlineTables' visible merged text and its anchored-frame show transition. @returns Nothing. */ () => {
  const doc = loadFixture("redline_table.fodt");
  const { session, workbench } = mountTableDocument(doc);
  const first = doc.paragraphs[0];
  assert(first);
  const paragraph = `[role="textbox"][data-writer-node-index="${first.GetIndex()}"]`;
  try {
    if (!doc.GetIDocumentRedlineAccess().IsHideRedlines()) toggle(session);
    expect(rows("Table1")).toHaveLength(0);
    expect(workbench.container.querySelector(paragraph)).toHaveTextContent("foar");
    toggle(session);
    const restored = screen.getAllByRole("table", { name: "Table1" });
    expect(restored.length).toBeGreaterThan(0);
    expect(restored[0]).toHaveTextContent("FRAME");
    expect(workbench.container.querySelector(paragraph)).toHaveTextContent("foo");
    expect(doc.GetTables()).toHaveLength(1);
  } finally {
    workbench.unmount();
    session.Close();
  }
});

it("deletes a leading table and restores the final section selection from tdf134436", /** Ports the pinned Select All / Delete / Undo / Redo command sequence. @returns Nothing. */ () => {
  const xml = readFileSync(
    "../../vendor/libreoffice-reference/sw/qa/extras/uiwriter/data/tdf134436.fodt",
    "utf8",
  ).replaceAll("office:document", "office:document-content");
  const doc = importWriterXml(undefined, xml, metadata).document;
  const { session, workbench } = mountTableDocument(doc);
  const { view } = session;
  const shell = view.GetWrtShell();
  const original = doc.nodes.entries().slice();
  const table = doc.GetTables()[0];
  const final = doc.paragraphs.at(-1);
  const section = final?.StartOfSectionNode();
  assert(table && final && section && section.GetSectionNode());
  try {
    act(
      /** Dispatches the literal upstream command sequence through Writer view slots. @returns Nothing. */
      () => {
        for (let i = 0; i < 3; ++i)
          expect(view.Execute(WRITER_COMMAND_IDS.selectAll).status).toBe("executed");
      },
    );
    expect(shell.ExtendedSelectedAll()?.[0]).toBe(table.GetTableNode());
    const point = shell.getShellCursor().GetPoint().GetNodeIndex();
    const cell = workbench.container.querySelector(
      `[role="textbox"][data-writer-node-index="${point}"]`,
    );
    assert(cell);
    const input = new InputEvent("beforeinput", {
      bubbles: true,
      cancelable: true,
      inputType: "deleteContentForward",
    });
    fireEvent(cell, input);
    expect(input.defaultPrevented).toBe(true);
    expect(rows("Table1")).toHaveLength(0);
    expect(doc.GetTables()).toHaveLength(0);
    expect(doc.paragraphs).toEqual([final]);
    expect(final.StartOfSectionNode()).toBe(section);
    act(
      /** Restores the original nodes and executes Delete on the restored range. @returns Nothing. */
      () => {
        expect(shell.Undo()).toBe(true);
        expect(doc.nodes.entries()).toEqual(original);
        expect(shell.getShellCursor().GetPoint().GetNode()).toBe(final);
        expect(shell.DelRight()).toBe(true);
      },
    );
    expect(doc.GetTables()).toHaveLength(0);
    expect(doc.paragraphs).toEqual([final]);
    expect(final.StartOfSectionNode()).not.toBe(section);
    for (let i = 0; i < 2; ++i) {
      act(
        /** Checks restored node identity and repeatable section deletion on redo. @returns Nothing. */
        () => {
          expect(shell.Undo()).toBe(true);
          expect(doc.nodes.entries()).toEqual(original);
          expect(shell.Redo()).toBe(true);
          expect(doc.nodes.indexOfOrUndefined(section)).toBeUndefined();
        },
      );
    }
    expect(rows("Table1")).toHaveLength(0);
  } finally {
    workbench.unmount();
    session.Close();
  }
});

it("groups removal of the table at the end of the current cell from tdf155685", /** Ports the nested table Delete / Undo / Redo regression. @returns Nothing. */ () => {
  const xml = readFileSync(
    "../../vendor/libreoffice-reference/sw/qa/extras/uiwriter/data/table-at-end-of-cell.fodt",
    "utf8",
  ).replaceAll("office:document", "office:document-content");
  const doc = importWriterXml(undefined, xml, metadata).document;
  const { session, workbench } = mountTableDocument(doc);
  const shell = session.view.GetWrtShell();
  const outer = doc.GetTables()[0];
  assert(outer);
  const inner = doc.nodes.entries().find(
    /** Finds the nested table that is excluded from the direct body table list. @param node - Native graph entry. @returns Whether this is the nested table. */
    (node) => node instanceof SwTableNode && node !== outer.GetTableNode(),
  );
  assert(inner);
  const first = outer.GetTabLines()[0]?.GetTabBoxes()[0]?.GetParagraphs()[0];
  const body = outer.GetTabLines()[1]?.GetTabBoxes()[1]?.GetParagraphs()[0];
  assert(first && body);
  body.SetText("Cell text");
  const cursor = new SwPosition(first);
  try {
    act(
      /** Enters the fourth outer cell and selects its text and nested table. @returns Nothing. */
      () => {
        shell.SetCursor(cursor);
        for (let i = 0; i < 3; ++i) expect(shell.GoNextCell()).toBe(true);
        shell.SelectAll();
      },
    );
    expect(
      shell.ExtendedSelectedAll()?.[1].map(
        /** Captures original structural owners without serializing their document graph. @param table - Selected table. @returns Actual index. */
        (table) => table.GetIndex(),
      ),
    ).toEqual([inner.GetIndex()]);
    const original = doc.nodes.entries().slice();
    expect(shell.ExtendedSelectedAll()?.[0]?.GetTextNode()).toBe(body);
    act(
      /** Confirms that the selected trailing table is removed as one history unit. @returns Nothing. */
      () => expect(shell.DelRight()).toBe(true),
    );
    expect(doc.nodes.indexOfOrUndefined(inner)).toBeUndefined();
    expect(doc.GetUndoManager().GetUndoActionCount()).toBe(1);
    expect(body.GetText()).toBe("");
    act(
      /** Restores the nested table and reapplies the same native deletion. @returns Nothing. */
      () => {
        expect(shell.Undo()).toBe(true);
        expect(doc.nodes.entries()).toEqual(original);
        expect(doc.nodes.indexOfOrUndefined(inner)).toBeDefined();
        expect(body.GetText()).toBe("Cell text");
        expect(shell.Redo()).toBe(true);
      },
    );
    expect(doc.nodes.indexOfOrUndefined(inner)).toBeUndefined();
  } finally {
    cursor.Dispose();
    workbench.unmount();
    session.Close();
  }
});

it("records, saves and reviews extended Select All from a leading table", /** Covers the native structural-start deletion across dispatch, visibility, ODT, and undo. @returns Completion. */ async () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const first = doc.paragraphs[0];
  assert(first);
  first.SetText("First paragraph");
  const final = doc.nodes.MakeTextNode("Last paragraph");
  const table = doc.nodes.MakeTableNodeBefore(first, "Leading table", {});
  table.AddColumnWidth(3000);
  const cell = doc.nodes.AppendTableRow(table, 1).GetTabBoxes()[0]?.GetParagraphs()[0];
  assert(cell);
  cell.SetText("Table content");
  const point = new SwPosition(first, 2);
  const access = doc.GetIDocumentRedlineAccess();
  const changes = access.GetRedlineTable();
  const original = doc.nodes.entries().slice();
  const workbench = render(<WriterWorkbench isActive view={view} />);
  let reopened: SwDoc | undefined;
  let worker: SwDoc | undefined;
  try {
    act(
      /** Selects and records one deletion with a structural start through the edit shell. @returns Nothing. */
      () => {
        shell.SetCursor(point);
        expect(view.Execute(WRITER_COMMAND_IDS.trackChanges).status).toBe("executed");
        expect(view.Execute(WRITER_COMMAND_IDS.selectAll).status).toBe("executed");
        expect(shell.ExtendedSelectedAll()?.[0]).toBe(table.GetTableNode());
      },
    );
    const editor = workbench.container.querySelector(
      `[role="textbox"][data-writer-node-index="${cell.GetIndex()}"]`,
    );
    assert(editor);
    const deletion = new InputEvent("beforeinput", {
      bubbles: true,
      cancelable: true,
      inputType: "deleteContentForward",
    });
    fireEvent(editor, deletion);
    expect(deletion.defaultPrevented).toBe(true);
    expect(doc.nodes.entries()).toEqual(original);
    expect(changes.entries()).toHaveLength(1);
    expect(shell.GetActiveParagraph()).toBe(final);
    const deleted = changes.entries()[0];
    assert(deleted);
    expect(deleted.Start().GetNode()).toBe(table.GetTableNode());
    expect(deleted.End().GetNode()).toBe(final);
    expect(deleted.End().GetContentIndex()).toBe(final.Len());
    toggle(session);
    expect(rows("Leading table")).toHaveLength(0);
    expect(
      workbench.container.querySelector(
        `[role="textbox"][data-writer-node-index="${first.GetIndex()}"]`,
      ),
    ).toHaveTextContent("First paragraph");
    expect(
      workbench.container.querySelector(
        `[role="textbox"][data-writer-node-index="${final.GetIndex()}"]`,
      ),
    ).toHaveTextContent("Last paragraph");
    toggle(session);
    expect(rows("Leading table")).toHaveLength(1);

    worker = decodeWriterDocument(structuredClone(encodeWriterDocument(doc)));
    const bytes = await writeOdtDocument(worker, metadata);
    const archive = await DocumentArchive.open(bytes);
    const xml = await archive.readTextEntry("content.xml");
    const payload = /<text:deletion>([\s\S]*?)<\/text:deletion>/u.exec(xml)?.[1];
    expect(payload).toContain("Leading table");
    expect(payload).toContain("Last<text:s/>paragraph");
    expect(xml.split("</text:tracked-changes>")[1]).not.toContain("Leading table");
    const direct = await writeOdtDocument(doc, metadata);
    expect(doc.nodes.entries()).toEqual(original);
    expect(changes.entries()[0]).toBe(deleted);
    expect(deleted.Start().GetNode()).toBe(table.GetTableNode());

    for (const written of [bytes, direct]) {
      reopened = (await readOdtDocument(written, metadata)).document;
      const restored = reopened.GetIDocumentRedlineAccess().GetRedlineTable().entries()[0];
      assert(restored);
      expect(restored.Start().GetNode()).toBe(reopened.GetTables()[0]?.GetTableNode());
      expect(restored.End().GetNode().GetTextNode()?.GetText()).toBe("Last paragraph");
      reopened.Dispose();
      reopened = undefined;
    }

    act(
      /** Exercises rejection, restoration, and a subsequent physical acceptance. @returns Nothing. */
      () => {
        point.Assign(cell, 1);
        shell.SetCursor(point);
        expect(view.Execute(WRITER_COMMAND_IDS.rejectTrackedChange).status).toBe("executed");
        expect(changes.entries()).toHaveLength(0);
        expect(doc.nodes.entries()).toEqual(original);
        expect(shell.Undo()).toBe(true);
        point.Assign(cell, 1);
        shell.SetCursor(point);
        expect(view.Execute(WRITER_COMMAND_IDS.acceptTrackedChange).status).toBe("executed");
        expect(doc.GetTables()).toHaveLength(0);
        expect(doc.paragraphs).toEqual([final]);
        expect(final.GetText()).toBe("");
        expect(shell.Undo()).toBe(true);
        expect(doc.nodes.entries()).toEqual(original);
        expect(changes.entries()[0]).toBe(deleted);
        expect(shell.Redo()).toBe(true);
        expect(final.GetText()).toBe("");
      },
    );
    expect(rows("Leading table")).toHaveLength(0);
  } finally {
    reopened?.Dispose();
    worker?.Dispose();
    point.Dispose();
    workbench.unmount();
    session.Close();
  }
});

it("partitions extended tracked deletion when the leading table and the last text have different owners", /** Reuses the native tdf134436 graph to exercise GetAllValidRanges' structural start. @returns Nothing. */ () => {
  const xml = readFileSync(
    "../../vendor/libreoffice-reference/sw/qa/extras/uiwriter/data/tdf134436.fodt",
    "utf8",
  ).replaceAll("office:document", "office:document-content");
  const doc = importWriterXml(undefined, xml, metadata).document;
  const { session, workbench } = mountTableDocument(doc);
  const { view } = session;
  const shell = view.GetWrtShell();
  const changes = doc.GetIDocumentRedlineAccess().GetRedlineTable();
  const table = doc.GetTables()[0];
  const cell = table?.GetTabLines()[0]?.GetTabBoxes()[0]?.GetParagraphs()[0];
  const [middle, last] = doc.paragraphs;
  assert(table && cell && middle && last);
  const original = doc.nodes.entries().slice();
  const start = new SwPosition(middle);
  try {
    act(
      /** Applies the pinned invalid-range split with native text coordinates. @returns Nothing. */
      () => {
        shell.SetCursor(start);
        expect(view.Execute(WRITER_COMMAND_IDS.trackChanges).status).toBe("executed");
        expect(view.Execute(WRITER_COMMAND_IDS.selectAll).status).toBe("executed");
        expect(shell.ExtendedSelectedAll()?.[0]).toBe(table.GetTableNode());
        expect(shell.DelRight()).toBe(true);
      },
    );
    const entries = changes.entries().slice();
    expect(
      entries.map(
        /** Reads the owner and UTF-16 bounds of each pending deletion. @param entry - Live change. @returns Native coordinates. */
        (entry) => [
          entry.Start().GetNodeIndex(),
          entry.Start().GetContentIndex(),
          entry.End().GetNodeIndex(),
          entry.End().GetContentIndex(),
        ],
      ),
    ).toEqual([[cell.GetIndex(), 0, cell.GetIndex(), 1]]);
    expect(middle.GetText()).toBe("b");
    expect(doc.nodes.entries()).toEqual(original);
    act(
      /** Verifies one valid group can be undone and replayed. @returns Nothing. */ () => {
        expect(shell.Undo()).toBe(true);
        expect(changes.entries()).toHaveLength(0);
        expect(shell.Redo()).toBe(true);
        expect(changes.entries()).toEqual(entries);
      },
    );
  } finally {
    start.Dispose();
    workbench.unmount();
    session.Close();
  }
});
