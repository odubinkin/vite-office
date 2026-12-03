/** @fileoverview Source-backed Calc blank-sheet insertion, append and structural history. */
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, assert, expect, it } from "vitest";
import { text, unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { SfxRequest } from "../../../sfx2/source/control/request";
import { ScDocShell } from "../../source/ui/docshell/docsh";
import { decodeCalcDocument, encodeCalcDocument } from "../filter/xml/calc-document-codec";
import { ScRangeData } from "../../source/core/tool/rangenam";
import { ScExternalSingleRefToken } from "../../source/core/tool/token.references";
import { readOdsDocument, writeOdsDocument } from "../../source/filter/xml/xmlwrap";
import { ScAddress } from "../../inc/address";
import type { ScDocument } from "../../inc/document";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

let active: ReturnType<typeof createCalcSession> | undefined;

afterEach(
  /** Releases the source workbook and modal state. @returns Nothing. */ () => {
    cleanup();
    active?.Close();
    active = undefined;
  },
);

/** Mounts stable source tabs for the insertion commands. @param count - Initial visible sheet count. @returns Current session and document. */
function mount(count = 1) {
  active = createCalcSession();
  const doc = active.controller.shell.GetDocument();
  for (let tab = 1; tab < count; tab++) {
    const name = unicode(`Sheet${tab + 1}`);
    try {
      expect(doc.InsertTab(tab, name)).toBe(true);
    } finally {
      name.dispose();
    }
  }
  render(<CalcWorkbench {...active} />);
  return { ...active, doc };
}

/** Reads the original workbook sheet names. @param doc - Active document. @returns Sheet names in index order. */
function names(doc: ScDocument): string[] {
  const result: string[] = [];
  for (let tab = 0; tab < doc.GetTableCount(); tab++) {
    const sheet = doc.FetchTable(tab);
    assert(sheet);
    result.push(text(sheet.GetName()));
  }
  return result;
}

/** Opens a connected command in the original Sheet menu. @param label - Visible command label. @returns Nothing. */
function openSheetCommand(label: string): void {
  fireEvent.click(screen.getByRole("menuitem", { name: "Sheet" }));
  fireEvent.click(screen.getByRole("menuitem", { name: label }));
}

/** Accepts a modal through its actual default button. @param dialog - Modal title. @returns Completion. */
async function accept(dialog: string): Promise<void> {
  await act(
    /** Dispatches the asynchronous UI completion. @returns Nothing. */ async () => {
      fireEvent.click(
        within(screen.getByRole("dialog", { name: dialog })).getByRole("button", { name: "OK" }),
      );
    },
  );
}

it("inserts three default sheets before the current tab as in native Go to Sheet setup", /** Exercises native position, count and generated names. @returns Completion. */ async () => {
  const { doc, controller } = mount();
  openSheetCommand("Insert Sheet…");
  fireEvent.keyDown(screen.getByRole("dialog", { name: "Insert Sheet" }), { key: "Escape" });
  await act(/** Settles the cancelled native request. @returns Completion. */ async () => {});
  expect(screen.queryByRole("dialog", { name: "Insert Sheet" })).toBeNull();
  expect(names(doc)).toEqual(["Sheet1"]);
  for (let index = 2; index <= 4; index++) {
    openSheetCommand("Insert Sheet…");
    const dialog = within(screen.getByRole("dialog", { name: "Insert Sheet" }));
    expect(dialog.getByRole("radio", { name: "Before current sheet" })).toBeChecked();
    expect(dialog.getByRole("radio", { name: "New sheet" })).toBeChecked();
    expect(dialog.getByRole("spinbutton", { name: "No. of sheets" })).toHaveValue(1);
    expect(dialog.getByRole("textbox", { name: "Name" })).toHaveValue(`Sheet${index}`);
    await accept("Insert Sheet");
    expect(controller.viewData.GetTabNumber()).toBe(0);
  }
  expect(names(doc)).toEqual(["Sheet4", "Sheet3", "Sheet2", "Sheet1"]);
});

it("inserts a marked group in one action and preserves inter-sheet references in both history directions", /** Covers group defaults and the original reference ownership. @returns Completion. */ async () => {
  const { doc, controller } = mount(3);
  const formula = unicode("=$Sheet3.$A$1");
  try {
    act(
      /** Places a cross-sheet formula in the sheet that will move. @returns Nothing. */ () => {
        doc.SetValue(new ScAddress(0, 0, 2), 19);
        doc.SetString(new ScAddress(0, 0, 0), formula);
        controller.SelectTab(2, true);
        controller.SelectTab(0, true);
      },
    );
  } finally {
    formula.dispose();
  }
  fireEvent.contextMenu(screen.getByRole("tab", { name: "Sheet1" }));
  fireEvent.click(
    within(screen.getByRole("menu", { name: "Calc sheet context menu" })).getByRole("menuitem", {
      name: "Insert Sheet…",
    }),
  );
  const dialog = within(screen.getByRole("dialog", { name: "Insert Sheet" }));
  expect(controller.viewData.GetTabNumber()).toBe(0);
  expect([...controller.viewData.GetMarkData().GetSelectedTabs()]).toEqual([0, 2]);
  fireEvent.click(dialog.getByRole("radio", { name: "After current sheet" }));
  const count = dialog.getByRole("spinbutton", { name: "No. of sheets" });
  const name = dialog.getByRole("textbox", { name: "Name" });
  expect(count).toHaveValue(2);
  expect(name).toBeDisabled();
  expect(name).toHaveValue("Sheet...");
  fireEvent.change(count, { target: { value: "1" } });
  expect(name).toBeEnabled();
  expect(name).toHaveValue("Sheet4");
  fireEvent.change(count, { target: { value: "2" } });
  await accept("Insert Sheet");
  expect(names(doc)).toEqual(["Sheet1", "Sheet4", "Sheet5", "Sheet2", "Sheet3"]);
  expect(controller.shell.GetUndoManager().GetUndoActionCount()).toBe(1);
  expect(doc.GetValue(new ScAddress(0, 0, 0))).toBe(19);
  act(
    /** Undoes the entire inserted range. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
    },
  );
  expect(names(doc)).toEqual(["Sheet1", "Sheet2", "Sheet3"]);
  expect(doc.GetValue(new ScAddress(0, 0, 0))).toBe(19);
  act(
    /** Restores both names and their reference shifts. @returns Nothing. */ () => {
      expect(controller.Redo()).toBe(true);
    },
  );
  expect(names(doc)).toEqual(["Sheet1", "Sheet4", "Sheet5", "Sheet2", "Sheet3"]);
  expect(doc.GetValue(new ScAddress(0, 0, 0))).toBe(19);
});

it("validates the insert draft and places an after insertion beyond attached scenario sheets", /** Checks syntax warning and native placement around scenarios. @returns Completion. */ async () => {
  const { doc } = mount(3);
  doc.FetchTable(1)?.SetScenario(true);
  openSheetCommand("Insert Sheet…");
  const dialog = within(screen.getByRole("dialog", { name: "Insert Sheet" }));
  fireEvent.click(dialog.getByRole("radio", { name: "After current sheet" }));
  const name = dialog.getByRole("textbox", { name: "Name" });
  fireEvent.change(name, { target: { value: "bad/name" } });
  await accept("Insert Sheet");
  expect(screen.getByRole("alertdialog", { name: "Invalid sheet name." })).toBeVisible();
  fireEvent.click(
    within(screen.getByRole("alertdialog", { name: "Invalid sheet name." })).getByRole("button", {
      name: "OK",
    }),
  );
  expect(name).toHaveValue("bad/name");
  fireEvent.change(name, { target: { value: "Following" } });
  await accept("Insert Sheet");
  expect(names(doc)).toEqual(["Sheet1", "Sheet2", "Following", "Sheet3"]);
});

it("records the native single-sheet dialog request before reporting a duplicate", /** Preserves command completion ordering and the native document error. @returns Completion. */ async () => {
  const { doc, frame } = mount();
  const request = new SfxRequest(26269);
  act(
    /** Executes a caller-owned native insertion request. @returns Nothing. */ () => {
      frame.GetDispatcher().ExecuteRequest(request);
    },
  );
  const dialog = within(screen.getByRole("dialog", { name: "Insert Sheet" }));
  fireEvent.change(dialog.getByRole("textbox", { name: "Name" }), { target: { value: "Sheet1" } });
  await accept("Insert Sheet");
  expect(request.IsDone()).toBe(true);
  expect(names(doc)).toEqual(["Sheet1"]);
  expect(screen.getByRole("alert")).toHaveTextContent("The table could not be inserted.");
});

it("opens the native Append Sheet name, retries a duplicate and adds a default sheet with the plus button", /** Ports the native Add dialog default and tests direct append history. @returns Completion. */ async () => {
  const { doc, controller } = mount();
  openSheetCommand("Insert Sheet at End…");
  const name = screen.getByRole("textbox", { name: "Name" });
  expect(name).toHaveValue("Sheet2");
  fireEvent.change(name, { target: { value: "Sheet1" } });
  await accept("Append Sheet");
  expect(names(doc)).toEqual(["Sheet1"]);
  fireEvent.click(
    within(screen.getByRole("alertdialog", { name: "Invalid sheet name." })).getByRole("button", {
      name: "OK",
    }),
  );
  fireEvent.change(screen.getByRole("textbox", { name: "Name" }), { target: { value: "Archive" } });
  await accept("Append Sheet");
  expect(names(doc)).toEqual(["Sheet1", "Archive"]);
  fireEvent.click(screen.getByRole("button", { name: "Insert Sheet" }));
  expect(names(doc)).toEqual(["Sheet1", "Archive", "Sheet3"]);
  expect(screen.queryByRole("dialog")).toBeNull();
  act(
    /** Reconciles active tab after undoing the final sheet. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
      expect(controller.viewData.GetTabNumber()).toBe(1);
    },
  );
  expect(names(doc)).toEqual(["Sheet1", "Archive"]);
  act(
    /** Reselects the native appended sheet on redo. @returns Nothing. */ () => {
      expect(controller.Redo()).toBe(true);
      expect(controller.viewData.GetTabNumber()).toBe(2);
    },
  );
  expect(names(doc)).toEqual(["Sheet1", "Archive", "Sheet3"]);
});

it("routes native typed names and insertion indices with count-based name generation", /** Checks argument completeness, default generation and collision suffixes. @returns Nothing. */ () => {
  const { frame, doc } = mount();
  const dispatch = frame.GetDispatcher();
  expect(dispatch.QueryDispatch(".uno:Insert")?.slot.slotId).toBe(26269);
  expect(dispatch.QueryDispatch(".uno:Add")?.slot.slotId).toBe(26362);
  act(
    /** Exercises both native argument-bearing paths. @returns Nothing. */ () => {
      dispatch.Execute(".uno:Insert", { Name: "Ignored" });
      expect(names(doc)).toEqual(["Sheet1"]);
      dispatch.Execute(".uno:Insert", { Name: "sheet1", Index: 1 });
      dispatch.Execute(".uno:Insert", { Name: "bad/name", Index: 0 });
      dispatch.Execute(".uno:Add", { Name: "End" });
    },
  );
  expect(names(doc)).toEqual(["sheet1_2", "Sheet1", "Sheet3", "End"]);
  expect(screen.queryByRole("dialog")).toBeNull();
});

/** Provides an external ODS file with stable table order and a conflicting sheet name. @returns Detached source file. */
async function sourceFile(): Promise<File> {
  const shell = new ScDocShell();
  const doc = shell.GetDocument();
  try {
    doc.InsertTab(1, unicode("Later"));
    doc.SetValue(new ScAddress(0, 0, 0), 13);
    doc.SetString(new ScAddress(1, 0, 0), unicode("=A1+1"));
    doc.SetValue(new ScAddress(0, 0, 1), 21);
    doc.SetString(new ScAddress(2, 0, 0), unicode("=$Later.$A$1+1"));
    const global = new ScRangeData(doc, "OriginalAmount", new ScAddress());
    global.CompileRangeData("$Sheet1.$A$1", doc.GetGrammar());
    expect(doc.GetRangeName()?.insert(global)).toBe(true);
    doc.SetString(new ScAddress(3, 0, 0), unicode("=OriginalAmount+2"));
    doc.FetchTable(0)?.SetColWidth(0, 3120);
    return new File([new Uint8Array(await writeOdsDocument(doc))], "Linked source.ods");
  } finally {
    shell.Close();
  }
}

it("imports selected source sheets in order and undoes the whole original import", /** Covers native From File dispatch, ordering, names, formulas and history. @returns Completion. */ async () => {
  const { doc, frame, controller } = mount();
  const dispatch = frame.GetDispatcher();
  expect(dispatch.QueryDispatch(".uno:InsertSheetFromFile")?.slot.slotId).toBe(26275);
  openSheetCommand("Insert Sheet from File…");
  const dialog = within(await screen.findByRole("dialog", { name: "Insert Sheet" }));
  expect(dialog.getByRole("radio", { name: "From file" })).toBeChecked();
  expect(dialog.getByRole("button", { name: "OK" })).toBeDisabled();
  fireEvent.change(dialog.getByLabelText("Sheet source file"), {
    target: { files: [await sourceFile()] },
  });
  const first = await dialog.findByRole<HTMLOptionElement>("option", { name: "Sheet1" });
  const second = dialog.getByRole<HTMLOptionElement>("option", { name: "Later" });
  expect(first.selected).toBe(false);
  expect(second.selected).toBe(false);
  second.selected = true;
  first.selected = true;
  fireEvent.change(dialog.getByRole("listbox"));
  fireEvent.click(dialog.getByRole("radio", { name: "After current sheet" }));
  fireEvent.click(dialog.getByRole("checkbox", { name: "Link" }));
  await act(
    /** Applies the selected source sheets from the native dialog. @returns Completion. */ async () => {
      fireEvent.click(dialog.getByRole("button", { name: "OK" }));
    },
  );
  expect(names(doc)).toEqual(["Sheet1", "Sheet1_2", "Later"]);
  expect(doc.GetValue(new ScAddress(1, 0, 1))).toBe(14);
  expect(doc.GetValue(new ScAddress(0, 0, 2))).toBe(21);
  const external = new ScAddress(2, 0, 1);
  const formula = doc.GetFormulaCell(external);
  assert(formula);
  expect(
    [...formula.GetCode().Tokens()].some(
      /** Checks the native absolute external-reference token. @param token - Formula token. @returns Whether external. */
      (token) => token instanceof ScExternalSingleRefToken,
    ),
  ).toBe(true);
  expect(doc.GetValue(external)).toBe(22);
  expect(doc.GetValue(new ScAddress(3, 0, 1))).toBe(15);
  expect(doc.FetchTable(1)?.GetColWidth(0)).toBe(3120);
  expect(controller.viewData.GetTabNumber()).toBe(1);
  expect(doc.GetTableCount()).toBe(3);
  expect(doc.FetchTable(1)?.IsLinked()).toBe(true);
  expect(doc.FetchTable(2)?.IsLinked()).toBe(true);
  expect(doc.GetLinkManager().GetLinks()).toHaveLength(1);
  const ods = await readOdsDocument(await writeOdsDocument(doc));
  const worker = decodeCalcDocument(structuredClone(encodeCalcDocument(doc)));
  try {
    for (const copy of [ods, worker]) {
      const firstTab = copy.FetchTable(1);
      const secondTab = copy.FetchTable(2);
      assert(firstTab && secondTab);
      expect(text(firstTab.GetLinkTab())).toBe("Sheet1");
      expect(text(secondTab.GetLinkTab())).toBe("Later");
      expect(copy.GetValue(external)).toBe(22);
    }
  } finally {
    ods.Dispose();
    worker.Dispose();
  }
  fireEvent.click(screen.getByRole("menuitem", { name: "Edit" }));
  fireEvent.click(screen.getByRole("menuitem", { name: /^Links to External Files/ }));
  const links = await screen.findByRole("dialog", { name: "Edit Links" });
  fireEvent.click(within(links).getByRole("button", { name: "Break Link" }));
  fireEvent.click(within(screen.getByRole("alertdialog")).getByRole("button", { name: "Yes" }));
  expect(doc.FetchTable(1)?.IsLinked()).toBe(false);
  expect(doc.FetchTable(2)?.IsLinked()).toBe(false);
  expect(doc.GetValue(external)).toBe(22);
  fireEvent.keyDown(links, { key: "Escape" });
  act(
    /** Restores the common source sheet descriptor. @returns Nothing. */
    () => {
      dispatch.Execute(".uno:Undo");
    },
  );
  expect(doc.FetchTable(1)?.IsLinked()).toBe(true);
  expect(doc.FetchTable(2)?.IsLinked()).toBe(true);
  act(
    /** Undoes the whole original import. @returns Nothing. */ () => {
      dispatch.Execute(".uno:Undo");
    },
  );
  expect(names(doc)).toEqual(["Sheet1"]);
  expect(doc.GetLinkManager().GetLinks()).toHaveLength(0);
  act(
    /** Replays the captured imported sheets. @returns Nothing. */ () => {
      dispatch.Execute(".uno:Redo");
    },
  );
  expect(names(doc)).toEqual(["Sheet1", "Sheet1_2", "Later"]);
  expect(doc.GetValue(new ScAddress(1, 0, 1))).toBe(14);
  expect(doc.FetchTable(1)?.IsLinked()).toBe(false);
});
