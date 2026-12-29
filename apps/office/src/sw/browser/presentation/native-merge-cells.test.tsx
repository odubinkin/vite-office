/** @fileoverview Ports native Writer cell merge and undo scenarios through the mounted command surfaces. */
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it, vi } from "vitest";
import { SwPosition } from "../../source/core/crsr/pam";
import type { SwTextNode } from "../../source/core/txtnode/ndtxt";
import { writeOdtDocument } from "../../source/filter/xml/wrtxml";
import { readOdtDocument } from "../../source/filter/xml/swxml";
import { WRITER_COMMAND_IDS as Commands } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { WriterWorkbench } from "./writer-view";

/** Creates a connected numbered table. @param rows - Original row count. @param columns - Original column count. @returns Mounted Writer session and original cell owners. */
function mountTable(rows: number, columns: number) {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell(),
    doc = shell.GetDoc();
  const table = doc.nodes.MakeTableNode("Merge test", { width: columns * 1200 }, doc.paragraphs[0]);
  for (let column = 0; column < columns; ++column) table.AddColumnWidth(1200);
  for (let row = 0; row < rows; ++row) doc.nodes.AppendTableRow(table, columns);
  const originals = table.GetTabLines().map(
    /** Captures the text node identities before any merge. @param line - Native row. @returns Its original cells' paragraphs. */ (
      line,
    ) =>
      line.GetTabBoxes().map(
        /** Reads the original paragraph. @param box - Native cell. @returns Its only paragraph. */ (
          box,
        ) => {
          const p = box.GetParagraphs()[0];
          assert(p);
          return p;
        },
      ),
  );
  const mounted = render(<WriterWorkbench isActive view={view} />);
  return { session, view, shell, doc, table, originals, mounted };
}

/** Places the actual native selection on its two table endpoints. @param shell - Editing shell. @param first - Fixed endpoint. @param last - Moving endpoint. @returns Nothing. */
function selectRange(
  shell: ReturnType<typeof mountTable>["shell"],
  first: SwTextNode,
  last: SwTextNode,
): void {
  const start = new SwPosition(first, 0),
    end = new SwPosition(last, last.Len());
  try {
    shell.UpdateCursor(end, start);
  } finally {
    start.Dispose();
    end.Dispose();
  }
}

/** Clicks the real Table menubar entry. @returns Nothing. */
function mergeFromMenu(): void {
  const command = screen.getByRole("menuitem", { name: "Table" });
  fireEvent.click(command);
  const menu = document.getElementById(command.getAttribute("aria-controls") ?? "");
  assert(menu);
  fireEvent.click(within(menu).getByRole("menuitem", { name: "Merge Cells" }));
}

it.each([
  [2, 1, 0, 1],
  [5, 3, 1, 5],
])(
  "merges a column in %i rows and %i columns and restores the exact cell contents",
  /** Ports the native tdf87199 and tdf117601 command sequences. @param rows - Original row count. @param columns - Original columns. @param column - Selected column. @param mergedRows - Native result row count. @returns Nothing. */ (
    rows,
    columns,
    column,
    mergedRows,
  ) => {
    const { session, view, shell, doc, table, originals, mounted } = mountTable(rows, columns);
    try {
      const first = originals[0]?.[column],
        second = originals[1]?.[column];
      assert(first && second);
      act(
        /** Places content in both source cells and selects the full column. @returns Nothing. */ () => {
          first.SetText("test1");
          second.SetText("test2");
          shell.FocusNode(first);
          expect(view.QueryState(Commands.mergeCells).enabled).toBe(false);
          expect(view.Execute(Commands.entireColumn).status).toBe("executed");
        },
      );
      expect(view.QueryState(Commands.mergeCells).enabled).toBe(true);
      mergeFromMenu();
      expect(table.GetTabLines()).toHaveLength(mergedRows);
      const combined = table.GetTabLines()[0]?.GetTabBoxes()[column];
      assert(combined);
      expect(combined.GetParagraphs()).toEqual([first, second]);
      expect(shell.IsTableMode()).toBe(false);
      expect(doc.GetUndoManager().GetUndoActionCount()).toBe(1);
      for (let cycle = 0; cycle < 2; ++cycle) {
        act(
          /** Recreates the original table and relocates its source nodes. @returns Nothing. */ () => {
            expect(shell.Undo()).toBe(true);
          },
        );
        expect(table.GetTabLines()).toHaveLength(rows);
        expect(table.GetTabLines()[0]?.GetTabBoxes()[column]?.GetParagraphs()).toEqual([first]);
        expect(table.GetTabLines()[1]?.GetTabBoxes()[column]?.GetParagraphs()).toEqual([second]);
        expect(shell.IsTableMode()).toBe(true);
        expect(view.QueryState(Commands.mergeCells).enabled).toBe(true);
        act(
          /** Reapplies the original native range. @returns Nothing. */ () => {
            expect(shell.Redo()).toBe(true);
          },
        );
        expect(table.GetTabLines()).toHaveLength(mergedRows);
        expect(combined.GetParagraphs()).toEqual([first, second]);
      }
    } finally {
      mounted.unmount();
      session.Close();
    }
  },
);

