/** @fileoverview Mounted Calc directional fills, input line refresh and native Autofill history. */
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange } from "../../inc/address";
import { ATTR_FONT_WEIGHT } from "../../inc/scitems";
import type { ScDocument } from "../../inc/document";
import { ScTableProtection } from "../../source/core/data/tabprotection";
import { createCalcSession } from "../composition/calc-module";
import { cellPresentation } from "../editor/cell-input";
import { CalcWorkbench } from "./calc-workbench";

let active: ReturnType<typeof createCalcSession> | undefined;
afterEach(
  /** Releases the mounted worksheet and its snapshots. @returns Nothing. */ () => {
    cleanup();
    active?.Close();
    active = undefined;
  },
);

/** Mounts actual Calc command and view owners. @returns Current session. */
function fixture() {
  active = createCalcSession();
  render(<CalcWorkbench {...active} />);
  return active;
}

/** Seeds native cell content without adding an undo action. @param doc - Workbook. @param address - Cell. @param value - Native input. @returns Nothing. */
function seed(doc: ScDocument, address: ScAddress, value: string): void {
  const source = unicode(value);
  try {
    doc.SetString(address, source);
  } finally {
    source.dispose();
  }
}

it("ports tdf54197 adjacent Ctrl+D and the source input-line refresh", /** Uses the original adjacent single-cell scenario through the worksheet keyboard. @returns Nothing. */ () => {
  const { controller, frame } = fixture();
  const doc = controller.shell.GetDocument();
  const dispatcher = frame.GetDispatcher();
  expect(dispatcher.QueryDispatch(".uno:FillDown")?.slot.slotId).toBe(26224);
  expect(dispatcher.QueryState(".uno:FillDown").enabled).toBe(false);
  act(
    /** Seeds A1 and puts the cursor on A2. @returns Nothing. */ () => {
      seed(doc, new ScAddress(), "t");
      controller.Select(0, 1);
    },
  );
  expect(dispatcher.QueryState(".uno:FillDown").enabled).toBe(true);
  const input = screen.getByRole("textbox", { name: "Input line" });
  expect(input).toHaveValue("");
  fireEvent.keyDown(screen.getByRole("grid"), { key: "d", ctrlKey: true });
  expect(cellPresentation(doc, new ScAddress(0, 1, 0)).text).toBe("t");
  expect(input).toHaveValue("t");
  expect(controller.shell.GetUndoManager().GetUndoActionCount()).toBe(1);
  fireEvent.keyDown(screen.getByRole("grid"), { key: "z", ctrlKey: true });
  expect(cellPresentation(doc, new ScAddress(0, 1, 0)).text).toBe("");
  expect(controller.Address()).toBe("A1");
  expect(input).toHaveValue("t");
});

it("fills the native source strip in all directions, relocates formulas and supports redo", /** Verifies the original directional source edges and one grouped history action. @returns Nothing. */ () => {
  const { controller, frame } = fixture();
  const doc = controller.shell.GetDocument();
  const dispatcher = frame.GetDispatcher();
  act(
    /** Fills four independent directional ranges. @returns Nothing. */ () => {
      seed(doc, new ScAddress(0, 0, 0), "2");
      seed(doc, new ScAddress(1, 0, 0), "3");
      seed(doc, new ScAddress(0, 2, 0), "=A1");
      controller.GetViewShell().MarkRange(new ScRange(0, 2, 0, 1, 2, 0), false);
      controller.Changed();
      dispatcher.Execute(".uno:FillRight");
      seed(doc, new ScAddress(1, 4, 0), "11");
      controller.Select(0, 4);
      dispatcher.Execute(".uno:FillLeft");
      seed(doc, new ScAddress(0, 7, 0), "12");
      controller.Select(0, 6);
      dispatcher.Execute(".uno:FillUp");
      seed(doc, new ScAddress(0, 9, 0), "13");
      controller.GetViewShell().MarkRange(new ScRange(0, 9, 0, 0, 11, 0), false);
      controller.Changed();
      dispatcher.Execute(".uno:FillDown");
    },
  );
  expect(doc.GetValue(new ScAddress(1, 2, 0))).toBe(3);
  expect(doc.GetValue(new ScAddress(0, 4, 0))).toBe(11);
  expect(doc.GetValue(new ScAddress(0, 6, 0))).toBe(12);
  expect(doc.GetValue(new ScAddress(0, 11, 0))).toBe(13);
  act(
    /** Replays the original Fill Down result through history. @returns Nothing. */ () => {
      dispatcher.Execute(".uno:Undo");
      expect(doc.GetValue(new ScAddress(0, 11, 0))).toBe(0);
      dispatcher.Execute(".uno:Redo");
    },
  );
  expect(doc.GetValue(new ScAddress(0, 11, 0))).toBe(13);
});

