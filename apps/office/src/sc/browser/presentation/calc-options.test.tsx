/** @fileoverview Calc native calculation options through the actual menu, document and formula pipeline. */
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { LANGUAGE_GERMAN } from "../../../i18nlangtag/inc/lang";
import {
  getConfiguredSystemLanguage,
  setConfiguredSystemLanguage,
} from "../../../i18nlangtag/source/isolang/mslangid";
import { SvxColorItem } from "../../../editeng/inc/colritem";
import { Color } from "../../../tools/inc/color";
import { decodeCalcDocument, encodeCalcDocument } from "../filter/xml/calc-document-codec";
import { FormulaError } from "../../../formula/inc/errorcodes";
import { FormulaGrammar } from "../../../formula/inc/grammar";
import { unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { ScInterpreter } from "../../source/core/tool/interpr4";
import { ViewOption } from "../../inc/viewopti";
import { ScAddress, ScRange } from "../../inc/address";
import { ScCellMergeOption } from "../../source/ui/view/cellmergeoption";
import { ScPostIt } from "../../inc/postit";
import { readOdsDocument, writeOdsDocument } from "../../source/filter/xml/xmlwrap";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

let session: ReturnType<typeof createCalcSession> | undefined;
afterEach(
  /** Unmounts the Calc workbench and closes the test session. @returns Nothing. */ () => {
    cleanup();
    session?.Close();
    session = undefined;
  },
);

/** Mounts the actual Calc application session. @returns Source view. */
function mount() {
  session = createCalcSession();
  render(<CalcWorkbench {...session} />);
  return session.controller;
}

/** Opens the Options dialog from its native menu placement. @returns Scoped queries. */
function options() {
  fireEvent.click(screen.getByRole("menuitem", { name: "Tools" }));
  fireEvent.click(screen.getByRole("menuitem", { name: /^Options/ }));
  return within(screen.getByRole("dialog", { name: "Options" }));
}

it("validates Calculate before leaving the page, resets controls and applies document options", /** Validates Calculate before leaving the page, resets controls and applies document options. @returns Completion. */ async () => {
  const controller = mount(),
    doc = controller.shell.GetDocument();
  const target = new ScAddress(1, 0, 0);
  act(
    /** Moves the selection and enters the sample text through Calc. @returns Nothing. */ () => {
      controller.Select(1, 0);
      expect(controller.EnterString('="Calc"="calc"')).toBe(true);
    },
  );
  expect(doc.GetValue(target)).toBe(0);
  let dialog = options();
  fireEvent.click(dialog.getByRole("treeitem", { name: "Calculate" }));
  fireEvent.click(dialog.getByRole("checkbox", { name: "Iterations" }));
  fireEvent.change(dialog.getByLabelText("Minimum change"), { target: { value: "0" } });
  fireEvent.click(dialog.getByRole("treeitem", { name: "Formula" }));
  const current = dialog.getByRole("treeitem", { name: "Calculate" });
  const field = dialog.getByLabelText("Minimum change");
  /** Checks the nested warning and acknowledges it. @returns Nothing. */
  function dismissWarning(): void {
    const warning = screen.getByRole("alertdialog");
    expect(warning).toHaveAccessibleDescription("Invalid increment");
    fireEvent.click(within(warning).getByRole("button", { name: "OK" }));
    expect(field).toHaveFocus();
    expect(current).toHaveAttribute("aria-selected", "true");
  }
  dismissWarning();
  fireEvent.keyDown(current, { key: "ArrowDown" });
  dismissWarning();
  fireEvent.click(dialog.getByRole("button", { name: "Reset" }));
  expect(dialog.getByRole("checkbox", { name: "Iterations" })).not.toBeChecked();
  expect(screen.queryByRole("alertdialog")).toBeNull();
  fireEvent.click(dialog.getByRole("checkbox", { name: "Case sensitive" }));
  await act(
    /** Clicks the button named "Cancel". @returns Whether the event's default action is allowed, after dispatch. */ async () =>
      fireEvent.click(dialog.getByRole("button", { name: "Cancel" })),
  );
  expect(doc.GetDocOptions().IsIgnoreCase()).toBe(false);

  dialog = options();
  expect(dialog.getByRole("treeitem", { name: "Calculate" })).toHaveFocus();
  fireEvent.click(dialog.getByRole("checkbox", { name: "Case sensitive" }));
  fireEvent.click(
    dialog.getByRole("checkbox", { name: "Limit decimals for general number format" }),
  );
  fireEvent.change(dialog.getByLabelText("Decimal places"), { target: { value: "2" } });
  fireEvent.click(dialog.getByRole("radio", { name: "1904-01-01" }));
  fireEvent.click(dialog.getByRole("radio", { name: "Enable regular expressions in formulas" }));
  await act(
    /** Clicks the button named "OK". @returns Whether the event's default action is allowed, after dispatch. */ async () =>
      fireEvent.click(dialog.getByRole("button", { name: "OK" })),
  );

  expect(doc.GetValue(target)).toBe(1);
  expect(doc.GetDocOptions().IsFormulaRegexEnabled()).toBe(true);
  expect(doc.GetFormatTable().GetStandardPrec()).toBe(2);
  expect(doc.GetFormatTable().GetNullDate().GetYear()).toBe(1904);
  const reopened = await readOdsDocument(await writeOdsDocument(doc));
  try {
    expect(reopened.GetDocOptions().IsIgnoreCase()).toBe(true);
    expect(reopened.GetDocOptions().IsFormulaRegexEnabled()).toBe(true);
    expect(reopened.GetFormatTable().GetNullDate().GetYear()).toBe(1904);
  } finally {
    reopened.Dispose();
  }
});

it("uses the automatic label switch for formula admission and the connected data range", /** Uses the automatic label switch for formula admission and the connected data range. @returns Completion. */ async () => {
  const controller = mount(),
    doc = controller.shell.GetDocument();
  act(
    /** Moves the selection and enters the sample text through Calc and sets the native value. @returns Nothing. */ () => {
      controller.Select(0, 0);
      expect(controller.EnterString("Net Sales")).toBe(true);
      doc.SetValue(new ScAddress(0, 1, 0), 4);
      doc.SetValue(new ScAddress(0, 2, 0), 9);
      doc.SetValue(new ScAddress(0, 5, 0), 20);
      controller.Select(4, 0);
      expect(controller.EnterString("Q1")).toBe(true);
      controller.Select(4, 1);
      expect(controller.EnterString("North Region")).toBe(true);
      doc.SetValue(new ScAddress(5, 1, 0), 2);
      doc.SetValue(new ScAddress(6, 1, 0), 5);
    },
  );
  let dialog = options();
  fireEvent.click(dialog.getByRole("treeitem", { name: "Calculate" }));
  const lookup = dialog.getByRole("checkbox", { name: "Automatically find column and row labels" });
  if (!lookup.matches(":checked")) fireEvent.click(lookup);
  await act(
    /** Clicks the button named "OK". @returns Whether the event's default action is allowed, after dispatch. */ async () =>
      fireEvent.click(dialog.getByRole("button", { name: "OK" })),
  );
  act(
    /** Moves the selection and enters the sample text through Calc. @returns Nothing. */ () => {
      controller.Select(2, 1);
      expect(controller.EnterString("=SUM('Net Sales')")).toBe(true);
      controller.Select(4, 3);
      expect(controller.EnterString("=SUM('North Region')")).toBe(true);
    },
  );
  expect(doc.GetValue(new ScAddress(2, 1, 0))).toBe(13);
  expect(doc.GetValue(new ScAddress(4, 3, 0))).toBe(7);
  doc.SetValue(new ScAddress(0, 3, 0), 6);
  expect(doc.GetValue(new ScAddress(2, 1, 0))).toBe(19);
  const reopened = await readOdsDocument(await writeOdsDocument(doc));
  try {
    expect(reopened.GetValue(new ScAddress(2, 1, 0))).toBe(19);
  } finally {
    reopened.Dispose();
  }
  dialog = options();
  fireEvent.click(
    dialog.getByRole("checkbox", { name: "Automatically find column and row labels" }),
  );
  await act(
    /** Clicks the button named "OK". @returns Whether the event's default action is allowed, after dispatch. */ async () =>
      fireEvent.click(dialog.getByRole("button", { name: "OK" })),
  );
  act(
    /** Moves the selection and enters the sample text through Calc. @returns Nothing. */ () => {
      controller.Select(2, 2);
      expect(controller.EnterString("=SUM('Net Sales')")).toBe(true);
    },
  );
  expect(doc.GetErrCode(new ScAddress(2, 2, 0))).toBe(FormulaError.NoName);
});

it("applies Excel A1 references and confirmed details without changing global conversion", /** Applies Excel A1 references and confirmed details without changing global conversion. @returns Completion. */ async () => {
  const controller = mount(),
    doc = controller.shell.GetDocument();
  const name = unicode("Source Data");
  doc.InsertTab(1, name);
  name.dispose();
  doc.SetValue(new ScAddress(0, 0, 1), 4);
  doc.SetValue(new ScAddress(0, 1, 1), 9);
  const dialog = options();
  fireEvent.click(dialog.getByRole("treeitem", { name: "Formula" }));
  fireEvent.change(dialog.getByRole("combobox", { name: /Formula syntax/ }), {
    target: { value: "1" },
  });
  fireEvent.click(dialog.getByRole("checkbox", { name: "Use English function names" }));
  fireEvent.click(dialog.getByRole("radio", { name: /^Custom/ }));
  const button = dialog.getByRole("button", { name: "Details…" });
  fireEvent.click(button);
  let details = within(screen.getByRole("dialog", { name: "Detailed Calculation Settings" }));
  fireEvent.change(details.getByLabelText("Conversion from text to number"), {
    target: { value: "0" },
  });
  fireEvent.click(details.getByRole("button", { name: "Cancel" }));
  fireEvent.click(button);
  details = within(screen.getByRole("dialog", { name: "Detailed Calculation Settings" }));
  expect(details.getByLabelText("Conversion from text to number")).toHaveValue("3");
  fireEvent.change(details.getByLabelText("Conversion from text to number"), {
    target: { value: "1" },
  });
  expect(details.getByRole("checkbox", { name: "Treat empty string as zero" })).toBeChecked();
  expect(details.getByRole("checkbox", { name: "Treat empty string as zero" })).toBeDisabled();
  fireEvent.click(
    details.getByRole("checkbox", { name: "Apply those settings to current document only" }),
  );
  fireEvent.click(details.getByRole("button", { name: "OK" }));
  await act(
    /** Clicks the button named "OK". @returns Whether the event's default action is allowed, after dispatch. */ async () =>
      fireEvent.click(dialog.getByRole("button", { name: "OK" })),
  );

  expect(doc.GetGrammar()).toBe(FormulaGrammar.Grammar.GRAM_ENGLISH_XL_A1);
  expect(doc.GetDocOptions().IsWriteCalcConfig()).toBe(false);
  expect(ScInterpreter.GetGlobalConfig().meStringConversion).toBe(3);
  act(
    /** Moves the selection and enters the sample text through Calc. @returns Nothing. */ () => {
      controller.Select(2, 0);
      expect(controller.EnterString("=SUM('Source Data'!A1:A2)")).toBe(true);
      controller.Select(2, 1);
      expect(controller.EnterString('="arbitrary"+3')).toBe(true);
    },
  );
  expect(doc.GetValue(new ScAddress(2, 0, 0))).toBe(13);
  expect(doc.GetValue(new ScAddress(2, 1, 0))).toBe(3);
});

it("applies the View display item and restores persisted formula markers and colors from ODS", /** Checks the rendered grid and native view state. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  act(
    /** Enters cell values through the view. @returns Nothing. */ () => {
      controller.EnterString("=1+2");
      controller.Select(1, 0);
      controller.EnterString("0");
    },
  );
  const formula = screen.getByRole("gridcell", { name: /^A1(?:\s|$)/u });
  const scalar = screen.getByRole("gridcell", { name: /^B1(?:\s|$)/u });
  const mark = /** Finds the displayed formula marker. @returns Marker element. */ () =>
    formula.querySelector("[data-calc-formula-mark]");
  expect(mark()).toBeNull();
  expect(formula).not.toHaveAttribute("title");

  let dialog = options();
  fireEvent.click(dialog.getByRole("treeitem", { name: "View" }));
  fireEvent.click(dialog.getByRole("checkbox", { name: "Formula indicator and hint" }));
  fireEvent.click(dialog.getByRole("button", { name: "Reset" }));
  expect(dialog.getByRole("checkbox", { name: "Formula indicator and hint" })).not.toBeChecked();
  fireEvent.click(dialog.getByRole("checkbox", { name: "Formula indicator and hint" }));
  await act(
    /** Closes the options dialog and waits for its response. @returns Completion. */ async () =>
      fireEvent.click(dialog.getByRole("button", { name: "Cancel" })),
  );
  expect(mark()).toBeNull();

  dialog = options();
  fireEvent.click(dialog.getByRole("treeitem", { name: "View" }));
  fireEvent.click(dialog.getByRole("checkbox", { name: "Formula indicator and hint" }));
  fireEvent.click(dialog.getByRole("checkbox", { name: "Value highlighting" }));
  fireEvent.click(dialog.getByRole("checkbox", { name: "Zero values" }));
  await act(
    /** Closes the options dialog and waits for its response. @returns Completion. */ async () =>
      fireEvent.click(dialog.getByRole("button", { name: "OK" })),
  );
  expect(mark()).toHaveStyle({ width: "11px", height: "11px" });
  expect(formula).toHaveAttribute("title", "=1+2");
  expect(formula).toHaveTextContent(/^3$/u);
  expect(formula.style.color).toBe("rgb(0, 128, 0)");
  expect(scalar).not.toHaveAttribute("title");
  expect(scalar).toHaveTextContent(/^$/u);
  expect(controller.viewData.GetOptions().GetOption(ViewOption.FORMULAS_MARKS)).toBe(true);
  expect(doc.GetViewOptions().GetOption(ViewOption.SYNTAX)).toBe(true);
  const reopened = await readOdsDocument(await controller.shell.SerializeOds());
  try {
    expect(reopened.GetViewOptions().GetOption(ViewOption.FORMULAS_MARKS)).toBe(true);
    expect(reopened.GetViewOptions().GetOption(ViewOption.SYNTAX)).toBe(true);
    expect(reopened.GetViewOptions().GetOption(ViewOption.NULLVALS)).toBe(false);
  } finally {
    reopened.Dispose();
  }
});

