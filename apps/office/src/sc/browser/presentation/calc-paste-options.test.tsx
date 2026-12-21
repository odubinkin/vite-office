/** @fileoverview Native Calc paste mode, source overlays and shared overwrite settings. */
import { act, fireEvent, screen, within, cleanup } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { SfxRequest } from "../../../sfx2/source/control/request";
import { ScAddress } from "../../inc/address";
import type { CalcViewController } from "../controller/calc-view-controller";
import { createCalcSession } from "../composition/calc-module";
import { createCalcClipboardFixture } from "../../../test/calc-clipboard-fixture";

const { mount, transfer, grid, select, browserClipboard } = createCalcClipboardFixture();
const prefix = "org.openoffice.Office.Calc/Input/";

afterEach(
  /** Clears the shared profile between clipboard flows. @returns Nothing. */ () => {
    localStorage.removeItem("settings");
    localStorage.removeItem(prefix + "SwitchToEditMode");
  },
);

/** Opens the actual General input options page. @returns Scoped queries. */
function options() {
  fireEvent.click(screen.getByRole("menuitem", { name: "Tools" }));
  fireEvent.click(screen.getByRole("menuitem", { name: /^Options/ }));
  const dialog = within(screen.getByRole("dialog", { name: "Options" }));
  fireEvent.click(dialog.getByRole("treeitem", { name: "General" }));
  return dialog;
}

/** Sets up two occupied numeric cells. @param c - Actual worksheet controller. @returns Nothing. */
function seed(c: CalcViewController): void {
  const doc = c.shell.GetDocument();
  doc.SetValue(new ScAddress(0, 0, 0), 17);
  doc.SetValue(new ScAddress(2, 2, 0), 41);
}

it("pastes the native copy range on Enter and clears the copy border in both frozen panes", /** Exercises the original Enter precedence, split overlay, browser clipboard and actual clipboard document. @returns Completion. */ async () => {
  const native = transfer();
  const clipboard = browserClipboard(native);
  const c = mount();
  const dialog = options();
  const enter = dialog.getByRole("checkbox", { name: "Press Enter to paste and clear clipboard" });
  expect(enter).toBeChecked();
  fireEvent.click(dialog.getByRole("checkbox", { name: "Press Enter to switch to edit mode" }));
  await act(
    /** Accepts the native General settings. @returns Completion. */ async () => {
      fireEvent.click(dialog.getByRole("button", { name: "OK" }));
    },
  );
  act(
    /** Arranges a frozen pane and real copy sources. @returns Nothing. */ () => {
      seed(c);
      c.shell.GetDocument().SetValue(new ScAddress(0, 1, 0), 29);
      c.MeasureViewport(0, 0, 960, 640);
      c.ExecutePaneCommand("row", new SfxRequest(26184));
    },
  );
  select("A1:A2");
  fireEvent.copy(grid(), { clipboardData: native });
  expect(c.viewData.IsPasteMode()).toBe(true);
  expect(document.querySelectorAll("[data-calc-copy-source]")).toHaveLength(2);
  select("D4");
  await act(
    /** Consumes the pending copy using the actual keyboard path. @returns Completion. */ async () => {
      fireEvent.keyDown(grid(), { key: "Enter" });
    },
  );
  expect(c.shell.GetDocument().GetValue(new ScAddress(3, 3, 0))).toBe(17);
  expect(c.shell.GetDocument().GetValue(new ScAddress(3, 4, 0))).toBe(29);
  expect(c.Address()).toBe("D4");
  expect(clipboard.writeText).toHaveBeenLastCalledWith("");
  expect(c.viewData.IsPasteMode()).toBe(false);
  expect(document.querySelector("[data-calc-copy-source]")).toBeNull();
});

