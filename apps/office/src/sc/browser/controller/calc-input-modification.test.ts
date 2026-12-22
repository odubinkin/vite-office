/** @fileoverview Real document input/history semantics after native modified-flag gating. */
import { SvxFrameDirection } from "../../../editeng/inc/frmdir";
import { SvxFrameDirectionItem } from "../../../editeng/inc/frmdiritem";
import { ATTR_WRITINGDIR } from "../../inc/scitems";
import { SvxAdjust } from "../../../editeng/inc/svxenum";
import { expect, it } from "vitest";
import { CalcViewController } from "./calc-view-controller";
import { ScInputMode } from "../../inc/global";
import { ScAddress, ScRange } from "../../inc/address";
it("does not rewrite cells or create history when existing text or formula is only inspected", /** F2,TOP focus and caret mode toggles preserve real generation and action owners. @returns Nothing. */ () => {
  const c = new CalcViewController();
  for (const value of ["42", "word", "=1+2", "= ", "=1/0"]) {
    c.EnterString(value);
    const generation = c.shell.GetContentGeneration(),
      actions = c.shell.GetUndoManager().GetUndoActionCount(),
      formula = c.shell.GetDocument().GetFormulaCell(c.Position()),
      text = c.Input();
    c.SetInputMode();
    c.SetInputMode();
    c.StartInput(ScInputMode.SC_INPUT_TOP);
    expect(c.Commit()).toBe(true);
    expect(c.shell.GetContentGeneration()).toBe(generation);
    expect(c.shell.GetUndoManager().GetUndoActionCount()).toBe(actions);
    expect(c.shell.GetDocument().GetFormulaCell(c.Position())).toBe(formula);
    expect(c.Input()).toBe(text);
    expect(c.inputHandler.IsModified()).toBe(false);
  }
  c.Close();
});
it("records an actual repeated or reverted edit even when its final value is unchanged", /** Native input modification does not perform semantic-value or JSON comparison. @returns Nothing. */ () => {
  const c = new CalcViewController();
  c.EnterString("42");
  const generation = c.shell.GetContentGeneration();
  c.EnterString("42");
  expect(c.shell.GetUndoManager().GetUndoActionCount()).toBe(2);
  expect(c.shell.GetContentGeneration()).toBeGreaterThan(generation);
  c.StartInput(ScInputMode.SC_INPUT_TABLE);
  c.ChangeInput("43");
  c.ChangeInput("42");
  c.SetInputMode();
  expect(c.inputHandler.IsModified()).toBe(true);
  c.Commit();
  expect(c.shell.GetUndoManager().GetUndoActionCount()).toBe(3);
  c.Undo();
  expect(c.shell.GetDocument().GetValue(new ScAddress())).toBe(42);
  c.Redo();
  expect(c.shell.GetDocument().GetValue(new ScAddress())).toBe(42);
  c.Close();
});
it("keeps rejected input modified and clears modification on cancellation and fresh input", /** Failed parsing cannot consume the source modification flag. @returns Nothing. */ () => {
  const c = new CalcViewController();
  c.StartInput(ScInputMode.SC_INPUT_TYPE, "=UNPORTED(A1)");
  expect(c.Commit()).toBe(false);
  expect(c.inputHandler.IsModified()).toBe(true);
  c.SetInputMode();
  expect(c.inputHandler.IsModified()).toBe(true);
  c.Cancel();
  expect(c.inputHandler.IsModified()).toBe(false);
  c.SetInputMode();
  expect(c.Commit()).toBe(true);
  expect(c.shell.GetUndoManager().GetUndoActionCount()).toBe(0);
  c.StartInput(ScInputMode.SC_INPUT_TYPE, "");
  c.Commit();
  expect(c.shell.GetUndoManager().GetUndoActionCount()).toBe(1);
  expect(c.inputHandler.IsModified()).toBe(false);
  c.Close();
});

it("preserves native Formula action content and UTF16 selection for empty,numeric,text and existing formula cells", /** Actual cell kind controls selection;accept/cancel remain native owner operations. @returns Nothing. */ () => {
  const c = new CalcViewController();
  for (const [source, draft, selection] of [
    ["", "=", [1, 1]],
    ["42", "=42", [1, 3]],
    ["word", "word", [0, 4]],
    ["=1+2", "=1+2", [1, 4]],
  ] as const) {
    c.EnterString(source);
    const actions = c.shell.GetUndoManager().GetUndoActionCount();
    expect(c.StartFormula()).toEqual(selection);
    expect(c.Input()).toBe(draft);
    expect(c.mode).toBe(ScInputMode.SC_INPUT_TOP);
    expect(c.inputHandler.IsModified()).toBe(true);
    c.Cancel();
    expect(c.shell.GetUndoManager().GetUndoActionCount()).toBe(actions);
  }
  c.Close();
});

