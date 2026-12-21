/** @fileoverview Verifies native single-paragraph clipboard reads over actual selected table ranges. */
import { selectTableRow } from "../../../../../test-support/table-mouse";
import { expect, it } from "vitest";
import { SwDoc } from "../../core/doc/doc";
import { SwPaM, SwPosition } from "../../core/crsr/pam";
import { SwTableCursor } from "../../core/crsr/swcrsr";
import { SwDocShell } from "../app/docsh";

import { SwEditWin } from "../docvw/edtwin";
import { createDocument } from "../../../../sfx2/source/doc/objsh";
import { createWriterReadFragmentAction } from "../../filter/basflt/shellio";
import { createWriterCollapsedCursorState } from "../../core/undo/undobj";
import { createWriterCharacterItemSet } from "../../core/txtnode/txatbase";
import { SetAttrMode } from "../../../inc/swtypes";
import { SwFormatINetFormat } from "../../core/txtnode/fmtatr2";
import type { WriterPasteDocument } from "../dochdl/swdtflvr";
import { SwView } from "../uiview/view";

/** Requires an actual owner. @param value - Owner. @returns Defined owner. */
function required<T>(value: T | undefined): T {
  if (value === undefined) throw new Error("Missing native paste owner");
  return value;
}
/** Creates native noncontiguous selected boxes with retained earlier paragraphs. @param reverse - Selection direction. @param empty - Empty insertion nodes. @returns Native owners. */
function fixture(reverse: boolean, empty: boolean) {
  const doc = new SwDoc({
      defaultFontDevice: {
        /** Uses configured Writer fallback fonts. @returns No override. */
        getDefaultFont: () => undefined,
        /** Measures through the same output-device interface as the workbench. @param _font - Actual font. @param _text - Text. @param _start - UTF16 start. @param length - UTF16 length. @returns Deterministic twip width. */
        measureTextWidth: (_font, _text, _start, length) => length * 30,
      },
    }),
    body = required(doc.paragraphs[0]);
  body.SetText("Body");
  const table = doc.nodes.MakeTableNode("Grid", {}, body);
  for (const width of [2000, 2000, 2000]) table.AddColumnWidth(width);
  for (let row = 0; row < 3; row++) doc.nodes.AppendTableRow(table, 3);
  const lines = [...table.GetTabLines()];
  const boxes = lines.flatMap(
    /** Exercises native clipboard ownership and history. @param line - Native test input. @returns Test result. */ (
      line,
    ) => line.GetTabBoxes(),
  );
  const nodes = boxes.map(
    /** Exercises native clipboard ownership and history. @param box - Native test input. @param i - Native test input. @returns Test result. */ (
      box,
      i,
    ) => {
      const node = required(box.GetParagraphs()[0]);
      node.SetText("Cell" + i);
      return node;
    },
  );
  const tails = [1, 4, 7].map(
    /** Exercises native clipboard ownership and history. @param i - Native test input. @returns Test result. */ (
      i,
    ) => {
      const tail = doc.nodes.AppendTableCellParagraph(required(boxes[i]));
      tail.SetText(empty ? "" : "Tail" + i);
      tail.SetParagraphTextLeftMargin(321 + i);
      return tail;
    },
  );
  const shell = new SwView(
    new SwDocShell(doc, createDocument({ id: "table-paste", suiteId: "writer", title: "Paste" })),
  ).GetWrtShell();
  selectTableRow(new SwEditWin(shell.GetView()), required(nodes[1]).GetIndex());
  const display = shell.getShellCursor() as SwTableCursor;
  display
    .GetPoint()
    .Assign(
      reverse ? required(tails[2]) : required(nodes[1]),
      reverse ? required(tails[2]).Len() : 0,
    );
  display.GetMark().Assign(reverse ? required(nodes[1]) : required(tails[2]), 0);
  shell.NotifySelectionChanged();
  return { doc, body, table, lines, boxes, nodes, tails, shell };
}
/** Creates an explicit native fragment without UI runs. @param f - Native owners. @param text - Clipboard text. @returns Native transfer. */
function paste(f: ReturnType<typeof fixture>, text: string): WriterPasteDocument {
  return {
    isBlock: false,
    paragraphs: [
      {
        fragment: f.body.CreateTextFragmentFromText(
          text,
          createWriterCharacterItemSet(f.doc.GetAttrPool(), {
            bold: true,
            italic: false,
            underline: false,
          }),
        ),
        listKind: "none",
        listLevel: 0,
      },
    ],
  };
}
for (const reverse of [false, true])
  for (const empty of [false, true]) {
    it(
      "native clipboard preserves selected cell content and repeated history " +
        reverse +
        " " +
        empty,
      /** Exercises native clipboard ownership and history. @returns Test result. */ () => {
        const f = fixture(reverse, empty),
          original = f.shell.CaptureCursorState();
        const ring = [...f.shell.GetCursor().GetRingContainer()];
        expect(ring).toHaveLength(3);
        expect(
          ring.map(
            /** Exercises native clipboard ownership and history. @param range - Native test input. @returns Test result. */ (
              range,
            ) => range.GetPoint().GetNode(),
          ),
        ).toEqual(f.tails);
        expect(f.shell.PasteAtCursor(paste(f, "X"))).toBe(true);
        expect(
          f.tails.map(
            /** Exercises native clipboard ownership and history. @param node - Native test input. @returns Test result. */ (
              node,
            ) => node.GetText(),
          ),
        ).toEqual(
          [1, 4, 7].map(
            /** Exercises native clipboard ownership and history. @param i - Native test input. @returns Test result. */ (
              i,
            ) => (empty ? "" : "Tail" + i) + "X",
          ),
        );
        expect(
          f.nodes.map(
            /** Exercises native clipboard ownership and history. @param node - Native test input. @returns Test result. */ (
              node,
            ) => node.GetText(),
          ),
        ).toEqual(
          Array.from(
            { length: 9 },
            /** Exercises native clipboard ownership and history. @param _ - Native test input. @param i - Native test input. @returns Test result. */ (
              _,
              i,
            ) => "Cell" + i,
          ),
        );
        expect(f.body.GetText()).toBe("Body");
        expect(f.table.GetTabLines()).toEqual(f.lines);
        expect(
          f.lines.flatMap(
            /** Exercises native clipboard ownership and history. @param line - Native test input. @returns Test result. */ (
              line,
            ) => line.GetTabBoxes(),
          ),
        ).toEqual(f.boxes);
        expect(f.shell.HasBoxSelection()).toBe(true);
        expect(f.doc.GetUndoManager().GetUndoActionCount()).toBe(1);
        for (let cycle = 0; cycle < 3; cycle++) {
          expect(f.shell.Undo()).toBe(true);
          expect(
            f.tails.map(
              /** Exercises native clipboard ownership and history. @param node - Native test input. @returns Test result. */ (
                node,
              ) => node.GetText(),
            ),
          ).toEqual(
            [1, 4, 7].map(
              /** Exercises native clipboard ownership and history. @param i - Native test input. @returns Test result. */ (
                i,
              ) => (empty ? "" : "Tail" + i),
            ),
          );
          expect(f.shell.HasBoxSelection()).toBe(true);
          expect(f.shell.CaptureCursorState().point).toEqual(original.point);
          expect(f.shell.CaptureCursorState().mark).toEqual(original.mark);
          expect([...f.shell.GetCursor().GetRingContainer()]).toHaveLength(3);
          expect(f.shell.Redo()).toBe(true);
          expect(
            f.tails.map(
              /** Exercises native clipboard ownership and history. @param node - Native test input. @returns Test result. */ (
                node,
              ) => node.GetText(),
            ),
          ).toEqual(
            [1, 4, 7].map(
              /** Exercises native clipboard ownership and history. @param i - Native test input. @returns Test result. */ (
                i,
              ) => (empty ? "" : "Tail" + i) + "X",
            ),
          );
          expect(
            f.tails.map(
              /** Exercises native clipboard ownership and history. @param node - Native test input. @returns Test result. */ (
                node,
              ) => node.GetTextRangeFormatState(node.Len() - 1, node.Len(), "bold"),
            ),
          ).toEqual(["on", "on", "on"]);
          expect(f.shell.HasBoxSelection()).toBe(true);
        }
      },
    );
  }
