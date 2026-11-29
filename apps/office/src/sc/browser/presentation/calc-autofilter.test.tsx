/** @fileoverview Native Calc AutoFilter UI, worksheet state, and history. */
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { ScRange } from "../../inc/address";
import { ScTableProtectionOption } from "../../inc/tabprotection";
import { ScDBData } from "../../source/core/tool/dbdata";
import { ScTableProtection } from "../../source/core/data/tabprotection";
import { readOdsDocument, writeOdsDocument } from "../../source/filter/xml/xmlwrap";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

let session: ReturnType<typeof createCalcSession> | undefined;

afterEach(
  /** Disposes the mounted workbook after each scenario. @returns Nothing. */ () => {
    cleanup();
    session?.Close();
    session = undefined;
  },
);

/** Sets up the worksheet with actual native scalar input. @param rows - Source data rows. @returns Active Calc session. */
function mount(rows: readonly (readonly string[])[]) {
  session = createCalcSession();
  const { controller } = session;
  for (const [row, cells] of rows.entries())
    for (const [col, value] of cells.entries()) {
      if (!value) continue;
      controller.Select(col, row);
      expect(controller.EnterString(value)).toBe(true);
    }
  controller.Select(0, 0);
  render(<CalcWorkbench {...session} />);
  return session;
}

/** Executes a native command on the active frame. @param url - Original UNO URL. @returns Completion. */
async function command(url: string): Promise<void> {
  await act(
    /** Dispatches the native request. @returns Dispatch result. */ async () =>
      session?.frame.GetDispatcher().Execute(url),
  );
}

/** Clicks the flagged worksheet header and returns the live popup. @param label - Header cell address. @returns AutoFilter controls. */
function open(label: string) {
  fireEvent.click(screen.getByRole("button", { name: `AutoFilter ${label}` }));
  return within(screen.getByRole("dialog", { name: `AutoFilter ${label}` }));
}

/** Accepts the current native checklist. @param label - Header cell address. @returns Completion. */
async function confirm(label: string): Promise<void> {
  await act(
    /** Submits the current values. @returns Native event result. */ async () =>
      fireEvent.click(
        within(screen.getByRole("dialog", { name: `AutoFilter ${label}` })).getByRole("button", {
          name: "OK",
        }),
      ),
  );
}

it("draws native header buttons and filters several columns with undo and ODS persistence", /** Ports the multiple-row AutoFilter workflow using actual workbook rows. @returns Completion. */ async () => {
  const { controller, frame } = mount([
    ["Region", "Quantity"],
    ["West", "2"],
    ["East", "5"],
    ["West", "7"],
    ["", "9"],
  ]);
  const doc = controller.shell.GetDocument();
  await command(".uno:DataFilterAutoFilter");
  expect(frame.GetDispatcher().QueryState(".uno:DataFilterAutoFilter").checked).toBe(true);
  const data = doc.GetAnonymousDBData(0);
  expect(data?.GetQueryParam().bHasHeader).toBe(true);
  expect(data?.GetArea().equals(new ScRange(0, 0, 0, 1, 4, 0))).toBe(true);

  const region = open("A1");
  expect(region.getByRole("checkbox", { name: "(empty)" })).toBeChecked();
  fireEvent.change(region.getByRole("searchbox", { name: "Search" }), {
    target: { value: "West" },
  });
  expect(region.queryByRole("checkbox", { name: "East" })).toBeNull();
  const west = region.getByRole("checkbox", { name: "West" });
  fireEvent.click(west);
  expect(region.getByRole("button", { name: "OK" })).toBeDisabled();
  fireEvent.click(west);
  await confirm("A1");
  expect(doc.RowFiltered(1, 0)).toBe(false);
  expect(doc.RowFiltered(2, 0)).toBe(true);
  expect(doc.RowHidden(4, 0)).toBe(true);

  const quantity = open("B1");
  expect(quantity.getByRole("checkbox", { name: "5" })).toBeDisabled();
  fireEvent.click(quantity.getByRole("checkbox", { name: "2" }));
  await confirm("B1");
  expect(doc.RowHidden(1, 0)).toBe(true);
  expect(doc.RowHidden(3, 0)).toBe(false);

  act(
    /** Restores only the last filter field and its row visibility. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
    },
  );
  expect(doc.RowHidden(1, 0)).toBe(false);
  expect(doc.RowHidden(2, 0)).toBe(true);
  act(
    /** Reapplies the second field. @returns Nothing. */ () => {
      expect(controller.Redo()).toBe(true);
    },
  );
  expect(doc.RowHidden(1, 0)).toBe(true);

  const reopened = await readOdsDocument(await writeOdsDocument(doc));
  try {
    expect(reopened.GetAnonymousDBData(0)?.HasAutoFilter()).toBe(true);
    expect(reopened.GetAnonymousDBData(0)?.GetQueryParam().entries).toHaveLength(2);
    expect(reopened.RowFiltered(1, 0)).toBe(true);
    expect(reopened.RowFiltered(3, 0)).toBe(false);
  } finally {
    reopened.Dispose();
  }
});

