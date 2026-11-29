/** @fileoverview Exercises native FrameStyles dispatch, inheritance, and style history. */
import { readFileSync } from "node:fs";
import { assert, expect, it } from "vitest";
import { SvxProtectItem } from "../../../../editeng/source/items/frmitems";
import { SvxPrintItem } from "../../../../editeng/inc/prntitem";
import { FillStyle } from "../../../../offapi/com/sun/star/drawing/FillStyle";
import { RndStdIds } from "../../../../svx/inc/swframetypes";
import { createWriterDocumentSession } from "../../../browser/composition/writer-module";
import { SfxItemSet } from "../../../../svl/source/items/itemset";
import { aFrameFormatSetRange } from "../../core/bastyp/init";
import { SwFormatAnchor } from "../../../inc/fmtanchr";
import { SwFormatFrameSize, SwFrameSize } from "../../../inc/fmtfsize";
import { RES_ANCHOR, RES_PRINT, RES_PROTECT } from "../../../inc/hintids";
import { SwPoolFormatId } from "../../../inc/poolfmt";
import { WRITER_COMMAND_IDS } from "../../../uiconfig/swriter/menubar/menubar-commands";
import { SwPosition } from "../../core/crsr/pam";
import {
  encodeWriterDocument,
  decodeWriterDocument,
} from "../../../browser/filter/xml/writer-document-codec";
import { ODF_NAMESPACES } from "../../../../xmloff/source/core/xmltoken";
import { importWriterXml } from "../../filter/xml/xmlimp";
import { exportStylesXml } from "../../filter/xml/xmlexp";
import { getFillProperties } from "../../filter/xml/xmlexp-fill";
import { readOdtDocument } from "../../filter/xml/swxml";
import { writeOdtDocument } from "../../filter/xml/wrtxml";
import { GetFlyFrameFormats } from "../../core/doc/docfly";
import { frameStyleCommand } from "../app/docst";
import { MakeFlySection } from "../../core/doc/doclay";

