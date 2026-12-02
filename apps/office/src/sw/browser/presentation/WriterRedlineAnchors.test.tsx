/** @fileoverview Verifies original Writer fly anchors against the mounted hidden-redline layout. */
import { readFileSync } from "node:fs";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { SfxItemSet } from "../../../svl/source/items/itemset";
import { RedlineType } from "../../../svx/inc/ctredlin";
import { RndStdIds } from "../../../svx/inc/swframetypes";
import { DateTime } from "../../../tools/source/datetime/datetime";
import { SwFormatHeader } from "../../inc/fmthdft";
import { SwFormatAnchor } from "../../inc/fmtanchr";
import { aFrameFormatSetRange } from "../../source/core/bastyp/init";
import { SwPosition } from "../../source/core/crsr/pam";
import { MakeFlySection } from "../../source/core/doc/doclay";
import { SwRangeRedline, SwRedlineData } from "../../source/core/doc/docredln";
import { CollectTextFlyFrames, CollectTextLayoutFlyFrames } from "../../source/core/layout/flycnt";
import { GetLayoutFlyAnchor } from "../../source/core/layout/frmtool";
import type { SwTextNode } from "../../source/core/txtnode/ndtxt";
import { readOdtDocument } from "../../source/filter/xml/swxml";
import { writeOdtDocument } from "../../source/filter/xml/wrtxml";
import { importWriterXml } from "../../source/filter/xml/xmlimp";
import { WRITER_COMMAND_IDS } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { SEARCH_OPTIONS_KEY } from "../storage/writer-search-options-store";
import { WriterWorkbench } from "./writer-view";

const fixtures = "../../vendor/libreoffice-reference/sw/qa/extras/uiwriter/data";
const frameSelector = "[data-writer-fly-frame], [data-writer-graphic-fly]";
const show = WRITER_COMMAND_IDS.showTrackedChanges;

it.each([
  ["redlineFrame.fodt", true],
  ["redlineFrame_at_char_start_outside.fodt", true],
  ["redlineFrame_at_char_start_inside.fodt", true],
  ["redline_fly_duplication_at_para_start_outside.fodt", true],
  ["redline_fly_duplication_at_para_end_inside.fodt", false],
  ["redline_fly_at_para_one_paragraph.odt", true],
  ["redline_fly_duplication_at_para_2nd_paragraph.fodt", false],
] as const)(
  "keeps exactly one native frame while toggling tracked changes in %s",
  /** Ports the UNO shape count and checks browser paint for the pinned AppendObjs anchor rules. @param filename - LibreOffice fixture. @param visible - Whether the anchor survives the hidden deletion. @returns Completion. */
  async (filename, visible) => {
    const metadata = { title: filename };
    const { document } = filename.endsWith(".odt")
      ? await readOdtDocument(new Uint8Array(readFileSync(`${fixtures}/${filename}`)), metadata)
      : importWriterXml(
          undefined,
          readFileSync(`${fixtures}/${filename}`, "utf8").replaceAll(
            "office:document",
            "office:document-content",
          ),
          metadata,
        );
    const session = createWriterDocumentSession();
    session.docShell.ReplaceDocument(document, session.docShell.GetDocumentState(), {
      kind: "untitled",
      name: filename,
    });
    const access = document.GetIDocumentRedlineAccess();
    assert(access.GetRedlineTable().entries().length > 0);
    session.view.GetLayout().SetHideRedlines(false);
    const workbench = render(<WriterWorkbench isActive view={session.view} />);
    try {
      const formats = [...document.GetSpzFrameFormats()];
      expect(formats).toHaveLength(1);
      const [format] = formats;
      assert(format);
      const anchor = format.GetAnchor().GetAnchorNode();
      expect(anchor?.GetTextNode()).not.toBeNull();
      expect(document.paragraphs).toContain(anchor);
      expect(
        access
          .GetRedlineTable()
          .entries()
          .every(
            /** Checks that imported text owners were restored from the ODF deletion sections. @param redline - Original tracked change. @returns Whether its model range is live. */
            (redline) => redline.HasMark() && redline.GetContentStart() === undefined,
          ),
      ).toBe(true);
      expect(workbench.container.querySelectorAll(frameSelector)).toHaveLength(1);
      for (const hide of [true, false]) {
        act(
          /** Executes the native visibility command normally routed from Edit. @returns Nothing. */ () => {
            expect(session.view.Execute(show).status).toBe("executed");
          },
        );
        expect(access.IsHideRedlines()).toBe(hide);
        expect([...document.GetSpzFrameFormats()]).toEqual(formats);
        expect(workbench.container.querySelectorAll(frameSelector)).toHaveLength(
          hide && !visible ? 0 : 1,
        );
        expect(format.GetAnchor().GetAnchorNode()).toBe(anchor);
      }
    } finally {
      workbench.unmount();
      session.Close();
    }
  },
);

