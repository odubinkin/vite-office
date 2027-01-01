/** @fileoverview Verifies native table layout split and whole-master page movement through original row owners. */
import { SvxBoxItem } from "../../../../editeng/source/items/frmitems";
import { RelOrientation } from "../../../../offapi/com/sun/star/text/RelOrientation";
import { VertOrientation } from "../../../../offapi/com/sun/star/text/VertOrientation";
import { SfxItemSet } from "../../../../svl/inc/itemset";
import { RndStdIds } from "../../../../svx/inc/swframetypes";
import { SwFormatFrameSize, SwFrameSize } from "../../../inc/fmtfsize";
import { SwFormatVertOrient } from "../../../inc/fmtornt";
import { SwFormatFlySplit } from "../../../inc/formatflysplit";
import { RES_BOX } from "../../../inc/hintids";
import { SwLineNumberInfo } from "../../../inc/lineinfo";
import { aFrameFormatSetRange } from "../bastyp/init";
import { SwPosition } from "../crsr/pam";
import { SetFlyFrameAttr } from "../doc/docfly";
import { MakeFlySection } from "../doc/doclay";
import { expect, it } from "vitest";
import { SwDoc } from "../doc/doc";
import type { SwTableFormat } from "../table/swtable";
import { createDefaultWriterPageDescriptor } from "../../../../test/writer-page-descriptor";
import { createSwPageFrames, SwRootFrame, type SwPageFrame } from "./newfrm";
import { SwTabFrame } from "./tabfrm";
const page = {
  ...createDefaultWriterPageDescriptor("en-GB").GetValue(),
  width: 6000,
  leftMargin: 100,
  rightMargin: 100,
  height: 1000,
  topMargin: 100,
  bottomMargin: 100,
};
/** Creates actual table owners and measured row input. @param format - Authored attributes. @param heights - Device rows. @returns Canonical owners and input. */
function fixture(format: SwTableFormat = {}, heights: readonly number[] = [200, 200, 200]) {
  const doc = new SwDoc(),
    table = doc.nodes.MakeTableNode("Split", { headerRows: 0, ...format });
  doc.paragraphs[0]?.SetText("Before");
  table.AddColumnWidth(4000);
  for (const [r] of heights.entries())
    doc.nodes
      .AppendTableRow(table, 1)
      .GetTabBoxes()[0]
      ?.GetParagraphs()[0]
      ?.SetText("Row" + r);
  return {
    doc,
    table,
    input: { table, tableName: "Split", afterParagraphIndex: 0, rowHeights: heights },
  };
}
/** Reads independent physical row ranges. @param pages - Actual frames. @returns Literal row ranges. */
function ranges(pages: readonly SwPageFrame[]) {
  return pages.map(
    /** Reads one actual page. @param p - Page. @returns Row ranges. */ (p) =>
      p.tableFrames.map(
        /** Reads original rows. @param f - Table frame. @returns Inclusive original range. */ (
          f,
        ) => [f.firstRow, f.lastRow, f.repeatedHeaderRows ?? 0],
      ),
  );
}
/** Supplies one independent predecessor measurement. @param doc - Original text owner. @param height - Physical text height. @returns Body input. */
function before(doc: SwDoc, height = 400) {
  const body = doc.paragraphs[0];
  if (body === undefined) throw Error("Missing original fixture text");
  return [
    {
      node: body,
      id: "before",
      lines: [{ start: 0, end: 6, height }],
      style: "body-text" as const,
      upperSpacing: 0,
      lowerSpacing: 0,
      contextualSpacing: false,
    },
  ];
}
it.each([{}, { layoutSplit: true }])(
  "native allowed/default table split uses remaining page budget %j",
  /** Checks source true default. @param format - Existing item. @returns Nothing. */ (format) => {
    const f = fixture(format);
    expect(new SwTabFrame(f.table).IsLayoutSplitAllowed()).toBe(true);
    expect(ranges(createSwPageFrames(before(f.doc), page, undefined, [f.input]))).toEqual([
      [[0, 1, 0]],
      [[2, 2, 0]],
    ]);
  },
);
it("native disabled split moves the whole table without changing original graph or history", /** Checks full-master movement and inherited source ownership. @returns Nothing. */ () => {
  const f = fixture({ layoutSplit: false }),
    rows = [...f.table.GetTabLines()],
    nodes = f.doc.nodes.entries().length;
  const result = createSwPageFrames(before(f.doc), page, undefined, [f.input]);
  expect(ranges(result)).toEqual([[], [[0, 2, 0]]]);
  expect(result[0]?.textFrames[0]?.nodeId).toBe("before");
  expect(result[1]?.tableFrames[0]?.table).toBe(f.table);
  expect(f.table.GetFormat().layoutSplit).toBe(false);
  expect(f.table.GetTabLines()).toEqual(rows);
  expect(f.doc.nodes.entries()).toHaveLength(nodes);
  expect(f.doc.GetUndoManager().GetUndoActionCount()).toBe(0);
});
it("native disabled split respects exact fit and upper spacing separately from following spacing", /** Checks independent source frame budgets. @returns Nothing. */ () => {
  const f = fixture({ layoutSplit: false, marginBottom: 700 });
  expect(ranges(createSwPageFrames(before(f.doc, 200), page, undefined, [f.input]))).toEqual([
    [[0, 2, 0]],
  ]);
  f.table.SetFormat({ ...f.table.GetFormat(), marginTop: 100 });
  expect(ranges(createSwPageFrames(before(f.doc, 200), page, undefined, [f.input]))).toEqual([
    [],
    [[0, 2, 0]],
  ]);
  const frame = new SwTabFrame(f.table);
  expect(frame.IsLayoutSplitAllowed()).toBe(false);
  f.table.SetFormat({ ...f.table.GetFormat(), layoutSplit: true });
  expect(frame.IsLayoutSplitAllowed()).toBe(true);
});
it.each([false, true])(
  "native oversized no-predecessor escape stays finite occupied=%s",
  /** Checks no artificial blank pages or flag mutation. @param occupied - Existing body. @returns Nothing. */ (
    occupied,
  ) => {
    const f = fixture({ layoutSplit: false }, [500, 500, 500]);
    const result = createSwPageFrames(occupied ? before(f.doc) : [], page, undefined, [
      { ...f.input, afterParagraphIndex: occupied ? 0 : -1 },
    ]);
    expect(ranges(result)).toEqual(
      occupied
        ? [[], [[0, 0, 0]], [[1, 1, 0]], [[2, 2, 0]]]
        : [[[0, 0, 0]], [[1, 1, 0]], [[2, 2, 0]]],
    );
    expect(f.table.GetFormat().layoutSplit).toBe(false);
  },
);
it("native whole master uses the follow descriptor and preserves original headlines", /** Checks different physical page geometry and no false repeated copy. @returns Nothing. */ () => {
  const f = fixture({ layoutSplit: false, headerRows: 1, repeatHeaderRows: true }),
    short = { ...page, height: 600 },
    large = { ...page, name: "Large", height: 1200, width: 8000 };
  const result = createSwPageFrames(
    before(f.doc, 300),
    {
      initialName: short.name,
      descriptors: [
        { value: short, followName: "Large" },
        { value: large, followName: "Large" },
      ],
    },
    undefined,
    [f.input],
  );
  expect(ranges(result)).toEqual([[], [[0, 2, 0]]]);
  expect(result[1]?.tableFrames[0]?.printArea.width).toBe(7800);
  expect(f.table.GetRowsToRepeat()).toBe(1);
});
it("native empty table never creates a phantom follow page", /** Checks absent row owners. @returns Nothing. */ () => {
  const f = fixture({ layoutSplit: false, marginTop: 900 }, []);
  expect(ranges(createSwPageFrames(before(f.doc), page, undefined, [f.input]))).toEqual([[]]);
});