it("hides buttons independently of filter criteria and preserves distinct clear commands", /** Tests native header visibility history and current-field clearing. @returns Completion. */ async () => {
  const { controller } = mount([
    ["Items", "Count"],
    ["Apple", "3"],
    ["Banana", "8"],
    ["", "12"],
  ]);
  const doc = controller.shell.GetDocument();
  doc.SetRowHidden(2, 2, 0, true);
  await command(".uno:DataFilterAutoFilter");
  const popup = open("A1");
  fireEvent.click(popup.getByRole("button", { name: "Filter by Condition" }));
  await act(
    /** Filters only empty cells through the source condition menu. @returns Event result. */ async () =>
      fireEvent.click(popup.getByRole("button", { name: "Empty" })),
  );
  expect(doc.RowFiltered(1, 0)).toBe(true);
  expect(doc.RowFiltered(3, 0)).toBe(false);

  await command(".uno:DataFilterHideAutoFilter");
  expect(screen.queryByRole("button", { name: "AutoFilter A1" })).toBeNull();
  expect(doc.RowFiltered(1, 0)).toBe(true);
  act(
    /** Reinstates only the button flags. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
    },
  );
  expect(screen.getByRole("button", { name: "AutoFilter A1" })).toBeInTheDocument();
  expect(doc.RowFiltered(1, 0)).toBe(true);

  await command(".uno:ClearAutoFilter");
  expect(doc.RowFiltered(1, 0)).toBe(false);
  expect(doc.RowHidden(2, 0)).toBe(false);
  expect(screen.getByRole("button", { name: "AutoFilter A1" })).toBeInTheDocument();
  await command(".uno:DataFilterAutoFilter");
  expect(screen.queryByRole("button", { name: "AutoFilter A1" })).toBeNull();
});

it("keeps the native non-Yes header outcome on an all-text range", /** Answers No in the original optional header question and still gets native filter buttons. @returns Completion. */ async () => {
  const { controller, frame } = mount([["Kind"], ["Fruit"], ["Grain"]]);
  const doc = controller.shell.GetDocument();
  fireEvent.keyDown(screen.getByRole("grid", { name: "Spreadsheet" }), {
    key: "L",
    code: "KeyL",
    ctrlKey: true,
    shiftKey: true,
  });
  const question = within(screen.getByRole("dialog", { name: "AutoFilter" }));
  await act(
    /** Declines the column labels on the original request. @returns Event result. */ async () =>
      fireEvent.click(question.getByRole("button", { name: "No" })),
  );
  expect(screen.getByRole("button", { name: "AutoFilter A1" })).toBeInTheDocument();
  expect(doc.GetAnonymousDBData(0)?.GetQueryParam().bHasHeader).toBe(false);
  expect(frame.GetDispatcher().QueryState(".uno:DataFilterAutoFilter").checked).toBe(false);
  const popup = open("A1");
  expect(popup.getByRole("checkbox", { name: "Kind" })).toBeChecked();
});

it("uses a named database range and honors the sheet protection AutoFilter permission", /** Checks the original protected-sheet guard and the named total row. @returns Completion. */ async () => {
  const { controller, frame } = mount([["Value"], ["1"], ["2"], ["10"]]);
  const doc = controller.shell.GetDocument();
  const database = new ScDBData("Inventory", new ScRange(0, 0, 0, 0, 3, 0), true, true, true);
  expect(doc.GetDBCollection().getNamedDBs().insert(database)).toBe(true);
  const protection = new ScTableProtection();
  protection.setProtected(true);
  protection.setOption(ScTableProtectionOption.AUTOFILTER, false);
  doc.SetTabProtection(0, protection);
  expect(frame.GetDispatcher().QueryState(".uno:DataFilterAutoFilter").enabled).toBe(false);
  protection.setOption(ScTableProtectionOption.AUTOFILTER, true);
  doc.SetTabProtection(0, protection);
  await command(".uno:DataFilterAutoFilter");
  expect(database.HasAutoFilter()).toBe(true);
  expect(doc.GetAnonymousDBData(0)).toBeNull();
  const popup = open("A1");
  expect(popup.queryByRole("checkbox", { name: "10" })).toBeNull();
  fireEvent.click(popup.getByRole("checkbox", { name: "2" }));
  await confirm("A1");
  expect(doc.RowFiltered(2, 0)).toBe(true);
  expect(doc.RowFiltered(3, 0)).toBe(false);
  await command(".uno:DataFilterRemoveFilter");
  expect(doc.RowFiltered(2, 0)).toBe(false);
  expect(screen.getByRole("button", { name: "AutoFilter A1" })).toBeInTheDocument();
});
