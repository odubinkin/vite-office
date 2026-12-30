/** @fileoverview Writer table background command and dialog acceptance over native frame brushes. */
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { SvxBrushItem } from "../../../editeng/source/items/frmitems.brush";
import { RES_BACKGROUND } from "../../inc/hintids";
import { SwInsertTableFlags } from "../../inc/itabenum";
import { SwPosition } from "../../source/core/crsr/pam";
import type { SwFrameFormat } from "../../source/core/layout/atrfrm";
import { WRITER_COMMAND_IDS as commands } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { WriterWorkbench } from "./writer-view";

/** Reads the original background brush from a model-owned frame format. @param format - Native table, row or cell frame format. @returns Opaque RGB, or undefined for transparent. */
function background(format: SwFrameFormat): number | undefined {
  const item = format.GetAttrSet().Get(RES_BACKGROUND);
  assert(item instanceof SvxBrushItem);
  return item.GetColor().IsTransparent() ? undefined : item.GetColor().toUInt32();
}

/** Creates the dialog at the original pinned fifth tab. @param view - Live Writer session. @returns Open Table Properties dialog. */
function openBackground(view: ReturnType<typeof createWriterDocumentSession>["view"]): HTMLElement {
  act(
    /** Opens native Table Properties before tab selection. @returns Nothing. */
    () => {
      view.Execute(commands.tableDialog);
    },
  );
  const dialog = screen.getByRole("dialog", { name: "Table Properties" });
  fireEvent.click(within(dialog).getByRole("tab", { name: "Background" }));
  return dialog;
}

it("shows tdf128593's yellow cell brush and changes each background scope independently", /** Ports the original numeric command and RGB field assertions and exercises atomic undo. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  shell.InsertTable({ mnInsMode: SwInsertTableFlags.All, mnRowsToRepeat: 1 }, 2, 2);
  const table = shell.IsCursorInTable()?.GetTable();
  assert(table);
  const [row, otherRow] = table.GetTabLines();
  assert(row && otherRow);
  const [cell, otherCell] = row.GetTabBoxes();
  assert(cell && otherCell);
  const workbench = render(<WriterWorkbench isActive view={view} />);
  try {
    act(
      /** Applies the original UNO parameter and palette slot. @returns Nothing. */
      () => {
        expect(
          view.Execute(commands.tableCellBackgroundColor, {
            TableCellBackgroundColor: 16776960,
          }).status,
        ).toBe("executed");
      },
    );
    expect(background(cell.GetFrameFormat())).toBe(0xffff00);
    const dialog = openBackground(view);
    const controls = within(dialog);
    expect(controls.getByRole("spinbutton", { name: "Red" })).toHaveValue(255);
    expect(controls.getByRole("spinbutton", { name: "Green" })).toHaveValue(255);
    expect(controls.getByRole("spinbutton", { name: "Blue" })).toHaveValue(0);

    const destination = controls.getByRole("combobox", { name: "Background destination" });
    fireEvent.change(destination, { target: { value: "1" } });
    fireEvent.click(controls.getByRole("button", { name: "Color" }));
    fireEvent.change(controls.getByLabelText("Background color"), { target: { value: "#f1aa95" } });
    fireEvent.change(destination, { target: { value: "2" } });
    fireEvent.click(controls.getByRole("button", { name: "Color" }));
    fireEvent.change(controls.getByLabelText("Background color"), { target: { value: "#b5ceef" } });
    expect(background(row.GetFrameFormat())).toBeUndefined();
    expect(background(table.GetFrameFormat())).toBeUndefined();
    fireEvent.click(controls.getByRole("button", { name: "OK" }));

    expect(background(row.GetFrameFormat())).toBe(0xf1aa95);
    expect(background(table.GetFrameFormat())).toBe(0xb5ceef);
    expect(background(otherRow.GetFrameFormat())).toBeUndefined();
    expect(background(otherCell.GetFrameFormat())).toBeUndefined();
    expect(background(cell.GetFrameFormat())).toBe(0xffff00);
    act(
      /** Replays the dialog in one native undo and redo group. @returns Nothing. */
      () => {
        expect(shell.Undo()).toBe(true);
        expect(background(row.GetFrameFormat())).toBeUndefined();
        expect(background(table.GetFrameFormat())).toBeUndefined();
        expect(background(cell.GetFrameFormat())).toBe(0xffff00);
        expect(shell.Redo()).toBe(true);
      },
    );
    expect(background(row.GetFrameFormat())).toBe(0xf1aa95);
    expect(background(table.GetFrameFormat())).toBe(0xb5ceef);

    const reopened = within(openBackground(view));
    expect(reopened.getByRole("combobox", { name: "Background destination" })).toHaveValue("2");
    fireEvent.click(reopened.getByRole("button", { name: "None" }));
    fireEvent.click(reopened.getByRole("button", { name: "Cancel" }));
    expect(background(table.GetFrameFormat())).toBe(0xb5ceef);
  } finally {
    view.GetModule().GetUsrPref(false).SetTableDest(0);
    workbench.unmount();
    session.Close();
  }
});

