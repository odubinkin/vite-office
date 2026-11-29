/** @fileoverview Verifies the Writer Styles deck dispatch and native list-style application. */
import { SvxProtectItem } from "../../../../editeng/source/items/frmitems";
import { RES_PROTECT } from "../../../inc/hintids";
import { assert, expect, it } from "vitest";
import { KEY_MOD1 } from "../../../../vcl/keycodes";
import { SfxStyleFamily } from "../../../../svl/inc/style-values";
import { createWriterDocumentSession } from "../../../browser/composition/writer-module";
import {
  decodeWriterDocument,
  encodeWriterDocument,
} from "../../../browser/filter/xml/writer-document-codec";
import {
  getWriterParagraphStyleCommandId,
  WRITER_COMMAND_IDS as ids,
} from "../../../uiconfig/swriter/menubar/menubar-commands";
import { SwPosition } from "../../core/crsr/pam";
import { readOdtDocument } from "../../filter/xml/swxml";
import { writeOdtDocument } from "../../filter/xml/wrtxml";
import { listStyleCommand, paragraphStyleCommand } from "../app/docst";

it("shows the Styles deck without toggling or forgetting its active family", /** Checks DesignerDialog and argumentless StyleApply against the actual view state. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  try {
    if (view.IsSidebarVisible()) view.ToggleSidebar();
    expect(view.Execute(ids.manageStyles).status).toBe("executed");
    expect(view.IsSidebarVisible()).toBe(true);
    expect(view.GetSidebarDeck()).toEqual({ styles: true, open: true });
    view.SetStylesFamily(SfxStyleFamily.Pseudo);
    view.SetSidebarDeck({ styles: true, open: false });
    view.Execute(ids.manageStyles);
    view.Execute(ids.manageStyles);
    expect(view.GetSidebarDeck()).toEqual({ styles: true, open: true });
    expect(view.GetStylesFamily()).toBe(SfxStyleFamily.Pseudo);
    view.ToggleSidebar();
    view.Execute(ids.styleApply);
    expect(view.IsSidebarVisible()).toBe(true);
    expect(view.GetSidebarDeck()).toEqual({ styles: true, open: true });
    expect(view.GetStylesFamily()).toBe(SfxStyleFamily.Pseudo);
    view.GetWrtShell().GetViewOptions().SetReadonly(true);
    expect(view.QueryState(ids.manageStyles).enabled).toBe(false);
  } finally {
    session.Close();
  }
});

it("applies a named list style with its default list identity and removes it through No List", /** Exercises native family status, history and both format carriers. @returns Completion. */ async () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const first = shell.GetActiveParagraph();
  const second = doc.GetNodes().MakeTextNode();
  first.SetText("First");
  second.SetText("Second");
  const point = new SwPosition(first, 0);
  const mark = new SwPosition(second, second.Len());
  try {
    expect(view.Execute(getWriterParagraphStyleCommandId("heading-1")).status).toBe("executed");
    expect(view.QueryState(paragraphStyleCommand).value).toBe("Heading 1");
    const outline = doc.GetOutlineNumRule();
    expect(first.GetNumRule()).toBe(outline);
    shell.SetPaM(point, mark);
    const named = { FamilyName: "NumberingStyles", Style: "List 1" };
    expect(view.Execute(ids.styleApply, named)).toMatchObject({ value: SfxStyleFamily.Pseudo });
    const rule = first.GetNumRule();
    assert(rule && !rule.IsAutoRule());
    expect(rule.GetName()).toBe("Bullet •");
    expect(second.GetNumRule()).toBe(rule);
    expect(first.GetListId()).toBe(rule.GetDefaultListId());
    expect(second.GetListId()).toBe(first.GetListId());
    expect(view.QueryState(listStyleCommand).value).toBe(rule.GetName());
    expect(shell.Undo()).toBe(true);
    expect(first.GetNumRule()).toBe(outline);
    expect(second.GetNumRule()).toBeUndefined();
    expect(view.QueryState(listStyleCommand).value).toBe(outline.GetName());
    expect(shell.Redo()).toBe(true);
    expect(first.GetNumRule()).toBe(rule);

    const metadata = { title: "Named list style" };
    const transferred = decodeWriterDocument(structuredClone(encodeWriterDocument(doc)));
    try {
      const read = await readOdtDocument(await writeOdtDocument(transferred, metadata), metadata);
      try {
        for (const document of [transferred, read.document]) {
          const [a, b] = document.paragraphs;
          assert(a && b);
          expect(a.GetNumRule()?.GetName()).toBe("Bullet •");
          expect(a.GetNumRule()).toBe(b.GetNumRule());
          expect(a.GetListId()).toBe(b.GetListId());
        }
      } finally {
        read.document.Dispose();
      }
    } finally {
      transferred.Dispose();
    }

    shell.SetPaM(point, mark);
    const noList = { FamilyName: "NumberingStyles", Style: "No List" };
    shell.GetViewOptions().SetReadonly(true);
    view.Execute(ids.styleApply, noList);
    expect(first.GetNumRule()).toBe(rule);
    shell.GetViewOptions().SetReadonly(false);
    expect(view.Execute(ids.styleApply, noList)).toMatchObject({ value: SfxStyleFamily.Pseudo });
    expect(first.GetNumRule()).toBe(outline);
    expect(second.GetNumRule()).toBeUndefined();
    expect(shell.Undo()).toBe(true);
    expect(first.GetNumRule()).toBe(rule);
  } finally {
    mark.Dispose();
    point.Dispose();
    session.Close();
  }
});

