/** @fileoverview Native Sort Lists preferences, worksheet copy and AutoFill integration. */
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { text, unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange } from "../../inc/address";
import { InsertDeleteFlags } from "../../inc/global";
import { createCalcSession } from "../composition/calc-module";
import { createCalcAppConfig } from "../storage/calc-app-options";
import { CalcWorkbench } from "./calc-workbench";

const profile = "org.openoffice.Office.Calc/SortList/List";
let session: ReturnType<typeof createCalcSession> | undefined;
afterEach(
  /** Releases the application owner and the sort-list profile. @returns Nothing. */ () => {
    cleanup();
    session?.Close();
    session = undefined;
    globalThis.localStorage.removeItem(profile);
  },
);

/** Mounts the original Calc shell and visible worksheet. @returns Active session. */
function fixture() {
  session = createCalcSession();
  render(<CalcWorkbench {...session} />);
  return session;
}

/** Marks a worksheet region through the active view. @param controller - Active view. @param range - Existing cells. @returns Nothing. */
function select(controller: ReturnType<typeof fixture>["controller"], range: ScRange): void {
  act(
    /** Publishes the active original view selection. @returns Nothing. */ () => {
      controller.GetViewShell().MarkRange(range, false);
      controller.SyncSheetView();
    },
  );
}

/** Seeds native text or formatted cell content. @param session - Workbook owner. @param col - Column. @param row - Row. @param value - Input value. @returns Nothing. */
function seed(session: ReturnType<typeof fixture>, col: number, row: number, value: string): void {
  const doc = session.controller.shell.GetDocument();
  const input = unicode(value);
  try {
    doc.SetString(new ScAddress(col, row, 0), input);
  } finally {
    input.dispose();
  }
}

/** Opens the native Sort Lists option page. @returns Scoped Options dialog. */
function sortLists() {
  fireEvent.click(screen.getByRole("menuitem", { name: "Tools" }));
  fireEvent.click(screen.getByRole("menuitem", { name: /^Options/u }));
  const dialog = within(screen.getByRole("dialog", { name: "Options" }));
  fireEvent.click(dialog.getByRole("treeitem", { name: "Sort Lists" }));
  return dialog;
}

/** Accepts or cancels the current native dialog. @param dialog - Active modal query. @param button - Response button. @returns Modal completion. */
async function answer(dialog: ReturnType<typeof sortLists>, button: string): Promise<void> {
  await act(
    /** Resolves the original Sfx dialog response. @returns Completion. */ async () => {
      fireEvent.click(dialog.getByRole("button", { name: button }));
    },
  );
}

/** Adds a native sort list through the original New and Add controls. @param dialog - Current options modal. @param entries - Multiline list. @returns Nothing. */
function add(dialog: ReturnType<typeof sortLists>, entries: string): void {
  fireEvent.click(dialog.getByRole("button", { name: "New" }));
  fireEvent.change(dialog.getByRole("textbox", { name: "Entries" }), {
    target: { value: entries },
  });
  fireEvent.click(dialog.getByRole("button", { name: "Add" }));
}

/** Opens and accepts AutoFill for the current list source. @param session - Active Calc session. @returns Completion. */
async function autofill(session: ReturnType<typeof fixture>): Promise<void> {
  act(
    /** Dispatches the original Fill Series command. @returns Nothing. */ () => {
      session.frame.GetDispatcher().Execute(".uno:FillSeries");
    },
  );
  const fill = within(screen.getByRole("dialog", { name: "Fill Series" }));
  expect(fill.getByRole("radio", { name: "AutoFill" })).toBeChecked();
  await answer(fill, "OK");
}