it("applies, reapplies, and clears the cell color through the contextual toolbar", /** Covers the split control, native history and writable-table admission. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  shell.InsertTable({ mnInsMode: SwInsertTableFlags.All, mnRowsToRepeat: 1 }, 1, 2);
  const table = shell.IsCursorInTable()?.GetTable();
  const [first, second] = table?.GetTabLines()[0]?.GetTabBoxes() ?? [];
  const secondText = second?.GetParagraphs()[0];
  assert(first && second && secondText);
  const position = new SwPosition(secondText);
  const workbench = render(<WriterWorkbench isActive view={view} />);
  try {
    const label = "Table Cell Background Color";
    fireEvent.click(screen.getByLabelText(label + " palette"));
    const swatch = screen.getAllByRole("button", {
      name: /^Table Cell Background Color #[0-9a-f]{6}$/iu,
    })[0];
    assert(swatch);
    fireEvent.click(swatch);
    const applied = background(first.GetFrameFormat());
    expect(applied).toBeDefined();
    expect(background(second.GetFrameFormat())).toBeUndefined();

    act(
      /** Moves the actual shell cursor to the adjacent cell. @returns Nothing. */ () =>
        shell.SetCursor(position),
    );
    fireEvent.click(screen.getByRole("button", { name: label }));
    expect(background(second.GetFrameFormat())).toBe(applied);
    fireEvent.click(screen.getByLabelText(label + " palette"));
    fireEvent.click(screen.getByRole("button", { name: "None" }));
    expect(background(second.GetFrameFormat())).toBeUndefined();
    expect(background(first.GetFrameFormat())).toBe(applied);
  } finally {
    position.Dispose();
    workbench.unmount();
    session.Close();
  }
});

it("resets the table background without clearing pending border changes", /** Checks the active destination and the independent border draft. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  view.GetWrtShell().InsertTable({ mnInsMode: SwInsertTableFlags.All, mnRowsToRepeat: 1 }, 2, 2);
  const mounted = render(<WriterWorkbench isActive view={view} />);
  try {
    const controls = within(openBackground(view));
    const borders = controls.getByRole("tab", { name: "Borders" });
    fireEvent.click(borders);
    const adjacent = controls.getByRole("checkbox", {
      name: "Merge adjacent line styles",
    }) as HTMLInputElement;
    const initial = adjacent.checked;
    fireEvent.click(adjacent);
    expect(adjacent.checked).toBe(!initial);
    fireEvent.click(controls.getByRole("tab", { name: "Background" }));
    const destination = controls.getByRole("combobox", { name: "Background destination" });
    fireEvent.change(destination, { target: { value: "1" } });
    fireEvent.click(controls.getByRole("button", { name: "Color" }));
    expect(controls.getByRole("button", { name: "Color" })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(controls.getByRole("button", { name: "Reset" }));
    expect(destination).toHaveValue("1");
    expect(controls.getByRole("button", { name: "None" })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(borders);
    expect(controls.getByRole("checkbox", { name: "Merge adjacent line styles" })).toHaveProperty(
      "checked",
      !initial,
    );
  } finally {
    mounted.unmount();
    session.Close();
  }
});