it("independently controls Calc comment markers, temporary author labels and shown captions", /** Checks imported note state through the grid and Options dialog. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  const hidden = new ScPostIt(false, "Focusable comment");
  hidden.SetAuthor("Comment author");
  hidden.SetDate("");
  act(
    /** Seeds stored captions with both visibility states. @returns Nothing. */ () => {
      const merged = new ScCellMergeOption(new ScRange(0, 0, 0, 0, 1, 0));
      controller.shell.GetDocFunc().MergeCells(merged, false, false, true);
      doc.SetNote(new ScAddress(0, 0, 0), hidden);
      doc.SetNote(new ScAddress(1, 0, 0), new ScPostIt(true, "Shown caption"));
      controller.SyncSheetView();
    },
  );
  const grid = screen.getByRole("grid");
  const a1 = screen.getByRole("gridcell", { name: /^A1$/u });
  expect(a1).toHaveAttribute("aria-rowspan", "2");
  expect(a1.querySelectorAll("[data-calc-note-mark]")).toHaveLength(1);
  expect(screen.getByRole("note")).toHaveTextContent("Shown caption");
  expect(screen.queryByRole("tooltip")).toBeNull();
  fireEvent.pointerEnter(a1);
  expect(await screen.findByRole("tooltip", {}, { timeout: 2500 })).toHaveTextContent(
    "Focusable comment",
  );
  fireEvent.pointerLeave(a1);
  expect(screen.queryByRole("tooltip")).toBeNull();
  fireEvent.keyDown(grid, { key: "F1", ctrlKey: true });
  expect(await screen.findByRole("tooltip")).toHaveTextContent("Comment author");
  expect(screen.getByRole("tooltip")).toHaveTextContent("Focusable comment");
  fireEvent.keyDown(grid, { key: "Escape" });
  expect(screen.queryByRole("tooltip")).toBeNull();

  const dialog = options();
  fireEvent.click(dialog.getByRole("treeitem", { name: "View" }));
  fireEvent.click(dialog.getByRole("checkbox", { name: "Comment indicator" }));
  fireEvent.click(dialog.getByRole("checkbox", { name: "Comment authorship" }));
  await act(
    /** Applies the Calc View changes. @returns Completion. */ async () =>
      fireEvent.click(dialog.getByRole("button", { name: "OK" })),
  );
  expect(a1.querySelector("[data-calc-note-mark]")).toBeNull();
  expect(screen.getByRole("note")).toHaveTextContent("Shown caption");
  fireEvent.keyDown(grid, { key: "F1", ctrlKey: true });
  expect(await screen.findByRole("tooltip")).toHaveTextContent(/^Focusable comment$/u);
});

