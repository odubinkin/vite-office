/** @fileoverview Verifies original selected Writer anchor slots, retained fly markers and format history. */
import { assert, expect, it } from "vitest";
import { VertOrientation } from "../../../../offapi/com/sun/star/text/VertOrientation";
import { RelOrientation } from "../../../../offapi/com/sun/star/text/RelOrientation";
import { SfxItemSet } from "../../../../svl/inc/itemset";
import { RndStdIds } from "../../../../svx/inc/swframetypes";
import { Size } from "../../../../tools/inc/gen";
import { Graphic } from "../../../../vcl/source/gdi/graph";
import { createWriterDocumentSession } from "../../../browser/composition/writer-module";
import { SwFormatVertOrient } from "../../../inc/fmtornt";
import {
  CH_TXTATR_BREAKWORD,
  RES_FRMATR_BEGIN,
  RES_FRMATR_END,
  RES_PROTECT,
} from "../../../inc/hintids";
import { SvxProtectItem } from "../../../../editeng/source/items/frmitems";
import {
  getWriterPopupMenuPlacements,
  WRITER_COMMAND_IDS as ids,
} from "../../../uiconfig/swriter/menubar/menubar-commands";
import { SwPaM, SwPosition } from "../../core/crsr/pam";
import { MakeFlySection } from "../../core/doc/doclay";

it("changes a graphic to inline and back while retaining its native object and synchronized history", /** Checks marker ownership, direct orientation and both undo directions at an actual text position. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const before = shell.GetActiveParagraph();
  const after = doc.nodes.MakeTextNode("abcd");
  const position = new SwPosition(before);
  const range = new SwPaM(position);
  const items = new SfxItemSet(doc.GetAttrPool(), [[RES_FRMATR_BEGIN, RES_FRMATR_END - 1]]);
  const vert = new SwFormatVertOrient(273, VertOrientation.NONE, RelOrientation.PRINT_AREA);
  let hitOffset = 2;
  const disconnect = shell.SetFlyNavigationLayout({
    /** Returns the native object origin. @returns Represented position. */
    GetFramePosition: () => ({ x: 22, y: 105 }),
    /** Returns the destination layout hit. @returns Mounted paragraph and offset. */
    GetAnchorPosition: () => ({ node: after, offset: hitOffset }),
    /** This fixture does not move the text caret. @returns No separate position. */
    GetCursorPosition: () => undefined,
  });
  try {
    items.Put(vert);
    const graphic = doc
      .GetDocumentContentOperationsManager()
      .InsertGraphic(
        range,
        new Graphic(new Uint8Array([137, 80, 78, 71]), "image/png", new Size(100, 100)),
        items,
      );
    const section = graphic.GetContent().GetContentIdx()?.GetNode();
    expect(view.QueryState(ids.anchorMenu).enabled).toBe(false);
    expect(shell.GotoFly(graphic)).toBe(true);
    expect(view.QueryState(ids.anchorToParagraph)).toMatchObject({ enabled: true, checked: true });
    expect(view.QueryState(ids.anchorToFrame).enabled).toBe(false);
    expect(view.Execute(ids.anchorAsCharacter)).toMatchObject({ value: true });
    expect(graphic.GetAnchor().GetAnchorId()).toBe(RndStdIds.FLY_AS_CHAR);
    expect(graphic.GetAnchor().GetAnchorContentOffset()).toBe(2);
    expect(after.GetText()).toBe(`ab${CH_TXTATR_BREAKWORD}cd`);
    expect(after.GetpSwpHints()?.GetTextAttrForCharAt(2)?.GetAttr().GetFrameFormat()).toBe(graphic);
    expect(graphic.GetVertOrient().GetVertOrient()).toBe(VertOrientation.CENTER);
    expect(graphic.GetVertOrient().GetPos()).toBe(273);
    expect(shell.Undo()).toBe(true);
    expect(graphic.GetAnchor().GetAnchorNode()).toBe(before);
    expect(graphic.GetAnchor().GetAnchorId()).toBe(RndStdIds.FLY_AT_PARA);
    expect(graphic.GetVertOrient().equals(vert)).toBe(true);
    expect(after.GetText()).toBe("abcd");
    expect(shell.Redo()).toBe(true);
    expect(after.GetpSwpHints()?.GetTextAttrForCharAt(2)?.GetAttr().GetFrameFormat()).toBe(graphic);
    expect(view.Execute(ids.anchorToCharacter)).toMatchObject({ value: true });
    expect(graphic.GetAnchor().GetAnchorId()).toBe(RndStdIds.FLY_AT_CHAR);
    expect(graphic.GetAnchor().GetAnchorContentOffset()).toBe(2);
    expect(after.GetText()).toBe("abcd");
    expect(doc.GetSpzFrameFormats().IsAlive(graphic)).toBe(true);
    expect(graphic.GetContent().GetContentIdx()?.GetNode()).toBe(section);
    expect(shell.Undo()).toBe(true);
    expect(graphic.GetAnchor().GetAnchorId()).toBe(RndStdIds.FLY_AS_CHAR);
    expect(after.GetpSwpHints()?.GetTextAttrForCharAt(2)?.GetAttr().GetFrameFormat()).toBe(graphic);
    expect(shell.Redo()).toBe(true);
    expect(after.GetText()).toBe("abcd");
    expect(shell.GetSelectedFlyFrame()).toBe(graphic);

    // Native undo registers the stored at-character position before erasing the inline marker.
    hitOffset = 1;
    expect(view.Execute(ids.anchorAsCharacter)).toMatchObject({ value: true });
    expect(after.GetText()).toBe(`a${CH_TXTATR_BREAKWORD}bcd`);
    expect(shell.Undo()).toBe(true);
    expect(after.GetText()).toBe("abcd");
    expect(graphic.GetAnchor().GetAnchorId()).toBe(RndStdIds.FLY_AT_CHAR);
    expect(graphic.GetAnchor().GetAnchorContentOffset()).toBe(1);
  } finally {
    disconnect();
    vert.Dispose();
    items.Dispose();
    range.Dispose();
    position.Dispose();
    session.Close();
  }
});