it("ports tdf48274 with a manually hidden row in a full-width selection", /** Fills visible rows of the original whole-row mark. @returns Nothing. */ () => {
  const { controller, frame } = fixture();
  const doc = controller.shell.GetDocument();
  const dispatcher = frame.GetDispatcher();
  act(
    /** Seeds two destinations, one of which is hidden. @returns Nothing. */ () => {
      seed(doc, new ScAddress(0, 0, 0), "1");
      seed(doc, new ScAddress(0, 1, 0), "2");
      seed(doc, new ScAddress(0, 2, 0), "2");
      doc.SetRowHidden(1, 1, 0, true);
      controller.GetViewShell().MarkRange(new ScRange(0, 0, 0, doc.MaxCol(), 2, 0), false);
      controller.Changed();
      dispatcher.Execute(".uno:FillDown");
    },
  );
  expect(doc.GetValue(new ScAddress(0, 0, 0))).toBe(1);
  expect(doc.GetValue(new ScAddress(0, 1, 0))).toBe(2);
  expect(doc.GetValue(new ScAddress(0, 2, 0))).toBe(1);
});

it("ports tdf94208 clearing destinations from a blank source and restoring dependent formulas", /** Exercises the full-width source and its COUNT reference before, during and after Undo. @returns Nothing. */ () => {
  const { controller, frame } = fixture();
  const doc = controller.shell.GetDocument();
  const dispatcher = frame.GetDispatcher();
  const counter = new ScAddress();
  act(
    /** Applies the original full-row Fill Down with B3 empty. @returns Nothing. */ () => {
      seed(doc, counter, "=COUNTA(B:B)");
      for (let row = 2; row <= 7; row++) seed(doc, new ScAddress(0, row, 0), "Range");
      seed(doc, new ScAddress(1, 5, 0), "Test");
      expect(doc.GetValue(counter)).toBe(1);
      controller.GetViewShell().MarkRange(new ScRange(0, 2, 0, doc.MaxCol(), 7, 0), false);
      controller.Changed();
      dispatcher.Execute(".uno:FillDown");
    },
  );
  expect(doc.GetValue(counter)).toBe(0);
  act(
    /** Undoes the whole fill. @returns Nothing. */ () => {
      dispatcher.Execute(".uno:Undo");
    },
  );
  expect(doc.GetValue(counter)).toBe(1);
  expect(cellPresentation(doc, new ScAddress(1, 5, 0)).text).toBe("Test");
  for (let row = 2; row <= 7; row++)
    expect(cellPresentation(doc, new ScAddress(0, row, 0)).text).toBe("Range");
});

