/** @fileoverview Verifies native selection, slot state and retained fly-format undo for Writer Wrap. */
import { assert, expect, it, vi } from "vitest";
import { Graphic } from "../../../../vcl/source/gdi/graph";
import { Size } from "../../../../tools/inc/gen";
import { RndStdIds } from "../../../../svx/inc/swframetypes";
import { WrapTextMode } from "../../../../offapi/com/sun/star/text/WrapTextMode";
import { SfxItemSet } from "../../../../svl/source/items/itemset";
import { SvxProtectItem } from "../../../../editeng/source/items/frmitems";
import { SvxOpaqueItem } from "../../../../editeng/inc/opaqitem";
import { createWriterDocumentSession } from "../../../browser/composition/writer-module";
import { RES_FRMATR_BEGIN, RES_FRMATR_END, RES_OPAQUE, RES_PROTECT } from "../../../inc/hintids";
import { SwFormatAnchor } from "../../../inc/fmtanchr";
import { WRITER_COMMAND_IDS } from "../../../uiconfig/swriter/menubar/menubar-commands";
import { SwPaM, SwPosition } from "../../core/crsr/pam";
import { MakeFlySection } from "../../core/doc/doclay";

it("dispatches native wrap for the selected image and restores both items with undo", /** Checks the original graphic popup, toggle state and format identity. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const point = new SwPosition(shell.GetActiveParagraph());
  const range = new SwPaM(point);
  const commands = WRITER_COMMAND_IDS;
  try {
    const picture = shell
      .GetDoc()
      .GetDocumentContentOperationsManager()
      .InsertGraphic(
        range,
        new Graphic(new Uint8Array([137, 80, 78, 71]), "image/png", new Size(100, 100)),
      );
    expect(view.QueryState(commands.wrapOn).enabled).toBe(false);
    expect(shell.GotoFly(picture)).toBe(true);
    const popup = vi.fn();
    view.GetViewFrame().GetDispatcher().ExecutePopup(popup);
    expect(popup).toHaveBeenCalledWith("graphic");
    expect(view.Execute(commands.wrapOff)).toMatchObject({ value: true });
    expect(picture.GetSurround().GetSurround()).toBe(WrapTextMode.NONE);
    expect(view.QueryState(commands.wrapOff).checked).toBe(true);
    expect(view.QueryState(commands.wrapContour).enabled).toBe(false);
    expect(view.Execute(commands.wrapAnchorOnly)).toMatchObject({ value: true });
    expect(picture.GetSurround().GetSurround()).toBe(WrapTextMode.PARALLEL);
    expect(picture.GetSurround().IsAnchorOnly()).toBe(true);
    expect(view.Execute(commands.wrapContour)).toMatchObject({ value: true });
    expect(picture.GetSurround().IsContour()).toBe(true);
    expect(view.Execute(commands.wrapThroughToggle)).toMatchObject({ value: true });
    expect(picture.GetSurround().IsContour()).toBe(false);
    expect(picture.GetOpaque().GetValue()).toBe(false);
    expect(view.QueryState(commands.wrapThroughToggle).checked).toBe(true);
    expect(shell.UnselectFrame()).toBe(true);
    expect(shell.Undo()).toBe(true);
    expect(shell.GetSelectedFlyFrame()).toBe(picture);
    expect(picture.GetSurround().GetSurround()).toBe(WrapTextMode.PARALLEL);
    expect(picture.GetSurround().IsContour()).toBe(true);
    expect(picture.GetOpaque().GetValue()).toBe(true);
    expect(shell.Redo()).toBe(true);
    expect(picture.GetSurround().GetSurround()).toBe(WrapTextMode.THROUGH);
    expect(picture.GetOpaque().GetValue()).toBe(false);
    expect(shell.GetSelectedFlyFrame()).toBe(picture);
  } finally {
    range.Dispose();
    point.Dispose();
    session.Close();
  }
});

it("retains native wrapping admission for frames and the background toggle's original item semantics", /** Checks non-graphic contour, as-character rejection and native toggle state. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const point = new SwPosition(shell.GetActiveParagraph());
  const items = new SfxItemSet(doc.GetAttrPool(), [[RES_FRMATR_BEGIN, RES_FRMATR_END - 1]]);
  const inline = new SwFormatAnchor(RndStdIds.FLY_AS_CHAR);
  const commands = WRITER_COMMAND_IDS;
  const opaque = new SvxOpaqueItem(RES_OPAQUE, false);
  const protect = new SvxProtectItem(RES_PROTECT);
  try {
    const frame = MakeFlySection(doc, RndStdIds.FLY_AT_PARA, point, items);
    assert(frame);
    expect(shell.GotoFly(frame)).toBe(true);
    const popup = vi.fn();
    view.GetViewFrame().GetDispatcher().ExecutePopup(popup);
    expect(popup).toHaveBeenCalledWith("frame");
    expect(view.QueryState(commands.wrapContour).enabled).toBe(false);
    expect(view.Execute(commands.wrapLeft)).toMatchObject({ value: true });
    expect(pictureMode()).toBe(WrapTextMode.LEFT);
    expect(view.Execute(commands.wrapRight)).toMatchObject({ value: true });
    expect(pictureMode()).toBe(WrapTextMode.RIGHT);
    expect(view.Execute(commands.wrapIdeal)).toMatchObject({ value: true });
    expect(pictureMode()).toBe(WrapTextMode.DYNAMIC);
    expect(view.Execute(commands.wrapOn)).toMatchObject({ value: true });
    expect(pictureMode()).toBe(WrapTextMode.PARALLEL);
    expect(view.Execute(commands.wrapThrough)).toMatchObject({ value: true });
    expect(pictureMode()).toBe(WrapTextMode.THROUGH);
    expect(view.Execute(commands.wrapIdeal)).toMatchObject({ value: true });
    frame.SetFormatAttr(opaque);
    expect(view.QueryState(commands.wrapThroughToggle).checked).toBe(false);
    expect(view.Execute(commands.wrapThroughToggle)).toMatchObject({ value: true });
    expect(pictureMode()).toBe(WrapTextMode.THROUGH);
    expect(frame.GetOpaque().GetValue()).toBe(true);
    expect(view.QueryState(commands.wrapThrough).checked).toBe(true);
    protect.SetContentProtect(true);
    frame.SetFormatAttr(protect);
    expect(view.QueryState(commands.wrapOff).enabled).toBe(false);
    frame.ResetFormatAttr(RES_PROTECT);
    inline.SetAnchor(point);
    frame.SetFormatAttr(inline);
    expect(view.QueryState(commands.wrapOff).enabled).toBe(false);

    /** Reads the live object format item after the native slot is dispatched. @returns Current Wrap mode. */
    function pictureMode(): WrapTextMode | undefined {
      return frame?.GetSurround().GetSurround();
    }
  } finally {
    protect.Dispose();
    opaque.Dispose();
    inline.Dispose();
    items.Dispose();
    point.Dispose();
    session.Close();
  }
});
