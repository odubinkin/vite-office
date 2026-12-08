/** @fileoverview Original Calc Clone Formatting brush and tdf167042 workbook. */
import { readFileSync } from "node:fs";
import { act, fireEvent, screen, within } from "@testing-library/react";
import { assert, expect, it, vi } from "vitest";
import { SvxWeightItem } from "../../../editeng/inc/wghtitem";
import { createCalcClipboardFixture } from "../../../test/calc-clipboard-fixture";
import { FontWeight } from "../../../tools/inc/fontenum";
import { ScAddress, ScRange } from "../../inc/address";
import type { ScDocument } from "../../inc/document";
import { ScPatternAttr } from "../../inc/patattr";
import { ATTR_FONT_WEIGHT } from "../../inc/scitems";
import { ScTableProtection } from "../../source/core/data/tabprotection";
import { readOdsDocument } from "../../source/filter/xml/xmlwrap";

const { mount, grid, select, dispatcher, transfer, browserClipboard } =
  createCalcClipboardFixture();
const url = ".uno:FormatPaintbrush";

/** Looks up the original toolbar control. @returns Clone Formatting button. */
function toolbarBrush(): HTMLElement {
  return within(screen.getByRole("toolbar", { name: "Calc standard toolbar" })).getByRole(
    "button",
    { name: "Clone Formatting" },
  );
}

/** Finishes a real worksheet mouse gesture and flushes paste completion. @param from - Initial cell name. @param to - Final cell name. @returns Completion. */
async function apply(from: string, to = from): Promise<void> {
  const start = screen.getByRole("gridcell", { name: new RegExp(`^${from}(?:\\s|$)`, "u") });
  const end = screen.getByRole("gridcell", { name: new RegExp(`^${to}(?:\\s|$)`, "u") });
  await act(
    /** Sends a left-pointer selection to the grid. @returns Completion. */ async () => {
      fireEvent.pointerDown(start, { button: 0, pointerId: 1, clientX: 50, clientY: 30 });
      if (start !== end) fireEvent.pointerMove(end, { pointerId: 1, clientX: 120, clientY: 70 });
      fireEvent.pointerUp(end, {
        pointerId: 1,
        clientX: start === end ? 50 : 120,
        clientY: start === end ? 30 : 70,
      });
    },
  );
}

/** Applies bold using the native cell pattern. @param doc - Workbook. @param col - Source column. @param row - Source row. @returns Nothing. */
function makeBold(doc: ScDocument, col: number, row = 0): void {
  const pattern = new ScPatternAttr(doc.getCellAttributeHelper());
  pattern.ItemSetPut(new SvxWeightItem(FontWeight.WEIGHT_BOLD, ATTR_FONT_WEIGHT));
  doc.ApplyPatternAreaTab(col, row, col, row, 0, pattern);
}

/** Reads the native weight stored on the original worksheet. @param doc - Workbook. @param col - Column. @param row - Row. @returns Weight. */
function weight(doc: ScDocument, col: number, row = 0): FontWeight {
  const pattern = doc.GetPattern(new ScAddress(col, row));
  assert(pattern);
  return (pattern.GetItem(ATTR_FONT_WEIGHT) as SvxWeightItem).GetWeight();
}

/** Executes a command and its native state publication. @param command - Original slot. @param args - Typed browser argument. @returns Completion. */
async function dispatch(command: string, args?: unknown): Promise<void> {
  await act(
    /** Flushes the command dispatch. @returns Completion. */ async () => {
      const result = dispatcher().Execute(command, args);
      if (result.status === "executed") await result.value;
    },
  );
}

it("ports tdf167042 from the pinned workbook and preserves destination notes on undo and redo", /** Runs the native B1-to-A1 formatting operation. @returns Completion. */ async () => {
  const controller = mount();
  const shell = controller.shell;
  const bytes = new Uint8Array(
    readFileSync("../../vendor/libreoffice-reference/sc/qa/unit/tiledrendering/data/tdf167042.ods"),
  );
  const file = new File([bytes], "tdf167042.ods");
  const doc = await readOdsDocument(bytes);
  act(
    /** Installs the actual workbook from the pinned Regression fixture. @returns Nothing. */ () => {
      shell.ReplaceDocument(doc, shell.GetDocumentState(), {
        kind: "input",
        name: "tdf167042.ods",
        filterId: "calc8",
        source: { kind: "external", reference: file },
      });
    },
  );
  const target = new ScAddress();
  expect(doc.GetNote(target)?.GetText()).toBe("test1");
  expect(weight(doc, 1)).toBe(FontWeight.WEIGHT_BOLD);
  const original = weight(doc, 0);
  doc.SetValue(target, 47);
  select("B1");
  expect(dispatcher().QueryDispatch(url)?.slot.slotId).toBe(5715);
  await dispatch(url, { PersistentCopy: false });
  expect(toolbarBrush()).toHaveAttribute("aria-pressed", "true");
  expect(grid()).toHaveAttribute("data-calc-paintbrush", "true");
  await apply("A1");
  expect(weight(doc, 0)).toBe(FontWeight.WEIGHT_BOLD);
  expect(doc.GetNote(target)?.GetText()).toBe("test1");
  expect(doc.GetValue(target)).toBe(47);
  expect(toolbarBrush()).toHaveAttribute("aria-pressed", "false");
  await dispatch(".uno:Undo");
  expect(weight(doc, 0)).toBe(original);
  expect(doc.GetNote(target)?.GetText()).toBe("test1");
  await dispatch(".uno:Redo");
  expect(weight(doc, 0)).toBe(FontWeight.WEIGHT_BOLD);
  expect(doc.GetNote(target)?.GetText()).toBe("test1");
  expect(doc.GetValue(target)).toBe(47);
});

