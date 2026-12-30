/** @fileoverview Verifies native SplitCell dispatch, dialog state and table structure in mounted Writer. */
import infoIcon from "../../../icon-themes/colibre_svg/vcl/res/infobox.svg";
import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { SfxBoolItem } from "../../../svl/source/items/cenumitm";
import { SfxInt32Item } from "../../../svl/source/items/intitem";
import { FN_PARAM_1, FN_PARAM_2 } from "../../inc/cmdid";
import { SwFormatFrameSize, SwFrameSize } from "../../inc/fmtfsize";
import { writeOdtDocument } from "../../source/filter/xml/wrtxml";
import { readOdtDocument } from "../../source/filter/xml/swxml";
import { SwPosition } from "../../source/core/crsr/pam";
import { getWriterSlotId } from "../../sdi/swriter";
import { WRITER_COMMAND_IDS as Commands } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { WriterWorkbench } from "./writer-view";

/** Creates a mounted two-row Writer table. @param widths - Original native column widths. @returns Connected Writer owners. */
function mountTable(widths: readonly number[] = [1201, 1200]) {
  const session = createWriterDocumentSession(),
    { view } = session;
  const shell = view.GetWrtShell(),
    doc = shell.GetDoc();
  const width = widths.reduce(
    /** Adds the two actual logical widths. @param sum - Prior width. @param value - Current width. @returns Total. */ (
      sum,
      value,
    ) => sum + value,
    0,
  );
  const table = doc.nodes.MakeTableNode("Split test", { width }, doc.paragraphs[0]);
  for (const column of widths) table.AddColumnWidth(column);
  for (let row = 0; row < 2; ++row) doc.nodes.AppendTableRow(table, widths.length);
  const first = table.GetTabLines()[0]?.GetTabBoxes()[0]?.GetParagraphs()[0];
  assert(first);
  first.SetText("original");
  shell.FocusNode(first);
  const mounted = render(<WriterWorkbench isActive view={view} />);
  const close = /** Disposes mounted and native owners. @returns Nothing. */ () => {
    mounted.unmount();
    session.Close();
  };
  return { view, shell, doc, table, first, close };
}

/** Reads native signed row spans, including physical covered cells. @param fixture - Mounted fixture. @returns Grid spans. */
function spans(fixture: ReturnType<typeof mountTable>): number[][] {
  return fixture.table
    .GetTabLines()
    .map(
      /** Reads the actual row format owners. @param line - Connected line. @returns Box spans. */ (
        line,
      ) =>
        line
          .GetTabBoxes()
          .map(
            /** Reads the signed native span. @param box - Actual cell. @returns Row span. */ (
              box,
            ) => box.getRowSpan(),
          ),
    );
}

