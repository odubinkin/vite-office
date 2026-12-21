/** @fileoverview Exercises the native Writer table number format command, selection and history. */
import { SvxColorItem } from "../../../editeng/source/items/textitem.color";
import { Color } from "../../../tools/inc/color";
import { RES_CHRATR_COLOR } from "../../inc/hintids";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { SvxAdjust } from "../../../editeng/inc/svxenum";
import { SvxAdjustItem } from "../../../editeng/source/items/paraitem.adjust";
import { SfxStringItem } from "../../../svl/source/items/stritem";
import { getWriterSlotId } from "../../sdi/swriter";
import { SwFormatVertOrient } from "../../inc/fmtornt";
import { VertOrientation } from "../../../offapi/com/sun/star/text/VertOrientation";
import { WriterOptionsDialog } from "./WriterOptionsDialog";
import {
  RES_BOXATR_FORMAT,
  RES_BOXATR_FORMULA,
  RES_BOXATR_VALUE,
  RES_PARATR_ADJUST,
  RES_VERT_ORIENT,
} from "../../inc/hintids";
import {
  SwTableBoxFormula,
  SwTableBoxNumFormat,
  SwTableBoxValue,
} from "../../source/core/attr/cellatr";
import { SwPosition } from "../../source/core/crsr/pam";
import { readOdtDocument } from "../../source/filter/xml/swxml";
import { writeOdtDocument } from "../../source/filter/xml/wrtxml";
import { WRITER_COMMAND_IDS as Commands } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { WriterWorkbench } from "./writer-view";

/** Inserts the table from the original browser dialog. @returns Mounted Writer session and original table. */
function insertTable() {
  const session = createWriterDocumentSession();
  const shell = session.view.GetWrtShell();
  const doc = shell.GetDoc();
  const mounted = render(<WriterWorkbench isActive view={session.view} />);
  expect(session.view.QueryState(Commands.tableNumberFormatDialog).enabled).toBe(false);
  act(
    /** Opens the source-owned table command. @returns Nothing. */ () => {
      session.view.Execute(Commands.insertTable);
    },
  );
  const insert = within(screen.getByRole("dialog", { name: "Insert Table" }));
  fireEvent.change(insert.getByLabelText("Name"), { target: { value: "Test3" } });
  fireEvent.change(insert.getByLabelText("Columns"), { target: { value: "2" } });
  fireEvent.change(insert.getByLabelText("Rows", { exact: true }), { target: { value: "2" } });
  fireEvent.click(insert.getByRole("button", { name: "Insert" }));
  const table = doc.GetTables()[0];
  assert(table);
  return { session, shell, doc, table, mounted };
}

it("ports opening the table Numbers dialog after inserting Test3", /** Replays the pinned Writer insertTableDialog.py command sequence. @returns Completion. */ async () => {
  const { session, doc, table, mounted } = insertTable();
  try {
    expect(table.GetName()).toBe("Test3");
    expect(table.GetTabLines()).toHaveLength(2);
    expect(table.GetTabLines()[0]?.GetTabBoxes()).toHaveLength(2);
    const undo = doc.GetUndoManager().GetUndoActionCount();
    act(
      /** Dispatches the original async table slot. @returns Nothing. */ () => {
        expect(session.view.Execute(Commands.tableNumberFormatDialog).status).toBe("executed");
      },
    );
    const dialog = within(screen.getByRole("dialog", { name: "Format Number" }));
    expect(dialog.getByRole("textbox", { name: "Format Code" })).toHaveValue("");
    expect(dialog.getByRole("combobox", { name: "Locale" })).toBeDisabled();
    await act(
      /** Accepts the unchanged default box state. @returns Completion. */ async () => {
        fireEvent.click(dialog.getByRole("button", { name: "OK" }));
      },
    );
    expect(screen.queryByRole("dialog", { name: "Format Number" })).toBeNull();
    expect(doc.GetUndoManager().GetUndoActionCount()).toBe(undo);
  } finally {
    mounted.unmount();
    session.Close();
  }
});