it("saves a declined overwrite's checkbox to General and clears the Enter paste transfer", /** Preserves the native warning preference even on No, plus the browser terminal clipboard behavior. @returns Completion. */ async () => {
  localStorage.setItem(prefix + "EnterPasteMode", "true");
  const native = transfer();
  const clipboard = browserClipboard(native);
  const c = mount();
  seed(c);
  select("A1");
  fireEvent.copy(grid(), { clipboardData: native });
  select("C3");
  await act(
    /** Attempts a native overwrite via the paste-mode Enter key. @returns Completion. */ async () => {
      fireEvent.keyDown(grid(), { key: "Enter" });
    },
  );
  const modal = screen.getByRole("alertdialog", { name: "Paste" });
  expect(modal.tagName).toBe("DIALOG");
  expect(modal).toHaveAttribute("open");
  const warning = within(modal);
  expect(warning.getByRole("button", { name: "Yes" })).toHaveFocus();
  fireEvent.click(warning.getByRole("checkbox", { name: /Warn me/ }));
  await act(
    /** Refuses replacement and commits the warning checkbox. @returns Completion. */ async () => {
      fireEvent.click(warning.getByRole("button", { name: "No" }));
    },
  );
  expect(c.shell.GetDocument().GetValue(new ScAddress(2, 2, 0))).toBe(41);
  expect(c.viewData.IsPasteMode()).toBe(false);
  expect(clipboard.writeText).toHaveBeenLastCalledWith("");
  expect(JSON.parse(localStorage.getItem("settings") ?? "null")).toEqual({
    "org.openoffice.Office.Calc": { Input: { ReplaceCellsWarning: false } },
  });
  expect(
    options().getByRole("checkbox", { name: "Show overwrite warning when pasting data" }),
  ).not.toBeChecked();
  cleanup();
  const next = createCalcSession();
  expect(next.controller.scModule.GetInputOptions().GetReplaceCellsWarn()).toBe(false);
  next.Close();
});

it("clears paste mode on Escape and edit without consuming the clipboard", /** Verifies ordinary paste stays available after clearing the source border. @returns Completion. */ async () => {
  localStorage.setItem(prefix + "EnterPasteMode", "true");
  localStorage.setItem(prefix + "ReplaceCellsWarning", "false");
  const native = transfer();
  const clipboard = browserClipboard(native);
  const c = mount();
  seed(c);
  select("A1");
  fireEvent.copy(grid(), { clipboardData: native });
  fireEvent.keyDown(grid(), { key: "Escape" });
  expect(c.viewData.IsPasteMode()).toBe(false);
  expect(clipboard.writeText).not.toHaveBeenCalled();
  fireEvent.copy(grid(), { clipboardData: native });
  fireEvent.keyDown(grid(), { key: "F2" });
  expect(c.viewData.IsPasteMode()).toBe(false);
  fireEvent.keyDown(screen.getByRole("textbox", { name: "Edit cell A1" }), { key: "Escape" });
  select("C3");
  await act(
    /** Exercises the normal owned paste command with warnings disabled in General. @returns Completion. */ async () => {
      fireEvent.paste(grid(), { clipboardData: native });
    },
  );
  expect(c.shell.GetDocument().GetValue(new ScAddress(2, 2, 0))).toBe(17);
  expect(screen.queryByRole("alertdialog", { name: "Paste" })).toBeNull();
});

it("does not clear a different clipboard payload that arrives during an Enter paste", /** Exercises the browser identity check after the async paste. @returns Completion. */ async () => {
  localStorage.setItem(prefix + "EnterPasteMode", "true");
  const native = transfer();
  const clipboard = browserClipboard(native);
  const c = mount();
  seed(c);
  select("A1");
  fireEvent.copy(grid(), { clipboardData: native });
  const original = await clipboard.read();
  clipboard.read.mockResolvedValueOnce(original).mockResolvedValueOnce([]);
  clipboard.readText.mockResolvedValueOnce("new clipboard text");
  select("D4");
  await act(
    /** Completes the first paste before comparing the new clipboard. @returns Completion. */ async () => {
      fireEvent.keyDown(grid(), { key: "Enter" });
    },
  );
  expect(c.shell.GetDocument().GetValue(new ScAddress(3, 3, 0))).toBe(17);
  expect(clipboard.writeText).not.toHaveBeenCalled();
  expect(c.viewData.IsPasteMode()).toBe(false);
});

