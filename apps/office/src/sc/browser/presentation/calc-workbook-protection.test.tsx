/** @fileoverview Tests the native workbook structure slot through the actual Calc application. */
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { text } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { SfxRequest } from "../../../sfx2/source/control/request";
import { SfxBoolItem } from "../../../svl/source/items/cenumitm";
import { ScAddress } from "../../inc/address";
import { ScInputMode } from "../../inc/global";
import { FID_PROTECT_DOC } from "../../sdi/tabvwsh";
import { readOdsDocument, writeOdsDocument } from "../../source/filter/xml/xmlwrap";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

const command = ".uno:ToolProtectionDocument";
let active: ReturnType<typeof createCalcSession> | undefined;
afterEach(
  /** Disposes the application after each case. @returns Nothing. */ () => {
    cleanup();
    active?.Close();
    active = undefined;
  },
);

/** Mounts the normal Calc command and dialog surface. @returns Session. */
function mount() {
  active = createCalcSession();
  render(<CalcWorkbench {...active} />);
  return active;
}

/** Opens the native Tools item. @param title - Expected dialog title. @param checked - Current protection. @returns Dialog controls. */
async function openProtection(title: string, checked: boolean) {
  fireEvent.click(screen.getByRole("menuitem", { name: "Tools" }));
  const item = screen.getByRole("menuitemcheckbox", { name: /^Protect Spreadsheet Structure/ });
  expect(item).toHaveAttribute("aria-checked", String(checked));
  fireEvent.click(item);
  return within(await screen.findByRole("dialog", { name: title }));
}

/** Confirms a native prompt. @param dialog - Current prompt content. @returns Completion. */
async function accept(dialog: ReturnType<typeof within>) {
  await act(
    /** Submits the current prompt. @returns Nothing. */ async () => {
      fireEvent.click(dialog.getByRole("button", { name: "OK" }));
    },
  );
}

it("ports protectSpreadsheet.py and preserves native confirmation and unlock completion", /** Tests the actual password prompt, history and ODS verification. @returns Completion. */ async () => {
  const { controller, frame } = mount();
  const doc = controller.shell.GetDocument();
  const dispatcher = frame.GetDispatcher();
  const dialog = await openProtection("Protect Spreadsheet Structure", false);
  const password = dialog.getByLabelText("Password (optional):");
  fireEvent.click(dialog.getByRole("button", { name: "Show characters for Password (optional):" }));
  expect(password).toHaveAttribute("type", "text");
  fireEvent.click(dialog.getByRole("button", { name: "Show characters for Password (optional):" }));
  expect(password).toHaveAttribute("type", "password");
  fireEvent.change(password, { target: { value: "aa" } });
  fireEvent.change(dialog.getByLabelText("Confirm:"), { target: { value: "ab" } });
  await accept(dialog);
  await accept(
    within(await screen.findByRole("alertdialog", { name: "Faulty password confirmation" })),
  );
  expect(dialog.getByLabelText("Confirm:")).toHaveValue("");
  expect(dialog.getByLabelText("Confirm:")).toHaveFocus();
  expect(password).toHaveValue("aa");
  expect(doc.IsDocProtected()).toBe(false);
  fireEvent.change(dialog.getByLabelText("Confirm:"), { target: { value: "aa" } });
  await accept(dialog);
  await waitFor(
    /** Waits for the lock and command state. @returns Nothing. */ () => {
      expect(doc.IsDocProtected()).toBe(true);
      expect(dispatcher.QueryState(command)).toMatchObject({ enabled: true, checked: true });
    },
  );

  const cancelled = await openProtection("Unprotect Spreadsheet Structure", true);
  expect(cancelled.queryByLabelText("Confirm:")).toBeNull();
  fireEvent.change(cancelled.getByLabelText("Password:"), { target: { value: "aa" } });
  fireEvent.click(cancelled.getByRole("button", { name: "Cancel" }));
  await waitFor(
    /** Observes unchanged protection after cancelling the upstream test workflow. @returns Assertion. */ () =>
      expect(dispatcher.QueryState(command)).toMatchObject({ enabled: true, checked: true }),
  );

  const request = new SfxRequest(FID_PROTECT_DOC, [new SfxBoolItem(FID_PROTECT_DOC, false)]);
  const wrong = dispatcher.ExecuteRequest(request);
  expect(wrong.status).toBe("executed");
  const prompt = within(
    await screen.findByRole("dialog", { name: "Unprotect Spreadsheet Structure" }),
  );
  fireEvent.change(prompt.getByLabelText("Password:"), { target: { value: "bad" } });
  await accept(prompt);
  await accept(within(await screen.findByRole("alertdialog", { name: "Incorrect Password" })));
  if (wrong.status !== "executed") throw new Error("Workbook request did not execute");
  expect(await wrong.value).toBe(false);
  expect(request.IsDone()).toBe(true);
  expect(request.GetArgs()).toEqual([new SfxBoolItem(FID_PROTECT_DOC, false)]);
  expect(doc.IsDocProtected()).toBe(true);
  expect(controller.shell.GetUndoManager().GetUndoActionCount()).toBe(1);

  const reopened = await readOdsDocument(await writeOdsDocument(doc));
  try {
    expect(reopened.IsDocProtected()).toBe(true);
    expect(await reopened.GetDocProtection()?.verifyPassword("aa")).toBe(true);
    expect(await reopened.GetDocProtection()?.verifyPassword("bad")).toBe(false);
  } finally {
    reopened.Dispose();
  }

  const unlock = await openProtection("Unprotect Spreadsheet Structure", true);
  fireEvent.change(unlock.getByLabelText("Password:"), { target: { value: "aa" } });
  await accept(unlock);
  await waitFor(
    /** Observes successful unlock. @returns Assertion. */ () =>
      expect(dispatcher.QueryState(command)).toMatchObject({ enabled: true, checked: false }),
  );
  act(
    /** Undoes removal of the workbook password. @returns Assertion. */ () =>
      expect(dispatcher.Execute(".uno:Undo").status).toBe("executed"),
  );
  expect(await doc.GetDocProtection()?.verifyPassword("aa")).toBe(true);
  expect(dispatcher.QueryState(command).checked).toBe(true);
  act(
    /** Replays the removal. @returns Assertion. */ () =>
      expect(dispatcher.Execute(".uno:Redo").status).toBe("executed"),
  );
  expect(doc.GetDocProtection()).toBeUndefined();
});