it("shows mixed comment captions through the native View command and groups their undo", /** Drives the actual Sfx menu, history and ODS round trip. @returns Completion. */ async () => {
  const controller = mount();
  const shell = controller.shell;
  const doc = shell.GetDocument();
  const a1 = new ScAddress(0, 0, 0);
  const b1 = new ScAddress(1, 0, 0);
  const hidden = new ScPostIt(false, "First caption");
  const shown = new ScPostIt(true, "Second caption");
  act(
    /** Seeds a mixture of existing captions. @returns Nothing. */ () => {
      doc.SetNote(a1, hidden);
      doc.SetNote(b1, shown);
      controller.SyncSheetView();
    },
  );
  fireEvent.click(screen.getByRole("menuitem", { name: "View" }));
  const show = screen.getByRole("menuitemcheckbox", { name: "Show Comments" });
  expect(show).not.toBeChecked();
  fireEvent.click(show);
  expect(screen.getAllByRole("note")).toHaveLength(2);
  fireEvent.click(screen.getByRole("menuitem", { name: "View" }));
  const hide = screen.getByRole("menuitemcheckbox", { name: "Show Comments" });
  expect(hide).toBeChecked();
  fireEvent.click(hide);
  expect(screen.queryByRole("note")).toBeNull();

  fireEvent.click(screen.getByRole("button", { name: /^Undo$/u }));
  expect(screen.getAllByRole("note")).toHaveLength(2);
  fireEvent.click(screen.getByRole("button", { name: /^Undo$/u }));
  expect(screen.getByRole("note")).toHaveTextContent("Second caption");

  const reopened = await readOdsDocument(await shell.SerializeOds());
  try {
    expect(reopened.GetNote(a1)?.IsCaptionShown()).toBe(false);
    expect(reopened.GetNote(b1)?.IsCaptionShown()).toBe(true);
  } finally {
    reopened.Dispose();
  }
});