it("copies each marked sheet's own source and refuses protected destinations", /** Checks grouped-sheet membership and all-or-nothing block guards. @returns Nothing. */ () => {
  const { controller, frame } = fixture();
  const doc = controller.shell.GetDocument();
  const dispatcher = frame.GetDispatcher();
  const second = unicode("Other");
  try {
    act(
      /** Fills both sheets from their respective first rows. @returns Nothing. */ () => {
        doc.InsertTab(1, second);
        seed(doc, new ScAddress(0, 0, 0), "21");
        seed(doc, new ScAddress(0, 0, 1), "22");
        controller.Select(0, 1);
        controller.viewData.GetMarkData().SelectTable(1, true);
        controller.Changed();
        dispatcher.Execute(".uno:FillDown");
      },
    );
    expect(doc.GetValue(new ScAddress(0, 1, 0))).toBe(21);
    expect(doc.GetValue(new ScAddress(0, 1, 1))).toBe(22);
    act(
      /** Undoes both sheets and locks the second sheet before another request. @returns Nothing. */ () => {
        dispatcher.Execute(".uno:Undo");
        const locked = new ScTableProtection();
        locked.setProtected(true);
        doc.SetTabProtection(1, locked);
        controller.Changed();
      },
    );
    expect(doc.GetValue(new ScAddress(0, 1, 0))).toBe(0);
    expect(doc.GetValue(new ScAddress(0, 1, 1))).toBe(0);
    expect(dispatcher.QueryState(".uno:FillDown").enabled).toBe(false);
  } finally {
    second.dispose();
  }
});

it("keeps a destination under an empty source when the filled block has a hidden row", /** Preserves the pinned FillSeries filtered-destination behavior. @returns Nothing. */ () => {
  const { controller, frame } = fixture();
  const doc = controller.shell.GetDocument();
  act(
    /** Fills A1:A3 with an empty A1 and hidden A2. @returns Nothing. */ () => {
      seed(doc, new ScAddress(0, 1, 0), "17");
      seed(doc, new ScAddress(0, 2, 0), "19");
      doc.SetRowHidden(1, 1, 0, true);
      controller.GetViewShell().MarkRange(new ScRange(0, 0, 0, 0, 2, 0), false);
      controller.Changed();
      frame.GetDispatcher().Execute(".uno:FillDown");
    },
  );
  expect(doc.GetValue(new ScAddress(0, 1, 0))).toBe(17);
  expect(doc.GetValue(new ScAddress(0, 2, 0))).toBe(19);
});

it("fills source attributes and repeats the last direction over the next live selection", /** Verifies full native patterns and Repeat routing. @returns Nothing. */ () => {
  const { controller, frame } = fixture();
  const doc = controller.shell.GetDocument();
  const dispatcher = frame.GetDispatcher();
  const a1 = new ScAddress();
  const a2 = new ScAddress(0, 1, 0);
  const a3 = new ScAddress(0, 2, 0);
  const originalWeight = doc.GetPattern(a2)?.GetItem(ATTR_FONT_WEIGHT);
  act(
    /** Defines a styled source and fills down. @returns Nothing. */ () => {
      seed(doc, a1, "styled");
      controller.SetCharacterFormat("bold", true);
      controller.Select(0, 1);
      dispatcher.Execute(".uno:FillDown");
    },
  );
  const sourceWeight = doc.GetPattern(a1)?.GetItem(ATTR_FONT_WEIGHT);
  expect(sourceWeight).not.toBe(originalWeight);
  expect(doc.GetPattern(a2)?.GetItem(ATTR_FONT_WEIGHT)).toBe(sourceWeight);
  expect(dispatcher.QueryState(".uno:Repeat").enabled).toBe(true);
  act(
    /** Repeats the direction against the new adjacent cell. @returns Nothing. */ () => {
      controller.Select(0, 2);
    },
  );
  fireEvent.keyDown(screen.getByRole("grid"), { key: "Y", ctrlKey: true, shiftKey: true });
  expect(cellPresentation(doc, a3).text).toBe("styled");
  expect(doc.GetPattern(a3)?.GetItem(ATTR_FONT_WEIGHT)).toBe(sourceWeight);
});

