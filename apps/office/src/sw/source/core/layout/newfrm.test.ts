/** @fileoverview Checks Writer-owned page frames and same-node follow text frames. */
import { SwFormatLineNumber } from "../../../inc/fmtline";
import { SwClient, SwIterator } from "../../../inc/calbck";

import { afterEach, describe, expect, it } from "vitest";

import { createDefaultWriterPageDescriptor } from "../../../../test/writer-page-descriptor";
import { createSwPageFrames, projectSwTextPrintBounds } from "./newfrm";
import { SwRootFrame } from "./newfrm";
import { UseOnPage } from "./pagedesc";
import { createWriterDocument } from "../doc/doc";
import { SwLineNumberInfo } from "../../../inc/lineinfo";
import { getSwTextFrameGap, makeSwTextFrame, type SwTextFrameInput } from "../text/txtfrm";
import { createSwTextFrameInputs } from "../text/txtfrm";
import { SvxULSpaceItem } from "../../../../editeng/source/items/frmitems";
import { SfxBoolItem } from "../../../../svl/source/items/cenumitm";
import { RES_KEEP, RES_UL_SPACE } from "../../../inc/hintids";

const standardPage = createDefaultWriterPageDescriptor("en-GB").GetValue();

import { SwDoc } from "../doc/doc";
import { SwFrame } from "./wsfrm";
let owner = new SwDoc();
afterEach(
  /** Releases actual fixture frame clients before the native source graph. @returns Nothing. */ () => {
    for (const node of owner.GetNodes().entries())
      writerClients0: for (const listener of new SwIterator(SwClient, node)) {
        if (listener instanceof SwFrame) SwFrame.DestroyFrame(listener);
        continue writerClients0;
      }
    owner.Dispose();
    owner = new SwDoc();
  },
);
/** Creates one measured text node. @param id - Node identity. @param count - Visual line count. @param height - Line height. @returns Text-frame input. */
function paragraph(id: string, count: number, height = 300): SwTextFrameInput {
  return {
    node: owner.GetNodes().MakeTextNode("x".repeat(count * 5)),
    id,
    lines: Array.from(
      { length: count },
      /** Creates one measured line. @param _unused - Array slot. @param index - Line index. @returns Visual line. */ (
        _unused,
        index,
      ) => ({
        start: index * 5,
        end: (index + 1) * 5,
        height,
      }),
    ),
    lowerSpacing: 0,
    style: "body-text",
    contextualSpacing: false,
    upperSpacing: 0,
  };
}

