/** @fileoverview Ports the pinned tdf115572 row and column deletion tests through Writer commands. */
import { act, fireEvent, render, screen } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { SvxWeightItem } from "../../../editeng/source/items/textitem";
import { FontWeight } from "../../../tools/inc/fontenum";
import { RES_CHRATR_WEIGHT } from "../../inc/hintids";
import { SwInsertTableFlags } from "../../inc/itabenum";
import { SwPosition } from "../../source/core/crsr/pam";
import type { SwTextNode } from "../../source/core/txtnode/ndtxt";
import { WRITER_COMMAND_IDS as Commands } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { WriterWorkbench } from "./writer-view";

/** Builds original cell sections before mounting the Writer workbench. @param rows - Original row count. @param columns - Original column count. @returns Native table, shell and mounted session. */
function mountTable(rows: number, columns: number) {
  const session = createWriterDocumentSession(),
    view = session.view,
    shell = view.GetWrtShell(),
    doc = shell.GetDoc(),
    table = doc.nodes.MakeTableNode("Deletion tests", { width: 1200 * columns }, doc.paragraphs[0]),
    cells: SwTextNode[][] = [];
  for (let column = 0; column < columns; ++column) table.AddColumnWidth(1200);
  for (let row = 0; row < rows; ++row) {
    const line = doc.nodes.AppendTableRow(table, columns),
      contents: SwTextNode[] = [];
    for (const [column, box] of line.GetTabBoxes().entries()) {
      const node = box.GetParagraphs()[0];
      assert(node);
      node.SetText(`Cell ${row + 1}:${column + 1}`);
      contents.push(node);
    }
    cells.push(contents);
  }
  const mounted = render(<WriterWorkbench isActive view={view} />);
  return { session, view, shell, doc, table, cells, mounted };
}

it.each([
  [Commands.deleteRows, "Delete Rows", 1, 0],
  [Commands.deleteColumns, "Delete Columns", 0, 1],
] as const)(
  "keeps surviving formatting and restores original sections after %s",
  /** Replays both tdf115572 formatting scenarios and adds repeated history navigation. @param command - Native URL. @param label - Toolbar title. @param row - Active row. @param column - Active column. @returns Nothing. */ (
    command,
    label,
    row,
    column,
  ) => {
    const { session, view, shell, table, cells, mounted } = mountTable(2, 2);
    try {
      const kept = cells[0]?.[0],
        removed = cells[row]?.[column];
      assert(kept && removed);
      expect(view.QueryState(command).enabled).toBe(false);
      act(
        /** Sets the surviving character style and parks the original cursor in the deletion area. @returns Nothing. */ () => {
          kept.SetText("abc");
          kept.SetAttr(new SvxWeightItem(FontWeight.WEIGHT_BOLD, RES_CHRATR_WEIGHT));
          shell.FocusNode(removed);
        },
      );
      const button = screen.getByRole("button", { name: label });
      expect(button).toBeEnabled();
      fireEvent.click(button);
      for (let cycle = 0; cycle < 2; ++cycle) {
        expect(table.GetTabSortBoxes().size()).toBe(2);
        expect(kept.GetText()).toBe("abc");
        expect((kept.GetSwAttrSet().Get(RES_CHRATR_WEIGHT) as SvxWeightItem).GetWeight()).toBe(
          FontWeight.WEIGHT_BOLD,
        );
        if (command === Commands.deleteColumns)
          expect(kept.GetTableBox()?.GetFrameSize().GetWidth()).toBe(2400);
        expect(shell.IsTableMode()).toBe(false);
        act(
          /** Restores the original native cells. @returns Nothing. */ () => {
            expect(shell.Undo()).toBe(true);
          },
        );
        expect(table.GetTabSortBoxes().size()).toBe(4);
        expect(removed.GetTableBox()?.GetParagraphs()).toEqual([removed]);
        expect(kept.GetTableBox()?.GetFrameSize().GetWidth()).toBe(1200);
        expect(shell.GetCursor().GetPoint().GetNode()).toBe(removed);
        act(
          /** Repeats deletion against the reconstructed native table. @returns Nothing. */ () => {
            expect(shell.Redo()).toBe(true);
          },
        );
      }
    } finally {
      mounted.unmount();
      session.Close();
    }
  },
);