/** Creates a floating Writer text frame on the original model paragraph. @param node - Native anchor owner. @param offset - Character anchor offset. @param text - Text of the frame. @param type - Native anchor mode. @returns Connected frame. */
function createFly(node: SwTextNode, offset: number, text: string, type: RndStdIds) {
  const document = node.GetDoc();
  const position = new SwPosition(node, offset);
  const anchor = new SwFormatAnchor(type);
  const items = new SfxItemSet(document.GetAttrPool(), aFrameFormatSetRange);
  try {
    anchor.SetAnchor(position);
    items.Put(anchor);
    const format = MakeFlySection(document, type, position, items);
    const section = format.GetContent().GetContentIdx()?.GetNode();
    assert(section);
    const paragraph = document.nodes.at(section.GetIndex() + 1).GetTextNode();
    assert(paragraph);
    paragraph.SetText(text);
    return format;
  } finally {
    items.Dispose();
    anchor.Dispose();
    position.Dispose();
  }
}

/** Adds a real registered deletion spanning the original paragraph owners. @param first - Start paragraph. @param startOffset - Start character. @param last - End paragraph. @param endOffset - End character. @returns Nothing. */
function trackDeletion(
  first: SwTextNode,
  startOffset: number,
  last: SwTextNode,
  endOffset: number,
): void {
  const document = first.GetDoc();
  const start = new SwPosition(first, startOffset);
  const end = new SwPosition(last, endOffset);
  document
    .GetIDocumentRedlineAccess()
    .GetRedlineTable()
    .Insert(
      new SwRangeRedline(
        new SwRedlineData(RedlineType.Delete, 0, new DateTime(DateTime.EMPTY), 0, ""),
        end,
        start,
      ),
    );
  start.Dispose();
  end.Dispose();
}

it("moves surviving frames onto the merged text occurrence and excludes deleted anchors from Find All", /** Exercises both anchor kinds, native offsets, model preservation and visibility transitions. @returns Nothing. */ () => {
  localStorage.removeItem(SEARCH_OPTIONS_KEY);
  const session = createWriterDocumentSession();
  const document = session.docShell.GetDoc();
  const [first] = document.paragraphs;
  assert(first);
  first.SetText("abc removed");
  const middle = document.nodes.MakeTextNode("entirely removed");
  const last = document.nodes.MakeTextNode("removed xyz");
  const gone = createFly(first, 6, "needle deleted", RndStdIds.FLY_AT_CHAR);
  const removed = createFly(middle, 0, "needle removed", RndStdIds.FLY_AT_PARA);
  const suffix = createFly(last, 9, "needle suffix", RndStdIds.FLY_AT_CHAR);
  const paragraph = createFly(last, 0, "needle paragraph", RndStdIds.FLY_AT_PARA);
  trackDeletion(first, 3, last, 8);
  session.view.GetLayout().SetHideRedlines(true);

  const workbench = render(<WriterWorkbench isActive view={session.view} />);
  try {
    expect(GetLayoutFlyAnchor(suffix.GetAnchor())).toEqual({ node: first, offset: 4 });
    expect(GetLayoutFlyAnchor(gone.GetAnchor())).toBeUndefined();
    expect(GetLayoutFlyAnchor(removed.GetAnchor())).toBeUndefined();
    expect(
      CollectTextLayoutFlyFrames(document)
        .get(first)
        ?.map(
          /** Reads the retained format object. @param entry - Frame binding. @returns Native format. */
          (entry) => entry.format,
        ),
    ).toEqual([suffix, paragraph]);
    expect(
      CollectTextFlyFrames(document)
        .get(last)
        ?.map(
          /** Reads the retained format object. @param entry - Frame binding. @returns Native format. */
          (entry) => entry.format,
        ),
    ).toEqual([suffix, paragraph]);
    expect(workbench.container.querySelectorAll(frameSelector)).toHaveLength(2);
    fireEvent.keyDown(window, { key: "f", ctrlKey: true });
    const toolbar = within(screen.getByRole("toolbar", { name: "Find" }));
    fireEvent.change(toolbar.getByRole("combobox", { name: "Find" }), {
      target: { value: "needle" },
    });
    fireEvent.click(toolbar.getByRole("button", { name: "Find All" }));
    expect(toolbar.getByRole("status")).toHaveTextContent("2 results");

    act(
      /** Shows all the original floating formats and paragraphs. @returns Nothing. */ () => {
        expect(session.view.Execute(show).status).toBe("executed");
      },
    );
    expect(workbench.container.querySelectorAll(frameSelector)).toHaveLength(4);
    expect(suffix.GetAnchor().GetAnchorNode()).toBe(last);
    expect(suffix.GetAnchor().GetAnchorContentOffset()).toBe(9);
    fireEvent.click(toolbar.getByRole("button", { name: "Find All" }));
    expect(toolbar.getByRole("status")).toHaveTextContent("4 results");
  } finally {
    workbench.unmount();
    session.Close();
  }
});

