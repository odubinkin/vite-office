/** @fileoverview Native MoveBlock overlap, formula and filtered source regression ports. */
import { expect, it } from "vitest";
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange } from "../../../inc/address";
import { ScTableProtection } from "../../core/data/tabprotection";
import { ScCellMergeOption } from "../view/cellmergeoption";
import { ScPostIt } from "../../../inc/postit";
import { ScDocShell } from "../docshell/docsh";
import type { ScDocument } from "../../../inc/document";
import { AcceptPrivateDrop } from "../view/gridwin.drag-drop";

/** Writes a formula or string through the document's actual input parser. @param doc - Workbook. @param col - Worksheet column. @param row - Worksheet row. @param source - Original cell text. @returns Nothing. */
function setText(doc: ScDocument, col: number, row: number, source: string): void {
  const value = unicode(source);
  try {
    doc.SetString(col, row, 0, value);
  } finally {
    value.dispose();
  }
}

/** Returns the stored formula in the current source grammar. @param doc - Workbook. @param col - Worksheet column. @param row - Worksheet row. @returns Original formula string. */
function formula(doc: ScDocument, col: number, row: number): string {
  const cell = doc.GetFormulaCell(new ScAddress(col, row, 0));
  return cell ? text(cell.GetFormula(doc.GetGrammar())) : "";
}

it("moves an overlapping block, updates contained and dependent references and restores both on undo", /** Ports the pinned native testMoveBlock values and adds an external dependent formula and history. @returns Nothing. */ () => {
  const shell = new ScDocShell();
  try {
    const doc = shell.GetDocument();
    const start = new ScAddress(0, 0, 0);
    const source = new ScRange(start, new ScAddress(2, 0, 0));
    doc.SetValue(start, 1);
    setText(doc, 1, 0, "=A1+1");
    setText(doc, 2, 0, "test");
    setText(doc, 4, 0, "=B1");
    doc.SetNote(start, new ScPostIt(false, "A1 Note"));
    doc.SetNote(new ScAddress(1, 0, 0), new ScPostIt(false, "B1 Note"));
    doc.SetNote(new ScAddress(2, 0, 0), new ScPostIt(false, "C1 Note"));
    expect(shell.GetDocFunc().MoveBlock(source, new ScAddress(1, 0, 0), true)).toBe(true);
    expect(doc.GetValue(new ScAddress(1, 0, 0))).toBe(1);
    expect(formula(doc, 2, 0)).toBe("=B1+1");
    expect(formula(doc, 4, 0)).toBe("=C1");
    expect(text(doc.GetString(new ScAddress(3, 0, 0)))).toBe("test");
    expect(text(doc.GetString(start))).toBe("");
    expect(doc.GetNote(start)).toBeFalsy();
    expect(doc.GetNote(new ScAddress(1, 0, 0))).toBeTruthy();
    expect(doc.GetNote(new ScAddress(2, 0, 0))).toBeTruthy();
    expect(doc.GetNote(new ScAddress(3, 0, 0))).toBeTruthy();
    expect(shell.GetUndoManager().GetUndoActionCount()).toBe(1);
    expect(shell.GetUndoManager().GetUndoAction()?.GetComment()).toBe("Move");
    expect(shell.Undo()).toBe(true);
    expect(doc.GetValue(start)).toBe(1);
    expect(formula(doc, 1, 0)).toBe("=A1+1");
    expect(formula(doc, 4, 0)).toBe("=B1");
    expect(doc.GetNote(start)?.GetText()).toBe("A1 Note");
    expect(text(doc.GetString(new ScAddress(2, 0, 0)))).toBe("test");
    expect(text(doc.GetString(new ScAddress(3, 0, 0)))).toBe("");
    expect(shell.Redo()).toBe(true);
    expect(formula(doc, 2, 0)).toBe("=B1+1");
    expect(formula(doc, 4, 0)).toBe("=C1");
  } finally {
    shell.Close();
  }
});

it("copies relative formulas, excludes filtered source rows and keeps the original source", /** Exercises the original copy branch and its native history. @returns Nothing. */ () => {
  const shell = new ScDocShell();
  try {
    const doc = shell.GetDocument();
    doc.SetValue(new ScAddress(0, 0, 0), 3);
    doc.SetValue(new ScAddress(0, 1, 0), 4);
    doc.SetValue(new ScAddress(0, 2, 0), 5);
    setText(doc, 1, 0, "=A1");
    setText(doc, 1, 2, "=A3");
    doc.SetRowFiltered(1, 1, 0, true);
    const source = new ScRange(0, 0, 0, 1, 2, 0);
    expect(shell.GetDocFunc().MoveBlock(source, new ScAddress(3, 4, 0), false)).toBe(true);
    expect(doc.GetValue(new ScAddress(3, 4, 0))).toBe(3);
    expect(doc.GetValue(new ScAddress(3, 5, 0))).toBe(5);
    expect(formula(doc, 4, 5)).toBe("=D6");
    expect(formula(doc, 1, 2)).toBe("=A3");
    expect(shell.GetUndoManager().GetUndoAction()?.GetComment()).toBe("Copy");
    expect(shell.Undo()).toBe(true);
    expect(formula(doc, 4, 5)).toBe("");
    expect(shell.Redo()).toBe(true);
    expect(formula(doc, 4, 5)).toBe("=D6");
  } finally {
    shell.Close();
  }
});