it("uses the Table menu number format on the selected row with one undo and ODT round trip", /** Formats two cells and verifies explicit cell items, display and persistence. @returns Completion. */ async () => {
  const { session, shell, doc, table, mounted } = insertTable();
  try {
    const [first, second] = table.GetTabLines()[0]?.GetTabBoxes() ?? [];
    const other = table.GetTabLines()[1]?.GetTabBoxes()[0];
    const a = first?.GetParagraphs()[0];
    const b = second?.GetParagraphs()[0];
    assert(first && second && other && a && b);
    a.SetText("1.5");
    b.SetText("2");
    const point = new SwPosition(a, 0);
    try {
      act(
        /** Puts the shell in native row selection mode. @returns Nothing. */ () => {
          shell.SetCursor(point);
          expect(shell.SelectTableRow()).toBe(true);
        },
      );
    } finally {
      point.Dispose();
    }
    doc.GetUndoManager().Clear();
    fireEvent.click(screen.getByRole("menuitem", { name: "Table" }));
    fireEvent.click(screen.getByRole("menuitem", { name: /Number Format/ }));
    const dialog = within(screen.getByRole("dialog", { name: "Format Number" }));
    fireEvent.change(dialog.getByRole("textbox", { name: "Format Code" }), {
      target: { value: "0.00" },
    });
    await act(
      /** Applies the standard two-decimal code to the selected row. @returns Completion. */ async () => {
        fireEvent.click(dialog.getByRole("button", { name: "OK" }));
      },
    );
    expect([a.GetText(), b.GetText()]).toEqual(["1.50", "2.00"]);
    expect(
      first.GetFrameFormat().GetAttrSet().GetItemIfSet(RES_BOXATR_FORMAT, false),
    ).toBeInstanceOf(SwTableBoxNumFormat);
    expect(second.GetFrameFormat().GetAttrSet().GetItemIfSet(RES_BOXATR_VALUE, false)).toEqual(
      new SwTableBoxValue(2),
    );
    expect(
      other.GetFrameFormat().GetAttrSet().GetItemIfSet(RES_BOXATR_FORMAT, false),
    ).toBeUndefined();
    expect(doc.GetUndoManager().GetUndoActionCount()).toBe(1);
    act(
      /** Restores the complete row in one command. @returns Nothing. */ () => {
        expect(shell.Undo()).toBe(true);
      },
    );
    expect([a.GetText(), b.GetText()]).toEqual(["1.5", "2"]);
    expect(
      first.GetFrameFormat().GetAttrSet().GetItemIfSet(RES_BOXATR_FORMAT, false),
    ).toBeUndefined();
    act(
      /** Reapplies the format to the same original boxes. @returns Nothing. */ () => {
        expect(shell.Redo()).toBe(true);
      },
    );
    expect([a.GetText(), b.GetText()]).toEqual(["1.50", "2.00"]);
    const metadata = { title: "Number format" };
    const reopened = await readOdtDocument(await writeOdtDocument(doc, metadata), metadata);
    try {
      const reopenedCell = reopened.document.GetTables()[0]?.GetTabLines()[0]?.GetTabBoxes()[0];
      expect(reopenedCell?.GetParagraphs()[0]?.GetText()).toBe("1.50");
      expect(
        reopenedCell?.GetFrameFormat().GetAttrSet().GetItemIfSet(RES_BOXATR_VALUE, false),
      ).toEqual(new SwTableBoxValue(1.5));
    } finally {
      reopened.document.Dispose();
    }
  } finally {
    mounted.unmount();
    session.Close();
  }
});

it("retains the native redo behavior for format-only changes to a formula cell", /** Verifies that reapplying a number-format-only set resets the other numeric items. @returns Completion. */ async () => {
  const { session, shell, doc, table, mounted } = insertTable();
  try {
    const cell = table.GetTabLines()[0]?.GetTabBoxes()[0];
    assert(cell);
    cell.ClaimFrameFormat().SetFormatAttr(new SwTableBoxFormula("1+1"));
    doc.getIDocumentFieldsAccess().UpdateTableFields(table);
    doc.GetUndoManager().Clear();
    act(
      /** Invokes Format Number at the formula cell. @returns Nothing. */ () => {
        expect(session.view.Execute(Commands.tableNumberFormatDialog).status).toBe("executed");
      },
    );
    const dialog = within(screen.getByRole("dialog", { name: "Format Number" }));
    fireEvent.change(dialog.getByRole("textbox", { name: "Format Code" }), {
      target: { value: "0.00" },
    });
    await act(
      /** Changes only the number format. @returns Completion. */ async () => {
        fireEvent.click(dialog.getByRole("button", { name: "OK" }));
      },
    );
    expect(
      cell.GetFrameFormat().GetAttrSet().GetItemIfSet(RES_BOXATR_FORMULA, false),
    ).toBeInstanceOf(SwTableBoxFormula);
    act(
      /** Replays the original number-format history. @returns Nothing. */ () => {
        expect(shell.Undo()).toBe(true);
        expect(shell.Redo()).toBe(true);
      },
    );
    expect(
      cell.GetFrameFormat().GetAttrSet().GetItemIfSet(RES_BOXATR_FORMULA, false),
    ).toBeUndefined();
    expect(cell.GetParagraphs()[0]?.GetText()).toBe("2.00");
  } finally {
    mounted.unmount();
    session.Close();
  }
});

