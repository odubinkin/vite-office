/** @fileoverview Verifies native paragraph StyleApply ownership, arguments and unsigned completion against independent literals. */

import { afterEach, describe, expect, it } from "vitest";
import { SfxRequest, createRequestArguments } from "../../../../sfx2/source/control/request";
import { SfxViewFrame } from "../../../../sfx2/source/view/viewfrm";
import { SfxUInt16Item, SfxInt16Item } from "../../../../svl/source/items/intitem";
import { SfxStringItem } from "../../../../svl/source/items/stritem";
import { SfxUnoAnyItem } from "../../../../sfx2/source/view/frame";
import type { SfxPoolItem } from "../../../../svl/source/items/poolitem";
import { createDocument } from "../../../../sfx2/source/doc/objsh";
import { createWriterDocument } from "../../core/doc/doc";
import { KEY_MOD1, KEY_SHIFT } from "../../../../vcl/keycodes";
import { FontItalic } from "../../../../tools/inc/fontenum";
import { SvxFontHeightItem, type SvxPostureItem } from "../../../../editeng/source/items/textitem";
import type { SvxULSpaceItem } from "../../../../editeng/inc/ulspitem";
import { SfxItemSet } from "../../../../svl/source/items/itemset";
import {
  RES_BREAK,
  RES_CHRATR_POSTURE,
  RES_CHRATR_FONTSIZE,
  RES_PAGEDESC,
  RES_TXTATR_CHARFMT,
  RES_UL_SPACE,
} from "../../../inc/hintids";
import { SwLineNumberInfo } from "../../../inc/lineinfo";
import { SwFormatPageDesc } from "../../core/attr/fmtpdsc";
import { SwPoolFormatId } from "../../../inc/poolfmt";
import { formatPageBodyGeometry, UseOnPage } from "../../core/layout/pagedesc";
import { SwFormatCharFormat } from "../../core/txtnode/fmtatr2";
import { SwPosition } from "../../core/crsr/pam";
import { createWriterDocumentSession } from "../../../browser/composition/writer-module";
import {
  createOdtWriterTransfer,
  restoreOdtWriterTransfer,
} from "../../../browser/filter/xml/odt-transfer";
import { writeOdtDocument } from "../../filter/xml/wrtxml";
import { readOdtDocument } from "../../filter/xml/swxml";
import { SwView } from "../uiview/view";
import { SwDocShell } from "./docsh";
import { getStyleListParent, makeStyleListTree, matchesStyleListFilters } from "./docstyle";
import { SfxStyleSearchBits } from "../../../../svl/inc/style-values";

const metadata = createDocument({ id: "style-owner", suiteId: "writer", title: "Styles" });
const fixtures: SwView[] = [];

/** Creates the real persistent document, view, frame and shell stack. @returns Native-shaped local owners. */
function fixture() {
  const owner = new SwDocShell(createWriterDocument(), metadata);
  const view = new SwView(owner);
  const frame = new SfxViewFrame<SwView>();
  view.AttachFrame(frame);
  frame.SetActiveView(view, [
    owner.GetCommandShell(),
    view.GetCommandShell(),
    view.GetWrtShell().GetCommandShell(),
    view.GetWrtShell().GetListShell().GetCommandShell(),
  ]);
  fixtures.push(view);
  const dispatch = frame.GetDispatcher();
  return { owner, view, frame, dispatch, shell: view.GetWrtShell() };
}

afterEach(
  /** Closes actual owner chains. @returns Nothing. */ () => {
    for (const view of fixtures.splice(0)) view.Close();
  },
);

/** Checks the exact native slot and unsigned result item. @param request - Executed request. @param result - Native expected family. @returns Nothing. */
function returned(request: SfxRequest, result: number): void {
  expect(request.IsDone()).toBe(true);
  expect(request.GetReturnValue()).toBeInstanceOf(SfxUInt16Item);
  expect(request.GetReturnValue()?.Which()).toBe(5552);
  expect((request.GetReturnValue() as SfxUInt16Item).GetValue()).toBe(result);
}

