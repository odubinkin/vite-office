/** @fileoverview Pinned Calc textCase, testTransliterateText and tdf119162 with mounted native command routing. */
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import type { SvxTableField } from "../../../editeng/inc/flditem";
import { unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { TABLE } from "../../../offapi/com/sun/star/text/textfield/Type";
import { ScAddress, ScRange } from "../../inc/address";
import { CellType, ScInputMode } from "../../inc/global";
import type { ScDocument } from "../../inc/document";
import { ScSetStringParam } from "../../inc/stringutil";
import { ScTableProtection } from "../../source/core/data/tabprotection";
import { createCalcSession } from "../composition/calc-module";
import { cellPresentation } from "../editor/cell-input";
import { CalcWorkbench } from "./calc-workbench";

const rotation = ".uno:ChangeCaseRotateCase";
const upper = ".uno:ChangeCaseToUpper";
const lower = ".uno:ChangeCaseToLower";
let session: ReturnType<typeof createCalcSession> | undefined;

afterEach(
  /** Releases native document and mounted browser resources. @returns Nothing. */ () => {
    cleanup();
    session?.Close();
    session = undefined;
  },
);

/** Mounts a session with the actual frame and optional workbench. @param mounted - Whether to mount the browser UI. @returns Native session. */
function start(mounted = false) {
  session = createCalcSession();
  if (mounted) render(<CalcWorkbench {...session} />);
  return session;
}

/** Stores text through the original cell APIs. @param doc - Native document. @param address - Target cell. @param value - Source cell input. @param literal - Preserve literal text. @returns Nothing. */
function put(doc: ScDocument, address: ScAddress, value: string, literal = true): void {
  const source = unicode(value);
  const param = new ScSetStringParam();
  if (literal) param.setTextInput();
  try {
    doc.SetString(address, source, literal ? param : undefined);
  } finally {
    source.dispose();
  }
}

/** Executes the source Format > Text menu entry. @param label - Pinned English menu label. @returns Nothing. */
function choose(label: string): void {
  fireEvent.click(screen.getByRole("menuitem", { name: "Format" }));
  fireEvent.click(screen.getByRole("menuitem", { name: "Text" }));
  fireEvent.click(screen.getByRole("menuitem", { name: label }));
}

it("ports the textCase worksheet matrix and skips holes, numbers and formulas", /** Replays source cases for rectangular and disjoint marks. @returns Nothing. */ () => {
  const { controller, frame } = start();
  const disp = frame.GetDispatcher();
  const doc = controller.shell.GetDocument();
  const entries = [
    new ScAddress(0, 0, 0),
    new ScAddress(0, 1, 0),
    new ScAddress(0, 2, 0),
    new ScAddress(0, 3, 0),
    new ScAddress(0, 4, 0),
  ] as const;
  put(doc, entries[0], "hello world");
  put(doc, entries[1], "libre office");
  put(doc, entries[3], "free suite");
  const formula = new ScAddress(1, 0, 0),
    number = new ScAddress(1, 1, 0);
  put(doc, formula, '="mixed Case"', false);
  doc.SetValue(number, 23);
  const cases = [
    ["ChangeCaseToTitleCase", ["Hello World", "Libre Office", "", "Free Suite", ""]],
    ["ChangeCaseToSentenceCase", ["Hello world", "Libre office", "", "Free suite", ""]],
    ["ChangeCaseToToggleCase", ["hELLO WORLD", "lIBRE OFFICE", "", "fREE SUITE", ""]],
    ["ChangeCaseToUpper", ["HELLO WORLD", "LIBRE OFFICE", "", "FREE SUITE", ""]],
    ["ChangeCaseToLower", ["hello world", "libre office", "", "free suite", ""]],
  ] as const;
  const marks = controller.viewData.GetMarkData();
  marks.SetMarkArea(new ScRange(0, 0, 0, 1, 3, 0));
  for (const contiguous of [true, false]) {
    if (!contiguous) {
      marks.ResetMark();
      marks.SetMultiMarkArea(new ScRange(0, 0, 0, 0, 1, 0), true);
      marks.SetMultiMarkArea(new ScRange(0, 3, 0, 0, 4, 0), true);
    }
    for (const [command, expected] of cases) {
      expect(disp.Execute(".uno:" + command).status).toBe("executed");
      expect(
        entries.map(
          /** Reads the actual stored cell rendering. @param address - Cell. @returns Text. */ (
            address,
          ) => cellPresentation(doc, address).text,
        ),
      ).toEqual(expected);
    }
    expect(disp.Execute(rotation).status).toBe("executed");
    expect(cellPresentation(doc, entries[0]).text).toBe(contiguous ? "Hello World" : "Hello world");
  }
  expect(doc.GetRefCellValue(formula).getType()).toBe(CellType.CELLTYPE_FORMULA);
  expect(doc.GetValue(number)).toBe(23);
});

it("ports the worksheet undo and redo of a marked block", /** Replays Calc's native testTransliterateText and validates source repeat. @returns Nothing. */ () => {
  const { controller, frame } = start();
  const doc = controller.shell.GetDocument();
  const marks = controller.viewData.GetMarkData();
  const names = ["Mike", "Noah", "Oscar"];
  /** Reads the original three workbook cells. @returns Stored values. */
  function current() {
    return names.map(
      /** Reads the corresponding stored string. @param _name - Expected name. @param row - Row. @returns Cell text. */ (
        _name,
        row,
      ) => cellPresentation(doc, new ScAddress(0, row, 0)).text,
    );
  }
  names.forEach(
    /** Stores the three original fixture strings. @param name - Text. @param row - Row. @returns Nothing. */ (
      name,
      row,
    ) => put(doc, new ScAddress(0, row, 0), name),
  );
  marks.SetMarkArea(new ScRange(0, 0, 0, 0, 2, 0));
  frame.GetDispatcher().Execute(upper);
  expect(current()).toEqual(["MIKE", "NOAH", "OSCAR"]);
  expect(controller.shell.GetUndoManager().GetUndoActionCount()).toBe(1);
  expect(controller.Undo()).toBe(true);
  expect(current()).toEqual(names);
  expect(controller.Redo()).toBe(true);
  expect(current()).toEqual(["MIKE", "NOAH", "OSCAR"]);
  put(doc, new ScAddress(1, 0, 0), "other");
  controller.Select(1, 0);
  expect(controller.Repeat()).toBe(true);
  expect(cellPresentation(doc, new ScAddress(1, 0, 0)).text).toBe("OTHER");
});

it("routes Format Text on an active selection and uses Shift+F3 for the original worksheet cycle", /** Exercises toolbar/menu mode and the complete four-step accelerator at the real grid. @returns Nothing. */ () => {
  const { controller } = start(true);
  const doc = controller.shell.GetDocument();
  const address = new ScAddress();
  act(
    /** Sets a worksheet value and starts an independent formula-line edit. @returns Nothing. */ () => {
      put(doc, address, "hello world");
      controller.StartInput(ScInputMode.SC_INPUT_TOP, "left mixed right");
      controller.SetInputSelection(5, 10);
    },
  );
  choose("UPPERCASE");
  expect(controller.Input()).toBe("left MIXED right");
  expect(controller.inputSelection).toEqual([5, 10]);
  expect(cellPresentation(doc, address).text).toBe("hello world");
  act(
    /** Closes the draft to exercise the worksheet shortcut. @returns Nothing. */ () =>
      controller.Cancel(),
  );
  const grid = screen.getByRole("grid");
  for (const expected of ["Hello World", "Hello world", "HELLO WORLD", "hello world"]) {
    fireEvent.keyDown(grid, { key: "F3", shiftKey: true });
    expect(cellPresentation(doc, address).text).toBe(expected);
  }
});

it("converts width and kana through the visible source slots and preserves an adjacent field", /** Checks CJK state and native expansion/composition beside a field. @returns Nothing. */ () => {
  const { controller, frame } = start(true);
  const dispatch = frame.GetDispatcher();
  const pos = new ScAddress();
  const doc = controller.shell.GetDocument();
  act(
    /** Stores native rich text ending with an editable width sample. @returns Nothing. */ () => {
      controller.StartInput(ScInputMode.SC_INPUT_TABLE, " ガ");
      controller.SetInputSelection(0, 0);
      dispatch.Execute(".uno:InsertFieldSheet");
      expect(controller.Commit()).toBe(true);
    },
  );
  const fieldText = cellPresentation(doc, pos).text.slice(0, -2);
  choose("Half-width");
  expect(cellPresentation(doc, pos).text).toBe(fieldText + " ｶﾞ");
  choose("Full-width");
  expect(cellPresentation(doc, pos).text).toBe(fieldText + "　ガ");
  choose("Hiragana");
  expect(cellPresentation(doc, pos).text).toBe(fieldText + "　が");
  choose("Katakana");
  expect(cellPresentation(doc, pos).text).toBe(fieldText + "　ガ");
  const field = doc.GetRefCellValue(pos).getEditText()?.GetFieldData(0, 0, TABLE) as SvxTableField;
  expect(field.GetTab()).toBe(0);
});

it("preserves the source newline regression and rejects protected worksheet entries", /** Replays tdf119162 and the native cell edit admission contract. @returns Nothing. */ () => {
  const { controller, frame } = start();
  const dispatch = frame.GetDispatcher();
  const doc = controller.shell.GetDocument();
  const pos = new ScAddress();
  put(doc, pos, "Test\n");
  dispatch.Execute(rotation);
  expect(cellPresentation(doc, pos).text).toBe("Test\n");
  dispatch.Execute(lower);
  expect(cellPresentation(doc, pos).text).toBe("test\n");
  const protection = new ScTableProtection();
  protection.setProtected(true);
  doc.SetTabProtection(0, protection);
  expect(dispatch.QueryState(upper).enabled).toBe(false);
  dispatch.Execute(upper);
  expect(cellPresentation(doc, pos).text).toBe("test\n");
});

it("uses the underlying worksheet cycle while maintaining a changed input draft", /** Matches the original stacking of ScCellShell and ScEditShell. @returns Nothing. */ () => {
  const { controller, frame } = start();
  const doc = controller.shell.GetDocument();
  const pos = new ScAddress();
  put(doc, pos, "hello world");
  controller.StartInput(ScInputMode.SC_INPUT_TABLE, "editing locally");
  frame.GetDispatcher().Execute(rotation);
  expect(cellPresentation(doc, pos).text).toBe("Hello World");
  expect(controller.Input()).toBe("editing locally");
  expect(controller.mode).toBe(ScInputMode.SC_INPUT_TABLE);
});

it("converts the same marked rectangle on all selected worksheets and restores both on undo", /** Exercises the source selected-tab undo allocation and range copying. @returns Nothing. */ () => {
  const { controller, frame } = start();
  const doc = controller.shell.GetDocument();
  controller.InsertSheet();
  expect(doc.GetTableCount()).toBe(2);
  const a = new ScAddress(0, 0, 0),
    b = new ScAddress(0, 0, 1);
  put(doc, a, "first");
  put(doc, b, "second");
  const marks = controller.viewData.GetMarkData();
  marks.SelectTable(0, true);
  marks.SelectTable(1, true);
  marks.SetMarkArea(new ScRange(0, 0, 0, 0, 0, 0));
  frame.GetDispatcher().Execute(upper);
  expect([cellPresentation(doc, a).text, cellPresentation(doc, b).text]).toEqual([
    "FIRST",
    "SECOND",
  ]);
  expect(controller.Undo()).toBe(true);
  expect([cellPresentation(doc, a).text, cellPresentation(doc, b).text]).toEqual([
    "first",
    "second",
  ]);
});
