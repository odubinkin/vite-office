/** @fileoverview Native Calc AutoFilter UI, worksheet state, and history. */
import plus from "../../../icon-themes/colibre_svg/res/plus.svg";
import minus from "../../../icon-themes/colibre_svg/res/minus.svg";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { SvxBrushItem } from "../../../editeng/inc/brushitem";
import { SvxColorItem } from "../../../editeng/source/items/textitem.color";
import { NfIndexTableOffset } from "../../../svl/inc/zforlist";
import { COL_AUTO, Color } from "../../../tools/inc/color";
import { ScAddress, ScRange } from "../../inc/address";
import { ScColorScaleEntry, ScColorScaleFormat } from "../../inc/colorscale";
import { ScConditionalFormat } from "../../inc/conditio";
import { ScQueryOp } from "../../inc/global";
import { ScRangeList } from "../../inc/rangelst";
import { ATTR_BACKGROUND, ATTR_FONT_COLOR } from "../../inc/scitems";
import { ScTableProtectionOption } from "../../inc/tabprotection";
import { GetFilterMonthName } from "../../source/ui/cctrl/checklistmenu";
import { ScDocOptions } from "../../source/core/tool/docoptio";
import { ScDBData } from "../../source/core/tool/dbdata";
import { ScTableProtection } from "../../source/core/data/tabprotection";
import { readOdsDocument, writeOdsDocument } from "../../source/filter/xml/xmlwrap";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

let session: ReturnType<typeof createCalcSession> | undefined;

afterEach(
  /** Disposes the mounted workbook after each scenario. @returns Nothing. */ () => {
    cleanup();
    session?.Close();
    session = undefined;
  },
);

/** Sets up the worksheet with actual native scalar input. @param rows - Source data rows. @returns Active Calc session. */
function mount(rows: readonly (readonly string[])[]) {
  session = createCalcSession();
  const { controller } = session;
  for (const [row, cells] of rows.entries())
    for (const [col, value] of cells.entries()) {
      if (!value) continue;
      controller.Select(col, row);
      expect(controller.EnterString(value)).toBe(true);
    }
  controller.Select(0, 0);
  render(<CalcWorkbench {...session} />);
  return session;
}

/** Executes a native command on the active frame. @param url - Original UNO URL. @returns Completion. */
async function command(url: string): Promise<void> {
  await act(
    /** Dispatches the native request. @returns Dispatch result. */ async () =>
      session?.frame.GetDispatcher().Execute(url),
  );
}

/** Clicks the flagged worksheet header and returns the live popup. @param label - Header cell address. @returns AutoFilter controls. */
function open(label: string) {
  fireEvent.click(screen.getByRole("button", { name: `AutoFilter ${label}` }));
  return within(screen.getByRole("dialog", { name: `AutoFilter ${label}` }));
}

/** Advances only the native checklist delay for one edit. @param input - Search box. @param value - Typed text. @returns Nothing. */
function filterSearch(input: HTMLElement, value: string): void {
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
  try {
    fireEvent.change(input, { target: { value } });
    act(
      /** Delivers the pending checklist update. @returns Nothing. */ () => {
        vi.advanceTimersByTime(350);
      },
    );
  } finally {
    vi.useRealTimers();
  }
}

/** Accepts the current native checklist. @param label - Header cell address. @returns Completion. */
async function confirm(label: string): Promise<void> {
  await act(
    /** Submits the current values. @returns Native event result. */ async () =>
      fireEvent.click(
        within(screen.getByRole("dialog", { name: `AutoFilter ${label}` })).getByRole("button", {
          name: "OK",
        }),
      ),
  );
}

it("draws native header buttons and filters several columns with undo and ODS persistence", /** Ports the multiple-row AutoFilter workflow using actual workbook rows. @returns Completion. */ async () => {
  const { controller, frame } = mount([
    ["Region", "Quantity"],
    ["West", "2"],
    ["East", "5"],
    ["West", "7"],
    ["", "9"],
  ]);
  const doc = controller.shell.GetDocument();
  await command(".uno:DataFilterAutoFilter");
  expect(frame.GetDispatcher().QueryState(".uno:DataFilterAutoFilter").checked).toBe(true);
  const data = doc.GetAnonymousDBData(0);
  expect(data?.GetQueryParam().bHasHeader).toBe(true);
  expect(data?.GetArea().equals(new ScRange(0, 0, 0, 1, 4, 0))).toBe(true);

  const regionMark = screen.getByRole("button", { name: "AutoFilter A1" });
  const quantityMark = screen.getByRole("button", { name: "AutoFilter B1" });
  expect(regionMark.querySelector("svg rect")).toBeNull();
  const region = open("A1");
  expect(region.getByRole("checkbox", { name: "(empty)" })).toBeChecked();
  filterSearch(region.getByRole("searchbox", { name: "Search" }), "West");
  expect(region.queryByRole("checkbox", { name: "East" })).toBeNull();
  const west = region.getByRole("checkbox", { name: "West" });
  fireEvent.click(west);
  expect(region.getByRole("button", { name: "OK" })).toBeDisabled();
  fireEvent.click(west);
  await confirm("A1");
  expect(doc.RowFiltered(1, 0)).toBe(false);
  expect(doc.RowFiltered(2, 0)).toBe(true);
  expect(doc.RowHidden(4, 0)).toBe(true);

  expect(regionMark.querySelector("svg rect")).not.toBeNull();
  expect(quantityMark.querySelector("svg rect")).toBeNull();
  const quantity = open("B1");
  expect(quantity.getByRole("checkbox", { name: "5" })).toBeDisabled();
  fireEvent.click(quantity.getByRole("checkbox", { name: "2" }));
  await confirm("B1");
  expect(quantityMark.querySelector("svg rect")).not.toBeNull();
  expect(doc.RowHidden(1, 0)).toBe(true);
  expect(doc.RowHidden(3, 0)).toBe(false);

  act(
    /** Restores only the last filter field and its row visibility. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
    },
  );
  expect(regionMark.querySelector("svg rect")).not.toBeNull();
  expect(quantityMark.querySelector("svg rect")).toBeNull();
  expect(doc.RowHidden(1, 0)).toBe(false);
  expect(doc.RowHidden(2, 0)).toBe(true);
  act(
    /** Reapplies the second field. @returns Nothing. */ () => {
      expect(controller.Redo()).toBe(true);
    },
  );
  expect(doc.RowHidden(1, 0)).toBe(true);

  const reopened = await readOdsDocument(await writeOdsDocument(doc));
  try {
    expect(reopened.GetAnonymousDBData(0)?.HasAutoFilter()).toBe(true);
    expect(reopened.GetAnonymousDBData(0)?.GetQueryParam().entries).toHaveLength(2);
    expect(reopened.RowFiltered(1, 0)).toBe(true);
    expect(reopened.RowFiltered(3, 0)).toBe(false);
  } finally {
    reopened.Dispose();
  }
});

