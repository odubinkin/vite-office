/** @fileoverview Mounted ScPosWnd range picker over the live Calc workbook and Sfx bindings. */
import { readFileSync } from "node:fs";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { createDocument } from "../../../sfx2/source/doc/objsh";
import { unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange } from "../../inc/address";
import { ScDBData } from "../../source/core/tool/dbdata";
import { RangeDataType, InsertRangeNames } from "../../source/core/tool/rangenam";
import { readOdsDocument } from "../../source/filter/xml/xmlwrap";
import { createCalcSession } from "../composition/calc-module";
import type { CalcViewController } from "../controller/calc-view-controller";
import { CalcWorkbench } from "./calc-workbench";

let session: ReturnType<typeof createCalcSession> | undefined;
afterEach(
  /** Releases any attached dialog and workbook after each UI case. @returns Nothing. */ () => {
    cleanup();
    session?.Close();
    session = undefined;
  },
);

/** Mounts a production session, optionally over a native ODS fixture. @param fixture - Pinned document bytes. @returns Controller. */
async function mount(fixture?: Uint8Array): Promise<CalcViewController> {
  session = createCalcSession();
  const { controller } = session;
  if (fixture) {
    const doc = await readOdsDocument(fixture);
    controller.shell.ReplaceDocument(
      doc,
      createDocument({ id: crypto.randomUUID(), suiteId: "calc", title: "tdf145077" }),
      { kind: "untitled", name: "tdf145077" },
    );
  }
  render(<CalcWorkbench {...session} />);
  return controller;
}

/** Opens the current source choices. @returns Popup menu. */
function openNames(): HTMLElement {
  fireEvent.click(screen.getByRole("button", { name: "Named ranges" }));
  return screen.getByRole("menu", { name: "Named ranges" });
}

/** Enters a value through the position box. @param value - Typed navigation text. @returns Field. */
function enter(value: string): HTMLElement {
  const field = screen.getByRole("textbox", { name: "Name Box" });
  fireEvent.change(field, { target: { value } });
  fireEvent.keyDown(field, { key: "Enter" });
  return field;
}

/** Verifies the real mark produced by position-box navigation. @param controller - Active worksheet. @param expected - Native bounds. @returns Nothing. */
function checkRange(controller: CalcViewController, expected: ScRange): void {
  const range = new ScRange();
  controller.viewData.GetSimpleArea(range);
  expect(range.equals(expected)).toBe(true);
}

it("ports tdf145077 by picking absolute, relative, and mixed names from the native fixture", /** Opens the pinned workbook and drives the actual named range dropdown. @returns Completion. */ async () => {
  const controller = await mount(
    Uint8Array.from(
      readFileSync("../../vendor/libreoffice-reference/sc/qa/uitest/data/tdf145077.ods"),
    ),
  );
  for (const [choice, range] of [
    ["Players (Team1)", new ScRange(3, 0, 0, 17, 0, 0)],
    ["Points (Team1)", new ScRange(3, 9, 0, 17, 9, 0)],
    ["Winners (Team1)", new ScRange(1, 1, 0, 1, 8, 0)],
  ] as const) {
    enter("B10");
    checkRange(controller, new ScRange(1, 9, 0, 1, 9, 0));
    fireEvent.click(within(openNames()).getByRole("menuitem", { name: choice }));
    checkRange(controller, range);
    expect(screen.getByRole("grid")).toHaveFocus();
  }
});