it("places continuation rows and repeated headlines of a split fly on their physical pages", /** Ports the represented three-page, enable and disable branches from flycnt.cxx. @returns Nothing. */ () => {
  const doc = new SwDoc();
  const anchor = doc.paragraphs[0];
  if (!anchor) throw Error("Missing native anchor.");
  anchor.SetText("After");
  const attributes = new SfxItemSet(doc.GetAttrPool(), aFrameFormatSetRange);
  const point = new SwPosition(anchor);
  const root = new SwRootFrame(
    /** Borrows the original Writer document. @returns Actual document. */ () => doc,
  );
  try {
    attributes.Put(new SwFormatFrameSize(SwFrameSize.Minimum, 3600, 0), true);
    attributes.Put(new SwFormatVertOrient(50, VertOrientation.NONE, RelOrientation.FRAME), true);
    attributes.Put(new SvxBoxItem(RES_BOX), true);
    const fly = MakeFlySection(doc, RndStdIds.FLY_AT_PARA, point, attributes);
    const start = fly.GetContent().GetContentIdx()?.GetNode();
    if (!start?.IsStartNode()) throw Error("Missing original fly section.");
    const seed = doc.GetNodes().at(start.GetIndex() + 1);
    const table = doc.GetNodes().MakeTableNodeBefore(seed, "Floating", {
      width: 3600,
      headerRows: 1,
      repeatHeaderRows: true,
    });
    table.AddColumnWidth(3600);
    for (let row = 0; row < 4; row++) doc.GetNodes().AppendTableRow(table, 1);
    doc.GetNodes().RemoveNode(seed.GetIndex(), 1, true);
    const before = [...doc.GetNodes().entries()];
    const info = new SwLineNumberInfo().QueryValue();
    /** Formats with literal original device line and row heights. @param headerHeight - Measured first row in twips. @returns Real root snapshot. */
    function layout(headerHeight = 200) {
      return root.Format(
        [{ id: "anchor", lines: [{ start: 0, end: 5, height: 100 }] }],
        { ...page, height: 1300 },
        undefined,
        info,
        0,
        [{ tableName: "Floating", rowHeights: [headerHeight, 430, 430, 430] }],
      );
    }
    expect(ranges(layout().pages)).toEqual([[]]);
    attributes.ClearItem();
    attributes.Put(new SwFormatFlySplit(true), true);
    expect(SetFlyFrameAttr(fly, attributes)).toBe(true);
    expect(ranges(layout(1200).pages)).toEqual([[[0, 0, 0]], [[1, 2, 0]], [[3, 3, 0]]]);
    expect(table.GetRowsToRepeat()).toBe(1);
    const placed = layout();
    expect(ranges(placed.pages)).toEqual([[[0, 1, 0]], [[2, 2, 1]], [[3, 3, 1]]]);
    const fragments = placed.pages.flatMap(
      /** Reads each physical occurrence. @param page - Root page. @returns Native table occurrences. */
      (page) => page.tableFrames,
    );
    expect(
      fragments.map(
        /** Reads the native top offset preserved only on the master. @param frame - Table occurrence. @returns Twip offset. */
        (frame) => frame.flyOffset,
      ),
    ).toEqual([50, 0, 0]);
    for (const fragment of fragments) {
      expect(fragment.fly).toBe(fly);
      expect(fragment.table).toBe(table);
      expect(fragment.nativeFrame).toBe(placed.tableFrames[0]);
      expect(fragment.printArea.width).toBe(3600);
    }
    const continuationCell = table.GetTabLines()[2]?.GetTabBoxes()[0]?.GetParagraphs()[0];
    const headlineCell = table.GetTabLines()[0]?.GetTabBoxes()[0]?.GetParagraphs()[0];
    if (!continuationCell || !headlineCell) throw Error("Missing native row paragraphs.");
    expect(root.FindPageIndexAt(continuationCell, 0)).toBe(1);
    expect(root.FindPageIndexAt(headlineCell, 0)).toBe(0);
    expect(layout()).toBe(placed);
    attributes.Put(new SwFormatFlySplit(false), true);
    expect(SetFlyFrameAttr(fly, attributes)).toBe(true);
    expect(ranges(layout().pages)).toEqual([[]]);
    expect(doc.GetNodes().entries()).toEqual(before);
    expect(start.GetNodes().GetSectionContent(start)).toEqual([table.GetTableNode()]);
  } finally {
    root.DestroyImpl();
    point.Dispose();
    attributes.Dispose();
    doc.Dispose();
  }
});