it("applies a preset from the table toolbar and a typed native format item", /** Uses the original Writer command surfaces and locale-aware formatter. @returns Nothing. */ () => {
  const { session, shell, table, mounted } = insertTable();
  try {
    const cell = table.GetTabLines()[0]?.GetTabBoxes()[0];
    const node = cell?.GetParagraphs()[0];
    assert(cell && node);
    node.SetText("1234.5");
    const button = screen.getByRole("button", { name: /Number Format: Decimal/ });
    fireEvent.click(button);
    expect(node.GetText()).toBe("1,234.50");
    act(
      /** Sends the original NumberFormat string slot item. @returns Nothing. */ () => {
        expect(
          session.view.Execute(Commands.numberFormat, [
            new SfxStringItem(getWriterSlotId(Commands.numberFormat), '0.0" kg"'),
          ]),
        ).toMatchObject({ status: "executed", value: true });
      },
    );
    expect(node.GetText()).toBe("1234.5 kg");
    expect(shell.GetDoc().GetUndoManager().GetUndoAction()?.GetComment()).toBe("Number Format");
  } finally {
    mounted.unmount();
    session.Close();
  }
});

it("uses the Table options and menu state when recognizing the last edited cell", /** Checks draft application, deferred input conversion and optional table alignment. @returns Nothing. */ () => {
  const { session, shell, doc, table, mounted } = insertTable();
  const config = doc.GetTableConfig();
  const recognition = config.IsInsTableFormatNum();
  const alignment = config.IsInsTableAlignNum();
  const formatRecognition = config.IsInsTableChangeNumFormat();
  config.SetInsTableFormatNum(false);
  config.SetInsTableAlignNum(false);
  const options = render(
    <WriterOptionsDialog
      view={session.view}
      onClose={
        /** Keeps the component mounted until explicit test cleanup. @returns Nothing. */ () => {}
      }
      onApply={/** Leaves unrelated metric settings unchanged. @returns Nothing. */ () => {}}
    />,
  );
  try {
    expect(session.view.QueryState(Commands.tableNumberRecognition).checked).toBe(false);
    fireEvent.click(screen.getByRole("treeitem", { name: "Table" }));
    const panel = within(screen.getByRole("region", { name: "Writer Table options" }));
    const number = panel.getByRole("checkbox", { name: "Number recognition" });
    const align = panel.getByRole("checkbox", { name: "Alignment" });
    expect(align).toBeDisabled();
    fireEvent.click(number);
    expect(align).toBeEnabled();
    fireEvent.click(align);
    expect(config.IsInsTableFormatNum()).toBe(false);
    fireEvent.click(screen.getByRole("button", { name: "Apply" }));
    expect(session.view.QueryState(Commands.tableNumberRecognition).checked).toBe(true);
    expect(config.IsInsTableAlignNum()).toBe(true);
    options.unmount();

    const cell = table.GetTabLines()[0]?.GetTabBoxes()[0];
    const node = cell?.GetParagraphs()[0];
    assert(cell && node);
    node.SetAttr(new SvxAdjustItem(SvxAdjust.Left, RES_PARATR_ADJUST));
    cell.ClaimFrameFormat().SetFormatAttr(new SwFormatVertOrient(0, VertOrientation.TOP));
    doc.GetUndoManager().Clear();
    act(
      /** Keeps the unprocessed spelling until the cursor leaves its cell. @returns Nothing. */ () => {
        expect(shell.Insert("007")).toBe(true);
      },
    );
    expect(node.GetText()).toBe("007");
    expect(
      cell.GetFrameFormat().GetAttrSet().GetItemIfSet(RES_BOXATR_VALUE, false),
    ).toBeUndefined();
    act(
      /** Moves the native cursor to the next cell. @returns Nothing. */ () => {
        expect(shell.GoNextCell()).toBe(true);
      },
    );
    expect(node.GetText()).toBe("7");
    expect(node.GetParagraphAlignment()).toBe("right");
    const orientation = cell.GetFrameFormat().GetAttrSet().GetItemIfSet(RES_VERT_ORIENT, false);
    assert(orientation instanceof SwFormatVertOrient);
    expect(orientation.GetVertOrient()).toBe(VertOrientation.BOTTOM);
    act(
      /** Undoes the cell-format update independently of typing. @returns Nothing. */ () => {
        expect(shell.Undo()).toBe(true);
      },
    );
    expect(node.GetText()).toBe("007");
    expect(
      cell.GetFrameFormat().GetAttrSet().GetItemIfSet(RES_BOXATR_VALUE, false),
    ).toBeUndefined();
  } finally {
    options.unmount();
    config.SetInsTableFormatNum(recognition);
    config.SetInsTableChangeNumFormat(formatRecognition);
    config.SetInsTableAlignNum(alignment);
    mounted.unmount();
    session.Close();
  }
});

