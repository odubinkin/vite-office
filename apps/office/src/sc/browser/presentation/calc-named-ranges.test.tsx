/** @fileoverview Native Calc range-name definition, navigation and filter round trips. */
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, assert, expect, it } from "vitest";
import { text } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { ScRefCellValue } from "../../inc/cellvalue";
import { FormulaGrammar } from "../../../formula/inc/grammar";
import { ScInputMode } from "../../inc/global";
import { ScAddress } from "../../inc/address";
import { readOdsDocument, writeOdsDocument } from "../../source/filter/xml/xmlwrap";
import { ExcelFilter } from "../../source/filter/oox/excelfilter";
import { exportXlsx } from "../../source/filter/excel/xetable";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

let active: ReturnType<typeof createCalcSession> | undefined;
afterEach(
  /** Unmounts the Calc workbench and closes the test session. @returns Nothing. */ () => {
    cleanup();
    active?.Close();
    active = undefined;
  },
);

/** Mounts the real dispatcher and document owner. @returns Live Calc session. */
function mount(): ReturnType<typeof createCalcSession> {
  const session = createCalcSession();
  active = session;
  render(<CalcWorkbench {...session} />);
  return session;
}

/** Changes the browser position box and invokes its Enter command. @param value - Text selection or new name. @returns Nothing. */
function enterNameBox(value: string): void {
  const input = screen.getByRole("textbox", { name: "Name Box" });
  fireEvent.change(input, { target: { value } });
  fireEvent.keyDown(input, { key: "Enter" });
}

it("ports create_range_name.py by naming a selection in the position box and using it in a formula", /** Ports create_range_name.py by naming a selection in the position box and using it in a formula. @returns Nothing. */ () => {
  const { controller } = mount();
  const doc = controller.shell.GetDocument();
  for (let column = 0; column < 3; column++) doc.SetValue(new ScAddress(column, 0, 0), 1);
  act(
    /** Extends the original cell selection before defining its name. @returns Nothing. */ () => {
      expect(controller.Select(2, 0, true)).toBe(true);
    },
  );
  expect(screen.getByRole("textbox", { name: "Name Box" })).toHaveValue("A1:C1");
  enterNameBox("A1:C1");
  expect(screen.getByRole("textbox", { name: "Name Box" })).toHaveValue("A1:C1");
  expect(controller.viewData.GetMarkData().IsCellMarked(2, 0)).toBe(true);
  enterNameBox("QuarterTotal");
  expect(screen.getByRole("textbox", { name: "Name Box" })).toHaveValue("QuarterTotal");
  act(
    /** Moves the selection and enters the sample text through Calc. @returns Nothing. */ () => {
      controller.Select(0, 1);
      expect(controller.EnterString("=SUM(QuarterTotal)")).toBe(true);
    },
  );
  expect(doc.GetValue(new ScAddress(0, 1, 0))).toBe(3);
  enterNameBox("QuarterTotal");
  expect(controller.Address()).toBe("A1");
  expect(controller.viewData.GetMarkData().IsCellMarked(2, 0)).toBe(true);
});

