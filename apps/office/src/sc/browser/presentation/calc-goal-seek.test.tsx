/** @fileoverview Pinned Calc Goal Seek modeless dialog, result question and worksheet history. */
import { readFileSync } from "node:fs";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { createDocument } from "../../../sfx2/source/doc/objsh";
import { ScAddress } from "../../inc/address";
import type { ScDocument } from "../../inc/document";
import { readOdsDocument } from "../../source/filter/xml/xmlwrap";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

let session: ReturnType<typeof createCalcSession> | undefined;
afterEach(
  /** Releases source child windows and the workbook. @returns Nothing. */ () => {
    cleanup();
    session?.Close();
    session = undefined;
  },
);

/** Mounts the source workbook in the actual Calc workbench. @param workbook - Optional pinned ODS workbook. @returns Calc session. */
function mount(workbook?: ScDocument) {
  session = createCalcSession();
  if (workbook)
    session.controller.shell.ReplaceDocument(
      workbook,
      createDocument({ id: "goal-seek", suiteId: "calc", title: "Goal Seek" }),
      { kind: "input", name: "goalSeek.ods", source: { kind: "external", reference: {} } },
    );
  render(<CalcWorkbench {...session} />);
  return session;
}

/** Opens the original Goal Seek child through the Tools menu. @returns Active native modeless dialog queries. */
function open() {
  fireEvent.click(screen.getByRole("menuitem", { name: "Tools" }));
  fireEvent.click(screen.getByRole("menuitem", { name: /^Goal Seek/u }));
  return within(screen.getByRole("dialog", { name: "Goal Seek" }));
}

/** Clicks a native child response and drains its continuation. @param dialog - Current query scope. @param answer - Native button. @returns Completion. */
async function click(dialog: ReturnType<typeof within>, answer: string): Promise<void> {
  await act(
    /** Routes one actual dialog response. @returns Completion. */ async () =>
      fireEvent.click(dialog.getByRole("button", { name: answer })),
  );
}

it("ports the original Goal Seek UI fixture with confirmation, native Undo and remembered settings", /** Exercises the pinned source UI workflow and default No. @returns Completion. */ async () => {
  const doc = await readOdsDocument(
    new Uint8Array(
      readFileSync("../../vendor/libreoffice-reference/sc/qa/uitest/data/goalSeek.ods"),
    ),
  );
  const current = mount(doc);
  const variable = new ScAddress(1, 0, 0);
  const formula = new ScAddress(1, 3, 0);
  act(
    /** Points at the fixture's original formula cell. @returns Nothing. */ () =>
      current.controller.Select(1, 3),
  );
  const dialog = open();
  expect(dialog.getByRole("textbox", { name: /^Formula cell/u })).toHaveValue("$B$4");
  expect(current.frame.GetDispatcher().QueryDispatch(".uno:GoalSeekDialog")?.slot.slotId).toBe(
    26153,
  );
  fireEvent.change(dialog.getByRole("textbox", { name: /^Target value/u }), {
    target: { value: "15000" },
  });
  fireEvent.change(dialog.getByRole("textbox", { name: /^Variable cell/u }), {
    target: { value: "B1" },
  });
  await click(dialog, "OK");
  let question = within(screen.getByRole("alertdialog", { name: "Vite Office Calc" }));
  expect(question.getByText(/^Goal Seek succeeded/u)).toBeInTheDocument();
  expect(question.getByRole("button", { name: "No" })).toHaveFocus();
  expect(question.getByRole("button", { name: "No" })).toHaveClass("office-dialog-primary");
  expect(question.getByRole("button", { name: "Yes" })).not.toHaveClass("office-dialog-primary");
  expect(doc.GetValue(variable)).toBe(100000);
  expect(doc.GetValue(formula)).toBe(7500);
  await click(question, "Yes");
  expect(doc.GetValue(variable)).toBe(200000);
  expect(doc.GetValue(formula)).toBe(15000);
  act(
    /** Undoes the accepted native numeric entry. @returns Nothing. */ () => {
      current.frame.GetDispatcher().Execute(".uno:Undo");
    },
  );
  expect(doc.GetValue(variable)).toBe(100000);
  expect(doc.GetValue(formula)).toBe(7500);
  const reopened = open();
  expect(reopened.getByRole("textbox", { name: /^Formula cell/u })).toHaveValue("$B$4");
  expect(reopened.getByRole("textbox", { name: /^Target value/u })).toHaveValue("15000");
  expect(reopened.getByRole("textbox", { name: /^Variable cell/u })).toHaveValue("$B$1");
  await click(reopened, "OK");
  question = within(screen.getByRole("alertdialog", { name: "Vite Office Calc" }));
  const no = question.getByRole("button", { name: "No" });
  fireEvent.keyDown(no, { key: "Enter" });
  expect(no).toHaveFocus();
  await act(
    /** Releases the default negative response. @returns Completion. */ async () =>
      fireEvent.keyUp(no, { key: "Enter" }),
  );
  expect(no).not.toBeInTheDocument();
  expect(doc.GetValue(variable)).toBe(100000);
  expect(doc.GetValue(formula)).toBe(7500);
});