it("hides buttons independently of filter criteria and preserves distinct clear commands", /** Tests native header visibility history and current-field clearing. @returns Completion. */ async () => {
  const { controller } = mount([
    ["Items", "Count"],
    ["Apple", "3"],
    ["Banana", "8"],
    ["", "12"],
  ]);
  const doc = controller.shell.GetDocument();
  doc.SetRowHidden(2, 2, 0, true);
  await command(".uno:DataFilterAutoFilter");
  const popup = open("A1");
  fireEvent.click(popup.getByRole("button", { name: "Filter by Condition" }));
  await act(
    /** Filters only empty cells through the source condition menu. @returns Event result. */ async () =>
      fireEvent.click(popup.getByRole("button", { name: "Empty" })),
  );
  expect(doc.RowFiltered(1, 0)).toBe(true);
  expect(doc.RowFiltered(3, 0)).toBe(false);

  await command(".uno:DataFilterHideAutoFilter");
  expect(screen.queryByRole("button", { name: "AutoFilter A1" })).toBeNull();
  expect(doc.RowFiltered(1, 0)).toBe(true);
  act(
    /** Reinstates only the button flags. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
    },
  );
  expect(screen.getByRole("button", { name: "AutoFilter A1" })).toBeInTheDocument();
  expect(doc.RowFiltered(1, 0)).toBe(true);

  await command(".uno:ClearAutoFilter");
  expect(doc.RowFiltered(1, 0)).toBe(false);
  expect(doc.RowHidden(2, 0)).toBe(false);
  expect(screen.getByRole("button", { name: "AutoFilter A1" })).toBeInTheDocument();
  await command(".uno:DataFilterAutoFilter");
  expect(screen.queryByRole("button", { name: "AutoFilter A1" })).toBeNull();
});

it("keeps the native non-Yes header outcome on an all-text range", /** Answers No in the original optional header question and still gets native filter buttons. @returns Completion. */ async () => {
  const { controller, frame } = mount([["Kind"], ["Fruit"], ["Grain"]]);
  const doc = controller.shell.GetDocument();
  fireEvent.keyDown(screen.getByRole("grid", { name: "Spreadsheet" }), {
    key: "L",
    code: "KeyL",
    ctrlKey: true,
    shiftKey: true,
  });
  const question = within(screen.getByRole("dialog", { name: "AutoFilter" }));
  await act(
    /** Declines the column labels on the original request. @returns Event result. */ async () =>
      fireEvent.click(question.getByRole("button", { name: "No" })),
  );
  expect(screen.getByRole("button", { name: "AutoFilter A1" })).toBeInTheDocument();
  expect(doc.GetAnonymousDBData(0)?.GetQueryParam().bHasHeader).toBe(false);
  expect(frame.GetDispatcher().QueryState(".uno:DataFilterAutoFilter").checked).toBe(false);
  const popup = open("A1");
  expect(popup.getByRole("checkbox", { name: "Kind" })).toBeChecked();
});

it("uses a named database range and honors the sheet protection AutoFilter permission", /** Checks the original protected-sheet guard and the named total row. @returns Completion. */ async () => {
  const { controller, frame } = mount([["Value"], ["1"], ["2"], ["10"]]);
  const doc = controller.shell.GetDocument();
  const database = new ScDBData("Inventory", new ScRange(0, 0, 0, 0, 3, 0), true, true, true);
  expect(doc.GetDBCollection().getNamedDBs().insert(database)).toBe(true);
  const protection = new ScTableProtection();
  protection.setProtected(true);
  protection.setOption(ScTableProtectionOption.AUTOFILTER, false);
  doc.SetTabProtection(0, protection);
  expect(frame.GetDispatcher().QueryState(".uno:DataFilterAutoFilter").enabled).toBe(false);
  protection.setOption(ScTableProtectionOption.AUTOFILTER, true);
  doc.SetTabProtection(0, protection);
  await command(".uno:DataFilterAutoFilter");
  expect(database.HasAutoFilter()).toBe(true);
  expect(doc.GetAnonymousDBData(0)).toBeNull();
  const popup = open("A1");
  expect(popup.queryByRole("checkbox", { name: "10" })).toBeNull();
  fireEvent.click(popup.getByRole("checkbox", { name: "2" }));
  await confirm("A1");
  expect(doc.RowFiltered(2, 0)).toBe(true);
  expect(doc.RowFiltered(3, 0)).toBe(false);
  await command(".uno:DataFilterRemoveFilter");
  expect(doc.RowFiltered(2, 0)).toBe(false);
  expect(screen.getByRole("button", { name: "AutoFilter A1" })).toBeInTheDocument();
});

/** Opens the original modeless filter dialog without waiting for its response. @returns Dialog controls. */
async function standard() {
  await act(
    /** Starts the slot and lets render mount the pending dialog. @returns Nothing. */ async () => {
      void session?.frame.GetDispatcher().Execute(".uno:DataFilterStandardFilter");
    },
  );
  return within(screen.getByRole("dialog", { name: "Standard Filter" }));
}

it("ports Standard Filter OR criteria, native initial field, reopen and restore", /** Applies an ordered native query from the menu. @returns Completion. */ async () => {
  const { controller } = mount([
    ["a", "b"],
    ["1", "2"],
    ["2", "3"],
    ["3", "4"],
    ["4", "5"],
  ]);
  const doc = controller.shell.GetDocument();
  const dialog = await standard();
  expect(dialog.getByRole("combobox", { name: "Field name 1" })).toHaveValue("0");
  expect(dialog.getByRole("combobox", { name: "Field name 2" })).toBeDisabled();
  fireEvent.change(dialog.getByRole("combobox", { name: "Value 1" }), { target: { value: "1" } });
  fireEvent.change(dialog.getByRole("combobox", { name: "Operator 2" }), {
    target: { value: "1" },
  });
  fireEvent.change(dialog.getByRole("combobox", { name: "Field name 2" }), {
    target: { value: "1" },
  });
  fireEvent.change(dialog.getByRole("combobox", { name: "Value 2" }), { target: { value: "3" } });
  await act(
    /** Accepts the original query. @returns Event result. */ async () =>
      fireEvent.click(dialog.getByRole("button", { name: "OK" })),
  );
  expect(
    [1, 2, 3, 4].map(
      /** Reads native visibility. @param row - Sheet row. @returns Whether filtered. */ (row) =>
        doc.RowFiltered(row, 0),
    ),
  ).toEqual([false, false, true, true]);
  const reopened = await standard();
  expect(reopened.getByRole("combobox", { name: "Operator 2" })).toHaveValue("1");
  expect(reopened.getByRole("combobox", { name: "Value 2" })).toHaveValue("3");
  fireEvent.click(reopened.getByRole("button", { name: "Clear" }));
  expect(reopened.getByRole("combobox", { name: "Field name 1" })).toHaveValue("");
  fireEvent.click(reopened.getByRole("button", { name: "Cancel" }));
  expect(doc.RowFiltered(4, 0)).toBe(true);
  act(
    /** Restores the prior range visibility. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
    },
  );
  expect(doc.RowFiltered(4, 0)).toBe(false);
});

it("ports Standard Filter regular expressions, case and distinct results through the AutoFilter menu", /** Enters the original filter child from its native header. @returns Completion. */ async () => {
  const { controller } = mount([
    ["First", "Numeric"],
    ["apple", "1"],
    ["Apple", "2"],
    ["apple", "1"],
    ["berry", "3"],
  ]);
  const doc = controller.shell.GetDocument();
  await command(".uno:DataFilterAutoFilter");
  const popup = open("A1");
  fireEvent.click(popup.getByRole("button", { name: "Filter by Condition" }));
  await act(
    /** Opens the standard criterion editor from the native popup. @returns Event result. */ async () =>
      fireEvent.click(popup.getByRole("button", { name: "Standard Filter…" })),
  );
  const dialog = within(screen.getByRole("dialog", { name: "Standard Filter" }));
  fireEvent.click(dialog.getByText("Options"));
  fireEvent.click(dialog.getByRole("checkbox", { name: "Case sensitive" }));
  fireEvent.click(dialog.getByRole("checkbox", { name: "Regular expressions" }));
  fireEvent.click(dialog.getByRole("checkbox", { name: "No duplications" }));
  fireEvent.change(dialog.getByRole("combobox", { name: "Value 1" }), {
    target: { value: "^a.*" },
  });
  await act(
    /** Accepts the case-sensitive expression and duplicate policy. @returns Event result. */ async () =>
      fireEvent.click(dialog.getByRole("button", { name: "OK" })),
  );
  expect(
    [1, 2, 3, 4].map(
      /** Checks the sheet's retained unique result. @param row - Sheet row. @returns Whether it was excluded. */ (
        row,
      ) => doc.RowFiltered(row, 0),
    ),
  ).toEqual([false, true, true, true]);
  const reopened = await standard();
  fireEvent.click(reopened.getByText("Options"));
  expect(reopened.getByRole("checkbox", { name: "Regular expressions" })).toBeChecked();
  expect(reopened.getByRole("checkbox", { name: "Case sensitive" })).toBeChecked();
  expect(reopened.getByRole("checkbox", { name: "No duplications" })).toBeChecked();
  fireEvent.click(reopened.getByRole("button", { name: "Cancel" }));
});

it("keeps a fifth Standard Filter criterion and compares a formatted percentage", /** Exercises typed percent and criterion beyond the four visible rows. @returns Completion. */ async () => {
  const { controller } = mount([
    ["Text", "Fraction"],
    ["even", "20%"],
    ["odd", "50%"],
    ["even", "80%"],
  ]);
  const doc = controller.shell.GetDocument();
  const dialog = await standard();
  for (let index = 1; index <= 5; index++) {
    if (index > 1)
      fireEvent.change(dialog.getByRole("combobox", { name: `Operator ${index}` }), {
        target: { value: "0" },
      });
    fireEvent.change(dialog.getByRole("combobox", { name: `Field name ${index}` }), {
      target: { value: index === 5 ? "1" : "0" },
    });
    fireEvent.change(dialog.getByRole("combobox", { name: `Value ${index}` }), {
      target: { value: index === 5 ? "80%" : "even" },
    });
  }
  await act(
    /** Submits the entire scrolled criterion list. @returns Event result. */ async () =>
      fireEvent.click(dialog.getByRole("button", { name: "OK" })),
  );
  expect(doc.RowFiltered(1, 0)).toBe(true);
  expect(doc.RowFiltered(3, 0)).toBe(false);
  const query = doc.GetAnonymousDBData(0)?.GetQueryParam();
  expect(query?.entries).toHaveLength(5);
  expect(query?.entries[4]?.items[0]).toEqual({ type: "number", value: 0.8, lexical: "80%" });
});

it("applies an anonymous Standard Filter header and the Does not end with condition independently", /** Ports the native negative suffix condition and header switch. @returns Completion. */ async () => {
  const { controller } = mount([["Kind"], ["cab"], ["ABC"], ["label"]]);
  const doc = controller.shell.GetDocument();
  const dialog = await standard();
  fireEvent.click(dialog.getByText("Options"));
  const header = dialog.getByRole("checkbox", { name: "Range contains column labels" });
  expect(header).not.toBeChecked();
  expect(dialog.getByRole("combobox", { name: "Field name 1" })).toHaveDisplayValue("Column A");
  fireEvent.click(header);
  expect(dialog.getByRole("combobox", { name: "Field name 1" })).toHaveDisplayValue("Kind");
  fireEvent.change(dialog.getByRole("combobox", { name: "Condition 1" }), {
    target: { value: "15" },
  });
  fireEvent.change(dialog.getByRole("combobox", { name: "Value 1" }), { target: { value: "ab" } });
  await act(
    /** Applies the anonymous header and suffix test. @returns Event result. */ async () =>
      fireEvent.click(dialog.getByRole("button", { name: "OK" })),
  );
  expect(doc.RowFiltered(0, 0)).toBe(false);
  expect(doc.RowFiltered(1, 0)).toBe(true);
  expect(doc.RowFiltered(2, 0)).toBe(false);
  expect(doc.GetAnonymousDBData(0)?.GetQueryParam().bHasHeader).toBe(true);
  act(
    /** Restores the newly chosen header and original row visibility. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
    },
  );
  expect(doc.GetAnonymousDBData(0)?.GetQueryParam().bHasHeader).toBe(false);
  expect(doc.RowHidden(1, 0)).toBe(false);
});

it("applies the Standard Filter Empty value and cancels the reopened child with Escape", /** Uses the source sentinel member rather than a literal string predicate. @returns Completion. */ async () => {
  const { controller } = mount([
    ["Name", "Amount"],
    ["filled", "1"],
    ["", "2"],
  ]);
  const doc = controller.shell.GetDocument();
  const dialog = await standard();
  expect(dialog.getByRole("combobox", { name: "Value 1" })).toBeEnabled();
  fireEvent.change(dialog.getByRole("combobox", { name: "Condition 1" }), {
    target: { value: "10" },
  });
  fireEvent.change(dialog.getByRole("combobox", { name: "Value 1" }), {
    target: { value: "Empty" },
  });
  expect(dialog.getByRole("combobox", { name: "Condition 1" })).toHaveValue("0");
  expect(dialog.getByRole("combobox", { name: "Condition 1" })).toBeDisabled();
  await act(
    /** Applies the original query-by-empty member. @returns Event result. */ async () =>
      fireEvent.click(dialog.getByRole("button", { name: "OK" })),
  );
  expect(doc.RowFiltered(1, 0)).toBe(true);
  expect(doc.RowFiltered(2, 0)).toBe(false);
  const reopened = await standard();
  expect(reopened.getByRole("combobox", { name: "Value 1" })).toHaveValue("Empty");
  fireEvent.keyDown(screen.getByRole("dialog", { name: "Standard Filter" }), { key: "Escape" });
  expect(screen.queryByRole("dialog", { name: "Standard Filter" })).not.toBeInTheDocument();
});

it("ports the Standard Filter contains, prefix and suffix conditions with their complements", /** Exercises the native partial-text operation table against worksheet values. @returns Completion. */ async () => {
  const { controller } = mount([
    ["Text", "Ordinal"],
    ["ab", "1"],
    ["abc", "2"],
    ["cab", "3"],
    ["xaby", "4"],
    ["other", "5"],
  ]);
  const doc = controller.shell.GetDocument();
  const expected = [
    ["10", [1, 2, 3, 4]],
    ["11", [5]],
    ["12", [1, 2]],
    ["13", [3, 4, 5]],
    ["14", [1, 3]],
    ["15", [2, 4, 5]],
  ] as const;
  for (const [op, visible] of expected) {
    const dialog = await standard();
    fireEvent.change(dialog.getByRole("combobox", { name: "Condition 1" }), {
      target: { value: op },
    });
    fireEvent.change(dialog.getByRole("combobox", { name: "Value 1" }), {
      target: { value: "ab" },
    });
    await act(
      /** Applies a native partial-match condition. @returns Event result. */ async () =>
        fireEvent.click(dialog.getByRole("button", { name: "OK" })),
    );
    expect(
      [1, 2, 3, 4, 5].filter(
        /** Collects retained worksheet positions. @param row - Sheet row. @returns Whether retained. */ (
          row,
        ) => !doc.RowFiltered(row, 0),
      ),
    ).toEqual(visible);
  }
});

it("updates the AutoFilter worksheet and checklist after replacing a Standard Filter condition", /** Ports tdf149907 with a live AutoFilter range. @returns Completion. */ async () => {
  const { controller } = mount([["Test"], ["1"], ["2"], ["3"], ["4"], ["5"], ["6"]]);
  const doc = controller.shell.GetDocument();
  await command(".uno:DataFilterAutoFilter");
  const initial = await standard();
  fireEvent.change(initial.getByRole("combobox", { name: "Value 1" }), { target: { value: "1" } });
  await act(
    /** Applies the original numeric member. @returns Event result. */ async () =>
      fireEvent.click(initial.getByRole("button", { name: "OK" })),
  );
  const reopened = await standard();
  expect(reopened.getByRole("combobox", { name: "Value 1" })).toHaveValue("1");
  fireEvent.change(reopened.getByRole("combobox", { name: "Condition 1" }), {
    target: { value: "2" },
  });
  await act(
    /** Updates the existing native criteria. @returns Event result. */ async () =>
      fireEvent.click(reopened.getByRole("button", { name: "OK" })),
  );
  expect(doc.RowFiltered(0, 0)).toBe(false);
  expect(doc.RowFiltered(1, 0)).toBe(true);
  expect(doc.RowFiltered(2, 0)).toBe(false);
  expect(doc.RowFiltered(6, 0)).toBe(false);
  const popup = open("A1");
  expect(popup.getByRole("checkbox", { name: "1" })).not.toBeChecked();
  expect(popup.getByRole("checkbox", { name: "6" })).toBeChecked();
});

it("ports the native Top 10 threshold and preserves ties, Bottom 10 and rank descriptors", /** Exercises ranked popup actions without converting saved conditions to thresholds. @returns Completion. */ async () => {
  const { controller } = mount([
    ["Rank"],
    ["1"],
    ["3"],
    ["3"],
    ["4"],
    ["5"],
    ["6"],
    ["7"],
    ["8"],
    ["9"],
    ["10"],
    ["11"],
    ["12"],
    ["text"],
  ]);
  const doc = controller.shell.GetDocument();
  await command(".uno:DataFilterAutoFilter");
  const popup = open("A1");
  fireEvent.click(popup.getByRole("button", { name: "Filter by Condition" }));
  await act(
    /** Applies the original top-ten query. @returns Click result. */ async () =>
      fireEvent.click(popup.getByRole("button", { name: "Top 10" })),
  );
  expect(doc.RowFiltered(1, 0)).toBe(true);
  expect(doc.RowFiltered(2, 0)).toBe(false);
  expect(doc.RowFiltered(3, 0)).toBe(false);
  expect(doc.RowFiltered(13, 0)).toBe(true);
  expect(
    screen.getByRole("button", { name: "AutoFilter A1" }).querySelector("svg rect"),
  ).not.toBeNull();
  expect(doc.GetAnonymousDBData(0)?.GetQueryParam().entries[0]?.eOp).toBe(ScQueryOp.SC_TOPVAL);
  const reopened = await readOdsDocument(await writeOdsDocument(doc));
  try {
    expect(reopened.GetAnonymousDBData(0)?.GetQueryParam().entries[0]?.eOp).toBe(
      ScQueryOp.SC_TOPVAL,
    );
    expect(reopened.RowFiltered(2, 0)).toBe(false);
  } finally {
    reopened.Dispose();
  }
  const bottom = open("A1");
  fireEvent.click(bottom.getByRole("button", { name: "Filter by Condition" }));
  await act(
    /** Applies the original bottom-ten query. @returns Click result. */ async () =>
      fireEvent.click(bottom.getByRole("button", { name: "Bottom 10" })),
  );
  expect(doc.RowFiltered(1, 0)).toBe(false);
  expect(doc.RowFiltered(10, 0)).toBe(false);
  expect(doc.RowFiltered(11, 0)).toBe(true);
  act(
    /** Reinstates the independent original top-ten condition. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
    },
  );
  expect(doc.RowFiltered(1, 0)).toBe(true);
  expect(doc.RowFiltered(12, 0)).toBe(false);
});

it("preserves the pinned Bottom Percent inclusive boundary in Standard Filter", /** Exercises original ranked percentages and reopened values. @returns Completion. */ async () => {
  const { controller } = mount([["Percentage"], ["4"], ["3"], ["2"], ["1"]]);
  const doc = controller.shell.GetDocument();
  const dialog = await standard();
  fireEvent.change(dialog.getByRole("combobox", { name: "Condition 1" }), {
    target: { value: String(ScQueryOp.SC_BOTPERC) },
  });
  fireEvent.change(dialog.getByRole("combobox", { name: "Value 1" }), { target: { value: "25" } });
  await act(
    /** Selects the native bottom percentile offset. @returns Click result. */ async () =>
      fireEvent.click(dialog.getByRole("button", { name: "OK" })),
  );
  expect(
    [1, 2, 3, 4].map(
      /** Reads the filtered row flag. @param row - Worksheet row. @returns Visibility flag. */ (
        row,
      ) => doc.RowFiltered(row, 0),
    ),
  ).toEqual([true, true, false, false]);
  const reopened = await standard();
  expect(reopened.getByRole("combobox", { name: "Condition 1" })).toHaveValue(
    String(ScQueryOp.SC_BOTPERC),
  );
  expect(reopened.getByRole("combobox", { name: "Value 1" })).toHaveValue("25");
  fireEvent.change(reopened.getByRole("combobox", { name: "Condition 1" }), {
    target: { value: String(ScQueryOp.SC_TOPPERC) },
  });
  await act(
    /** Applies the original top-percent count from the same descriptor. @returns Click result. */ async () =>
      fireEvent.click(reopened.getByRole("button", { name: "OK" })),
  );
  expect(doc.RowFiltered(1, 0)).toBe(false);
  expect(doc.RowFiltered(2, 0)).toBe(true);
});

it("filters by background color on empty cells and toggles the selected original color", /** Ports the native colored blank row and automatic-fill menu behavior. @returns Completion. */ async () => {
  const { controller } = mount([
    ["Name", "Number"],
    ["red", "1"],
    ["", "2"],
    ["plain", "3"],
    ["white", "4"],
  ]);
  const doc = controller.shell.GetDocument();
  for (const row of [1, 2])
    doc.ApplyAttr(0, row, 0, new SvxBrushItem(new Color(0xd03020), ATTR_BACKGROUND));
  doc.ApplyAttr(0, 4, 0, new SvxBrushItem(new Color(0xffffff), ATTR_BACKGROUND));
  await command(".uno:DataFilterAutoFilter");
  const popup = open("A1");
  fireEvent.click(popup.getByRole("button", { name: "Filter by Color" }));
  const background = within(popup.getByRole("group", { name: "Background color" }));
  await act(
    /** Chooses a native RGB fill even for the empty cell. @returns Click result. */ async () =>
      fireEvent.click(background.getByRole("button", { name: "#D03020" })),
  );
  expect(doc.RowFiltered(1, 0)).toBe(false);
  expect(doc.RowFiltered(2, 0)).toBe(false);
  expect(doc.RowFiltered(3, 0)).toBe(true);
  const query = doc.GetAnonymousDBData(0)?.GetQueryParam();
  expect(query?.entries[0]?.items[0]).toEqual({
    type: "background-color",
    value: new Color(0xd03020),
  });
  const color = open("A1");
  fireEvent.click(color.getByRole("button", { name: "Filter by Color" }));
  const red = within(color.getByRole("group", { name: "Background color" })).getByRole("button", {
    name: "#D03020",
  });
  expect(red).toHaveAttribute("aria-pressed", "true");
  await act(
    /** Removes the exact active filter color. @returns Click result. */ async () =>
      fireEvent.click(red),
  );
  expect(doc.RowFiltered(3, 0)).toBe(false);
  const again = open("A1");
  fireEvent.click(again.getByRole("button", { name: "Filter by Color" }));
  await act(
    /** Applies the original automatic/no-fill sentinel. @returns Click result. */ async () =>
      fireEvent.click(
        within(again.getByRole("group", { name: "Background color" })).getByRole("button", {
          name: "No Fill",
        }),
      ),
  );
  expect(doc.RowFiltered(3, 0)).toBe(false);
  expect(doc.RowFiltered(4, 0)).toBe(true);
  const reopened = await readOdsDocument(await writeOdsDocument(doc));
  try {
    expect(reopened.GetAnonymousDBData(0)?.GetQueryParam().entries[0]?.items[0]).toEqual({
      type: "background-color",
      value: COL_AUTO,
    });
  } finally {
    reopened.Dispose();
  }
  const standardColor = await standard();
  const choice = standardColor.getByRole("combobox", { name: "Color 1" });
  expect(choice).toHaveDisplayValue("No Fill");
  fireEvent.change(choice, { target: { value: String(0xd03020) } });
  fireEvent.change(choice, { target: { value: String(COL_AUTO.toUInt32()) } });
  await act(
    /** Applies the source RGB-only round trip for the Standard Filter color list. @returns Click result. */ async () =>
      fireEvent.click(standardColor.getByRole("button", { name: "OK" })),
  );
  expect(doc.RowFiltered(3, 0)).toBe(true);
  expect(doc.RowFiltered(4, 0)).toBe(false);
  expect(doc.GetAnonymousDBData(0)?.GetQueryParam().entries[0]?.items[0]).toEqual({
    type: "background-color",
    value: new Color(0xffffff),
  });
});

it("selects conditional background and stored font colors in the Standard Filter dialog", /** Ports native conditional-format and direct font filter choices. @returns Completion. */ async () => {
  const { controller } = mount([["Values"], ["1"], ["2"], ["3"]]);
  const doc = controller.shell.GetDocument();
  doc.ApplyAttr(0, 1, 0, new SvxColorItem(new Color(0x238643), ATTR_FONT_COLOR));
  const scale = new ScColorScaleFormat(doc);
  scale.AddEntry(new ScColorScaleEntry(0, new Color(0xfaa000)));
  scale.AddEntry(new ScColorScaleEntry(10, new Color(0xfaa000)));
  const position = new ScAddress(0, 2, 0);
  const format = new ScConditionalFormat(0, doc);
  format.SetRange(new ScRangeList(new ScRange(position, position)));
  format.AddEntry(scale);
  doc.AddCondFormatData(format.GetRange(), 0, doc.AddCondFormat(format, 0));
  const menu = await standard();
  fireEvent.change(menu.getByRole("combobox", { name: "Condition 1" }), {
    target: { value: "17" },
  });
  const choices = menu.getByRole("combobox", { name: "Color 1" });
  fireEvent.change(choices, { target: { value: String(0xfaa000) } });
  await act(
    /** Accepts the conditional background color. @returns Click result. */ async () =>
      fireEvent.click(menu.getByRole("button", { name: "OK" })),
  );
  expect(doc.RowFiltered(1, 0)).toBe(true);
  expect(doc.RowFiltered(2, 0)).toBe(false);
  expect(doc.RowFiltered(3, 0)).toBe(true);
  const font = await standard();
  expect(font.getByRole("combobox", { name: "Color 1" })).toHaveDisplayValue("#FAA000");
  fireEvent.change(font.getByRole("combobox", { name: "Condition 1" }), {
    target: { value: "16" },
  });
  fireEvent.change(font.getByRole("combobox", { name: "Color 1" }), {
    target: { value: String(0x238643) },
  });
  await act(
    /** Accepts the original direct text color. @returns Click result. */ async () =>
      fireEvent.click(font.getByRole("button", { name: "OK" })),
  );
  expect(doc.RowFiltered(1, 0)).toBe(false);
  expect(doc.RowFiltered(2, 0)).toBe(true);
});

it("groups date-only leaves by year and month and searches the native localized labels", /** Uses actual date and date-time formats in one filter column. @returns Completion. */ async () => {
  const { controller } = mount([
    ["Date", "Kind"],
    ["2024-01-10", "Date"],
    ["2024-01-10", "Date with hidden time"],
    ["2024-01-20", "Date"],
    ["2024-02-01", "Date"],
    ["2024-01-10 12:00:00", "Timestamp"],
    ["Text", "Text"],
    ["2023-12-25", "Older"],
  ]);
  const doc = controller.shell.GetDocument();
  const first = new ScAddress(0, 1, 0);
  doc.SetValue(new ScAddress(0, 2, 0), doc.GetValue(first) + 0.5);
  await command(".uno:DataFilterAutoFilter");

  const popup = open("A1");
  const year = within(popup.getByRole("group", { name: "2024" }));
  const january = GetFilterMonthName(1);
  const month = within(year.getByRole("group", { name: january }));
  const expand = month.getByRole("button", { name: `Expand ${january}` });
  expect(expand).toHaveAttribute("aria-expanded", "false");
  expect(expand.querySelector("img")).toHaveAttribute("src", plus);
  fireEvent.click(expand);
  expect(expand.querySelector("img")).toHaveAttribute("src", minus);
  expect(month.getByRole("checkbox", { name: "10" })).toBeChecked();
  expect(month.getByRole("checkbox", { name: "20" })).toBeChecked();
  expect(popup.getByRole("checkbox", { name: "2024-01-10 12:00:00" })).toBeChecked();

  filterSearch(popup.getByRole("searchbox", { name: "Search" }), january);
  expect(popup.queryByRole("group", { name: "2023" })).not.toBeInTheDocument();
  expect(popup.queryByRole("checkbox", { name: "2024-01-10 12:00:00" })).not.toBeInTheDocument();
  const matched = within(popup.getByRole("group", { name: january }));
  expect(matched.getByRole("checkbox", { name: "20" })).toBeChecked();
  fireEvent.click(matched.getByRole("checkbox", { name: "20" }));
  expect(matched.getByRole("checkbox", { name: january })).toBeChecked();
  await confirm("A1");

  expect(doc.RowFiltered(1, 0)).toBe(false);
  expect(doc.RowFiltered(2, 0)).toBe(false);
  expect(doc.RowFiltered(3, 0)).toBe(true);
  expect(doc.RowFiltered(5, 0)).toBe(true);
  expect(doc.GetAnonymousDBData(0)?.GetQueryParam().entries[0]?.items).toEqual([
    { type: "date", value: "2024-01-10" },
  ]);

  const reopened = await readOdsDocument(await writeOdsDocument(doc));
  try {
    expect(reopened.GetAnonymousDBData(0)?.GetQueryParam().entries[0]?.items).toEqual([
      { type: "date", value: "2024-01-10" },
    ]);
    expect(reopened.RowFiltered(2, 0)).toBe(false);
    expect(reopened.RowFiltered(5, 0)).toBe(true);
  } finally {
    reopened.Dispose();
  }
  const standardDialog = await standard();
  expect(standardDialog.getByRole("combobox", { name: "Value 1" })).toHaveValue("2024-01-10");
  fireEvent.change(standardDialog.getByRole("combobox", { name: "Value 1" }), {
    target: { value: "2024-01-20" },
  });
  await act(
    /** Replaces the original condition with another typed date. @returns Click result. */ async () =>
      fireEvent.click(standardDialog.getByRole("button", { name: "OK" })),
  );
  expect(doc.RowFiltered(2, 0)).toBe(true);
  expect(doc.RowFiltered(3, 0)).toBe(false);
  expect(doc.GetAnonymousDBData(0)?.GetQueryParam().entries[0]?.items).toEqual([
    { type: "date", value: "2024-01-20" },
  ]);
  act(
    /** Restores the previous date visibility and descriptor. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
    },
  );
  expect(doc.RowFiltered(2, 0)).toBe(false);
  expect(doc.RowFiltered(3, 0)).toBe(true);
});

it("uses the workbook null date and a whole month checkbox without matching an equal numeric serial", /** Verifies a custom epoch and mixed typed/date values through the original field filter. @returns Completion. */ async () => {
  const { controller } = mount([
    ["Date", "Kind"],
    ["1.5", "January day"],
    ["2", "January day"],
    ["35", "February day"],
    ["1.5", "Plain number"],
    ["2.5", "Date-time"],
  ]);
  const doc = controller.shell.GetDocument();
  const options = new ScDocOptions(doc.GetDocOptions());
  options.SetDate(1, 1, 1904);
  doc.SetDocOptions(options);
  const formatter = doc.GetFormatTable();
  for (const row of [1, 2, 3])
    doc.SetNumberFormat(
      new ScAddress(0, row, 0),
      formatter.GetFormatIndex(NfIndexTableOffset.NF_DATE_DIN_YYYYMMDD),
    );
  doc.SetNumberFormat(
    new ScAddress(0, 5, 0),
    formatter.GetFormatIndex(NfIndexTableOffset.NF_DATETIME_ISO_YYYYMMDD_HHMMSS),
  );
  await command(".uno:DataFilterAutoFilter");
  const popup = open("A1");
  const year = within(popup.getByRole("group", { name: "1904" }));
  const january = GetFilterMonthName(1);
  const month = within(year.getByRole("group", { name: january }));
  fireEvent.click(popup.getByRole("checkbox", { name: "All" }));
  fireEvent.click(month.getByRole("checkbox", { name: january }));
  expect(year.getByRole("checkbox", { name: "1904" })).toBeChecked();
  await confirm("A1");
  expect(doc.RowFiltered(1, 0)).toBe(false);
  expect(doc.RowFiltered(2, 0)).toBe(false);
  expect(doc.RowFiltered(3, 0)).toBe(true);
  expect(doc.RowFiltered(4, 0)).toBe(true);
  expect(doc.RowFiltered(5, 0)).toBe(true);
  expect(doc.GetAnonymousDBData(0)?.GetQueryParam().entries[0]?.items).toEqual([
    { type: "date", value: "1904-01-02" },
    { type: "date", value: "1904-01-03" },
  ]);
  const timestampPopup = open("A1");
  const timestamp = timestampPopup.getByRole("checkbox", { name: "1904-01-03 12:00:00" });
  fireEvent.focus(timestamp);
  fireEvent.click(timestampPopup.getByRole("button", { name: "Show only the current item" }));
  await confirm("A1");
  expect(doc.RowFiltered(2, 0)).toBe(true);
  expect(doc.RowFiltered(5, 0)).toBe(false);
  expect(doc.GetAnonymousDBData(0)?.GetQueryParam().entries[0]?.items).toEqual([
    { type: "number", value: 2.5, lexical: "1904-01-03 12:00:00" },
  ]);
});

it("fits the filter button to a narrow RTL header", /** Checks the half-column width and row grid line at normal zoom. @returns Completion. */ async () => {
  const { controller } = mount([["Quantity"], ["2"], ["5"]]);
  const table = controller.shell.GetDocument().FetchTable(0);
  if (!table) throw new Error("Missing AutoFilter sheet");
  table.SetLayoutRTL(true);
  table.SetColWidth(0, 360);
  table.SetRowHeightOnly(0, 0, 210);
  await command(".uno:DataFilterAutoFilter");
  const button = screen.getByRole("button", { name: "AutoFilter A1" });
  expect(button.style.width).toBe("11px");
  expect(button.style.height).toBe("13px");
  expect(button.style.left).toBe("0px");
  expect(button.style.right).toBe("");
  expect(button.style.top).toBe("0px");
});

it("keeps locked AutoFilter hits across searches and unlocks the combined selection", /** Checks MarkCheckedMembers and the actual applied rows. @returns Completion. */ async () => {
  const { controller } = mount([["Region"], ["East"], ["West"], ["North"]]);
  await command(".uno:DataFilterAutoFilter");
  await act(
    /** Accepts the header for text-only rows. @returns Event result. */ async () =>
      fireEvent.click(
        within(screen.getByRole("dialog", { name: "AutoFilter" })).getByRole("button", {
          name: "Yes",
        }),
      ),
  );
  const popup = open("A1");
  const search = popup.getByRole("searchbox");
  const all = popup.getByRole("checkbox", { name: "All" });
  const lock = popup.getByRole("checkbox", { name: "Lock" });
  filterSearch(search, "absent");
  expect(all).toBeDisabled();
  expect(popup.getByRole("button", { name: "OK" })).toBeDisabled();
  filterSearch(search, "east");
  expect(all).toBePartiallyChecked();
  fireEvent.click(all);
  expect(popup.getByRole("checkbox", { name: "East" })).not.toBeChecked();
  fireEvent.click(all);
  fireEvent.click(lock);
  filterSearch(search, "west");
  const east = popup.getByRole("checkbox", { name: "East" });
  expect(east).toBeDisabled();
  expect(east).toBeChecked();
  const west = popup.getByRole("checkbox", { name: "West" });
  expect(west).toBeEnabled();
  expect(west.compareDocumentPosition(east) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  filterSearch(search, "");
  expect(popup.getByRole("checkbox", { name: "West" })).not.toBeChecked();
  expect(popup.getByRole("checkbox", { name: "North" })).not.toBeChecked();
  filterSearch(search, "west");
  fireEvent.click(lock);
  expect(popup.getByRole("checkbox", { name: "East" })).toBeEnabled();
  expect(popup.getByRole("checkbox", { name: "West" })).toBeChecked();
  await confirm("A1");
  const doc = controller.shell.GetDocument();
  expect([doc.RowFiltered(1, 0), doc.RowFiltered(2, 0), doc.RowFiltered(3, 0)]).toEqual([
    false,
    false,
    true,
  ]);
});

it("retains pinned dates when a matched month or the entire result is cleared", /** Exercises locked leaves and partial branch toggles. @returns Completion. */ async () => {
  const { controller } = mount([["Date"], ["2024-01-10"], ["2024-01-20"], ["2024-02-01"]]);
  await command(".uno:DataFilterAutoFilter");
  const popup = open("A1");
  const search = popup.getByRole("searchbox");
  filterSearch(search, "2024-01-10");
  fireEvent.click(popup.getByRole("checkbox", { name: "Lock" }));
  filterSearch(search, "2024-01");
  const month = popup.getByRole("checkbox", { name: GetFilterMonthName(1) });
  const expand = popup.getByRole("button", { name: `Expand ${GetFilterMonthName(1)}` });
  fireEvent.click(expand);
  const locked = popup.getByRole("checkbox", { name: "10" });
  expect(locked).toBeDisabled();
  fireEvent.click(month);
  expect(locked).toBeChecked();
  expect(month).toBeChecked();
  fireEvent.click(popup.getByRole("checkbox", { name: "All" }));
  fireEvent.click(popup.getByRole("checkbox", { name: "All" }));
  expect(locked).toBeChecked();
  await confirm("A1");
  const doc = controller.shell.GetDocument();
  expect([doc.RowFiltered(1, 0), doc.RowFiltered(2, 0), doc.RowFiltered(3, 0)]).toEqual([
    false,
    true,
    true,
  ]);
});

it("restarts the AutoFilter search timer and accepts the displayed checks before timeout", /** Simulates typing, activation and teardown against a real sheet. @returns Completion. */ async () => {
  const { controller } = mount([["Value"], ["12"], ["23"], ["34"]]);
  await command(".uno:DataFilterAutoFilter");
  const popup = open("A1");
  const query = popup.getByRole("searchbox");
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
  try {
    fireEvent.change(query, { target: { value: "1" } });
    act(
      /** Pauses before the first refresh. @returns Nothing. */ () => {
        vi.advanceTimersByTime(300);
      },
    );
    fireEvent.change(query, { target: { value: "2" } });
    act(
      /** Crosses only the superseded deadline. @returns Nothing. */ () => {
        vi.advanceTimersByTime(349);
      },
    );
    expect(popup.getByRole("checkbox", { name: "34" })).toBeChecked();
    act(
      /** Reaches the current deadline. @returns Nothing. */ () => {
        vi.advanceTimersByTime(1);
      },
    );
    expect(popup.queryByRole("checkbox", { name: "34" })).toBeNull();
    fireEvent.change(query, { target: { value: "34" } });
    await confirm("A1");
    const doc = controller.shell.GetDocument();
    expect([doc.RowFiltered(1, 0), doc.RowFiltered(2, 0), doc.RowFiltered(3, 0)]).toEqual([
      false,
      false,
      true,
    ]);
  } finally {
    vi.useRealTimers();
  }
});
