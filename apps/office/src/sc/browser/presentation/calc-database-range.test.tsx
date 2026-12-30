/** @fileoverview Native database range dialogs, formula bindings and persistence. */
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { ScAddress, ScRange } from "../../inc/address";
import { ScMergeFlagAttr, ScMF } from "../../inc/attrib";
import { ATTR_MERGE_FLAG } from "../../inc/scitems";
import { FormulaError } from "../../../formula/inc/errorcodes";
import { readOdsDocument, writeOdsDocument } from "../../source/filter/xml/xmlwrap";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

let session: ReturnType<typeof createCalcSession> | undefined;
afterEach(
  /** Releases the document view after each scenario. @returns Nothing. */ () => {
    cleanup();
    session?.Close();
    session = undefined;
  },
);

/** Mounts a real command frame and sheet. @returns Active session. */
function mount() {
  session = createCalcSession();
  render(<CalcWorkbench {...session} />);
  return session;
}

/** Marks a range using the real Calc name box. @param address - Address or range. @returns Nothing. */
function select(address: string): void {
  const box = screen.getByRole("textbox", { name: "Name Box" });
  fireEvent.change(box, { target: { value: address } });
  fireEvent.keyDown(box, { key: "Enter" });
}

/** Opens a native database command through the Data menu. @param name - Menu item caption. @returns Nothing. */
function dataCommand(name: string): void {
  fireEvent.click(screen.getByRole("menuitem", { name: "Data" }));
  fireEvent.click(screen.getByRole("menuitem", { name }));
}

/** Reads the active native database definition controls. @returns Dialog. */
function define() {
  return within(screen.getByRole("dialog", { name: "Define Database Range" }));
}

/** Replaces the dialog text through its native form controls. @param name - Name field. @param address - Optional explicit assignment. @returns Nothing. */
function enter(name: string, address?: string): void {
  fireEvent.change(define().getByRole("combobox", { name: "Name" }), { target: { value: name } });
  if (address)
    fireEvent.change(define().getByRole("textbox", { name: "Range" }), {
      target: { value: address },
    });
}

/** Sends an accepted or canceled dialog response. @param label - Native action. @returns Completion. */
async function respond(label = "OK"): Promise<void> {
  await act(
    /** Runs the dialog response through the original frame. @returns Event result. */ async () =>
      fireEvent.click(define().getByRole("button", { name: label })),
  );
}

it("defines two independent database names and resumes the native tdf119954 formulas", /** Tests native index ownership and normal ODS storage after committing the source dialogs. @returns Completion. */ async () => {
  const { controller } = mount();
  const document = controller.shell.GetDocument();
  const ranges = document.GetDBCollection().getNamedDBs();
  const secondValue = new ScAddress(2, 2, 1);
  act(
    /** Seeds the source workbook cells on both sheets. @returns Nothing. */ () => {
      controller.InsertSheet();
      document.SetValue(new ScAddress(), 1);
      document.SetValue(secondValue, 2);
      controller.SelectTab(0);
    },
  );
  select("A1");
  dataCommand("Define Range…");
  enter("aaa");
  expect(define().getByRole("textbox", { name: "Range" })).toHaveValue("$Sheet1.$A$1");
  fireEvent.click(define().getByText("Options"));
  expect(define().getByRole("checkbox", { name: "Contains column labels" })).toBeChecked();
  expect(define().getByRole("checkbox", { name: "Insert or delete cells" })).toBeChecked();
  expect(define().getByRole("checkbox", { name: "Keep formatting" })).toBeChecked();
  await respond("Add");
  expect(ranges.findByUpperName("AAA")).toBeNull();
  await respond();
  const first = ranges.findByUpperName("AAA");
  expect(first?.GetQueryParam().bHasHeader).toBe(true);
  expect(first?.IsDoSize()).toBe(true);

  select("B2");
  act(
    /** Enters an unresolved database name before the second range exists. @returns Nothing. */ () => {
      expect(controller.EnterString("=bbb")).toBe(true);
    },
  );
  expect(document.GetErrCode(new ScAddress(1, 1))).toBe(FormulaError.NoName);
  select("D2");
  act(
    /** Checks that an unresolved name in an unselected branch stays lazy. @returns Nothing. */ () => {
      expect(controller.EnterString("=IF(1;17;bbb)")).toBe(true);
    },
  );
  expect(document.GetValue(new ScAddress(3, 1))).toBe(17);
  select("A1");
  dataCommand("Define Range…");
  enter("bbb", "$Sheet2.$C$3");
  await respond();
  const second = ranges.findByUpperName("BBB");
  expect(second?.GetIndex()).toBeGreaterThan(first?.GetIndex() ?? 0);
  expect(document.GetValue(new ScAddress(1, 1))).toBe(2);
  select("C2");
  act(
    /** Commits the first database formula. @returns Nothing. */ () => {
      expect(controller.EnterString("=aaa")).toBe(true);
    },
  );
  expect(document.GetValue(new ScAddress(1, 1))).toBe(2);
  expect(document.GetValue(new ScAddress(2, 1))).toBe(1);

  const reopened = await readOdsDocument(await writeOdsDocument(document));
  try {
    const persisted = reopened.GetDBCollection().getNamedDBs().findByUpperName("BBB");
    expect(persisted?.GetArea().equals(new ScRange(secondValue))).toBe(true);
    expect(reopened.GetValue(new ScAddress(1, 1))).toBe(2);
  } finally {
    reopened.Dispose();
  }
});