it("binds the original Anchor popup radio order and respects selected-frame protection", /** Checks source placement and text-frame admission. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const node = shell.GetActiveParagraph();
  const position = new SwPosition(node);
  const items = new SfxItemSet(doc.GetAttrPool(), [[RES_FRMATR_BEGIN, RES_FRMATR_END - 1]]);
  const protect = new SvxProtectItem(RES_PROTECT);
  try {
    for (const popup of ["frame", "graphic"]) {
      expect(
        getWriterPopupMenuPlacements(popup)?.find(
          /** Finds the actual submenu controller placement. @param item - Native item. @returns Whether matched. */
          (item) => item.kind === "submenu" && item.commandId === ids.anchorMenu,
        ),
      ).toMatchObject({
        kind: "submenu",
        label: "Anchor",
        items: [
          { commandId: ids.anchorToParagraph, label: "To Paragraph" },
          { commandId: ids.anchorToCharacter, label: "To Character" },
          { commandId: ids.anchorAsCharacter, label: "As Character" },
          { commandId: ids.anchorToFrame, label: "To Frame" },
        ],
      });
    }
    const frame = MakeFlySection(doc, RndStdIds.FLY_AT_PARA, position, items);
    assert(frame);
    expect(shell.GotoFly(frame)).toBe(true);
    expect(view.QueryState(ids.anchorAsCharacter).enabled).toBe(true);
    expect(view.Execute(ids.anchorToCharacter)).toMatchObject({ value: true });
    expect(frame.GetAnchor().GetAnchorNode()).toBe(node);
    expect(view.QueryState(ids.anchorToCharacter).checked).toBe(true);
    const content = frame.GetContent().GetContentIdx()?.GetNode();
    expect(view.Execute(ids.anchorAsCharacter)).toMatchObject({ value: true });
    expect(node.GetText()).toBe(CH_TXTATR_BREAKWORD);
    expect(node.GetpSwpHints()?.GetTextAttrForCharAt(0)?.GetAttr().GetFrameFormat()).toBe(frame);
    expect(frame.GetContent().GetContentIdx()?.GetNode()).toBe(content);
    expect(shell.Undo()).toBe(true);
    expect(frame.GetAnchor().GetAnchorId()).toBe(RndStdIds.FLY_AT_CHAR);
    expect(node.GetText()).toBe("");
    protect.SetPosProtect(true);
    frame.SetFormatAttr(protect);
    expect(view.QueryState(ids.anchorMenu).enabled).toBe(true);
    expect(view.QueryState(ids.anchorToParagraph).enabled).toBe(true);
    expect(view.Execute(ids.anchorToParagraph)).toMatchObject({ value: true });
  } finally {
    protect.Dispose();
    items.Dispose();
    position.Dispose();
    session.Close();
  }
});

