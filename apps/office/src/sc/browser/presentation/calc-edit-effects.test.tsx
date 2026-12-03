/** @fileoverview Native Calc selection shadow, contour and direct format reset. */
import { readFileSync } from "node:fs";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import * as FieldType from "../../../offapi/com/sun/star/text/textfield/Type";
import { SvxShadowedItem } from "../../../editeng/source/items/textitem";
import { ScAddress } from "../../inc/address";
import { CellType, ScInputMode } from "../../inc/global";
import { readOdsDocument, writeOdsDocument } from "../../source/filter/xml/xmlwrap";
import { createCalcSession } from "../composition/calc-module";
import { cellPresentation } from "../editor/cell-input";
import { readSelection, setCellInputSelection } from "./cell-input-selection";
import { CalcWorkbench } from "./calc-workbench";

it("paints inherited shadow and explicit contour on the live selection and on the saved worksheet", /** Uses real Format › Text commands and ODS runs. @returns Completion. */ async () => {
  const session = createCalcSession();
  const { controller, frame, fileWorkflows, sheetWorkflows } = session;
  const dispatcher = frame.GetDispatcher();
  const doc = controller.shell.GetDocument();
  const address = new ScAddress();
  controller.EnterString("abcdef");
  controller.SetShadowed(new SvxShadowedItem(true, 10010));
  const mounted = render(
    <CalcWorkbench {...{ controller, frame, fileWorkflows, sheetWorkflows }} />,
  );
  try {
    act(
      /** Selects the interior of the real editor before opening the menu. @returns Nothing. */ () => {
        controller.StartInput(ScInputMode.SC_INPUT_TABLE);
        controller.SetInputSelection(1, 4);
      },
    );
    expect(dispatcher.QueryState(".uno:Shadowed").checked).toBe(true);
    fireEvent.click(screen.getByRole("menuitem", { name: "Format" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Text" }));
    fireEvent.click(screen.getByRole("menuitemcheckbox", { name: "Shadow" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Format" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Text" }));
    fireEvent.click(screen.getByRole("menuitemcheckbox", { name: "Outline Font Effect" }));
    const editor = screen.getByRole("textbox", { name: "Edit cell A1" });
    expect(readSelection(editor)).toEqual([1, 4]);
    expect(within(editor).getByText("bcd").style.textShadow).toContain("-1px -1px");
    expect(within(editor).getByText("bcd").style.textShadow).not.toContain("#c0c0c0");
    expect(within(editor).getByText("ef").style.textShadow).not.toBe("");
    expect(doc.GetCellType(address)).toBe(CellType.CELLTYPE_STRING);
    act(
      /** Queries a mixed region and accepts native rich input. @returns Nothing. */ () => {
        controller.SetInputSelection(0, 5);
        expect(dispatcher.QueryState(".uno:Shadowed").mixed).toBe(true);
        expect(dispatcher.QueryState(".uno:OutlineFont").mixed).toBe(true);
        expect(controller.Commit()).toBe(true);
      },
    );
    const runs = [{ start: 1, end: 4, shadow: false, contour: true }];
    expect(cellPresentation(doc, address).textRuns).toEqual(runs);
    const grid = screen.getByRole("gridcell", { name: /^A1(?:\s|$)/u });
    expect(within(grid).getByText("bcd").style.textShadow).toContain("-1px -1px");
    expect(within(grid).getByText("ef").style.textShadow).not.toBe("");
    const reopened = await readOdsDocument(await writeOdsDocument(doc));
    try {
      expect(cellPresentation(reopened, address).textRuns).toEqual(runs);
    } finally {
      reopened.Dispose();
    }
  } finally {
    mounted.unmount();
    session.Close();
  }
});

it("clears only the DOM selection with Ctrl+M and restores cell formatting across cancel and commit", /** Exercises native edit-shell reset on a region inside two overlapping formats. @returns Nothing. */ () => {
  const session = createCalcSession();
  const { controller, frame, fileWorkflows, sheetWorkflows } = session;
  const doc = controller.shell.GetDocument();
  const address = new ScAddress();
  const dispatcher = frame.GetDispatcher();
  controller.EnterString("abcdef");
  controller.SetCharacterFormat("underline", true);
  controller.StartInput(ScInputMode.SC_INPUT_TABLE);
  controller.SetInputSelection(1, 5);
  dispatcher.Execute(".uno:OutlineFont");
  controller.SetFontSize(18);
  controller.Commit();
  const original = cellPresentation(doc, address).textRuns;
  const mounted = render(
    <CalcWorkbench {...{ controller, frame, fileWorkflows, sheetWorkflows }} />,
  );
  try {
    for (const cancel of [true, false]) {
      act(
        /** Opens the existing rich text and sets a new native range directly in the DOM. @returns Nothing. */ () => {
          controller.StartInput(ScInputMode.SC_INPUT_TABLE);
        },
      );
      const editor = screen.getByRole("textbox", { name: "Edit cell A1" });
      setCellInputSelection(editor, [2, 4]);
      fireEvent.keyDown(editor, { key: "m", ctrlKey: true });
      expect(controller.mode).toBe(ScInputMode.SC_INPUT_TABLE);
      expect(controller.inputSelection).toEqual([2, 4]);
      expect(dispatcher.QueryState(".uno:OutlineFont").checked).toBe(false);
      expect(dispatcher.QueryState(".uno:Underline").checked).toBe(true);
      expect(within(editor).getByText("cd").style.textShadow).toBe("");
      act(
        /** Either discards the reset or accepts the still active text. @returns Nothing. */ () => {
          if (cancel) controller.Cancel();
          else expect(controller.Commit()).toBe(true);
        },
      );
      if (cancel) expect(cellPresentation(doc, address).textRuns).toEqual(original);
    }
    expect(cellPresentation(doc, address).textRuns).toMatchObject([
      { start: 1, end: 2, contour: true },
      { start: 4, end: 5, contour: true },
    ]);
    expect(controller.GetCharacterState("underline")).toBe(true);
    expect(cellPresentation(doc, address).text).toBe("abcdef");
  } finally {
    mounted.unmount();
    session.Close();
  }
});

it("resets pending caret attributes and removes cross-paragraph formatting without deleting fields", /** Uses the original rich-text cell fixture and the formula-line edit. @returns Completion. */ async () => {
  const fixture = await readOdsDocument(
    new Uint8Array(
      readFileSync("../../vendor/libreoffice-reference/sc/qa/unit/data/ods/rich-text-cells.ods"),
    ),
  );
  const session = createCalcSession();
  const { controller, frame } = session;
  const dispatcher = frame.GetDispatcher();
  const doc = controller.shell.GetDocument();
  const address = new ScAddress();
  try {
    controller.StartInput(ScInputMode.SC_INPUT_TOP, "one\ntwo");
    controller.SetInputSelection(1, 6);
    controller.SetCharacterFormat("bold", true);
    controller.SetShadowed();
    expect(controller.ResetAttributes()).toBe(true);
    controller.SetInputSelection(7, 7);
    controller.SetOutlineFont();
    expect(dispatcher.QueryState(".uno:OutlineFont").checked).toBe(true);
    expect(controller.ResetAttributes()).toBe(true);
    expect(dispatcher.QueryState(".uno:OutlineFont").checked).toBe(false);
    controller.ChangeInput("one\ntwo!");
    expect(controller.Commit()).toBe(true);
    expect(cellPresentation(doc, address)).toMatchObject({ text: "one\ntwo!" });
    expect(cellPresentation(doc, address).textRuns).toBeUndefined();
    expect(doc.GetRefCellValue(address).getEditText()?.GetParagraphCount()).toBe(2);

    const borrowed = fixture.GetRefCellValue(new ScAddress(0, 5, 0)).getEditText();
    assert(borrowed);
    doc.SetEditText(address, borrowed.Clone());
    controller.StartInput(ScInputMode.SC_INPUT_TOP);
    const value = controller.Input();
    controller.SetInputSelection(0, value.length);
    controller.SetShadowed();
    controller.ResetAttributes();
    expect(controller.Commit()).toBe(true);
    expect(cellPresentation(doc, address).text).toBe(value);
    expect(doc.GetRefCellValue(address).getEditText()?.HasField(FieldType.URL)).toBe(true);
  } finally {
    session.Close();
    fixture.Dispose();
  }
});

it("continues the preceding hard format after Reset Attributes at a collapsed selection", /** Reproduces the native collapsed range and expandable edit attribute in CALC-956. @returns Nothing. */ () => {
  const session = createCalcSession();
  const { controller } = session;
  const doc = controller.shell.GetDocument();
  try {
    controller.StartInput(ScInputMode.SC_INPUT_TABLE, "abcd");
    controller.SetInputSelection(0, 2);
    controller.SetShadowed();
    controller.SetInputSelection(2, 2);
    expect(controller.ResetAttributes()).toBe(true);
    expect(controller.GetShadowState()).toBe(true);
    controller.ChangeInput("ab!cd", [3, 3]);
    expect(controller.Commit()).toBe(true);
    expect(cellPresentation(doc, new ScAddress()).textRuns).toEqual([
      { start: 0, end: 3, shadow: true },
    ]);
  } finally {
    session.Close();
  }
});