it("uses native validation order and actual worksheet picking before showing a closest-value question", /** Exercises all three dialog widgets and the original failure/admission sequence. @returns Completion. */ async () => {
  const current = mount();
  act(
    /** Enters one independent formula and a trial cell. @returns Nothing. */ () => {
      current.controller.Select(0, 0);
      current.controller.EnterString("=5");
      current.controller.Select(1, 0);
      current.controller.EnterString("10");
      current.controller.Select(0, 0);
    },
  );
  const dialog = open();
  const target = dialog.getByRole("textbox", { name: /^Target value/u });
  fireEvent.change(target, { target: { value: "invalid" } });
  await click(dialog, "OK");
  let warning = within(screen.getByRole("alertdialog", { name: "Goal Seek" }));
  expect(warning.getByText("Undefined name for variable cell.")).toBeInTheDocument();
  const attempted = current.controller.shell.GetDocument().GetGoalSeekSettings();
  expect([attempted.bDefined, attempted.sTargetValue]).toEqual([true, "invalid"]);
  await click(warning, "OK");
  expect(target).toHaveFocus();
  fireEvent.click(dialog.getByRole("button", { name: "Select variable cell" }));
  const cell = screen.getByRole("gridcell", { name: /^B1(?:\s|$)/u });
  fireEvent.pointerDown(cell, { button: 0, pointerId: 34 });
  fireEvent.pointerUp(window, { pointerId: 34 });
  expect(dialog.getByRole("textbox", { name: /^Variable cell/u })).toHaveValue("$B$1");
  expect(dialog.queryByRole("button", { name: "OK" })).toBeNull();
  fireEvent.click(dialog.getByRole("button", { name: "Expand dialog" }));
  await click(dialog, "OK");
  warning = within(screen.getByRole("alertdialog", { name: "Goal Seek" }));
  expect(warning.getByText("Invalid target value.")).toBeInTheDocument();
  await click(warning, "OK");
  fireEvent.change(dialog.getByRole("textbox", { name: /^Target value/u }), {
    target: { value: "9" },
  });
  await click(dialog, "OK");
  const question = within(screen.getByRole("alertdialog", { name: "Vite Office Calc" }));
  expect(question.getByText(/^Goal Seek failed./u)).toBeInTheDocument();
  await click(question, "No");
  expect(current.controller.shell.GetDocument().GetValue(new ScAddress(1, 0, 0))).toBe(10);
});

it("picks a sheet-qualified reference and lets the plain target field exit reference mode", /** Checks source active-widget and explicit cross-sheet reference behavior. @returns Nothing. */ () => {
  const current = mount();
  const name = unicode("Sheet2");
  try {
    act(
      /** Makes another native tab available to the modeless reference picker. @returns Nothing. */ () => {
        current.controller.shell.GetDocument().InsertTab(1, name);
        current.controller.SyncSheetView();
      },
    );
    const dialog = open();
    fireEvent.click(screen.getByRole("tab", { name: "Sheet2" }));
    const cell = screen.getByRole("gridcell", { name: /^A1(?:\s|$)/u });
    fireEvent.pointerDown(cell, { button: 0, pointerId: 34 });
    fireEvent.pointerUp(window, { pointerId: 34 });
    expect(dialog.getByRole("textbox", { name: /^Formula cell/u })).toHaveValue("$Sheet2.$A$1");
    fireEvent.focus(dialog.getByRole("textbox", { name: /^Target value/u }));
    const ordinary = screen.getByRole("gridcell", { name: /^B2(?:\s|$)/u });
    fireEvent.pointerDown(ordinary, { button: 0, pointerId: 35 });
    fireEvent.pointerUp(window, { pointerId: 35 });
    expect(current.controller.Position().GetVars()).toEqual([1, 1, 1]);
    expect(dialog.getByRole("textbox", { name: /^Formula cell/u })).toHaveValue("$Sheet2.$A$1");
  } finally {
    name.dispose();
  }
});
