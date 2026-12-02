/** @fileoverview Mounted native cursor-axis and hidden-axis application display preferences. */
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { ColorConfigEntry } from "../../../svtools/source/config/colorcfg";
import { ScViewOptions } from "../../inc/viewopti";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

const contentPreference = "org.openoffice.Office.Calc/Content/Display/ColumnRowHighlighting";
const hiddenPreference =
  "org.openoffice.Office.UI/ColorScheme/ColorSchemes/COLOR_SCHEME_LIBREOFFICE_AUTOMATIC/CalcHiddenColRow/IsVisible";

let session: ReturnType<typeof createCalcSession> | undefined;
afterEach(
  /** Releases mounted views and the application test preferences. @returns Nothing. */ () => {
    cleanup();
    session?.Close();
    session = undefined;
    localStorage.removeItem(contentPreference);
    localStorage.removeItem(hiddenPreference);
  },
);

/** Mounts the actual Calc view and its application profile. @returns Session and DOM. */
function mount() {
  session = createCalcSession();
  session.controller.MeasureViewport(0, 0, 820, 650);
  return { ...session, ...render(<CalcWorkbench {...session} />) };
}

/** Starts a native command from View, checking the source checked state first. @param label - Original command caption. @param checked - Expected prior state. @returns Nothing. */
function toggle(label: string, checked: boolean): void {
  fireEvent.click(screen.getByRole("menuitem", { name: "View" }));
  const menuItem = screen.getByRole("menuitemcheckbox", { name: label });
  expect(menuItem).toHaveAttribute("aria-checked", String(checked));
  fireEvent.click(menuItem);
}

/** Opens the original View options draft through the public menu. @returns Scoped queries. */
function viewOptions() {
  fireEvent.click(screen.getByRole("menuitem", { name: "Tools" }));
  fireEvent.click(screen.getByRole("menuitem", { name: /^Options/ }));
  const dialog = within(screen.getByRole("dialog", { name: "Options" }));
  fireEvent.click(dialog.getByRole("treeitem", { name: "View" }));
  return dialog;
}

it("tracks the cursor through the native axis highlight command without changing the document", /** Uses the shared View menu and real worksheet cursor. @returns Nothing. */ () => {
  const { container, controller, frame } = mount();
  const d = frame.GetDispatcher();
  const document = controller.shell.GetDocument();
  const original = new ScViewOptions(document.GetViewOptions());
  expect(d.QueryDispatch(".uno:ViewColumnRowHighlighting")?.slot.slotId).toBe(26246);
  expect(container.querySelector("[data-calc-axis-highlight]")).toBeNull();
  toggle("Column/Row Highlighting", false);
  const first = container.querySelector<HTMLElement>('[data-calc-axis-highlight="column"]');
  expect(first).not.toBeNull();
  const oldLeft = first?.style.left;
  act(
    /** Moves the real cursor to a different row and column. @returns Nothing. */ () => {
      expect(controller.Select(2, 3)).toBe(true);
    },
  );
  expect(
    container.querySelector<HTMLElement>('[data-calc-axis-highlight="column"]')?.style.left,
  ).not.toBe(oldLeft);
  expect(container.querySelector('[data-calc-axis-highlight="row"]')).not.toBeNull();
  expect(d.QueryState(".uno:ViewColumnRowHighlighting").checked).toBe(true);
  expect(document.GetViewOptions().equals(original)).toBe(true);
  expect(controller.shell.IsModified()).toBe(false);
  expect(localStorage.getItem(contentPreference)).toBe("true");
  toggle("Column/Row Highlighting", true);
  expect(container.querySelector("[data-calc-axis-highlight]")).toBeNull();
});