describe("SwDocShell native paragraph StyleApply", /** Groups source-owned request contracts. @returns Nothing. */ () => {
  it("registers slot5552 solely in the document owner and preserves its completed unsigned return", /** Checks real shell-stack ownership and completion. @returns Nothing. */ () => {
    const { owner, dispatch, shell } = fixture();
    const command = owner.GetCommandShell().ResolveSlot(5552);
    expect(dispatch.QuerySlot(5552)?.slot).toBe(command?.slot);
    expect(command?.slot.commandUrl).toBe(".uno:StyleApply");
    expect(command?.slot.capabilityId).toBe("CAP-0112");
    expect(shell.GetCommandShell().ResolveSlot(5552)).toBeUndefined();
    expect(owner.GetCommandShell()).toBe(owner.GetCommandShell());
    const request = new SfxRequest(5552, [
      new SfxStringItem(5552, "Heading 2"),
      new SfxUInt16Item(5553, 2),
    ]);
    expect(dispatch.ExecuteRequest(request)).toEqual({
      commandId: ".uno:StyleApply",
      status: "executed",
      value: 2,
    });
    returned(request, 2);
    expect(shell.GetActiveParagraph().GetParagraphStyle()).toBe("heading-2");
    expect(dispatch.QueryState(".uno:StyleApply")).toEqual({ enabled: true, value: "heading-2" });
  });

  it.each([
    { Template: "Heading 1" },
    { Template: "Heading 1", Family: 2 },
    { Template: "Heading 1", Family: "2" },
    { Template: "Heading 1", Family: 32, FamilyName: "ParagraphStyles" },
    { Template: "Heading 1", Family: "bad", FamilyName: "ParagraphStyles" },
    { Template: "Heading 1", FamilyName: "UnknownFamily" },
    { Template: "Heading 1", FamilyName: 9 },
    { Style: "Heading 1", FamilyName: "ParagraphStyles" },
    { Template: "Heading 2", Style: "Heading 1", FamilyName: "ParagraphStyles" },
    { Template: "Heading 1", Style: "missing", FamilyName: "ParagraphStyles" },
    { Template: "Heading 1", Style: 9, FamilyName: "ParagraphStyles" },
    { Template: "Heading 1", Style: "Heading 2" },
  ])(
    "honors ordinary default and precedence arguments %j",
    /** Checks independent paragraph ID and native family result. @param payload - Request arguments. @returns Nothing. */ (
      payload,
    ) => {
      const { dispatch, shell } = fixture();
      const request = new SfxRequest(5552, createRequestArguments(5552, payload));
      expect(dispatch.ExecuteRequest(request).status).toBe("executed");
      returned(request, 2);
      expect(shell.GetActiveParagraph().GetParagraphStyle()).toBe("heading-1");
    },
  );

  it("accepts typed native IDs, valid paired conversion and URL fields without presentation Any loss", /** Checks all four exact argument identities. @returns Nothing. */ () => {
    const { dispatch, shell } = fixture();
    const request = new SfxRequest(5552, [
      new SfxStringItem(5552, "Heading 2"),
      new SfxUInt16Item(5553, 8),
      new SfxStringItem(5566, "ParagraphStyles"),
      new SfxStringItem(6703, "Heading 1"),
    ]);
    dispatch.ExecuteRequest(request);
    returned(request, 2);
    expect(shell.GetActiveParagraph().GetParagraphStyle()).toBe("heading-1");
    expect(
      dispatch.Execute(".uno:StyleApply?Template:string=Heading%202&Family:short=2"),
    ).toMatchObject({ status: "executed", value: 2 });
    expect(shell.GetActiveParagraph().GetParagraphStyle()).toBe("heading-2");
    dispatch.Execute(".uno:StyleApply?Style:string=Standard&FamilyName:string=ParagraphStyles");
    expect(shell.GetActiveParagraph().GetParagraphStyle()).toBe("default");
  });

  it.each([
    0,
    1,
    4,
    8,
    16,
    32,
    64,
    65535,
    -1,
    65536,
    1.5,
    NaN,
    null,
    true,
    "bad",
    "2.0",
    "-2",
    "65536",
  ])(
    "does not apply an unsupported numeric family %s",
    /** Keeps the current graph and history when the family is unsupported. @param family - Unsupported family. @returns Nothing. */ (
      family,
    ) => {
      const { dispatch, shell, owner } = fixture();
      const count = owner.GetDoc().GetTextFormatColls().length;
      const request = new SfxRequest(
        5552,
        createRequestArguments(5552, { Template: "Heading 1", Family: family }),
      );
      dispatch.ExecuteRequest(request);
      returned(request, 0);
      expect(shell.GetActiveParagraph().GetParagraphStyle()).toBe("default");
      expect(owner.GetDoc().GetTextFormatColls()).toHaveLength(count);
      expect(shell.Undo()).toBe(false);
    },
  );

  it.each(["CharacterStyles", "FrameStyles", "PageStyles", "NumberingStyles", "TableStyles"])(
    "does not reinterpret %s as a paragraph family",
    /** Keeps native named-family precedence without implementing unsupported families. @param family - Named family. @returns Nothing. */ (
      family,
    ) => {
      const { dispatch, shell } = fixture();
      const request = new SfxRequest(
        5552,
        createRequestArguments(5552, {
          Template: "Heading 1",
          Family: 2,
          FamilyName: family,
          Style: "Heading 2",
        }),
      );
      dispatch.ExecuteRequest(request);
      returned(request, 0);
      expect(shell.GetActiveParagraph().GetParagraphStyle()).toBe("default");
      expect(shell.Undo()).toBe(false);
    },
  );

  it.each([
    undefined,
    null,
    false,
    9,
    {},
    { Style: "Heading 1" },
    { Style: "missing", FamilyName: "ParagraphStyles" },
    { Template: "" },
    { Template: 9 },
  ])(
    "ignores missing template payload %j without creating a style",
    /** Checks direct owner missing-argument completion remains absent. @param payload - Missing arguments. @returns Nothing. */ (
      payload,
    ) => {
      const { owner, shell } = fixture();
      const request = new SfxRequest(5552, createRequestArguments(5552, payload));
      expect(owner.ExecStyleSheet(request)).toBeUndefined();
      expect(request.IsDone()).toBe(false);
      expect(shell.GetActiveParagraph().GetParagraphStyle()).toBe("default");
      expect(shell.Undo()).toBe(false);
    },
  );

  it.each(["missing", "heading 1", " Heading 1", "Heading 1 "])(
    "rejects the exact unknown display name %s without creating owners",
    /** Checks missing or altered names never normalize to another owner. @param name - Unknown name. @returns Nothing. */ (
      name,
    ) => {
      const { dispatch, owner, shell } = fixture();
      const count = owner.GetDoc().GetTextFormatColls().length;
      const request = new SfxRequest(5552, [new SfxStringItem(5552, name)]);
      dispatch.ExecuteRequest(request);
      returned(request, 0);
      expect(owner.GetDoc().GetTextFormatColls()).toHaveLength(count);
      expect(shell.Undo()).toBe(false);
    },
  );

  it("retains exact custom owners, renamed builtin display names and programmatic conversion precedence", /** Checks identity survives display names with native pool collisions. @returns Nothing. */ () => {
    const { owner, dispatch, shell } = fixture();
    const doc = owner.GetDoc();
    const custom = doc.MakeTextFormatColl(
      "Heading 3",
      doc.GetDfltTextFormatColl(),
      "owned-heading",
    );
    dispatch.Execute(".uno:StyleApply", { Template: "Heading 3", Family: 2 });
    expect(shell.GetActiveParagraph().GetTextFormatColl()).toBe(custom);
    custom.SetFormatName("  Raw style / Ω  ");
    dispatch.Execute(".uno:StyleApply", {
      Template: "Heading 1",
      Style: "owned-heading",
      FamilyName: "ParagraphStyles",
    });
    expect(shell.GetActiveParagraph().GetTextFormatColl()).toBe(custom);
    expect(shell.GetActiveParagraph().GetTextFormatColl().GetName()).toBe("  Raw style / Ω  ");
    const builtin = doc.GetTextFormatColl("heading-2");
    builtin.SetFormatName("Renamed native");
    dispatch.Execute(".uno:StyleApply", { Style: "Heading 2", FamilyName: "ParagraphStyles" });
    expect(shell.GetActiveParagraph().GetTextFormatColl()).toBe(builtin);
    expect(dispatch.Execute(".uno:StyleApply", { Template: "Heading 2" })).toMatchObject({
      value: 0,
    });
    expect(shell.GetActiveParagraph().GetTextFormatColl()).toBe(builtin);
    doc.MakeTextFormatColl("", undefined, "empty-owned");
    expect(
      dispatch.Execute(".uno:StyleApply", { Style: "empty-owned", FamilyName: "ParagraphStyles" }),
    ).toMatchObject({ value: undefined });
  });

  it("records native repeated success and preserves point/mark and paragraph history", /** Checks the retained paragraph primitive and exact history. @returns Nothing. */ () => {
    const { owner, dispatch, shell } = fixture();
    shell.Insert("Alpha");
    shell.SplitNode();
    shell.Insert("Bravo");
    const first = owner.GetDoc().paragraphs[0];
    if (first === undefined) throw new Error("Missing first paragraph");
    shell.SetPaM(new SwPosition(first, 4), new SwPosition(first, 1));
    const cursor = shell.GetCursor();
    const request = new SfxRequest(5552, [new SfxStringItem(5552, "Heading 1")]);
    dispatch.ExecuteRequest(request);
    returned(request, 2);
    expect(cursor.GetPoint().GetContentIndex()).toBe(4);
    expect(cursor.GetMark().GetContentIndex()).toBe(1);
    expect(
      owner
        .GetDoc()
        .paragraphs.map(
          /** Reads actual paragraph identities. @param node - Paragraph. @returns Style ID. */ (
            node,
          ) => node.GetParagraphStyle(),
        ),
    ).toEqual(["heading-1", "default"]);
    const noOp = new SfxRequest(5552, [new SfxStringItem(5552, "Heading 1")]);
    dispatch.ExecuteRequest(noOp);
    returned(noOp, 2);
    expect(shell.Undo()).toBe(true);
    expect(first.GetParagraphStyle()).toBe("heading-1");
    expect(shell.Undo()).toBe(true);
    expect(first.GetParagraphStyle()).toBe("default");
    expect(shell.Redo()).toBe(true);
    expect(first.GetParagraphStyle()).toBe("heading-1");
    expect(shell.GetCursor()).toBe(cursor);
    expect(cursor.GetPoint().GetContentIndex()).toBe(5);
    expect(cursor.GetMark().GetContentIndex()).toBe(0);
  });

  it("follows the replacement graph, isolates documents and drops active view eligibility on detach or close", /** Checks owner lifetime and canonical graph replacement. @returns Nothing. */ () => {
    const a = fixture(),
      b = fixture();
    a.dispatch.Execute(".uno:StyleApply", { Template: "Heading 1" });
    expect(b.shell.GetActiveParagraph().GetParagraphStyle()).toBe("default");
    const stable = a.owner.GetCommandShell();
    a.owner.InitNew(metadata);
    expect(a.owner.GetCommandShell()).toBe(stable);
    expect(a.dispatch.QueryState(".uno:StyleApply").value).toBe("default");
    a.dispatch.Execute(".uno:StyleApply", { Template: "Heading 2" });
    expect(a.shell.GetActiveParagraph().GetParagraphStyle()).toBe("heading-2");
    a.owner.SetView(undefined);
    expect(a.owner.GetWrtShell()).toBeUndefined();
    expect(a.owner.ApplyStyles("Heading 1", 2)).toBe(0);
    expect(a.dispatch.QueryState(".uno:StyleApply")).toEqual({ enabled: false, value: undefined });
    expect(a.dispatch.Execute(".uno:StyleApply", { Template: "Heading 1" }).status).toBe(
      "disabled",
    );
    a.owner.SetView(a.view);
    expect(a.owner.GetWrtShell()).toBe(a.shell);
    a.owner.Close();
    expect(a.owner.GetWrtShell()).toBeUndefined();
    expect(a.dispatch.QueryState(".uno:StyleApply").enabled).toBe(false);
    expect(a.owner.ExecStyleSheet(new SfxRequest(5553))).toBeUndefined();
    expect(b.dispatch.Execute(".uno:StyleApply", { Template: "Heading 1" })).toMatchObject({
      value: 2,
    });
  });

  it("handles non-string native items safely and retains the default display owner", /** Checks pooled request types and default exact name. @returns Nothing. */ () => {
    const { dispatch, shell, owner } = fixture();
    const args: SfxPoolItem[] = [
      new SfxInt16Item(5553, 2),
      new SfxUnoAnyItem(5552, { Template: "Heading 1" }),
    ];
    dispatch.ExecuteRequest(new SfxRequest(5552, args));
    expect(shell.GetActiveParagraph().GetParagraphStyle()).toBe("heading-1");
    const wrong = new SfxRequest(5552, [new SfxUInt16Item(5552, 2)]);
    expect(owner.ExecStyleSheet(wrong)).toBeUndefined();
    dispatch.Execute(".uno:StyleApply", { Template: "Default Paragraph Style", Family: 2 });
    expect(shell.GetActiveParagraph().GetParagraphStyle()).toBe("default");
  });

  it("registers the actual production browser document-shell owner and family-return contract", /** Checks the shipped session composition rather than a synthetic widget. @returns Nothing. */ () => {
    const session = createWriterDocumentSession();
    try {
      const dispatcher = session.frame.GetDispatcher();
      expect(dispatcher.QuerySlot(5552)?.slot).toBe(
        session.docShell.GetCommandShell().ResolveSlot(5552)?.slot,
      );
      expect(session.view.GetWrtShell().GetCommandShell().ResolveSlot(5552)).toBeUndefined();
      const request = new SfxRequest(5552, [
        new SfxStringItem(5552, "Heading 1"),
        new SfxUInt16Item(5553, 2),
      ]);
      dispatcher.ExecuteRequest(request);
      returned(request, 2);
      expect(session.view.GetWrtShell().GetActiveParagraph().GetParagraphStyle()).toBe("heading-1");
    } finally {
      session.Close();
    }
  });
});