it("keeps Enter as grid movement when the saved profile disables clipboard paste", /** Checks a saved override against the fresh Calc schema. @returns Nothing. */ () => {
  localStorage.setItem(prefix + "EnterPasteMode", "false");
  const native = transfer();
  const clipboard = browserClipboard(native);
  const c = mount();
  seed(c);
  select("A1");
  fireEvent.copy(grid(), { clipboardData: native });
  expect(document.querySelector("[data-calc-copy-source]")).toBeNull();
  select("D4");
  fireEvent.keyDown(grid(), { key: "Enter" });
  expect(c.Address()).toBe("D5");
  expect(clipboard.read).not.toHaveBeenCalled();
});

it("keeps clipboard data after Escape interrupts an Enter read", /** Cancels before the asynchronous response and retries with a normal paste. @returns Completion. */ async () => {
  const native = transfer();
  const clipboard = browserClipboard(native);
  const c = mount();
  seed(c);
  select("A1");
  fireEvent.copy(grid(), { clipboardData: native });
  select("D4");
  await act(
    /** Interrupts the pending read. @returns Completion. */ async () => {
      fireEvent.keyDown(grid(), { key: "Enter" });
      fireEvent.keyDown(grid(), { key: "Escape" });
    },
  );
  expect(clipboard.read).toHaveBeenCalled();
  const dest = new ScAddress(3, 3, 0);
  expect(c.shell.GetDocument().GetValue(dest)).toBe(0);
  expect(clipboard.writeText).not.toHaveBeenCalled();
  expect(c.viewData.IsPasteMode()).toBe(false);
  await act(
    /** Reuses the original clipboard after cancellation. @returns Completion. */ async () => {
      fireEvent.paste(grid(), { clipboardData: native });
    },
  );
  expect(c.shell.GetDocument().GetValue(dest)).toBe(17);
});

it("retires the copy overlay when Paste receives another owner's transfer", /** Distinguishes an external text paste from Calc's own cells. @returns Completion. */ async () => {
  const native = transfer();
  browserClipboard(native);
  const c = mount();
  seed(c);
  select("A1");
  fireEvent.copy(grid(), { clipboardData: native });
  select("D4");
  await act(
    /** Imports a replacement transfer. @returns Completion. */ async () => {
      fireEvent.paste(grid(), { clipboardData: transfer("94") });
    },
  );
  expect(c.shell.GetDocument().GetValue(new ScAddress(3, 3, 0))).toBe(94);
  expect(document.querySelector("[data-calc-copy-source]")).toBeNull();
});

it("keeps copy mode when the cursor moved before the Enter reply", /** Ignores a delayed paste at a stale selection and retries at the new address. @returns Completion. */ async () => {
  const native = transfer();
  const clipboard = browserClipboard(native);
  const c = mount();
  seed(c);
  select("A1");
  fireEvent.copy(grid(), { clipboardData: native });
  select("D4");
  await act(
    /** Moves while the browser is reading. @returns Completion. */ async () => {
      fireEvent.keyDown(grid(), { key: "Enter" });
      fireEvent.keyDown(grid(), { key: "ArrowRight" });
    },
  );
  expect(c.Address()).toBe("E4");
  const doc = c.shell.GetDocument();
  const dest = new ScAddress(4, 3, 0);
  expect(doc.GetValue(new ScAddress(3, 3, 0))).toBe(0);
  expect(doc.GetValue(dest)).toBe(0);
  expect(clipboard.writeText).not.toHaveBeenCalled();
  expect(c.viewData.IsPasteMode()).toBe(true);
  await act(
    /** Starts a fresh paste. @returns Completion. */ async () => {
      fireEvent.keyDown(grid(), { key: "Enter" });
    },
  );
  expect(doc.GetValue(dest)).toBe(17);
  expect(clipboard.writeText).toHaveBeenCalledWith("");
});
