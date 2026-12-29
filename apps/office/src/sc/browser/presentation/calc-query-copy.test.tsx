/** @fileoverview Native Standard Filter destination query, copied cells and history. */
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { FormulaGrammar } from "../../../formula/inc/grammar";
import { SvxBrushItem } from "../../../editeng/inc/brushitem";
import { text, unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { Color } from "../../../tools/inc/color";
import type { ScDocument } from "../../inc/document";
import { ScAddress, ScRange } from "../../inc/address";
import { ATTR_BACKGROUND } from "../../inc/scitems";
import { readOdsDocument, writeOdsDocument } from "../../source/filter/xml/xmlwrap";
import { ScDBData } from "../../source/core/tool/dbdata";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

let session: ReturnType<typeof createCalcSession> | undefined;

afterEach(
  /** Disposes the actual Calc session following each test. @returns Nothing. */ () => {
    cleanup();
    session?.Close();
    session = undefined;
  },
);

/** Sets up the original representative Standard Filter source on the first sheet. @param nextSheet - Whether to include a second sheet. @returns Live Calc session. */
function mount(nextSheet = false) {
  session = createCalcSession();
  const { controller } = session;
  if (nextSheet) {
    controller.InsertSheet();
    controller.SelectTab(0);
  }
  const source = [
    ["a", "b", "computed"],
    ["1", "2", "=B2*2"],
    ["2", "3", "=B3*2"],
    ["3", "4", "=B4*2"],
  ];
  for (const [row, entries] of source.entries()) {
    for (const [column, value] of entries.entries()) {
      controller.Select(column, row);
      expect(controller.EnterString(value)).toBe(true);
    }
  }
  controller.Select(0, 0);
  render(<CalcWorkbench {...session} />);
  return session;
}

/** Opens the modeless Standard Filter. @returns Current dialog controls. */
async function open() {
  await act(
    /** Starts the real native slot. @returns Nothing. */ async () => {
      void session?.frame.GetDispatcher().Execute(".uno:DataFilterStandardFilter");
    },
  );
  return within(screen.getByRole("dialog", { name: "Standard Filter" }));
}

/** Applies the representative native OR conditions and activates the output address. @param dialog - Active editor. @returns Destination edit. */
function configure(dialog: Awaited<ReturnType<typeof open>>) {
  fireEvent.change(dialog.getByRole("combobox", { name: "Value 1" }), { target: { value: "1" } });
  fireEvent.change(dialog.getByRole("combobox", { name: "Operator 2" }), {
    target: { value: "1" },
  });
  fireEvent.change(dialog.getByRole("combobox", { name: "Field name 2" }), {
    target: { value: "1" },
  });
  fireEvent.change(dialog.getByRole("combobox", { name: "Value 2" }), { target: { value: "3" } });
  fireEvent.click(dialog.getByText("Options"));
  fireEvent.click(dialog.getByRole("checkbox", { name: "Copy results to:" }));
  return dialog.getByRole("textbox", { name: "Copy results to" });
}

/** Writes a cell using the actual document input path. @param col - Column. @param row - Row. @param tab - Sheet. @param value - Text or formula. @returns Nothing. */
function write(col: number, row: number, tab: number, value: string): void {
  const source = unicode(value);
  try {
    session?.controller.shell.GetDocument().SetString(new ScAddress(col, row, tab), source);
  } finally {
    source.dispose();
  }
}

/** Reads a stored string without coercing empty cells to strings. @param doc - Workbook. @param position - Test address. @returns Original text, if present. */
function readText(doc: ScDocument, position: ScAddress): string | undefined {
  const value = doc.GetRefCellValue(position).getSharedString();
  return value ? text(value.getString()) : undefined;
}

/** Accepts the active Standard Filter child. @param dialog - Active editor. @returns Completion. */
async function accept(dialog: Awaited<ReturnType<typeof open>>): Promise<void> {
  await act(
    /** Accepts the native query descriptor. @returns Click result. */ async () =>
      fireEvent.click(dialog.getByRole("button", { name: "OK" })),
  );
}

it("ports Standard Filter Copy Results to the same sheet with relative formulas, patterns and Undo", /** Replays the native same-sheet row output and existing cell overwrite. @returns Completion. */ async () => {
  const { controller } = mount();
  const doc = controller.shell.GetDocument();
  write(6, 1, 0, "Before");
  doc.ApplyAttr(1, 1, 0, new SvxBrushItem(new Color(0x96cab1), ATTR_BACKGROUND));
  const dialog = await open();
  fireEvent.change(configure(dialog), { target: { value: "F1" } });
  await accept(dialog);

  expect(readText(doc, new ScAddress(5, 0, 0))).toBe("a");
  expect(doc.GetValue(new ScAddress(5, 1, 0))).toBe(1);
  expect(doc.GetValue(new ScAddress(5, 2, 0))).toBe(2);
  expect(doc.GetValue(new ScAddress(7, 1, 0))).toBe(4);
  expect(doc.GetValue(new ScAddress(7, 2, 0))).toBe(6);
  const formula = doc
    .GetFormulaCell(new ScAddress(7, 2, 0))
    ?.GetFormula(FormulaGrammar.Grammar.GRAM_NATIVE);
  try {
    expect(formula && text(formula)).toBe("=G3*2");
  } finally {
    formula?.dispose();
  }
  expect(
    (doc.GetPattern(new ScAddress(6, 1, 0))?.GetItem(ATTR_BACKGROUND) as SvxBrushItem).GetColor(),
  ).toEqual(new Color(0x96cab1));
  expect(doc.RowFiltered(3, 0)).toBe(false);

  act(
    /** Restores the destination while retaining the source sheet rows. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
    },
  );
  expect(readText(doc, new ScAddress(6, 1, 0))).toBe("Before");
  expect(doc.GetRefCellValue(new ScAddress(7, 2, 0)).isEmpty()).toBe(true);
  act(
    /** Recalculates the original copy operation through query history. @returns Nothing. */ () => {
      expect(controller.Redo()).toBe(true);
    },
  );
  expect(doc.GetValue(new ScAddress(7, 2, 0))).toBe(6);
});

it("ports the next-sheet named destination, keeps its formatting and persists the source query", /** Uses a fixed existing result set and reopens the stored source criteria in ODS. @returns Completion. */ async () => {
  const { controller } = mount(true);
  const doc = controller.shell.GetDocument();
  const target = new ScDBData("Results", new ScRange(5, 0, 1, 7, 5, 1), true, true);
  target.SetKeepFmt(true);
  doc.GetDBCollection().getNamedDBs().insert(target);
  doc.ApplyAttr(5, 1, 1, new SvxBrushItem(new Color(0xe38e16), ATTR_BACKGROUND));
  write(5, 5, 1, "Old result");
  const dialog = await open();
  const address = configure(dialog);
  const named = dialog.getByRole("combobox", { name: "Destination range" });
  fireEvent.change(named, {
    target: {
      value: (within(named).getByRole("option", { name: "Results" }) as HTMLOptionElement).value,
    },
  });
  expect(address).toHaveValue("$Sheet2.$F$1");
  await accept(dialog);
  expect(controller.viewData.GetTabNumber()).toBe(1);
  expect(doc.GetValue(new ScAddress(5, 2, 1))).toBe(2);
  expect(doc.GetValue(new ScAddress(7, 2, 1))).toBe(6);
  expect(doc.GetRefCellValue(new ScAddress(5, 5, 1)).isEmpty()).toBe(true);
  expect(target.GetArea()).toEqual(new ScRange(5, 0, 1, 7, 2, 1));
  expect(
    (doc.GetPattern(new ScAddress(5, 2, 1))?.GetItem(ATTR_BACKGROUND) as SvxBrushItem).GetColor(),
  ).toEqual(new Color(0xe38e16));
  const model = doc.GetAnonymousDBData(0)?.GetQueryParam();
  expect(model).toMatchObject({
    bInplace: false,
    bDestPers: true,
    nDestTab: 1,
    nDestCol: 5,
    nDestRow: 0,
  });
  const reopened = await readOdsDocument(await writeOdsDocument(doc));
  try {
    expect(reopened.GetAnonymousDBData(0)?.GetQueryParam()).toMatchObject({
      bInplace: false,
      nDestTab: 1,
    });
    expect(reopened.GetValue(new ScAddress(7, 2, 1))).toBe(6);
  } finally {
    reopened.Dispose();
  }
  act(
    /** Restores the source sheet and the old named destination. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
    },
  );
  expect(controller.viewData.GetTabNumber()).toBe(0);
  expect(readText(doc, new ScAddress(5, 5, 1))).toBe("Old result");
  act(
    /** Reopens the copied range after repeating the original query. @returns Nothing. */ () => {
      expect(controller.Redo()).toBe(true);
    },
  );
  expect(controller.viewData.GetTabNumber()).toBe(1);
  expect(doc.GetValue(new ScAddress(7, 2, 1))).toBe(6);
});

it("picks a result cell on another sheet and runs with Keep filter criteria off", /** Exercises the original sheet reference picker and nonpersistent query. @returns Completion. */ async () => {
  const { controller } = mount(true);
  const doc = controller.shell.GetDocument();
  const dialog = await open();
  const address = configure(dialog);
  fireEvent.click(dialog.getByRole("checkbox", { name: "Keep filter criteria" }));
  fireEvent.click(dialog.getByRole("button", { name: "Pick destination" }));
  fireEvent.click(screen.getByRole("tab", { name: "Sheet2" }));
  const picked = screen.getByRole("gridcell", { name: /^B2(?:\s|$)/u });
  fireEvent.pointerDown(picked, { pointerId: 1, button: 0 });
  fireEvent.pointerUp(picked, { pointerId: 1, button: 0 });
  expect(address).toHaveValue("$Sheet2.$B$2");
  expect(dialog.queryByRole("button", { name: "OK" })).toBeNull();
  fireEvent.keyDown(address, { key: "Enter" });
  expect(address).toHaveFocus();
  await accept(dialog);
  expect(doc.GetValue(new ScAddress(1, 2, 1))).toBe(1);
  expect(doc.GetValue(new ScAddress(3, 3, 1))).toBe(6);
  expect(doc.GetAnonymousDBData(0)?.GetQueryParam().entries).toHaveLength(0);
});

it("keeps an invalid destination editable and preserves the native range-text fallback", /** Verifies the original mismatch between the destination validator and output address parser. @returns Completion. */ async () => {
  const { controller } = mount();
  const doc = controller.shell.GetDocument();
  const dialog = await open();
  const address = configure(dialog);
  fireEvent.change(address, { target: { value: "invalid" } });
  await accept(dialog);
  expect(dialog.getByRole("alert")).toHaveTextContent("Enter a valid destination reference");
  expect(address).toHaveFocus();
  fireEvent.change(address, { target: { value: "F1:F5" } });
  await accept(dialog);
  expect(doc.GetRefCellValue(new ScAddress(5, 0, 0)).isEmpty()).toBe(true);
  expect(doc.RowFiltered(3, 0)).toBe(true);
});

it("retains another sheet-local AutoFilter while copying a separate source on the same sheet", /** Exercises the native temporary database route beside an existing AutoFilter. @returns Completion. */ async () => {
  const { controller, frame } = mount();
  const doc = controller.shell.GetDocument();
  await act(
    /** Enables the original filter range on the first table. @returns Dispatch result. */ async () =>
      frame.GetDispatcher().Execute(".uno:DataFilterAutoFilter"),
  );
  const local = doc.GetAnonymousDBData(0);
  write(9, 0, 0, "Group");
  write(10, 0, 0, "Count");
  write(9, 1, 0, "First");
  write(10, 1, 0, "1");
  write(9, 2, 0, "Second");
  write(10, 2, 0, "2");
  act(
    /** Enters a separate source range on the same sheet. @returns Selection result. */ () =>
      controller.Select(9, 0),
  );
  const dialog = await open();
  fireEvent.change(dialog.getByRole("combobox", { name: "Value 1" }), {
    target: { value: "First" },
  });
  fireEvent.click(dialog.getByText("Options"));
  fireEvent.click(dialog.getByRole("checkbox", { name: "Copy results to:" }));
  fireEvent.change(dialog.getByRole("textbox", { name: "Copy results to" }), {
    target: { value: "M1" },
  });
  await accept(dialog);
  expect(doc.GetAnonymousDBData(0)).toBe(local);
  expect(local?.HasAutoFilter()).toBe(true);
  expect(screen.getByRole("button", { name: "AutoFilter A1" })).toBeInTheDocument();
  expect(doc.GetDBCollection().GetDBAtArea(0, 9, 0, 10, 2)?.GetQueryParam().bInplace).toBe(false);
  expect(doc.GetValue(new ScAddress(13, 1, 0))).toBe(1);
});

it("preserves the original missing cell snapshot when copying results to the source origin", /** Records CALC-918 against an isolated workbook. @returns Completion. */ async () => {
  const { controller } = mount();
  const doc = controller.shell.GetDocument();
  const dialog = await open();
  fireEvent.change(configure(dialog), { target: { value: "A1" } });
  await accept(dialog);
  expect(doc.GetValue(new ScAddress(0, 1, 0))).toBe(1);
  act(
    /** Replays the original undo capture rule. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
    },
  );
  expect(doc.GetRefCellValue(new ScAddress(0, 1, 0)).isEmpty()).toBe(true);
});