it("ports tdf86214 validation and saves a sheet-local name after choosing its range from the grid", /** Ports tdf86214 validation and saves a sheet-local name after choosing its range from the grid. @returns Completion. */ async () => {
  const { controller } = mount();
  const document = controller.shell.GetDocument();
  fireEvent.click(screen.getByRole("menuitem", { name: "Sheet" }));
  fireEvent.click(screen.getByRole("menuitem", { name: "Named Ranges and Expressions" }));
  fireEvent.click(screen.getByRole("menuitem", { name: /^Define Name/ }));
  const dialog = screen.getByRole("dialog", { name: "Define Name" });
  const name = within(dialog).getByRole("textbox", { name: "Name" });
  const add = within(dialog).getByRole("button", { name: "Add" });
  for (const value of ["A1", "12", "1.2", "A1:B2", "test.a", "test+", "test;z", "test!abc"]) {
    fireEvent.change(name, { target: { value } });
    expect(add).toBeDisabled();
  }
  fireEvent.change(name, { target: { value: "valid_name" } });
  expect(add).toBeEnabled();
  fireEvent.change(within(dialog).getByRole("combobox", { name: "Scope" }), {
    target: { value: "0" },
  });
  const expression = within(dialog).getByRole("textbox", { name: "Range or formula expression" });
  fireEvent.change(expression, { target: { value: "" } });
  expect(add).toBeDisabled();
  fireEvent.change(expression, { target: { value: "1+" } });
  fireEvent.click(add);
  expect(within(dialog).getByRole("alert")).toHaveTextContent(
    "Invalid range or formula expression.",
  );
  fireEvent.focus(expression);
  fireEvent.pointerDown(screen.getByRole("gridcell", { name: "B3" }), {
    button: 0,
    pointerId: 1,
  });
  fireEvent.pointerUp(window, { button: 0, pointerId: 1 });
  expect(expression).toHaveValue("$Sheet1.$B$3");
  await act(
    /** Clicks the selected control. @returns Whether the event's default action is allowed, after dispatch. */ async () =>
      fireEvent.click(add),
  );
  expect(screen.queryByRole("dialog", { name: "Define Name" })).toBeNull();
  const nameList = document.GetRangeName(0);
  const entry = nameList?.findByUpperName("VALID_NAME");
  assert(entry);
  expect(document.GetRangeName()?.findByUpperName("VALID_NAME")).toBeUndefined();
  const index = entry.GetIndex();
  act(
    /** Undoes the last Calc command and asserts success. @returns Nothing. */ () =>
      expect(controller.Undo()).toBe(true),
  );
  expect(nameList?.findByIndex(index)).toBeUndefined();
  act(
    /** Reapplies the last undone Calc command and asserts success. @returns Nothing. */ () =>
      expect(controller.Redo()).toBe(true),
  );
  expect(nameList?.findByIndex(index)?.name).toBe("valid_name");
  enterNameBox("valid_name (Sheet1)");
  expect(controller.Address()).toBe("B3");

  for (const reopened of [
    await readOdsDocument(await writeOdsDocument(document)),
    await ExcelFilter.importDocument(await exportXlsx(document)),
  ]) {
    try {
      const name = reopened.GetRangeName(0)?.findByUpperName("VALID_NAME");
      assert(name);
      expect(name.GetSymbol(reopened.GetGrammar())).toBe("$Sheet1.$B$3");
    } finally {
      reopened.Dispose();
    }
  }
}, 120_000);

/** Opens a native range-name command through the actual Sheet menu. @param name - Menu label. @returns Nothing. */
function openNameMenu(name: RegExp): void {
  fireEvent.click(screen.getByRole("menuitem", { name: "Sheet" }));
  fireEvent.click(screen.getByRole("menuitem", { name: "Named Ranges and Expressions" }));
  const popup = screen.getByRole("menu", { name: "Named Ranges and Expressions menu" });
  fireEvent.click(within(popup).getByRole("menuitem", { name }));
}

it("ports tdf87474 with manager rename, formula updates, cancellation and atomic undo", /** Ports tdf87474 with manager rename, formula updates, cancellation and atomic undo. @returns Completion. */ async () => {
  const { controller } = mount();
  const document = controller.shell.GetDocument(),
    position = new ScAddress(0, 1, 0),
    groupMember = new ScAddress(0, 2, 0);
  document.SetValue(new ScAddress(), 3);
  document.SetValue(new ScAddress(1, 0, 0), 7);
  enterNameBox("SourceTotal");
  act(
    /** Moves the selection and enters the sample text through Calc. @returns Nothing. */ () => {
      controller.Select(0, 1);
      expect(controller.EnterString("=SUM(SourceTotal)")).toBe(true);
      controller.Select(0, 2);
      expect(controller.EnterString("=SUM(SourceTotal)")).toBe(true);
    },
  );
  document.FetchTable(0)?.RegroupFormulaCells(0);
  const group = document.GetFormulaCell(position)?.GetCellGroup();
  expect(group).toBeTruthy();
  expect(document.GetFormulaCell(groupMember)?.GetCellGroup()).toBe(group);
  expect(document.GetValue(position)).toBe(3);
  openNameMenu(/^Manage Names/);
  let manager = screen.getByRole("dialog", { name: "Manage Names" });
  fireEvent.change(within(manager).getByRole("textbox", { name: "Name" }), {
    target: { value: "UnusedTotal" },
  });
  await act(
    /** Clicks the button named "Cancel". @returns Completion. */ async () => {
      fireEvent.click(within(manager).getByRole("button", { name: "Cancel" }));
    },
  );
  expect(document.GetRangeName()?.findByUpperName("UNUSEDTOTAL")).toBeUndefined();
  openNameMenu(/^Manage Names/);
  manager = screen.getByRole("dialog", { name: "Manage Names" });
  fireEvent.change(within(manager).getByRole("textbox", { name: "Name" }), {
    target: { value: "UpdatedTotal" },
  });
  fireEvent.change(within(manager).getByRole("textbox", { name: "Range or formula expression" }), {
    target: { value: "$Sheet1.$B$1" },
  });
  await act(
    /** Clicks the button named "OK". @returns Completion. */ async () => {
      fireEvent.click(within(manager).getByRole("button", { name: "OK" }));
    },
  );
  expect(document.GetRangeName()?.findByUpperName("SOURCETOTAL")).toBeUndefined();
  const formula =
    /** Reads the formula after a named range has been inserted. @returns Current formula text. */ () => {
      const value = document.GetFormulaCell(position)?.GetFormula(document.GetGrammar());
      try {
        return value && text(value);
      } finally {
        value?.dispose();
      }
    };
  expect(formula()).toBe("=SUM(UpdatedTotal)");
  expect(document.GetValue(position)).toBe(7);
  expect(document.GetValue(groupMember)).toBe(7);
  expect(document.GetFormulaCell(groupMember)?.GetCellGroup()).toBe(group);
  act(
    /** Undoes the last Calc command and asserts success. @returns Nothing. */ () =>
      expect(controller.Undo()).toBe(true),
  );
  expect(formula()).toBe("=SUM(SourceTotal)");
  expect(document.GetValue(position)).toBe(3);
  expect(document.GetValue(groupMember)).toBe(3);
  act(
    /** Reapplies the last undone Calc command and asserts success. @returns Nothing. */ () =>
      expect(controller.Redo()).toBe(true),
  );
  expect(formula()).toBe("=SUM(UpdatedTotal)");
  expect(document.GetValue(position)).toBe(7);
});