it("lists reference-only choices in native order and preserves global, local, and database precedence", /** Exercises real name lists, name shadowing and the database collection. @returns Completion. */ async () => {
  const controller = await mount();
  const doc = controller.shell.GetDocument();
  act(
    /** Installs actual source collections and the noncurrent sheet. @returns Nothing. */ () => {
      doc.InsertTab(1, unicode("Second (Year)"));
      InsertRangeNames(
        doc,
        [
          { name: "Zulu", scope: -1, pos: new ScAddress(), symbol: "$Sheet1.$A$3:$B$4" },
          { name: "Zulu", scope: 0, pos: new ScAddress(), symbol: "$Sheet1.$D$4:$E$5" },
          {
            name: "Alpha",
            scope: 1,
            pos: new ScAddress(0, 0, 1),
            symbol: "$'Second (Year)'.$B$2:$C$3",
          },
          { name: "FormulaOnly", scope: -1, pos: new ScAddress(), symbol: "1+2" },
        ].map(
          /** Gives each definition the native regular-name kind. @param entry - Actual name and scope data. @returns Range definition. */ (
            entry,
          ) => ({ ...entry, type: RangeDataType.Name }),
        ),
        doc.GetGrammar(),
      );
      const databases = doc.GetDBCollection().getNamedDBs();
      databases.insert(new ScDBData("Customers", new ScRange(1, 3, 0, 3, 5, 0)));
      databases.insert(new ScDBData("Zulu", new ScRange(1, 3, 0, 3, 5, 0)));
      controller.SyncSheetView();
    },
  );
  const menu = openNames();
  expect(
    within(menu)
      .getAllByRole("menuitem")
      .map(
        /** Reads source menu captions in DOM order. @param option - Popup item. @returns Display label. */ (
          option,
        ) => option.textContent,
      ),
  ).toEqual(["Manage Names...", "Alpha (Second (Year))", "Zulu", "Zulu (Sheet1)"]);
  expect(menu.querySelector('[aria-hidden="true"]')).toBeInTheDocument();
  fireEvent.click(within(menu).getByRole("menuitem", { name: "Zulu" }));
  checkRange(controller, new ScRange(0, 2, 0, 1, 3, 0));
  fireEvent.click(within(openNames()).getByRole("menuitem", { name: "Zulu (Sheet1)" }));
  checkRange(controller, new ScRange(3, 3, 0, 4, 4, 0));
  fireEvent.click(within(openNames()).getByRole("menuitem", { name: "Alpha (Second (Year))" }));
  checkRange(controller, new ScRange(1, 1, 1, 2, 2, 1));
  enter("Customers");
  checkRange(controller, new ScRange(1, 3, 0, 3, 5, 0));
  const existing = doc.GetRangeName()?.findByUpperName("FORMULAONLY");
  expect(existing).toBeDefined();
  const field = screen.getByRole("textbox", { name: "Name Box" });
  act(
    /** Gives the position field the current keyboard focus. @returns Nothing. */ () =>
      field.focus(),
  );
  fireEvent.change(field, { target: { value: "FormulaOnly" } });
  expect(screen.getByRole("tooltip")).toHaveTextContent("Define Name for Range");
  fireEvent.keyDown(field, { key: "Enter" });
  expect(doc.GetRangeName()?.findByUpperName("FORMULAONLY")).toBe(existing);
  checkRange(controller, new ScRange(1, 3, 0, 3, 5, 0));
});

it("opens the existing Manage Names dialog and cancels its additions through the picker", /** Restores the worksheet and native list when the manager is cancelled. @returns Completion. */ async () => {
  const controller = await mount();
  const field = enter("OriginalName");
  expect(field).toHaveValue("OriginalName");
  fireEvent.click(within(openNames()).getByRole("menuitem", { name: "Manage Names..." }));
  const manager = screen.getByRole("dialog", { name: "Manage Names" });
  expect(
    within(manager).getByRole("textbox", { name: "Range or formula expression" }),
  ).toHaveFocus();
  fireEvent.change(within(manager).getByRole("textbox", { name: "Name" }), {
    target: { value: "CancelledName" },
  });
  await act(
    /** Cancels the actual native manager draft. @returns Completion. */ async () => {
      fireEvent.click(within(manager).getByRole("button", { name: "Cancel" }));
    },
  );
  expect(screen.queryByRole("dialog", { name: "Manage Names" })).toBeNull();
  expect(
    controller.shell.GetDocument().GetRangeName()?.findByUpperName("CANCELLEDNAME"),
  ).toBeUndefined();
  expect(within(openNames()).getByRole("menuitem", { name: "OriginalName" })).toBeInTheDocument();
});

