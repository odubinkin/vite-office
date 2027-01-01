/** @fileoverview Active-cell input help and typed selection list through the Calc workbench. */
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { expect, it } from "vitest";
import { unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { FormulaGrammar } from "../../../formula/inc/grammar";
import { SfxUInt32Item } from "../../../svl/inc/intitem";
import { ScAddress } from "../../inc/address";
import { ATTR_VALIDDATA } from "../../inc/scitems";
import { ScConditionMode } from "../../source/core/data/conditio.entry";
import {
  ScValidationData,
  ScValidationMode,
  TableValidationVisibility,
} from "../../source/core/data/validat";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

it("shows active-cell validation help and enters a sorted validation-list choice through Calc history", /** Mounts the real grid with a persisted rule, chooses a number and undoes it. @returns Nothing. */ () => {
  const session = createCalcSession();
  const controller = session.controller;
  const doc = controller.shell.GetDocument();
  const pos = new ScAddress(0, 0, 0);
  try {
    const rule = new ScValidationData(
      ScValidationMode.List,
      ScConditionMode.Equal,
      ['"Beta";"Alpha";"2";"Alpha"'],
      doc,
      pos,
      FormulaGrammar.Grammar.GRAM_NATIVE,
    );
    rule.SetInput("Allowed values", "Choose one item.");
    rule.SetListType(TableValidationVisibility.SortedAscending);
    const item = new SfxUInt32Item(ATTR_VALIDDATA, doc.AddValidationEntry(rule));
    try {
      doc.ApplyAttr(...pos.GetVars(), item);
    } finally {
      item.Dispose();
      rule.Dispose();
    }
    const table = doc.FetchTable(0);
    if (!table) throw Error("Missing validation sheet");
    table.SetColHidden(1, 1, true);
    table.SetColWidth(2, 150);
    table.SetRowHeightOnly(0, 0, 180);
    render(<CalcWorkbench {...session} />);
    expect(screen.getByRole("note", { name: "Validation input help" })).toHaveTextContent(
      "Choose one item.",
    );
    const dropdown = screen.getByRole("button", { name: "Selection list" });
    expect(dropdown.style.width).toBe("10px");
    expect(dropdown.style.height).toBe("12px");
    fireEvent.mouseDown(dropdown, { button: 0 });
    const list = screen.getByRole("listbox", { name: "Selection list values" });
    expect(
      within(list)
        .getAllByRole("option")
        .map(
          /** Reads each option label in list order. @param option - Rendered row. @returns Label. */
          (option) => option.textContent,
        ),
    ).toEqual(["2", "Alpha", "Beta"]);
    for (const key of ["ArrowLeft", "ArrowRight"]) {
      expect(fireEvent.keyDown(list, { key })).toBe(false);
      expect(fireEvent.keyDown(list, { key, ctrlKey: true, shiftKey: true })).toBe(false);
      expect(list.getAttribute("aria-activedescendant")).toMatch(/-0$/u);
      expect(list).toHaveFocus();
    }
    for (const key of ["ArrowDown", "End", "Enter"]) {
      fireEvent.keyDown(list, { key, altKey: true });
      expect(list).toHaveFocus();
      expect(list.getAttribute("aria-activedescendant")).toMatch(/-0$/u);
      expect(doc.GetRefCellValue(pos).isEmpty()).toBe(true);
    }
    fireEvent.keyDown(list, { key: "Enter" });
    expect(doc.GetValue(pos)).toBe(2);
    expect(screen.queryByRole("listbox")).toBeNull();
    act(
      /** Uses the native input history. @returns Nothing. */ () => {
        expect(controller.Undo()).toBe(true);
      },
    );
    expect(doc.GetRefCellValue(pos).isEmpty()).toBe(true);
    const grid = screen.getByRole("grid", { name: "Spreadsheet" });
    fireEvent.keyDown(grid, { key: "ArrowDown", altKey: true });
    fireEvent.keyDown(screen.getByRole("listbox", { name: "Selection list values" }), {
      key: "Escape",
    });
    expect(screen.queryByRole("listbox")).toBeNull();
    fireEvent.contextMenu(screen.getByRole("gridcell", { name: "A1" }));
    fireEvent.click(screen.getByRole("menuitem", { name: /^Selection List/ }));
    expect(screen.getByRole("listbox", { name: "Selection list values" })).toBeVisible();
    act(
      /** Moves away from the validated cell. @returns Nothing. */ () => {
        controller.Select(1, 0);
      },
    );
    expect(screen.queryByRole("note", { name: "Validation input help" })).toBeNull();
    expect(screen.queryByRole("button", { name: "Selection list" })).toBeNull();
  } finally {
    cleanup();
    session.Close();
  }
});

it("retains referenced empty values only when the validation allows blanks", /** Ports the paired empty-list selections from tdf153622. @returns Nothing. */ () => {
  const session = createCalcSession();
  const controller = session.controller;
  const doc = controller.shell.GetDocument();
  const ruleCells = [new ScAddress(0, 1, 0), new ScAddress(0, 2, 0)] as const;
  try {
    for (const [row, value] of [
      [1, "apple"],
      [2, "banana"],
    ] as const) {
      const source = unicode(value);
      try {
        doc.SetString(new ScAddress(1, row, 0), source);
      } finally {
        source.dispose();
      }
    }
    for (const [index, pos] of ruleCells.entries()) {
      const rule = new ScValidationData(
        ScValidationMode.List,
        ScConditionMode.Equal,
        ["$B$1:$B$3"],
        doc,
        pos,
        FormulaGrammar.Grammar.GRAM_NATIVE,
      );
      rule.SetIgnoreBlank(index === 1);
      const item = new SfxUInt32Item(ATTR_VALIDDATA, doc.AddValidationEntry(rule));
      try {
        doc.ApplyAttr(...pos.GetVars(), item);
      } finally {
        item.Dispose();
        rule.Dispose();
      }
    }
    render(<CalcWorkbench {...session} />);
    act(
      /** Selects the rule that disallows blanks. @returns Nothing. */ () => {
        controller.Select(0, 1);
      },
    );
    fireEvent.click(screen.getByRole("button", { name: "Selection list" }));
    expect(screen.queryByRole("option", { name: "Empty" })).toBeNull();
    fireEvent.click(screen.getByRole("option", { name: "apple" }));
    expect(doc.GetRefCellValue(ruleCells[0]).hasString()).toBe(true);
    act(
      /** Selects the rule that allows blanks and gives it an existing value. @returns Nothing. */ () => {
        controller.Select(0, 2);
        controller.EnterString("banana");
      },
    );
    fireEvent.click(screen.getByRole("button", { name: "Selection list" }));
    expect(screen.getByRole("option", { name: "banana" })).toHaveAttribute("aria-selected", "true");
    fireEvent.click(screen.getByRole("option", { name: "Empty" }));
    expect(doc.GetRefCellValue(ruleCells[1]).isEmpty()).toBe(true);
  } finally {
    cleanup();
    session.Close();
  }
});
