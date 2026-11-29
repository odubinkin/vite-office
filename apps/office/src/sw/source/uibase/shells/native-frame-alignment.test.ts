/** @fileoverview Exercises Writer's selected fly alignment items, menu state and Undo. */
import { assert, expect, it } from "vitest";
import { SvxProtectItem } from "../../../../editeng/source/items/frmitems";
import { HoriOrientation as H } from "../../../../offapi/com/sun/star/text/HoriOrientation";
import { RelOrientation as R } from "../../../../offapi/com/sun/star/text/RelOrientation";
import { VertOrientation as V } from "../../../../offapi/com/sun/star/text/VertOrientation";
import { SfxItemSet } from "../../../../svl/source/items/itemset";
import { RndStdIds } from "../../../../svx/inc/swframetypes";
import { createWriterDocumentSession } from "../../../browser/composition/writer-module";
import { SwFormatAnchor } from "../../../inc/fmtanchr";
import { SwFormatHoriOrient, SwFormatVertOrient } from "../../../inc/fmtornt";
import { RES_FRMATR_BEGIN, RES_FRMATR_END, RES_PROTECT } from "../../../inc/hintids";
import {
  getWriterPopupMenuPlacements,
  WRITER_COMMAND_IDS as ids,
} from "../../../uiconfig/swriter/menubar/menubar-commands";
import { SwPosition } from "../../core/crsr/pam";
import { MakeFlySection } from "../../core/doc/doclay";

it("keeps the pinned frame and graphic alignment menu placements", /** Verifies both original popup resources. @returns Nothing. */ () => {
  for (const resource of ["frame", "graphic"]) {
    const align = getWriterPopupMenuPlacements(resource)?.find(
      /** Locates the original Align Objects submenu. @param item - Popup item. @returns Whether matched. */ (
        item,
      ) => item.kind === "submenu" && item.commandId === ids.objectAlign,
    );
    expect(align).toMatchObject({
      label: "Align Objects",
      items: [
        { kind: "command", commandId: ids.objectAlignLeft },
        { kind: "command", commandId: ids.objectAlignCenter },
        { kind: "command", commandId: ids.objectAlignRight },
        { kind: "separator" },
        { kind: "command", commandId: ids.objectAlignTop },
        { kind: "command", commandId: ids.objectAlignMiddle },
        { kind: "command", commandId: ids.objectAlignBottom },
      ],
    });
  }
});