it("shares the Options draft with the command and keeps Reset and Cancel local", /** Uses the same source application setting from both surfaces. @returns Completion. */ async () => {
  const { container, controller, frame } = mount();
  const d = frame.GetDispatcher();
  let dialog = viewOptions();
  const label = "Column/Row highlighting";
  const checkbox = dialog.getByRole("checkbox", { name: label });
  fireEvent.click(checkbox);
  expect(d.QueryState(".uno:ViewColumnRowHighlighting").checked).toBe(false);
  fireEvent.click(dialog.getByRole("button", { name: "Reset" }));
  expect(checkbox).not.toBeChecked();
  fireEvent.click(checkbox);
  await act(
    /** Cancels the draft through the Options shell. @returns Completion. */ async () => {
      fireEvent.click(dialog.getByRole("button", { name: "Cancel" }));
    },
  );
  expect(d.QueryState(".uno:ViewColumnRowHighlighting").checked).toBe(false);
  dialog = viewOptions();
  fireEvent.click(dialog.getByRole("checkbox", { name: label }));
  await act(
    /** Accepts and publishes the native application value. @returns Completion. */ async () => {
      fireEvent.click(dialog.getByRole("button", { name: "OK" }));
    },
  );
  expect(d.QueryState(".uno:ViewColumnRowHighlighting").checked).toBe(true);
  expect(container.querySelector("[data-calc-axis-highlight]")).not.toBeNull();
  expect(controller.shell.IsModified()).toBe(false);
});

it("renders one boundary per hidden run across frozen and split panes and mirrors RTL", /** Uses the actual visibility stores and both pane models. @returns Nothing. */ () => {
  const { container, controller, frame } = mount();
  const d = frame.GetDispatcher();
  const doc = controller.shell.GetDocument();
  expect(d.QueryDispatch(".uno:ViewHiddenColRow")?.slot.slotId).toBe(26307);
  act(
    /** Hides two rows and two columns on the genuine document. @returns Nothing. */ () => {
      doc.ShowRows(1, 2, 0, false);
      doc.ShowCol(1, 0, false);
      doc.ShowCol(2, 0, false);
      controller.SyncSheetView();
    },
  );
  expect(container.querySelector("[data-calc-hidden-column]")).toBeNull();
  toggle("Show Hidden Row/Column Indicator", false);
  expect(container.querySelectorAll('[data-calc-hidden-column="3"]')).toHaveLength(1);
  expect(container.querySelectorAll('[data-calc-hidden-row="3"]')).toHaveLength(1);
  expect(container.querySelector('[data-calc-hidden-row="2"]')).toBeNull();
  expect(
    controller.scModule
      .GetColorConfig()
      .GetColorValue(ColorConfigEntry.CALCHIDDENROWCOL)
      .nColor.toUInt32(),
  ).toBe(0x2300dc);
  act(
    /** Freezes both axes beyond the hidden cells. @returns Nothing. */ () => {
      controller.Select(4, 4);
      d.Execute(".uno:FreezePanes");
    },
  );
  expect(container.querySelectorAll('[data-calc-hidden-column="3"]')).toHaveLength(2);
  expect(container.querySelectorAll('[data-calc-hidden-row="3"]')).toHaveLength(2);
  act(
    /** Resizes the projected pane and enables active-axis highlight. @returns Nothing. */ () => {
      d.Execute(".uno:ViewColumnRowHighlighting");
      controller.MeasureViewport(0, 0, 610, 500);
    },
  );
  expect(
    container.querySelector(
      '[data-calc-visual-pane="false:true"] [data-calc-axis-highlight="column"]',
    ),
  ).not.toBeNull();
  expect(
    container.querySelector(
      '[data-calc-visual-pane="true:false"] [data-calc-axis-highlight="row"]',
    ),
  ).not.toBeNull();
  act(
    /** Converts native frozen panes to a movable split and mirrors the worksheet. @returns Nothing. */ () => {
      d.Execute(".uno:SplitWindow");
      d.Execute(".uno:SheetRightToLeft");
    },
  );
  expect(d.QueryState(".uno:SplitWindow").checked).toBe(true);
  expect(screen.getByRole("grid")).toHaveAttribute("dir", "rtl");
  const mark = container.querySelector<HTMLElement>('[data-calc-hidden-column="3"]');
  expect(mark?.style.right).toMatch(/px$/u);
  expect(mark?.style.left).toBe("");
  expect(d.QueryState(".uno:ViewHiddenColRow").checked).toBe(true);
  cleanup();
  session?.Close();
  session = undefined;
  const reopened = mount();
  expect(reopened.frame.GetDispatcher().QueryState(".uno:ViewHiddenColRow").checked).toBe(true);
  expect(reopened.frame.GetDispatcher().QueryState(".uno:ViewColumnRowHighlighting").checked).toBe(
    true,
  );
  expect(reopened.container.querySelector("[data-calc-hidden-row]")).toBeNull();
});
