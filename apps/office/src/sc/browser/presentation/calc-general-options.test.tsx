/** @fileoverview Calc General input preferences across modal drafts, profiles and the live worksheet. */
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, it } from "vitest";
import { ScAddress } from "../../inc/address";
import { ScDirection, ScInputMode, UpdateRefMode } from "../../inc/global";
import { ScRefUpdate } from "../../source/core/tool/refupdat";
import { SfxUInt16Item } from "../../../svl/source/items/intitem";
import { SfxBoolItem } from "../../../svl/source/items/cenumitm";
import { ScInputCfg } from "../../source/core/tool/inputopt";
import { ScTpLayoutOptions } from "../../source/ui/optdlg/tplayout";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

const prefix = "org.openoffice.Office.Calc/Input/";
const names = [
  "MoveSelectionDirection",
  "MoveSelection",
  "SwitchToEditMode",
  "ExpandReference",
  "HighlightSelection",
  "LegacyCellSelection",
];
const move = "Press Enter to move selection";
const direction = "Direction to move selection";
const enterEdit = "Press Enter to switch to edit mode";
const expand = "Expand references when new columns/rows are inserted";
const highlight = "Highlight selection in column/row headers";
const legacy = "Position cell reference with selection";

let session: ReturnType<typeof createCalcSession> | undefined;
beforeEach(
  /** Clears the represented profile keys before an isolated test. @returns Nothing. */ () => {
    for (const name of names) localStorage.removeItem(prefix + name);
  },
);
afterEach(
  /** Releases the workbook and any saved test preferences. @returns Nothing. */ () => {
    cleanup();
    session?.Close();
    session = undefined;
    for (const name of names) localStorage.removeItem(prefix + name);
  },
);

/** Mounts the actual Calc workbench with its browser profile. @returns Controller. */
function mount() {
  session = createCalcSession();
  render(<CalcWorkbench {...session} />);
  return session.controller;
}

/** Opens the represented General page through the native Options command. @returns Live dialog queries. */
function general() {
  fireEvent.click(screen.getByRole("menuitem", { name: "Tools" }));
  fireEvent.click(screen.getByRole("menuitem", { name: /^Options/ }));
  const dialog = within(screen.getByRole("dialog", { name: "Options" }));
  fireEvent.click(dialog.getByRole("treeitem", { name: "General" }));
  return dialog;
}

/** Resolves an open options request through the actual modal button. @param button - Native button label. @returns Completion. */
async function respond(button: "OK" | "Cancel"): Promise<void> {
  await act(
    /** Waits for the options workflow to handle the response. @returns Completion. */ async () => {
      fireEvent.click(screen.getByRole("button", { name: button }));
    },
  );
}

it("emits the original typed input items in page order and restores the source draft", /** Checks the typed General module exchange without a second UI model. @returns Nothing. */ () => {
  const page = new ScTpLayoutOptions(new ScInputCfg().GetOptions());
  page.SetBool("MoveSelection", false);
  page.SetMoveDir(ScDirection.DIR_LEFT);
  page.SetBool("SwitchToEditMode", true);
  const items = page.FillItemSet();
  expect(
    items.map(
      /** Reads native identities. @param item - Original item. @returns Slot identifier. */ (
        item,
      ) => item.Which(),
    ),
  ).toEqual([26073, 26074, 26075]);
  expect((items[0] as SfxBoolItem).GetValue()).toBe(false);
  expect((items[1] as SfxUInt16Item).GetValue()).toBe(ScDirection.DIR_LEFT);
  page.Reset();
  expect(page.FillItemSet()).toEqual([]);
  expect(page.GetMoveDir()).toBe(ScDirection.DIR_BOTTOM);
});

it("applies only accepted General changes and reloads the application profile in a fresh session", /** Verifies disablement, Reset, Cancel, OK and independence from document modified state. @returns Completion. */ async () => {
  const c = mount();
  let dialog = general();
  const moveBox = dialog.getByRole("checkbox", { name: move });
  const select = dialog.getByRole("combobox", { name: direction });
  expect(moveBox).toBeChecked();
  expect(select).toHaveDisplayValue("Down");
  fireEvent.change(select, { target: { value: ScDirection.DIR_RIGHT } });
  fireEvent.click(moveBox);
  expect(select).toBeDisabled();
  fireEvent.click(dialog.getByRole("button", { name: "Reset" }));
  expect(moveBox).toBeChecked();
  expect(select).toBeEnabled();
  expect(select).toHaveDisplayValue("Down");
  fireEvent.change(select, { target: { value: ScDirection.DIR_LEFT } });
  await respond("Cancel");
  expect(c.scModule.GetInputOptions().GetMoveDir()).toBe(ScDirection.DIR_BOTTOM);
  expect(localStorage.getItem(prefix + "MoveSelectionDirection")).toBeNull();

  dialog = general();
  fireEvent.click(dialog.getByRole("checkbox", { name: expand }));
  fireEvent.change(dialog.getByRole("combobox", { name: direction }), {
    target: { value: ScDirection.DIR_LEFT },
  });
  await respond("OK");
  expect(c.shell.IsModified()).toBe(false);
  expect(c.shell.GetDocument().IsExpandRefs()).toBe(true);
  const doc = c.shell.GetDocument();
  expect(
    ScRefUpdate.Update(doc, UpdateRefMode.URM_INSDEL, 3, 0, 0, 7, 9, 0, 2, 0, 0, 1, 0, 0, 2, 0, 0),
  ).toEqual([1, 1, 0, 0, 4, 0, 0]);
  cleanup();
  session?.Close();
  const next = mount();
  expect(next.scModule.GetInputOptions().GetMoveDir()).toBe(ScDirection.DIR_LEFT);
  expect(next.shell.GetDocument().IsExpandRefs()).toBe(true);
  expect(general().getByRole("checkbox", { name: expand })).toBeChecked();
});

