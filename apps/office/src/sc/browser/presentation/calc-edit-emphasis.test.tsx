/** @fileoverview Native Calc character emphasis across the worksheet and cell edit shell. */
import { readFileSync } from "node:fs";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { ESelection } from "../../../editeng/inc/ESelection";
import * as EE from "../../../editeng/inc/eeitem";
import type { Section } from "../../../editeng/inc/section";
import {
  SvxWeightItem,
  SvxPostureItem,
  SvxOverlineItem,
  SvxUnderlineItem,
} from "../../../editeng/source/items/textitem";
import { SvxCrossedOutItem } from "../../../editeng/inc/crossedoutitem";
import { text, unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { createDocument } from "../../../sfx2/source/doc/objsh";
import { SfxItemSet } from "../../../svl/source/items/itemset";
import type { ScDocument } from "../../inc/document";
import { ATTR_FONT_CROSSEDOUT } from "../../inc/scitems";
import { ScDocShell } from "../../source/ui/docshell/docsh";
import { readOdsDocument, writeOdsDocument } from "../../source/filter/xml/xmlwrap";
import { ExcelFilter } from "../../source/filter/oox/excelfilter";
import { ScAddress } from "../../inc/address";
import { CellType, ScInputMode } from "../../inc/global";
import { FontItalic, FontLineStyle, FontStrikeout, FontWeight } from "../../../tools/inc/fontenum";
import { createCalcSession } from "../composition/calc-module";
import { cellPresentation } from "../editor/cell-input";
import { CalcWorkbench } from "./calc-workbench";

it("formats the live edit selection with inherited and direct emphasis, then renders the retained runs", /** Uses mounted Calc commands and actual workbook cell attributes. @returns Nothing. */ () => {
  const session = createCalcSession();
  const { controller, frame, fileWorkflows, sheetWorkflows } = session;
  const doc = controller.shell.GetDocument();
  const dispatch = frame.GetDispatcher();
  const pos = new ScAddress();
  controller.EnterString("abcdef");
  controller.SetCharacterFormat("underline", true);
  const mounted = render(
    <CalcWorkbench {...{ controller, frame, fileWorkflows, sheetWorkflows }} />,
  );
  try {
    act(
      /** Selects a proper subrange inside the actual edit view. @returns Nothing. */ () => {
        controller.StartInput(ScInputMode.SC_INPUT_TABLE);
        controller.SetInputSelection(1, 3);
      },
    );
    expect(dispatch.QueryState(".uno:Underline").checked).toBe(true);
    expect(dispatch.QueryState(".uno:Bold").checked).toBe(false);
    fireEvent.click(screen.getByRole("button", { name: "Bold" }));
    act(
      /** Applies other native attributes without ending the edit. @returns Nothing. */ () => {
        controller.SetCharacterFormat("italic");
        controller.SetCharacterFormat("underline");
        controller.SetOverline();
        controller.SetStrikeout();
      },
    );
    expect(dispatch.QueryState(".uno:Underline").checked).toBe(false);
    expect(dispatch.QueryState(".uno:Bold").checked).toBe(true);
    act(
      /** Toggles a distinct underline style alongside the other line effects. @returns Nothing. */ () => {
        controller.SetUnderlineStyle(FontLineStyle.LINESTYLE_DOUBLE);
      },
    );
    const doubled = within(screen.getByRole("textbox", { name: "Edit cell A1" })).getByText("bc");
    expect(doubled.parentElement).toHaveStyle({
      textDecorationLine: "underline",
      textDecorationStyle: "double",
    });
    expect(doubled.parentElement?.parentElement).toHaveStyle({
      textDecorationLine: "overline",
      textDecorationStyle: "solid",
    });
    act(
      /** Leaves an explicit no-underline run over the inherited cell style. @returns Nothing. */ () => {
        controller.SetUnderlineStyle(FontLineStyle.LINESTYLE_DOUBLE);
      },
    );
    expect(doc.GetCellType(pos)).toBe(CellType.CELLTYPE_STRING);
    const editor = screen.getByRole("textbox", { name: "Edit cell A1" });
    const live = within(editor).getByText("bc");
    expect(live).toHaveStyle({ fontWeight: "700", fontStyle: "italic" });
    expect(live.parentElement).toHaveStyle({
      textDecorationLine: "overline",
      textDecorationStyle: "solid",
    });
    expect(live.parentElement?.parentElement).toHaveStyle({ textDecorationLine: "line-through" });
    act(
      /** Expands into unformatted text, then commits the draft. @returns Nothing. */ () => {
        controller.SetInputSelection(0, 3);
        expect(dispatch.QueryState(".uno:Bold").mixed).toBe(true);
        expect(dispatch.QueryState(".uno:UnderlineDouble").mixed).toBe(true);
        expect(controller.Commit()).toBe(true);
      },
    );
    const snapshot = cellPresentation(doc, pos);
    expect(snapshot.text).toBe("abcdef");
    expect(snapshot.textRuns).toMatchObject([
      {
        start: 1,
        end: 3,
        weight: { 1: FontWeight.WEIGHT_BOLD, 2: FontWeight.WEIGHT_BOLD, 3: FontWeight.WEIGHT_BOLD },
        italic: { 1: FontItalic.ITALIC_NORMAL },
        underline: { line: FontLineStyle.LINESTYLE_NONE },
        overline: { line: FontLineStyle.LINESTYLE_SINGLE },
        strikeout: FontStrikeout.STRIKEOUT_SINGLE,
      },
    ]);
    const gridCell = screen.getByRole("gridcell", { name: /^A1(?:\s|$)/u });
    const decorated = within(gridCell).getByText("bc");
    expect(decorated).toHaveStyle({
      fontWeight: "700",
      fontStyle: "italic",
      textDecorationLine: "overline",
    });
    expect(decorated.parentElement).toHaveStyle({ textDecorationLine: "line-through" });
    expect(within(gridCell).getByText("def")).toHaveStyle({ textDecorationLine: "underline" });
  } finally {
    mounted.unmount();
    session.Close();
  }
});

it("promotes uniform emphasis to the cell with the original separate input and format undo actions", /** Keeps the original cell-level item transfer path and retains native undo values. @returns Nothing. */ () => {
  const session = createCalcSession();
  const { controller } = session;
  const doc = controller.shell.GetDocument();
  const pos = new ScAddress();
  const history = controller.shell.GetUndoManager();
  try {
    controller.EnterString("original");
    const oldCount = history.GetUndoActionCount();
    controller.StartInput(ScInputMode.SC_INPUT_TABLE, "replacement");
    controller.SetInputSelection(0, "replacement".length);
    expect(controller.SetCharacterFormat("bold")).toBe(true);
    expect(controller.SetUnderlineStyle(FontLineStyle.LINESTYLE_DOUBLE)).toBe(true);
    expect(controller.Commit()).toBe(true);
    expect(doc.GetCellType(pos)).toBe(CellType.CELLTYPE_STRING);
    expect(cellPresentation(doc, pos).text).toBe("replacement");
    expect(controller.GetCharacterState("bold")).toBe(true);
    expect(controller.GetUnderlineStyle()).toBe(FontLineStyle.LINESTYLE_DOUBLE);
    expect(history.GetUndoActionCount()).toBe(oldCount + 2);
    expect(controller.Undo()).toBe(true);
    expect(cellPresentation(doc, pos).text).toBe("replacement");
    expect(controller.GetCharacterState("bold")).toBe(false);
    expect(controller.GetUnderlineStyle()).toBe(FontLineStyle.LINESTYLE_NONE);
    expect(controller.Undo()).toBe(true);
    expect(cellPresentation(doc, pos).text).toBe("original");
    expect(controller.Redo()).toBe(true);
    expect(cellPresentation(doc, pos).text).toBe("replacement");
    expect(controller.Redo()).toBe(true);
    expect(controller.GetCharacterState("bold")).toBe(true);
    controller.StartInput(ScInputMode.SC_INPUT_TABLE);
    controller.SetCharacterFormat("italic");
    controller.ChangeInput("replacement!");
    expect(controller.Commit()).toBe(true);
    const result = cellPresentation(doc, pos).textRuns;
    assert(result);
    expect(
      result.find(
        /** Finds the typed suffix. @param run - Character portion. @returns Match. */ (run) =>
          run.start === "replacement".length,
      )?.italic?.[1],
    ).toBe(FontItalic.ITALIC_NORMAL);
  } finally {
    session.Close();
  }
});

it("ports the original B2, B6 and B8 character runs from testRichTextExportODS", /** Uses the upstream inputs and portions through the actual ODS package filter. @returns Completion. */ async () => {
  const session = createCalcSession();
  const source = session.controller.shell.GetDocument();
  const engine = source.GetEditEngine();
  const cases = [
    {
      row: 1,
      text: "Bold and Italic",
      spans: [
        [0, 4, new SvxWeightItem(FontWeight.WEIGHT_BOLD, EE.EE_CHAR_WEIGHT)],
        [9, 15, new SvxPostureItem(FontItalic.ITALIC_NORMAL, EE.EE_CHAR_ITALIC)],
      ] as const,
      boundaries: [
        [0, 4],
        [4, 9],
        [9, 15],
      ],
    },
    {
      row: 5,
      text: "Strike Me",
      spans: [
        [0, 6, new SvxCrossedOutItem(FontStrikeout.STRIKEOUT_SINGLE, EE.EE_CHAR_STRIKEOUT)],
      ] as const,
      boundaries: [
        [0, 6],
        [6, 9],
      ],
    },
    {
      row: 7,
      text: "Over and Under",
      spans: [
        [0, 4, new SvxOverlineItem(FontLineStyle.LINESTYLE_DOUBLE, EE.EE_CHAR_OVERLINE)],
        [9, 14, new SvxUnderlineItem(FontLineStyle.LINESTYLE_DOUBLE, EE.EE_CHAR_UNDERLINE)],
      ] as const,
      boundaries: [
        [0, 4],
        [4, 9],
        [9, 14],
      ],
    },
  ];
  let reopened: ScDocument | undefined;
  try {
    for (const sample of cases) {
      const content = unicode(sample.text);
      const items = new SfxItemSet(engine.GetEmptyItemSet());
      try {
        engine.SetTextCurrentDefaults(content);
        for (const [start, end, item] of sample.spans) {
          items.Put(item);
          engine.QuickSetAttribs(items, new ESelection(0, start, 0, end));
          items.ClearItem();
        }
        source.SetEditText(new ScAddress(1, sample.row), engine.CreateTextObject());
      } finally {
        items.Dispose();
        content.dispose();
      }
    }
    reopened = await readOdsDocument(await writeOdsDocument(source));
    for (const workbook of [source, reopened])
      for (const sample of cases) {
        const object = workbook.GetRefCellValue(new ScAddress(1, sample.row)).getEditText();
        assert(object);
        const content = object.GetText(0);
        try {
          expect(text(content)).toBe(sample.text);
        } finally {
          content.dispose();
        }
        const sections: Section[] = [];
        object.GetAllSections(sections);
        expect(
          sections.map(
            /** Reads actual source section bounds. @param section - Native text section. @returns Offsets. */ ({
              mnStart,
              mnEnd,
            }) => [mnStart, mnEnd],
          ),
        ).toEqual(sample.boundaries);
        for (const section of sections) {
          const item = sample.spans.find(
            /** Finds the expected item at this section. @param span - Source test span. @returns Bounds match. */ ([
              start,
              end,
            ]) => start === section.mnStart && end === section.mnEnd,
          )?.[2];
          expect(section.maAttributes).toHaveLength(item ? 1 : 0);
          if (item) expect(section.maAttributes[0]?.equals(item)).toBe(true);
        }
      }
  } finally {
    reopened?.Dispose();
    session.Close();
  }
});

it("ports testTdf124820 worksheet strikeout across XLSX save and reopen", /** Keeps the original fixture, cell address, slot and format assertion. @returns Completion. */ async () => {
  const bytes = new Uint8Array(
    readFileSync("../../vendor/libreoffice-reference/sc/qa/unit/uicalc/data/tdf124820.xlsx"),
  );
  const session = createCalcSession();
  const { controller, frame } = session;
  const title = "tdf124820.xlsx";
  let reopened: ScDocument | undefined;
  try {
    await controller.shell.Open(
      bytes,
      createDocument({ id: crypto.randomUUID(), suiteId: "calc", title }),
      {
        kind: "input",
        name: title,
        filterId: ScDocShell.XLSX_FILTER_NAME,
        mediaType: ScDocShell.XLSX_MEDIA_TYPE,
        source: { kind: "external", reference: bytes },
      },
    );
    controller.Select(1, 1);
    expect(frame.GetDispatcher().Execute(".uno:Strikeout")).toMatchObject({ value: true });
    reopened = await ExcelFilter.importDocument(await controller.shell.SerializeXlsx());
    expect(
      (
        reopened.GetPattern(new ScAddress(1, 1))?.GetItem(ATTR_FONT_CROSSEDOUT) as SvxCrossedOutItem
      ).GetStrikeout(),
    ).toBe(FontStrikeout.STRIKEOUT_SINGLE);
  } finally {
    reopened?.Dispose();
    session.Close();
  }
});
