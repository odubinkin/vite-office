/** @fileoverview Real Calc model/view/history operations at the browser input boundary. */
import { ATTR_VALUE_FORMAT } from "../../inc/scitems";
import { NfIndexTableOffset, SvNumFormatType } from "../../../svl/inc/zforlist";
import type { SfxUInt32Item } from "../../../svl/source/items/intitem";
import { CellType, ScInputMode } from "../../inc/global";
import { expect, it, vi } from "vitest";
import { OpenCalcHyperlink } from "./calc-hyperlink";
import { CalcViewController } from "./calc-view-controller";
import { ScDocShell } from "../../source/ui/docshell/docsh";
import { ScDocument } from "../../inc/document";
import { ScAddress, MAXCOL, MAXROW } from "../../inc/address";
import { ScTableProtectionOption } from "../../inc/tabprotection";
import { ScTableProtection } from "../../source/core/data/tabprotection";
import { cellInputText, cellPresentation } from "../editor/cell-input";
import { FormulaGrammar } from "../../../formula/inc/grammar";
import { text, unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { EditTextObjectImpl, TextRotation } from "../../../editeng/inc/editobj";
import { SvtScriptType } from "../../../svl/inc/languageoptions";
import { MapUnit } from "../../../tools/inc/mapunit";
import {
  getSheetPaneLayout,
  setSheetPaneLayout,
  SheetPane,
  SheetSplitMode,
} from "../../source/core/data/document.sheet-visibility";
import { ScHSplitPos, ScSplitPos, ScVSplitPos } from "../../source/ui/view/viewdata";
import { CalcGridAxis } from "../presentation/calc-grid-axis";
import { columnPixels } from "../presentation/column-geometry";
import { rowPixels } from "../presentation/row-geometry";

it("keeps the formula draft when a protected sheet disallows reference selection", /** Exercises keyboard reference navigation after sheet selection becomes unavailable. @returns Nothing. */ () => {
  const controller = new CalcViewController();
  try {
    expect(controller.StartInput(ScInputMode.SC_INPUT_TYPE, "=SUM(")).toBe(true);
    const protection = new ScTableProtection();
    protection.setProtected(true);
    protection.setOption(ScTableProtectionOption.SELECT_LOCKED_CELLS, false);
    protection.setOption(ScTableProtectionOption.SELECT_UNLOCKED_CELLS, false);
    controller.shell.GetDocument().SetTabProtection(0, protection);

    controller.NavigateReference(1, 0, false);

    expect(controller.Input()).toBe("=SUM(");
    expect(controller.ReferenceRange()).toBeNull();
    expect(controller.Address()).toBe("A1");
  } finally {
    controller.Close();
  }
});

it("displays and edits native rich-text cells without reading an absent shared-string variant", /** Checks repeated display ownership and preservation of text that resembles a number. @returns Nothing. */ () => {
  const shell = new ScDocShell();
  const doc = shell.GetDocument();
  const pos = new ScAddress();
  try {
    for (const [lines, display, input] of [
      [["First", "Second"], "First\nSecond", "First\nSecond"],
      [["12"], "12", "'12"],
    ] as const) {
      const edit = new EditTextObjectImpl(
        null,
        MapUnit.Map100thMM,
        false,
        TextRotation.NONE,
        SvtScriptType.LATIN,
      );
      for (const line of lines) {
        const value = unicode(line);
        try {
          edit.CreateAndInsertContent().SetText(value);
        } finally {
          value.dispose();
        }
      }
      doc.SetEditText(pos, edit);
      expect(cellPresentation(doc, pos)).toEqual({ text: display, alignment: "left" });
      expect(cellPresentation(doc, pos)).toEqual({ text: display, alignment: "left" });
      expect(edit.GetParagraphCount()).toBe(lines.length);
      expect(cellInputText(doc, pos)).toBe(input);
      doc.SetValue(pos, 42);
      expect(edit.GetParagraphCount()).toBe(0);
      expect(cellPresentation(doc, pos)).toEqual({ text: "42", alignment: "right" });
    }
  } finally {
    shell.Close();
  }
});
it("edits canonical scalars and formulas with real dependency updates and token-valued Undo/Redo", /** No browser workbook or substitute evaluator participates. @returns Nothing. */ () => {
  const c = new CalcViewController(),
    doc = c.shell.GetDocument(),
    listener = vi.fn(),
    detach = c.Subscribe(listener);
  expect(c.GetSnapshot()).toBe(0);
  expect(c.Address()).toBe("A1");
  expect(c.Input()).toBe("");
  expect(c.Undo()).toBe(false);
  expect(c.Redo()).toBe(false);
  expect(c.CanUndo()).toBe(false);
  expect(c.CanRedo()).toBe(false);
  expect(c.EnterString("2")).toBe(true);
  expect(doc.GetValue(new ScAddress())).toBe(2);
  expect(c.Input()).toBe("2");
  expect(c.shell.IsModified()).toBe(true);
  expect(c.EnterString("2")).toBe(true);
  expect(c.shell.GetUndoManager().GetUndoActionCount()).toBe(2);
  c.Select(1, 0);
  expect(c.EnterString("=A1*3")).toBe(true);
  expect(doc.GetValue(c.Position())).toBe(6);
  c.Select(0, 0);
  c.EnterString("5");
  expect(doc.GetValue(new ScAddress(1, 0, 0))).toBe(15);
  expect(c.Undo()).toBe(true);
  expect(doc.GetValue(new ScAddress(1, 0, 0))).toBe(6);
  expect(c.CanRedo()).toBe(true);
  expect(c.Redo()).toBe(true);
  expect(doc.GetValue(new ScAddress(1, 0, 0))).toBe(15);
  c.StartInput(ScInputMode.SC_INPUT_TABLE, "discard");
  expect(c.CanUndo()).toBe(false);
  expect(c.CanRedo()).toBe(false);
  c.Cancel();
  expect(c.Input()).toBe("5");
  for (const value of ["=1/0", "=1+", "=1e999", "= "]) {
    c.Select(2, 0);
    expect(c.EnterString(value)).toBe(true);
    expect(c.Input()).not.toBe("");
    const saved = doc.GetFormulaCell(c.Position())?.GetCode().GetCodeError();
    c.EnterString("replacement");
    c.Undo();
    // Native formula copying resets nonempty code errors and recompiles;the numeric scanner overflow is not re-scanned from text.
    expect(doc.GetFormulaCell(c.Position())?.GetCode().GetCodeError()).toBe(
      value === "=1e999" ? 0 : saved,
    );
    c.Redo();
    expect(c.Input()).toBe("replacement");
  }
  expect(c.EnterString("'123")).toBe(true);
  expect(c.Input()).toBe("'123");
  expect(cellPresentation(doc, c.Position())).toEqual({ text: "123", alignment: "left" });
  c.EnterString("");
  expect(c.Input()).toBe("");
  c.StartInput(ScInputMode.SC_INPUT_TOP);
  c.ChangeInput("words");
  expect(c.Input()).toBe("words");
  expect(c.Commit()).toBe(true);
  c.EnterString("+A1");
  expect(doc.GetValue(c.Position())).toBe(5);
  c.EnterString("-2");
  expect(c.Input()).toBe("-2");
  c.EnterString("plain");
  expect(c.Input()).toBe("plain");
  c.EnterString("'");
  expect(c.Input()).toBe("''");
  c.EnterString("'=");
  expect(text(doc.GetSharedString(c.Position()).getString())).toBe("=");
  expect(c.Input()).toBe("'=");
  expect(listener).toHaveBeenCalled();
  detach();
  c.Close();
  c.Close();
  expect(/** Closed shells reject writes. @returns Accepted. */ () => c.EnterString("1")).toThrow(
    /Closed/,
  );
});
it("preserves failed input,cursor marks,sheets and physical/logical viewport independence", /** Exercises source guards and actual shared sheet history. @returns Nothing. */ () => {
  const c = new CalcViewController(),
    doc = c.shell.GetDocument();
  c.Select(-1, -1);
  expect(c.Address()).toBe("A1");
  c.Select(MAXCOL + 2, MAXROW + 2);
  expect(c.Address()).toBe("XFD1048576");
  c.Select(3, 3);
  c.Select(1, 1, true);
  expect(c.viewData.GetMarkData().IsCellMarked(2, 2)).toBe(true);
  for (const kind of ["all", "column", "row"] as const) {
    c.Header(kind, 2);
    expect(c.viewData.GetMarkData().IsMarked()).toBe(true);
  }
  c.ChangeAddress("$AA$12");
  expect(c.GoToAddress()).toBe(true);
  expect(c.Address()).toBe("AA12");
  c.ChangeAddress("bad!");
  expect(c.GoToAddress()).toBe(false);
  c.ChangeAddress("");
  expect(c.GoToAddress()).toBe(false);
  c.StartInput(ScInputMode.SC_INPUT_TABLE, "=UNPORTED(A1)");
  expect(c.Commit()).toBe(false);
  const pos = c.Address();
  expect(c.Select(0, 0)).toBe(false);
  c.Header("all", 0);
  c.SelectTab(0);
  c.InsertSheet();
  expect(c.Address()).toBe(pos);
  expect(doc.GetTableCount()).toBe(1);
  c.Cancel();
  const refused = vi.spyOn(doc, "InsertTab").mockReturnValueOnce(false);
  c.InsertSheet();
  expect(doc.GetTableCount()).toBe(1);
  expect(c.shell.GetUndoManager().GetUndoActionCount()).toBe(0);
  refused.mockRestore();
  c.InsertSheet();
  expect(doc.GetTableCount()).toBe(2);
  expect(c.viewData.GetTabNumber()).toBe(1);
  expect(c.shell.GetUndoManager().GetUndoAction()?.GetComment()).toBe("Insert Sheet");
  c.EnterString("9");
  expect(c.shell.GetUndoManager().GetUndoAction()?.GetComment()).toBe("Input");
  c.Undo();
  c.Undo();
  expect(doc.GetTableCount()).toBe(1);
  c.Redo();
  expect(doc.GetTableCount()).toBe(2);
  c.Redo();
  c.SelectTab(0, true);
  expect(c.viewData.GetMarkData().GetSelectCount()).toBe(2);
  c.SelectTab(99);
  expect(c.viewData.GetTabNumber()).toBe(0);
  c.Scroll(0, 0, 960, 400);
  expect(c.viewport.firstRow).toBe(0);
  c.Scroll(1000, 999600, 960, 400);
  expect(c.viewport.firstRow + c.viewport.rows).toBeGreaterThan(MAXROW);
  c.Scroll(-100, -100, 0, 0);
  expect(c.viewport.firstColumn).toBe(0);
  c.Scroll(1e10, 1e10, 960, 400);
  expect(c.viewport.firstColumn).toBe(MAXCOL - 10);
  expect(c.viewport.firstColumn + c.viewport.columns).toBeGreaterThan(MAXCOL);
  expect(c.viewport.firstRow + c.viewport.rows).toBeGreaterThan(MAXROW);
  expect(c.viewport.rowOffset).toBeGreaterThanOrEqual(0);
  expect(c.viewport.rowOffset).toBeLessThan(17);
  c.Close();
});
it("restores measured unsplit origins exactly across sheet changes", /** Verifies the browser track and native per-sheet origins are independent from cursor and dirty state. @returns Nothing. */ () => {
  const c = new CalcViewController();
  const doc = c.shell.GetDocument();
  const secondName = unicode("Second");
  try {
    expect(doc.InsertTab(1, secondName)).toBe(true);
    c.viewData.SetUnsplitOrigin(4, 29);
    const stored = c.RestoreScrollPosition(820, 480);
    expect(stored.stored).toBe(true);
    expect(stored.top).toBe(Math.round(stored.top));
    expect(stored.left).toBe(Math.round(stored.left));
    c.MeasureViewport(stored.left, stored.top, 820, 480);
    expect(c.viewport).toMatchObject({
      firstColumn: 4,
      firstRow: 29,
      rowOffset: 0,
      columnOffset: 0,
    });
    c.Scroll(stored.left, stored.top, 820, 480);
    expect(getSheetPaneLayout(doc, 0)?.first).toEqual([4, 29]);
    c.Scroll(c.ScrollLeftForColumn(8, 820), c.ScrollTopForRow(46, 480), 820, 480);
    expect(getSheetPaneLayout(doc, 0)?.first).toEqual([8, 46]);
    c.SelectTab(1);
    expect(c.RestoreScrollPosition(820, 480)).toEqual({ left: 0, top: 0, stored: false });
    c.MeasureViewport(0, 0, 820, 480);
    c.Scroll(c.ScrollLeftForColumn(3, 820), c.ScrollTopForRow(10, 480), 820, 480);
    expect(getSheetPaneLayout(doc, 1)?.first).toEqual([3, 10]);
    c.SelectTab(0);
    const restored = c.RestoreScrollPosition(390, 600);
    c.MeasureViewport(restored.left, restored.top, 390, 600);
    expect(c.viewport).toMatchObject({ firstColumn: 8, firstRow: 46 });
    c.Scroll(0, 0, 390, 600);
    expect(getSheetPaneLayout(doc, 0)?.first).toEqual([0, 0]);
    expect(getSheetPaneLayout(doc, 1)?.first).toEqual([3, 10]);
    expect(c.RestoreScrollPosition(390, 600)).toEqual({ left: 0, top: 0, stored: true });
    expect(c.viewData.GetPosX(ScHSplitPos.SC_SPLIT_LEFT, 1)).toBe(3);
    expect(c.viewData.GetPosX(ScHSplitPos.SC_SPLIT_RIGHT, 1)).toBe(0);
    expect(c.viewData.GetPosY(ScVSplitPos.SC_SPLIT_TOP, 1)).toBe(0);
    expect(c.viewData.GetPosY(ScVSplitPos.SC_SPLIT_BOTTOM, 1)).toBe(10);
    expect(c.viewData.GetPosX(ScHSplitPos.SC_SPLIT_LEFT, 10)).toBe(-1);
    expect(c.viewData.GetPosY(ScVSplitPos.SC_SPLIT_BOTTOM, 10)).toBe(-1);
    expect(c.Address()).toBe("A1");
    expect(c.shell.IsModified()).toBe(false);
  } finally {
    secondName.dispose();
    c.Close();
    doc.Dispose();
  }
});

it("keeps frozen bands and scrolls only their movable counterparts", /** Asserts native origins, real hidden ranges, and hit testing across both pane seams. @returns Nothing. */ () => {
  const c = new CalcViewController();
  const doc = c.shell.GetDocument();
  try {
    const table = doc.FetchTable(0);
    if (!table) throw new Error("Missing test sheet.");
    setSheetPaneLayout(doc, 0, {
      horizontalMode: SheetSplitMode.FIX,
      horizontalPosition: 5,
      verticalMode: SheetSplitMode.FIX,
      verticalPosition: 9,
      activePane: SheetPane.BOTTOMRIGHT,
      first: [1, 2],
      second: [0, 0],
    });
    doc.SetColHidden(1, 2, 0, true);
    doc.SetRowHidden(3, 4, 0, true);
    const start = c.RestoreScrollPosition(960, 680);
    expect(start).toEqual({ left: 0, top: 0, stored: true });
    c.MeasureViewport(start.left, start.top, 960, 680);
    expect(c.viewport).toMatchObject({
      firstColumn: 5,
      firstRow: 9,
      frozenColumns: { first: 1, last: 4 },
      frozenRows: { first: 2, last: 8 },
    });
    const x = new CalcGridAxis(table, c.viewport, true, doc.MaxCol());
    const y = new CalcGridAxis(table, c.viewport, false, doc.MaxRow());
    expect(x.bands[0]?.cells).toEqual([3, 4]);
    expect(y.bands[0]?.cells).toEqual([2, 5, 6, 7, 8]);
    expect(x.Hit(-12)).toBe(3);
    expect(y.Hit((c.viewport.frozenRows?.pixels ?? 0) - 1)).toBe(8);
    expect(y.Hit(c.viewport.frozenRows?.pixels ?? 0)).toBe(9);
    c.Scroll(c.ScrollLeftForColumn(12, 960), c.ScrollTopForRow(30, 680), 960, 680);
    expect(c.viewport).toMatchObject({ firstColumn: 12, firstRow: 30 });
    expect(getSheetPaneLayout(doc, 0)).toMatchObject({ first: [1, 2], second: [12, 30] });
    const reopened = c.RestoreScrollPosition(960, 680);
    c.MeasureViewport(reopened.left, reopened.top, 960, 680);
    expect(c.viewport).toMatchObject({ firstColumn: 12, firstRow: 30 });
    c.MeasureViewport(0, 0, 65, 680);
    expect(c.viewport.frozenColumns).toBeUndefined();
    c.Scroll(500, c.ScrollTopForRow(33, 680), 65, 680);
    expect(getSheetPaneLayout(doc, 0)).toMatchObject({ first: [1, 2], second: [12, 33] });
    expect(c.shell.IsModified()).toBe(false);
  } finally {
    c.Close();
    doc.Dispose();
  }
});

it("stores the four normal split axes and active part independently", /** Exercises exact browser wheel mapping, normal divider bounds and the native pane record. @returns Nothing. */ () => {
  const c = new CalcViewController();
  const doc = c.shell.GetDocument();
  try {
    const table = doc.FetchTable(0);
    if (!table) throw new Error("Missing split test sheet.");
    const layout = {
      horizontalMode: SheetSplitMode.NORMAL,
      horizontalPosition: 5100,
      verticalMode: SheetSplitMode.NORMAL,
      verticalPosition: 3600,
      activePane: SheetPane.BOTTOMRIGHT,
      first: [1, 2],
      second: [6, 11],
    } as const;
    setSheetPaneLayout(doc, 0, layout);
    const start = c.RestoreScrollPosition(960, 720);
    c.MeasureViewport(start.left, start.top, 960, 720);
    const viewport = c.viewport;
    expect(viewport).toMatchObject({
      firstColumn: 6,
      firstRow: 11,
      splitColumns: { first: 1, pixels: 292 },
      splitRows: { first: 2, pixels: 218 },
    });
    const geometry = new CalcGridAxis(table, viewport, true, doc.MaxCol());
    expect(geometry.bands[0]?.clipEnd).toBe(292);
    expect(geometry.Hit(7)).toBe(1);
    expect(geometry.Hit(299)).toBe(6);
    const leading = c.ScrollPaneWheel(
      start.left,
      start.top,
      960,
      720,
      columnPixels(table, 1, 2),
      rowPixels(table, 2, 4),
      true,
      true,
    );
    expect(leading).toEqual({ left: start.left, top: start.top });
    expect(getSheetPaneLayout(doc, 0)).toMatchObject({ first: [3, 5], second: [6, 11] });
    const onePixel = c.ScrollPaneWheel(start.left, start.top, 960, 720, 1, 1, false, false);
    expect(c.viewport.rowOffset).toBe(1);
    expect(c.viewport.columnOffset).toBe(1);
    c.ScrollPaneWheel(
      onePixel.left,
      onePixel.top,
      960,
      720,
      columnPixels(table, 6, 7) - 1,
      rowPixels(table, 11, 13) - 1,
      false,
      false,
    );
    c.viewData.SetActivePart(ScSplitPos.SC_SPLIT_TOPRIGHT);
    expect(getSheetPaneLayout(doc, 0)).toMatchObject({
      first: [3, 5],
      second: [8, 14],
      activePane: SheetPane.TOPRIGHT,
    });
    expect(c.viewData.GetActivePart()).toBe(ScSplitPos.SC_SPLIT_TOPRIGHT);
    expect(c.shell.IsModified()).toBe(false);
    c.MeasureViewport(0, 0, 60, 65);
    expect(c.viewport.splitColumns).toBeUndefined();
    expect(c.viewport.splitRows).toBeUndefined();
    expect(getSheetPaneLayout(doc, 0)?.horizontalPosition).toBe(5100);
  } finally {
    c.Close();
    doc.Dispose();
  }
});

it("keeps bounded cell input/display semantics and shell save-position ownership", /** Covers real stored formula/string/error alternatives and literal apostrophes. @returns Nothing. */ () => {
  const doc = new ScDocument();
  doc.InsertTab(0, unicode("Existing"));
  const shell = new ScDocShell(doc),
    pos = new ScAddress();
  expect(shell.GetDocument()).toBe(doc);
  expect(shell.Undo()).toBe(false);
  expect(shell.Redo()).toBe(false);
  shell.SetDocumentModified();
  expect(shell.IsModified()).toBe(true);
  const controller = new CalcViewController(shell);
  for (const [input, kind] of [
    ["", CellType.CELLTYPE_NONE],
    ["1,234.5", CellType.CELLTYPE_VALUE],
    ["-A1", CellType.CELLTYPE_FORMULA],
    ["=1", CellType.CELLTYPE_FORMULA],
    ["=", CellType.CELLTYPE_STRING],
    ["a", CellType.CELLTYPE_STRING],
  ] as const) {
    controller.EnterString(input);
    expect(doc.GetCellType(pos)).toBe(kind);
  }
  for (const [input, display] of [
    ["'12", "12"],
    ["'text", "text"],
    ["=1/0", "#DIV/0!"],
    ["=1+", "Err:520"],
  ] as const) {
    controller.EnterString(input);
    expect(cellPresentation(doc, pos).text).toBe(display);
  }
  controller.EnterString("text");
  doc.SetFormula(new ScAddress(1, 0, 0), unicode("=A1"), FormulaGrammar.Grammar.GRAM_NATIVE);
  expect(cellPresentation(doc, new ScAddress(1, 0, 0))).toEqual({
    text: "text",
    alignment: "left",
  });
  controller.EnterString("12");
  expect(cellInputText(doc, pos)).toBe("12");
  expect(cellPresentation(doc, pos).text).toBe("12");
  controller.EnterString("");
  expect(cellPresentation(doc, pos).text).toBe("");
  expect(doc.GetCellType(pos)).toBe(CellType.CELLTYPE_NONE);
  controller.Close();
  const clean = new CalcViewController();
  clean.EnterString("1");
  clean.Undo();
  expect(clean.shell.IsModified()).toBe(false);
  clean.Close();
});

it("reports a non-Error presenter failure during a native Sum draft", /** Real public subscription and input owners exercise browser error projection without a replacement view shell. @returns Nothing. */ () => {
  const controller = new CalcViewController();
  let first = true;
  const detach = controller.Subscribe(
    /** A presenter can fail while handling an actual invalidation. @returns Nothing. */ () => {
      if (first) {
        first = false;
        throw "presenter invalidation failed";
      }
    },
  );
  expect(controller.AutoSum()).toBeUndefined();
  expect(controller.error).toBe("presenter invalidation failed");
  detach();
  controller.Close();
});

it("groups native numeric input and restores both absent and direct formats", /** Checks the underlying native items and values across the actual browser undo group. @returns Nothing. */ () => {
  const controller = new CalcViewController();
  try {
    const doc = controller.shell.GetDocument();
    const formatter = doc.GetFormatTable();
    const a1 = new ScAddress();
    const other = new ScAddress(0, 0, 1);
    controller.InsertSheet();
    controller.SelectTab(0, true);
    const decimal = formatter.GetFormatIndex(NfIndexTableOffset.NF_NUMBER_DEC2, 0x0409);
    doc.SetNumberFormat(other, decimal);
    const format =
      /** Reads the actual direct cell item after a history action. @param position - Target. @returns Direct format key. */ (
        position: ScAddress,
      ) =>
        (
          doc.GetPattern(position)?.GetItemSet().GetItemIfSet(ATTR_VALUE_FORMAT, false) as
            SfxUInt32Item | undefined
        )?.GetValue();
    const count = controller.shell.GetUndoManager().GetUndoActionCount();

    controller.EnterString("1e-2");
    expect(doc.GetValue(a1)).toBe(0.01);
    expect(doc.GetValue(other)).toBe(0.01);
    expect(formatter.GetType(format(a1) ?? 0)).toBe(SvNumFormatType.SCIENTIFIC);
    expect(format(other)).toBe(decimal);
    expect(controller.shell.GetUndoManager().GetUndoActionCount()).toBe(count + 1);

    expect(controller.Undo()).toBe(true);
    expect(doc.GetCellType(a1)).toBe(CellType.CELLTYPE_NONE);
    expect(doc.GetCellType(other)).toBe(CellType.CELLTYPE_NONE);
    expect(format(a1)).toBeUndefined();
    expect(format(other)).toBe(decimal);
    expect(controller.Redo()).toBe(true);
    expect(doc.GetValue(a1)).toBe(0.01);
    expect(doc.GetValue(other)).toBe(0.01);
    expect(formatter.GetType(format(a1) ?? 0)).toBe(SvNumFormatType.SCIENTIFIC);
    expect(format(other)).toBe(decimal);
  } finally {
    controller.Close();
  }
});

it("recognizes signed numbers, formulas, and text-format literals at normal entry", /** Verifies that the same native input path performs number recognition and formula admission. @returns Nothing. */ () => {
  const controller = new CalcViewController();
  try {
    const doc = controller.shell.GetDocument();
    controller.EnterString("-12.5%");
    expect(doc.GetValue(new ScAddress())).toBe(-0.125);
    expect(controller.Input()).toBe("-12.5%");
    expect(doc.GetFormatTable().GetType(doc.GetNumberFormat(0, 0, 0))).toBe(
      SvNumFormatType.PERCENT,
    );
    controller.Select(1, 0);
    controller.EnterString("+1+2");
    expect(doc.GetFormulaCell(new ScAddress(1, 0, 0))?.GetValue()).toBe(3);
    controller.Select(2, 0);
    const position = new ScAddress(2, 0, 0);
    const textFormat = doc.GetFormatTable().GetFormatIndex(NfIndexTableOffset.NF_TEXT, 0x0409);
    doc.SetNumberFormat(position, textFormat);
    controller.EnterString("=1+2");
    expect(doc.GetCellType(position)).toBe(CellType.CELLTYPE_STRING);
    expect(text(doc.GetSharedString(position).getString())).toBe("=1+2");
    expect(controller.Input()).toBe("=1+2");
    controller.Select(3, 0);
    controller.EnterString("'12%");
    expect(controller.Input()).toBe("'12%");
  } finally {
    controller.Close();
  }
});

it("keeps the moving end of a reversed selection when the Name Box repeats its range", /** Checks the original Shift anchor and subsequent row traversal. @returns Nothing. */ () => {
  const c = new CalcViewController();
  try {
    c.Select(3, 3);
    c.Navigate(-1, 0, true);
    c.Navigate(0, -1, true);
    expect(c.addressText).toBe("C3:D4");
    c.ChangeAddress("$C$3:$D$4");
    expect(c.GoToAddress()).toBe(true);
    expect(c.Address()).toBe("D4");
    c.Navigate(-1, 0, true);
    expect(c.addressText).toBe("B3:D4");
    c.ChangeAddress("B3:C4");
    expect(c.GoToAddress()).toBe(true);
    expect(c.Address()).toBe("B3");
    expect(c.addressText).toBe("B3:C4");
  } finally {
    c.Close();
  }
});

for (const [grammar, block, cell] of [
  [FormulaGrammar.Grammar.GRAM_NATIVE, "D2:B5", "C3:C3"],
  [FormulaGrammar.Grammar.GRAM_NATIVE_XL_A1, "D2:B5", "C3:C3"],
  [FormulaGrammar.Grammar.GRAM_NATIVE_XL_R1C1, "R2C4:R5C2", "R3C3:R3C3"],
] as const) {
  it(`orders Name Box coordinates and collapses singleton jumps in grammar ${grammar}`, /** Tests dispatch after conversion to a Calc A1 address. @returns Nothing. */ () => {
    const c = new CalcViewController();
    try {
      c.shell.GetDocument().SetGrammar(grammar);
      c.ChangeAddress(block);
      expect(c.GoToAddress()).toBe(true);
      expect(c.Position().GetVars()).toEqual([1, 1, 0]);
      expect(c.viewData.GetMarkData().IsCellMarked(3, 4)).toBe(true);
      c.ChangeAddress(cell);
      expect(c.GoToAddress()).toBe(true);
      expect(c.Position().GetVars()).toEqual([2, 2, 0]);
      expect(c.viewData.GetMarkData().IsMarked()).toBe(false);
    } finally {
      c.Close();
    }
  });
}

it("rejects a hidden sheet in the Name Box without falling through to its neighbor", /** Checks direct calls without a modal owner and a subsequent visible jump. @returns Nothing. */ () => {
  const c = new CalcViewController();
  try {
    c.InsertSheet();
    c.InsertSheet();
    c.SelectTab(0);
    c.shell.GetDocument().SetVisible(1, false);
    c.ChangeAddress("C3:D5");
    expect(c.GoToAddress()).toBe(true);
    c.ChangeAddress("Sheet2");
    expect(c.GoToAddress()).toBe(false);
    expect(c.Position().GetVars()).toEqual([2, 2, 0]);
    expect(c.viewData.GetMarkData().IsCellMarked(3, 4)).toBe(true);
    expect(c.error).toBe("Target sheet is hidden");
    c.ChangeAddress("Sheet3");
    expect(c.GoToAddress()).toBe(true);
    expect(c.Position().Tab()).toBe(2);
    expect(c.error).toBe("");
  } finally {
    c.Close();
  }
});

it("resolves document links across conventions at the current cursor without defining names", /** Checks decoded Excel, Calc and relative addresses through the existing link handler. @returns Nothing. */ () => {
  const c = new CalcViewController();
  const jump =
    /** Activates a local fragment. @param url - Document target. @returns Dispatch result. */ (
      url: string,
    ) => OpenCalcHyperlink(c, { url, target: "" });
  try {
    c.InsertSheet();
    expect(jump("#Sheet1%21C3")).toBe(true);
    expect(c.Position().GetVars()).toEqual([2, 2, 0]);
    expect(jump("#R[-1]C[2]")).toBe(true);
    expect(c.Position().GetVars()).toEqual([4, 1, 0]);
    c.Select(5, 2, true);
    expect(c.addressText).toBe("E2:F3");
    c.Select(4, 1);
    const doc = c.shell.GetDocument();
    doc.SetGrammar(FormulaGrammar.Grammar.GRAM_NATIVE_XL_R1C1);
    expect(jump("#Sheet2.B2%3AC4")).toBe(true);
    expect(c.Position().GetVars()).toEqual([1, 1, 1]);
    expect(c.viewData.GetMarkData().IsCellMarked(2, 3)).toBe(true);
    expect(jump("#R[1]C[1]")).toBe(true);
    expect(c.Position().GetVars()).toEqual([2, 2, 1]);
    expect(jump("#MissingTarget")).toBe(false);
    expect(jump("#%E0%A4")).toBe(false);
    expect(doc.GetRangeName()?.findByUpperName("MISSINGTARGET")).toBeUndefined();
    expect(c.addressText).toBe("R2C2:R4C3");
  } finally {
    c.Close();
  }
});

it("keeps the existing block when document links move the cursor to a cell", /** Checks the different unmark defaults of link and Name Box jumps. @returns Nothing. */ () => {
  const c = new CalcViewController();
  try {
    c.ChangeAddress("B2:D5");
    expect(c.GoToAddress()).toBe(true);
    expect(OpenCalcHyperlink(c, { url: "#C3", target: "" })).toBe(true);
    expect(c.Address()).toBe("C3");
    expect(c.addressText).toBe("B2:D5");
    c.ChangeAddress("C3");
    expect(c.GoToAddress()).toBe(true);
    expect(c.viewData.GetMarkData().IsMarked()).toBe(false);
  } finally {
    c.Close();
  }
});