it.each([false, true])(
  "deletes the master row and restores its span with a multi-cell selection of %s",
  /** SwTable::CreateSelection extends distinct endpoints through the master span. @param range - Include the neighboring cell. @returns Nothing. */ (
    range,
  ) => {
    const { session, view, shell, table, cells, mounted } = mountTable(3, 2);
    try {
      const master = cells[0]?.[0],
        cover = cells[1]?.[0],
        other = cells[0]?.[1],
        target = cells[2]?.[0];
      assert(master && cover && other && target);
      act(
        /** Authors the original merged span and places one or two endpoints in the first row. @returns Nothing. */ () => {
          master.GetTableBox()?.setRowSpan(2);
          cover.GetTableBox()?.setRowSpan(-1);
          if (!range) shell.FocusNode(master);
          else {
            const start = new SwPosition(master),
              end = new SwPosition(other);
            try {
              shell.UpdateCursor(end, start);
            } finally {
              end.Dispose();
              start.Dispose();
            }
          }
          expect(view.Execute(Commands.deleteRows).status).toBe("executed");
        },
      );
      expect(table.GetTabLines()).toHaveLength(range ? 1 : 2);
      if (!range) expect(cover.GetTableBox()?.getRowSpan()).toBe(1);
      expect(shell.GetCursor().GetPoint().GetNode()).toBe(range ? target : cover);
      expect(shell.IsTableMode()).toBe(false);
      act(
        /** Restores the actual table selection and the signed span. @returns Nothing. */ () => {
          expect(shell.Undo()).toBe(true);
        },
      );
      expect(table.GetTabLines()).toHaveLength(3);
      expect(master.GetTableBox()?.getRowSpan()).toBe(2);
      expect(cover.GetTableBox()?.getRowSpan()).toBe(-1);
      expect(shell.IsTableMode()).toBe(range);
    } finally {
      mounted.unmount();
      session.Close();
    }
  },
);

it("removes the table when deleting its only column and restores its original cells", /** Reuses whole-table deletion from the physical column slot. @returns Nothing. */ () => {
  const { session, view, shell, doc, table, cells, mounted } = mountTable(2, 1);
  try {
    const first = cells[0]?.[0];
    assert(first);
    act(
      /** Executes the native commands using an actual table range. @returns Nothing. */ () => {
        shell.FocusNode(first);
        expect(view.Execute(Commands.entireColumn).status).toBe("executed");
        expect(view.Execute(Commands.deleteColumns).status).toBe("executed");
      },
    );
    expect(doc.GetTables()).toHaveLength(0);
    expect(shell.IsTableMode()).toBe(false);
    act(
      /** Recovers the original table node and selection. @returns Nothing. */ () => {
        expect(shell.Undo()).toBe(true);
      },
    );
    expect(doc.GetTables()).toEqual([table]);
    expect(shell.IsTableMode()).toBe(true);
  } finally {
    mounted.unmount();
    session.Close();
  }
});

it("keeps nested node ownership and bookmark indices through repeat deletion", /** Checks the removed section history includes its nested structural owners. @returns Nothing. */ () => {
  const { session, view, shell, doc, cells, mounted } = mountTable(2, 2);
  try {
    const cell = cells[0]?.[0],
      box = cell?.GetTableBox();
    assert(cell && box);
    const nested = doc.nodes.MakeTableNodeBefore(box.GetStartNode().EndOfSectionNode(), "Nested", {
      width: 1200,
    });
    nested.AddColumnWidth(1200);
    const text = doc.nodes.AppendTableRow(nested, 1).GetTabBoxes()[0]?.GetParagraphs()[0];
    assert(text);
    text.SetText("nested content");
    const marks = doc.GetIDocumentMarkAccess();
    marks.MakeMark(text, 3, "inside");
    act(
      /** Removes the containing row through its native slot. @returns Nothing. */ () => {
        shell.FocusNode(cell);
        expect(view.Execute(Commands.deleteRows).status).toBe("executed");
      },
    );
    expect(doc.GetNodes().indexOfOrUndefined(nested.GetTableNode())).toBeUndefined();
    expect(marks.GetAllMarks()).toHaveLength(0);
    act(
      /** Restores the row containing the original nested graph. @returns Nothing. */ () => {
        expect(shell.Undo()).toBe(true);
      },
    );
    expect(cell.GetTableBox()?.GetContentNodes()).toContain(nested.GetTableNode());
    const restored = marks.GetAllMarks()[0];
    expect(restored?.GetMarkPos().GetNode()).toBe(text);
    expect(restored?.GetMarkPos().GetContentIndex()).toBe(3);
    act(
      /** Repeats the deletion of the restored row. @returns Nothing. */ () => {
        expect(shell.Redo()).toBe(true);
      },
    );
    expect(marks.GetAllMarks()).toHaveLength(0);
  } finally {
    mounted.unmount();
    session.Close();
  }
});

