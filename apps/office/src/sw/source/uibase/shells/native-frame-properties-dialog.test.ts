/** @fileoverview Verifies native FrameDialog admission and one pooled format/anchor history action. */
import { assert, expect, it } from "vitest";
import { SdrTextVertAdjust as A } from "../../../../svx/inc/sdtaitm";
import { SvxShadowLocation } from "../../../../editeng/inc/svxenum";
import { SvxShadowItem } from "../../../../editeng/source/items/frmitems.shadow";
import { SvxFrameDirection } from "../../../../editeng/inc/frmdir";
import { FillStyle } from "../../../../offapi/com/sun/star/drawing/FillStyle";
import { SfxItemSet } from "../../../../svl/inc/itemset";
import { RndStdIds } from "../../../../svx/inc/swframetypes";
import { XFillStyleItem } from "../../../../svx/inc/xfillit0";
import { XATTR_FILLSTYLE } from "../../../../svx/inc/xdef";
import { createWriterDocumentSession } from "../../../browser/composition/writer-module";
import { RES_SHADOW } from "../../../inc/hintids";
import { SwFrameSize } from "../../../inc/fmtfsize";
import { WRITER_COMMAND_IDS } from "../../../uiconfig/swriter/menubar/menubar-commands";
import { aFrameFormatSetRange } from "../../core/bastyp/init";
import { SwPosition } from "../../core/crsr/pam";
import { MakeFlySection } from "../../core/doc/doclay";
import { SwFlyFrameFormat } from "../../core/layout/atrfrm";
import { readOdtDocument } from "../../filter/xml/swxml";
import { writeOdtDocument } from "../../filter/xml/wrtxml";
import { FillFramePageItemSet, ResetFramePage } from "../../ui/frmdlg/frmpage";

it("applies geometry, protection, direction, appearance and anchor as one native frame change", /** Checks pooled item exchange, unchanged defaults, and selection identity over Undo and Redo. @returns Completion. */ async () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const position = new SwPosition(shell.GetActiveParagraph());
  const items = new SfxItemSet(doc.GetAttrPool(), aFrameFormatSetRange);
  const command = WRITER_COMMAND_IDS.frameDialog;
  const dialogs = view.GetDialogController();
  try {
    expect(view.QueryState(command).enabled).toBe(false);
    const frame = MakeFlySection(doc, RndStdIds.FLY_AT_PARA, position, items);
    assert(shell.GotoFly(frame));
    expect(view.QueryState(command).enabled).toBe(true);
    const dispatch = view.Execute(command);
    assert(dispatch.status === "executed");
    const pending = dialogs.GetSnapshot();
    assert(pending?.request.kind === "frame-properties");
    const input = pending.request.input;
    const before = ResetFramePage(input);
    FillFramePageItemSet(input, before, items);
    expect(items.Count()).toBe(0);
    FillFramePageItemSet(
      input,
      {
        ...before,
        width: 4500,
        height: 2200,
        heightType: SwFrameSize.Minimum,
        protectContent: true,
        direction: SvxFrameDirection.Horizontal_RL_TB,
      },
      items,
    );
    items.Put(new XFillStyleItem(FillStyle.SOLID), true);
    const shadow = new SvxShadowItem(RES_SHADOW);
    shadow.SetLocation(SvxShadowLocation.BottomRight);
    shadow.SetWidth(180);
    items.Put(shadow, true);
    expect(
      dialogs.Complete(pending.id, { attributes: items.Clone(), anchor: RndStdIds.FLY_AS_CHAR }),
    ).toBe(true);
    await expect(dispatch.value).resolves.toBe(true);
    expect(frame.GetFrameSize().GetWidth()).toBe(4500);
    expect(frame.GetFrameSize().GetHeightSizeType()).toBe(SwFrameSize.Minimum);
    expect(frame.GetProtect().IsContentProtected()).toBe(true);
    expect(frame.GetFrameDir().GetValue()).toBe(SvxFrameDirection.Horizontal_RL_TB);
    expect((frame.GetAttrSet().Get(XATTR_FILLSTYLE) as XFillStyleItem).GetValue()).toBe(
      FillStyle.SOLID,
    );
    expect(frame.GetAnchor().GetAnchorId()).toBe(RndStdIds.FLY_AS_CHAR);
    expect(shell.Undo()).toBe(true);
    expect(shell.GetSelectedFlyFrame()).toBe(frame);
    expect(frame.GetFrameSize().GetWidth()).toBe(before.width);
    expect(frame.GetProtect().IsContentProtected()).toBe(before.protectContent);
    expect(frame.GetAnchor().GetAnchorId()).toBe(before.anchor);
    expect(shell.Redo()).toBe(true);
    expect(frame.GetFrameSize().GetWidth()).toBe(4500);
    expect(frame.GetAnchor().GetAnchorId()).toBe(RndStdIds.FLY_AS_CHAR);

    const metadata = { title: "Frame properties" };
    const saved = (await readOdtDocument(await writeOdtDocument(doc, metadata), metadata)).document;
    try {
      const reopened = saved.GetSpzFrameFormats().FindFormatByName(frame.GetName());
      assert(reopened instanceof SwFlyFrameFormat);
      expect(reopened.GetAnchor().GetAnchorId()).toBe(RndStdIds.FLY_AS_CHAR);
      expect(reopened.GetProtect().IsContentProtected()).toBe(true);
      expect(reopened.GetFrameSize().GetWidth()).toBe(4500);
      expect(reopened.GetFrameDir().GetValue()).toBe(SvxFrameDirection.Horizontal_RL_TB);
      const restoredShadow = reopened.GetAttrSet().Get(RES_SHADOW) as SvxShadowItem;
      expect(restoredShadow.GetLocation()).toBe(SvxShadowLocation.BottomRight);
      expect(restoredShadow.GetWidth()).toBe(180);
    } finally {
      saved.Dispose();
    }

    const stale = view.Execute(command);
    assert(stale.status === "executed");
    const staleRequest = dialogs.GetSnapshot();
    assert(staleRequest?.request.kind === "frame-properties");
    shell.UnselectFrame();
    dialogs.Complete(staleRequest.id, { attributes: items.Clone(), anchor: RndStdIds.FLY_AT_CHAR });
    await expect(stale.value).resolves.toBe(false);
    expect(frame.GetAnchor().GetAnchorId()).toBe(RndStdIds.FLY_AS_CHAR);

    const start = frame.GetContent().GetContentIdx()?.GetNode();
    assert(start?.IsStartNode());
    const parentText = doc
      .GetNodes()
      .at(start.GetIndex() + 1)
      .GetTextNode();
    assert(parentText);
    const childPosition = new SwPosition(parentText);
    const blank = new SfxItemSet(doc.GetAttrPool(), aFrameFormatSetRange);
    try {
      const child = MakeFlySection(doc, RndStdIds.FLY_AT_PARA, childPosition, blank);
      const childStart = child.GetContent().GetContentIdx()?.GetNode();
      assert(childStart?.IsStartNode());
      const childText = doc
        .GetNodes()
        .at(childStart.GetIndex() + 1)
        .GetTextNode();
      assert(childText);
      childPosition.Assign(childText, 0);
      const descendant = MakeFlySection(doc, RndStdIds.FLY_AT_PARA, childPosition, blank);
      assert(shell.GotoFly(descendant));
      expect(view.QueryState(command).enabled).toBe(false);
      expect(view.QueryState(WRITER_COMMAND_IDS.textWrap).enabled).toBe(false);
    } finally {
      blank.Dispose();
      childPosition.Dispose();
    }
  } finally {
    items.Dispose();
    position.Dispose();
    session.Close();
  }
});