it("dispatches programmatic builtin and colliding custom names to their actual distinct styles", /** Checks StyleApply conversion before browser graph-ID fallback. @returns Nothing. */ () => {
  const { owner, dispatch, shell } = fixture(),
    doc = owner.GetDoc(),
    custom = doc.MakeTextFormatColl("Text body", doc.GetDfltTextFormatColl());
  dispatch.Execute(".uno:StyleApply", { Style: "Text body", FamilyName: "ParagraphStyles" });
  expect(shell.GetCurTextFormatColl()).toBe(doc.GetTextFormatColl("text-body"));
  expect(shell.GetCurTextFormatColl()).not.toBe(custom);
  expect(shell.GetCurTextFormatColl()?.GetName()).toBe("Body Text");
  dispatch.Execute(".uno:StyleApply", { Style: "Text body (user)", FamilyName: "ParagraphStyles" });
  expect(shell.GetCurTextFormatColl()).toBe(custom);
});

/** Applies a programmatic style through the original request. @param dispatch - Live dispatcher. @param style - Programmatic name. @param modifier - Native key mask. @returns Nothing. */
function applyCharacterStyle(
  dispatch: ReturnType<typeof fixture>["dispatch"],
  style: string,
  modifier = 0,
): void {
  const request = new SfxRequest(
    5552,
    createRequestArguments(5552, { Style: style, FamilyName: "CharacterStyles" }),
  );
  request.SetModifier(modifier);
  dispatch.ExecuteRequest(request);
  returned(request, 1);
}

