/** @fileoverview Ports the pinned Writer tableToText.py and tdf51352 scenarios through the browser command stack. */
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { SwTableNode } from "../../source/core/docnode/node";
import { RedlineType } from "../../../svx/inc/ctredlin";
import { DateTime } from "../../../tools/source/datetime/datetime";
import { SwPosition } from "../../source/core/crsr/pam";
import { SwRangeRedline, SwRedlineData } from "../../source/core/doc/docredln";
import { SfxStringItem } from "../../../svl/source/items/stritem";
import { SvxWeightItem } from "../../../editeng/source/items/textitem";
import { FontWeight } from "../../../tools/inc/fontenum";
import { FN_PARAM_1 } from "../../inc/cmdid";
import { RES_CHRATR_WEIGHT } from "../../inc/hintids";
import type { SwDoc } from "../../source/core/doc/doc";
import { readOdtDocument } from "../../source/filter/xml/swxml";
import { writeOdtDocument } from "../../source/filter/xml/wrtxml";
import { WRITER_COMMAND_IDS as Commands } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { WriterWorkbench } from "./writer-view";

/** Creates the native tableToText.odt row structure before a trailing blank paragraph. @returns Mounted document, table and native shell. */
function mountTable() {
  const session = createWriterDocumentSession(),
    { view } = session;
  const shell = view.GetWrtShell(),
    doc = shell.GetDoc();
  const body = doc.paragraphs[0];
  assert(body);
  const table = doc.nodes.MakeTableNodeBefore(body, "Conversion table", { width: 2400 });
  table.AddColumnWidth(1200);
  table.AddColumnWidth(1200);
  const row = doc.nodes.AppendTableRow(table, 2);
  doc.nodes.AppendTableRow(table, 2);
  const left = row.GetTabBoxes()[0]?.GetParagraphs()[0],
    right = row.GetTabBoxes()[1]?.GetParagraphs()[0];
  assert(left && right);
  left.SetText("a");
  right.SetText("a");
  shell.FocusNode(left);
  const mounted = render(<WriterWorkbench isActive view={view} />);
  return {
    doc,
    body,
    view,
    shell,
    table,
    left,
    right,
    close: /** Releases mounted and native owners. @returns Nothing. */ () => {
      mounted.unmount();
      session.Close();
    },
  };
}

/** Reads live body text in document order. @param doc - Native document. @returns Paragraph strings. */
function text(doc: SwDoc): readonly string[] {
  return doc.paragraphs.map(
    /** Reads original canonical content. @param node - Body paragraph. @returns Text. */ (node) =>
      node.GetText(),
  );
}

/** Activates the original Table / Convert menu entry. @returns Mounted native dialog. */
function openConverter(): HTMLElement {
  const tableButton = screen.getByRole("menuitem", { name: "Table" });
  fireEvent.click(tableButton);
  const menu = document.getElementById(tableButton.getAttribute("aria-controls") ?? "");
  assert(menu);
  fireEvent.click(within(menu).getByRole("menuitem", { name: "Convert" }));
  fireEvent.click(screen.getByRole("menuitem", { name: "Table to Text…" }));
  return screen.getByRole("dialog", { name: "Convert Table to Text" });
}