it("preserves the original recognition-off redo of a typed number", /** Verifies the native automatic history's detected format path. @returns Nothing. */ () => {
  const { session, shell, doc, table, mounted } = insertTable();
  const config = doc.GetTableConfig();
  const recognition = config.IsInsTableFormatNum();
  try {
    config.SetInsTableFormatNum(false);
    const cell = table.GetTabLines()[0]?.GetTabBoxes()[0];
    const node = cell?.GetParagraphs()[0];
    assert(cell && node);
    doc.GetUndoManager().Clear();
    act(
      /** Leaves an edited cell with automatic recognition switched off. @returns Nothing. */ () => {
        expect(shell.Insert("009")).toBe(true);
        expect(shell.GoNextCell()).toBe(true);
      },
    );
    expect(node.GetText()).toBe("009");
    expect(
      cell.GetFrameFormat().GetAttrSet().GetItemIfSet(RES_BOXATR_VALUE, false),
    ).toBeUndefined();
    expect(doc.GetUndoManager().GetUndoAction()?.GetComment()).toBe("Automatic Number Format");
    act(
      /** Replays the numeric history recorded on leaving the cell. @returns Nothing. */ () => {
        expect(shell.Undo()).toBe(true);
        expect(shell.Redo()).toBe(true);
      },
    );
    expect(node.GetText()).toBe("9");
    expect(cell.GetFrameFormat().GetAttrSet().GetItemIfSet(RES_BOXATR_VALUE, false)).toEqual(
      new SwTableBoxValue(9),
    );
  } finally {
    config.SetInsTableFormatNum(recognition);
    mounted.unmount();
    session.Close();
  }
});

it.each([undefined, 0x123456])(
  "Tab carries the user color %s through a negative number format",
  /** Exercises native table input, formatter and append history. @param rgb - Optional explicit foreground. @returns Nothing. */ (
    rgb,
  ) => {
    const { session, shell, table, mounted } = insertTable();
    try {
      const box = table.GetTabLines()[1]?.GetTabBoxes()[1],
        node = box?.GetParagraphs()[0];
      assert(box && node);
      act(
        /** Formats the final cell with a red negative section. @returns Nothing. */ () => {
          node.SetText("-42");
          if (rgb !== undefined) node.SetAttr(new SvxColorItem(new Color(rgb), RES_CHRATR_COLOR));
          shell.FocusNode(node);
          session.view.Execute(Commands.numberFormat, [
            new SfxStringItem(getWriterSlotId(Commands.numberFormat), "0.00;[RED]-0.00"),
          ]);
        },
      );
      expect(node.GetText()).toBe("-42.00");
      const formatterColor = box.GetSaveNumFormatColor();
      assert(formatterColor);
      const displayed = node.GetpSwAttrSet()?.GetItemIfSet(RES_CHRATR_COLOR, false);
      assert(displayed instanceof SvxColorItem);
      expect(displayed.GetValue().equals(formatterColor)).toBe(true);
      fireEvent.keyDown(screen.getByLabelText("Row 2 column 2 paragraph 1"), { key: "Tab" });
      const fresh = table.GetTabLines()[2]?.GetTabBoxes()[1]?.GetParagraphs()[0];
      assert(fresh);
      const color = fresh.GetpSwAttrSet()?.GetItemIfSet(RES_CHRATR_COLOR, false);
      expect(color instanceof SvxColorItem ? color.GetValue().toUInt32() : undefined).toBe(rgb);
      expect(node.GetpSwAttrSet()?.GetItemIfSet(RES_CHRATR_COLOR, false)).toBe(displayed);
    } finally {
      mounted.unmount();
      session.Close();
    }
  },
);
