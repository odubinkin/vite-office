/** @fileoverview Mounted Calc status bar over the real Sfx frame and worksheet state. */
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { ScAddress } from "../../inc/address";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

let session: ReturnType<typeof createCalcSession> | undefined;

afterEach(
  /** Releases active dialog subscriptions and isolated profile storage. @returns Nothing. */
  () => {
    cleanup();
    session?.Close();
    session = undefined;
    vi.unstubAllGlobals();
  },
);

it("projects live Calc status and dispatches native status actions and visibility requests", /** Checks the actual mounted status controls and source state. @returns Completion. */ async () => {
  const store = new Map<string, string>();
  vi.stubGlobal("localStorage", {
    /** Reads a configured value. @param name - Source profile key. @returns Stored value. */
    getItem(name: string) {
      return store.get(name) ?? null;
    },
    /** Persists the profile value. @param name - Source profile key. @param value - Configured value. @returns Nothing. */
    setItem(name: string, value: string) {
      store.set(name, value);
    },
  });
  session = createCalcSession();
  const { controller, frame } = session;
  const dispatcher = frame.GetDispatcher();
  const document = controller.shell.GetDocument();
  document.SetValue(new ScAddress(), 6);
  document.SetValue(new ScAddress(0, 1, 0), 2);
  render(<CalcWorkbench {...session} />);
  const status = within(screen.getByRole("status", { name: "Calc status bar" }));
  expect(status.getByRole("button", { name: "Sheet 1 of 1" })).toBeVisible();
  expect(status.getByRole("button", { name: /Selection summary/u })).toHaveTextContent(
    "Average: 6; Sum: 6",
  );
  act(
    /** Extends the actual marked area and disables automatic calculation. @returns Nothing. */
    () => {
      controller.Select(0, 1, true);
      dispatcher.Execute(".uno:AutomaticCalculation", false);
    },
  );
  expect(status.getByText("Selected: 2 rows, 1 column")).toBeVisible();
  expect(status.getByRole("button", { name: /Selection summary/u })).toHaveTextContent(
    "Average: 4; Sum: 8",
  );
  expect(status.getByLabelText("Document modified")).toBeVisible();
  fireEvent.click(status.getByRole("button", { name: "Enable automatic calculation" }));
  expect(document.GetAutoCalc()).toBe(true);
  expect(status.queryByRole("button", { name: "Enable automatic calculation" })).toBeNull();
  fireEvent.contextMenu(status.getByRole("button", { name: /Selection summary/u }));
  fireEvent.click(screen.getByRole("menuitemcheckbox", { name: "CountA" }));
  expect(screen.queryByRole("menu")).toBeNull();
  expect(status.getByRole("button", { name: /Selection summary/u })).toHaveTextContent("CountA: 2");
  const next = createCalcSession();
  try {
    expect(next.frame.GetDispatcher().QueryState(".uno:StatusBarFunc").value).toBe(522);
  } finally {
    next.Close();
  }
  fireEvent.click(status.getByRole("button", { name: "Sheet 1 of 1" }));
  expect(screen.getByRole("complementary", { name: "Calc Navigator" })).toBeVisible();
  fireEvent.click(status.getByRole("button", { name: document.GetPageStyle(0) }));
  await act(
    /** Closes the native page style dialog before using the menu. @returns Nothing. */
    async () => {
      const dialog = within(screen.getByRole("dialog", { name: "Page Style" }));
      fireEvent.click(dialog.getByRole("button", { name: "Cancel" }));
    },
  );
  act(
    /** Executes native no-argument visibility behavior. @returns Nothing. */
    () => {
      dispatcher.Execute(".uno:StatusBarVisible");
    },
  );
  expect(dispatcher.QueryState(".uno:StatusBarVisible").checked).toBe(true);
  fireEvent.click(screen.getByRole("menuitem", { name: "View" }));
  fireEvent.click(screen.getByRole("menuitemcheckbox", { name: "Status Bar" }));
  expect(screen.queryByRole("status", { name: "Calc status bar" })).toBeNull();
  fireEvent.click(screen.getByRole("menuitem", { name: "View" }));
  fireEvent.click(screen.getByRole("menuitemcheckbox", { name: "Status Bar" }));
  expect(screen.getByRole("status", { name: "Calc status bar" })).toBeVisible();
});
