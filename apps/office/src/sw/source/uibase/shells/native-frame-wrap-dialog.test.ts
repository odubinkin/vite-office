/** @fileoverview Verifies native Wrap page state, lifetime and item-set history from the selected Writer shell. */
import { assert, expect, it } from "vitest";
import { WrapTextMode as W } from "../../../../offapi/com/sun/star/text/WrapTextMode";
import { SfxItemSet } from "../../../../svl/inc/itemset";
import { RndStdIds } from "../../../../svx/inc/swframetypes";
import { Size } from "../../../../tools/inc/gen";
import { Graphic } from "../../../../vcl/source/gdi/graph";
import { createWriterDocumentSession } from "../../../browser/composition/writer-module";
import { SwFormatAnchor } from "../../../inc/fmtanchr";
import { RES_FRMATR_BEGIN, RES_FRMATR_END } from "../../../inc/hintids";
import { WRITER_COMMAND_IDS } from "../../../uiconfig/swriter/menubar/menubar-commands";
import { SwPaM, SwPosition } from "../../core/crsr/pam";
import {
  ChangeWrapSpacing,
  FillWrapItemSet,
  IsAnchorOnlyEnabled,
  IsContourEnabled,
  IsWrapModeEnabled,
  ResetWrapPage,
} from "../../ui/frmdlg/wrap";

it("applies the accepted Wrap items for a selected graphic with one undo action", /** Exercises the original TextWrap request and reused history owner. @returns Completion. */ async () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const point = new SwPosition(shell.GetActiveParagraph());
  const range = new SwPaM(point);
  const dialogs = view.GetDialogController();
  const command = WRITER_COMMAND_IDS.textWrap;
  try {
    const graphic = doc
      .GetDocumentContentOperationsManager()
      .InsertGraphic(
        range,
        new Graphic(new Uint8Array([137, 80, 78, 71]), "image/png", new Size(100, 100)),
      );
    expect(view.QueryState(command).enabled).toBe(false);
    expect(shell.GotoFly(graphic)).toBe(true);
    expect(view.QueryState(command).enabled).toBe(true);
    const dispatch = view.Execute(command);
    assert(dispatch.status === "executed");
    const pending = dialogs.GetSnapshot();
    assert(pending?.request.kind === "frame-wrap");
    const input = pending.request.input;
    expect(input.graphic).toBe(true);
    const before = ResetWrapPage(input);
    expect(IsAnchorOnlyEnabled(input, W.PARALLEL)).toBe(true);
    expect(IsContourEnabled(input, W.PARALLEL)).toBe(true);
    expect(IsContourEnabled(input, W.THROUGH)).toBe(false);
    const draft = ChangeWrapSpacing(
      input,
      {
        ...before,
        mode: W.THROUGH,
        transparent: true,
        overlap: false,
        anchorOnly: true,
      },
      "left",
      480,
    );
    expect(draft.left).toBe(480);
    const output = FillWrapItemSet(input, draft);
    expect(dialogs.Complete(pending.id, { attributes: output })).toBe(true);
    await expect(dispatch.value).resolves.toBe(true);
    expect(graphic.GetSurround().GetSurround()).toBe(W.THROUGH);
    expect(graphic.GetSurround().IsAnchorOnly()).toBe(true);
    expect(graphic.GetOpaque().GetValue()).toBe(false);
    expect(graphic.GetLRSpace().ResolveLeft()).toBe(480);
    expect(graphic.GetWrapInfluenceOnObjPos().GetAllowOverlap()).toBe(false);
    expect(shell.Undo()).toBe(true);
    expect(shell.GetSelectedFlyFrame()).toBe(graphic);
    expect(graphic.GetSurround().GetSurround()).toBe(before.mode);
    expect(graphic.GetLRSpace().ResolveLeft()).toBe(before.left);
    expect(graphic.GetWrapInfluenceOnObjPos().GetAllowOverlap()).toBe(before.overlap);
    expect(shell.Redo()).toBe(true);
    expect(graphic.GetLRSpace().ResolveLeft()).toBe(480);

    const canceled = view.Execute(command);
    assert(canceled.status === "executed");
    const second = dialogs.GetSnapshot();
    assert(second?.request.kind === "frame-wrap");
    expect(dialogs.Cancel(second.id)).toBe(true);
    await expect(canceled.value).resolves.toBe(false);
    expect(graphic.GetLRSpace().ResolveLeft()).toBe(480);

    const off = view.Execute(command);
    assert(off.status === "executed");
    const offPage = dialogs.GetSnapshot();
    assert(offPage?.request.kind === "frame-wrap");
    const offInput = offPage.request.input;
    const offDraft = { ...ResetWrapPage(offInput), mode: W.NONE };
    expect(offDraft.anchorOnly).toBe(true);
    expect(dialogs.Complete(offPage.id, { attributes: FillWrapItemSet(offInput, offDraft) })).toBe(
      true,
    );
    await expect(off.value).resolves.toBe(true);
    expect(graphic.GetSurround().IsAnchorOnly()).toBe(true);

    const reopened = view.Execute(command);
    assert(reopened.status === "executed");
    const reopenedPage = dialogs.GetSnapshot();
    assert(reopenedPage?.request.kind === "frame-wrap");
    expect(ResetWrapPage(reopenedPage.request.input).anchorOnly).toBe(false);
    dialogs.Cancel(reopenedPage.id);
    await expect(reopened.value).resolves.toBe(false);
  } finally {
    range.Dispose();
    point.Dispose();
    session.Close();
  }
});

it("keeps the Wrap dialog available for inline graphics with its mode controls disabled", /** Covers the original as-character page admission and stale selection guard. @returns Completion. */ async () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const point = new SwPosition(shell.GetActiveParagraph());
  const range = new SwPaM(point);
  const items = new SfxItemSet(doc.GetAttrPool(), [[RES_FRMATR_BEGIN, RES_FRMATR_END - 1]]);
  const anchor = new SwFormatAnchor(RndStdIds.FLY_AS_CHAR);
  try {
    anchor.SetAnchor(point);
    items.Put(anchor);
    const graphic = doc
      .GetDocumentContentOperationsManager()
      .InsertGraphic(
        range,
        new Graphic(new Uint8Array([137, 80, 78, 71]), "image/png", new Size(100, 100)),
        items,
      );
    expect(shell.GotoFly(graphic)).toBe(true);
    const dispatch = view.Execute(WRITER_COMMAND_IDS.textWrap);
    const dialogs = view.GetDialogController();
    assert(dispatch.status === "executed");
    const pending = dialogs.GetSnapshot();
    assert(pending?.request.kind === "frame-wrap");
    const input = pending.request.input;
    expect(input.anchor).toBe(RndStdIds.FLY_AS_CHAR);
    expect(IsWrapModeEnabled(input, W.PARALLEL)).toBe(false);
    expect(IsAnchorOnlyEnabled(input, W.PARALLEL)).toBe(false);
    expect(IsContourEnabled(input, W.PARALLEL)).toBe(false);
    const before = ResetWrapPage(input);
    const output = FillWrapItemSet(input, { ...before, top: 180 });
    expect(shell.UnselectFrame()).toBe(true);
    expect(dialogs.Complete(pending.id, { attributes: output })).toBe(true);
    await expect(dispatch.value).resolves.toBe(false);
    expect(graphic.GetULSpace().GetUpper()).toBe(before.top);
  } finally {
    anchor.Dispose();
    items.Dispose();
    range.Dispose();
    point.Dispose();
    session.Close();
  }
});