it("native clipboard empty text retains selected cells without history", /** Exercises native clipboard ownership and history. @returns Test result. */ () => {
  const f = fixture(false, false);
  expect(f.shell.PasteAtCursor(paste(f, ""))).toBe(false);
  expect(f.doc.GetUndoManager().GetUndoActionCount()).toBe(0);
  expect(f.shell.HasBoxSelection()).toBe(true);
  expect(
    f.tails.map(
      /** Exercises native clipboard ownership and history. @param node - Native test input. @returns Test result. */ (
        node,
      ) => node.GetText(),
    ),
  ).toEqual(["Tail1", "Tail4", "Tail7"]);
});
it("native clipboard clones formatted fragments independently into each selected box", /** Exercises native clipboard ownership and history. @returns Test result. */ () => {
  const f = fixture(false, false),
    transfer = paste(f, "Link"),
    fragment = required(transfer.paragraphs[0]).fragment;
  fragment.hints.Insert(
    requireInsertedHint(
      f.body.InsertItem(
        new SwFormatINetFormat({ url: "https://example.test/paste" }),
        0,
        4,
        SetAttrMode.NOHINTADJUST,
      ),
    ).clone(),
  );
  expect(f.shell.PasteAtCursor(transfer)).toBe(true);
  const left = required(f.tails[0]),
    middle = required(f.tails[1]);
  expect(left.GetTextRangeFormatState(5, 9, "bold")).toBe("on");
  expect(left.GetpSwpHints()).not.toBe(middle.GetpSwpHints());
  expect(left.GetpSwpHints()).not.toBe(fragment.hints);
  expect(f.shell.Undo()).toBe(true);
  expect(left.GetText()).toBe("Tail1");
  expect(f.shell.Redo()).toBe(true);
  expect(left.GetText()).toBe("Tail1Link");
});
it("native read handles one unmarked cursor without synthesizing a mark", /** Exercises native clipboard ownership and history. @returns Test result. */ () => {
  const f = fixture(false, false),
    node = f.body,
    point = new SwPosition(node, 4),
    cursor = new SwPaM(point);
  const before = createWriterCollapsedCursorState(node, 4, f.shell.GetPendingCharacterItems());
  const action = required(
    createWriterReadFragmentAction(cursor, required(paste(f, "Z").paragraphs[0]).fragment, before),
  );
  action.RedoWithContext({
    GetDoc: /** Exercises native clipboard ownership and history. @returns Test result. */ () =>
      f.doc,
    RestoreCursor:
      /** Exercises native clipboard ownership and history. @returns Test result. */ () => {},
  });
  expect(node.GetText()).toBe("BodyZ");
  action.UndoWithContext({
    GetDoc: /** Exercises native clipboard ownership and history. @returns Test result. */ () =>
      f.doc,
    RestoreCursor:
      /** Exercises native clipboard ownership and history. @returns Test result. */ () => {},
  });
  expect(node.GetText()).toBe("Body");
  cursor.Dispose();
  point.Dispose();
});