it("applies a named frame style with native size and direct-format resets", /** Checks dock dispatch and one native undo action. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const point = new SwPosition(shell.GetActiveParagraph());
  const items = new SfxItemSet(doc.GetAttrPool(), aFrameFormatSetRange);
  const size = new SwFormatFrameSize(SwFrameSize.Fixed, 1600, 720);
  const print = new SvxPrintItem(RES_PRINT, false);
  const protect = new SvxProtectItem(RES_PROTECT);
  protect.SetSizeProtect(true);
  try {
    const frame = MakeFlySection(doc, RndStdIds.FLY_AT_PARA, point, items);
    const previous = frame.DerivedFrom();
    frame.SetFormatAttr(size);
    frame.SetFormatAttr(print);
    frame.SetFormatAttr(protect);
    const request = { Style: "Marginalia", FamilyName: "FrameStyles" };
    const apply = WRITER_COMMAND_IDS.styleApply;
    expect(view.Execute(apply, request)).toMatchObject({ value: 4 });
    expect(frame.DerivedFrom()).toBe(previous);
    expect(doc.FindFrameFormatByName("Marginalia")).toBeUndefined();
    expect(view.QueryState(frameStyleCommand).value).toBeUndefined();
    assert(shell.GotoFly(frame));
    expect(view.QueryState(frameStyleCommand).value).toBe("Frame");
    const undo = doc.GetUndoManager();
    const recorded = undo.GetUndoActionCount();
    expect(view.Execute(apply, request)).toMatchObject({ value: 4 });
    const marginalia = doc
      .getIDocumentStylePoolAccess()
      .GetFrameFormatFromPool(SwPoolFormatId.FRM_MARGINAL);
    assert(marginalia);
    expect(frame.DerivedFrom()).toBe(marginalia);
    expect(view.QueryState(frameStyleCommand).value).toBe("Marginalia");
    expect(frame.GetFrameSize().equals(marginalia.GetFrameSize())).toBe(true);
    expect(frame.GetPrint().GetValue()).toBe(true);
    expect(frame.GetProtect().IsSizeProtected()).toBe(false);
    expect(undo.GetUndoActionCount()).toBe(recorded + 1);
    shell.GetViewOptions().SetReadonly(true);
    view.Execute(apply, { Style: "Formula", FamilyName: "FrameStyles" });
    expect(frame.DerivedFrom()).toBe(marginalia);
    expect(undo.GetUndoActionCount()).toBe(recorded + 1);
    shell.GetViewOptions().SetReadonly(false);
    expect(shell.Undo()).toBe(true);
    expect(shell.GetSelectedFlyFrame()).toBe(frame);
    expect(frame.DerivedFrom()).toBe(previous);
    expect(frame.GetPrint().GetValue()).toBe(false);
    expect(frame.GetProtect().IsSizeProtected()).toBe(true);
    expect(frame.GetFrameSize().equals(size)).toBe(true);
    expect(shell.Redo()).toBe(true);
    expect(frame.DerivedFrom()).toBe(marginalia);
    expect(frame.GetPrint().GetValue()).toBe(true);
    expect(frame.GetFrameSize().equals(marginalia.GetFrameSize())).toBe(true);
  } finally {
    print.Dispose();
    protect.Dispose();
    size.Dispose();
    items.Dispose();
    point.Dispose();
    session.Close();
  }
});

it("retains the selected named frame style through a Worker and an ODT roundtrip", /** Checks actual named parents in both storage paths. @returns Completion. */ async () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const point = new SwPosition(shell.GetActiveParagraph());
  const items = new SfxItemSet(doc.GetAttrPool(), aFrameFormatSetRange);
  const manager = doc.getIDocumentStylePoolAccess();
  const root = doc.GetDfltFrameFormat();
  const style = manager.MakeFrameFormat("Publication Frame", root);
  const print = new SvxPrintItem(RES_PRINT, false);
  try {
    style.SetFormatAttr(print);
    const frame = MakeFlySection(doc, RndStdIds.FLY_AT_PARA, point, items);
    assert(shell.GotoFly(frame));
    expect(
      view.Execute(WRITER_COMMAND_IDS.styleApply, {
        Style: "Publication Frame",
        FamilyName: "FrameStyles",
      }),
    ).toMatchObject({ value: 4 });
    expect(frame.DerivedFrom()).toBe(style);
    const cloned = decodeWriterDocument(encodeWriterDocument(doc));
    const metadata = { title: "Frame style" };
    const odt = await readOdtDocument(await writeOdtDocument(doc, metadata), metadata);
    try {
      for (const model of [cloned, odt.document]) {
        const stored = GetFlyFrameFormats(model)[0]?.format;
        const restoredStyle = model.FindFrameFormatByName("Publication Frame");
        assert(stored && restoredStyle);
        expect(stored.DerivedFrom()).toBe(restoredStyle);
        expect(restoredStyle.GetPrint().GetValue()).toBe(false);
        expect(stored.GetPrint().GetValue()).toBe(false);
        expect(stored.GetAttrSet().GetItemIfSet(RES_PRINT, false)).toBeUndefined();
      }
    } finally {
      cloned.Dispose();
      odt.document.Dispose();
    }
  } finally {
    print.Dispose();
    items.Dispose();
    point.Dispose();
    session.Close();
  }
});