it("shows and hides selected comments from the original cell popup", /** Exercises the existing Calc popup, native group Undo and ODS visibility. @returns Completion. */ async () => {
  const controller = mount();
  const shell = controller.shell;
  const doc = shell.GetDocument();
  const a1 = new ScAddress(0, 0, 0);
  const b1 = new ScAddress(1, 0, 0);
  const hidden = new ScPostIt(false, "Left comment");
  const shown = new ScPostIt(true, "Right comment");
  act(
    /** Creates a mixed comment selection. @returns Nothing. */ () => {
      doc.SetNote(a1, hidden);
      doc.SetNote(b1, shown);
      controller.viewData.GetMarkData().SetMarkArea(new ScRange(a1, b1));
      controller.SyncSheetView();
    },
  );
  /** Opens the actual cell context menu over the first marked cell. @returns Popup queries. */
  function popup() {
    fireEvent.contextMenu(screen.getByRole("gridcell", { name: "A1" }));
    return within(screen.getByRole("menu", { name: "Calc cell context menu" }));
  }
  fireEvent.click(popup().getByRole("menuitem", { name: "Show Comment" }));
  expect(screen.getAllByRole("note")).toHaveLength(2);
  const menu = popup();
  expect(menu.getByRole("menuitem", { name: "Show Comment" })).toBeDisabled();
  fireEvent.click(menu.getByRole("menuitem", { name: "Hide Comment" }));
  expect(screen.queryByRole("note")).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: /^Undo$/u }));
  expect(screen.getAllByRole("note")).toHaveLength(2);
  fireEvent.click(screen.getByRole("button", { name: /^Undo$/u }));
  expect(screen.getByRole("note")).toHaveTextContent("Right comment");

  const reopened = await readOdsDocument(await shell.SerializeOds());
  try {
    expect(reopened.GetNote(a1)?.IsCaptionShown()).toBe(false);
    expect(reopened.GetNote(b1)?.IsCaptionShown()).toBe(true);
  } finally {
    reopened.Dispose();
  }
});