it.each([
  ["Tabs", ["a\ta", "\t", ""]],
  ["Paragraph", ["a", "a", "", "", ""]],
  ["Semicolons", ["a;a", ";", ""]],
  ["Other:", ["a:a", ":", ""]],
] as const)(
  "converts the pinned two-row fixture using %s and restores it on undo",
  /** Ports all four native tableToText.py separator cases. @param separator - Shared dialog mode. @param expected - Original text after conversion. @returns Completion. */ async (
    separator,
    expected,
  ) => {
    const f = mountTable();
    try {
      if (separator === "Tabs")
        act(
          /** Starts in native table-selection mode for the first conversion case. @returns Nothing. */ () => {
            expect(f.view.Execute(Commands.selectTable).status).toBe("executed");
            expect(f.shell.IsTableMode()).toBe(true);
          },
        );
      const dialog = openConverter();
      expect(
        within(dialog).queryByRole("checkbox", { name: "Equal width for all columns" }),
      ).toBeNull();
      expect(within(dialog).queryByRole("group", { name: "Options" })).toBeNull();
      fireEvent.click(within(dialog).getByRole("radio", { name: separator }));
      expect(within(dialog).getByRole("group", { name: "Formatting" })).toBeVisible();
      fireEvent.click(within(dialog).getByRole("checkbox", { name: "Borders" }));
      if (separator === "Other:")
        fireEvent.change(within(dialog).getByRole("textbox", { name: "Symbol" }), {
          target: { value: ":" },
        });
      await act(
        /** Accepts the original dialog through the asynchronous dispatcher. @returns Completion. */ async () => {
          fireEvent.click(within(dialog).getByRole("button", { name: "OK" }));
        },
      );
      expect(f.doc.GetTables()).toHaveLength(0);
      expect(text(f.doc)).toEqual(expected);
      expect(f.doc.paragraphs[0]).toBe(f.left);
      expect(f.doc.paragraphs.at(-1)).toBe(f.body);
      expect(f.view.QueryState(Commands.convertTableToText).enabled).toBe(false);
      act(
        /** Reattaches the native table and repeats the original operation. @returns Nothing. */ () => {
          expect(f.shell.Undo()).toBe(true);
          expect(f.doc.GetTables()).toEqual([f.table]);
          expect(f.right.GetText()).toBe("a");
          if (separator === "Tabs") expect(f.shell.IsTableMode()).toBe(true);
          expect(f.shell.Redo()).toBe(true);
          expect(text(f.doc)).toEqual(expected);
          expect(f.shell.Undo()).toBe(true);
          expect(f.doc.GetTables()).toEqual([f.table]);
        },
      );
    } finally {
      f.close();
    }
  },
);

it("converts nested tables first and restores original nested cell and bookmark owners", /** Ports the nested tdf51352 path with native text and ODT assertions. @returns Completion. */ async () => {
  const f = mountTable();
  try {
    const box = f.table.GetTabLines()[0]?.GetTabBoxes()[0];
    assert(box);
    let nestedHeading = f.left;
    act(
      /** Inserts a real nested table before the end of the first outer cell. @returns Nothing. */ () => {
        const nested = f.doc.nodes.MakeTableNodeBefore(
          box.GetStartNode().EndOfSectionNode(),
          "Nested conversion",
          { width: 1200 },
        );
        nested.AddColumnWidth(600);
        nested.AddColumnWidth(600);
        const line = f.doc.nodes.AppendTableRow(nested, 2);
        const left = line.GetTabBoxes()[0]?.GetParagraphs()[0],
          right = line.GetTabBoxes()[1]?.GetParagraphs()[0];
        assert(left && right);
        nestedHeading = left;
        left.SetText("inside");
        right.SetText("last");
        f.doc.GetIDocumentMarkAccess().MakeMark(right, 2, "Inside nested table");
        right.SetAttr(new SvxWeightItem(FontWeight.WEIGHT_BOLD, RES_CHRATR_WEIGHT));
        f.shell.FocusNode(f.left);
      },
    );
    expect(
      f.doc
        .GetNodes()
        .entries()
        .filter(
          /** Counts actual nested and outer table sections. @param node - Connected native node. @returns Whether a table. */ (
            node,
          ) => node instanceof SwTableNode,
        ),
    ).toHaveLength(2);
    await act(
      /** Dispatches the original typed delimiter against the outer table. @returns Completion. */ async () => {
        expect(
          f.view.Execute(Commands.convertTableToText, [new SfxStringItem(FN_PARAM_1, ";")]).status,
        ).toBe("executed");
      },
    );
    expect(f.doc.GetTables()).toHaveLength(0);
    expect(text(f.doc)).toEqual(["a", "inside;last;a", ";", ""]);
    const marker = f.doc.GetIDocumentMarkAccess().FindMark("Inside nested table");
    expect(marker?.GetMarkPos().GetNode()).toBe(nestedHeading);
    expect(marker?.GetMarkPos().GetContentIndex()).toBe(9);
    const metadata = { title: "Table to text" };
    const reopened = await readOdtDocument(await writeOdtDocument(f.doc, metadata), metadata);
    try {
      expect(text(reopened.document)).toEqual(text(f.doc));
      expect(reopened.document.GetTables()).toHaveLength(0);
    } finally {
      reopened.document.Dispose();
    }
    act(
      /** Restores both original table owners before replaying conversion. @returns Nothing. */ () => {
        expect(f.shell.Undo()).toBe(true);
        expect(
          f.doc
            .GetNodes()
            .entries()
            .filter(
              /** Counts actual nested and outer table sections. @param node - Connected native node. @returns Whether a table. */ (
                node,
              ) => node instanceof SwTableNode,
            ),
        ).toHaveLength(2);
        const mark = f.doc.GetIDocumentMarkAccess().FindMark("Inside nested table");
        expect(mark?.GetMarkPos().GetNode().GetTextNode()?.GetText()).toBe("last");
        expect(mark?.GetMarkPos().GetContentIndex()).toBe(2);
        const restored = mark?.GetMarkPos().GetNode().GetTextNode();
        assert(restored);
        const items = restored.GetCharacterItemsAt(1);
        try {
          expect((items.Get(RES_CHRATR_WEIGHT) as SvxWeightItem).GetWeight()).toBe(
            FontWeight.WEIGHT_BOLD,
          );
        } finally {
          items.Dispose();
        }
        expect(f.shell.Redo()).toBe(true);
        expect(f.doc.GetTables()).toHaveLength(0);
      },
    );
  } finally {
    f.close();
  }
});