it("applies the passwordless workbook lock to sheet structure while cell input remains available", /** Checks original sheet command admission and passwordless removal. @returns Completion. */ async () => {
  const { controller, frame } = mount();
  const dispatcher = frame.GetDispatcher();
  const doc = controller.shell.GetDocument();
  act(
    /** Gives Hide and Show one eligible sheet each. @returns Nothing. */ () => {
      controller.InsertSheet();
      controller.InsertSheet();
      expect(dispatcher.Execute(".uno:Hide").status).toBe("executed");
    },
  );
  const structure = [".uno:Insert", ".uno:Remove", ".uno:RenameTable", ".uno:Hide", ".uno:Show"];
  for (const slot of structure) expect(dispatcher.QueryState(slot).enabled, slot).toBe(true);

  const ignored = new SfxRequest(FID_PROTECT_DOC, [new SfxBoolItem(FID_PROTECT_DOC, false)]);
  const matching = dispatcher.ExecuteRequest(ignored);
  if (matching.status !== "executed") throw new Error("Workbook request did not execute");
  expect(await matching.value).toBe(false);
  expect(ignored.IsIgnored()).toBe(true);

  await accept(await openProtection("Protect Spreadsheet Structure", false));
  for (const slot of structure) {
    expect(dispatcher.QueryState(slot).enabled, slot).toBe(false);
    expect(dispatcher.Execute(slot).status, slot).toBe("disabled");
  }
  expect(dispatcher.QueryState(".uno:Protect").checked).toBe(false);
  expect(doc.GetTableCount()).toBe(3);
  act(
    /** Confirms that the cell's editability comes from its sheet protection. @returns Nothing. */ () => {
      expect(controller.StartInput(ScInputMode.SC_INPUT_TABLE, "editable")).toBe(true);
      expect(controller.Commit()).toBe(true);
    },
  );
  expect(
    text(doc.GetSharedString(new ScAddress(0, 0, controller.viewData.GetTabNumber())).getString()),
  ).toBe("editable");

  await act(
    /** Toggles off the passwordless protection without opening a dialog. @returns Nothing. */ async () => {
      const result = dispatcher.Execute(command);
      if (result.status !== "executed") throw new Error("Workbook request did not execute");
      expect(await result.value).toBe(true);
    },
  );
  expect(screen.queryByRole("dialog", { name: "Unprotect Spreadsheet Structure" })).toBeNull();
  for (const slot of structure) expect(dispatcher.QueryState(slot).enabled, slot).toBe(true);
});