it("deletes comments through the Calc cell popup and Sheet submenu with reversible ODS state", /** Verifies both native menu placements, selection and history. @returns Completion. */ async () => {
  const controller = mount();
  const shell = controller.shell;
  const doc = shell.GetDocument();
  const first = new ScAddress(0, 0, 0);
  const second = new ScAddress(1, 0, 0);
  act(
    /** Seeds shown and hidden notes alongside a normal scalar. @returns Nothing. */ () => {
      doc.SetValue(first, 42);
      doc.SetNote(first, new ScPostIt(true, "First marker"));
      doc.SetNote(second, new ScPostIt(false, "Second marker"));
      controller.SyncSheetView();
    },
  );
  const cell = screen.getByRole("gridcell", { name: /^A1 42$/u });
  fireEvent.contextMenu(cell);
  const popup = within(screen.getByRole("menu", { name: "Calc cell context menu" }));
  fireEvent.click(popup.getByRole("menuitem", { name: "Delete Comment" }));
  expect(screen.queryByRole("note")).toBeNull();
  expect(doc.HasNote(first)).toBe(false);
  expect(doc.HasNote(second)).toBe(true);
  expect(doc.GetValue(first)).toBe(42);
  fireEvent.click(screen.getByRole("button", { name: /^Undo$/u }));
  expect(screen.getByRole("note")).toHaveTextContent("First marker");

  fireEvent.click(screen.getByRole("menuitem", { name: /^Sheet$/u }));
  fireEvent.click(screen.getByRole("menuitem", { name: "Cell Comments" }));
  fireEvent.click(screen.getByRole("menuitem", { name: "Delete All Comments" }));
  expect(doc.HasNote(first)).toBe(false);
  expect(doc.HasNote(second)).toBe(false);
  fireEvent.click(screen.getByRole("button", { name: /^Undo$/u }));

  const reopened = await readOdsDocument(await shell.SerializeOds());
  try {
    expect(reopened.GetNote(first)?.IsCaptionShown()).toBe(true);
    expect(reopened.GetNote(second)?.GetText()).toBe("Second marker");
    expect(reopened.GetValue(first)).toBe(42);
  } finally {
    reopened.Dispose();
  }
});

