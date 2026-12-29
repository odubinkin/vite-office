/** @fileoverview Original Calc Fill Random Numbers dialog and bulk worksheet history. */
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { text, unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange } from "../../inc/address";
import type { ScDocument } from "../../inc/document";
import { ScRandomNumberGeneratorDialog } from "../../source/ui/StatisticsDialogs/RandomNumberGeneratorDialog";
import {
  CreateRandomSampler,
  RandomDistribution,
} from "../../source/ui/StatisticsDialogs/random-distributions";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

let session: ReturnType<typeof createCalcSession> | undefined;

afterEach(
  /** Closes the modeless child before releasing the original workbook. @returns Nothing. */ () => {
    cleanup();
    session?.Close();
    session = undefined;
  },
);

/** Creates the original worksheet and selects a native range. @param ui - Whether to render the Calc workbench. @returns Active workbook. */
function mount(ui = true): ScDocument {
  session = createCalcSession();
  if (ui) render(<CalcWorkbench {...session} />);
  act(
    /** Marks the original A1:A2 selection. @returns Nothing. */ () => {
      session?.controller.GetViewShell().MarkRange(new ScRange(0, 0, 0, 0, 1, 0), false);
      session?.controller.SyncSheetView();
    },
  );
  return session.controller.shell.GetDocument();
}

/** Dispatches an original Calc UNO slot. @param command - Command name. @returns Completion. */
async function dispatch(command: string): Promise<void> {
  await act(
    /** Flushes the worksheet request and dialog state. @returns Completion. */ async () => {
      session?.frame.GetDispatcher().Execute(".uno:" + command);
    },
  );
}

/** Opens the original modeless generator through its source command. @returns Scoped dialog actions. */
async function open() {
  await dispatch("RandomNumberGeneratorDialog");
  return within(screen.getByRole("dialog", { name: "Random Number Generator" }));
}

/** Reads one original worksheet display value. @param doc - Workbook. @param col - Worksheet column. @param row - Worksheet row. @returns Displayed value. */
function display(doc: ScDocument, col: number, row: number): string {
  const value = doc.GetString(col, row, 0);
  try {
    return text(value);
  } finally {
    value.dispose();
  }
}

/** Enters source text or a formula through the native cell input parser. @param doc - Workbook. @param col - Worksheet column. @param row - Worksheet row. @param value - Source spelling. @returns Nothing. */
function enter(doc: ScDocument, col: number, row: number, value: string): void {
  const source = unicode(value);
  try {
    doc.SetString(col, row, 0, source);
  } finally {
    source.dispose();
  }
}

/** Selects an original numeric distribution. @param dialog - Generator child. @param distribution - Original identifier. @returns Nothing. */
function choose(dialog: Awaited<ReturnType<typeof open>>, distribution: RandomDistribution): void {
  fireEvent.change(dialog.getByRole("combobox", { name: "Distribution:" }), {
    target: { value: String(distribution) },
  });
}

/** Types an original numeric parameter. @param dialog - Generator child. @param name - Source field caption. @param value - Desired value. @returns Nothing. */
function spin(dialog: Awaited<ReturnType<typeof open>>, name: string, value: number): void {
  fireEvent.change(dialog.getByRole("spinbutton", { name }), { target: { value: String(value) } });
}