it("reports selected character style and resets Standard (SwUnoWriter::testDefaultCharStyle)", /** Exercises the upstream effective slant and default-name regression at the Styles command boundary. @returns Nothing. */ () => {
  const { dispatch, shell } = fixture();
  shell.Insert("abc");
  const node = shell.GetActiveParagraph();
  shell.SetPaM(new SwPosition(node, 2), new SwPosition(node, 1));
  expect(dispatch.QuerySlot(5541)?.slot.commandUrl).toBe(".uno:CharStyle");
  expect(dispatch.QueryState(".uno:CharStyle").value).toBe("No Character Style");
  const font = new SfxItemSet(node.GetDoc().GetAttrPool(), [
    [RES_CHRATR_POSTURE, RES_CHRATR_POSTURE],
  ]);
  applyCharacterStyle(dispatch, "Emphasis");
  expect(dispatch.QueryState(".uno:CharStyle").value).toBe("Emphasis");
  shell.GetCurAttr(font);
  expect((font.Get(RES_CHRATR_POSTURE) as SvxPostureItem).GetValue()).toBe(
    FontItalic.ITALIC_NORMAL,
  );
  applyCharacterStyle(dispatch, "Standard");
  font.ClearItem();
  shell.GetCurAttr(font);
  expect((font.Get(RES_CHRATR_POSTURE) as SvxPostureItem).GetValue()).toBe(FontItalic.ITALIC_NONE);
  font.Dispose();
  expect(dispatch.QueryState(".uno:CharStyle").value).toBe("No Character Style");
  expect(shell.Undo()).toBe(true);
  expect(dispatch.QueryState(".uno:CharStyle").value).toBe("Emphasis");
  expect(shell.Redo()).toBe(true);
  expect(dispatch.QueryState(".uno:CharStyle").value).toBe("No Character Style");
});

it("applies named styles over the word at the caret, or to future typing at a boundary", /** Checks native caret range expansion, typing and history. @returns Nothing. */ () => {
  const { dispatch, shell, owner } = fixture();
  shell.Insert("Alpha Bravo");
  const node = shell.GetActiveParagraph();
  const owned = owner.GetDoc().MakeCharFormat("Custom Char", owner.GetDoc().GetDfltCharFormat());
  shell.SetPaM(new SwPosition(node, 2));
  applyCharacterStyle(dispatch, "Custom Char");
  const hint = node.GetTextAttrAt(1, RES_TXTATR_CHARFMT);
  expect([hint?.GetStart(), hint?.GetEnd()]).toEqual([0, 5]);
  expect((hint?.GetAttr() as SwFormatCharFormat).GetCharFormat()).toBe(owned);
  shell.SetPaM(new SwPosition(node, 11));
  applyCharacterStyle(dispatch, "Emphasis");
  expect(dispatch.QueryState(".uno:CharStyle").value).toBe("Emphasis");
  shell.Insert("!");
  expect(node.GetText()).toBe("Alpha Bravo!");
  expect(node.GetTextAttrAt(11, RES_TXTATR_CHARFMT)?.GetEnd()).toBe(12);
  expect(shell.Undo()).toBe(true);
  expect(shell.Undo()).toBe(true);
  expect(dispatch.QueryState(".uno:CharStyle").value).toBe("No Character Style");
  expect(shell.Redo()).toBe(true);
  expect(dispatch.QueryState(".uno:CharStyle").value).toBe("Emphasis");
});

it("keeps layered styles with Shift and preserves the native ranged undo lookup", /** Checks direct range boundaries and the pinned same-range history behavior. @returns Nothing. */ () => {
  const { dispatch, shell } = fixture();
  shell.Insert("Alpha Bravo");
  const node = shell.GetActiveParagraph();
  shell.SetPaM(new SwPosition(node, 5), new SwPosition(node, 0));
  applyCharacterStyle(dispatch, "Emphasis");
  applyCharacterStyle(dispatch, "Strong Emphasis", KEY_SHIFT);
  expect(
    node
      .GetpSwpHints()
      ?.entries()
      .filter(
        /** Selects only native character styles. @param hint - Ranged text hint. @returns Whether it is a named style. */ (
          hint,
        ) => hint.Which() === RES_TXTATR_CHARFMT,
      ),
  ).toHaveLength(2);
  expect(shell.Undo()).toBe(true);
  // SwHistoryResetText deletes by Which and range, without identifying the new layer.
  expect(dispatch.QueryState(".uno:CharStyle").value).toBe("Strong Emphasis");
  expect(shell.Redo()).toBe(true);
  expect(dispatch.QueryState(".uno:CharStyle").value).toBe("Strong Emphasis");
  shell.SetPaM(new SwPosition(node, 9), new SwPosition(node, 1));
  expect(dispatch.QueryState(".uno:CharStyle").value).toBe("No Character Style");
});

it("retains the pinned Mod1 exclusive end-node reset and the InsertItemSet redo path", /** Checks the original asymmetric reset on a forward multi-paragraph selection. @returns Nothing. */ () => {
  const { dispatch, shell, owner } = fixture();
  shell.Insert("Alpha");
  shell.SplitNode();
  shell.Insert("Bravo");
  const doc = owner.GetDoc();
  const [first, last] = doc.paragraphs;
  if (!first || !last) throw new Error("Missing Writer paragraphs.");
  shell.SetPaM(new SwPosition(last, 4), new SwPosition(first, 1));
  shell.ToggleCharacterFormat("underline");
  applyCharacterStyle(dispatch, "Emphasis", KEY_MOD1);
  expect(first.GetTextRangeFormatState(1, 5, "underline")).toBe("off");
  expect(last.GetTextRangeFormatState(0, 4, "underline")).toBe("on");
  expect(dispatch.QueryState(".uno:CharStyle").value).toBe("Emphasis");
  expect(shell.Undo()).toBe(true);
  expect(first.GetTextRangeFormatState(1, 5, "underline")).toBe("on");
  expect(shell.Redo()).toBe(true);
  expect(first.GetTextRangeFormatState(1, 5, "underline")).toBe("on");
});

it("round-trips a character style applied through the document shell and clears it by display name", /** Exercises the original UI-test request and actual ODT named-hint persistence. @returns Completion. */ async () => {
  const { dispatch, shell, owner } = fixture();
  shell.Insert("Alpha Bravo");
  const node = shell.GetActiveParagraph();
  shell.SetPaM(new SwPosition(node, 11), new SwPosition(node, 6));
  applyCharacterStyle(dispatch, "Strong Emphasis");
  const bytes = await writeOdtDocument(owner.GetDoc(), metadata);
  const restored = (await readOdtDocument(bytes, metadata)).document;
  const reopened = restored.paragraphs[0];
  if (!reopened) throw new Error("Missing reopened Writer paragraph.");
  const hint = reopened.GetTextAttrAt(7, RES_TXTATR_CHARFMT);
  expect([hint?.GetStart(), hint?.GetEnd()]).toEqual([6, 11]);
  expect((hint?.GetAttr() as SwFormatCharFormat).GetCharFormat()).toBe(
    restored.FindCharFormatByName("Strong Emphasis"),
  );
  expect(
    dispatch.Execute(
      ".uno:StyleApply?Style:string=No%20Character%20Style&FamilyName:string=CharacterStyles",
    ),
  ).toMatchObject({ status: "executed", value: 1 });
  expect(node.GetTextAttrAt(7, RES_TXTATR_CHARFMT)).toBeUndefined();
});

