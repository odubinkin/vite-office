/** @fileoverview Native Calc font commands over active EditEngine text selections. */
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { ESelection } from "../../../editeng/inc/ESelection";
import { SfxItemSet } from "../../../svl/source/items/itemset";
import * as EE from "../../../editeng/inc/eeitem";
import { SvxFontItem } from "../../../editeng/inc/fontitem";
import { SvxColorItem } from "../../../editeng/inc/colritem";
import { SvxFontHeightItem } from "../../../editeng/inc/fhgtitem";
import type { Section } from "../../../editeng/inc/section";
import { NamedColor } from "../../../sfx2/inc/namedcolor";
import { Color, COL_AUTO } from "../../../tools/inc/color";
import { unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress } from "../../inc/address";
import { CellType, ScInputMode } from "../../inc/global";
import { readOdsDocument, writeOdsDocument } from "../../source/filter/xml/xmlwrap";
import { createCalcSession } from "../composition/calc-module";
import { cellPresentation } from "../editor/cell-input";
import { CalcWorkbench } from "./calc-workbench";

it("applies font controls to a selected script and preserves height and color in the cell", /** Drives the actual toolbar and native edit selection owners. @returns Completion. */ async () => {
  const session = createCalcSession();
  const { controller, frame, fileWorkflows, sheetWorkflows } = session;
  const dispatcher = frame.GetDispatcher();
  const pos = new ScAddress();
  const doc = controller.shell.GetDocument();
  controller.EnterString("a漢b");
  const mounted = render(
    <CalcWorkbench {...{ controller, frame, fileWorkflows, sheetWorkflows }} />,
  );
  try {
    act(
      /** Selects just the Asian character in a native edit draft. @returns Nothing. */ () => {
        controller.StartInput(ScInputMode.SC_INPUT_TABLE);
        controller.SetInputSelection(1, 2);
      },
    );
    const family = screen.getByRole("combobox", { name: "Font Name" });
    fireEvent.change(family, { target: { value: "Liberation Mono" } });
    fireEvent.keyDown(family, { key: "Enter" });
    const size = screen.getByRole("combobox", { name: "Font Size" });
    fireEvent.change(size, { target: { value: "18" } });
    fireEvent.keyDown(size, { key: "Enter" });
    const red = new SvxColorItem(new Color(0x992233), 10017);
    act(
      /** Sets a native foreground item without committing input. @returns Nothing. */ () => {
        expect(dispatcher.Execute(".uno:Color", { color: red })).toMatchObject({ value: true });
      },
    );
    expect(controller.GetFontFamily()).toBe("Liberation Mono");
    expect(controller.GetFontSize()).toBe(18);
    expect(controller.GetColor("font")?.GetValue().equals(red.GetValue())).toBe(true);
    expect(doc.GetCellType(pos)).toBe(CellType.CELLTYPE_STRING);
    const editor = screen.getByRole("textbox", { name: "Edit cell A1" });
    const run = within(editor).getByText("漢");
    expect(run.style.fontFamily).toContain("Liberation Mono");
    expect(Number.parseFloat(run.style.fontSize)).toBeCloseTo(18, 1);
    expect(run).toHaveStyle({ color: "rgb(153, 34, 51)" });
    act(
      /** Accepts rich input through the worksheet view function. @returns Nothing. */ () => {
        expect(controller.Commit()).toBe(true);
      },
    );
    const rich = doc.GetRefCellValue(pos).getEditText();
    assert(rich);
    const sections: Section[] = [];
    rich.GetAllSections(sections);
    const items = sections.find(
      /** Locates the selected native run. @param section - Actual text section. @returns Whether selected. */ (
        section,
      ) => section.mnStart === 1 && section.mnEnd === 2,
    )?.maAttributes;
    assert(items);
    expect(
      items
        .filter(
          /** Filters the source font items by dynamic type. @param item - Native item. @returns Match. */ (
            item,
          ) => item instanceof SvxFontItem,
        )
        .map(
          /** Reads the retained script identity. @param item - Native item. @returns Which. */ (
            item,
          ) => item.Which(),
        ),
    ).toEqual([EE.EE_CHAR_FONTINFO_CJK]);
    expect(
      items.filter(
        /** Selects all script-dependent heights. @param item - Native item. @returns Match. */ (
          item,
        ) => item instanceof SvxFontHeightItem,
      ),
    ).toHaveLength(3);
    const visible = within(screen.getByRole("gridcell", { name: /^A1(?:\s|$)/u })).getByText("漢");
    expect(visible.style.fontFamily).toContain("Liberation Mono");
    expect(visible).toHaveStyle({ color: "rgb(153, 34, 51)" });
    const loaded = await readOdsDocument(await writeOdsDocument(doc));
    try {
      expect(cellPresentation(loaded, pos).textRuns).toEqual(cellPresentation(doc, pos).textRuns);
    } finally {
      loaded.Dispose();
    }
  } finally {
    mounted.unmount();
    session.Close();
  }
});