it("pastes a selected name into input and writes an undoable name list from the source menu alias", /** Pastes a selected name into input and writes an undoable name list from the source menu alias. @returns Completion. */ async () => {
  const { controller } = mount();
  const document = controller.shell.GetDocument();
  document.SetValue(new ScAddress(), 6);
  enterNameBox("Revenue");
  const bounds = [new ScAddress(1, 2, 0), new ScAddress(2, 2, 0)] as const;
  document.SetValue(bounds[1], 25);
  act(
    /** Moves the Calc selection to the requested cell. @returns Whether Calc accepted the selection. */ () =>
      controller.Select(1, 2),
  );
  openNameMenu(/^Insert…$/);
  let dialog = screen.getByRole("dialog", { name: "Paste Names" });
  await act(
    /** Clicks the selected control. @returns Completion. */ async () => {
      fireEvent.click(within(dialog).getByRole("button", { name: /^Paste$/ }));
    },
  );
  expect(controller.Input()).toBe("=Revenue ");
  act(
    /** Cancels the active formula input. @returns Native operation result. */ () =>
      controller.Cancel(),
  );
  act(
    /** Selects the placeholder inside the formula input. @returns Nothing. */ () => {
      controller.StartInput(ScInputMode.SC_INPUT_TOP, "=SUM(Placeholder)");
      controller.SetInputSelection(5, 16);
    },
  );
  openNameMenu(/^Insert…$/);
  dialog = screen.getByRole("dialog", { name: "Paste Names" });
  await act(
    /** Clicks the selected control. @returns Completion. */ async () => {
      fireEvent.click(within(dialog).getByRole("button", { name: /^Paste$/ }));
    },
  );
  expect(controller.Input()).toBe("=SUM(Revenue )");
  act(
    /** Cancels the active formula input. @returns Native operation result. */ () =>
      controller.Cancel(),
  );
  openNameMenu(/^Insert…$/);
  dialog = screen.getByRole("dialog", { name: "Paste Names" });
  await act(
    /** Clicks the button named "Paste All". @returns Completion. */ async () => {
      fireEvent.click(within(dialog).getByRole("button", { name: "Paste All" }));
    },
  );
  /** Reads source list text at one cell. @param at - Cell location. @returns Text or absence. */
  function readText(at: ScAddress) {
    const stored = new ScRefCellValue(document, at).getSharedString();
    return stored ? text(stored.getString()) : undefined;
  }
  expect(
    bounds.map(
      /** Reads the defined-name output at the requested address. @param at - Destination cell address. @returns Cell text. */ (
        at,
      ) => readText(at),
    ),
  ).toEqual(["Revenue", "=$Sheet1.$A$1"]);
  act(
    /** Undoes the last Calc command and asserts success. @returns Nothing. */ () =>
      expect(controller.Undo()).toBe(true),
  );
  expect(readText(bounds[0])).toBeUndefined();
  expect(document.GetValue(bounds[1])).toBe(25);
  act(
    /** Reapplies the last undone Calc command and asserts success. @returns Nothing. */ () =>
      expect(controller.Redo()).toBe(true),
  );
  expect(
    bounds.map(
      /** Reads each inserted defined-name cell to check the output order. @param at - Destination cell address. @returns Cell text. */ (
        at,
      ) => readText(at),
    ),
  ).toEqual(["Revenue", "=$Sheet1.$A$1"]);
});