/** Formats the original shell with a device measurement for every body paragraph. @param shell - Active Writer shell. @returns Physical pages. */
function formatPageStyles(shell: ReturnType<typeof fixture>["shell"]) {
  const doc = shell.GetDoc();
  return shell.GetLayout().Format(
    doc.paragraphs.map(
      /** Supplies the device line for one original body paragraph. @param paragraph - Native paragraph. @returns Formatted fragment. */
      (paragraph) => ({
        id: String(paragraph.GetIndex()),
        lines: [{ start: 0, end: paragraph.Len(), height: 250 }],
      }),
    ),
    {
      initialName: doc.GetPageDesc().GetName(),
      descriptors: Array.from(
        { length: doc.GetPageDescCnt() },
        /** Keeps page identities and default follow relations. @param _ - Array slot. @param index - Descriptor index. @returns Layout input. */
        (_, index) => {
          const page = doc.GetPageDesc(index);
          return {
            value: page.GetValue(),
            followName: page.GetFollow().GetName(),
            useOn: page.GetUseOn(),
            left: formatPageBodyGeometry(page, doc, page.GetLeft()),
          };
        },
      ),
    },
    undefined,
    new SwLineNumberInfo().QueryValue(),
  ).pages;
}

it("applies a style to the earlier flow owner while reporting the current physical page", /** Tests the original backward page search, follow style and preserved number restart through history. @returns Nothing. */ () => {
  const { dispatch, shell } = fixture();
  const doc = shell.GetDoc();
  shell.Insert("Alpha");
  shell.SplitNode();
  shell.Insert("Bravo");
  shell.SplitNode();
  shell.Insert("Charlie");
  const [, assigned, current] = doc.paragraphs;
  if (!assigned || !current) throw new Error("Missing Writer paragraphs.");
  const firstStyle = doc
    .getIDocumentStylePoolAccess()
    .GetPageDescFromPool(SwPoolFormatId.PAGE_FIRST);
  assigned.SetAttr(new SwFormatPageDesc(firstStyle.GetName(), 8));
  current.SetAttr(new SfxInt16Item(RES_BREAK, 4));
  shell.SetPaM(new SwPosition(current, 3));
  expect(formatPageStyles(shell)).toHaveLength(3);
  expect(dispatch.QuerySlot(5544)?.slot.commandUrl).toBe(".uno:PageStyle");
  expect(dispatch.QueryState(".uno:PageStyle").value).toBe("Default Page Style");
  expect(
    dispatch.Execute(".uno:StyleApply", { Style: "Landscape", FamilyName: "PageStyles" }),
  ).toMatchObject({ value: 8 });
  expect(assigned.GetAttr(RES_PAGEDESC)).toEqual(new SwFormatPageDesc("Landscape", 8));
  expect((current.GetAttr(RES_PAGEDESC) as SwFormatPageDesc).GetPageDescName()).toBe("");
  expect(formatPageStyles(shell)[2]?.descriptor.landscape).toBe(true);
  expect(dispatch.QueryState(".uno:PageStyle").value).toBe("Landscape");
  expect(shell.Undo()).toBe(true);
  expect(formatPageStyles(shell)[2]?.descriptor.name).toBe("Standard");
  expect(assigned.GetAttr(RES_PAGEDESC)).toEqual(new SwFormatPageDesc("First Page", 8));
  expect(shell.Redo()).toBe(true);
  expect(formatPageStyles(shell)[1]?.number).toBe(8);
  shell.SetPaM(new SwPosition(current, 3), new SwPosition(current, 0));
  dispatch.Execute(".uno:StyleApply", { Style: "First Page", FamilyName: "PageStyles" });
  expect(assigned.GetAttr(RES_PAGEDESC)).toEqual(new SwFormatPageDesc("Landscape", 8));
  doc.GetDocumentSettingManager().set("HTML_MODE", true);
  expect(dispatch.QueryState(".uno:PageStyle").enabled).toBe(false);
});

it("assigns the page style to a table and keeps its master page in ODT", /** Checks table flow, native history, ODF master names and positive page-number offsets. @returns Completion. */ async () => {
  const { dispatch, shell } = fixture();
  const doc = shell.GetDoc();
  const body = shell.GetActiveParagraph();
  const table = doc.GetNodes().MakeTableNodeBefore(body, "PageFlow", {});
  doc.GetNodes().AppendTableRow(table, 1);
  const cell = table.GetTabLines()[0]?.GetTabBoxes()[0]?.GetParagraphs()[0];
  if (!cell) throw new Error("Missing native table cell.");
  const style = doc.MakePageDesc("Page with spaces");
  const frame = table.GetFrameFormat();
  frame.SetFormatAttr(new SwFormatPageDesc(style.GetName(), 9));
  shell.SetPaM(new SwPosition(cell, 0));
  expect(formatPageStyles(shell)[0]?.tableFrames[0]?.table).toBe(table);
  expect(dispatch.QueryState(".uno:PageStyle").value).toBe(style.GetName());
  expect(
    dispatch.Execute(".uno:StyleApply", { Style: "Landscape", FamilyName: "PageStyles" }),
  ).toMatchObject({ value: 8 });
  expect(frame.GetAttrSet().Get(RES_PAGEDESC)).toEqual(new SwFormatPageDesc("Landscape", 9));
  expect(shell.Undo()).toBe(true);
  expect(frame.GetAttrSet().Get(RES_PAGEDESC)).toEqual(new SwFormatPageDesc(style.GetName(), 9));
  const restored = (await readOdtDocument(await writeOdtDocument(doc, metadata), metadata))
    .document;
  expect(restored.GetTables()[0]?.GetFrameFormat().GetAttrSet().Get(RES_PAGEDESC)).toEqual(
    new SwFormatPageDesc(style.GetName(), 9),
  );
  expect(shell.Redo()).toBe(true);
  expect(frame.GetAttrSet().Get(RES_PAGEDESC)).toEqual(new SwFormatPageDesc("Landscape", 9));
  frame.SetFormatAttr(new SwFormatPageDesc("Landscape", 0));
  const reopenedZero = (await readOdtDocument(await writeOdtDocument(doc, metadata), metadata))
    .document;
  expect(reopenedZero.GetTables()[0]?.GetFrameFormat().GetAttrSet().Get(RES_PAGEDESC)).toEqual(
    new SwFormatPageDesc("Landscape"),
  );
});