it("writes only the selected axis and restores the original format and selection through undo", /** Checks direct items, no-op, position protection and native slot state. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const view = session.view;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const point = new SwPosition(shell.GetActiveParagraph());
  const items = new SfxItemSet(doc.GetAttrPool(), [[RES_FRMATR_BEGIN, RES_FRMATR_END - 1]]);
  const horizontal = new SwFormatHoriOrient(360, H.NONE, R.PAGE_PRINT_AREA, true);
  const vertical = new SwFormatVertOrient(720, V.NONE, R.PAGE_FRAME);
  const protect = new SvxProtectItem(RES_PROTECT);
  try {
    items.Put(horizontal);
    items.Put(vertical);
    const frame = MakeFlySection(doc, RndStdIds.FLY_AT_PARA, point, items);
    assert(frame);
    expect(view.QueryState(ids.objectAlign).enabled).toBe(false);
    expect(shell.GotoFly(frame)).toBe(true);
    expect(view.QueryState(ids.objectAlignTop)).toEqual({
      enabled: true,
      value: "Align Top to Anchor",
    });
    expect(view.QueryState(ids.frameAlignRowCenter).enabled).toBe(false);
    expect(view.Execute(ids.objectAlignCenter)).toMatchObject({ value: true });
    const h = frame.GetHoriOrient();
    expect([h.GetHoriOrient(), h.GetPos(), h.GetRelationOrient(), h.IsPosToggle()]).toEqual([
      H.CENTER,
      360,
      R.PAGE_PRINT_AREA,
      true,
    ]);
    expect(frame.GetVertOrient().equals(vertical)).toBe(true);
    expect(view.QueryState(ids.objectAlignCenter)).toEqual({ enabled: true, checked: true });
    expect(view.QueryState(ids.frameAlignCenter)).toEqual({ enabled: true });
    expect(view.Execute(ids.frameAlignCenter)).toMatchObject({ value: false });
    expect(view.Execute(ids.objectAlignBottom)).toMatchObject({ value: true });
    expect(frame.GetVertOrient().GetVertOrient()).toBe(V.BOTTOM);
    expect(frame.GetVertOrient().GetPos()).toBe(720);
    expect(frame.GetVertOrient().GetRelationOrient()).toBe(R.PAGE_FRAME);
    expect(shell.UnselectFrame()).toBe(true);
    expect(shell.Undo()).toBe(true);
    expect(shell.GetSelectedFlyFrame()).toBe(frame);
    expect(frame.GetVertOrient().equals(vertical)).toBe(true);
    expect(shell.Undo()).toBe(true);
    expect(frame.GetHoriOrient().equals(horizontal)).toBe(true);
    expect(shell.Redo()).toBe(true);
    expect(frame.GetHoriOrient().GetHoriOrient()).toBe(H.CENTER);
    protect.SetPosProtect(true);
    frame.SetFormatAttr(protect);
    expect(view.QueryState(ids.objectAlign).enabled).toBe(false);
    expect(view.QueryState(ids.objectAlignLeft).enabled).toBe(false);
    expect(view.QueryState(ids.objectAlignBottom).enabled).toBe(false);
  } finally {
    protect.Dispose();
    vertical.Dispose();
    horizontal.Dispose();
    items.Dispose();
    point.Dispose();
    session.Close();
  }
});

it("uses native baseline labels and admits line and character slots for an inline fly", /** Checks as-character selection keeps its original anchor and marker. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const view = session.view;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const point = new SwPosition(shell.GetActiveParagraph());
  const items = new SfxItemSet(doc.GetAttrPool(), [[RES_FRMATR_BEGIN, RES_FRMATR_END - 1]]);
  const anchor = new SwFormatAnchor(RndStdIds.FLY_AS_CHAR);
  try {
    anchor.SetAnchor(point);
    items.Put(anchor);
    const frame = MakeFlySection(doc, RndStdIds.FLY_AS_CHAR, point, items);
    assert(frame);
    expect(shell.GotoFly(frame)).toBe(true);
    const anchorBefore = frame.GetAnchor();
    const node = point.GetNode().GetTextNode();
    const before = node?.GetText();
    expect(view.QueryState(ids.objectAlignLeft).enabled).toBe(false);
    expect(view.QueryState(ids.objectAlignTop)).toEqual({
      enabled: true,
      value: "Base line at top",
    });
    expect(view.QueryState(ids.objectAlignMiddle)).toEqual({
      enabled: true,
      value: "Base line centered",
    });
    expect(view.QueryState(ids.objectAlignBottom)).toEqual({
      enabled: true,
      value: "Base line at bottom",
    });
    expect(view.Execute(ids.frameAlignRowCenter)).toMatchObject({ value: true });
    expect(frame.GetVertOrient().GetVertOrient()).toBe(V.LINE_CENTER);
    expect(view.Execute(ids.frameAlignCharTop)).toMatchObject({ value: true });
    expect(frame.GetVertOrient().GetVertOrient()).toBe(V.CHAR_TOP);
    expect(view.Execute(ids.objectAlignMiddle)).toMatchObject({ value: true });
    expect(frame.GetVertOrient().GetVertOrient()).toBe(V.CENTER);
    expect(frame.GetAnchor()).toBe(anchorBefore);
    expect(node?.GetText()).toBe(before);
  } finally {
    anchor.Dispose();
    items.Dispose();
    point.Dispose();
    session.Close();
  }
});