/** Requires a surviving owner for the existing native NOHINTADJUST fixture input. @param hint - Actual nullable insertion result. @returns Original owned attribute. */
function requireInsertedHint<T>(hint: T | undefined): T {
  if (hint === undefined)
    throw new Error("Expected native insertion to retain its actual hint owner.");
  return hint;
}

for (const reverse of [true, false]) {
  it(`copies only the selected column including all paragraphs reverse=${reverse}`, /** Checks both clipboard representations without projecting the active cursor alone. @returns Nothing. */ () => {
    const { shell } = fixture(reverse, false);
    const selection = shell.CreateTransferable().CreateSelection();
    expect(selection?.plainText).toBe("Cell1\nTail1\nCell4\nTail4\nCell7\nTail7\n");
    const root = document.createElement("div");
    root.innerHTML = selection?.html ?? "";
    expect(root.querySelectorAll("tr")).toHaveLength(3);
    expect(root.querySelectorAll("td")).toHaveLength(3);
    expect(root.querySelectorAll("col")).toHaveLength(1);
    expect(root.textContent).toBe("Cell1Tail1Cell4Tail4Cell7Tail7");
    expect(shell.GetTableSel()).toHaveLength(3);
  });
}

it("tiles a clipboard column over selected cells and restores all original paragraphs", /** Checks relative table copy and grouped history. @returns Nothing. */ () => {
  const { shell, boxes, doc } = fixture(false, false);
  const transfer = shell.CreateTransferable();
  const structuralHtml = "<table><tr><td><p>A</p><p>B</p></td></tr><tr><td>C</td></tr></table>";
  expect(transfer.Paste({ structuralHtml, source: "html", isBlock: true, paragraphs: [] })).toBe(
    true,
  );
  const contents = /** Reads text by current cell ownership. @returns Ordered cell texts. */ () =>
    boxes.map(
      /** Reads paragraphs. @param box - Original cell. @returns Cell text. */ (box) =>
        box
          .GetParagraphs()
          .map(
            /** Reads text. @param node - Cell paragraph. @returns Text. */ (node) =>
              node.GetText(),
          )
          .join("|"),
    );
  const pasted = ["Cell0", "A|B", "Cell2", "Cell3", "C", "Cell5", "Cell6", "A|B", "Cell8"];
  expect(contents()).toEqual(pasted);
  expect(doc.GetTables()).toHaveLength(1);
  expect(doc.GetUndoManager().GetUndoActionCount()).toBe(1);
  for (let i = 0; i < 2; i++) {
    expect(shell.Undo()).toBe(true);
    expect(contents()).toEqual([
      "Cell0",
      "Cell1|Tail1",
      "Cell2",
      "Cell3",
      "Cell4|Tail4",
      "Cell5",
      "Cell6",
      "Cell7|Tail7",
      "Cell8",
    ]);
    expect(shell.Redo()).toBe(true);
    expect(contents()).toEqual(pasted);
  }
});