it("materializes the complete native page pool and reserves the opposite-side empty page", /** Checks pooled geometry, note separators and single-sided layout. @returns Completion. */ async () => {
  const { dispatch, shell } = fixture();
  const doc = shell.GetDoc(),
    pool = doc.getIDocumentStylePoolAccess();
  for (let id: number = SwPoolFormatId.PAGE_STANDARD; id < SwPoolFormatId.PAGE_END; id++)
    expect(pool.GetPageDescFromPool(id).GetPoolFormatId()).toBe(id);
  const envelope = pool.GetPageDescFromPool(SwPoolFormatId.PAGE_ENVELOPE);
  expect(envelope.GetValue()).toMatchObject({
    landscape: true,
    topMargin: 0,
    bottomMargin: 0,
    leftMargin: 0,
    rightMargin: 0,
  });
  expect(envelope.GetValue().width).toBeGreaterThan(envelope.GetValue().height);
  expect(pool.GetPageDescFromPool(SwPoolFormatId.PAGE_FOOTNOTE).GetFootnoteInfo()).toMatchObject({
    lineWidth: 0,
    topDistance: 0,
    bottomDistance: 0,
  });
  const imported = (await readOdtDocument(await writeOdtDocument(doc, metadata), metadata))
    .document;
  const transported = restoreOdtWriterTransfer(createOdtWriterTransfer(imported));
  expect(transported.FindPageDesc("Footnote")?.GetFootnoteInfo()).toMatchObject({
    lineWidth: 0,
    topDistance: 0,
    bottomDistance: 0,
  });
  dispatch.Execute(".uno:StyleApply", { Style: "Left Page", FamilyName: "PageStyles" });
  const [empty, left] = formatPageStyles(shell);
  expect(empty?.empty).toBe(true);
  expect(left?.descriptor.name).toBe("Left Page");
  const leftStyle = pool.GetPageDescFromPool(SwPoolFormatId.PAGE_LEFT);
  expect(left?.descriptor).toEqual(formatPageBodyGeometry(leftStyle, doc, leftStyle.GetLeft()));
  expect(shell.GetCurPageDesc().GetUseOn()).toBe(UseOnPage.Left);
});

it("edits a named page without applying it and retains its following template in undo", /** Exercises original family arguments, named dialog ownership and history. @returns Completion. */ async () => {
  const { owner, view, dispatch, shell } = fixture();
  const doc = owner.GetDoc();
  const current = doc.GetPageDesc();
  const page = doc.MakePageDesc("Editorial");
  const next = doc.MakePageDesc("Following");
  const controller = view.GetDialogController();
  const request = new SfxRequest(5550, [
    new SfxStringItem(5550, "Editorial"),
    new SfxUInt16Item(5553, 8),
  ]);
  const result = dispatch.ExecuteRequest(request);
  expect(result.status).toBe("executed");
  expect(request.IsDone()).toBe(true);
  const snapshot = controller.GetSnapshot();
  expect(snapshot?.request).toMatchObject({
    kind: "page-style",
    commandUrl: ".uno:EditStyle",
    initialValue: { name: "Editorial" },
    organizer: { name: "Editorial", followName: "Editorial" },
  });
  if (!snapshot) throw new Error("Missing named page dialog.");
  controller.Complete(snapshot.id, { pageDescriptor: page.GetValue(), followName: "Following" });
  if (result.status === "executed") await result.value;
  expect(page.GetFollow()).toBe(next);
  expect(shell.GetCurPageDesc()).toBe(current);
  expect(
    (shell.GetActiveParagraph().GetAttr(RES_PAGEDESC) as SwFormatPageDesc).GetPageDescName(),
  ).toBe("");
  expect(shell.Undo()).toBe(true);
  expect(page.GetFollow()).toBe(page);
  expect(shell.Redo()).toBe(true);
  expect(page.GetFollow()).toBe(next);
});

it("opens the list style by original named request and releases its input on cancel", /** Checks named list style ownership, cancellation and No List admission. @returns Completion. */ async () => {
  const { view, dispatch, shell } = fixture();
  const controller = view.GetDialogController();
  dispatch.Execute(".uno:EditStyle", { Param: "No List", Family: 16 });
  expect(controller.GetSnapshot()).toBeUndefined();
  const result = dispatch.Execute(".uno:EditStyle?Param:string=Numbering%20123&Family:short=16");
  expect(result.status).toBe("executed");
  const snapshot = controller.GetSnapshot();
  expect(snapshot?.request).toMatchObject({
    kind: "list-style",
    template: { name: "Numbering 123", nameEditable: false },
  });
  if (snapshot?.request.kind !== "list-style") throw new Error("Missing named list dialog.");
  expect(snapshot.request.template.input.Count()).toBe(1);
  controller.Cancel(snapshot.id);
  if (result.status === "executed") await result.value;
  expect(snapshot.request.template.input.Count()).toBe(0);
  expect(shell.GetActiveParagraph().GetNumRule()).toBeUndefined();
});

it.each([
  ["Heading 1", 2],
  ["Emphasis", 1],
  ["Frame", 4],
  ["Landscape", 8],
  ["Numbering 123", 16],
] as const)(
  "routes the typed Hide and Show requests for %s to the same named style",
  /** Checks native slot ownership, pool materialization and visibility filter membership. @param name - Exact UI name. @param family - Original Writer family. @returns Nothing. */ (
    name,
    family,
  ) => {
    const { owner, dispatch } = fixture();
    const doc = owner.GetDoc();
    const hidden = new Set([SfxStyleSearchBits.Hidden]);
    const all = new Set([SfxStyleSearchBits.AllVisible]);
    expect(matchesStyleListFilters(doc, family, name, all)).toBe(true);
    expect(matchesStyleListFilters(doc, family, name, hidden)).toBe(false);
    for (const [slot, commandId, nextHidden] of [
      [6603, ".uno:HideStyle", true],
      [6604, ".uno:ShowStyle", false],
    ] as const) {
      const request = new SfxRequest(slot, [
        new SfxStringItem(slot, name),
        new SfxUInt16Item(5553, family),
      ]);
      expect(dispatch.QuerySlot(slot)?.slot).toBe(owner.GetCommandShell().ResolveSlot(slot)?.slot);
      expect(dispatch.ExecuteRequest(request)).toMatchObject({ commandId, status: "executed" });
      expect(request.IsDone()).toBe(true);
      expect(request.GetReturnValue()).toBeUndefined();
      expect(matchesStyleListFilters(doc, family, name, hidden)).toBe(nextHidden);
      expect(matchesStyleListFilters(doc, family, name, all)).toBe(!nextHidden);
    }
    expect(owner.GetDocumentState().isModified).toBe(false);
    expect(doc.GetUndoManager().GetUndoActionCount()).toBe(0);
  },
);