it("places a surviving text frame in its original page story", /** Checks story rendering when the format is anchored to the merged suffix. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const document = session.docShell.GetDoc();
  const master = document.GetPageDesc().GetMaster();
  master.SetFormatAttr(new SwFormatHeader(true));
  const start = master.GetHeader().GetHeaderFormat()?.GetContent().GetContentIdx()?.GetNode();
  assert(start);
  const first = document.nodes.at(start.GetIndex() + 1).GetTextNode();
  assert(first);
  first.SetText("head omitted");
  const last = document.nodes.MakeTextNode(first.EndOfSectionNode(), first.GetTextFormatColl());
  last.SetText("omitted tail");
  const fly = createFly(last, 9, "header frame", RndStdIds.FLY_AT_CHAR);
  trackDeletion(first, 4, last, 8);
  session.view.GetLayout().SetHideRedlines(true);
  const workbench = render(<WriterWorkbench isActive view={session.view} />);
  try {
    const header = workbench.container.querySelector('[data-writer-page-story="header"]');
    expect(header).toHaveTextContent("headtail");
    expect(header?.querySelector(frameSelector)).toHaveTextContent("header frame");
    expect(fly.GetAnchor().GetAnchorNode()).toBe(last);
    expect(fly.GetAnchor().GetAnchorContentOffset()).toBe(9);
  } finally {
    workbench.unmount();
    session.Close();
  }
});

it("preserves the model anchor and deleted text when saving the imported multi-paragraph deletion", /** Reopens the normal ODT output from the upstream at-character fixture. @returns Completion. */ async () => {
  const metadata = { title: "Tracked frame round trip" };
  const xml = readFileSync(`${fixtures}/redlineFrame_at_char_start_inside.fodt`, "utf8").replaceAll(
    "office:document",
    "office:document-content",
  );
  const { document } = importWriterXml(undefined, xml, metadata);
  try {
    const reopened = await readOdtDocument(await writeOdtDocument(document, metadata), metadata);
    try {
      const [original] = document.GetSpzFrameFormats();
      const [format] = reopened.document.GetSpzFrameFormats();
      assert(original && format);
      const originalAnchor = original.GetAnchor();
      const anchor = format.GetAnchor();
      expect(anchor.GetAnchorId()).toBe(originalAnchor.GetAnchorId());
      expect(anchor.GetAnchorContentOffset()).toBe(originalAnchor.GetAnchorContentOffset());
      expect(anchor.GetAnchorNode()?.GetTextNode()?.GetText()).toBe(
        originalAnchor.GetAnchorNode()?.GetTextNode()?.GetText(),
      );
      expect(
        reopened.document.paragraphs.map(
          /** Reads normal document text after reopening. @param node - Native paragraph. @returns Paragraph text. */
          (node) => node.GetText(),
        ),
      ).toEqual(["foo", "Removed text"]);
      const [deletion] = reopened.document.GetIDocumentRedlineAccess().GetRedlineTable().entries();
      expect(deletion?.GetRedlineData().GetType()).toBe(RedlineType.Delete);
      expect(deletion?.HasMark()).toBe(true);
    } finally {
      reopened.document.Dispose();
    }
  } finally {
    document.Dispose();
  }
});