it("uses the physical frame page for native Page reanchoring, properties and deletion", /** Ports the page-anchor undo invariant to the native Writer text frame path. @returns Completion. */ async () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const position = new SwPosition(shell.GetActiveParagraph());
  const items = new SfxItemSet(doc.GetAttrPool(), aFrameFormatSetRange);
  const disposeDevice = shell.SetFlyNavigationLayout({
    /** Exposes the actual frame position for native selection. @returns Device origin. */ GetFramePosition:
      () => ({ x: 400, y: 3000 }),
    /** Reports the one-based physical page. @returns Page number. */ GetPageNumber: () => 2,
    /** The original frame represents the current layout selection. @returns No separate caret. */ GetCursorPosition:
      () => undefined,
  });
  try {
    const frame = MakeFlySection(doc, RndStdIds.FLY_AT_PARA, position, items);
    expect(shell.GotoFly(frame)).toBe(true);
    const direct = WRITER_COMMAND_IDS.anchorToPage;
    expect(view.QueryState(direct)).toMatchObject({ enabled: true, checked: false });
    expect(view.Execute(direct)).toMatchObject({ value: true });
    expect(frame.GetAnchor().GetPageNum()).toBe(2);
    expect(frame.GetAnchor().GetAnchorNode()).toBeNull();
    expect(view.QueryState(direct)).toMatchObject({ enabled: true, checked: true });
    expect(shell.Undo()).toBe(true);
    expect(frame.GetAnchor().GetAnchorId()).toBe(RndStdIds.FLY_AT_PARA);
    expect(shell.Redo()).toBe(true);
    expect(frame.GetAnchor().GetPageNum()).toBe(2);

    const dialogs = view.GetDialogController();
    const dispatch = view.Execute(WRITER_COMMAND_IDS.frameDialog);
    assert(dispatch.status === "executed");
    const pending = dialogs.GetSnapshot();
    assert(pending?.request.kind === "frame-properties");
    const original = ResetFramePage(pending.request.input);
    expect(original.anchor).toBe(RndStdIds.FLY_AT_PAGE);
    FillFramePageItemSet(pending.request.input, original, items);
    expect(items.Count()).toBe(0);
    dialogs.Complete(pending.id, { attributes: items.Clone(), anchor: original.anchor });
    await expect(dispatch.value).resolves.toBe(false);

    expect(shell.DelRight()).toBe(true);
    expect(doc.GetSpzFrameFormats().IsAlive(frame)).toBe(false);
    expect(shell.Undo()).toBe(true);
    expect(shell.GetSelectedFlyFrame()).toBe(frame);
    expect(frame.GetAnchor().GetPageNum()).toBe(2);
    expect(shell.Redo()).toBe(true);
    expect(doc.GetSpzFrameFormats().IsAlive(frame)).toBe(false);
  } finally {
    disposeDevice();
    items.Dispose();
    position.Dispose();
    session.Close();
  }
});

