/** @fileoverview Verifies Writer view search through native page and frame anchor ownership. */
import { assert, expect, it } from "vitest";
import { SvxProtectItem } from "../../../../editeng/source/items/frmitems";
import { createDocument } from "../../../../sfx2/source/doc/objsh";
import { SvxSearchCmd } from "../../../../svl/inc/srchitem";
import { SfxItemSet } from "../../../../svl/source/items/itemset";
import { RndStdIds as Anchor } from "../../../../svx/inc/swframetypes";
import { SwFormatAnchor } from "../../../inc/fmtanchr";
import { RES_PROTECT } from "../../../inc/hintids";
import { SwStartNodeType } from "../../../inc/ndtyp";
import { aFrameFormatSetRange } from "../../core/bastyp/init";
import { SwPosition } from "../../core/crsr/pam";
import { createWriterDocument } from "../../core/doc/doc";
import { MakeFlySection } from "../../core/doc/doclay";
import type { SwNode } from "../../core/docnode/node";
import { SwDocShell } from "../app/docsh";
import { SwView } from "./view";

/** Creates one original frame with an individual native anchor and a text section. @param owner - Anchor paragraph or parent section. @param type - Actual anchor category. @param text - Section text. @returns Connected original owners. */
function makeFly(owner: SwNode, type: Anchor, text: string) {
  const doc = owner.GetDoc();
  const position = new SwPosition(owner);
  const set = new SfxItemSet(doc.GetAttrPool(), aFrameFormatSetRange);
  const anchor = new SwFormatAnchor(type);
  try {
    anchor.SetAnchor(position);
    set.Put(anchor);
    const fly = MakeFlySection(doc, type, position, set);
    const section = fly.GetContent().GetContentIdx()?.GetNode();
    assert(section?.IsStartNode());
    const paragraph = doc
      .GetNodes()
      .at(section.GetIndex() + 1)
      .GetTextNode();
    assert(paragraph);
    paragraph.SetText(text);
    return { fly, section, paragraph };
  } finally {
    position.Dispose();
    anchor.Dispose();
    set.Dispose();
  }
}

/** Opens the original Writer search owner without a platform regex override. @returns Native model and view. */
function createSearchView() {
  const doc = createWriterDocument();
  const view = new SwView(
    new SwDocShell(doc, createDocument({ id: "fly-search", suiteId: "writer", title: "Search" })),
  );
  return { doc, view, shell: view.GetWrtShell(), search: view.GetSearch() };
}

it.each([true, false])(
  "visits all three pinned text-frame matches and wraps, backward=%s",
  /** Ports testTdf163949 and checks repeated view commands in both directions. @param backward - Find direction. @returns Nothing. */ (
    backward,
  ) => {
    const { shell, search, view } = createSearchView();
    try {
      const body = shell.GetActiveParagraph();
      const frames = [
        makeFly(body, Anchor.FLY_AT_PARA, "1 match"),
        makeFly(body, Anchor.FLY_AT_PARA, "2 match"),
        makeFly(body, Anchor.FLY_AT_PARA, "3 match"),
      ];
      const item = { ...search.GetSearchItem(), search: "match" };
      const order = backward ? frames.reverse() : frames;
      for (const frame of order) {
        expect(search.ExecSearch(item, SvxSearchCmd.FIND, backward).matches).toBe(1);
        expect(shell.GetCursor().GetPoint().GetNode()).toBe(frame.paragraph);
        expect(shell.GetCursor().Start().GetContentIndex()).toBe(2);
        expect(shell.GetCursor().End().GetContentIndex()).toBe(7);
      }
      expect(search.ExecSearch(item, SvxSearchCmd.FIND, backward)).toEqual({
        matches: 1,
        wrapped: true,
      });
      expect(shell.GetCursor().GetPoint().GetNode()).toBe(order[0]?.paragraph);
    } finally {
      view.Close();
    }
  },
);