it("inserts and edits Calc comments in the actual grid caption", /** Uses native menu slots, focus transitions, Undo and ODS reopen. @returns Completion. */ async () => {
  const controller = mount();
  const shell = controller.shell;
  const address = new ScAddress(0, 0, 0);
  const doc = shell.GetDocument();
  /** Opens the original popup for the marked cell. @returns Popup queries. */
  function context() {
    fireEvent.contextMenu(screen.getByRole("gridcell", { name: "A1" }));
    return within(screen.getByRole("menu", { name: "Calc cell context menu" }));
  }
  fireEvent.click(context().getByRole("menuitem", { name: "Insert Comment" }));
  const editor = screen.getByRole("textbox", { name: "Comment text" });
  expect(editor).toHaveFocus();
  fireEvent.change(editor, { target: { value: "First line\nSecond line" } });
  fireEvent.keyDown(editor, { key: "Escape" });
  expect(screen.queryByRole("textbox", { name: "Comment text" })).toBeNull();
  expect(screen.getByRole("grid")).toHaveFocus();
  expect(doc.GetNote(address)?.GetText()).toBe("First line\nSecond line");

  fireEvent.click(context().getByRole("menuitem", { name: "Edit Comment" }));
  const existing = screen.getByRole("textbox", { name: "Comment text" });
  expect(existing).toHaveValue("First line\nSecond line");
  fireEvent.change(existing, { target: { value: "" } });
  fireEvent.blur(existing);
  expect(doc.HasNote(address)).toBe(false);
  fireEvent.click(screen.getByRole("button", { name: /^Undo$/u }));
  expect(doc.GetNote(address)?.GetText()).toBe("First line\nSecond line");

  const reopened = await readOdsDocument(await shell.SerializeOds());
  try {
    expect(reopened.GetNote(address)?.GetText()).toBe("First line\nSecond line");
    expect(reopened.GetNote(address)?.IsCaptionShown()).toBe(false);
  } finally {
    reopened.Dispose();
  }
});