it("disables a directional source edge that would split an array formula", /** Keeps an existing native matrix contiguous. @returns Nothing. */ () => {
  const { controller, frame } = fixture();
  const doc = controller.shell.GetDocument();
  const dispatcher = frame.GetDispatcher();
  const matrix = new ScRange(0, 0, 0, 0, 1, 0);
  const source = unicode("=B1:B2");
  try {
    act(
      /** Enters a matrix and selects both rows as a directional fill range. @returns Nothing. */ () => {
        doc.SetValue(new ScAddress(1, 0, 0), 5);
        doc.SetValue(new ScAddress(1, 1, 0), 8);
        controller.GetViewShell().MarkRange(matrix, false);
        expect(controller.GetViewShell().EnterMatrix(source, doc.GetGrammar())).toBe(true);
        controller.GetViewShell().MarkRange(matrix, false);
        controller.Changed();
      },
    );
    expect(dispatcher.QueryState(".uno:FillDown").enabled).toBe(false);
    expect(doc.GetValue(matrix.aStart)).toBe(5);
    expect(doc.GetValue(matrix.aEnd)).toBe(8);
  } finally {
    source.dispose();
  }
});

it("fills separate visible formula spans and listens to their relocated references", /** Exercises the native shared formula span path around a hidden row. @returns Nothing. */ () => {
  const { controller, frame } = fixture();
  const doc = controller.shell.GetDocument();
  const dispatcher = frame.GetDispatcher();
  act(
    /** Fills B1:B5 from a relative formula while B3 is hidden. @returns Nothing. */ () => {
      for (let row = 0; row < 5; row++) doc.SetValue(new ScAddress(0, row, 0), row + 1);
      seed(doc, new ScAddress(1, 0, 0), "=A1*2");
      doc.SetRowHidden(2, 2, 0, true);
      controller.GetViewShell().MarkRange(new ScRange(1, 0, 0, 1, 4, 0), false);
      controller.Changed();
      dispatcher.Execute(".uno:FillDown");
    },
  );
  const b5 = new ScAddress(1, 4, 0);
  expect(doc.GetValue(new ScAddress(1, 1, 0))).toBe(4);
  expect(doc.GetFormulaCell(new ScAddress(1, 2, 0))).toBeNull();
  expect(doc.GetFormulaCell(b5)?.GetSharedLength()).toBe(2);
  expect(doc.GetValue(b5)).toBe(10);
  act(
    /** Changes the shifted dependency after the fill. @returns Nothing. */ () => {
      doc.SetValue(new ScAddress(0, 4, 0), 9);
    },
  );
  expect(doc.GetValue(b5)).toBe(18);
});

it("fills a marked rectangle of empty cells from the Sheet menu", /** Exercises the complete browser menu route with keyboard selection. @returns Nothing. */ () => {
  const { controller } = fixture();
  const doc = controller.shell.GetDocument();
  act(
    /** Creates the source word and restores the starting cell. @returns Nothing. */ () => {
      controller.EnterString("Apple");
      controller.Select(0, 0);
    },
  );
  const grid = screen.getByRole("grid");
  fireEvent.keyDown(grid, { key: "ArrowDown", shiftKey: true });
  fireEvent.keyDown(grid, { key: "ArrowDown", shiftKey: true });
  const selection = new ScRange();
  controller.viewData.GetSimpleArea(selection);
  expect(selection.GetVars()).toEqual([0, 0, 0, 0, 2, 0]);
  fireEvent.click(screen.getByRole("menuitem", { name: /^Sheet$/ }));
  fireEvent.click(screen.getByRole("menuitem", { name: /^Fill Cells$/ }));
  fireEvent.click(screen.getByRole("menuitem", { name: /^Fill Down$/ }));
  expect(cellPresentation(doc, new ScAddress(0, 1, 0)).text).toBe("Apple");
  expect(cellPresentation(doc, new ScAddress(0, 2, 0)).text).toBe("Apple");
});
