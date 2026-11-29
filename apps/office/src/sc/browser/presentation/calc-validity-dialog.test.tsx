/** @fileoverview Native Calc Validity authoring and selected attribute history through the workbench. */
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { ScAddress } from "../../inc/address";
import { GetCellValidation } from "../../source/core/data/documen3";
import { ScValidationMode, ScValidErrorStyle } from "../../source/core/data/validat";
import { readOdsDocument, writeOdsDocument } from "../../source/filter/xml/xmlwrap";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

let session: ReturnType<typeof createCalcSession> | undefined;
afterEach(
  /** Cleans up the workbench and shell. @returns Nothing. */ () => {
    cleanup();
    session?.Close();
    session = undefined;
  },
);

/** Mounts the native Calc workbench. @returns Active view controller. */
function mount() {
  session = createCalcSession();
  render(<CalcWorkbench {...session} />);
  return session.controller;
}

/** Opens the native Data menu item. @returns Validity dialog. */
function openValidity() {
  fireEvent.click(screen.getByRole("menuitem", { name: "Data" }));
  fireEvent.click(screen.getByRole("menuitem", { name: /^Validity/ }));
  return within(screen.getByRole("dialog", { name: "Validity" }));
}

it("creates literal validation for the marked cells and retains its messages through Undo and ODS", /** Ports native list entry and verifies the document rule owner. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  const a1 = new ScAddress(0, 0, 0);
  const a2 = new ScAddress(0, 1, 0);
  act(
    /** Marks A1 through A2. @returns Nothing. */ () => {
      controller.Select(0, 0);
      controller.Select(0, 1, true);
    },
  );
  const dialog = openValidity();
  expect(dialog.getByLabelText("Allow")).toHaveValue(String(ScValidationMode.Any));
  expect(dialog.getByLabelText("Allow empty cells")).toBeChecked();
  fireEvent.change(dialog.getByLabelText("Allow"), { target: { value: "literal-list" } });
  fireEvent.change(dialog.getByLabelText("Entries"), {
    target: { value: 'Item 1\nItem "2"\nItem 3' },
  });
  fireEvent.click(dialog.getByRole("tab", { name: "Input Help" }));
  fireEvent.click(dialog.getByLabelText("Show input help when cell is selected"));
  fireEvent.change(dialog.getByLabelText("Title"), { target: { value: "Choose" } });
  fireEvent.change(dialog.getByLabelText("Input help", { selector: "textarea" }), {
    target: { value: "Use the cell list." },
  });
  fireEvent.click(dialog.getByRole("tab", { name: "Error Alert" }));
  expect(dialog.getByLabelText("Handle invalid values")).toBeChecked();
  fireEvent.change(dialog.getByLabelText("Action"), {
    target: { value: String(ScValidErrorStyle.Warning) },
  });
  fireEvent.change(dialog.getByLabelText("Error message"), {
    target: { value: "Choose a listed item." },
  });
  fireEvent.click(dialog.getByRole("button", { name: "OK" }));
  await waitFor(
    /** Waits for the native asynchronous dialog request. @returns Nothing. */ () => {
      expect(GetCellValidation(doc, a1)?.GetDataMode()).toBe(ScValidationMode.List);
    },
  );
  const rule = GetCellValidation(doc, a1);
  expect(GetCellValidation(doc, a2)).toBe(rule);
  expect(rule?.GetInput()).toEqual([true, "Choose", "Use the cell list."]);
  expect(rule?.GetErrMsg()).toEqual([true, "", "Choose a listed item.", ScValidErrorStyle.Warning]);
  expect(
    doc
      .GetValidationDataEntries(a2)
      .map(
        /** Reads the choice input. @param entry - List entry. @returns Choice label. */ (entry) =>
          entry.input,
      ),
  ).toEqual(["Item 1", 'Item "2"', "Item 3"]);
  act(
    /** Undoes only the cell attribute assignment. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
    },
  );
  expect(GetCellValidation(doc, a1)).toBeUndefined();
  expect(GetCellValidation(doc, a2)).toBeUndefined();
  act(
    /** Redoes the rule assignment on both cells. @returns Nothing. */ () => {
      expect(controller.Redo()).toBe(true);
    },
  );
  const reopened = await readOdsDocument(await writeOdsDocument(doc));
  try {
    expect(GetCellValidation(reopened, a2)?.GetErrMsg()).toEqual(rule?.GetErrMsg());
  } finally {
    reopened.Dispose();
  }
  fireEvent.contextMenu(screen.getByRole("gridcell", { name: "A2" }));
  fireEvent.click(screen.getByRole("menuitem", { name: /^Data Validation/ }));
  const current = within(screen.getByRole("dialog", { name: "Validity" }));
  expect(current.getByLabelText("Entries")).toHaveValue('Item 1\nItem "2"\nItem 3');
  fireEvent.change(current.getByLabelText("Entries"), { target: { value: "Cancelled" } });
  fireEvent.click(current.getByRole("button", { name: "Cancel" }));
  expect(GetCellValidation(doc, a2)).toBe(rule);
});

it("picks a source reference while preserving the validation target", /** Sets one referenced range without moving the target cursor. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  const dialog = openValidity();
  fireEvent.change(dialog.getByLabelText("Allow"), {
    target: { value: String(ScValidationMode.List) },
  });
  fireEvent.click(dialog.getByRole("button", { name: "Select source range" }));
  const source = dialog.getByLabelText("Source");
  fireEvent.pointerDown(screen.getByRole("gridcell", { name: "B2" }), { button: 0, pointerId: 1 });
  fireEvent.pointerUp(screen.getByRole("gridcell", { name: "B2" }), { button: 0, pointerId: 1 });
  expect(source).toHaveValue("$Sheet1.$B$2");
  fireEvent.click(dialog.getByRole("button", { name: "Expand dialog" }));
  fireEvent.click(dialog.getByRole("button", { name: "OK" }));
  await waitFor(
    /** Confirms the rule is attached to the original cursor. @returns Nothing. */ () => {
      expect(GetCellValidation(doc, new ScAddress(0, 0, 0))?.GetDataMode()).toBe(
        ScValidationMode.List,
      );
    },
  );
  expect(GetCellValidation(doc, new ScAddress(1, 1, 0))).toBeUndefined();
});
