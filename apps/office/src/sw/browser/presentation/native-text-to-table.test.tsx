/** @fileoverview Ports Writer textToTable.py through real Sfx dispatch, browser dialog and native node history. */
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it, vi } from "vitest";
import { SvxWeightItem } from "../../../editeng/source/items/textitem";
import { RES_CHRATR_WEIGHT } from "../../inc/hintids";
import { writeOdtDocument } from "../../source/filter/xml/wrtxml";
import { readOdtDocument } from "../../source/filter/xml/swxml";
import { SfxBoolItem } from "../../../svl/source/items/cenumitm";
import { SfxInt16Item } from "../../../svl/source/items/intitem";
import { SfxStringItem } from "../../../svl/source/items/stritem";
import { FN_PARAM_1, FN_PARAM_3, FN_PARAM_4, FN_PARAM_6 } from "../../inc/cmdid";
import { SwPosition } from "../../source/core/crsr/pam";
import type { SwDoc } from "../../source/core/doc/doc";
import { WRITER_COMMAND_IDS as Commands } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { WriterWorkbench } from "./writer-view";

/** Mounts canonical Writer text and a possibly partial native selection. @param lines - Source paragraphs. @param start - First paragraph selection offset. @param end - Last paragraph selection offset. @returns Writer owners and disposal. */
function fixture(lines: readonly string[], start = 0, end = (lines.at(-1) ?? "").length) {
  const session = createWriterDocumentSession(),
    { view } = session;
  const shell = view.GetWrtShell(),
    doc = shell.GetDoc();
  const first = doc.paragraphs[0];
  assert(first && lines.length);
  first.SetText(lines[0] as string);
  let last = first;
  for (const text of lines.slice(1)) {
    const next = doc.nodes.MakeTextNode(doc.nodes.GetEndOfContent(), doc.GetDfltTextFormatColl());
    next.SetText(text);
    last = next;
  }
  const point = new SwPosition(last, end),
    mark = new SwPosition(first, start);
  try {
    shell.UpdateCursor(point, mark);
  } finally {
    mark.Dispose();
    point.Dispose();
  }
  const mounted = render(<WriterWorkbench isActive view={view} />);
  return {
    view,
    shell,
    doc,
    first,
    close: /** Releases mounted and native Writer owners. @returns Nothing. */ () => {
      mounted.unmount();
      session.Close();
    },
  };
}

/** Reads the original canonical cells in row order. @param doc - Actual document model. @returns Grid text. */
function cellText(doc: SwDoc): string[][] {
  const table = doc.GetTables()[0];
  assert(table);
  return table
    .GetTabLines()
    .map(
      /** Reads connected original cell nodes. @param row - Actual native row. @returns Displayed first paragraphs. */ (
        row,
      ) =>
        row
          .GetTabBoxes()
          .map(
            /** Reads a real converted text paragraph. @param box - Actual native cell. @returns Text. */ (
              box,
            ) => box.GetParagraphs()[0]?.GetText() ?? "",
          ),
    );
}

/** Accepts the mounted conversion dialog. @returns Completion. */
async function accept(): Promise<void> {
  await act(
    /** Settles original asynchronous dispatcher continuation. @returns Completion. */ async () => {
      const dialog = screen.getByRole("dialog", { name: "Convert Text to Table" });
      fireEvent.click(within(dialog).getByRole("button", { name: "OK" }));
    },
  );
}