describe("Writer text and page frames", /** Groups Writer page-frame tests. @returns Nothing. */ () => {
  it("extends the anchor frame to the upper print bottom without adding visual lines", /** Checks that clearance consumes page space while the measured source lines stay unchanged. @returns Nothing. */ () => {
    const page = { ...standardPage, height: 1000, topMargin: 100, bottomMargin: 100 };
    const anchor = {
      ...paragraph("anchor", 1),
      anchorBounds: [
        { fragmentStart: 0, top: 10, bottom: 500 },
        { fragmentStart: 0, top: 30, bottom: 1000 },
      ],
    };
    const next = paragraph("next", 1);
    const pages = createSwPageFrames([anchor, next], page);
    expect(
      pages.map(
        /** Reads each physical page's master identities. @param page - Actual page. @returns Source nodes in order. */
        ({ textFrames }) =>
          textFrames.map(
            /** Reads the original text frame owner. @param frame - Formatted frame. @returns Source identity. */
            ({ nodeId }) => nodeId,
          ),
      ),
    ).toEqual([["anchor"], ["next"]]);
    const frame = pages[0]?.textFrames[0];
    expect(frame?.flyBottomSpacing).toBe(500);
    expect(frame?.GetDeviceTextLines()).toEqual(anchor.lines);
    expect(pages[1]?.textFrames[0]?.flyBottomSpacing).toBe(0);
  });

  it("revives only parity pages with a physical fly anchor using the preceding style's follow format", /** Checks native first-left selection and the positional fallback when a left format is unavailable. @returns Nothing. */ () => {
    const standard = { ...standardPage, name: "Standard" };
    const follow = { ...standard, name: "Continuation", leftMargin: 500 };
    const firstLeft = { ...follow, leftMargin: 900 };
    const firstRight = { ...follow, leftMargin: 1100 };
    const next = { ...standard, name: "Next" };
    const inputs = [
      paragraph("first", 1),
      { ...paragraph("second", 1), pageStyleName: "Next", pageNumber: 7 },
      { ...paragraph("third", 1), pageStyleName: "Next", pageNumber: 11 },
    ];
    /** Formats the exact body sequence with physical page two assigned to a fly. @param useOn - Available continuation sides. @returns Physical layout. */
    function layout(useOn: UseOnPage) {
      return createSwPageFrames(
        inputs,
        {
          initialName: standard.name,
          descriptors: [
            { value: standard, followName: follow.name },
            { value: follow, followName: follow.name, useOn, firstLeft, firstRight },
            { value: next, followName: next.name },
          ],
        },
        undefined,
        [],
        undefined,
        new Set([2]),
      );
    }
    const revived = layout(UseOnPage.All);
    expect(revived[1]).toMatchObject({
      number: 2,
      physicalNumber: 2,
      formatVariant: "firstLeft",
      descriptor: firstLeft,
      textFrames: [],
    });
    expect(revived[1]?.empty).toBeUndefined();
    expect(revived[2]).toMatchObject({ number: 7, physicalNumber: 3, descriptor: next });
    expect(revived[3]?.empty).toBe(true);
    expect(revived[4]).toMatchObject({ number: 11, physicalNumber: 5 });
    expect(layout(UseOnPage.Right)[1]).toMatchObject({
      formatVariant: "firstRight",
      descriptor: firstRight,
    });
  });

  it("places measured table rows in body order across pages", /** callback handles this value. @returns The result. */ () => {
    const document = createWriterDocument();
    const first = document.paragraphs[0];
    if (first === undefined) throw new Error("Writer has no initial paragraph");
    const table = document.nodes.MakeTableNode("Measured", { headerRows: 0 }, first);
    document.nodes.AppendTableRow(table, 1);
    document.nodes.AppendTableRow(table, 1);
    document.nodes.MakeTextNode("after");
    const layout = new SwRootFrame(
      /** callback handles this value. @returns The result. */ () => document,
    );
    const page = { ...standardPage, height: 1000, topMargin: 100, bottomMargin: 100 };
    const pages = layout.Format(
      [
        { id: "first", lines: [{ start: 0, end: 0, height: 300 }] },
        { id: "second", lines: [{ start: 0, end: 5, height: 300 }] },
      ],
      page,
      undefined,
      new SwLineNumberInfo().QueryValue(),
      0,
      [{ tableName: "Measured", rowHeights: [400, 400] }],
    ).pages;
    expect(pages).toHaveLength(2);
    expect(
      pages[0]?.textFrames.map(
        /** map handles this value. @param frame - Input 1. @returns The result. */ (frame) =>
          frame.nodeId,
      ),
    ).toEqual(["first"]);
    expect(
      pages[0]?.tableFrames.map(
        /** map handles this value. @param frame - Input 1. @returns The result. */ (frame) => [
          frame.firstRow,
          frame.lastRow,
        ],
      ),
    ).toEqual([[0, 0]]);
    expect(
      pages[1]?.tableFrames.map(
        /** map handles this value. @param frame - Input 1. @returns The result. */ (frame) => [
          frame.firstRow,
          frame.lastRow,
        ],
      ),
    ).toEqual([[1, 1]]);
    expect(
      pages[1]?.textFrames.map(
        /** map handles this value. @param frame - Input 1. @returns The result. */ (frame) =>
          frame.nodeId,
      ),
    ).toEqual(["second"]);
    const revised = layout.Format(
      [
        { id: "first", lines: [{ start: 0, end: 0, height: 300 }] },
        { id: "second", lines: [{ start: 0, end: 5, height: 300 }] },
      ],
      page,
      undefined,
      new SwLineNumberInfo().QueryValue(),
      0,
      [{ tableName: "Measured", rowHeights: [500, 400] }],
    ).pages;
    expect(revised).not.toBe(pages);
    expect(revised[0]?.tableFrames[0]?.firstRow).toBe(0);
  });
  it("honors paragraph keep-together, orphan control and page breaks", /** Checks pooled flow effects on physical page placement. @returns Nothing. */ () => {
    const page = { ...standardPage, height: 1000, topMargin: 100, bottomMargin: 100 };
    const kept = createSwPageFrames(
      [paragraph("first", 1), { ...paragraph("whole", 2), keepTogether: true }],
      page,
    );
    expect(
      kept.map(
        /** Lists page fragment IDs. @param frame - Physical page. @returns Paragraph IDs. */
        (frame) =>
          frame.textFrames.map(
            /** Reads a frame identity. @param part - Text frame. @returns Node ID. */
            (part) => part.nodeId,
          ),
      ),
    ).toEqual([["first"], ["whole"]]);
    const orphan = createSwPageFrames(
      [paragraph("first", 1), { ...paragraph("split", 3), orphans: 2, widows: 1 }],
      page,
    );
    expect(
      orphan.map(
        /** Lists page fragment IDs. @param frame - Physical page. @returns Paragraph IDs. */
        (frame) =>
          frame.textFrames.map(
            /** Reads a frame identity. @param part - Text frame. @returns Node ID. */
            (part) => part.nodeId,
          ),
      ),
    ).toEqual([["first"], ["split"], ["split"]]);
    const widow = createSwPageFrames(
      [{ ...paragraph("widow", 5, 180), orphans: 2, widows: 2 }],
      page,
    );
    expect(widow[0]?.textFrames[0]?.end).toBe(15);
    expect(widow[1]?.textFrames[0]?.start).toBe(15);
    const constrainedWidow = createSwPageFrames(
      [paragraph("first", 1), { ...paragraph("moved", 4, 200), orphans: 2, widows: 3 }],
      page,
    );
    expect(
      constrainedWidow[0]?.textFrames.map(
        /** Reads each text fragment ID. @param frame - Text fragment. @returns Node identity. */
        (frame) => frame.nodeId,
      ),
    ).toEqual(["first"]);
    expect(constrainedWidow[1]?.textFrames).toHaveLength(1);
    const breaks = createSwPageFrames(
      [
        paragraph("first", 1),
        { ...paragraph("second", 1), breakBefore: true, breakAfter: true },
        paragraph("third", 1),
      ],
      page,
    );
    expect(
      breaks.map(
        /** Lists page fragment IDs. @param frame - Physical page. @returns Paragraph IDs. */
        (frame) =>
          frame.textFrames.map(
            /** Reads a frame identity. @param part - Text frame. @returns Node ID. */
            (part) => part.nodeId,
          ),
      ),
    ).toEqual([["first"], ["second"], ["third"]]);
  });
  it("switches canonical page descriptors and restarts visible page numbers", /** Checks paragraph page-style references in core pagination. @returns Nothing. */ () => {
    const standard = {
      ...standardPage,
      name: "Standard",
      height: 1000,
      topMargin: 100,
      bottomMargin: 100,
    };
    const alternate = { ...standard, name: "Alternate" };
    const pages = createSwPageFrames(
      [
        paragraph("first", 1),
        { ...paragraph("second", 1), pageStyleName: "Alternate", pageNumber: 7, breakAfter: true },
        paragraph("third", 1),
      ],
      {
        initialName: "Standard",
        descriptors: [
          { value: standard, followName: "Standard" },
          { value: alternate, followName: "Alternate" },
        ],
      },
    );
    expect(
      pages.map(
        /** Reads a page's active descriptor and number. @param page - Physical page. @returns Style and number. */
        (page) => [page.descriptor.name, page.number],
      ),
    ).toEqual([
      ["Standard", 1],
      ["Standard", 2],
      ["Alternate", 7],
      ["Alternate", 8],
    ]);
    expect(pages[1]?.empty).toBe(true);
    expect(
      createSwPageFrames([{ ...paragraph("first", 1), pageNumber: 5 }], standard)[0]?.number,
    ).toBe(5);
    expect(
      createSwPageFrames([{ ...paragraph("first", 1), pageStyleName: "Alternate" }], {
        initialName: "Standard",
        descriptors: [
          { value: standard, followName: "Standard" },
          { value: alternate, followName: "Alternate" },
        ],
      })[0]?.descriptor.name,
    ).toBe("Alternate");
    expect(
      /** Resolves an unknown explicit page style. @returns Never. */ () =>
        createSwPageFrames([{ ...paragraph("first", 1), pageStyleName: "Missing" }], standard),
    ).toThrow("page style is missing");
  });
  it("projects inclusive physical print bounds for portrait, landscape, and custom paper", /** Verifies paper-size rounding independent of paragraph text. @returns Nothing. */ () => {
    const node = createWriterDocument().paragraphs[0];
    if (node === undefined) throw new Error("Writer document has no first paragraph");
    expect(projectSwTextPrintBounds(node, standardPage)).toEqual({ left: 0, right: 9637 });
    expect(
      projectSwTextPrintBounds(node, {
        ...standardPage,
        width: 16838,
        height: 11906,
        landscape: true,
      }),
    ).toEqual({ left: 0, right: 14569 });
    expect(projectSwTextPrintBounds(node, { ...standardPage, width: 12240 })).toEqual({
      left: 0,
      right: 9971,
    });
    expect(projectSwTextPrintBounds(node, { ...standardPage, width: 12000 })).toEqual({
      left: 0,
      right: 9731,
    });
  });
  it("moves a kept paragraph with the next paragraph", /** Handles Writer formatting state.  @returns Callback result. */ () => {
    const page = { ...standardPage, height: 1000, topMargin: 100, bottomMargin: 100 };
    const inputs = [
      paragraph("first", 1, 300),
      { ...paragraph("kept", 1, 300), keepWithNext: true },
      paragraph("next", 1, 300),
    ];
    expect(
      createSwPageFrames(inputs, page).map(
        /** Handles Writer formatting state. @param frame - Input value. @returns Callback result. */ (
          frame,
        ) =>
          frame.textFrames.map(
            /** Handles Writer formatting state. @param part - Input value. @returns Callback result. */ (
              part,
            ) => part.nodeId,
          ),
      ),
    ).toEqual([["first"], ["kept", "next"]]);
    expect(
      /** Attempts layout with a missing follow style. @returns Layout frames. */ () =>
        createSwPageFrames(inputs, {
          descriptors: [{ followName: "Missing", value: page }],
          initialName: page.name,
        }),
    ).toThrow("follow page descriptor is missing");
  });
  it("splits one long paragraph into master and follows without changing node identity", /** Verifies follow chains. @returns Nothing. */ () => {
    const page = { ...standardPage, height: 1100, topMargin: 100, bottomMargin: 100 };
    const frames = createSwPageFrames([paragraph("node", 8)], page);
    expect(
      frames.map(
        /** Projects one page's fragment ranges. @param frame - Page frame. @returns Source ranges. */ (
          frame,
        ) =>
          frame.textFrames.map(
            /** Projects one source range. @param part - Text fragment. @returns Start, end, and follow flag. */ (
              part,
            ) => [part.start, part.end, part.IsFollow()],
          ),
      ),
    ).toEqual([[[0, 15, false]], [[15, 30, true]], [[30, 40, true]]]);
    expect(
      frames.flatMap(
        /** Projects source-node IDs on a page. @param frame - Page frame. @returns Node identities. */ (
          frame,
        ) =>
          frame.textFrames.map(
            /** Reads one fragment node ID. @param part - Text fragment. @returns Node ID. */ (
              part,
            ) => part.nodeId,
          ),
      ),
    ).toEqual(["node", "node", "node"]);
  });

  it("honors adjacent spacing, page margins, and an oversized first line", /** Verifies available page height. @returns Nothing. */ () => {
    const page = { ...standardPage, height: 800, topMargin: 100, bottomMargin: 100 };
    const first = { ...paragraph("first", 1, 400), lowerSpacing: 100 };
    const second = { ...paragraph("second", 1, 400), upperSpacing: 50 };
    expect(
      createSwPageFrames([first, second], page).map(
        /** Projects paragraph IDs per page. @param frame - Page frame. @returns Node IDs. */ (
          frame,
        ) =>
          frame.textFrames.map(
            /** Reads one fragment's source ID. @param part - Text fragment. @returns Node ID. */ (
              part,
            ) => part.nodeId,
          ),
      ),
    ).toEqual([["first"], ["second"]]);
    expect(createSwPageFrames([paragraph("large", 1, 700)], page)[0]?.textFrames).toHaveLength(1);
    expect(createSwPageFrames([], page)).toEqual([
      { descriptor: page, number: 1, physicalNumber: 1, textFrames: [], tableFrames: [] },
    ]);
  });

  it("applies descriptor follow links to subsequent page frames", /** Verifies page-dependent descriptor application. @returns Nothing. */ () => {
    const standard = {
      ...standardPage,
      bottomMargin: 100,
      height: 800,
      topMargin: 100,
    };
    const first = {
      ...standard,
      height: 600,
      name: "First Page",
    };
    const frames = createSwPageFrames([paragraph("node", 3, 500)], {
      descriptors: [
        { followName: "First Page", value: standard },
        { followName: "Standard", value: first },
      ],
      initialName: "Standard",
    });
    expect(
      frames.map(
        /** Runs the focused test callback. @param frame - Input for this operation. @returns Operation result. */ (
          frame,
        ) => frame.descriptor.name,
      ),
    ).toEqual(["Standard", "First Page", "Standard"]);
  });

  it("rejects missing initial and follow page styles", /** Checks malformed ODT page-style graphs. @returns Nothing. */ () => {
    const page = { ...standardPage, height: 800, topMargin: 100, bottomMargin: 100 };
    expect(
      /** Runs the focused test callback. @returns Operation result. */ () =>
        createSwPageFrames([], { descriptors: [], initialName: "Standard" }),
    ).toThrow("requires a page descriptor");
    expect(
      /** Runs the focused test callback. @returns Operation result. */ () =>
        createSwPageFrames([], {
          descriptors: [{ followName: "Standard", value: page }],
          initialName: "Missing",
        }),
    ).toThrow("initial page descriptor is missing");
    const broken = {
      descriptors: [{ followName: "Missing", value: page }],
      initialName: "Standard",
    };
    expect(
      /** Runs the focused test callback. @returns Operation result. */ () =>
        createSwPageFrames([paragraph("a", 1, 400), paragraph("b", 1, 400)], broken),
    ).toThrow("follow page descriptor is missing");
    expect(
      /** Runs the focused test callback. @returns Operation result. */ () =>
        createSwPageFrames([paragraph("long", 3, 400)], broken),
    ).toThrow("follow page descriptor is missing");
  });

  it("suppresses matching contextual spacing and rejects invalid line ranges", /** Verifies upstream spacing rule and range guard. @returns Nothing. */ () => {
    const first = { ...paragraph("a", 1), contextualSpacing: true, lowerSpacing: 200 };
    const second = { ...paragraph("b", 1), contextualSpacing: true, upperSpacing: 100 };
    expect(getSwTextFrameGap(first, second)).toBe(0);
    expect(getSwTextFrameGap(undefined, second)).toBe(100);
    expect(getSwTextFrameGap({ ...first, contextualSpacing: false }, second)).toBe(300);
    expect(getSwTextFrameGap(first, { ...second, contextualSpacing: false })).toBe(300);
    expect(
      getSwTextFrameGap({ ...first, contextualSpacing: false }, second, {
        paraSpaceMax: false,
        paraSpaceMaxAtPages: true,
      }),
    ).toBe(200);
    expect(
      getSwTextFrameGap(
        first,
        { ...second, contextualSpacing: false },
        {
          paraSpaceMax: false,
          paraSpaceMaxAtPages: true,
        },
      ),
    ).toBe(100);
    expect(getSwTextFrameGap(first, { ...second, style: "heading" })).toBe(300);
    expect(
      getSwTextFrameGap(
        first,
        { ...second, style: "heading" },
        {
          paraSpaceMax: false,
          paraSpaceMaxAtPages: true,
        },
      ),
    ).toBe(200);
    expect(
      /** Attempts an invalid line range. @returns Never. */ () => makeSwTextFrame(first, 1, 0, 0),
    ).toThrow(/non-empty/);
  });
});