it("opens Split Cells from the Table menu and retains only confirmed direction preferences", /** Exercises source defaults, control groups, cancellation and native vertical undo. @returns Completion. */ async () => {
  const f = mountTable(),
    settings = f.doc.GetTableConfig();
  const originalPreference = settings.IsSplitVerticalByDefault();
  settings.SetSplitVerticalByDefault(false);
  try {
    const tableMenu = screen.getByRole("menuitem", { name: "Table" });
    fireEvent.click(tableMenu);
    const menu = document.getElementById(tableMenu.getAttribute("aria-controls") ?? "");
    assert(menu);
    fireEvent.click(within(menu).getByRole("menuitem", { name: "Split Cells…" }));
    let dialog = screen.getByRole("dialog", { name: "Split Cells" });
    expect(within(dialog).getByRole("spinbutton", { name: "Split cell into:" })).toHaveValue(2);
    expect(within(dialog).getByRole("radio", { name: "Horizontally" })).toBeChecked();
    fireEvent.click(within(dialog).getByRole("checkbox", { name: "Into equal proportions" }));
    fireEvent.click(within(dialog).getByRole("radio", { name: "Vertically" }));
    expect(within(dialog).getByRole("checkbox", { name: "Into equal proportions" })).toBeDisabled();
    await act(
      /** Lets the asynchronous dispatch settle after cancellation. @returns Completion. */ async () => {
        fireEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));
      },
    );
    expect(settings.IsSplitVerticalByDefault()).toBe(false);
    expect(f.doc.GetUndoManager().GetUndoActionCount()).toBe(0);
    fireEvent.click(screen.getByRole("button", { name: "Split Cells" }));
    dialog = screen.getByRole("dialog", { name: "Split Cells" });
    fireEvent.click(within(dialog).getByRole("radio", { name: "Vertically" }));
    fireEvent.change(within(dialog).getByRole("spinbutton"), { target: { value: "3" } });
    await act(
      /** Accepts on the mounted toolbar dialog. @returns Completion. */ async () => {
        fireEvent.click(within(dialog).getByRole("button", { name: "OK" }));
      },
    );
    const row = f.table.GetTabLines()[0];
    assert(row);
    const widths =
      /** Reads represented native cell widths in order. @returns Column widths. */ () =>
        row
          .GetTabBoxes()
          .map(
            /** Reads the cell's original size item. @param box - Actual cell. @returns Width in twips. */ (
              box,
            ) => box.GetFrameFormat().GetFrameSize().GetWidth(),
          );
    expect(widths()).toEqual([400, 400, 401, 1200]);
    expect(row.GetTabBoxes()[0]?.GetParagraphs()[0]).toBe(f.first);
    expect(settings.IsSplitVerticalByDefault()).toBe(true);
    act(
      /** Exercises both directions through the real shell history. @returns Nothing. */ () => {
        expect(f.shell.Undo()).toBe(true);
        expect(widths()).toEqual([1201, 1200]);
        expect(f.shell.Redo()).toBe(true);
        expect(widths()).toEqual([400, 400, 401, 1200]);
      },
    );
    fireEvent.click(screen.getByRole("button", { name: "Split Cells" }));
    expect(screen.getByRole("radio", { name: "Vertically" })).toBeChecked();
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
  } finally {
    settings.SetSplitVerticalByDefault(originalPreference);
    f.close();
  }
});

it.each([false, true])(
  "splits one cell into rows with proportional mode %s",
  /** Checks the original dispatch items, sibling continuations and history. @param proportional - Equal-height mode. @returns Nothing. */ (
    proportional,
  ) => {
    const f = mountTable();
    try {
      act(
        /** Sets an original fixed row height and executes the upstream argument contract. @returns Nothing. */ () => {
          const row = f.table.GetTabLines()[0];
          assert(row);
          row.ClaimFrameFormat().SetFormatAttr(new SwFormatFrameSize(SwFrameSize.Fixed, 0, 900));
        },
      );
      act(
        /** Splits with the original signed Amount and BoolItem parameters. @returns Nothing. */ () => {
          expect(
            f.view.Execute(Commands.splitCell, [
              new SfxInt32Item(getWriterSlotId(Commands.splitCell), 3),
              new SfxBoolItem(FN_PARAM_2, proportional),
            ]),
          ).toMatchObject({ status: "executed", value: true });
        },
      );
      expect(spans(f)).toEqual([
        [1, 3],
        [1, -2],
        [1, -1],
        [1, 1],
      ]);
      expect(
        f.table
          .GetTabLines()
          .slice(0, 3)
          .map(
            /** Reads each inserted row's source-derived height. @param row - Original line. @returns Size value and mode. */ (
              row,
            ) => {
              const size = row.GetFrameFormat().GetFrameSize();
              return [size.GetHeight(), size.GetHeightSizeType()];
            },
          ),
      ).toEqual(Array(3).fill([300, proportional ? SwFrameSize.Minimum : SwFrameSize.Fixed]));
      expect(f.table.GetTabLines()[0]?.GetTabBoxes()[0]?.GetParagraphs()[0]).toBe(f.first);
      act(
        /** Checks structural undo and redo with unchanged source text identity. @returns Nothing. */ () => {
          expect(f.shell.Undo()).toBe(true);
          expect(spans(f)).toEqual([
            [1, 1],
            [1, 1],
          ]);
          expect(f.shell.Redo()).toBe(true);
          expect(spans(f)).toEqual([
            [1, 3],
            [1, -2],
            [1, -1],
            [1, 1],
          ]);
        },
      );
    } finally {
      f.close();
    }
  },
);