it("extends Custom Styles to include its hidden styles when both filters are selected", /** Checks that Hidden extends the selected mask without adding unrelated hidden builtin styles. @returns Nothing. */ () => {
  const { owner } = fixture();
  const doc = owner.GetDoc();
  const visible = doc.MakeTextFormatColl("Visible custom", doc.GetDfltTextFormatColl());
  const hidden = doc.MakeTextFormatColl("Hidden custom", doc.GetDfltTextFormatColl());
  const builtin = doc.GetTextFormatColl("heading-1");
  hidden.SetHidden(true);
  builtin.SetHidden(true);
  const customOnly = new Set([SfxStyleSearchBits.UserDefined]);
  const customAndHidden = new Set([SfxStyleSearchBits.UserDefined, SfxStyleSearchBits.Hidden]);

  expect(matchesStyleListFilters(doc, 2, visible.GetName(), customAndHidden)).toBe(true);
  expect(matchesStyleListFilters(doc, 2, hidden.GetName(), customAndHidden)).toBe(true);
  expect(matchesStyleListFilters(doc, 2, builtin.GetName(), customAndHidden)).toBe(false);
  expect(matchesStyleListFilters(doc, 2, hidden.GetName(), customOnly)).toBe(false);
});

it("checks physical and pool paragraph styles against the original category masks", /** Verifies lazy category admission and source-mapped HTML and conditional entries. @returns Nothing. */ () => {
  const { owner } = fixture();
  const doc = owner.GetDoc();
  for (const [name, mask, expected] of [
    ["Heading 6", SfxStyleSearchBits.SwChapter, true],
    ["Heading 6", SfxStyleSearchBits.SwHtml, true],
    ["Heading 7", SfxStyleSearchBits.SwHtml, false],
    ["Heading 6", SfxStyleSearchBits.SwText, false],
    ["Body Text", SfxStyleSearchBits.SwText, true],
    ["Body Text", SfxStyleSearchBits.SwCondColl, true],
    ["Block Quotation", SfxStyleSearchBits.SwHtml, true],
    ["Footnote", SfxStyleSearchBits.SwExtra, true],
    ["Heading 6", SfxStyleSearchBits.Auto, false],
  ] as const) {
    expect(matchesStyleListFilters(doc, 2, name, new Set([mask])), name).toBe(expected);
  }
  expect(doc.FindTextFormatColl("heading-6")).toBeUndefined();
  doc.GetTextFormatColl("heading-6");
  expect(matchesStyleListFilters(doc, 2, "Heading 6", new Set([SfxStyleSearchBits.Auto]))).toBe(
    true,
  );

  const customListStyle = doc.MakeTextFormatColl("Imported list style");
  customListStyle.SetPoolFormatId(SwPoolFormatId.COLL_LISTS_BEGIN);
  expect(
    matchesStyleListFilters(doc, 2, "Imported list style", new Set([SfxStyleSearchBits.SwList])),
  ).toBe(true);
  doc.GetDocumentSettingManager().set("HTML_MODE", true);
  expect(
    matchesStyleListFilters(doc, 2, "Block Quotation", new Set([SfxStyleSearchBits.SwChapter])),
  ).toBe(true);
  expect(
    matchesStyleListFilters(doc, 2, "Heading 7", new Set([SfxStyleSearchBits.SwChapter])),
  ).toBe(false);
});

it("uses the live format parent and prunes only hidden leaves from the style hierarchy", /** Checks virtual parent lookup, renamed physical parents, hidden branches and orphan roots. @returns Nothing. */ () => {
  const { owner } = fixture();
  const doc = owner.GetDoc();
  expect(getStyleListParent(doc, 2, "Heading 1")).toBe("Heading");
  expect(doc.FindTextFormatColl("heading")).toBeUndefined();
  const heading = doc.GetTextFormatColl("heading");
  heading.SetFormatName("Renamed Heading");
  heading.SetHidden(true);
  expect(getStyleListParent(doc, 2, "Heading 1")).toBe("Renamed Heading");
  const unused = doc.GetTextFormatColl("heading-2");
  unused.SetHidden(true);
  const names = ["Heading 1", "Heading 2", "Renamed Heading"];
  expect(makeStyleListTree(doc, 2, names, false)).toEqual([
    {
      name: "Renamed Heading",
      hidden: true,
      children: [{ name: "Heading 1", hidden: false, children: [] }],
    },
  ]);
  expect(makeStyleListTree(doc, 2, names, true)[0]?.children).toHaveLength(2);
  expect(makeStyleListTree(doc, 2, ["Heading 1"], false)[0]?.name).toBe("Heading 1");
});

it("edits a named Character style without changing the cursor's style, with rename and item undo", /** Checks actual style identity, independent drafts, original rename history and resetting direct font size to the parent. @returns Completion. */ async () => {
  const { owner, view, dispatch, shell } = fixture();
  const doc = owner.GetDoc();
  const parent = doc.MakeCharFormat("Character parent", doc.GetDfltCharFormat());
  const named = doc.MakeCharFormat("Named character draft", doc.GetDfltCharFormat());
  const dialogs = view.GetDialogController();
  const command = dispatch.Execute(".uno:EditStyle", { Param: named.GetName(), Family: 1 });
  const pending = dialogs.GetSnapshot();
  expect(pending?.request.kind).toBe("character-style");
  if (pending?.request.kind !== "character-style")
    throw new Error("Character style dialog missing");
  const template = pending.request.template;
  const initial = template.initialInput;
  const updates = new SfxItemSet(initial.GetPool(), initial.GetRanges());
  updates.Put(new SvxFontHeightItem(520, 100, RES_CHRATR_FONTSIZE), true);
  const draft = template.createInput("Character parent", updates);
  expect(named.DerivedFrom()).toBe(doc.GetDfltCharFormat());
  expect((draft.Get(RES_CHRATR_FONTSIZE) as SvxFontHeightItem).GetHeight()).toBe(520);
  draft.Dispose();
  expect(template.apply("Renamed character", "Character parent", updates, new Set())).toBe(true);
  updates.Dispose();
  expect(doc.FindCharFormatByName("Renamed character")).toBe(named);
  expect(named.DerivedFrom()).toBe(parent);
  expect((named.GetAttrSet().Get(RES_CHRATR_FONTSIZE) as SvxFontHeightItem).GetHeight()).toBe(520);
  const empty = new SfxItemSet(initial.GetPool(), initial.GetRanges());
  expect(
    template.apply("Renamed character", "Character parent", empty, new Set([RES_CHRATR_FONTSIZE])),
  ).toBe(true);
  empty.Dispose();
  expect(named.GetAttrSet().GetItemIfSet(RES_CHRATR_FONTSIZE, false)).toBeFalsy();
  dialogs.Cancel(pending.id);
  if (command.status === "executed") await command.value;
  expect(named.GetName()).toBe("Renamed character");
  expect(shell.Undo()).toBe(true);
  expect((named.GetAttrSet().Get(RES_CHRATR_FONTSIZE) as SvxFontHeightItem).GetHeight()).toBe(520);
  expect(shell.Undo()).toBe(true);
  expect(named.GetAttrSet().GetItemIfSet(RES_CHRATR_FONTSIZE, false)).toBeFalsy();
  expect(shell.Undo()).toBe(true);
  expect(doc.FindCharFormatByName("Named character draft")).toBe(named);
  expect(named.DerivedFrom()).toBe(parent);
  expect(shell.Redo()).toBe(true);
  expect(doc.FindCharFormatByName("Renamed character")).toBe(named);
});