it("applies native keyboard movement and idle Enter edit mode from the General page", /** Checks reverse movement, no movement after committing edits and idle Enter entering the cell. @returns Completion. */ async () => {
  const c = mount();
  let dialog = general();
  fireEvent.change(dialog.getByRole("combobox", { name: direction }), {
    target: { value: ScDirection.DIR_RIGHT },
  });
  await respond("OK");
  const grid = screen.getByRole("grid");
  fireEvent.keyDown(grid, { key: "Enter" });
  expect(c.Address()).toBe("B1");
  fireEvent.keyDown(grid, { key: "Enter", shiftKey: true });
  expect(c.Address()).toBe("A1");
  dialog = general();
  fireEvent.click(dialog.getByRole("checkbox", { name: move }));
  fireEvent.click(dialog.getByRole("checkbox", { name: enterEdit }));
  await respond("OK");
  fireEvent.keyDown(grid, { key: "Enter" });
  expect(c.mode).toBe(ScInputMode.SC_INPUT_TABLE);
  const input = screen.getByRole("textbox", { name: "Edit cell A1" });
  fireEvent.change(input, { target: { value: "4" } });
  fireEvent.keyDown(input, { key: "Enter" });
  expect(c.shell.GetDocument().GetValue(new ScAddress(0, 0, 0))).toBe(4);
  expect(c.Address()).toBe("A1");
  expect(c.mode).toBe(ScInputMode.SC_INPUT_NONE);
});

it("applies the source header highlights and legacy Ctrl+Shift selection positioning", /** Checks real grid header state and orthogonal data jumps from distinct native selection positions. @returns Completion. */ async () => {
  const c = mount();
  const doc = c.shell.GetDocument();
  const grid = screen.getByRole("grid");
  act(
    /** Places separate data endpoints at the cursor and block rows. @returns Nothing. */ () => {
      doc.SetValue(new ScAddress(3, 1, 0), 1);
      doc.SetValue(new ScAddress(4, 2, 0), 1);
      c.Select(1, 1);
    },
  );
  fireEvent.keyDown(grid, { key: "ArrowDown", shiftKey: true });
  fireEvent.keyDown(grid, { key: "ArrowRight", ctrlKey: true, shiftKey: true });
  expect(c.viewData.GetMarkData().GetMarkArea().aEnd.Col()).toBe(3);
  expect(screen.getByRole("columnheader", { name: "Column D" })).toHaveAttribute(
    "data-highlighted",
    "true",
  );
  expect(screen.getByRole("rowheader", { name: "Row 3" })).toHaveAttribute(
    "data-highlighted",
    "true",
  );

  const dialog = general();
  fireEvent.click(dialog.getByRole("checkbox", { name: legacy }));
  fireEvent.click(dialog.getByRole("checkbox", { name: highlight }));
  await respond("OK");
  act(
    /** Restores the initial cursor before growing the new block. @returns Nothing. */ () => {
      c.Select(1, 1);
    },
  );
  fireEvent.keyDown(grid, { key: "ArrowDown", shiftKey: true });
  fireEvent.keyDown(grid, { key: "ArrowRight", ctrlKey: true, shiftKey: true });
  expect(c.viewData.GetMarkData().GetMarkArea().aEnd.Col()).toBe(4);
  expect(screen.getByRole("columnheader", { name: "Column E" })).not.toHaveAttribute(
    "data-highlighted",
  );
});

it("moves Enter in every source direction and keeps the explicit API direction", /** Exercises each native ordinal through the accepted module item and the live grid. @returns Nothing. */ () => {
  const c = mount();
  const grid = screen.getByRole("grid");
  const doc = c.shell.GetDocument();
  for (const [dir, expected] of [
    [ScDirection.DIR_BOTTOM, "C4"],
    [ScDirection.DIR_RIGHT, "D3"],
    [ScDirection.DIR_TOP, "C2"],
    [ScDirection.DIR_LEFT, "B3"],
  ] as const) {
    act(
      /** Loads one source typed direction and centers the cursor. @returns Nothing. */ () => {
        c.scModule.ModifyInputOptions(doc, [new SfxUInt16Item(26074, dir)]);
        c.Select(2, 2);
      },
    );
    fireEvent.keyDown(grid, { key: "Enter" });
    expect(c.Address()).toBe(expected);
  }
  act(
    /** Drives the original API branch independently of the configured left direction. @returns Nothing. */ () => {
      c.Select(2, 2);
      c.TraverseCursor(false, false, true);
    },
  );
  expect(c.Address()).toBe("C4");
});