it("applies the native Print and content-alignment flags and resolves occupied frame names", /** Checks native defaults, attribute history, ODT, and the post-format name path. @returns Completion. */ async () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const position = new SwPosition(shell.GetActiveParagraph());
  const items = new SfxItemSet(doc.GetAttrPool(), aFrameFormatSetRange);
  const dialogs = view.GetDialogController();
  try {
    const insert = view.Execute(WRITER_COMMAND_IDS.insertFrame);
    assert(insert.status === "executed");
    const newFrame = dialogs.GetSnapshot();
    assert(newFrame?.request.kind === "frame-properties");
    expect(ResetFramePage(newFrame.request.input)).toMatchObject({
      frameName: "Frame1",
      print: true,
      contentAlignment: A.TOP,
    });
    dialogs.Cancel(newFrame.id);
    await expect(insert.value).resolves.toBe(false);

    const frame = MakeFlySection(doc, RndStdIds.FLY_AT_PARA, position, items);
    const other = MakeFlySection(doc, RndStdIds.FLY_AT_PARA, position, items);
    expect(shell.GotoFly(frame)).toBe(true);
    const request = view.Execute(WRITER_COMMAND_IDS.frameDialog);
    assert(request.status === "executed");
    const pending = dialogs.GetSnapshot();
    assert(pending?.request.kind === "frame-properties");
    const input = pending.request.input;
    const draft = { ...ResetFramePage(input), print: false, contentAlignment: A.BOTTOM };
    FillFramePageItemSet(input, draft, items);
    dialogs.Complete(pending.id, { attributes: items.Clone(), anchor: draft.anchor });
    await expect(request.value).resolves.toBe(true);
    expect(frame.GetPrint().GetValue()).toBe(false);
    expect(frame.GetTextVertAdjust().GetValue()).toBe(A.BOTTOM);
    expect(shell.Undo()).toBe(true);
    expect(frame.GetPrint().GetValue()).toBe(true);
    expect(frame.GetTextVertAdjust().GetValue()).toBe(A.TOP);
    expect(shell.Redo()).toBe(true);

    const metadata = { title: "Frame options" };
    const reopened = (await readOdtDocument(await writeOdtDocument(doc, metadata), metadata))
      .document;
    try {
      const saved = reopened.GetSpzFrameFormats().FindFormatByName(frame.GetName());
      assert(saved instanceof SwFlyFrameFormat);
      expect(saved.GetPrint().GetValue()).toBe(false);
      expect(saved.GetTextVertAdjust().GetValue()).toBe(A.BOTTOM);
    } finally {
      reopened.Dispose();
    }

    const name = view.Execute(WRITER_COMMAND_IDS.frameDialog);
    assert(name.status === "executed");
    const nameRequest = dialogs.GetSnapshot();
    assert(nameRequest?.request.kind === "frame-properties");
    const history = doc.GetUndoManager().GetUndoActionCount();
    dialogs.Complete(nameRequest.id, {
      attributes: items.Clone(false),
      anchor: RndStdIds.FLY_AT_PARA,
      frameName: other.GetName(),
    });
    await expect(name.value).resolves.toBe(true);
    expect(frame.GetName()).toBe("Frame3");
    expect(doc.GetSpzFrameFormats().FindFormatByName("Frame3")).toBe(frame);
    expect(doc.GetUndoManager().GetUndoActionCount()).toBe(history);
    expect(shell.Undo()).toBe(true);
    expect(frame.GetName()).toBe("Frame3");
    expect(frame.GetPrint().GetValue()).toBe(false);
    expect(frame.GetTextVertAdjust().GetValue()).toBe(A.BOTTOM);
  } finally {
    items.Dispose();
    position.Dispose();
    session.Close();
  }
});