it("extends a table down from the last cell row and clips at the right edge", /** Checks relative copy, row growth and Undo. @returns Nothing. */ () => {
  const { shell, table, boxes, nodes } = fixture(false, false);
  const point = new SwPosition(required(nodes[7]), 1);
  shell.SetCursor(point);
  point.Dispose();
  const structuralHtml =
    "<table><tr><td>A</td><td>B</td><td>clip</td></tr><tr><td>C</td><td>D</td><td>clip</td></tr></table>";
  expect(
    shell
      .CreateTransferable()
      .Paste({ structuralHtml, source: "html", isBlock: true, paragraphs: [] }),
  ).toBe(true);
  expect(table.GetTabLines()).toHaveLength(4);
  expect(boxes[7]?.GetParagraphs()[0]?.GetText()).toBe("A");
  expect(boxes[8]?.GetParagraphs()[0]?.GetText()).toBe("B");
  const added = table.GetTabLines()[3]?.GetTabBoxes();
  expect(added?.[1]?.GetParagraphs()[0]?.GetText()).toBe("C");
  expect(added?.[2]?.GetParagraphs()[0]?.GetText()).toBe("D");
  expect(shell.Undo()).toBe(true);
  expect(table.GetTabLines()).toHaveLength(3);
  expect(boxes[7]?.GetParagraphs()[1]?.GetText()).toBe("Tail7");
  expect(shell.Redo()).toBe(true);
  expect(table.GetTabLines()).toHaveLength(4);
  expect(table.GetTabLines()[3]?.GetTabBoxes()[2]?.GetParagraphs()[0]?.GetText()).toBe("D");
});

