/** @fileoverview Source optimal metric dialogs, header sizing and worksheet history. */
import { afterEach, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { ScSetStringParam } from "../../inc/stringutil";
import { ScViewFunc } from "../../source/ui/view/viewfunc";
import { ScViewData } from "../../source/ui/inc/viewdata";
import { ScColBar } from "../../source/ui/view/colrowba";
import { HDR_SIZE_OPTIMUM } from "../../source/ui/inc/hdrcont";
import { ScAddress, ScRange } from "../../inc/address";
import { ScDocShell } from "../../source/ui/docshell/docsh";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";
import { SfxRequest } from "../../../sfx2/source/control/request";
import { SfxUInt16Item } from "../../../svl/source/items/intitem";
import {
  FID_COL_OPT_WIDTH,
  FID_ROW_OPT_HEIGHT,
  GetOptimalPadding,
} from "../../source/ui/view/cellsh3.optimal";

afterEach(cleanup);

it("opens the source optimal row dialog with zero default and lays out explicit line breaks", /** Ports tdf126673 over the real dialog and edit storage. @returns Completion. */ async () => {
  const session = createCalcSession();
  const { controller } = session;
  try {
    render(<CalcWorkbench {...session} />);
    const doc = controller.shell.GetDocument();
    act(
      /** Enters a native multiline draft. @returns Nothing. */ () => {
        controller.Select(0, 1);
        const value = unicode("one\ntwo\nthree");
        const parameter = new ScSetStringParam();
        parameter.setTextInput();
        try {
          doc.SetString(new ScAddress(0, 1, 0), value, parameter);
        } finally {
          value.dispose();
        }
      },
    );
    const previous = doc.GetRowHeight(1, 0);
    fireEvent.click(screen.getByRole("menuitem", { name: "Format" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Rows" }));
    fireEvent.click(screen.getByRole("menuitem", { name: /Optimal Row Height/ }));
    expect(screen.getByRole("dialog", { name: "Optimal Row Height" })).toBeVisible();
    expect(screen.getByRole<HTMLInputElement>("spinbutton", { name: "Add" }).value).toMatch(
      /^0[.,]00/,
    );
    fireEvent.click(screen.getByRole("button", { name: "OK" }));
    await waitFor(
      /** Reads the recalculated native height. @returns Assertion. */ () => {
        expect(doc.GetRowHeight(1, 0)).toBeGreaterThan(previous);
      },
    );
    act(
      /** Reverses the metric operation. @returns Nothing. */ () => {
        expect(controller.Undo()).toBe(true);
      },
    );
    expect(doc.GetRowHeight(1, 0)).toBe(previous);
    act(
      /** Recalculates optimal sizing from the saved source operation. @returns Nothing. */ () => {
        expect(controller.Redo()).toBe(true);
      },
    );
    expect(doc.GetRowHeight(1, 0)).toBeGreaterThan(previous);
  } finally {
    session.Close();
  }
});

it("preserves hidden columns and the typed source padding units", /** Uses the original width/height dispatch arguments. @returns Completion. */ async () => {
  const session = createCalcSession();
  try {
    const doc = session.controller.shell.GetDocument();
    doc.ShowCol(1, 0, false);
    const dispatcher = session.frame.GetDispatcher();
    const width = dispatcher.ExecuteRequest(
      new SfxRequest(FID_COL_OPT_WIDTH, [
        new SfxUInt16Item(FID_COL_OPT_WIDTH, 254),
        new SfxUInt16Item(21160, 2),
      ]),
    );
    if (width.status === "executed") await width.value;
    expect(doc.ColHidden(1, 0)).toBe(true);
    expect(GetOptimalPadding(true)[0]).toBe(144);
    const height = dispatcher.ExecuteRequest(
      new SfxRequest(FID_ROW_OPT_HEIGHT, [new SfxUInt16Item(FID_ROW_OPT_HEIGHT, 254)]),
    );
    if (height.status === "executed") await height.value;
    expect(GetOptimalPadding(false)[0]).toBe(254);
  } finally {
    session.Close();
  }
});

it("fits a column header with no cursor mark using the entire populated column", /** Exercises the source double-click sentinel and host reference-device path. @returns Nothing. */ () => {
  const shell = new ScDocShell(undefined, undefined, {
    screenPixelTwips: 15,
    /** Supplies deterministic test advances. @param _font - Workbook font. @param value - Cell display text. @returns Width in twips. */
    measureTextWidth: (_font, value) => value.length * 120,
  });
  try {
    const doc = shell.GetDocument();
    const source = unicode("A deliberately long value");
    try {
      shell.GetDocument().SetString(new ScAddress(0, 2, 0), source);
    } finally {
      source.dispose();
    }
    const data = new ScViewData(doc);
    data.GetMarkData().SelectTable(0, true);
    const view = new ScViewFunc(data, shell);
    expect(doc.GetColWidth(0, 0)).toBe(1280);
    new ScColBar(view, 1 / 15).SetEntrySize(0, HDR_SIZE_OPTIMUM);
    expect(shell.GetDocument().GetColWidth(0, 0)).toBeGreaterThan(2500);
  } finally {
    shell.Close();
  }
});

it("ports testcommand_SetOptimalColumnWidth for selected cells and named columns", /** Runs named UNO properties through the original source selection matrix. @returns Completion. */ async () => {
  const session = createCalcSession();
  try {
    const { controller, frame } = session;
    vi.spyOn(controller.shell, "GetSizeDevice").mockReturnValue({
      screenPixelTwips: 15,
      /** Supplies the same glyph advance in every populated cell. @param _font - Native font. @param value - Formatted cell text. @returns Width in twips. */
      measureTextWidth: (_font, value) => value.length * 150,
    });
    const doc = controller.shell.GetDocument();
    const marks = controller.viewData.GetMarkData();
    const initial = 5670;
    const values = unicode("WWW");
    try {
      for (let col = 0; col < 5; col++) {
        doc.SetColWidth(col, 0, initial);
        doc.SetString(new ScAddress(col, 0, 0), values);
      }
      for (const [row, value] of [
        [1, "WWWWW"],
        [2, "WWWWWWW"],
      ] as const) {
        const string = unicode(value);
        try {
          doc.SetString(new ScAddress(4, row, 0), string);
        } finally {
          string.dispose();
        }
      }
    } finally {
      values.dispose();
    }
    const dispatcher = frame.GetDispatcher();
    /** Applies the source named metric argument with an optional one-based column. @param column - Column argument. @returns Completion. */
    async function fit(column?: number): Promise<void> {
      const result = dispatcher.Execute(".uno:SetOptimalColumnWidth", {
        aExtraWidth: 0,
        Column: column,
      });
      expect(result.status).toBe("executed");
      if (result.status === "executed") await result.value;
    }
    marks.SetMarkArea(new ScRange(2, 0, 0, 4, 1, 0));
    await fit();
    expect(doc.GetColWidth(0, 0)).toBe(initial);
    expect(doc.GetColWidth(1, 0)).toBe(initial);
    expect(doc.GetColWidth(2, 0)).toBe(doc.GetColWidth(3, 0));
    expect(doc.GetColWidth(2, 0)).toBeLessThan(doc.GetColWidth(4, 0));
    const previous = doc.GetColWidth(4, 0);
    marks.ResetMark();
    marks.SetMarkArea(new ScRange(4, 2, 0));
    await fit();
    expect(doc.GetColWidth(4, 0)).toBeGreaterThan(previous);

    marks.ResetMark();
    marks.SetMarkArea(new ScRange(0, 0, 0, 1, 0, 0));
    doc.SetColWidth(4, 0, initial);
    await fit(5);
    expect(doc.GetColWidth(0, 0)).toBe(initial);
    expect(doc.GetColWidth(1, 0)).toBe(initial);
    expect(doc.GetColWidth(4, 0)).toBeLessThan(initial);
    await fit(1);
    expect(doc.GetColWidth(0, 0)).toBeLessThan(initial);
    expect(doc.GetColWidth(1, 0)).toBe(initial);
  } finally {
    session.Close();
  }
});

it("ports tdf131073 for both axes and keeps filtered rows hidden", /** Resizes masked rows and columns through the original commands. @returns Completion. */ async () => {
  const session = createCalcSession();
  try {
    const { controller, frame } = session;
    const doc = controller.shell.GetDocument();
    const marks = controller.viewData.GetMarkData();
    const content = unicode("Hello World");
    try {
      for (let index = 0; index < 3; index++) {
        doc.SetString(new ScAddress(0, index, 0), content);
        doc.SetString(new ScAddress(index, 0, 0), content);
        doc.SetRowHeightRange(index, index, 0, 1000 * (index + 1));
        doc.SetColWidth(index, 0, 1000 * (index + 1));
      }
    } finally {
      content.dispose();
    }
    const dispatcher = frame.GetDispatcher();
    /** Applies the native axis padding property. @param url - Command URL. @param payload - Named padding. @returns Completion. */
    async function optimal(url: string, payload: Record<string, number>): Promise<void> {
      const result = dispatcher.Execute(url, payload);
      expect(result.status).toBe("executed");
      if (result.status === "executed") await result.value;
    }
    doc.ShowRows(1, 1, 0, false);
    marks.SetMarkArea(new ScRange(0, 0, 0, 0, 2, 0));
    await optimal(".uno:SetOptimalRowHeight", { aExtraHeight: 0 });
    expect(
      [0, 1, 2].map(
        /** Reads visibility. @param row - Source row. @returns Hidden. */ (row) =>
          doc.RowHidden(row, 0),
      ),
    ).toEqual([false, true, false]);
    expect(doc.GetRowHeight(1, 0, false)).toBe(doc.GetRowHeight(0, 0));
    doc.SetRowFiltered(1, 1, 0, true);
    await optimal(".uno:SetOptimalRowHeight", { aExtraHeight: 0 });
    expect(doc.RowHidden(1, 0)).toBe(true);

    doc.ShowCol(1, 0, false);
    marks.ResetMark();
    marks.SetMarkArea(new ScRange(0, 0, 0, 2, 0, 0));
    await optimal(".uno:SetOptimalColumnWidth", { aExtraWidth: 0 });
    expect(
      [0, 1, 2].map(
        /** Reads visibility. @param col - Source column. @returns Hidden. */ (col) =>
          doc.ColHidden(col, 0),
      ),
    ).toEqual([false, true, false]);
    expect(doc.GetColWidth(1, 0, false)).toBe(doc.GetColWidth(0, 0));
  } finally {
    session.Close();
  }
});