it("finds inline, character- and frame-bound descendants and replaces only writable owners", /** Covers native search rings and atomic undo across fly owners, including inherited content protection. @returns Nothing. */ () => {
  const { doc, shell, search, view } = createSearchView();
  const protection = new SvxProtectItem(RES_PROTECT);
  try {
    const body = shell.GetActiveParagraph();
    body.SetText("match body");
    const inline = makeFly(body, Anchor.FLY_AS_CHAR, "match inline");
    const nested = makeFly(inline.section, Anchor.FLY_AT_FLY, "match nested");
    const attached = makeFly(nested.paragraph, Anchor.FLY_AT_CHAR, "match attached");
    const locked = makeFly(body, Anchor.FLY_AT_PARA, "parent");
    const lockedChild = makeFly(locked.section, Anchor.FLY_AT_FLY, "match protected");
    protection.SetContentProtect(true);
    locked.fly.SetFormatAttr(protection);
    const item = { ...search.GetSearchItem(), search: "match", replacement: "edited" };
    expect(search.ExecSearch(item, SvxSearchCmd.FIND_ALL).matches).toBe(5);

    const start = new SwPosition(nested.paragraph, 0);
    const end = new SwPosition(nested.paragraph, nested.paragraph.Len());
    try {
      shell.SetPaM(end, start);
      expect(search.ExecSearch({ ...item, selection: true }, SvxSearchCmd.FIND_ALL).matches).toBe(
        1,
      );
      shell.SetPaM(end, start);
      expect(
        search.ExecSearch({ ...item, selection: true }, SvxSearchCmd.REPLACE_ALL).matches,
      ).toBe(1);
      expect(nested.paragraph.GetText()).toBe("edited nested");
      expect(inline.paragraph.GetText()).toBe("match inline");
      expect(shell.Undo()).toBe(true);
      expect(nested.paragraph.GetText()).toBe("match nested");
    } finally {
      end.Dispose();
      start.Dispose();
    }

    doc.GetUndoManager().Clear();
    expect(search.ExecSearch(item, SvxSearchCmd.REPLACE_ALL).matches).toBe(4);
    expect(inline.paragraph.GetText()).toBe("edited inline");
    expect(nested.paragraph.GetText()).toBe("edited nested");
    expect(attached.paragraph.GetText()).toBe("edited attached");
    expect(lockedChild.paragraph.GetText()).toBe("match protected");
    expect(shell.Undo()).toBe(true);
    expect(inline.paragraph.GetText()).toBe("match inline");
    expect(nested.paragraph.GetText()).toBe("match nested");
    expect(attached.paragraph.GetText()).toBe("match attached");
    expect(body.GetText()).toContain("match body");
  } finally {
    protection.Dispose();
    view.Close();
  }
});

it("includes frame text anchored in an active story only while that story is registered", /** Ensures search ownership follows the actual header, including an inline and its frame-bound child. @returns Nothing. */ () => {
  const { doc, search, view } = createSearchView();
  try {
    const nodes = doc.GetNodes();
    const section = nodes.MakeTextSection(
      nodes.GetEndOfAutotext(),
      SwStartNodeType.SwHeaderStartNode,
      doc.GetTextFormatColl("header"),
    );
    const paragraph = nodes.at(section.GetIndex() + 1).GetTextNode();
    assert(paragraph);
    paragraph.SetText("story");
    const inline = makeFly(paragraph, Anchor.FLY_AS_CHAR, "story");
    makeFly(inline.section, Anchor.FLY_AT_FLY, "story");
    const item = { ...search.GetSearchItem(), search: "story" };
    expect(search.ExecSearch(item, SvxSearchCmd.FIND_ALL).matches).toBe(0);
    const release = search.RegisterPageStories(new Set([section]));
    try {
      expect(search.ExecSearch(item, SvxSearchCmd.FIND_ALL).matches).toBe(3);
    } finally {
      release();
    }
    expect(search.ExecSearch(item, SvxSearchCmd.FIND_ALL).matches).toBe(0);
  } finally {
    view.Close();
  }
});