it("keeps a changed non-leading cell when a platform cut completes late", /** Protects edits outside the primary SwPaM. @returns Completion after the delayed write. */ async () => {
  const { shell, nodes } = fixture(false, false);
  const done = shell
    .CreateTransferable()
    .Cut(
      /** Accepts the clipboard asynchronously. @returns Pending write. */ () => Promise.resolve(),
    );
  required(nodes[4]).SetText("Changed");
  await expect(done).rejects.toThrow();
  expect(nodes[1]?.GetText()).toBe("Cell1");
  expect(nodes[4]?.GetText()).toBe("Changed");
  expect(nodes[7]?.GetText()).toBe("Cell7");
});

it("resolves the paste anchor by the first right edge beyond it on each row", /** Checks exact native widths across nonmatching grid boundaries. @returns Nothing. */ () => {
  const { shell, boxes, nodes } = fixture(false, false);
  for (const [index, width] of [2000, 2000, 2000, 999, 1001, 4000, 2001, 1999, 2000].entries()) {
    const box = required(boxes[index]);
    const size = box.GetFrameSize();
    size.SetWidth(width);
    box.SetFrameSize(size);
  }
  const point = new SwPosition(required(nodes[1]), 0);
  shell.SetCursor(point);
  point.Dispose();
  const structuralHtml = "<table><tr><td>A</td></tr><tr><td>B</td></tr><tr><td>C</td></tr></table>";
  expect(
    shell
      .CreateTransferable()
      .Paste({ structuralHtml, source: "html", isBlock: true, paragraphs: [] }),
  ).toBe(true);
  expect(boxes[1]?.GetParagraphs()[0]?.GetText()).toBe("A");
  expect(boxes[4]?.GetParagraphs()[0]?.GetText()).toBe("Cell4");
  expect(boxes[5]?.GetParagraphs()[0]?.GetText()).toBe("B");
  expect(boxes[6]?.GetParagraphs()[0]?.GetText()).toBe("C");
  expect(boxes[7]?.GetParagraphs()[0]?.GetText()).toBe("Cell7");
  expect(shell.Undo()).toBe(true);
  expect(boxes[5]?.GetParagraphs()[0]?.GetText()).toBe("Cell5");
  expect(boxes[6]?.GetParagraphs()[0]?.GetText()).toBe("Cell6");
});

it("consumes the source column under a vertical merge without writing its covered box", /** Checks that a covered cell never steals the value of a visible neighbor. @returns Nothing. */ () => {
  const { shell, boxes, nodes } = fixture(false, false);
  required(boxes[0]).setRowSpan(2);
  required(boxes[3]).setRowSpan(-1);
  const point = new SwPosition(required(nodes[0]), 0);
  shell.SetCursor(point);
  point.Dispose();
  const structuralHtml =
    "<table><tr><td>A</td><td>B</td></tr><tr><td>Hidden</td><td>D</td></tr></table>";
  expect(
    shell
      .CreateTransferable()
      .Paste({ structuralHtml, source: "html", isBlock: true, paragraphs: [] }),
  ).toBe(true);
  expect(boxes[0]?.GetParagraphs()[0]?.GetText()).toBe("A");
  expect(boxes[1]?.GetParagraphs()[0]?.GetText()).toBe("B");
  expect(boxes[3]?.GetParagraphs()[0]?.GetText()).toBe("Cell3");
  expect(boxes[4]?.GetParagraphs()[0]?.GetText()).toBe("D");
  expect(shell.Undo()).toBe(true);
  expect(boxes[4]?.GetParagraphs()[1]?.GetText()).toBe("Tail4");
  expect(boxes[0]?.getRowSpan()).toBe(2);
});

