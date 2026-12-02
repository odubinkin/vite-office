/** @fileoverview Native Calc character emphasis across the worksheet and cell edit shell. */
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { ScAddress } from "../../inc/address";
import { CellType, ScInputMode } from "../../inc/global";
import { FontItalic, FontLineStyle, FontStrikeout, FontWeight } from "../../../tools/inc/fontenum";
import { createCalcSession } from "../composition/calc-module";
import { cellPresentation } from "../editor/cell-input";
import { CalcWorkbench } from "./calc-workbench";

it("formats the live edit selection with inherited and direct emphasis, then renders the retained runs", /** Uses mounted Calc commands and actual workbook cell attributes. @returns Nothing. */ () => {
  const session = createCalcSession();
  const { controller, frame, fileWorkflows, sheetWorkflows } = session;
  const doc = controller.shell.GetDocument();
  const dispatch = frame.GetDispatcher();
  const pos = new ScAddress();
  controller.EnterString("abcdef");
  controller.SetCharacterFormat("underline", true);
  const mounted = render(
    <CalcWorkbench {...{ controller, frame, fileWorkflows, sheetWorkflows }} />,
  );
  try {
    act(
      /** Selects a proper subrange inside the actual edit view. @returns Nothing. */ () => {
        controller.StartInput(ScInputMode.SC_INPUT_TABLE);
        controller.SetInputSelection(1, 3);
      },
    );
    expect(dispatch.QueryState(".uno:Underline").checked).toBe(true);
    expect(dispatch.QueryState(".uno:Bold").checked).toBe(false);
    fireEvent.click(screen.getByRole("button", { name: "Bold" }));
    act(
      /** Applies other native attributes without ending the edit. @returns Nothing. */ () => {
        controller.SetCharacterFormat("italic");
        controller.SetCharacterFormat("underline");
        controller.SetOverline();
        controller.SetStrikeout();
      },
    );
    expect(dispatch.QueryState(".uno:Underline").checked).toBe(false);
    expect(dispatch.QueryState(".uno:Bold").checked).toBe(true);
    expect(doc.GetCellType(pos)).toBe(CellType.CELLTYPE_STRING);
    const editor = screen.getByRole("textbox", { name: "Edit cell A1" });
    const live = within(editor).getByText("bc");
    expect(live).toHaveStyle({ fontWeight: "700", fontStyle: "italic" });
    expect(live.style.textDecorationLine.split(" ").sort()).toEqual(["line-through", "overline"]);
    act(
      /** Expands into unformatted text, then commits the draft. @returns Nothing. */ () => {
        controller.SetInputSelection(0, 3);
        expect(dispatch.QueryState(".uno:Bold").mixed).toBe(true);
        expect(dispatch.QueryState(".uno:UnderlineDouble").mixed).toBe(true);
        expect(controller.Commit()).toBe(true);
      },
    );
    const snapshot = cellPresentation(doc, pos);
    expect(snapshot.text).toBe("abcdef");
    expect(snapshot.textRuns).toMatchObject([
      {
        start: 1,
        end: 3,
        weight: { 1: FontWeight.WEIGHT_BOLD, 2: FontWeight.WEIGHT_BOLD, 3: FontWeight.WEIGHT_BOLD },
        italic: { 1: FontItalic.ITALIC_NORMAL },
        underline: { line: FontLineStyle.LINESTYLE_NONE },
        overline: { line: FontLineStyle.LINESTYLE_SINGLE },
        strikeout: FontStrikeout.STRIKEOUT_SINGLE,
      },
    ]);
    const gridCell = screen.getByRole("gridcell", { name: /^A1(?:\s|$)/u });
    const decorated = within(gridCell).getByText("bc");
    expect(decorated).toHaveStyle({
      fontWeight: "700",
      fontStyle: "italic",
      textDecorationLine: "overline",
    });
    expect(decorated.parentElement).toHaveStyle({ textDecorationLine: "line-through" });
    expect(within(gridCell).getByText("def")).toHaveStyle({ textDecorationLine: "underline" });
  } finally {
    mounted.unmount();
    session.Close();
  }
});

it("promotes uniform emphasis to the cell with the original separate input and format undo actions", /** Keeps the original cell-level item transfer path and retains native undo values. @returns Nothing. */ () => {
  const session = createCalcSession();
  const { controller } = session;
  const doc = controller.shell.GetDocument();
  const pos = new ScAddress();
  const history = controller.shell.GetUndoManager();
  try {
    controller.EnterString("original");
    const oldCount = history.GetUndoActionCount();
    controller.StartInput(ScInputMode.SC_INPUT_TABLE, "replacement");
    controller.SetInputSelection(0, "replacement".length);
    expect(controller.SetCharacterFormat("bold")).toBe(true);
    expect(controller.SetUnderlineStyle(FontLineStyle.LINESTYLE_DOUBLE)).toBe(true);
    expect(controller.Commit()).toBe(true);
    expect(doc.GetCellType(pos)).toBe(CellType.CELLTYPE_STRING);
    expect(cellPresentation(doc, pos).text).toBe("replacement");
    expect(controller.GetCharacterState("bold")).toBe(true);
    expect(controller.GetUnderlineStyle()).toBe(FontLineStyle.LINESTYLE_DOUBLE);
    expect(history.GetUndoActionCount()).toBe(oldCount + 2);
    expect(controller.Undo()).toBe(true);
    expect(cellPresentation(doc, pos).text).toBe("replacement");
    expect(controller.GetCharacterState("bold")).toBe(false);
    expect(controller.GetUnderlineStyle()).toBe(FontLineStyle.LINESTYLE_NONE);
    expect(controller.Undo()).toBe(true);
    expect(cellPresentation(doc, pos).text).toBe("original");
    expect(controller.Redo()).toBe(true);
    expect(cellPresentation(doc, pos).text).toBe("replacement");
    expect(controller.Redo()).toBe(true);
    expect(controller.GetCharacterState("bold")).toBe(true);
    controller.StartInput(ScInputMode.SC_INPUT_TABLE);
    controller.SetCharacterFormat("italic");
    controller.ChangeInput("replacement!");
    expect(controller.Commit()).toBe(true);
    const result = cellPresentation(doc, pos).textRuns;
    assert(result);
    expect(
      result.find(
        /** Finds the typed suffix. @param run - Character portion. @returns Match. */ (run) =>
          run.start === "replacement".length,
      )?.italic?.[1],
    ).toBe(FontItalic.ITALIC_NORMAL);
  } finally {
    session.Close();
  }
});
