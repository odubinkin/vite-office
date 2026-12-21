/** @fileoverview Literal native row counts, independent formats and top-border transfer without upstream execution. */
import { SwNumRule } from "../doc/number";
import { SwPaM, SwPosition } from "../crsr/pam";
import { Color } from "../../../../tools/inc/color";
import { nativeRowFormatForTest } from "../../../../test/table-row-test-helpers";
import { expect, it } from "vitest";
import { SwDoc } from "../doc/doc";
import { SwFormatFrameSize, SwFrameSize } from "../../../inc/fmtfsize";
import { SvxBoxItem } from "../../../../editeng/source/items/frmitems";
import { SvxBorderLine } from "../../../../editeng/source/items/borderline";
import { SwFormatAutoFormat } from "../txtnode/fmtatr2";
import { SvxColorItem } from "../../../../editeng/inc/colritem";
import { SfxItemSet } from "../../../../svl/source/items/itemset";
import {
  RES_BOX,
  RES_PARATR_LIST_AUTOFMT,
  RES_CHRATR_COLOR,
  WRITER_CHARACTER_WHICH_RANGES,
} from "../../../inc/hintids";
/** Requires a native owner. @param value - Optional owner. @returns Owner. */
function required<T>(value: T | undefined): T {
  if (value === undefined) throw new Error("Missing numeric row owner");
  return value;
}
/** Builds independent native rows. @param borders - Authored top/other borders. @returns Actual document and table. */
function fixture(borders: boolean) {
  const doc = new SwDoc(),
    table = doc.nodes.MakeTableNode("NumericRows"),
    widths = [
      [1000, 5000],
      [1000, 1000, 4000],
      [4000, 2000],
    ];
  table.AddColumnWidth(1000);
  table.AddColumnWidth(5000);
  for (const [row, authored] of widths.entries()) {
    const line = doc.nodes.AppendTableRow(table, authored.length);
    line.SetFormat(
      nativeRowFormatForTest({
        frameSize: new SwFormatFrameSize(SwFrameSize.Minimum, 0, 240 + row * 100),
        keepTogether: row === 1,
      }),
    );
    for (const [column, box] of line.GetTabBoxes().entries()) {
      const size = box.GetFrameSize(),
        item = new SvxBoxItem(RES_BOX);
      size.SetWidth(required(authored[column]));
      item.SetAllDistances(40 + row + column);
      if (borders)
        for (const edge of [0, 1, 2, 3])
          item.SetLine(new SvxBorderLine(new Color(0x102030 + row), 10 + edge), edge);
      box.SetFormat({ frameSize: size, ...(borders ? { box: item } : {}) });
      required(box.GetParagraphs()[0]).SetText("r" + row + "c" + column);
    }
  }
  return { doc, table, widths };
}
for (const behind of [false, true])
  for (const count of [1, 2])
    it(
      "native numeric rows transfer top behind=" + behind + " count=" + count,
      /** Checks native copy direction, all edge attributes and independent source geometry. @returns Nothing. */ () => {
        const f = fixture(true),
          originals = [...f.table.GetTabLines()],
          source = required(originals[behind ? 1 : 0]),
          originalFormats = source
            .GetTabBoxes()
            .map(
              /** Saves complete source attributes. @param box - Native box. @returns Format. */ (
                box,
              ) => box.GetFormat(),
            ),
          selection = [
            required(required(originals[0]).GetTabBoxes()[1]),
            required(required(originals[1]).GetTabBoxes()[0]),
          ],
          index = behind ? 2 : 0;
        expect(f.table.InsertRow(f.doc, selection, count, behind)).toBe(true);
        const inserted = f.table.GetTabLines().slice(index, index + count);
        expect(inserted).toHaveLength(count);
        expect(
          f.table
            .GetTabLines()
            .filter(
              /** Preserves original connected rows. @param line - Row. @returns Whether original. */ (
                line,
              ) => !inserted.includes(line),
            ),
        ).toEqual(originals);
        for (const [offset, line] of inserted.entries()) {
          expect(line.GetFormat()).toEqual(source.GetFormat());
          expect(
            line
              .GetTabBoxes()
              .map(
                /** Reads actual native widths. @param box - Cell. @returns Width. */ (box) =>
                  box.GetFrameSize().GetWidth(),
              ),
          ).toEqual(f.widths[behind ? 1 : 0]);
          for (const [column, box] of line.GetTabBoxes().entries()) {
            const format = required(originalFormats[column]),
              item = required(format.box).Clone();
            if (behind || offset > 0) item.SetLine(undefined, 0);
            expect(box.GetFormat()).toEqual({ ...format, box: item });
            expect(box).not.toBe(source.GetTabBoxes()[column]);
            expect(required(box.GetParagraphs()[0]).GetText()).toBe("");
            expect(required(box.GetParagraphs()[0]).GetTextFormatColl()).toBe(
              required(
                required(source.GetTabBoxes()[column]).GetParagraphs()[0],
              ).GetTextFormatColl(),
            );
            expect(box.GetStartNode().StartOfSectionNode()).toBe(f.table.GetTableNode());
          }
        }
        for (const [column, box] of source.GetTabBoxes().entries()) {
          const format = required(originalFormats[column]),
            item = required(format.box).Clone();
          if (!behind) item.SetLine(undefined, 0);
          expect(box.GetFormat()).toEqual({ ...format, box: item });
        }
        expect(f.doc.GetUndoManager().GetUndoActionCount()).toBe(0);
      },
    );