it("admits native block fill and filtered-source subtotal", /** Availability queries inspect actual marks/filtered rows,without substituted evaluation. @returns Nothing. */ () => {
  const c = new CalcViewController(),
    doc = c.shell.GetDocument();
  expect(c.CanAutoSum()).toBe(true);
  c.EnterString("2");
  c.Navigate(0, 1);
  expect(c.CanAutoSum()).toBe(true);
  doc.SetRowFiltered(0, 0, 0, true);
  expect(c.CanAutoSum()).toBe(true);
  doc.SetRowFiltered(0, 0, 0, false);
  c.viewData.GetMarkData().SetMarkArea(new ScRange(0, 1, 0, 1, 2, 0));
  expect(c.CanAutoSum()).toBe(true);
  c.viewData.GetMarkData().SetMarkArea(new ScRange(0, 0, 0, 0, 1, 0));
  expect(c.CanAutoSum()).toBe(true);
  c.Close();
});

it("keeps the first typed adjustment until the draft ends", /** Covers direct typing and switching into caret input. @returns Nothing. */ () => {
  const c = new CalcViewController();
  for (const [key, adjust] of [
    ["0", SvxAdjust.Right],
    ["9", SvxAdjust.Right],
    ["=", SvxAdjust.Left],
    ["a", SvxAdjust.Left],
    ["ש", SvxAdjust.ParaStart],
    ["ش", SvxAdjust.ParaStart],
  ] as const) {
    c.StartInput(ScInputMode.SC_INPUT_TYPE, key, true);
    expect(c.viewData.GetEditAdjust()).toBe(adjust);
    c.ChangeInput(key + "7");
    c.StartInput(ScInputMode.SC_INPUT_TABLE);
    expect(c.viewData.GetEditAdjust()).toBe(adjust);
    c.Cancel();
    expect(c.viewData.GetEditAdjust()).toBeUndefined();
  }
  c.StartInput(ScInputMode.SC_INPUT_TYPE, "1", true);
  expect(c.Commit()).toBe(true);
  expect(c.viewData.GetEditAdjust()).toBeUndefined();
  c.SetInputMode();
  expect(c.viewData.GetEditAdjust()).toBe(SvxAdjust.Right);
  expect(c.viewData.GetEditAdjustIsForNumber()).toBe(true);
  c.Cancel();
  c.Close();
});

it("uses the first stored character for standard cell edits", /** Distinguishes leading neutral characters, RTL content and empty input. @returns Nothing. */ () => {
  const c = new CalcViewController();
  for (const [value, adjust] of [
    ["שלום", SvxAdjust.Right],
    ['="שלום"', SvxAdjust.Right],
    [" שלום", SvxAdjust.Left],
    ["abc", SvxAdjust.Left],
    ["", SvxAdjust.ParaStart],
  ] as const) {
    c.EnterString(value);
    c.StartInput(ScInputMode.SC_INPUT_TABLE);
    expect(c.viewData.GetEditAdjust()).toBe(adjust);
    expect(c.viewData.GetEditAdjustIsForNumber()).toBe(false);
    c.ChangeInput("123");
    expect(c.viewData.GetEditAdjust()).toBe(adjust);
    c.Cancel();
  }
  c.Close();
});

it("honors explicit RTL on an existing text cell before inspecting the first character", /** Tests cell writing direction independently of numeric alignment. @returns Nothing. */ () => {
  const c = new CalcViewController();
  c.EnterString("abc");
  c.shell
    .GetDocument()
    .ApplyAttr(
      0,
      0,
      0,
      new SvxFrameDirectionItem(SvxFrameDirection.Horizontal_RL_TB, ATTR_WRITINGDIR),
    );
  c.SetInputMode();
  expect(c.viewData.GetEditAdjust()).toBe(SvxAdjust.Right);
  expect(c.viewData.GetEditAdjustIsForNumber()).toBe(false);
  c.Cancel();
  c.Close();
});