it("joins only a preceding cell's last paragraph and the following cell's first", /** Checks native lcl_DelBox boundaries on multiple paragraphs without leaving history enabled. @returns Nothing. */ () => {
  const f = mountTable();
  try {
    const row = f.table.GetTabLines()[0],
      first = row?.GetTabBoxes()[0],
      second = row?.GetTabBoxes()[1];
    assert(first && second);
    act(
      /** Creates real cell paragraphs and converts with history disabled. @returns Nothing. */ () => {
        f.doc.nodes.AppendTableCellParagraph(first).SetText("left end");
        f.doc.nodes.AppendTableCellParagraph(second).SetText("right end");
        f.doc.GetUndoManager().DoUndo(false);
        expect(f.shell.TableToText(":")).toBe(true);
      },
    );
    expect(f.doc.GetTables()).toHaveLength(0);
    expect(text(f.doc)).toEqual(["a", "left end:a", "right end", ":", ""]);
    expect(f.doc.GetUndoManager().GetUndoNodes().Count()).toBe(0);
  } finally {
    f.close();
  }
});

it("preserves a tracked deletion spanning the original cell's paragraphs through conversion and undo", /** Ports the TableToText and Undo stages of testTdf147938 using its deletion text and cell boundaries. @returns Nothing. */ () => {
  const f = mountTable();
  try {
    const box = f.table.GetTabLines()[0]?.GetTabBoxes()[0];
    assert(box);
    let mid = f.left;
    let anchor: SwRangeRedline | undefined;
    act(
      /** Builds the source multi-paragraph tracked deletion and converts the enclosing table. @returns Nothing. */ () => {
        f.left.SetText("Bar");
        mid = f.doc.nodes.AppendTableCellParagraph(box);
        mid.SetText("baz quux");
        f.right.SetText("blah");
        const start = new SwPosition(f.left, 0),
          end = new SwPosition(mid, 4);
        try {
          anchor = new SwRangeRedline(
            new SwRedlineData(RedlineType.Delete, 0, new DateTime(DateTime.EMPTY), 0, ""),
            end,
            start,
          );
          f.doc.GetIDocumentRedlineAccess().GetRedlineTable().Insert(anchor);
        } finally {
          start.Dispose();
          end.Dispose();
        }
        expect(f.shell.TableToText("\t")).toBe(true);
      },
    );
    assert(anchor);
    const deletion = anchor;
    const verifyDeletion =
      /** Reads the original registered redline endpoints and visible deletion text. @returns Nothing. */ () => {
        expect(f.doc.GetIDocumentRedlineAccess().GetRedlineTable().entries()).toEqual([deletion]);
        expect(deletion.Start().GetNode()).toBe(f.left);
        expect(deletion.End().GetNode()).toBe(mid);
        const selected =
          f.left.GetText().slice(deletion.Start().GetContentIndex()) +
          "\n" +
          mid.GetText().slice(0, deletion.End().GetContentIndex());
        expect(selected).toBe("Bar\nbaz ");
      };
    verifyDeletion();
    expect(mid.GetText()).toBe("baz quux\tblah");
    act(
      /** Restores the original table before checking the tracked endpoints. @returns Nothing. */ () => {
        expect(f.shell.Undo()).toBe(true);
      },
    );
    verifyDeletion();
    expect(mid.GetText()).toBe("baz quux");
  } finally {
    f.close();
  }
});