it("uses keyboard access, native position hints, and two-stage Escape", /** Uses a focused entry and shared menu keyboard handling. @returns Completion. */ async () => {
  const controller = await mount();
  const name = enter("CurrentCellName");
  act(/** Gives the platform entry actual focus. @returns Nothing. */ () => name.focus());
  fireEvent.change(name, { target: { value: "B2" } });
  expect(screen.getByRole("tooltip")).toHaveTextContent("Select Cell");
  fireEvent.keyDown(name, { key: "Escape" });
  expect(name).toHaveFocus();
  expect(name).toHaveValue("B2");
  expect(screen.queryByRole("tooltip")).toBeNull();
  fireEvent.keyDown(name, { key: "Escape" });
  expect(name).toHaveValue("CurrentCellName");
  expect(screen.getByRole("grid")).toHaveFocus();

  act(
    /** Moves focus to the position entry before the keyboard dropdown action. @returns Nothing. */ () =>
      name.focus(),
  );
  fireEvent.keyDown(name, { key: "ArrowUp" });
  expect(name).toHaveValue("Manage Names...");
  expect(screen.queryByRole("menu", { name: "Named ranges" })).toBeNull();
  fireEvent.keyDown(name, { key: "ArrowDown" });
  expect(name).toHaveValue("CurrentCellName");
  expect(name).toHaveFocus();
  fireEvent.keyDown(name, { key: "ArrowDown", altKey: true });
  const menu = screen.getByRole("menu", { name: "Named ranges" });
  fireEvent.keyDown(menu, { key: "End" });
  const entry = within(menu).getByRole("menuitem", { name: "CurrentCellName" });
  expect(entry).toHaveFocus();
  fireEvent.keyDown(entry, { key: "Enter" });
  expect(screen.queryByRole("menu", { name: "Named ranges" })).toBeNull();
  checkRange(controller, new ScRange(new ScAddress()));
  expect(screen.getByRole("grid")).toHaveFocus();
});

it("updates the position box on repeated Shift selections and exact named ranges", /** Drives the grid keyboard route without changing the cursor origin. @returns Completion. */ async () => {
  const controller = await mount();
  const field = enter("B2:C2");
  enter("Quarter");
  const grid = screen.getByRole("grid");
  enter("B2");
  for (let pass = 0; pass < 2; pass++) {
    fireEvent.keyDown(grid, { key: "ArrowRight", shiftKey: true });
    checkRange(controller, new ScRange(1, 1, 0, 2, 1, 0));
    expect(field).toHaveValue("Quarter");
    expect(controller.Address()).toBe("B2");
    fireEvent.keyDown(grid, { key: "ArrowRight" });
    expect(field).toHaveValue("C2");
    fireEvent.keyDown(grid, { key: "ArrowLeft" });
    expect(field).toHaveValue("B2");
  }
  fireEvent.keyDown(grid, { key: "ArrowLeft", shiftKey: true });
  expect(field).toHaveValue("A2:B2");
  fireEvent.keyDown(grid, { key: "ArrowDown", shiftKey: true });
  expect(field).toHaveValue("A2:B3");
  fireEvent.keyDown(grid, { key: "Escape" });
  expect(field).toHaveValue("A2:B3");
  fireEvent.keyDown(grid, { key: "Backspace", shiftKey: true });
  expect(field).toHaveValue("B2");
});

it("starts arrow travel at the merge origin while retaining the typed range", /** Checks SID_CURRENTCELL with hidden neighbors and a covered address. @returns Completion. */ async () => {
  const controller = await mount();
  enter("C3:D4");
  await act(
    /** Creates the merge via the connected toolbar. @returns Completion. */ async () =>
      fireEvent.click(screen.getByRole("button", { name: "Merge Cells" })),
  );
  const table = controller.shell.GetDocument().FetchTable(0);
  table?.SetColHidden(4, 4, true);
  table?.SetRowHidden(4, 4, true);
  enter("A1");
  enter("D4:F7");
  checkRange(controller, new ScRange(3, 3, 0, 5, 6, 0));
  expect(controller.Address()).toBe("C3");
  const grid = screen.getByRole("grid");
  fireEvent.keyDown(grid, { key: "ArrowRight" });
  expect(controller.Address()).toBe("F3");
  enter("D4");
  expect(controller.Address()).toBe("C3");
  fireEvent.keyDown(grid, { key: "ArrowDown" });
  expect(controller.Address()).toBe("C6");
});