it("edits the named paragraph owner with a follow style, cancel and native attribute history", /** Checks the immutable style identity, inherited effective values and selection isolation. @returns Completion. */ async () => {
  const { owner, view, dispatch, shell } = fixture();
  const doc = owner.GetDoc();
  const root = doc.GetDfltTextFormatColl();
  const parent = doc.MakeTextFormatColl("Template parent", root);
  parent.SetFormatAttr(new SvxFontHeightItem(360, 100, RES_CHRATR_FONTSIZE));
  const named = doc.MakeTextFormatColl("Template edit", root);
  const dialogs = view.GetDialogController();
  const command = dispatch.Execute(".uno:EditStyle", { Param: named.GetName(), Family: 2 });
  const pending = dialogs.GetSnapshot();
  if (pending?.request.kind !== "paragraph-style") throw new Error("Missing paragraph template.");
  const template = pending.request.template;
  const draft = template.createInput(parent.GetName());
  expect((draft.Get(RES_CHRATR_FONTSIZE) as SvxFontHeightItem).GetHeight()).toBe(360);
  expect(named.DerivedFrom()).toBe(root);
  const changes = new SfxItemSet(draft.GetPool(), draft.GetRanges());
  draft.Dispose();
  changes.Put(new SvxFontHeightItem(520, 100, RES_CHRATR_FONTSIZE), true);
  const organizer = {
    ...template.organizer,
    name: "Template updated",
    parent: parent.GetName(),
    next: "Heading 2",
  };
  expect(template.apply(organizer, changes, new Set())).toBe(true);
  expect(doc.FindTextFormatCollByName(organizer.name)).toBe(named);
  expect(named.DerivedFrom()).toBe(parent);
  expect(named.GetNextTextFormatColl()).toBe(doc.GetTextFormatColl("heading-2"));
  expect(shell.GetActiveParagraph().GetTextFormatColl()).toBe(root);
  changes.ClearItem();
  expect(template.apply(organizer, changes, new Set([RES_CHRATR_FONTSIZE]))).toBe(true);
  expect((named.GetAttrSet().Get(RES_CHRATR_FONTSIZE) as SvxFontHeightItem).GetHeight()).toBe(360);
  changes.Dispose();
  dialogs.Cancel(pending.id);
  if (command.status === "executed") await command.value;
  expect(shell.Undo()).toBe(true);
  expect((named.GetAttrSet().Get(RES_CHRATR_FONTSIZE) as SvxFontHeightItem).GetHeight()).toBe(520);
  expect(shell.Undo()).toBe(true);
  expect(shell.Undo()).toBe(true);
  expect(doc.FindTextFormatCollByName("Template edit")).toBe(named);
});

it("automatically updates the named paragraph style on accepted direct paragraph formatting", /** Checks that the source organizer flag updates existing style clients and groups history. @returns Completion. */ async () => {
  const { owner, view, dispatch, shell } = fixture();
  const doc = owner.GetDoc();
  const style = doc.MakeTextFormatColl("Automatic template", doc.GetDfltTextFormatColl());
  const dialogs = view.GetDialogController();
  const edit = dispatch.Execute(".uno:EditStyle", { Param: style.GetName(), Family: 2 });
  const templateRequest = dialogs.GetSnapshot();
  if (templateRequest?.request.kind !== "paragraph-style") throw new Error("Missing template.");
  const template = templateRequest.request.template;
  const delta = new SfxItemSet(template.initialInput.GetPool(), template.initialInput.GetRanges());
  expect(template.apply({ ...template.organizer, autoUpdate: true }, delta, new Set())).toBe(true);
  dialogs.Cancel(templateRequest.id);
  delta.Dispose();
  if (edit.status === "executed") await edit.value;
  expect(shell.SetParagraphStyle(style.id)).toBe(true);
  const editCurrent = dispatch.Execute(".uno:EditStyle");
  const current = dialogs.GetSnapshot();
  if (current?.request.kind !== "paragraph-style") throw new Error("Missing current style.");
  expect(current.request.template.organizer.name).toBe(style.GetName());
  dialogs.Cancel(current.id);
  if (editCurrent.status === "executed") await editCurrent.value;
  const paragraph = shell.GetActiveParagraph();
  const command = dispatch.Execute(".uno:ParagraphDialog");
  const request = dialogs.GetSnapshot();
  if (request?.request.kind !== "paragraph") throw new Error("Missing direct paragraph dialog.");
  const original = request.request.initialValue;
  const items = new SfxItemSet(
    request.request.pageInput.GetPool(),
    request.request.pageInput.GetRanges(),
  );
  expect(
    dialogs.Complete(request.id, {
      paragraphFormat: { ...original, upperPt: 24 },
      paragraphFormatChanged: true,
      pageItems: items,
      paintLineNumbers: request.request.paintLineNumbers,
    }),
  ).toBe(true);
  if (command.status === "executed") expect(await command.value).toBe(true);
  items.Dispose();
  expect(paragraph.GetpSwAttrSet()?.GetItemIfSet(RES_UL_SPACE, false)).toBeFalsy();
  expect((style.GetAttrSet().GetItemIfSet(RES_UL_SPACE, false) as SvxULSpaceItem).GetUpper()).toBe(
    480,
  );
  expect(shell.Undo()).toBe(true);
  expect(style.GetAttrSet().GetItemIfSet(RES_UL_SPACE, false)).toBeFalsy();
  expect(shell.GetTextShell().GetParagraphFormat().upperPt).toBe(original.upperPt);
});