it("preserves the toolbar click interval, uses a one-shot brush, and protects the host clipboard", /** Tests the original one-shot mode from the real toolbar. @returns Completion. */ async () => {
  const c = mount();
  const doc = c.shell.GetDocument();
  doc.SetValue(new ScAddress(3, 0), 21);
  makeBold(doc, 1);
  const native = transfer();
  const clipboard = browserClipboard(native);
  select("D1");
  fireEvent.copy(grid(), { clipboardData: native });
  expect(native.getData("text/plain")).toBe("21");
  select("B1");
  vi.useFakeTimers();
  try {
    const button = toolbarBrush();
    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-pressed", "false");
    act(
      /** Lets the original VCL double-click interval elapse. @returns Nothing. */ () => {
        vi.advanceTimersByTime(500);
      },
    );
    expect(button).toHaveAttribute("aria-pressed", "true");
  } finally {
    vi.useRealTimers();
  }
  await apply("A2", "B2");
  expect(weight(doc, 0, 1)).toBe(FontWeight.WEIGHT_BOLD);
  expect(weight(doc, 1, 1)).toBe(FontWeight.WEIGHT_BOLD);
  expect(toolbarBrush()).toHaveAttribute("aria-pressed", "false");
  expect(clipboard.writeText).not.toHaveBeenCalled();
  expect(native.getData("text/plain")).toBe("21");
  select("D2");
  await dispatch(".uno:Paste");
  expect(doc.GetValue(new ScAddress(3, 1))).toBe(21);
});

it("keeps the double-click brush across gestures and cancels it on Escape", /** Uses the persistent toolbar argument and excludes cancelled gestures. @returns Completion. */ async () => {
  const c = mount();
  const doc = c.shell.GetDocument();
  makeBold(doc, 1);
  select("B1");
  vi.useFakeTimers();
  try {
    const button = toolbarBrush();
    fireEvent.click(button);
    fireEvent.click(button);
    fireEvent.doubleClick(button);
    expect(button).toHaveAttribute("aria-pressed", "true");
    act(
      /** Ensures no delayed single click cancels the locked brush. @returns Nothing. */ () => {
        vi.advanceTimersByTime(500);
      },
    );
    expect(c.GetViewShell().IsPaintBrushLocked()).toBe(true);
  } finally {
    vi.useRealTimers();
  }
  const first = screen.getByRole("gridcell", { name: "A1" });
  fireEvent.pointerDown(first, { pointerId: 2, button: 0 });
  fireEvent.pointerCancel(first, { pointerId: 2 });
  expect(weight(doc, 0)).not.toBe(FontWeight.WEIGHT_BOLD);
  await apply("A1");
  await apply("A2");
  expect(weight(doc, 0)).toBe(FontWeight.WEIGHT_BOLD);
  expect(weight(doc, 0, 1)).toBe(FontWeight.WEIGHT_BOLD);
  expect(toolbarBrush()).toHaveAttribute("aria-pressed", "true");
  fireEvent.keyDown(toolbarBrush(), { key: "Escape", code: "Escape" });
  expect(toolbarBrush()).toHaveAttribute("aria-pressed", "false");
  await apply("A3");
  expect(weight(doc, 0, 2)).not.toBe(FontWeight.WEIGHT_BOLD);
});

it("uses the current cell for a disjoint source and refuses protected destination changes", /** Checks native mark collapse, paste admission and edit mode state. @returns Completion. */ async () => {
  const c = mount();
  const doc = c.shell.GetDocument();
  makeBold(doc, 1);
  select("B1");
  const mark = c.viewData.GetMarkData();
  act(
    /** Creates disjoint marks without moving the active cell. @returns Nothing. */ () => {
      mark.SetMultiMarkArea(new ScRange(3, 0, 0));
      mark.SetMultiMarkArea(new ScRange(3, 2, 0));
      c.SyncSheetView();
    },
  );
  await dispatch(url);
  expect(mark.IsMultiMarked()).toBe(false);
  expect(c.GetViewShell().GetBrushDocument()?.GetClipParam().getWholeRange().aStart.Col()).toBe(1);
  const sheet = doc.FetchTable(0);
  assert(sheet);
  const protection = new ScTableProtection();
  protection.setProtected(true);
  sheet.SetProtection(protection);
  await apply("A1");
  expect(weight(doc, 0)).not.toBe(FontWeight.WEIGHT_BOLD);
  expect(toolbarBrush()).toHaveAttribute("aria-pressed", "false");
  expect(c.shell.GetUndoManager().GetUndoActionCount()).toBe(0);
  sheet.SetProtection(undefined);
  fireEvent.keyDown(grid(), { key: "F2", code: "F2" });
  expect(toolbarBrush()).toBeDisabled();
});