it.each([2, 3])(
  "restores six columns after undoing a %i-cell horizontal merge",
  /** Replays the native two horizontal tdf76636 cases on a rectangular Writer table with the same geometry. @param selected - Cell count. @returns Completion. */ async (
    selected,
  ) => {
    const { session, view, shell, doc, table, originals, mounted } = mountTable(3, 6);
    try {
      const first = originals[1]?.[1],
        last = originals[1]?.[selected];
      assert(first && last);
      act(
        /** Creates a reverse table range in the middle row. @returns Nothing. */ () => {
          first.SetText("left");
          last.SetText("right");
          selectRange(shell, last, first);
        },
      );
      fireEvent.click(screen.getByRole("button", { name: "Merge Cells" }));
      const row = table.GetTabLines()[1];
      assert(row);
      expect(row.GetTabBoxes()).toHaveLength(7 - selected);
      const master = row.GetTabBoxes()[1];
      assert(master);
      expect(master.GetParagraphs()).toEqual([first, last]);
      const dom = mounted.container.querySelector(
        `[data-writer-editing-host] [data-writer-table-box="${master.GetStartNode().GetIndex()}"]`,
      );
      expect(dom).toHaveAttribute("colspan", String(selected));
      const metadata = { title: "Merge test" };
      const reopened = await readOdtDocument(await writeOdtDocument(doc, metadata), metadata);
      try {
        expect(
          reopened.document
            .GetTables()[0]
            ?.GetTabLines()[1]
            ?.GetTabBoxes()[1]
            ?.GetParagraphs()
            .map(
              /** Reads original paragraph order from the reloaded native cell. @param node - Reloaded paragraph. @returns Text. */ (
                node,
              ) => node.GetText(),
            ),
        ).toEqual(["left", "right"]);
      } finally {
        reopened.document.Dispose();
      }
      act(
        /** Restores original widths, contents and selected row coordinates. @returns Nothing. */ () => {
          expect(shell.Undo()).toBe(true);
        },
      );
      expect(row.GetTabBoxes()).toHaveLength(6);
      expect(row.GetTabBoxes()[selected]?.GetParagraphs()).toEqual([last]);
      expect(
        row
          .GetTabBoxes()
          .every(
            /** Checks the saved native width for each original section. @param box - Original cell. @returns Whether the width is unchanged. */ (
              box,
            ) => box.GetFrameSize().GetWidth() === 1200,
          ),
      ).toBe(true);
      expect(view.QueryState(Commands.mergeCells).enabled).toBe(true);
    } finally {
      mounted.unmount();
      session.Close();
    }
  },
);

it("moves nested content and its bookmark with the original nodes through both history directions", /** Verifies structural owner identity beyond the flat source fixtures. @returns Nothing. */ () => {
  const { session, view, shell, doc, table, originals, mounted } = mountTable(1, 2);
  try {
    const first = originals[0]?.[0],
      second = originals[0]?.[1];
    const right = table.GetTabLines()[0]?.GetTabBoxes()[1];
    assert(first && second && right);
    const nested = doc.nodes.MakeTableNodeBefore(
      right.GetStartNode().EndOfSectionNode(),
      "Nested merge",
      { width: 900 },
    );
    nested.AddColumnWidth(900);
    const content = doc.nodes.AppendTableRow(nested, 1).GetTabBoxes()[0]?.GetParagraphs()[0];
    assert(content);
    content.SetText("nested");
    second.SetText("bookmark");
    const mark = doc.GetIDocumentMarkAccess().MakeMark(second, 3, "kept");
    act(
      /** Merges the source cells without copying their node ranges. @returns Nothing. */ () => {
        selectRange(shell, first, second);
        expect(view.Execute(Commands.mergeCells)).toMatchObject({
          status: "executed",
          value: true,
        });
      },
    );
    const master = table.GetTabLines()[0]?.GetTabBoxes()[0];
    assert(master);
    expect(nested.GetTableNode().StartOfSectionNode()).toBe(master.GetStartNode());
    expect(mark.GetMarkPos().GetNode()).toBe(second);
    act(
      /** Restores the native cell enclosing the moved text range and table. @returns Nothing. */ () => {
        expect(shell.Undo()).toBe(true);
      },
    );
    const restored = table.GetTabLines()[0]?.GetTabBoxes()[1]?.GetStartNode();
    assert(restored);
    expect(second.StartOfSectionNode()).toBe(restored);
    expect(nested.GetTableNode().StartOfSectionNode()).toBe(restored);
    expect(mark.GetMarkPos().GetContentIndex()).toBe(3);
    act(
      /** Moves the existing table and bookmark with the cell again. @returns Nothing. */ () => {
        expect(shell.Redo()).toBe(true);
      },
    );
    expect(nested.GetTableNode().StartOfSectionNode()).toBe(master.GetStartNode());
    expect(mark.GetMarkPos().GetNode()).toBe(second);
    expect(content.GetText()).toBe("nested");
  } finally {
    mounted.unmount();
    session.Close();
  }
});