it("steps mixed font portions independently and applies a caret step to its word", /** Uses the EditView standard resource and original dictionary word selection. @returns Nothing. */ () => {
  const session = createCalcSession();
  const { controller, frame } = session;
  const dispatcher = frame.GetDispatcher();
  const doc = controller.shell.GetDocument();
  const pos = new ScAddress();
  try {
    controller.StartInput(ScInputMode.SC_INPUT_TABLE, "alpha beta");
    controller.SetInputSelection(0, 5);
    controller.SetFontSize(12);
    controller.SetInputSelection(6, 10);
    controller.SetFontSize(20);
    controller.SetInputSelection(0, 10);
    expect(controller.GetFontSize()).toBeUndefined();
    expect(dispatcher.Execute(".uno:Grow")).toMatchObject({ value: true });
    controller.SetInputSelection(0, 5);
    expect(controller.GetFontSize()).toBe(13);
    controller.SetInputSelection(6, 10);
    expect(controller.GetFontSize()).toBe(21);
    controller.SetInputSelection(7, 7);
    expect(dispatcher.Execute(".uno:Shrink")).toMatchObject({ value: true });
    expect(controller.inputSelection).toEqual([7, 7]);
    controller.SetInputSelection(6, 10);
    expect(controller.GetFontSize()).toBe(20);
    expect(controller.Commit()).toBe(true);
    expect(doc.GetCellType(pos)).toBe(CellType.CELLTYPE_EDIT);
  } finally {
    session.Close();
  }
});

it("uses recent foreground in the edit view and keeps background formatting in the worksheet", /** Verifies the original separate color commands and the typed automatic reset. @returns Nothing. */ () => {
  const session = createCalcSession();
  const { controller } = session;
  const label = unicode("Recent");
  const recent = new NamedColor(new Color(0x314255), label);
  try {
    controller.shell.SetRecentColor(10017, recent, false);
    controller.StartInput(ScInputMode.SC_INPUT_TABLE, "ab");
    controller.SetInputSelection(0, 1);
    expect(controller.SetColor("font")).toBe(true);
    expect(controller.GetColor("font")?.GetValue().equals(new Color(0x314255))).toBe(true);
    expect(controller.SetColor("font", new SvxColorItem(COL_AUTO, 10017))).toBe(true);
    expect(controller.GetColor("font")?.GetValue().equals(COL_AUTO)).toBe(true);
    expect(controller.SetColor("background", new SvxColorItem(new Color(0x112233), 10186))).toBe(
      true,
    );
    expect(controller.mode).toBe(ScInputMode.SC_INPUT_NONE);
    expect(controller.GetColor("background")?.GetValue().equals(new Color(0x112233))).toBe(true);
  } finally {
    recent.Dispose();
    label.dispose();
    session.Close();
  }
});

it("ports the original B7 font runs from testRichTextExportODS", /** Checks the original range boundaries and font names after an actual ODS round trip. @returns Completion. */ async () => {
  const session = createCalcSession();
  const doc = session.controller.shell.GetDocument();
  const engine = doc.GetEditEngine();
  const pos = new ScAddress(1, 6);
  const content = unicode("Font1 and Font2");
  const items = new SfxItemSet(engine.GetEmptyItemSet());
  try {
    engine.SetTextCurrentDefaults(content);
    for (const [start, end, name] of [
      [0, 5, "Courier"],
      [10, 15, "Luxi Mono"],
    ] as const) {
      items.Put(new SvxFontItem(0, name, "", 0, 0, EE.EE_CHAR_FONTINFO), true);
      engine.QuickSetAttribs(items, new ESelection(0, start, 0, end));
      items.ClearItem();
    }
    doc.SetEditText(pos, engine.CreateTextObject());
    const reopened = await readOdsDocument(await writeOdsDocument(doc));
    try {
      for (const workbook of [doc, reopened]) {
        const edit = workbook.GetRefCellValue(pos).getEditText();
        assert(edit);
        const sections: Section[] = [];
        edit.GetAllSections(sections);
        expect(
          sections.map(
            /** Reads the original family span. @param section - Text section. @returns Native boundaries and family. */ ({
              mnStart,
              mnEnd,
              maAttributes,
            }) => [mnStart, mnEnd, (maAttributes[0] as SvxFontItem | undefined)?.GetFamilyName()],
          ),
        ).toEqual([
          [0, 5, "Courier"],
          [5, 10, undefined],
          [10, 15, "Luxi Mono"],
        ]);
      }
    } finally {
      reopened.Dispose();
    }
  } finally {
    items.Dispose();
    content.dispose();
    session.Close();
  }
});

it("preserves the pinned shrink discontinuity above the standard size table", /** Keeps the original percentage fallback at the table boundary. @returns Nothing. */ () => {
  const session = createCalcSession();
  const { controller } = session;
  try {
    for (const [from, to] of [
      [96, 88],
      [97, 87.3],
    ] as const) {
      controller.StartInput(ScInputMode.SC_INPUT_TABLE, "text");
      controller.SetInputSelection(0, 4);
      controller.SetFontSize(from);
      controller.ChangeFontSize(false);
      expect(controller.GetFontSize()).toBe(to);
      controller.Cancel();
    }
  } finally {
    session.Close();
  }
});