it("converts the semicolon-delimited source selection from the Table menu and undoes it", /** Ports test_text_to_table using real menu and dialog. @returns Completion. */ async () => {
  const f = fixture(["A;B;C"]);
  try {
    const menuButton = screen.getByRole("menuitem", { name: "Table" });
    fireEvent.click(menuButton);
    const menu = document.getElementById(menuButton.getAttribute("aria-controls") ?? "");
    assert(menu);
    fireEvent.click(within(menu).getByRole("menuitem", { name: "Convert" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Text to Table…" }));
    fireEvent.click(screen.getByRole("radio", { name: "Semicolons" }));
    await accept();
    expect(cellText(f.doc)).toEqual([["A", "B", "C"]]);
    expect(f.doc.GetTables()[0]?.GetTabLines()[0]?.GetTabBoxes()[0]?.GetParagraphs()[0]).toBe(
      f.first,
    );
    act(
      /** Exercises source undo and redo with original paragraph ownership. @returns Nothing. */ () => {
        expect(f.shell.Undo()).toBe(true);
        expect(f.doc.GetTables()).toHaveLength(0);
        expect(f.first.GetText()).toBe("A;B;C");
        expect(f.shell.Redo()).toBe(true);
        expect(cellText(f.doc)).toEqual([["A", "B", "C"]]);
        expect(f.shell.Undo()).toBe(true);
        expect(f.first.GetText()).toBe("A;B;C");
      },
    );
  } finally {
    f.close();
  }
});

it("converts four ragged rows using Other and preserves repeated headers and the original text on Undo", /** Ports test_text_to_table_header with its four-row three-column assertions. @returns Completion. */ async () => {
  const lines = ["A:B:C", "1:2", "D:E:F", "last"];
  const f = fixture(lines);
  try {
    act(
      /** Opens the original converter in the native controller. @returns Nothing. */ () => {
        expect(f.view.Execute(Commands.convertTextToTable).status).toBe("executed");
      },
    );
    fireEvent.click(screen.getByRole("radio", { name: "Other:" }));
    fireEvent.change(screen.getByRole("textbox", { name: "Symbol" }), { target: { value: ":" } });
    fireEvent.click(screen.getByRole("checkbox", { name: /^Header$/u }));
    await accept();
    expect(cellText(f.doc)).toEqual([
      ["A", "B", "C"],
      ["1", "2", ""],
      ["D", "E", "F"],
      ["last", "", ""],
    ]);
    expect(f.doc.GetTables()[0]?.GetRowsToRepeat()).toBe(1);
    const metadata = { title: "Converted text" };
    const reopened = await readOdtDocument(await writeOdtDocument(f.doc, metadata), metadata);
    try {
      expect(cellText(reopened.document)).toEqual(cellText(f.doc));
      expect(reopened.document.GetTables()[0]?.GetRowsToRepeat()).toBe(1);
    } finally {
      reopened.document.Dispose();
    }
    act(
      /** Restores the source paragraphs and discards only filler cells. @returns Nothing. */ () => {
        expect(f.shell.Undo()).toBe(true);
      },
    );
    expect(f.doc.GetTables()).toHaveLength(0);
    expect(
      f.doc.paragraphs.map(
        /** Reads source paragraphs after undo. @param paragraph - Source owner. @returns Original text. */ (
          paragraph,
        ) => paragraph.GetText(),
      ),
    ).toEqual(lines);
  } finally {
    f.close();
  }
});

it("keeps unselected prefix and suffix and uses typed UNO properties", /** Verifies text-range boundaries and native direct dispatch. @returns Completion. */ async () => {
  const f = fixture(["pre A\tB post"], 4, 7);
  try {
    const mark = f.doc.GetIDocumentMarkAccess().MakeMark(f.first, 6, "selected bookmark");
    await act(
      /** Converts only the native selected range with typed argument items. @returns Completion. */ async () => {
        f.view.Execute(Commands.convertTextToTable, [
          new SfxStringItem(FN_PARAM_1, "\t"),
          new SfxBoolItem(FN_PARAM_3, true),
          new SfxInt16Item(FN_PARAM_4, 1),
          new SfxBoolItem(FN_PARAM_6, true),
        ]);
      },
    );
    expect(cellText(f.doc)).toEqual([["A", "B"]]);
    expect(
      f.doc.paragraphs.map(
        /** Reads body text outside the table. @param paragraph - Surviving paragraph. @returns Its text. */ (
          paragraph,
        ) => paragraph.GetText(),
      ),
    ).toEqual(["pre ", " post"]);
    expect(mark.GetMarkPos().GetNode().FindTableNode()).toBe(f.doc.GetTables()[0]?.GetTableNode());
    expect(f.doc.GetTables()[0]?.GetFormat().layoutSplit).toBe(false);
    act(
      /** Restores the original single paragraph and bookmark registration. @returns Nothing. */ () => {
        expect(f.shell.Undo()).toBe(true);
      },
    );
    expect(f.first.GetText()).toBe("pre A\tB post");
    const restored = f.doc.GetIDocumentMarkAccess().FindMark("selected bookmark");
    expect(restored?.GetMarkPos().GetNode()).toBe(f.first);
    expect(restored?.GetMarkPos().GetContentIndex()).toBe(6);
  } finally {
    f.close();
  }
});

it("uses captured one-line tab positions and reruns the same geometry on Redo", /** Checks the layout-width variant through the actual converted table formats. @returns Nothing. */ () => {
  const f = fixture(["Alpha\tBeta", "A\tB"]);
  try {
    act(
      /** Applies known device tab positions before replacing the text frames. @returns Nothing. */ () => {
        expect(f.shell.TextToTable({ mnInsMode: 0, mnRowsToRepeat: 0 }, "\v", [2400, 6000])).toBe(
          true,
        );
      },
    );
    const widths =
      /** Reads actual table widths after conversion or redo. @returns Original native widths. */ () =>
        f.doc
          .GetTables()[0]
          ?.GetTabLines()[0]
          ?.GetTabBoxes()
          .map(
            /** Reads the cell's independent native frame width. @param box - Actual cell. @returns Width. */ (
              box,
            ) => box.GetFrameFormat().GetFrameSize().GetWidth(),
          );
    expect(widths()).toEqual([2400, 3600]);
    expect(cellText(f.doc)).toEqual([
      ["Alpha", "Beta"],
      ["A", "B"],
    ]);
    act(
      /** Checks undo and redo without relying on the removed text layout cache. @returns Nothing. */ () => {
        expect(f.shell.Undo()).toBe(true);
        expect(f.shell.Redo()).toBe(true);
      },
    );
    expect(widths()).toEqual([2400, 3600]);
  } finally {
    f.close();
  }
});

it("converts leading tabs and trailing formatted text through the source direct dispatch", /** Reproduces the content shape and table count assertion of testTdf156348. @returns Completion. */ async () => {
  const f = fixture(["\tthe\ttext"], 1);
  try {
    await act(
      /** Applies ranged formatting and starts direct conversion of the entire paragraph. @returns Completion. */ async () => {
        f.view.Execute(Commands.bold);
        f.view.Execute(Commands.selectAll);
        f.view.Execute(Commands.convertTextToTable, [
          new SfxStringItem(FN_PARAM_1, "\t"),
          new SfxBoolItem(FN_PARAM_3, false),
          new SfxInt16Item(FN_PARAM_4, 0),
          new SfxBoolItem(FN_PARAM_6, false),
        ]);
      },
    );
    expect(f.doc.GetTables()).toHaveLength(1);
    expect(cellText(f.doc)).toEqual([["", "the", "text"]]);
    const last = f.doc.GetTables()[0]?.GetTabLines()[0]?.GetTabBoxes()[2]?.GetParagraphs()[0];
    assert(last);
    const items = last.GetCharacterItemsAt(1);
    try {
      expect((items.Get(RES_CHRATR_WEIGHT) as SvxWeightItem).GetBoolValue()).toBe(true);
    } finally {
      items.Dispose();
    }
  } finally {
    f.close();
  }
});

it("passes the live browser tab geometry from the dialog to the native table", /** Verifies the browser-to-dialog width contract with a deterministic device measurement. @returns Completion. */ async () => {
  const f = fixture(["One\tTwo", "A\tB"]);
  const descriptor = Object.getOwnPropertyDescriptor(Range.prototype, "getBoundingClientRect");
  try {
    const editor = document.querySelector("[data-writer-editing-host]");
    const paragraph = editor?.querySelector<HTMLElement>(
      `[data-writer-node-index="${f.first.GetIndex()}"]`,
    );
    assert(paragraph);
    paragraph.style.lineHeight = "20px";
    vi.spyOn(paragraph, "getBoundingClientRect").mockReturnValue(new DOMRect(10, 20, 400, 20));
    Object.defineProperty(Range.prototype, "getBoundingClientRect", {
      configurable: true,
      value: vi
        .fn()
        .mockReturnValueOnce(new DOMRect(10, 20, 200, 20))
        .mockReturnValueOnce(new DOMRect(80, 20, 50, 20)),
    });
    act(
      /** Opens the normal conversion dialog before publishing device geometry. @returns Nothing. */ () => {
        expect(f.view.Execute(Commands.convertTextToTable).status).toBe("executed");
      },
    );
    fireEvent.click(screen.getByRole("radio", { name: "Tabs" }));
    fireEvent.click(screen.getByRole("checkbox", { name: "Equal width for all columns" }));
    await accept();
    expect(
      f.doc
        .GetTables()[0]
        ?.GetTabLines()[0]
        ?.GetTabBoxes()
        .map(
          /** Reads native column widths from browser tab endpoints. @param box - Actual converted box. @returns Width. */ (
            box,
          ) => box.GetFrameFormat().GetFrameSize().GetWidth(),
        ),
    ).toEqual([1800, 4200]);
    expect(cellText(f.doc)).toEqual([
      ["One", "Two"],
      ["A", "B"],
    ]);
  } finally {
    if (descriptor) Object.defineProperty(Range.prototype, "getBoundingClientRect", descriptor);
    else Reflect.deleteProperty(Range.prototype, "getBoundingClientRect");
    vi.restoreAllMocks();
    f.close();
  }
});