describe("persistent Writer layout root", /** Checks core layout identity over device measurements. @returns Nothing. */ () => {
  it("reads spacing and flow flags from canonical pooled items", /** Verifies node ownership over device-only lines. @returns Nothing. */ () => {
    const document = createWriterDocument();
    const first = document.paragraphs[0];
    if (first === undefined) throw new Error("Writer document has no first paragraph");
    const second = document.GetNodes().MakeTextNode();
    first.SetAttr(new SvxULSpaceItem(120, 60, RES_UL_SPACE, true));
    second.SetAttr(new SvxULSpaceItem(240, 80, RES_UL_SPACE));
    second.SetAttr(new SfxBoolItem(RES_KEEP, true));
    second.SetAttr(new SwFormatLineNumber(false));
    const measurements = [paragraph("first", 1), paragraph("second", 1)];
    expect(createSwTextFrameInputs(document, measurements)).toMatchObject([
      { id: "first", upperSpacing: 120, lowerSpacing: 60, contextualSpacing: true },
      {
        id: "second",
        upperSpacing: 240,
        lowerSpacing: 80,
        keepWithNext: true,
        countLineNumbers: false,
      },
    ]);
    const firstMeasurement = measurements[0];
    if (firstMeasurement === undefined) throw new Error("Missing first line measurement");
    expect(
      /** Rejects measurements for a different document revision. @returns Layout inputs. */ () =>
        createSwTextFrameInputs(document, [firstMeasurement]),
    ).toThrow("measurements must match");
  });
  it("keeps unchanged frame identities and invalidates only changed measurements", /** Exercises core frame reconciliation and document invalidation. @returns Nothing. */ () => {
    const document = createWriterDocument();
    document.GetNodes().MakeTextNode();
    const root = new SwRootFrame(
      /** Resolves the test document. @returns Canonical document. */ () => document,
    );
    const info = new SwLineNumberInfo();
    info.SetPaintLineNumbers(true);
    info.SetCountBy(1);
    const inputs = [paragraph("first", 1), paragraph("second", 1)];
    const first = root.Format(inputs, standardPage, undefined, info.QueryValue());
    expect(Object.isFrozen(first)).toBe(true);
    expect(Object.isFrozen(first.pages[0])).toBe(true);
    expect(Object.isFrozen(first.lineNumbers[0]?.[0]?.[0])).toBe(true);
    expect(first.lineNumbers[0]).toEqual([
      [{ number: 1, topTwips: 0 }],
      [{ number: 2, topTwips: 0 }],
    ]);
    expect(
      root.Format(
        inputs.map(
          /** Copies one measured input. @param input - Existing input. @returns Equivalent input. */ (
            input,
          ) => ({ ...input }),
        ),
        standardPage,
        undefined,
        info.QueryValue(),
      ),
    ).toBe(first);
    root.Invalidate();
    const invalidated = root.Format(inputs, standardPage, undefined, info.QueryValue());
    expect(invalidated.revision).toBe(first.revision + 1);
    expect(invalidated.pages[0]).toBe(first.pages[0]);

    const changed = root.Format(
      [paragraph("first", 1, 450), paragraph("second", 1)],
      standardPage,
      undefined,
      info.QueryValue(),
    );
    expect(changed.pages[0]?.textFrames[0]).not.toBe(first.pages[0]?.textFrames[0]);
    expect(changed.pages[0]?.textFrames[1]).toBe(first.pages[0]?.textFrames[1]);
    expect(changed.pages[0]).not.toBe(first.pages[0]);
    const resized = root.Format(
      inputs,
      { ...standardPage, width: standardPage.width - 720 },
      undefined,
      info.QueryValue(),
    );
    expect(resized.pages[0]?.textFrames[1]).not.toBe(changed.pages[0]?.textFrames[1]);

    info.SetPaintLineNumbers(false);
    const hidden = root.Format(inputs, standardPage, undefined, info.QueryValue());
    expect(hidden.lineNumbers).toEqual([[[], []]]);
    expect(hidden.revision).toBe(resized.revision + 1);
  });

  it("uses browser-measured width and font changes for page breaks and follow numbering", /** Compares measured line counts and heights across page descriptors. @returns Nothing. */ () => {
    const document = createWriterDocument();
    const root = new SwRootFrame(
      /** Resolves the test document. @returns Canonical document. */ () => document,
    );
    const info = new SwLineNumberInfo();
    info.SetPaintLineNumbers(true);
    const narrowPage = { ...standardPage, height: 1100, topMargin: 100, bottomMargin: 100 };
    const wideMeasure = [paragraph("node", 8, 300)];
    const wide = root.Format(wideMeasure, narrowPage, undefined, info.QueryValue());
    expect(
      wide.pages.map(
        /** Reads follow status. @param page - Physical page. @returns First frame follow status. */ (
          page,
        ) => page.textFrames[0]?.IsFollow(),
      ),
    ).toEqual([false, true, true]);
    expect(wide.lineNumbers[1]?.[0]).toEqual([{ number: 5, topTwips: 300 }]);
    const narrowMeasure = [paragraph("node", 10, 300)];
    const narrow = root.Format(narrowMeasure, narrowPage, undefined, info.QueryValue());
    expect(narrow.pages).toHaveLength(4);
    const largerFont = root.Format(
      [paragraph("node", 10, 450)],
      narrowPage,
      undefined,
      info.QueryValue(),
    );
    expect(largerFont.pages).toHaveLength(5);
    const smallerPage = root.Format(
      [paragraph("node", 10, 450)],
      { ...narrowPage, height: 900 },
      undefined,
      info.QueryValue(),
    );
    expect(smallerPage.pages).toHaveLength(10);
  });

  it("reflows affected successors while retaining unchanged positioned frames", /** Checks targeted geometry propagation. @returns Nothing. */ () => {
    const document = createWriterDocument();
    document.GetNodes().MakeTextNode();
    const root = new SwRootFrame(
      /** Resolves the current document. @returns Canonical document. */ () => document,
    );
    const info = new SwLineNumberInfo().QueryValue();
    const shortPage = { ...standardPage, height: 1000, topMargin: 100, bottomMargin: 100 };
    const initial = root.Format(
      [paragraph("first", 1, 300), paragraph("second", 1, 300)],
      shortPage,
      undefined,
      info,
      1,
    );
    expect(initial.pages).toHaveLength(1);
    expect(
      root.Format(
        [paragraph("first", 1, 300), paragraph("second", 1, 300)],
        { ...shortPage },
        undefined,
        { ...info },
        1,
      ),
    ).toBe(initial);
    const changed = root.Format(
      [paragraph("first", 1, 700), paragraph("second", 1, 300)],
      shortPage,
      undefined,
      info,
      2,
    );
    expect(changed.pages).toHaveLength(2);
    expect(changed.pages[0]?.textFrames[0]).not.toBe(initial.pages[0]?.textFrames[0]);
    expect(changed.pages[1]?.textFrames[0]).not.toBe(initial.pages[0]?.textFrames[1]);
    const settled = root.Format(
      [paragraph("first", 1, 700), paragraph("second", 1, 300)],
      shortPage,
      undefined,
      info,
      3,
    );
    expect(settled.pages[0]?.textFrames[0]).toBe(changed.pages[0]?.textFrames[0]);
    expect(settled.pages[1]?.textFrames[0]).toBe(changed.pages[1]?.textFrames[0]);
    const second = document.paragraphs[1];
    if (second === undefined) throw new Error("Missing second layout paragraph");
    root.Invalidate(second.GetIndex());
    const hinted = root.Format(
      [paragraph("first", 1, 700), paragraph("second", 1, 300)],
      shortPage,
      undefined,
      info,
      3,
    );
    expect(hinted.pages[0]?.textFrames[0]).toBe(settled.pages[0]?.textFrames[0]);
    root.Invalidate(Number.MAX_SAFE_INTEGER);
    expect(
      root.Format(
        [paragraph("first", 1, 700), paragraph("second", 1, 300)],
        shortPage,
        undefined,
        info,
        3,
      ).revision,
    ).toBe(hinted.revision + 1);
    const graph = {
      descriptors: [{ followName: shortPage.name, value: shortPage }],
      initialName: shortPage.name,
    };
    const graphLayout = root.Format(
      [paragraph("first", 1, 700), paragraph("second", 1, 300)],
      graph,
      undefined,
      info,
      3,
    );
    expect(graphLayout.pages).toHaveLength(2);
    expect(
      root.Format(
        [paragraph("first", 1, 700), paragraph("second", 1, 300)],
        shortPage,
        undefined,
        info,
        3,
      ).pages,
    ).toHaveLength(2);
  });
});
