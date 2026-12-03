/** @fileoverview Calc cell edit shell, rich input commit, and grid escapement integration. */
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { EE_CHAR_ESCAPEMENT, EE_CHAR_WEIGHT } from "../../../editeng/inc/eeitem";
import { ESelection } from "../../../editeng/inc/ESelection";
import { SvxEscapementItem } from "../../../editeng/inc/escapementitem";
import {
  DFLT_ESC_AUTO_SUB,
  DFLT_ESC_AUTO_SUPER,
  DFLT_ESC_PROP,
} from "../../../editeng/inc/escapementitem.constants";
import { SvxWeightItem } from "../../../editeng/source/items/textitem";
import { unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { SfxItemSet } from "../../../svl/source/items/itemset";
import { FontWeight } from "../../../tools/inc/fontenum";
import { ScAddress } from "../../inc/address";
import { ScInputMode } from "../../inc/global";
import { createCalcSession } from "../composition/calc-module";
import { cellPresentation } from "../editor/cell-input";
import { CalcWorkbench } from "./calc-workbench";

/** Opens the original Format > Text submenu. @returns Nothing. */
function openTextMenu(): void {
  fireEvent.click(screen.getByRole("menuitem", { name: "Format" }));
  fireEvent.click(screen.getByRole("menuitem", { name: "Text" }));
}

it("binds the original menu commands to the current edit selection and stores the painted cell with undo", /** Exercises the mounted menu and the real Sfx, input and workbook owners. @returns Nothing. */ () => {
  const session = createCalcSession();
  const { controller, frame, fileWorkflows, sheetWorkflows } = session;
  const doc = controller.shell.GetDocument();
  const dispatcher = frame.GetDispatcher();
  const pos = new ScAddress();
  controller.EnterString("H2O");
  const mounted = render(
    <CalcWorkbench {...{ controller, frame, fileWorkflows, sheetWorkflows }} />,
  );
  try {
    expect(dispatcher.QueryState(".uno:SubScript").enabled).toBe(false);
    act(
      /** Starts editing without changing the cell. @returns Nothing. */ () => {
        controller.StartInput(ScInputMode.SC_INPUT_TABLE);
      },
    );
    const input = screen.getByRole<HTMLInputElement>("textbox", { name: "Edit cell A1" });
    input.setSelectionRange(1, 2);
    fireEvent.select(input);
    openTextMenu();
    fireEvent.click(screen.getByRole("menuitemcheckbox", { name: "Subscript" }));
    expect(dispatcher.QueryState(".uno:SubScript")).toMatchObject({ enabled: true, checked: true });
    expect(dispatcher.QueryState(".uno:SuperScript").checked).toBe(false);
    expect(doc.GetRefCellValue(pos).getEditText()).toBeNull();
    const editor = screen.getByRole("textbox", { name: "Edit cell A1" });
    expect(editor).toHaveFocus();
    expect(within(editor).getByText("2").style.verticalAlign).toMatch(/^-/u);
    fireEvent.keyDown(editor, { key: "P", code: "KeyP", ctrlKey: true, shiftKey: true });
    expect(dispatcher.QueryState(".uno:SuperScript").checked).toBe(true);
    fireEvent.keyDown(editor, { key: "B", code: "KeyB", ctrlKey: true, shiftKey: true });
    expect(dispatcher.QueryState(".uno:SubScript").checked).toBe(true);
    act(
      /** Accepts the rich text through native Calc input. @returns Nothing. */ () => {
        expect(controller.Commit()).toBe(true);
      },
    );
    const edit = doc.GetRefCellValue(pos).getEditText();
    assert(edit);
    expect(cellPresentation(doc, pos)).toMatchObject({
      text: "H2O",
      textRuns: [{ start: 1, end: 2, escapement: { size: DFLT_ESC_PROP, offset: -8 } }],
    });
    const glyph = within(screen.getByRole("gridcell", { name: /^A1(?:\s|$)/u })).getByText("2");
    expect(glyph.style.verticalAlign).toMatch(/^-/u);
    act(
      /** Reverses the input action. @returns Nothing. */ () => {
        expect(controller.Undo()).toBe(true);
      },
    );
    expect(doc.GetRefCellValue(pos).getEditText()).toBeNull();
    act(
      /** Restores the input action. @returns Nothing. */ () => {
        expect(controller.Redo()).toBe(true);
      },
    );
    expect(cellPresentation(doc, pos).textRuns).toEqual([
      { start: 1, end: 2, escapement: { size: DFLT_ESC_PROP, offset: -8 } },
    ]);
  } finally {
    mounted.unmount();
    session.Close();
  }
});

it("applies caret attributes to inserted text and retains imported character items across typing and cancel", /** Preserves unrelated pooled attributes and native item defaults. @returns Nothing. */ () => {
  const session = createCalcSession();
  const { controller, frame } = session;
  const doc = controller.shell.GetDocument();
  const dispatcher = frame.GetDispatcher();
  const pos = new ScAddress();
  const native = doc.GetEditEngine();
  const value = unicode("xy");
  const items = new SfxItemSet(native.GetEmptyItemSet());
  try {
    native.SetText(value);
    items.Put(new SvxWeightItem(FontWeight.WEIGHT_BOLD, EE_CHAR_WEIGHT), true);
    native.QuickSetAttribs(items, new ESelection(0, 0, 0, 1));
    doc.SetEditText(pos, native.CreateTextObject());
    controller.StartInput(ScInputMode.SC_INPUT_TOP);
    expect(dispatcher.Execute(".uno:SuperScript")).toMatchObject({ value: true });
    controller.ChangeInput("xy3");
    expect(dispatcher.QueryState(".uno:SuperScript").checked).toBe(true);
    expect(controller.Commit()).toBe(true);
    let edit = doc.GetRefCellValue(pos).getEditText();
    assert(edit);
    const attributes: Parameters<typeof edit.GetCharAttribs>[1] = [];
    edit.GetCharAttribs(0, attributes);
    expect(
      attributes.map(
        /** Projects native span ranges and identities. @param span - Source attribute. @returns Coordinates and identity. */ (
          span,
        ) => [span.nStart, span.nEnd, span.pAttr?.Which()],
      ),
    ).toEqual(
      expect.arrayContaining([
        [0, 1, EE_CHAR_WEIGHT],
        [2, 3, EE_CHAR_ESCAPEMENT],
      ]),
    );
    expect(
      attributes.find(
        /** Reads the committed writing position. @param span - Source span. @returns Match. */ (
          span,
        ) => span.pAttr?.Which() === EE_CHAR_ESCAPEMENT,
      )?.pAttr,
    ).toEqual(new SvxEscapementItem(DFLT_ESC_AUTO_SUPER, DFLT_ESC_PROP, EE_CHAR_ESCAPEMENT));
    controller.StartInput(ScInputMode.SC_INPUT_TABLE);
    controller.SetInputSelection(2, 3);
    expect(dispatcher.Execute(".uno:SubScript")).toMatchObject({ value: true });
    expect(dispatcher.QueryState(".uno:SuperScript").checked).toBe(false);
    expect(dispatcher.QueryState(".uno:SubScript").checked).toBe(true);
    controller.Cancel();
    expect(doc.GetRefCellValue(pos).getEditText()).toBe(edit);
    controller.StartInput(ScInputMode.SC_INPUT_TABLE);
    controller.SetInputSelection(2, 3);
    dispatcher.Execute(".uno:SubScript");
    expect(controller.Commit()).toBe(true);
    edit = doc.GetRefCellValue(pos).getEditText();
    assert(edit);
    const result: Parameters<typeof edit.GetCharAttribs>[1] = [];
    edit.GetCharAttribs(0, result);
    expect(
      result.some(
        /** Checks the native automatic subscript marker. @param span - Source span. @returns Match. */ ({
          pAttr,
        }) => pAttr instanceof SvxEscapementItem && pAttr.GetEsc() === DFLT_ESC_AUTO_SUB,
      ),
    ).toBe(true);
  } finally {
    value.dispose();
    items.Dispose();
    session.Close();
  }
});

it("keeps the native distinction between unsigned rich input, signed numbers, and formulas", /** Exercises pinned input status dispatch with real General-format cells. @returns Nothing. */ () => {
  const session = createCalcSession();
  const { controller, frame } = session;
  const doc = controller.shell.GetDocument();
  const dispatcher = frame.GetDispatcher();
  try {
    for (const [row, input] of ["123", "+123", "=1+2"].entries()) {
      controller.Select(0, row);
      controller.StartInput(ScInputMode.SC_INPUT_TABLE, input);
      controller.SetInputSelection(1, 2);
      expect(dispatcher.Execute(".uno:SuperScript")).toMatchObject({ value: true });
      expect(controller.Commit()).toBe(true);
    }
    expect(doc.GetRefCellValue(new ScAddress(0, 0, 0)).getEditText()).not.toBeNull();
    expect(doc.GetRefCellValue(new ScAddress(0, 1, 0)).getEditText()).toBeNull();
    expect(doc.GetValue(new ScAddress(0, 1, 0))).toBe(123);
    expect(doc.GetFormulaCell(new ScAddress(0, 2, 0))).not.toBeNull();
    expect(doc.GetValue(new ScAddress(0, 2, 0))).toBe(3);
    controller.Select(0, 0);
    controller.StartInput(ScInputMode.SC_INPUT_TABLE);
    expect(controller.Input()).toBe("'123");
    controller.ChangeInput("123", [0, 0]);
    controller.ChangeInput("1923", [2, 2]);
    expect(controller.Commit()).toBe(true);
    expect(cellPresentation(doc, new ScAddress())).toMatchObject({
      text: "1923",
      textRuns: [{ start: 2, end: 3, escapement: { size: DFLT_ESC_PROP, offset: 33 } }],
    });
  } finally {
    session.Close();
  }
});