it("ports tdf92379 named graphic style color and explicit transparent inheritance", /** Verifies the frame-style assertions on the corresponding declarations from the pinned fixture. @returns Completion. */ async () => {
  const fixture = readFileSync(
    "../../vendor/libreoffice-reference/sw/qa/extras/odfexport/data/tdf92379.fodt",
    "utf8",
  );
  const graphicStyles = fixture.match(
    /<style:style style:name="(?:encarts|Untitled1)"[\s\S]*?<\/style:style>/gu,
  );
  expect(graphicStyles).toHaveLength(2);
  const { office, style, draw, svg, fo, text } = ODF_NAMESPACES;
  const styles = `<office:document-styles xmlns:office="${office}" xmlns:style="${style}" xmlns:draw="${draw}" xmlns:svg="${svg}" xmlns:fo="${fo}" xmlns:text="${text}" office:version="1.3"><office:styles>${graphicStyles?.join("")}</office:styles></office:document-styles>`;
  const metadata = { title: "Imported frame styles" };
  const original = importWriterXml(styles, undefined, metadata).document;
  const reopened = (await readOdtDocument(await writeOdtDocument(original, metadata), metadata))
    .document;
  try {
    for (const document of [original, reopened]) {
      const encarts = document.FindFrameFormatByName("encarts");
      const untitled = document.FindFrameFormatByName("Untitled1");
      assert(encarts && untitled);
      expect(untitled.DerivedFrom()).toBe(encarts);
      expect(getFillProperties(encarts.GetAttrSet())).toMatchObject({
        fillStyle: FillStyle.SOLID,
        fillColor: 0xffcc99,
      });
      expect(getFillProperties(untitled.GetAttrSet()).fillStyle).toBe(FillStyle.NONE);
    }
    const exported = exportStylesXml(reopened);
    expect(exported).toMatch(
      /style:name="encarts"[^>]*><style:graphic-properties[^>]*fo:background-color="#ffcc99"/u,
    );
    expect(exported).toMatch(
      /style:name="Untitled1"[^>]*><style:graphic-properties[^>]*fo:background-color="transparent"/u,
    );
  } finally {
    original.Dispose();
    reopened.Dispose();
  }
});

it("restores a style-driven inline anchor and its text marker through history", /** Uses the native Formula pool's as-character anchor. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const paragraph = shell.GetActiveParagraph();
  const point = new SwPosition(paragraph);
  const items = new SfxItemSet(doc.GetAttrPool(), aFrameFormatSetRange);
  try {
    const frame = MakeFlySection(doc, RndStdIds.FLY_AT_PARA, point, items);
    assert(shell.GotoFly(frame));
    const undoCount = doc.GetUndoManager().GetUndoActionCount();
    view.Execute(WRITER_COMMAND_IDS.styleApply, { Style: "Formula", FamilyName: "FrameStyles" });
    expect(frame.GetAnchor().GetAnchorId()).toBe(RndStdIds.FLY_AS_CHAR);
    expect(paragraph.Len()).toBe(1);
    expect(doc.GetUndoManager().GetUndoActionCount()).toBe(undoCount + 1);
    expect(shell.Undo()).toBe(true);
    expect(frame.GetAnchor().GetAnchorId()).toBe(RndStdIds.FLY_AT_PARA);
    expect(paragraph.Len()).toBe(0);
    expect(shell.Redo()).toBe(true);
    expect(frame.GetAnchor().GetAnchorId()).toBe(RndStdIds.FLY_AS_CHAR);
    expect(paragraph.Len()).toBe(1);
  } finally {
    items.Dispose();
    point.Dispose();
    session.Close();
  }
});

it("updates existing frame style clients and preserves their real anchor and direct format", /** Checks original EditStyle family routing, rename history, parent refresh and reset. @returns Completion. */ async () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const root = doc.GetDfltFrameFormat();
  const pool = doc.getIDocumentStylePoolAccess();
  const parent = pool.MakeFrameFormat("Inherited Frame", root);
  const style = pool.MakeFrameFormat("Proof Frame", root);
  parent.SetFormatAttr(new SvxPrintItem(RES_PRINT, false));
  const point = new SwPosition(shell.GetActiveParagraph());
  const items = new SfxItemSet(doc.GetAttrPool(), aFrameFormatSetRange);
  try {
    const client = MakeFlySection(doc, RndStdIds.FLY_AT_PARA, point, items);
    const overridden = MakeFlySection(doc, RndStdIds.FLY_AT_PARA, point, items);
    client.SetDerivedFrom(style);
    overridden.SetDerivedFrom(style);
    overridden.SetFormatAttr(new SvxPrintItem(RES_PRINT, true));
    const dialogs = view.GetDialogController();
    const command = view.Execute(WRITER_COMMAND_IDS.editStyle, { Param: "Proof Frame", Family: 4 });
    const request = dialogs.GetSnapshot();
    assert(request?.request.kind === "frame-style");
    const template = request.request.template;
    expect(template.apply(template.organizer, items, new Set())).toBe(true);
    const draft = template.createInput(parent.GetName());
    expect((draft.attributes.Get(RES_PRINT) as SvxPrintItem).GetValue()).toBe(false);
    expect(style.DerivedFrom()).toBe(root);
    expect(client.GetPrint().GetValue()).toBe(true);
    draft.attributes.Dispose();
    draft.wrap.attributes.Dispose();
    items.Put(new SwFormatAnchor(RndStdIds.FLY_AS_CHAR), true);
    items.Put(new SvxPrintItem(RES_PRINT, true), true);
    const changed = { ...template.organizer, name: "Changed Frame", parent: parent.GetName() };
    expect(template.apply(changed, items, new Set())).toBe(true);
    expect(doc.FindFrameFormatByName(changed.name)).toBe(style);
    expect(style.GetAnchor().GetAnchorId()).toBe(RndStdIds.FLY_AS_CHAR);
    expect(style.GetAnchor().GetContentAnchor()).toBeNull();
    expect(client.GetAnchor().GetAnchorNode()).toBe(point.GetNode());
    expect(client.GetAnchor().GetAnchorId()).toBe(RndStdIds.FLY_AT_PARA);
    items.ClearItem();
    expect(template.apply(changed, items, new Set([RES_PRINT, RES_ANCHOR]))).toBe(true);
    expect(client.GetPrint().GetValue()).toBe(false);
    expect(overridden.GetPrint().GetValue()).toBe(true);
    expect(style.GetAttrSet().GetItemIfSet(RES_ANCHOR, false)).toBeUndefined();
    dialogs.Cancel(request.id);
    if (command.status === "executed") await command.value;
    expect(shell.Undo()).toBe(true);
    expect(client.GetPrint().GetValue()).toBe(true);
    expect(shell.Undo()).toBe(true);
    expect(shell.Undo()).toBe(true);
    expect(doc.FindFrameFormatByName("Proof Frame")).toBe(style);
  } finally {
    point.Dispose();
    items.Dispose();
    session.Close();
  }
});