it("allows a complete merged selection while retaining protection on the master", /** Verifies covered continuations never act as standalone edit targets. @returns Nothing. */ () => {
  const { session, shell, originals, mounted, table } = mountTable(2, 2);
  try {
    const first = originals[0]?.[0],
      second = originals[0]?.[1],
      last = originals[1]?.[1];
    assert(first && second && last);
    act(
      /** Builds a real vertical merge at the selection end. @returns Nothing. */ () => {
        second.SetText("Keep");
        selectRange(shell, second, last);
      },
    );
    mergeFromMenu();
    act(
      /** Compares whole-table and single-cell protection. @returns Nothing. */ () => {
        shell.FocusNode(first);
        expect(shell.SelectTable()).toBe(true);
        expect(shell.HasReadonlySel()).toBe(false);
        const covered = table.GetTabLines()[1]?.GetTabBoxes()[1]?.GetParagraphs()[0];
        assert(covered);
        shell.EnterStdMode();
        shell.FocusNode(covered);
        expect(shell.HasReadonlySel()).toBe(true);
        shell.FocusNode(second);
        expect(shell.ProtectCells()).toBe(true);
        shell.FocusNode(first);
        expect(shell.SelectTable()).toBe(true);
        expect(shell.HasReadonlySel()).toBe(true);
        expect(shell.Insert("Blocked")).toBe(false);
        shell.SelectAll();
        expect(shell.IsTableMode()).toBe(false);
        expect(shell.HasReadonlySel()).toBe(true);
        expect(shell.Insert("Blocked")).toBe(false);
        expect(second.GetText()).toBe("Keep");
      },
    );
  } finally {
    mounted.unmount();
    session.Close();
  }
});

/** Selects a table whose last visible paragraph is in the first column. @param fixture - Mounted table. @returns Original paragraphs. */
function selectCoveredTable({ shell, view, table, originals }: ReturnType<typeof mountTable>) {
  const a = originals[0]?.[0],
    b = originals[0]?.[1],
    c = originals[1]?.[0],
    d = originals[1]?.[1];
  assert(a && b && c && d);
  act(
    /** Creates a partial vertical selection in the right column. @returns Nothing. */ () => {
      a.SetText("A");
      b.SetText("B");
      c.SetText("C");
      d.SetText("D");
      selectRange(shell, b, d);
    },
  );
  mergeFromMenu();
  expect(table.GetTabLines()[0]?.GetTabBoxes()[1]?.GetParagraphs()).toEqual([b, d]);
  act(
    /** Selects all four logical boxes through the existing menu slot. @returns Nothing. */ () => {
      shell.FocusNode(a);
      expect(view.Execute(Commands.selectTable).status).toBe("executed");
    },
  );
  expect(shell.GetTableSel()).toHaveLength(4);
  expect(shell.getShellCursor().GetPoint().GetNode()).toBe(c);
  return { a, b, c, d };
}

it("inserts columns after the entire table when the bottom right box is covered", /** Checks placement and history through the quick insertion command. @returns Nothing. */ () => {
  const fixture = mountTable(2, 2);
  const { session, view, shell, table, mounted } = fixture;
  try {
    const { b, d } = selectCoveredTable(fixture);
    act(
      /** Inserts after both selected columns. @returns Nothing. */ () => {
        expect(view.Execute(Commands.insertColumnsAfter).status).toBe("executed");
      },
    );
    /** Checks that both new columns follow the original span. @returns Nothing. */
    function checkInsertion(): void {
      for (const line of table.GetTabLines()) expect(line.GetTabBoxes()).toHaveLength(4);
      expect(table.GetTabLines()[0]?.GetTabBoxes()[1]?.GetParagraphs()).toEqual([b, d]);
      expect(table.GetTabLines()[0]?.GetTabBoxes()[1]?.getRowSpan()).toBe(2);
      expect(table.GetTabLines()[1]?.GetTabBoxes()[1]?.getRowSpan()).toBe(-1);
    }
    checkInsertion();
    act(
      /** Restores the selection. @returns Nothing. */ () => {
        expect(shell.Undo()).toBe(true);
      },
    );
    expect(table.GetTabLines()[0]?.GetTabBoxes()).toHaveLength(2);
    expect(shell.GetTableSel()).toHaveLength(4);
    act(
      /** Replays the original insertion boundary. @returns Nothing. */ () => {
        expect(shell.Redo()).toBe(true);
      },
    );
    checkInsertion();
  } finally {
    mounted.unmount();
    session.Close();
  }
});