it("keeps protected table text unchanged when applying a style", /** Exercises the real protected table rather than a mocked command state. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const nodes = doc.GetNodes();
  const table = nodes.MakeTableNode("Protected", { width: 3600 });
  table.AddColumnWidth(3600);
  const box = nodes.AppendTableRow(table, 1, {}).GetTabBoxes()[0];
  const paragraph = box?.GetParagraphs()[0];
  const protect = new SvxProtectItem(RES_PROTECT);
  try {
    assert(box && paragraph);
    protect.SetContentProtect(true);
    box.GetFrameFormat().SetFormatAttr(protect);
    const point = new SwPosition(paragraph);
    try {
      shell.SetPaM(point);
      const style = paragraph.GetTextFormatColl();
      expect(shell.HasReadonlyTableSelection()).toBe(true);
      view.Execute(getWriterParagraphStyleCommandId("heading-1"));
      view.Execute(ids.styleApply, { FamilyName: "NumberingStyles", Style: "Numbering ABC" });
      expect(paragraph.GetTextFormatColl()).toBe(style);
      expect(paragraph.GetNumRule()).toBeUndefined();
      expect(doc.FindNumRulePtr("Numbering ABC")).toBeUndefined();
    } finally {
      point.Dispose();
    }
  } finally {
    protect.Dispose();
    session.Close();
  }
});

it("consumes requests to focus Styles once and independently for each view", /** Checks request ownership across repeated command dispatch and another Writer frame. @returns Nothing. */ () => {
  const first = createWriterDocumentSession();
  const second = createWriterDocumentSession();
  try {
    const firstView = first.view;
    const secondView = second.view;
    expect(firstView.TakeStylesFocusRequest(firstView.GetStylesFocusRequest())).toBe(false);
    firstView.Execute(ids.manageStyles);
    const request = firstView.GetStylesFocusRequest();
    expect(secondView.TakeStylesFocusRequest(request)).toBe(false);
    expect(firstView.TakeStylesFocusRequest(request)).toBe(true);
    expect(firstView.TakeStylesFocusRequest(request)).toBe(false);
    firstView.Execute(ids.styleApply);
    expect(firstView.TakeStylesFocusRequest(request)).toBe(false);
    expect(firstView.TakeStylesFocusRequest(firstView.GetStylesFocusRequest())).toBe(true);
    expect(secondView.GetStylesFocusRequest()).toBe(0);
  } finally {
    second.Close();
    first.Close();
  }
});

it("applies the real StyleApply KeyModifier full-character reset with one Undo", /** Distinguishes ordinary exact resets from the modifier's partial-character reset. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const node = shell.GetActiveParagraph();
  try {
    node.SetText("Writer direct style");
    node.ToggleTextRangeFormat(2, 7, "italic");
    expect(view.Execute(getWriterParagraphStyleCommandId("heading-1")).status).toBe("executed");
    expect(node.GetTextRangeFormatState(2, 7, "italic")).toBe("on");
    expect(
      view.Execute(ids.styleApply, {
        Style: "Standard",
        FamilyName: "ParagraphStyles",
        KeyModifier: KEY_MOD1,
      }),
    ).toMatchObject({ value: SfxStyleFamily.Para });
    expect(node.GetTextRangeFormatState(2, 7, "italic")).toBe("off");
    expect(shell.Undo()).toBe(true);
    expect(node.GetTextRangeFormatState(2, 7, "italic")).toBe("on");
  } finally {
    session.Close();
  }
});