it("keeps a covered position between the visible ends of a selected row", /** Checks the gap filled by TableStructure::addBox. @returns Nothing. */ () => {
  const { shell, boxes, nodes } = fixture(false, false);
  required(boxes[1]).setRowSpan(2);
  required(boxes[4]).setRowSpan(-1);
  const point = new SwPosition(required(nodes[3]), 0);
  shell.SetCursor(point);
  point.Dispose();
  expect(selectTableRow(new SwEditWin(shell.GetView()), required(nodes[3]).GetIndex())).toBe(true);
  expect(shell.GetTableSel()).toEqual([boxes[3], boxes[5]]);
  const structuralHtml = "<table><tr><td>A</td><td>Skip</td><td>C</td></tr></table>";
  expect(
    shell
      .CreateTransferable()
      .Paste({ structuralHtml, source: "html", isBlock: true, paragraphs: [] }),
  ).toBe(true);
  expect(boxes[3]?.GetParagraphs()[0]?.GetText()).toBe("A");
  expect(boxes[4]?.GetParagraphs()[0]?.GetText()).toBe("Cell4");
  expect(boxes[5]?.GetParagraphs()[0]?.GetText()).toBe("C");
  expect(shell.Undo()).toBe(true);
  expect(boxes[5]?.GetParagraphs()[0]?.GetText()).toBe("Cell5");
});

it("inserts a nested table in a later paragraph without overwriting its cell", /** Checks the first-paragraph heuristic in SwFEShell::Paste. @returns Nothing. */ () => {
  const { shell, tails, boxes, doc } = fixture(false, false);
  const point = new SwPosition(required(tails[0]), 0);
  shell.SetCursor(point);
  point.Dispose();
  const structuralHtml = "<table><tr><td>Nested</td></tr></table>";
  expect(
    shell
      .CreateTransferable()
      .Paste({ structuralHtml, source: "html", isBlock: true, paragraphs: [] }),
  ).toBe(true);
  const start = required(boxes[1]).GetStartNode();
  expect(doc.nodes.GetSectionBlocks(start)).toHaveLength(3);
  expect(doc.nodes.GetSectionBlocks(start)[1]?.FindTableNode()?.StartOfSectionNode()).toBe(start);
  expect(boxes[1]?.GetParagraphs()[0]?.GetText()).toBe("Cell1");
  expect(boxes[1]?.GetParagraphs().at(-1)?.GetText()).toBe("Tail1");
  expect(shell.Undo()).toBe(true);
  expect(doc.nodes.GetSectionBlocks(start)).toHaveLength(2);
  expect(shell.Redo()).toBe(true);
  expect(doc.nodes.GetSectionBlocks(start)).toHaveLength(3);
});