it("merges the whole table when its last box is a covered continuation", /** Verifies the logical merge rectangle, content identity and replay. @returns Completion. */ () => {
  const fixture = mountTable(2, 2);
  const { session, shell, table, mounted } = fixture;
  try {
    const { a, b, c, d } = selectCoveredTable(fixture);
    mergeFromMenu();
    for (let i = 0; i < 2; i++) {
      expect(table.GetTabLines()).toHaveLength(1);
      expect(table.GetTabLines()[0]?.GetTabBoxes()).toHaveLength(1);
      expect(table.GetTabLines()[0]?.GetTabBoxes()[0]?.GetParagraphs()).toEqual([a, b, d, c]);
      expect(shell.IsTableMode()).toBe(false);
      act(
        /** Restores both the master and covered continuation. @returns Nothing. */ () => {
          expect(shell.Undo()).toBe(true);
        },
      );
      expect(table.GetTabLines()).toHaveLength(2);
      expect(table.GetTabLines()[0]?.GetTabBoxes()[1]?.getRowSpan()).toBe(2);
      expect(table.GetTabLines()[1]?.GetTabBoxes()[1]?.getRowSpan()).toBe(-1);
      expect(table.GetTabLines()[0]?.GetTabBoxes()[1]?.GetParagraphs()).toEqual([b, d]);
      expect(shell.GetTableSel()).toHaveLength(4);
      expect(shell.getShellCursor().GetPoint().GetNode()).toBe(c);
      act(
        /** Reapplies the original logical rectangle. @returns Nothing. */ () => {
          expect(shell.Redo()).toBe(true);
        },
      );
    }
    expect(table.GetTabLines()[0]?.GetTabBoxes()[0]?.GetParagraphs()).toEqual([a, b, d, c]);
  } finally {
    mounted.unmount();
    session.Close();
  }
});

it("copies a merged column without empty covered rows while retaining mixed table spans", /** Checks the Writer clipboard through whole and partial selection slots. @returns Nothing. */ () => {
  const fixture = mountTable(2, 2);
  const { session, view, shell, mounted } = fixture;
  try {
    const { a, b } = selectCoveredTable(fixture);
    /** Reads the HTML exchanged with the target application. @returns Exported table. */
    function copiedTable(): HTMLTableElement {
      const transfer = shell.CreateTransferable().CreateSelection();
      assert(transfer);
      const table = new DOMParser()
        .parseFromString(transfer.html, "text/html")
        .querySelector("table");
      assert(table);
      return table;
    }
    const whole = copiedTable();
    expect(whole.rows).toHaveLength(2);
    expect(whole.rows[0]?.cells[1]?.rowSpan).toBe(2);
    expect(whole.rows[1]?.cells[0]?.textContent).toBe("C");
    act(
      /** Limits the exported grid to the merged column. @returns Nothing. */ () => {
        shell.FocusNode(b);
        expect(view.Execute(Commands.entireColumn).status).toBe("executed");
      },
    );
    const column = copiedTable();
    expect(column.rows).toHaveLength(1);
    expect(column.rows[0]?.cells).toHaveLength(1);
    expect(column.rows[0]?.cells[0]?.hasAttribute("rowspan")).toBe(false);
    expect(column.textContent).toBe("BD");
    const device = fixture.doc.GetDefaultFontDevice();
    assert(device);
    vi.spyOn(device, "measureTextWidth").mockImplementation(
      /** Supplies layout metrics in jsdom. @param _font - Font. @param _text - Source. @param _start - Offset. @param length - Text length. @returns Width in twips. */
      (_font, _text, _start, length) => length * 30,
    );
    act(
      /** Pastes into the first column without clearing the next row. @returns Nothing. */ () => {
        shell.FocusNode(a);
        expect(
          shell.CreateTransferable().Paste({
            structuralHtml: column.outerHTML,
            source: "html",
            isBlock: true,
            paragraphs: [],
          }),
        ).toBe(true);
      },
    );
    const lines = fixture.table.GetTabLines();
    expect(
      lines[0]
        ?.GetTabBoxes()[0]
        ?.GetParagraphs()
        .map(
          /** Reads the pasted text. @param node - Paragraph. @returns Text. */
          (node) => node.GetText(),
        ),
    ).toEqual(["B", "D"]);
    expect(lines[1]?.GetTabBoxes()[0]?.GetParagraphs()[0]?.GetText()).toBe("C");
  } finally {
    mounted.unmount();
    session.Close();
  }
});