it("checks the full original hover footprint before showing the compact copy destination", /** Preserves the source difference between filtered drop admission and feedback height. @returns Nothing. */ () => {
  const shell = new ScDocShell();
  try {
    const doc = shell.GetDocument();
    doc.SetRowFiltered(1, 1, 0, true);
    doc.SetRowFiltered(9, 9, 0, true);
    const range = new ScRange(1, 0, 0, 2, 2, 0);
    const source = {
      range,
      cursor: new ScAddress(2, 0, 0),
      columnOffset: 1,
      rowOffset: 0,
      moveAllowed: true,
    };
    expect(AcceptPrivateDrop(doc, source, new ScAddress(6, 5, 0), "move")).toBeUndefined();
    expect(AcceptPrivateDrop(doc, source, new ScAddress(6, 5, 0), "copy")?.range.GetVars()).toEqual(
      [5, 5, 0, 6, 6, 0],
    );
    expect(AcceptPrivateDrop(doc, source, new ScAddress(6, 7, 0), "copy")).toBeUndefined();
    const oneRow = {
      ...source,
      range: new ScRange(1, 1, 0, 2, 1, 0),
    };
    expect(AcceptPrivateDrop(doc, oneRow, new ScAddress(6, 5, 0), "move")?.range.GetVars()).toEqual(
      [5, 5, 0, 6, 5, 0],
    );
  } finally {
    shell.Close();
  }
});

it("rejects a protected target and restores the original cells after a destination merge conflict", /** Verifies native admission and pre-delete rollback without recording a failed move. @returns Nothing. */ () => {
  const shell = new ScDocShell();
  try {
    const doc = shell.GetDocument();
    const func = shell.GetDocFunc();
    const origin = new ScAddress(0, 0, 0);
    const target = new ScAddress(3, 0, 0);
    const source = new ScRange(0, 0, 0, 1, 0, 0);
    const destination = new ScRange(3, 0, 0, 4, 0, 0);
    doc.SetValue(origin, 13);
    doc.SetValue(target, 29);
    const protection = new ScTableProtection();
    protection.setProtected(true);
    doc.SetTabProtection(0, protection);
    expect(func.MoveBlock(source, target, true, true, true, true)).toBe(false);
    expect(doc.GetValue(origin)).toBe(13);
    expect(doc.GetValue(target)).toBe(29);
    doc.SetTabProtection(0, undefined);
    expect(func.MergeCells(new ScCellMergeOption(source), false, false, true)).toBe(true);
    expect(func.MergeCells(new ScCellMergeOption(destination), false, false, true)).toBe(true);
    expect(func.MoveBlock(source, target, true, true, true, true)).toBe(false);
    expect(doc.GetValue(origin)).toBe(13);
    expect(doc.GetValue(target)).toBe(29);
    const merge = new ScRange(origin);
    expect(doc.ExtendMergeRange(merge)).toBe(true);
    expect(merge.equals(source)).toBe(true);
    expect(shell.GetUndoManager().GetUndoActionCount()).toBe(0);
  } finally {
    shell.Close();
  }
});

it("ports the original relative-formula paste and keeps a copied singleton formula unshared", /** Exercises both original native testCopyPasteRelativeFormula cases through MoveBlock. @returns Nothing. */ () => {
  const shell = new ScDocShell();
  try {
    const doc = shell.GetDocument();
    const func = shell.GetDocFunc();
    doc.SetValue(new ScAddress(0, 1, 0), 1);
    doc.SetValue(new ScAddress(0, 3, 0), 2);
    setText(doc, 1, 3, "=A4");
    expect(doc.GetValue(new ScAddress(1, 3, 0))).toBe(2);
    expect(func.MoveBlock(new ScRange(1, 2, 0, 1, 3, 0), new ScAddress(1, 0, 0), false)).toBe(true);
    expect(doc.GetValue(new ScAddress(1, 1, 0))).toBe(1);
    setText(doc, 0, 0, "=ROW()");
    expect(doc.GetFormulaCell(new ScAddress(0, 0, 0))?.IsShared()).toBe(false);
    expect(func.MoveBlock(new ScRange(0, 0, 0), new ScAddress(0, 2, 0), false)).toBe(true);
    expect(doc.GetFormulaCell(new ScAddress(0, 2, 0))?.IsShared()).toBe(false);
    expect(doc.GetValue(new ScAddress(0, 2, 0))).toBe(3);
    setText(doc, 0, 2, "");
    expect(doc.GetFormulaCell(new ScAddress(0, 2, 0))).toBeNull();
  } finally {
    shell.Close();
  }
});