it("uses the native Window and Visual Aids groups to modify the actual sheet", /** Checks staged, reset and accepted options plus ODF and Worker state. @returns Completion. */ async () => {
  const profile = new Map<string, string>();
  vi.stubGlobal("localStorage", {
    /** Reads the current session profile. @param key - Configuration path. @returns Saved value. */
    getItem(key: string) {
      return profile.get(key) ?? null;
    },
    /** Saves a configuration flag. @param key - Configuration path. @param value - Layout option. @returns Nothing. */
    setItem(key: string, value: string) {
      profile.set(key, value);
    },
  });
  try {
    const controller = mount();
    const doc = controller.shell.GetDocument();
    act(
      /** Sets a real opaque authored cell fill. @returns Nothing. */
      () => {
        controller.SetColor("background", new SvxColorItem(new Color(0xabcdee), 10186));
      },
    );
    const cell = screen.getByRole("gridcell", { name: /^A1(?:\s|$)/ });
    expect(cell.style.borderRightColor).toBe("transparent");
    const dialog = options();
    fireEvent.click(dialog.getByRole("treeitem", { name: "View" }));
    const windowOptions = within(dialog.getByRole("group", { name: "Window" }));
    const aids = within(dialog.getByRole("group", { name: "Visual Aids" }));
    const gridMode = aids.getByRole("combobox", { name: "Grid lines" });
    expect(gridMode).toHaveDisplayValue("Show");
    fireEvent.change(gridMode, { target: { value: "2" } });
    fireEvent.click(windowOptions.getByRole("checkbox", { name: "Sheet tabs" }));
    fireEvent.click(dialog.getByRole("button", { name: "Reset" }));
    expect(gridMode).toHaveDisplayValue("Show");
    expect(windowOptions.getByRole("checkbox", { name: "Sheet tabs" })).toBeChecked();

    for (const caption of [
      "Column/row headers",
      "Horizontal scroll bar",
      "Vertical scroll bar",
      "Sheet tabs",
      "Outline symbols",
    ])
      fireEvent.click(windowOptions.getByRole("checkbox", { name: caption }));
    fireEvent.click(aids.getByRole("checkbox", { name: "Page breaks" }));
    fireEvent.click(aids.getByRole("radio", { name: "Themed" }));
    fireEvent.change(gridMode, { target: { value: "1" } });
    expect(doc.GetViewOptions().GetOption(ViewOption.GRID_ONTOP)).toBe(false);

    await act(
      /** Applies the accepted native view item. @returns Completion. */
      async () => {
        fireEvent.click(dialog.getByRole("button", { name: "OK" }));
      },
    );
    const grid = screen.getByRole("grid");
    expect(grid).toHaveAttribute("data-horizontal-scrollbar", "false");
    expect(grid).toHaveAttribute("data-vertical-scrollbar", "false");
    expect(grid.style.cursor).toBe("crosshair");
    expect(screen.queryByRole("columnheader")).toBeNull();
    expect(screen.queryByRole("tablist", { name: "Sheets" })).toBeNull();
    expect(screen.getByRole("gridcell", { name: /^A1(?:\s|$)/ }).style.borderRightColor).toBe("");
    expect(doc.GetViewOptions().GetOption(ViewOption.OUTLINER)).toBe(false);
    expect(doc.GetViewOptions().GetOption(ViewOption.PAGEBREAKS)).toBe(false);
    const worker = decodeCalcDocument(encodeCalcDocument(doc));
    const saved = await readOdsDocument(await writeOdsDocument(worker));
    const reopened = createCalcSession();
    try {
      for (const flag of [
        ViewOption.HEADER,
        ViewOption.TABCONTROLS,
        ViewOption.OUTLINER,
        ViewOption.PAGEBREAKS,
      ])
        expect(saved.GetViewOptions().GetOption(flag)).toBe(false);
      expect(saved.GetViewOptions().GetOption(ViewOption.GRID_ONTOP)).toBe(false);
      for (const owner of [worker.GetViewOptions(), reopened.controller.viewData.GetOptions()]) {
        expect(owner.GetOption(ViewOption.HSCROLL)).toBe(false);
        expect(owner.GetOption(ViewOption.VSCROLL)).toBe(false);
        expect(owner.GetOption(ViewOption.GRID_ONTOP)).toBe(true);
        expect(owner.GetOption(ViewOption.THEMEDCURSOR)).toBe(true);
      }
    } finally {
      reopened.Close();
      worker.Dispose();
      saved.Dispose();
    }
  } finally {
    vi.unstubAllGlobals();
  }
});

