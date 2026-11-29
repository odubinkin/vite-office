/** @fileoverview Native Calc Clear Cells dialog and direct keyboard deletion. */
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, assert, expect, it } from "vitest";
import { ScAddress, ScRange } from "../../inc/address";
import { ScProtectionAttr } from "../../inc/attrib";
import { ScCondDateFormatEntry, ScConditionalFormat } from "../../inc/conditio";
import { ScRangeList } from "../../inc/rangelst";
import { ScTableProtection } from "../../source/core/data/tabprotection";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

let session: ReturnType<typeof createCalcSession> | undefined;

afterEach(
  /** Closes the mounted Calc view after each scenario. @returns Nothing. */ () => {
    cleanup();
    session?.Close();
    session = undefined;
  },
);

/** Opens an actual Calc frame with each source value entered through the controller. @param values - Initial column A entries. @returns Active session. */
function mount(values: readonly string[]) {
  session = createCalcSession();
  const controller = session.controller;
  for (const [row, value] of values.entries()) {
    controller.Select(0, row);
    expect(controller.EnterString(value)).toBe(true);
  }
  controller.Select(0, 0);
  render(<CalcWorkbench {...session} />);
  return session;
}

/** Uses the live name box to select an address. @param address - Source range or cell. @returns Nothing. */
function select(address: string): void {
  const box = screen.getByRole("textbox", { name: "Name Box" });
  fireEvent.change(box, { target: { value: address } });
  fireEvent.keyDown(box, { key: "Enter" });
}

/** Reads the currently open native dialog. @returns Dialog controls. */
function dialog() {
  return within(screen.getByRole("dialog", { name: "Delete Contents" }));
}

/** Opens the original Backspace action at the active grid. @returns Dialog controls. */
function openClear() {
  fireEvent.keyDown(screen.getByRole("grid"), { key: "Backspace", code: "Backspace" });
  return dialog();
}

const categoryLabels = [
  "Text",
  "Numbers",
  "Date & time",
  "Formulas",
  "Comments",
  "Formats",
  "Objects",
];

/** Makes the named category the only checked option. @param label - Category to preserve as checked. @returns Nothing. */
function only(label: string): void {
  const checks = dialog();
  const master = checks.getByRole<HTMLInputElement>("checkbox", { name: "Delete all" });
  if (master.checked) fireEvent.click(master);
  for (const name of categoryLabels) {
    const checkbox = checks.getByRole<HTMLInputElement>("checkbox", { name });
    if (checkbox.checked !== (name === label)) fireEvent.click(checkbox);
  }
}

/** Completes the current dialog and waits for native request application. @param accept - Whether to apply. @returns Completion. */
async function close(accept = true): Promise<void> {
  await act(
    /** Activates the native response. @returns The event result. */ async () =>
      fireEvent.click(dialog().getByRole("button", { name: accept ? "OK" : "Cancel" })),
  );
}

it("opens from Backspace, uses the pinned default checks and discards canceled choices", /** Ports the cancel case and verifies the next opening retains the accepted state only. @returns Completion. */ async () => {
  const { controller } = mount(["aa", "1"]);
  const doc = controller.shell.GetDocument();
  select("A1:A2");
  const controls = openClear();
  for (const label of categoryLabels.slice(0, 5))
    expect(controls.getByRole("checkbox", { name: label })).toBeChecked();
  for (const label of ["Delete all", "Formats", "Objects"])
    expect(controls.getByRole("checkbox", { name: label })).not.toBeChecked();
  fireEvent.click(controls.getByRole("checkbox", { name: "Delete all" }));
  for (const label of categoryLabels)
    expect(controls.getByRole("checkbox", { name: label })).toBeDisabled();
  await close(false);
  expect(doc.GetRefCellValue(new ScAddress()).isEmpty()).toBe(false);
  expect(doc.GetValue(new ScAddress(0, 1))).toBe(1);

  const next = openClear();
  expect(next.getByRole("checkbox", { name: "Delete all" })).not.toBeChecked();
  only("Text");
  await close();
  expect(doc.GetRefCellValue(new ScAddress()).isEmpty()).toBe(true);
  expect(doc.GetValue(new ScAddress(0, 1))).toBe(1);
  openClear();
  expect(dialog().getByRole("checkbox", { name: "Text" })).toBeChecked();
  expect(dialog().getByRole("checkbox", { name: "Numbers" })).not.toBeChecked();
  await close(false);
});