it("automatically updates the selected frame style from the object properties dialog", /** Checks the original auto-update path without a separate style undo record. @returns Completion. */ async () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const point = new SwPosition(shell.GetActiveParagraph());
  const items = new SfxItemSet(doc.GetAttrPool(), aFrameFormatSetRange);
  try {
    const client = MakeFlySection(doc, RndStdIds.FLY_AT_PARA, point, items);
    const other = MakeFlySection(doc, RndStdIds.FLY_AT_PARA, point, items);
    const style = doc
      .getIDocumentStylePoolAccess()
      .MakeFrameFormat("Automatic Frame", doc.GetDfltFrameFormat());
    client.SetDerivedFrom(style);
    other.SetDerivedFrom(style);
    style.SetAutoUpdateOnDirectFormat();
    client.SetFormatAttr(new SvxPrintItem(RES_PRINT, true));
    assert(shell.GotoFly(client));
    const command = view.Execute(WRITER_COMMAND_IDS.frameDialog);
    const dialogs = view.GetDialogController();
    const pending = dialogs.GetSnapshot();
    assert(pending?.request.kind === "frame-properties");
    const output = new SfxItemSet(items.GetPool(), items.GetRanges());
    output.Put(new SvxPrintItem(RES_PRINT, false), true);
    const count = doc.GetUndoManager().GetUndoActionCount();
    expect(
      dialogs.Complete(pending.id, { attributes: output, anchor: pending.request.input.anchor }),
    ).toBe(true);
    expect(command.status).toBe("executed");
    if (command.status === "executed") expect(await command.value).toBe(true);
    expect(client.GetAttrSet().GetItemIfSet(RES_PRINT, false)).toBeUndefined();
    expect(other.GetPrint().GetValue()).toBe(false);
    expect(doc.GetUndoManager().GetUndoActionCount()).toBe(count);
  } finally {
    point.Dispose();
    items.Dispose();
    session.Close();
  }
});