it("keeps nested Add and Delete staged and restores all scopes with one Undo", /** Keeps nested Add and Delete staged and restores all scopes with one Undo. @returns Completion. */ async () => {
  const { controller } = mount();
  const document = controller.shell.GetDocument();
  enterNameBox("OriginalName");
  openNameMenu(/^Manage Names/);
  let manager = screen.getByRole("dialog", { name: "Manage Names" });
  await act(
    /** Clicks the button named "Add". @returns Completion. */ async () => {
      fireEvent.click(within(manager).getByRole("button", { name: "Add" }));
    },
  );
  const add = screen.getByRole("dialog", { name: "Define Name" });
  fireEvent.change(within(add).getByRole("textbox", { name: "Name" }), {
    target: { value: "NestedName" },
  });
  fireEvent.change(within(add).getByRole("combobox", { name: "Scope" }), {
    target: { value: "0" },
  });
  await act(
    /** Clicks the button named "Add". @returns Completion. */ async () => {
      fireEvent.click(within(add).getByRole("button", { name: "Add" }));
    },
  );
  manager = screen.getByRole("dialog", { name: "Manage Names" });
  expect(within(manager).getByRole("textbox", { name: "Name" })).toHaveValue("NestedName");
  fireEvent.click(within(manager).getByRole("button", { name: "OriginalName" }));
  fireEvent.click(within(manager).getByRole("button", { name: "Delete" }));
  expect(document.GetRangeName()?.findByUpperName("ORIGINALNAME")).toBeDefined();
  expect(document.GetRangeName(0)?.findByUpperName("NESTEDNAME")).toBeUndefined();
  await act(
    /** Clicks the button named "OK". @returns Completion. */ async () => {
      fireEvent.click(within(manager).getByRole("button", { name: "OK" }));
    },
  );
  expect(document.GetRangeName()?.findByUpperName("ORIGINALNAME")).toBeUndefined();
  expect(document.GetRangeName(0)?.findByUpperName("NESTEDNAME")).toBeDefined();
  act(
    /** Undoes the last Calc command and asserts success. @returns Nothing. */ () =>
      expect(controller.Undo()).toBe(true),
  );
  expect(document.GetRangeName()?.findByUpperName("ORIGINALNAME")).toBeDefined();
  expect(document.GetRangeName(0)?.findByUpperName("NESTEDNAME")).toBeUndefined();
});