it("clears dates independently of numbers and restores them with native Undo", /** Ports tdf101904 and exercises the selective snapshot. @returns Completion. */ async () => {
  const { controller } = mount(["01/01/2000", "1", "=A2+1"]);
  const doc = controller.shell.GetDocument();
  const date = new ScAddress();
  const number = new ScAddress(0, 1);
  const formula = new ScAddress(0, 2);
  const serial = doc.GetValue(date);
  expect(serial).toBeGreaterThan(0);
  select("A1:A3");
  openClear();
  only("Date & time");
  await close();
  expect(doc.GetRefCellValue(date).isEmpty()).toBe(true);
  expect(doc.GetValue(number)).toBe(1);
  expect(doc.GetValue(formula)).toBe(2);
  act(
    /** Replays native deletion history. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
      expect(doc.GetValue(date)).toBe(serial);
      expect(doc.GetValue(number)).toBe(1);
      expect(controller.Redo()).toBe(true);
    },
  );
  expect(doc.GetRefCellValue(date).isEmpty()).toBe(true);
  expect(doc.GetValue(number)).toBe(1);
});

it("routes context menu formatting, typed Flags and the direct Delete key", /** Ports the format, number and formula scenarios through the ordinary dispatcher. @returns Completion. */ async () => {
  const { controller, frame } = mount(["aa", "1", "=A2+1"]);
  const doc = controller.shell.GetDocument();
  const dispatcher = frame.GetDispatcher();
  const text = new ScAddress();
  const number = new ScAddress(0, 1);
  const formula = new ScAddress(0, 2);
  const sheet = doc.FetchTable(0);
  assert(sheet);
  const format = new ScConditionalFormat(1, doc);
  format.AddEntry(new ScCondDateFormatEntry(doc));
  format.SetRange(new ScRangeList(new ScRange(text)));
  sheet.GetCondFormList().InsertNew(format);
  doc.AddCondFormatData(format.GetRange(), 0, format.GetKey());
  act(
    /** Sets a real cell attribute through the native formatting slot. @returns Nothing. */ () => {
      dispatcher.Execute(".uno:Bold");
    },
  );
  expect(controller.GetCharacterState("bold")).toBe(true);
  fireEvent.contextMenu(screen.getByRole("gridcell", { name: /^A1\b/ }));
  fireEvent.click(
    within(screen.getByRole("menu", { name: "Calc cell context menu" })).getByRole("menuitem", {
      name: "Clear Contents…",
    }),
  );
  only("Formats");
  await close();
  expect(controller.GetCharacterState("bold")).toBe(false);
  expect(doc.GetRefCellValue(text).isEmpty()).toBe(false);
  expect(sheet.GetCondFormList().empty()).toBe(true);
  act(
    /** Reverts format-only deletion. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
    },
  );
  expect(controller.GetCharacterState("bold")).toBe(true);
  expect(sheet.GetCondFormList().GetCombinedRange().Find(text)).not.toBeNull();
  select("A1:A3");
  await act(
    /** Uses the existing argument transport for native number deletion. @returns Dispatch result. */ async () =>
      dispatcher.Execute(".uno:Delete", "v"),
  );
  expect(doc.GetRefCellValue(number).isEmpty()).toBe(true);
  expect(doc.GetFormulaCell(formula)).not.toBeNull();
  await act(
    /** Uses a second native argument to delete formulas only. @returns Dispatch result. */ async () =>
      dispatcher.Execute(".uno:Delete?Flags:string=F"),
  );
  expect(doc.GetRefCellValue(formula).isEmpty()).toBe(true);
  expect(doc.GetRefCellValue(text).isEmpty()).toBe(false);
  select("A1");
  await act(
    /** Clears content without opening a dialog or removing the cell formatting. @returns Event result. */ async () =>
      fireEvent.keyDown(screen.getByRole("grid"), { key: "Delete", code: "Delete" }),
  );
  expect(doc.GetRefCellValue(text).isEmpty()).toBe(true);
  expect(controller.GetCharacterState("bold")).toBe(true);
  expect(screen.queryByRole("dialog", { name: "Delete Contents" })).toBeNull();
});

it("clears all from the Sheet menu and restores notes and drawing objects with the cells", /** Ports Delete all and checks the existing represented drawing layer. @returns Completion. */ async () => {
  const { controller } = mount(["aa", "1"]);
  const doc = controller.shell.GetDocument();
  const sheet = doc.FetchTable(0);
  assert(sheet);
  const cell = new ScAddress();
  doc.GetOrCreateNote(cell)?.SetText(cell, "Marked");
  sheet.drawPage.InsertValidationCircle(0, 1);
  sheet.drawPage.InsertDetectiveArrow({ source: [0, 0, 0, 0], destination: [0, 1], error: false });
  sheet.drawPage.InsertDetectiveArrow({ source: [0, 0, 0, 0], destination: [1, 1], error: false });
  select("A1:A2");
  fireEvent.click(screen.getByRole("menuitem", { name: "Sheet" }));
  fireEvent.click(screen.getByRole("menuitem", { name: "Clear Cells…" }));
  fireEvent.click(dialog().getByRole("checkbox", { name: "Delete all" }));
  await close();
  expect(doc.GetRefCellValue(cell).isEmpty()).toBe(true);
  expect(doc.GetRefCellValue(new ScAddress(0, 1)).isEmpty()).toBe(true);
  expect(doc.GetNote(cell)).toBeNull();
  expect(sheet.drawPage.GetValidationCircles()).toHaveLength(0);
  expect(sheet.drawPage.GetDetectiveArrows()).toHaveLength(1);
  act(
    /** Restores the original cells and objects as one deletion action. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
    },
  );
  expect(doc.GetNote(cell)?.GetText()).toBe("Marked");
  expect(sheet.drawPage.GetValidationCircles()).toHaveLength(1);
  expect(sheet.drawPage.GetDetectiveArrows()).toHaveLength(2);
  act(
    /** Replays the same native deletion. @returns Nothing. */ () => {
      expect(controller.Redo()).toBe(true);
    },
  );
  expect(sheet.drawPage.GetValidationCircles()).toHaveLength(0);
});

it("keeps filtered cells outside clear and restores only visible marks", /** Exercises the view's native working selection and the disjoint copy path. @returns Completion. */ async () => {
  const { controller } = mount(["1", "2", "3"]);
  const doc = controller.shell.GetDocument();
  act(
    /** Leaves the middle row filtered out of the working selection. @returns Nothing. */ () => {
      doc.SetRowFiltered(1, 1, 0, true);
      controller.SyncSheetView();
    },
  );
  select("A1:A3");
  await act(
    /** Runs the direct clear command on the visible parts. @returns Event result. */ async () =>
      fireEvent.keyDown(screen.getByRole("grid"), { key: "Delete", code: "Delete" }),
  );
  expect(doc.GetRefCellValue(new ScAddress()).isEmpty()).toBe(true);
  expect(doc.GetValue(new ScAddress(0, 1))).toBe(2);
  expect(doc.GetRefCellValue(new ScAddress(0, 2)).isEmpty()).toBe(true);
  act(
    /** Restores the two affected cells from the sparse snapshot. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
    },
  );
  expect(
    [0, 1, 2].map(
      /** Reads the restored cells. @param row - Cell row. @returns Cell value. */ (row) =>
        doc.GetValue(new ScAddress(0, row)),
    ),
  ).toEqual([1, 2, 3]);
});

it("disables Objects on a protected sheet even when its selected cell is editable", /** Preserves native protection filtering for the dialog and Delete all. @returns Completion. */ async () => {
  const { controller } = mount(["5"]);
  const doc = controller.shell.GetDocument();
  const table = doc.FetchTable(0);
  assert(table);
  const protection = new ScTableProtection();
  protection.setProtected(true);
  doc.ApplyAttr(0, 0, 0, new ScProtectionAttr(false));
  doc.SetTabProtection(0, protection);
  table.drawPage.InsertValidationCircle(0, 0);
  const controls = openClear();
  const master = controls.getByRole<HTMLInputElement>("checkbox", { name: "Delete all" });
  if (master.checked) fireEvent.click(master);
  const objects = controls.getByRole("checkbox", { name: "Objects" });
  expect(objects).toBeDisabled();
  expect(objects).not.toBeChecked();
  fireEvent.click(master);
  await close();
  expect(doc.GetRefCellValue(new ScAddress()).isEmpty()).toBe(true);
  expect(table.drawPage.GetValidationCircles()).toHaveLength(1);
});

it("keeps the native delete commands unavailable for protected cells", /** Checks block admission before a dialog or cell change. @returns Nothing. */ () => {
  const { controller, frame } = mount(["5"]);
  const doc = controller.shell.GetDocument();
  const protection = new ScTableProtection();
  protection.setProtected(true);
  doc.SetTabProtection(0, protection);
  expect(frame.GetDispatcher().QueryState(".uno:Delete").enabled).toBe(false);
  expect(frame.GetDispatcher().QueryState(".uno:ClearContents").enabled).toBe(false);
  fireEvent.keyDown(screen.getByRole("grid"), { key: "Backspace", code: "Backspace" });
  fireEvent.keyDown(screen.getByRole("grid"), { key: "Delete", code: "Delete" });
  expect(screen.queryByRole("dialog", { name: "Delete Contents" })).toBeNull();
  expect(doc.GetValue(new ScAddress())).toBe(5);
});