it("ports fillRandomNumber.py through Uniform Integer, seed, rounding and history", /** Uses the original spinner controls and modeless Close. @returns Completion. */ async () => {
  const doc = mount();
  const dialog = await open();
  expect(dialog.getByRole("combobox", { name: "Distribution:" })).toHaveDisplayValue("Uniform");
  expect(dialog.getByRole("spinbutton", { name: "Minimum" })).toHaveValue(0);
  expect(dialog.getByRole("spinbutton", { name: "Maximum" })).toHaveValue(1);
  expect(dialog.getByRole("spinbutton", { name: "Seed:" })).toBeDisabled();
  expect(dialog.getByRole("spinbutton", { name: "Decimal places:" })).toBeDisabled();
  fireEvent.change(dialog.getByRole("textbox", { name: "Cell range:" }), {
    target: { value: "$Sheet1.$A$1:$A$2" },
  });
  choose(dialog, RandomDistribution.UniformInteger);
  fireEvent.keyDown(dialog.getByRole("spinbutton", { name: "Minimum" }), { key: "ArrowUp" });
  fireEvent.click(dialog.getByRole("button", { name: "Increase Maximum" }));
  fireEvent.click(dialog.getByRole("checkbox", { name: "Enable custom seed" }));
  fireEvent.keyDown(dialog.getByRole("spinbutton", { name: "Seed:" }), { key: "ArrowUp" });
  fireEvent.click(dialog.getByRole("checkbox", { name: "Enable rounding" }));
  fireEvent.keyDown(dialog.getByRole("spinbutton", { name: "Decimal places:" }), {
    key: "ArrowUp",
  });
  fireEvent.click(dialog.getByRole("button", { name: "OK" }));
  const first = display(doc, 0, 0);
  const second = display(doc, 0, 1);
  expect(["1", "2"]).toContain(first);
  expect(["1", "2"]).toContain(second);
  expect(session?.controller.shell.GetUndoManager().GetUndoAction()?.GetComment()).toBe(
    "Random (Uniform Integer)",
  );
  await dispatch("Undo");
  expect(display(doc, 0, 0)).toBe("");
  expect(display(doc, 0, 1)).toBe("");
  await dispatch("Redo");
  expect([display(doc, 0, 0), display(doc, 0, 1)]).toEqual([first, second]);
  await dispatch("Undo");
  fireEvent.click((await open()).getByText("Close", { selector: "button" }));
  expect(display(doc, 0, 0)).toBe("");
});

it("ports tdf80693 with equal Uniform boundaries and grouped Undo", /** Replays the original constant-valued Uniform case. @returns Completion. */ async () => {
  const doc = mount();
  const dialog = await open();
  spin(dialog, "Minimum", 2);
  expect(dialog.getByRole("spinbutton", { name: "Maximum" })).toHaveValue(2);
  spin(dialog, "Maximum", 2);
  fireEvent.click(dialog.getByRole("button", { name: "OK" }));
  expect([doc.GetValue(new ScAddress(0, 0, 0)), doc.GetValue(new ScAddress(0, 1, 0))]).toEqual([
    2, 2,
  ]);
  await dispatch("Undo");
  expect([display(doc, 0, 0), display(doc, 0, 1)]).toEqual(["", ""]);
});

it("keeps Apply modeless while validating and picking a worksheet range", /** Checks range rejection, reference mode and repeated seeded Apply. @returns Completion. */ async () => {
  const doc = mount();
  const dialog = await open();
  const range = dialog.getByRole("textbox", { name: "Cell range:" });
  fireEvent.change(range, { target: { value: "A1:A2;B1:B2" } });
  expect(dialog.getByRole("button", { name: "Apply" })).toBeDisabled();
  fireEvent.click(dialog.getByRole("button", { name: "Select cell range" }));
  const target = screen.getByRole("gridcell", { name: /^B2(?: |$)/u });
  fireEvent.pointerDown(target, { pointerId: 1, button: 0 });
  fireEvent.pointerUp(target, { pointerId: 1, button: 0 });
  fireEvent.click(dialog.getByRole("button", { name: "Expand dialog" }));
  expect(range).toHaveValue("$Sheet1.$B$2");
  fireEvent.click(dialog.getByRole("checkbox", { name: "Enable custom seed" }));
  spin(dialog, "Seed:", 16);
  fireEvent.click(dialog.getByRole("button", { name: "Apply" }));
  const first = doc.GetValue(new ScAddress(1, 1, 0));
  expect(first).toBeGreaterThanOrEqual(0);
  expect(first).toBeLessThan(1);
  expect(dialog.getByRole("button", { name: "Apply" })).toBeVisible();
  fireEvent.click(dialog.getByRole("button", { name: "Apply" }));
  expect(doc.GetValue(new ScAddress(1, 1, 0))).toBe(first);
  await dispatch("RandomNumberGeneratorDialog");
  expect(screen.queryByRole("dialog", { name: "Random Number Generator" })).toBeNull();
  await dispatch("Undo");
  expect(doc.GetValue(new ScAddress(1, 1, 0))).toBe(first);
  await dispatch("Undo");
  expect(display(doc, 1, 1)).toBe("");
});