it("blocks deletion when expansion reaches a protected row or column cell", /** Checks slot state from an unprotected caret and the expanded native selection. @returns Nothing. */ () => {
  const { session, view, shell, table, cells, mounted } = mountTable(2, 2);
  try {
    const first = cells[0]?.[0],
      right = cells[0]?.[1],
      below = cells[1]?.[0];
    assert(first && right && below);
    act(
      /** Protects two cells adjacent to an unprotected caret. @returns Nothing. */ () => {
        shell.FocusNode(right);
        expect(view.Execute(Commands.protectCells).status).toBe("executed");
        shell.FocusNode(below);
        expect(view.Execute(Commands.protectCells).status).toBe("executed");
        shell.FocusNode(first);
      },
    );
    expect(screen.getByRole("button", { name: "Delete Rows" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Delete Columns" })).toBeDisabled();
    expect(table.GetTabSortBoxes().size()).toBe(4);
  } finally {
    mounted.unmount();
    session.Close();
  }
});

it.each([1, 2])(
  "replays deletion after insertion reconstructs a table with %i columns",
  /** Guards the numeric table and cursor contracts for complete and partial deletion. @param columns - Original column count. @returns Nothing. */ (
    columns,
  ) => {
    const session = createWriterDocumentSession(),
      view = session.view,
      shell = view.GetWrtShell(),
      doc = shell.GetDoc();
    try {
      const table = shell.InsertTable(
        { mnInsMode: SwInsertTableFlags.DefaultBorder, mnRowsToRepeat: 0 },
        2,
        columns,
        "Recreated",
      );
      assert(table);
      expect(view.Execute(Commands.deleteColumns).status).toBe("executed");
      expect(shell.Undo()).toBe(true);
      expect(shell.Undo()).toBe(true);
      expect(doc.GetTables()).toHaveLength(0);
      expect(shell.Redo()).toBe(true);
      const recreated = doc.GetTables()[0];
      assert(recreated);
      expect(recreated).not.toBe(table);
      expect(shell.Redo()).toBe(true);
      if (columns === 1) expect(doc.GetTables()).toHaveLength(0);
      else expect(recreated.GetTabSortBoxes().size()).toBe(2);
      expect(shell.Undo()).toBe(true);
      expect(recreated.GetTabSortBoxes().size()).toBe(2 * columns);
    } finally {
      session.Close();
    }
  },
);

it.each([false, true])(
  "parks beside the entire selected column block when dragging across the other diagonal (reverse=%s)",
  /** Exercises both directions of a C1 to B2 selection. @param reverse - Whether to begin at B2. @returns Nothing. */ (
    reverse,
  ) => {
    const { session, view, shell, cells, mounted } = mountTable(3, 3);
    try {
      const c1 = cells[0]?.[2],
        b2 = cells[1]?.[1],
        a1 = cells[0]?.[0];
      assert(c1 && b2 && a1);
      const start = new SwPosition(reverse ? b2 : c1),
        end = new SwPosition(reverse ? c1 : b2);
      try {
        act(
          /** Selects four boxes and removes the last two columns. @returns Nothing. */ () => {
            shell.UpdateCursor(end, start);
            expect(shell.GetTableSel()).toHaveLength(4);
            expect(view.Execute(Commands.deleteColumns).status).toBe("executed");
          },
        );
        expect(shell.GetCursor().GetPoint().GetNode()).toBe(a1);
        act(
          /** Restores the original diagonal selection. @returns Nothing. */ () => {
            expect(shell.Undo()).toBe(true);
          },
        );
        expect(shell.GetTableSel()).toHaveLength(4);
        act(
          /** Replays the same deletion. @returns Nothing. */ () => {
            expect(shell.Redo()).toBe(true);
          },
        );
        expect(shell.GetCursor().GetPoint().GetNode()).toBe(a1);
      } finally {
        end.Dispose();
        start.Dispose();
      }
    } finally {
      mounted.unmount();
      session.Close();
    }
  },
);

it("skips a surviving covered box after deleting through a vertical span", /** Checks the shell target over repeated deletion and restoration. @returns Nothing. */ () => {
  const { session, view, shell, cells, mounted } = mountTable(3, 2);
  try {
    const master = cells[0]?.[0]?.GetTableBox(),
      middle = cells[1]?.[0]?.GetTableBox(),
      cover = cells[2]?.[0]?.GetTableBox(),
      removed = cells[1]?.[1],
      target = cells[2]?.[1];
    assert(master && middle && cover && removed && target);
    act(
      /** Sets up the original signed span and deletes the middle row. @returns Nothing. */ () => {
        master.setRowSpan(3);
        middle.setRowSpan(-2);
        cover.setRowSpan(-1);
        shell.FocusNode(removed);
        expect(view.Execute(Commands.deleteRows).status).toBe("executed");
      },
    );
    expect(master.getRowSpan()).toBe(2);
    expect(cover.getRowSpan()).toBe(-1);
    expect(shell.GetCursor().GetPoint().GetNode()).toBe(target);
    act(
      /** Restores all three rows. @returns Nothing. */ () => {
        expect(shell.Undo()).toBe(true);
      },
    );
    expect(master.getRowSpan()).toBe(3);
    expect(shell.GetCursor().GetPoint().GetNode()).toBe(removed);
    act(
      /** Replays cursor parking. @returns Nothing. */ () => {
        expect(shell.Redo()).toBe(true);
      },
    );
    expect(shell.GetCursor().GetPoint().GetNode()).toBe(target);
  } finally {
    mounted.unmount();
    session.Close();
  }
});
