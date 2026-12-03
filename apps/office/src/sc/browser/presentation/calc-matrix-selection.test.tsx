/** @fileoverview Original Calc matrix selection, formatting and whole-array deletion history. */
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { FormulaGrammar } from "../../../formula/inc/grammar";
import { unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange } from "../../inc/address";
import { ScMatrixMode } from "../../inc/formulacell";
import { ScDocumentImport } from "../../source/core/data/documentimport";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

afterEach(cleanup);

it("selects the original vertical array through the menu and divide accelerator without moving the cursor", /** Ports collapseToCurrentArray through the live sheet and command. @returns Completion. */ async () => {
  const session = createCalcSession();
  const { controller, frame } = session;
  const doc = controller.shell.GetDocument();
  const range = new ScRange(0, 0, 0, 0, 3, 0);
  const importer = new ScDocumentImport(doc);
  const formula = unicode("=A1:A4");
  try {
    importer.setMatrixCells(range, formula, FormulaGrammar.Grammar.GRAM_NATIVE);
    importer.finalize();
    render(<CalcWorkbench {...session} />);
    act(
      /** Moves onto a genuine matrix member. @returns Nothing. */ () => {
        controller.Select(0, 2);
      },
    );
    const marks = controller.viewData.GetMarkData();
    const before = controller.shell.IsModified();
    const manager = controller.shell.GetUndoManager();
    const count = manager.GetUndoActionCount();
    fireEvent.click(screen.getByRole("menuitem", { name: "Edit" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Select" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Select Array Formula" }));
    expect(marks.GetMarkArea().GetVars()).toEqual(range.GetVars());
    expect(controller.viewData.GetCurY()).toBe(2);
    expect(controller.shell.IsModified()).toBe(before);
    expect(manager.GetUndoActionCount()).toBe(count);

    act(
      /** Clears the mark while keeping the cursor. @returns Nothing. */ () => {
        controller.DeselectCells();
      },
    );
    fireEvent.keyDown(screen.getByRole("grid"), { key: "/", code: "NumpadDivide", ctrlKey: true });
    expect(marks.GetMarkArea().GetVars()).toEqual(range.GetVars());
    expect(controller.viewData.GetCurY()).toBe(2);

    const result = frame.GetDispatcher().Execute(".uno:ClearContents");
    expect(result.status).toBe("executed");
    if (result.status === "executed") {
      await act(
        /** Completes native deletion and updates the grid. @returns Completion. */ async () => {
          await result.value;
        },
      );
    }
    expect(doc.GetFormulaCell(new ScAddress(0, 0, 0))).toBeNull();
    expect(doc.GetFormulaCell(new ScAddress(0, 2, 0))).toBeNull();
    act(
      /** Restores native master and relative references. @returns Nothing. */ () => {
        expect(controller.Undo()).toBe(true);
      },
    );
    expect(doc.GetFormulaCell(new ScAddress(0, 0, 0))?.GetMatrixFlag()).toBe(ScMatrixMode.Formula);
    expect(doc.GetFormulaCell(new ScAddress(0, 2, 0))?.GetMatrixFlag()).toBe(
      ScMatrixMode.Reference,
    );
    const recovered = new ScRange();
    expect(doc.GetMatrixFormulaRange(new ScAddress(0, 2, 0), recovered)).toBe(true);
    expect(recovered.GetVars()).toEqual(range.GetVars());
  } finally {
    formula.dispose();
    session.Close();
  }
});