it("retains the original distribution-dependent fields and decimal place cast", /** Exercises the source widget transitions and high decimal rounding. @returns Completion. */ async () => {
  const doc = mount();
  const dialog = await open();
  for (const [distribution, first, second] of [
    [RandomDistribution.Normal, "Mean", "Standard Deviation"],
    [RandomDistribution.Cauchy, "Median", "Sigma"],
    [RandomDistribution.Bernoulli, "p Value", undefined],
    [RandomDistribution.Binomial, "p Value", "Number of Trials"],
    [RandomDistribution.ChiSquared, "nu Value", undefined],
    [RandomDistribution.Geometric, "p Value", undefined],
    [RandomDistribution.NegativeBinomial, "p Value", "Number of Trials"],
    [RandomDistribution.Poisson, "Mean", undefined],
  ] as const) {
    choose(dialog, distribution);
    expect(dialog.getByRole("spinbutton", { name: first })).toBeVisible();
    if (second) expect(dialog.getByRole("spinbutton", { name: second })).toBeVisible();
    expect(dialog.getAllByRole("spinbutton")).toHaveLength(second ? 4 : 3);
  }
  expect(dialog.getByRole("spinbutton", { name: "Mean" })).toHaveValue(1);
  choose(dialog, RandomDistribution.Uniform);
  spin(dialog, "Minimum", 123);
  fireEvent.click(dialog.getByRole("checkbox", { name: "Enable rounding" }));
  spin(dialog, "Decimal places:", 255);
  fireEvent.click(dialog.getByRole("button", { name: "OK" }));
  expect(doc.GetValue(new ScAddress(0, 0, 0))).toBe(120);
});

it("writes each sheet, column and row in source order and restores formula and note ownership", /** Checks a modeless draft spanning two worksheets through native bulk history. @returns Completion. */ async () => {
  const doc = mount(false);
  const source = session?.controller;
  if (!source) throw new Error("Missing source worksheet");
  const name = unicode("Sheet2");
  try {
    doc.InsertTab(1, name);
  } finally {
    name.dispose();
  }
  enter(doc, 0, 0, "4");
  enter(doc, 0, 1, "=A1*2");
  enter(doc, 3, 0, "=A2");
  const origin = new ScAddress(0, 0, 0);
  const note = doc.GetOrCreateNote(origin);
  note?.SetText(origin, "Original note");
  doc.SetNumberFormat(origin, 2);

  const model = new ScRandomNumberGeneratorDialog(source.viewData);
  const range = new ScRange(0, 0, 0, 1, 1, 1);
  model.SetReference(range);
  model.SetRangeText(model.rangeText);
  expect(model.range?.equals(range)).toBe(true);
  model.EnableSeed(true);
  model.SetSeed(8245);
  expect(model.GenerateNumbers(source.shell)).toBe(true);
  const sample = CreateRandomSampler(RandomDistribution.Uniform, 0, 1, 8245);
  for (let tab = 0; tab <= 1; tab++)
    for (let col = 0; col <= 1; col++)
      for (let row = 0; row <= 1; row++)
        expect(doc.GetValue(new ScAddress(col, row, tab))).toBe(sample());
  expect(doc.GetValue(new ScAddress(3, 0, 0))).toBe(doc.GetValue(new ScAddress(0, 1, 0)));
  expect(doc.GetNote(origin)).toBe(note);
  expect(doc.GetNumberFormat(0, 0, 0)).toBe(2);
  const broadcast = vi.spyOn(doc, "BroadcastCells");
  await dispatch("Undo");
  expect(
    broadcast.mock.calls.some(
      /** Checks the original range notification including the following row. @param call - Broadcast arguments. @returns Whether the trailing row was included. */
      ([changed]) => changed.aStart.Row() === 0 && changed.aEnd.Row() === 2,
    ),
  ).toBe(true);
  broadcast.mockRestore();
  expect(display(doc, 0, 0)).toBe("4.00");
  expect(doc.GetValue(new ScAddress(0, 1, 0))).toBe(8);
  expect(doc.GetValue(new ScAddress(3, 0, 0))).toBe(8);
  expect(doc.GetNote(origin)).toBe(note);
});