it("repeats nested contents without copying the source wrapper or sharing its nodes", /** Checks table-in-table copy and retained structural cell history. @returns Nothing. */ () => {
  const { shell, boxes, doc } = fixture(false, false);
  const structuralHtml =
    "<table><tr><td><p>Before</p><table><tr><td>Inner</td></tr></table><p>After</p></td></tr></table>";
  expect(
    shell
      .CreateTransferable()
      .Paste({ structuralHtml, source: "html", isBlock: true, paragraphs: [] }),
  ).toBe(true);
  const owners = [1, 4, 7].map(
    /** Reads the section. @param index - Selected cell. @returns Section. */ (index) =>
      required(boxes[index]).GetStartNode(),
  );
  const nested = owners.map(
    /** Inspects direct blocks only. @param owner - Outer cell. @returns Nested table. */ (
      owner,
    ) => {
      const blocks = doc.nodes.GetSectionBlocks(owner);
      expect(blocks[0]?.GetTextNode()?.GetText()).toBe("Before");
      expect(blocks.at(-1)?.GetTextNode()?.GetText()).toBe("After");
      const table = required(blocks[1]?.FindTableNode() ?? undefined);
      expect(table.StartOfSectionNode()).toBe(owner);
      expect(
        table.GetTable().GetTabLines()[0]?.GetTabBoxes()[0]?.GetParagraphs()[0]?.GetText(),
      ).toBe("Inner");
      return table;
    },
  );
  expect(new Set(nested).size).toBe(3);
  expect(boxes[0]?.GetParagraphs()[0]?.GetText()).toBe("Cell0");
  expect(doc.GetUndoManager().GetUndoActionCount()).toBe(1);
  for (let cycle = 0; cycle < 2; cycle++) {
    expect(shell.Undo()).toBe(true);
    expect(boxes[4]?.GetParagraphs()[1]?.GetText()).toBe("Tail4");
    for (const table of nested) expect(doc.nodes.indexOfOrUndefined(table)).toBeUndefined();
    expect(shell.Redo()).toBe(true);
    for (const [index, owner] of owners.entries())
      expect(doc.nodes.GetSectionBlocks(owner)[1]).toBe(nested[index]);
  }
  const point = new SwPosition(required(boxes[1]?.GetParagraphs()[0]), 0);
  shell.SetCursor(point);
  point.Dispose();
  expect(
    shell.CreateTransferable().Paste({
      structuralHtml: "<table><tr><td>New</td></tr></table>",
      source: "html",
      isBlock: true,
      paragraphs: [],
    }),
  ).toBe(true);
  const owner = required(owners[0]);
  expect(doc.nodes.GetSectionBlocks(owner)).toHaveLength(1);
  expect(boxes[1]?.GetParagraphs()[0]?.GetText()).toBe("New");
  expect(shell.Undo()).toBe(true);
  expect(doc.nodes.GetSectionBlocks(owner)[1]).toBe(nested[0]);
  expect(shell.Redo()).toBe(true);
  expect(boxes[1]?.GetParagraphs()[0]?.GetText()).toBe("New");
  doc.GetUndoManager().Clear();
  expect(doc.GetUndoManager().GetUndoNodes().Count()).toBe(0);
  expect(doc.nodes.GetSectionBlocks(required(owners[1]))[1]).toBe(nested[1]);
});

it("leaves a protected inner box intact when replacing its enclosing cell", /** Checks that structural transfer cannot bypass inner protection. @returns Nothing. */ () => {
  const { shell, boxes, doc, nodes } = fixture(false, false);
  const point = new SwPosition(required(nodes[0]), 0);
  shell.SetCursor(point);
  point.Dispose();
  const transfer = shell.CreateTransferable();
  expect(
    transfer.Paste({
      structuralHtml:
        "<table><tr><td><p>Outer</p><table><tr><td>Protected</td></tr></table></td></tr></table>",
      source: "html",
      isBlock: true,
      paragraphs: [],
    }),
  ).toBe(true);
  const box = required(boxes[0]);
  const inner = required(
    box
      .GetParagraphs()
      .find(
        /** Looks up the imported inner paragraph. @param node - Cell text. @returns Whether inner. */ (
          node,
        ) => node.GetText() === "Protected",
      ),
  );
  const atInner = new SwPosition(inner, 0);
  shell.SetCursor(atInner);
  atInner.Dispose();
  expect(shell.ProtectCells()).toBe(true);
  const atOuter = new SwPosition(required(box.GetParagraphs()[0]), 0);
  shell.SetCursor(atOuter);
  atOuter.Dispose();
  const count = doc.GetUndoManager().GetUndoActionCount();
  expect(
    transfer.Paste({
      structuralHtml: "<table><tr><td>Overwrite</td></tr></table>",
      source: "html",
      isBlock: true,
      paragraphs: [],
    }),
  ).toBe(false);
  expect(box.GetParagraphs()).toContain(inner);
  expect(doc.GetUndoManager().GetUndoActionCount()).toBe(count);
});