it("native numeric rows preserve absent top items", /** Checks source defaults remain omitted while complete independent frames copy. @returns Nothing. */ () => {
  const f = fixture(false),
    source = required(f.table.GetTabLines()[1]);
  const formats = source
    .GetTabBoxes()
    .map(
      /** Saves original default-free formats. @param box - Cell. @returns Attributes. */ (box) =>
        box.GetFormat(),
    );
  expect(f.doc.InsertRow([required(source.GetTabBoxes()[2])], 2, false)).toBe(true);
  for (const line of f.table.GetTabLines().slice(1, 3))
    expect(
      line
        .GetTabBoxes()
        .map(
          /** Reads actual copied attributes. @param box - Cell. @returns Format. */ (box) =>
            box.GetFormat(),
        ),
    ).toEqual(formats);
  expect(f.doc.GetUndoManager().GetUndoActionCount()).toBe(1);
});

it("copies paragraph marker formatting into a new row without changing the original text", /** Checks InsTableBox marker precedence in a cell with direct character color. @returns Nothing. */ () => {
  const { doc, table } = fixture(false);
  const row = required(table.GetTabLines().at(-1));
  const original = required(required(row.GetTabBoxes()[0]).GetParagraphs()[0]);
  const properties = new SfxItemSet(doc.GetAttrPool(), WRITER_CHARACTER_WHICH_RANGES);
  properties.Put(new SvxColorItem(new Color(0x004422), RES_CHRATR_COLOR));
  const marker = new SwFormatAutoFormat(RES_PARATR_LIST_AUTOFMT);
  try {
    marker.SetStyleHandle(properties);
    original.SetAttr(marker);
  } finally {
    marker.Dispose();
  }
  original.SetAttr(new SvxColorItem(new Color(0x993300), RES_CHRATR_COLOR));
  expect(doc.InsertRow(row.GetTabBoxes(), 1, true, true)).toBe(true);
  const fresh = required(table.GetTabLines().at(-1)?.GetTabBoxes()[0]?.GetParagraphs()[0]);
  expect(fresh.GetpSwAttrSet()?.GetItemIfSet(RES_CHRATR_COLOR, false)).toEqual(
    new SvxColorItem(new Color(0x004422), RES_CHRATR_COLOR),
  );
  expect(original.GetpSwAttrSet()?.GetItemIfSet(RES_CHRATR_COLOR, false)).toEqual(
    new SvxColorItem(new Color(0x993300), RES_CHRATR_COLOR),
  );
});

it.each([
  [0, true, [5, -4, -3, -2, -1]],
  [1, false, [5, -4, -3, -2, -1]],
  [1, true, [5, -4, -3, -2, -1]],
  [2, false, [5, -4, -3, -2, -1]],
  [0, false, [1, 1, 3, -2, -1]],
  [2, true, [3, -2, -1, 1, 1]],
] as const)(
  "inserts two rows at row %s behind=%s and maintains signed spans",
  /** Checks insertion within and outside a vertical merge. @param row - Source row. @param behind - Trailing edge. @param expected - Native signed span chain. @returns Nothing. */ (
    row,
    behind,
    expected,
  ) => {
    const doc = new SwDoc(),
      table = doc.nodes.MakeTableNode("Merged");
    table.AddColumnWidth(1500);
    table.AddColumnWidth(1500);
    for (const span of [3, -2, -1])
      required(doc.nodes.AppendTableRow(table, 2).GetTabBoxes()[0]).setRowSpan(span);
    const selected = required(table.GetTabLines()[row]?.GetTabBoxes()[1]);
    expect(doc.InsertRow([selected], 2, behind)).toBe(true);
    expect(table.GetTabLines().map((line) => line.GetTabBoxes()[0]?.getRowSpan())).toEqual(
      expected,
    );
    expect(table.GetTabLines().every((line) => line.GetTabBoxes()[1]?.getRowSpan() === 1)).toBe(
      true,
    );
  },
);

it("inserts below the last covered row for a selection made entirely of merged masters", /** Checks the special trailing line lookup in lcl_LineIndex. @returns Nothing. */ () => {
  const doc = new SwDoc(),
    table = doc.nodes.MakeTableNode("Merged");
  table.AddColumnWidth(1500);
  for (const span of [2, -1])
    required(doc.nodes.AppendTableRow(table, 1).GetTabBoxes()[0]).setRowSpan(span);
  const master = required(table.GetTabLines()[0]?.GetTabBoxes()[0]);
  expect(doc.InsertRow([master], 1, true)).toBe(true);
  expect(table.GetTabLines().map((line) => line.GetTabBoxes()[0]?.getRowSpan())).toEqual([
    2, -1, 1,
  ]);
});

it("does not number hidden copies of a merged cell's list paragraph", /** Replays tdf#123102 with a real numbering rule. @returns Nothing. */ () => {
  const doc = new SwDoc(),
    table = doc.nodes.MakeTableNode("Numbered");
  table.AddColumnWidth(1500);
  table.AddColumnWidth(1500);
  const source = doc.nodes.AppendTableRow(table, 2);
  const master = required(source.GetTabBoxes()[0]);
  master.setRowSpan(2);
  required(doc.nodes.AppendTableRow(table, 2).GetTabBoxes()[0]).setRowSpan(-1);
  const node = required(master.GetCellContent());
  const position = new SwPosition(node),
    range = new SwPaM(position);
  position.Dispose();
  try {
    doc.SetNumRule(range, new SwNumRule("Counted", "label-alignment"));
  } finally {
    range.Dispose();
  }
  expect(node.GetNumRule()).toBeDefined();
  expect(doc.InsertRow(source.GetTabBoxes(), 2, true)).toBe(true);
  for (const line of table.GetTabLines().slice(1, 3)) {
    const text = required(line.GetTabBoxes()[0]?.GetCellContent());
    expect(text.GetNumRule()).toBeUndefined();
  }
  expect(node.GetNumRule()).toBeDefined();
});