it("anchors a selected nested fly to its containing section and refuses cyclic ownership", /** Checks an original frame-bound owner, protection, conversion, and native history. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const position = new SwPosition(shell.GetActiveParagraph());
  const items = new SfxItemSet(doc.GetAttrPool(), [[RES_FRMATR_BEGIN, RES_FRMATR_END - 1]]);
  const protect = new SvxProtectItem(RES_PROTECT);
  try {
    const child = MakeFlySection(doc, RndStdIds.FLY_AT_PARA, position, items);
    const parent = MakeFlySection(doc, RndStdIds.FLY_AT_PARA, position, items);
    const parentStart = parent.GetContent().GetContentIdx()?.GetNode();
    const childStart = child.GetContent().GetContentIdx()?.GetNode();
    assert(parentStart?.IsStartNode() && childStart?.IsStartNode());
    const text = doc
      .GetNodes()
      .at(parentStart.GetIndex() + 1)
      .GetTextNode();
    assert(text);
    let hit = parentStart;
    const disposeLayout = shell.SetFlyNavigationLayout({
      GetFramePosition:
        /** Gives the native fly a mounted device position. @returns Device point. */ () => ({
          x: 0,
          y: 0,
        }),
      GetCursorPosition: /** Leaves the caret unaltered. @returns Nothing. */ () => undefined,
      GetFrameAnchor:
        /** Gives the shell the physically containing fly section. @returns Actual fly section. */ () =>
          hit,
      GetAnchorPosition:
        /** Places the restored text anchor inside the parent fly. @returns Native text coordinate. */ () => ({
          node: text,
          offset: 0,
        }),
    });
    try {
      assert(shell.GotoFly(child));
      expect(view.QueryState(ids.anchorToFrame)).toMatchObject({ enabled: true, checked: false });
      expect(view.Execute(ids.anchorToFrame)).toMatchObject({ value: true });
      expect(child.GetAnchor().GetAnchorNode()).toBe(parentStart);
      expect(child.GetAnchor().GetAnchorId()).toBe(RndStdIds.FLY_AT_FLY);
      expect(view.QueryState(ids.anchorToFrame).checked).toBe(true);
      expect(shell.CanDeleteFly(child)).toBe(true);
      expect(shell.CanDeleteFly(parent)).toBe(false);
      expect(shell.Undo()).toBe(true);
      expect(child.GetAnchor().GetAnchorNode()).toBe(position.GetNode());
      expect(shell.Redo()).toBe(true);
      expect(child.GetAnchor().GetAnchorNode()).toBe(parentStart);
      expect(view.Execute(ids.anchorToCharacter)).toMatchObject({ value: true });
      expect(child.GetAnchor().GetAnchorNode()).toBe(text);
      expect(shell.Undo()).toBe(true);
      expect(child.GetAnchor().GetAnchorNode()).toBe(parentStart);
      expect(shell.DelRight()).toBe(true);
      expect(doc.GetSpzFrameFormats().IsAlive(child)).toBe(false);
      expect(shell.Undo()).toBe(true);
      expect(doc.GetSpzFrameFormats().IsAlive(child)).toBe(true);
      expect(child.GetAnchor().GetAnchorNode()).toBe(parentStart);

      assert(shell.GotoFly(parent));
      hit = childStart;
      expect(view.QueryState(ids.anchorToFrame).enabled).toBe(false);
      assert(shell.GotoFly(child));
      protect.SetContentProtect(true);
      parent.SetFormatAttr(protect);
      expect(view.QueryState(ids.anchorToFrame).enabled).toBe(false);
    } finally {
      disposeLayout();
    }
  } finally {
    protect.Dispose();
    items.Dispose();
    position.Dispose();
    session.Close();
  }
});