it("ports tdf137617 Create Names defaults and named position text in Calc A1 and Excel R1C1", /** Ports tdf137617 Create Names defaults and named position text in Calc A1 and Excel R1C1. @returns Completion. */ async () => {
  const { controller } = mount();
  const document = controller.shell.GetDocument();
  act(
    /** Moves the selection and enters the sample text through Calc. @returns Nothing. */ () => {
      controller.Select(0, 0);
      controller.EnterString("Result1");
      controller.Select(0, 1);
      controller.EnterString("Result2");
    },
  );
  enterNameBox("A1:B2");
  openNameMenu(/^Create Names/);
  let dialog = screen.getByRole("dialog", { name: "Create Names" });
  expect(within(dialog).getByRole("checkbox", { name: "Left column" })).toBeChecked();
  for (const label of ["Top row", "Bottom row", "Right column"])
    expect(within(dialog).getByRole("checkbox", { name: label })).not.toBeChecked();
  await act(
    /** Clicks the button named "OK". @returns Whether the event's default action is allowed, after dispatch. */ async () =>
      fireEvent.click(within(dialog).getByRole("button", { name: "OK" })),
  );
  act(
    /** Moves the Calc selection to the requested cell. @returns Whether Calc accepted the selection. */ () =>
      controller.Select(1, 0),
  );
  expect(screen.getByRole("textbox", { name: "Name Box" })).toHaveValue("Result1");
  act(
    /** Moves the Calc selection to the requested cell. @returns Whether Calc accepted the selection. */ () =>
      controller.Select(1, 1),
  );
  expect(screen.getByRole("textbox", { name: "Name Box" })).toHaveValue("Result2");

  /** Changes syntax through the original Options tree. @param value - Formula syntax choice. @returns Completion. */
  async function setSyntax(value: string): Promise<void> {
    fireEvent.click(screen.getByRole("menuitem", { name: "Tools" }));
    fireEvent.click(screen.getByRole("menuitem", { name: /^Options/ }));
    const options = within(screen.getByRole("dialog", { name: "Options" }));
    fireEvent.click(options.getByRole("treeitem", { name: "Formula" }));
    fireEvent.change(options.getByRole("combobox", { name: /Formula syntax/ }), {
      target: { value },
    });
    await act(
      /** Clicks the button named "OK". @returns Whether the event's default action is allowed, after dispatch. */ async () =>
        fireEvent.click(options.getByRole("button", { name: "OK" })),
    );
  }
  await setSyntax("2");
  expect(document.GetGrammar()).toBe(FormulaGrammar.Grammar.GRAM_NATIVE_XL_R1C1);
  act(
    /** Moves the selection and enters the sample text through Calc. @returns Nothing. */ () => {
      controller.Select(2, 0);
      controller.EnterString("Result3");
      controller.Select(3, 0);
      controller.EnterString("Result4");
    },
  );
  enterNameBox("R1C3:R2C4");
  openNameMenu(/^Create Names/);
  dialog = screen.getByRole("dialog", { name: "Create Names" });
  expect(within(dialog).getByRole("checkbox", { name: "Top row" })).toBeChecked();
  for (const label of ["Left column", "Bottom row", "Right column"])
    expect(within(dialog).getByRole("checkbox", { name: label })).not.toBeChecked();
  await act(
    /** Clicks the button named "OK". @returns Whether the event's default action is allowed, after dispatch. */ async () =>
      fireEvent.click(within(dialog).getByRole("button", { name: "OK" })),
  );
  act(
    /** Moves the Calc selection to the requested cell. @returns Whether Calc accepted the selection. */ () =>
      controller.Select(2, 1),
  );
  expect(screen.getByRole("textbox", { name: "Name Box" })).toHaveValue("Result3");
  act(
    /** Moves the Calc selection to the requested cell. @returns Whether Calc accepted the selection. */ () =>
      controller.Select(3, 1),
  );
  expect(screen.getByRole("textbox", { name: "Name Box" })).toHaveValue("Result4");
  act(
    /** Undoes the last Calc command and asserts success. @returns Nothing. */ () =>
      expect(controller.Undo()).toBe(true),
  );
  expect(screen.getByRole("textbox", { name: "Name Box" })).toHaveValue("R2C4");
  act(
    /** Reapplies the last undone Calc command and asserts success. @returns Nothing. */ () =>
      expect(controller.Redo()).toBe(true),
  );
  expect(screen.getByRole("textbox", { name: "Name Box" })).toHaveValue("Result4");
  document.SetValue(new ScAddress(2, 1, 0), 5);
  document.SetValue(new ScAddress(2, 2, 0), 8);
  act(
    /** Moves the selection and enters the sample text through Calc. @returns Nothing. */ () => {
      controller.Select(4, 0);
      const accepted = controller.EnterString("=SUM(Sheet1!R2C3:R3C3)");
      expect(accepted, controller.error).toBe(true);
    },
  );
  expect(document.GetValue(new ScAddress(4, 0, 0))).toBe(13);
  await setSyntax("0");
  expect(document.GetGrammar()).toBe(FormulaGrammar.Grammar.GRAM_NATIVE);
});