it("shows the native width message without splitting a narrower selected cell", /** Checks actual selection admission rather than the point cell's individual dialog maximum. @returns Completion. */ async () => {
  const f = mountTable([1200, 1]);
  try {
    const narrow = f.table.GetTabLines()[0]?.GetTabBoxes()[1]?.GetParagraphs()[0];
    assert(narrow);
    act(
      /** Selects the wide and narrow cells on the same native row. @returns Nothing. */ () => {
        const point = new SwPosition(f.first, 0),
          mark = new SwPosition(narrow, 0);
        try {
          f.shell.UpdateCursor(point, mark);
        } finally {
          point.Dispose();
          mark.Dispose();
        }
        expect(f.shell.GetTableSel()).toHaveLength(2);
        expect(
          f.view.Execute(Commands.splitCell, [
            new SfxInt32Item(getWriterSlotId(Commands.splitCell), 2),
            new SfxBoolItem(FN_PARAM_1, false),
          ]),
        ).toMatchObject({ status: "executed", value: false });
      },
    );
    const error = await screen.findByRole("alertdialog");
    expect(within(error).getByRole("presentation")).toHaveAttribute("src", infoIcon);
    expect(within(error).getByText("Cells cannot be further split.")).toBeVisible();
    fireEvent.click(within(error).getByRole("button", { name: "OK" }));
    await waitFor(
      /** Verifies dialog dismissal and an untouched table. @returns Nothing. */ () => {
        expect(screen.queryByRole("alertdialog")).toBeNull();
        expect(spans(f)).toEqual([
          [1, 1],
          [1, 1],
        ]);
      },
    );
  } finally {
    f.close();
  }
});

it("splits a merged column along its full covered height and restores the native ODT grid", /** Checks continuation widths, mounted row spans and XML persistence. @returns Completion. */ async () => {
  const f = mountTable();
  try {
    act(
      /** Merges one actual column, then splits their master along the column axis. @returns Nothing. */ () => {
        expect(f.view.Execute(Commands.entireColumn).status).toBe("executed");
        expect(f.view.Execute(Commands.mergeCells)).toMatchObject({
          status: "executed",
          value: true,
        });
        expect(
          f.view.Execute(Commands.splitCell, [
            new SfxInt32Item(getWriterSlotId(Commands.splitCell), 2),
            new SfxBoolItem(FN_PARAM_1, false),
          ]),
        ).toMatchObject({ status: "executed", value: true });
      },
    );
    expect(spans(f)).toEqual([
      [2, 2, 1],
      [-1, -1, 1],
    ]);
    const metadata = { title: "Split table" };
    const reopened = await readOdtDocument(await writeOdtDocument(f.doc, metadata), metadata);
    try {
      const rows = reopened.document.GetTables()[0]?.GetTabLines();
      expect(
        rows?.[0]
          ?.GetTabBoxes()
          .map(
            /** Checks both original and new master spans after serialization. @param box - Reloaded box. @returns Row span. */ (
              box,
            ) => box.getRowSpan(),
          ),
      ).toEqual([2, 2, 1]);
    } finally {
      reopened.document.Dispose();
    }
    act(
      /** Rebuilds the original master format and covered width during Undo. @returns Nothing. */ () => {
        expect(f.shell.Undo()).toBe(true);
        expect(spans(f)).toEqual([
          [2, 1],
          [-1, 1],
        ]);
        expect(f.shell.Redo()).toBe(true);
        expect(spans(f)).toEqual([
          [2, 2, 1],
          [-1, -1, 1],
        ]);
      },
    );
  } finally {
    f.close();
  }
});

it("keeps the source allocation when selected master spans of different lengths end on one row", /** Verifies the source longest-span decision documented in WRITER-846. @returns Nothing. */ () => {
  const f = mountTable();
  try {
    act(
      /** Makes the original two-row master, then splits it and the adjacent one-row cell. @returns Nothing. */ () => {
        expect(f.view.Execute(Commands.entireColumn).status).toBe("executed");
        expect(f.view.Execute(Commands.mergeCells)).toMatchObject({
          status: "executed",
          value: true,
        });
        const first = f.table.GetTabLines()[0]?.GetTabBoxes()[0],
          short = f.table.GetTabLines()[1]?.GetTabBoxes()[1];
        assert(first && short);
        expect(f.doc.SplitTable([first, short], false, 2, false)).toBe(true);
      },
    );
    expect(spans(f)).toEqual([
      [1, 1],
      [1, 1],
      [1, 1],
    ]);
    expect(f.table.GetTabLines()[0]?.GetTabBoxes()[0]?.GetParagraphs()[0]).toBe(f.first);
  } finally {
    f.close();
  }
});