it("ports tdf79983 through native range Copy, accepted options, AutoFill and Undo", /** Connects the user-provided sequence to the actual workbook. @returns Completion. */ async () => {
  const session = fixture();
  const { controller } = session;
  const doc = controller.shell.GetDocument();
  for (const [row, value] of ["AAA", "BBB", "CCC", "DDD"].entries()) seed(session, 0, row, value);
  select(controller, new ScRange(0, 0, 0, 0, 3, 0));
  const generation = controller.shell.GetContentGeneration();
  const dialog = sortLists();
  expect(dialog.getByRole("textbox", { name: /Copy list from/u })).toHaveValue("$Sheet1.$A$1:$A$4");
  fireEvent.click(dialog.getByRole("button", { name: "Copy" }));
  expect(dialog.getByRole("textbox", { name: "Entries" })).toHaveValue("AAA\nBBB\nCCC\nDDD");
  expect(dialog.getByRole("button", { name: "Copy" })).toBeDisabled();
  await answer(dialog, "OK");
  expect(controller.shell.GetContentGeneration()).toBe(generation);
  expect(JSON.parse(globalThis.localStorage.getItem(profile) ?? "[]")).toContain("AAA,BBB,CCC,DDD");

  doc.FetchTable(0)?.DeleteArea(0, 0, 0, 3, InsertDeleteFlags.CONTENTS);
  seed(session, 0, 0, "AAA");
  await autofill(session);
  for (const [row, value] of ["AAA", "BBB", "CCC", "DDD"].entries())
    expect(text(doc.GetSharedString(new ScAddress(0, row, 0)).getString())).toBe(value);
  act(
    /** Reverts the Fill Series portion. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
    },
  );
  expect(text(doc.GetSharedString(new ScAddress()).getString())).toBe("AAA");
  for (let row = 1; row <= 3; ++row)
    expect(text(doc.GetSharedString(new ScAddress(0, row, 0)).getString())).toBe("");
});

it("prefers the first exact-case list over prior insensitive matches and persists application options", /** Exercises stored native matching priorities without changing the document. @returns Completion. */ async () => {
  const session = fixture();
  const { controller } = session;
  const dialog = sortLists();
  add(dialog, "alpha\nfirst");
  add(dialog, "ALPHA\nSECOND");
  add(dialog, "ALPHA\nTHIRD");
  await answer(dialog, "OK");
  const reopened = createCalcAppConfig().GetUserList();
  expect(reopened.GetData("ALPHA")?.GetSubStr(1)).toBe("SECOND");
  expect(reopened.GetData("Alpha")?.GetSubStr(1)).toBe("first");
  seed(session, 0, 0, "ALPHA");
  select(controller, new ScRange(0, 0, 0, 0, 2, 0));
  await autofill(session);
  const doc = controller.shell.GetDocument();
  expect(text(doc.GetSharedString(new ScAddress(0, 1, 0)).getString())).toBe("SECOND");
  expect(text(doc.GetSharedString(new ScAddress(0, 2, 0)).getString())).toBe("ALPHA");
});

it("keeps New, Modify, Discard, Delete and Cancel changes within the options draft", /** Checks original editing transitions, trailing blanks and accept-time commit. @returns Completion. */ async () => {
  const session = fixture();
  let dialog = sortLists();
  add(dialog, "  One  \n\nTwo  \n");
  expect(dialog.getByRole("textbox", { name: "Entries" })).toHaveValue("One\nTwo");
  fireEvent.change(dialog.getByRole("textbox", { name: "Entries" }), {
    target: { value: "One\nChanged" },
  });
  fireEvent.click(dialog.getByRole("button", { name: "Discard" }));
  expect(dialog.getByRole("textbox", { name: "Entries" })).toHaveValue("One\nTwo");
  fireEvent.click(dialog.getByRole("button", { name: "Delete" }));
  await answer(within(screen.getByRole("alertdialog", { name: "Sort Lists" })), "No");
  expect(dialog.getByRole("option", { name: "One,Two", selected: true })).toBeVisible();
  await answer(dialog, "Cancel");
  expect(globalThis.localStorage.getItem(profile)).toBeNull();

  dialog = sortLists();
  fireEvent.click(dialog.getByRole("button", { name: "New" }));
  fireEvent.change(dialog.getByRole("textbox", { name: "Entries" }), {
    target: { value: "One\nTwo" },
  });
  await answer(dialog, "OK");
  expect(
    session.controller.scModule.GetAppOptions().GetUserList().GetData("One")?.GetSubStr(1),
  ).toBe("Two");
  dialog = sortLists();
  const list = dialog.getByRole("listbox", { name: "Lists" });
  const current = dialog.getByRole<HTMLOptionElement>("option", { name: "One,Two" });
  fireEvent.change(list, { target: { value: current.value } });
  fireEvent.change(dialog.getByRole("textbox", { name: "Entries" }), {
    target: { value: "One\nFinal" },
  });
  fireEvent.click(dialog.getByRole("button", { name: "Modify" }));
  await answer(dialog, "OK");
  expect(createCalcAppConfig().GetUserList().GetData("One")?.GetSubStr(1)).toBe("Final");
  dialog = sortLists();
  fireEvent.change(dialog.getByRole("listbox", { name: "Lists" }), {
    target: { value: dialog.getByRole<HTMLOptionElement>("option", { name: "One,Final" }).value },
  });
  fireEvent.click(dialog.getByRole("button", { name: "Delete" }));
  await answer(within(screen.getByRole("alertdialog", { name: "Sort Lists" })), "Yes");
  expect(dialog.queryByRole("option", { name: "One,Final" })).toBeNull();
  await answer(dialog, "OK");
  expect(createCalcAppConfig().GetUserList().GetData("One")).toBeUndefined();
});

it("asks for row order, ignores numeric cells and disables a second copy in the same page", /** Uses the original Copy List orientation prompt and nontext information dialog. @returns Completion. */ async () => {
  const session = fixture();
  seed(session, 0, 0, "Red");
  seed(session, 1, 0, "Blue");
  seed(session, 0, 1, "Green");
  seed(session, 1, 1, "12");
  select(session.controller, new ScRange(0, 0, 0, 1, 1, 0));
  const dialog = sortLists();
  fireEvent.click(dialog.getByRole("button", { name: "Copy" }));
  const chooser = within(screen.getByRole("dialog", { name: "Copy List" }));
  expect(chooser.getByRole("radio", { name: "Columns" })).toBeChecked();
  fireEvent.click(chooser.getByRole("radio", { name: "Rows" }));
  await answer(chooser, "OK");
  const info = within(screen.getByRole("alertdialog", { name: "Sort Lists" }));
  expect(info.getByText("Cells without text have been ignored.")).toBeVisible();
  await answer(info, "OK");
  expect(dialog.getByRole("option", { name: "Red,Blue" })).toBeVisible();
  expect(dialog.getByRole("option", { name: "Green", selected: true })).toBeVisible();
  expect(dialog.getByRole("button", { name: "Copy" })).toBeDisabled();
  await answer(dialog, "OK");
});

it("retains the original consumed Copy action after cancelling the orientation dialog", /** Covers the source one-copy lifecycle and Reset behavior. @returns Completion. */ async () => {
  const session = fixture();
  seed(session, 0, 0, "Alpha");
  select(session.controller, new ScRange(0, 0, 0, 1, 1, 0));
  const dialog = sortLists();
  fireEvent.click(dialog.getByRole("button", { name: "Copy" }));
  await answer(within(screen.getByRole("dialog", { name: "Copy List" })), "Cancel");
  expect(dialog.getByRole("button", { name: "Copy" })).toBeDisabled();
  expect(dialog.queryByRole("option", { name: "Alpha" })).toBeNull();
  fireEvent.click(dialog.getByRole("button", { name: "Reset" }));
  expect(dialog.getByRole("button", { name: "Copy" })).toBeDisabled();
  await answer(dialog, "Cancel");
  expect(sortLists().getByRole("button", { name: "Copy" })).toBeEnabled();
});

it("interprets the original NULL sentinel and preserves an explicitly empty profile", /** Checks native application config reload defaults. @returns Nothing. */ () => {
  globalThis.localStorage.setItem(profile, JSON.stringify(["NULL"]));
  expect(createCalcAppConfig().GetUserList().GetCount()).toBeGreaterThan(0);
  globalThis.localStorage.setItem(profile, JSON.stringify([]));
  expect(createCalcAppConfig().GetUserList().GetCount()).toBe(0);
});

it("recovers an invalid Copy reference and copies a valid single cell", /** Validates original sheet references, text focus and Copy fallback. @returns Completion. */ async () => {
  const session = fixture();
  seed(session, 0, 0, "Seed");
  const dialog = sortLists();
  const source = dialog.getByRole<HTMLInputElement>("textbox", { name: /Copy list from/u });
  fireEvent.change(source, { target: { value: "invalid range" } });
  fireEvent.click(dialog.getByRole("button", { name: "Copy" }));
  const warning = within(screen.getByRole("alertdialog", { name: "Sort Lists" }));
  expect(warning.getByText("Invalid sheet reference.")).toBeVisible();
  await answer(warning, "OK");
  expect(source).toHaveFocus();
  expect(source.selectionStart).toBe(0);
  expect(source.selectionEnd).toBe(source.value.length);
  fireEvent.change(source, { target: { value: "A1" } });
  fireEvent.click(dialog.getByRole("button", { name: "Copy" }));
  expect(dialog.getByRole("textbox", { name: "Entries" })).toHaveValue("Seed");
  expect(source).toHaveValue("$Sheet1.$A$1");
});