it("edits and removes the database draft transactionally and rebinds formula listeners", /** Exercises canceled removal, committed resize, header options and source Undo/Redo. @returns Completion. */ async () => {
  const { controller } = mount();
  const document = controller.shell.GetDocument();
  const a1 = new ScAddress();
  const b1 = new ScAddress(1, 0);
  const c1 = new ScAddress(2, 0);
  act(
    /** Seeds source values for the database range. @returns Nothing. */ () => {
      document.SetValue(a1, 3);
      document.SetValue(b1, 7);
      controller.SyncSheetView();
    },
  );
  select("A1");
  dataCommand("Define Range…");
  enter("Customers");
  await respond();
  select("C1");
  act(
    /** Adds a dependent formula. @returns Nothing. */ () => {
      expect(controller.EnterString("=Customers")).toBe(true);
    },
  );
  expect(document.GetValue(c1)).toBe(3);

  select("A1");
  dataCommand("Define Range…");
  expect(define().getByRole("combobox", { name: "Name" })).toHaveValue("Customers");
  enter("Customers", "$Sheet1.$B$1");
  await respond("Modify");
  expect(document.GetValue(c1)).toBe(3);
  await respond();
  expect(document.GetValue(c1)).toBe(7);
  act(
    /** Checks live dependency tracking and database range history. @returns Nothing. */ () => {
      document.SetValue(b1, 9);
      expect(document.GetValue(c1)).toBe(9);
      expect(controller.Undo()).toBe(true);
      expect(document.GetValue(c1)).toBe(3);
      expect(controller.Redo()).toBe(true);
    },
  );
  expect(document.GetValue(c1)).toBe(9);

  select("B1");
  dataCommand("Define Range…");
  expect(define().getByRole("combobox", { name: "Name" })).toHaveFocus();
  await respond("Delete");
  const confirmation = within(screen.getByRole("alertdialog", { name: "Delete Database Range" }));
  fireEvent.click(confirmation.getByRole("button", { name: "Yes" }));
  await respond("Cancel");
  expect(document.GetDBCollection().getNamedDBs().findByUpperName("CUSTOMERS")).not.toBeNull();
  expect(document.GetValue(c1)).toBe(9);

  const header = new ScRange(b1);
  const definitions = document.GetDBCollection().getNamedDBs();
  definitions.findByUpperName("CUSTOMERS")?.SetAutoFilter(true);
  document.ApplyFlagsTab(1, 0, 1, 0, 0, ScMF.Auto);
  dataCommand("Define Range…");
  await respond("Delete");
  fireEvent.click(
    within(screen.getByRole("alertdialog", { name: "Delete Database Range" })).getByRole("button", {
      name: "Yes",
    }),
  );
  await respond();
  expect(document.GetDBCollection().getNamedDBs().findByUpperName("CUSTOMERS")).toBeNull();
  expect(document.GetErrCode(c1)).toBe(FormulaError.NoName);
  act(
    /** Restores the removed native definition and formula binding. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
    },
  );
  expect(definitions.findByUpperName("CUSTOMERS")?.GetArea().equals(header)).toBe(true);
  expect(document.GetValue(c1)).toBe(9);
  expect(definitions.findByUpperName("CUSTOMERS")?.HasAutoFilter()).toBe(true);
  const flags = document.GetPattern(b1)?.GetItem(ATTR_MERGE_FLAG) as ScMergeFlagAttr;
  expect(flags.GetValue() & ScMF.Auto).toBe(0);
});

it("selects the original range in another sheet from the modal or named DbName request", /** Checks native marking and the dispatcher argument without reopening the modal. @returns Completion. */ async () => {
  const { controller, frame } = mount();
  act(/** Adds another source sheet. @returns Nothing. */ () => controller.InsertSheet());
  dataCommand("Define Range…");
  enter("Inventory", "$Sheet2.$B$2:$C$3");
  await respond();
  act(
    /** Returns to the first sheet before navigating. @returns Nothing. */ () =>
      controller.SelectTab(0),
  );
  dataCommand("Select Range…");
  const chooser = within(screen.getByRole("dialog", { name: "Select Database Range" }));
  expect(chooser.getByRole("listbox", { name: "Ranges" })).toHaveValue("Inventory");
  await act(
    /** Accepts the selected database range. @returns Event result. */ async () =>
      fireEvent.click(chooser.getByRole("button", { name: "OK" })),
  );
  const range = new ScRange();
  controller.viewData.GetSimpleArea(range);
  expect(range.equals(new ScRange(1, 1, 1, 2, 2, 1))).toBe(true);
  act(
    /** Changes the active tab before the direct UNO request. @returns Nothing. */ () =>
      controller.SelectTab(0),
  );
  await act(
    /** Uses the same native argument as the pinned SelectDB tests. @returns Dispatch result. */ async () =>
      frame.GetDispatcher().Execute(".uno:SelectDB?DbName:string=inventory"),
  );
  expect(controller.viewData.GetTabNumber()).toBe(1);
});

it("picks a range in the modeless dialog and rejects invalid input without committing", /** Checks reference capture and name validation on the source draft. @returns Completion. */ async () => {
  const { controller } = mount();
  select("A1");
  dataCommand("Define Range…");
  enter("C3");
  await respond();
  const warning = screen.getByRole("alertdialog", { description: "Invalid name." });
  fireEvent.click(within(warning).getByRole("button", { name: "OK" }));
  expect(define().getByRole("combobox", { name: "Name" })).toHaveFocus();
  enter("Items");
  const target = screen.getByRole("gridcell", { name: /^B2(?: |$)/u });
  fireEvent.pointerDown(target, { pointerId: 1, button: 0 });
  fireEvent.pointerUp(target, { pointerId: 1, button: 0 });
  expect(define().getByRole("textbox", { name: "Range" })).toHaveValue("$Sheet1.$B$2");
  await respond("Cancel");
  expect(
    controller.shell.GetDocument().GetDBCollection().getNamedDBs().findByUpperName("ITEMS"),
  ).toBeNull();
});