it("uses the short comment timer only for adjacent notes and keyboard requests", /** Verifies both native timeout boundaries and cancellation before display. @returns Nothing. */ () => {
  const controller = mount();
  act(() => {
    const doc = controller.shell.GetDocument();
    doc.SetNote(new ScAddress(0, 0, 0), new ScPostIt(false, "First note"));
    doc.SetNote(new ScAddress(1, 0, 0), new ScPostIt(false, "Second note"));
    controller.SyncSheetView();
  });
  const grid = screen.getByRole("grid");
  const a = screen.getByRole("gridcell", { name: "A1" });
  const b = screen.getByRole("gridcell", { name: "B1" });
  const tip = () => screen.queryByRole("tooltip");
  const tick = (ms: number) =>
    act(() => {
      vi.advanceTimersByTime(ms);
    });
  vi.useFakeTimers();
  try {
    fireEvent.pointerEnter(a);
    tick(799);
    expect(tip()).toBeNull();
    tick(1);
    expect(tip()).toHaveTextContent("First note");
    fireEvent.pointerOut(a, { relatedTarget: b });
    tick(69);
    expect(tip()).toBeNull();
    tick(1);
    expect(tip()).toHaveTextContent("Second note");
    fireEvent.keyDown(grid, { key: "ArrowRight" });
    expect(tip()).toBeNull();
    fireEvent.pointerMove(a, { buttons: 1 });
    tick(800);
    expect(tip()).toBeNull();
    fireEvent.pointerMove(a, { buttons: 0 });
    tick(600);
    fireEvent.scroll(grid);
    tick(800);
    expect(tip()).toBeNull();
    fireEvent.keyDown(grid, { key: "F1", ctrlKey: true });
    tick(69);
    expect(tip()).toBeNull();
    tick(1);
    expect(tip()).toHaveTextContent("Second note");
    fireEvent.pointerEnter(a);
    tick(800);
    expect(tip()).toHaveTextContent("Second note");
    fireEvent.keyDown(grid, { key: "Escape" });
    tick(800);
    expect(tip()).toBeNull();
  } finally {
    vi.useRealTimers();
  }
});

it("uses the configured decimal and grouping separators for minimum change", /** Exercises the real Calc options exchange in German. @returns Completion. */ async () => {
  const previous = getConfiguredSystemLanguage();
  try {
    setConfiguredSystemLanguage(LANGUAGE_GERMAN);
    const controller = mount();
    const dialog = options();
    fireEvent.click(dialog.getByRole("treeitem", { name: "Calculate" }));
    fireEvent.click(dialog.getByRole("checkbox", { name: "Iterations" }));
    const field = dialog.getByLabelText("Minimum change");
    expect(field).toHaveValue("0,001");
    const steps = dialog.getByRole("spinbutton", { name: "Steps" });
    fireEvent.change(steps, { target: { value: "12,5" } });
    fireEvent.blur(steps);
    expect(steps).toHaveValue("13");
    fireEvent.change(field, { target: { value: " 1.234,5e-6 " } });
    fireEvent.click(dialog.getByRole("treeitem", { name: "Formula" }));
    expect(dialog.getByRole("treeitem", { name: "Formula" })).toHaveFocus();
    await act(
      /** Accepts the already validated Calculate draft. @returns Completion. */ async () =>
        fireEvent.click(dialog.getByRole("button", { name: "OK" })),
    );
    expect(controller.shell.GetDocument().GetDocOptions().GetIterCount()).toBe(13);
    expect(controller.shell.GetDocument().GetDocOptions().GetIterEps()).toBeCloseTo(0.0012345, 12);
  } finally {
    setConfiguredSystemLanguage(previous);
  }
});