it("creates names in edge order and stops at Cancel while preserving earlier accepted entries", /** Creates names in edge order and stops at Cancel while preserving earlier accepted entries. @returns Completion. */ async () => {
  const { controller } = mount();
  const document = controller.shell.GetDocument();
  enterNameBox("ToReplace");
  act(
    /** Moves the selection and enters the sample text through Calc. @returns Nothing. */ () => {
      controller.Select(0, 2);
      controller.EnterString("  Gross profit");
      controller.Select(1, 2);
      controller.EnterString("ToReplace");
      controller.Select(2, 2);
      controller.EnterString("AfterConflict");
    },
  );
  enterNameBox("A3:C4");
  openNameMenu(/^Create Names/);
  const dialog = screen.getByRole("dialog", { name: "Create Names" });
  await act(
    /** Clicks the button named "OK". @returns Whether the event's default action is allowed, after dispatch. */ async () =>
      fireEvent.click(within(dialog).getByRole("button", { name: "OK" })),
  );
  const replace = screen.getByRole("alertdialog", { name: "Create Names" });
  expect(within(replace).getByText("Replace existing definition of ToReplace?")).toBeVisible();
  expect(document.GetRangeName()?.findByUpperName("GROSS_PROFIT")).toBeUndefined();
  await act(
    /** Clicks the button named "Cancel". @returns Whether the event's default action is allowed, after dispatch. */ async () =>
      fireEvent.click(within(replace).getByRole("button", { name: "Cancel" })),
  );
  expect(
    document.GetRangeName()?.findByUpperName("GROSS_PROFIT")?.GetSymbol(document.GetGrammar()),
  ).toBe("$Sheet1.$A$4");
  expect(document.GetRangeName()?.findByUpperName("AFTERCONFLICT")).toBeUndefined();
  expect(
    document.GetRangeName()?.findByUpperName("TOREPLACE")?.GetSymbol(document.GetGrammar()),
  ).toBe("$Sheet1.$A$1");
  act(
    /** Undoes the last Calc command and asserts success. @returns Nothing. */ () =>
      expect(controller.Undo()).toBe(true),
  );
  expect(document.GetRangeName()?.findByUpperName("GROSS_PROFIT")).toBeUndefined();
});

it("applies Yes and No to separate name conflicts and recalculates formulas through history", /** Applies Yes and No to separate name conflicts and recalculates formulas through history. @returns Completion. */ async () => {
  const { controller } = mount();
  const document = controller.shell.GetDocument();
  document.SetValue(new ScAddress(3, 0, 0), 11);
  document.SetValue(new ScAddress(4, 0, 0), 22);
  document.SetValue(new ScAddress(0, 3, 0), 8);
  document.SetValue(new ScAddress(1, 3, 0), 9);
  act(
    /** Moves the Calc selection to the requested cell. @returns Whether Calc accepted the selection. */ () =>
      controller.Select(3, 0),
  );
  enterNameBox("MoveThis");
  act(
    /** Moves the Calc selection to the requested cell. @returns Whether Calc accepted the selection. */ () =>
      controller.Select(4, 0),
  );
  enterNameBox("KeepThis");
  act(
    /** Moves the selection and enters the sample text through Calc. @returns Nothing. */ () => {
      controller.Select(0, 2);
      controller.EnterString("MoveThis");
      controller.Select(1, 2);
      controller.EnterString("KeepThis");
      controller.Select(2, 4);
      controller.EnterString("=MoveThis+KeepThis");
    },
  );
  const total = new ScAddress(2, 4, 0);
  expect(document.GetValue(total)).toBe(33);
  enterNameBox("A3:B4");
  openNameMenu(/^Create Names/);
  const dialog = screen.getByRole("dialog", { name: "Create Names" });
  await act(
    /** Clicks the button named "OK". @returns Whether the event's default action is allowed, after dispatch. */ async () =>
      fireEvent.click(within(dialog).getByRole("button", { name: "OK" })),
  );
  let question = screen.getByRole("alertdialog", { name: "Create Names" });
  expect(within(question).getByText("Replace existing definition of MoveThis?")).toBeVisible();
  await act(
    /** Clicks the button named "Yes". @returns Whether the event's default action is allowed, after dispatch. */ async () =>
      fireEvent.click(within(question).getByRole("button", { name: "Yes" })),
  );
  question = screen.getByRole("alertdialog", { name: "Create Names" });
  expect(within(question).getByText("Replace existing definition of KeepThis?")).toBeVisible();
  await act(
    /** Clicks the button named "No". @returns Whether the event's default action is allowed, after dispatch. */ async () =>
      fireEvent.click(within(question).getByRole("button", { name: "No" })),
  );
  expect(document.GetValue(total)).toBe(30);
  act(
    /** Undoes the last Calc command and asserts success. @returns Nothing. */ () =>
      expect(controller.Undo()).toBe(true),
  );
  expect(document.GetValue(total)).toBe(33);
  act(
    /** Reapplies the last undone Calc command and asserts success. @returns Nothing. */ () =>
      expect(controller.Redo()).toBe(true),
  );
  expect(document.GetValue(total)).toBe(30);
});
