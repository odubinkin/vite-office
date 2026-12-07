/** @fileoverview Verifies the native image flip commands through Writer properties and persistence. */
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { decodeBase64 } from "../../../comphelper/source/misc/base64";
import { SfxItemSet } from "../../../svl/source/items/itemset";
import { RndStdIds } from "../../../svx/inc/swframetypes";
import { Size } from "../../../tools/inc/gen";
import { Graphic } from "../../../vcl/source/gdi/graph";
import { SwFormatAnchor } from "../../inc/fmtanchr";
import { RES_ANCHOR } from "../../inc/hintids";
import { SwPaM, SwPosition } from "../../source/core/crsr/pam";
import { MirrorGraph, SwMirrorGrf } from "../../source/core/graphic/grfatr";
import type { SwFlyFrameFormat } from "../../source/core/layout/atrfrm";
import { readOdtDocument } from "../../source/filter/xml/swxml";
import { writeOdtDocument } from "../../source/filter/xml/wrtxml";
import { FillGraphicMirror } from "../../source/ui/frmdlg/frmpage-graphic";
import { WRITER_COMMAND_IDS } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { decodeWriterDocument, encodeWriterDocument } from "../filter/xml/writer-document-codec";
import { WriterWorkbench } from "./writer-view";

const bytes = decodeBase64(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aorgAAAAASUVORK5CYII=",
);

/** Resolves native graphic content from its connected fly section. @param frame - Original format. @returns The native graphic node. */
function nodeOf(frame: SwFlyFrameFormat) {
  const start = frame.GetContent().GetContentIdx()?.GetNode();
  assert(start);
  const node = start
    .GetNodes()
    .at(start.GetIndex() + 1)
    .GetGrfNode();
  assert(node);
  return node;
}

it.each([RndStdIds.FLY_AT_PARA, RndStdIds.FLY_AS_CHAR])(
  "flips the original graphic in the Image dialog and command stack for anchor %s",
  /** Checks rendered pixels, exact item state and layout-independent persistence. @param type - Original graphic anchor. @returns Completion. */
  async (type) => {
    const session = createWriterDocumentSession();
    const { view } = session;
    const shell = view.GetWrtShell();
    const doc = shell.GetDoc();
    const text = doc.paragraphs[0];
    assert(text);
    const point = new SwPosition(text);
    const selection = new SwPaM(point);
    const items = new SfxItemSet(doc.GetAttrPool(), [[RES_ANCHOR, RES_ANCHOR]]);
    items.Put(new SwFormatAnchor(type), true);
    const frame = doc
      .GetDocumentContentOperationsManager()
      .InsertGraphic(selection, new Graphic(bytes, "image/png", new Size(1200, 600)), items);
    point.Dispose();
    selection.Dispose();
    items.Dispose();
    const originalHitTest = Object.getOwnPropertyDescriptor(document, "elementsFromPoint");
    Object.defineProperty(document, "elementsFromPoint", {
      configurable: true,
      value:
        /** Exposes jsdom's empty parent-frame hit. @returns No enclosing surfaces. */ () => [],
    });
    const workspace = render(<WriterWorkbench isActive view={view} />);
    try {
      const graphic = workspace.container.querySelector<HTMLElement>(
        "[data-writer-graphic-fly], [data-writer-inline-graphic]",
      );
      assert(graphic);
      const image = graphic.querySelector("img");
      assert(image);
      fireEvent.click(graphic);
      act(
        /** Opens original properties for the selected graphic. @returns Nothing. */
        () => {
          expect(view.Execute(WRITER_COMMAND_IDS.graphicDialog).status).toBe("executed");
        },
      );
      const dialog = within(screen.getByRole("dialog", { name: "Image" }));
      fireEvent.click(dialog.getByRole("tab", { name: "Rotation" }));
      expect(dialog.getByRole("radio", { name: "On left pages" })).toBeDisabled();
      fireEvent.click(dialog.getByRole("checkbox", { name: "Horizontally" }));
      fireEvent.click(dialog.getByRole("radio", { name: "On left pages" }));
      fireEvent.click(dialog.getByRole("checkbox", { name: "Vertically" }));
      await act(
        /** Commits native flip controls. @returns Completion. */
        async () => fireEvent.click(dialog.getByRole("button", { name: "OK" })),
      );
      const node = nodeOf(frame);
      expect(node.GetMirrorGrf().IsHorizontal(false)).toBe(true);
      expect(node.GetMirrorGrf().IsHorizontal(true)).toBe(false);
      expect(node.GetMirrorGrf().IsVertical()).toBe(true);
      expect(image.style.transform).toBe("scale(1, -1)");
      expect(doc.GetUndoManager().GetUndoActionCount()).toBe(1);
      act(
        /** Toggles the stored odd-page axis and preserves the alternating flag. @returns Nothing. */
        () => {
          expect(view.Execute(WRITER_COMMAND_IDS.flipHorizontal).status).toBe("executed");
        },
      );
      expect(node.GetMirrorGrf().GetValue()).toBe(MirrorGraph.Both);
      expect(view.QueryState(WRITER_COMMAND_IDS.flipHorizontal).checked).toBe(true);
      expect(image.style.transform).toMatch(/^scale\(-1(?:, -1)?\)$/);
      act(
        /** Uses the original undo route for both the menu and dialog. @returns Nothing. */
        () => {
          expect(shell.Undo()).toBe(true);
          expect(shell.Undo()).toBe(true);
          expect(node.GetMirrorGrf().GetValue()).toBe(MirrorGraph.Dont);
          expect(shell.Redo()).toBe(true);
        },
      );
      expect(image.style.transform).toBe("scale(1, -1)");
      const transferred = decodeWriterDocument(structuredClone(encodeWriterDocument(doc)));
      const metadata = { title: "Mirrored Writer image" };
      const { document: reopened } = await readOdtDocument(
        await writeOdtDocument(doc, metadata),
        metadata,
      );
      try {
        for (const copy of [transferred, reopened]) {
          const saved = nodeOf(copy.GetSpzFrameFormats().GetFormat(0)).GetMirrorGrf();
          expect(saved.QueryValue()).toEqual([MirrorGraph.Horizontal, true]);
        }
      } finally {
        transferred.Dispose();
        reopened.Dispose();
      }
    } finally {
      if (originalHitTest) Object.defineProperty(document, "elementsFromPoint", originalHitTest);
      else Reflect.deleteProperty(document, "elementsFromPoint");
      workspace.unmount();
      session.Close();
    }
  },
);

it("preserves the original reread history default for a non-default mirror", /** Exercises pinned non-default mirror reset during graphic replacement and undo. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const shell = session.view.GetWrtShell();
  const doc = shell.GetDoc();
  const text = doc.paragraphs[0];
  assert(text);
  const original = new Graphic(bytes, "image/png", new Size(1200, 600));
  const point = new SwPosition(text);
  const selection = new SwPaM(point);
  try {
    const manager = doc.GetDocumentContentOperationsManager();
    const frame = manager.InsertGraphic(selection, original);
    const node = nodeOf(frame);
    const replacement = new Graphic(bytes, "image/png", new Size(300, 900));
    node.SetAttr(new SwMirrorGrf(MirrorGraph.Vertical, true));
    const target = new SwPosition(node);
    const range = new SwPaM(target);
    try {
      expect(manager.ReRead(range, replacement)).toBe(true);
      expect(node.GetMirrorGrf().QueryValue()).toEqual([MirrorGraph.Dont, false]);
      expect(shell.Undo()).toBe(true);
      expect(node.GetGraphic()).toBe(original);
      expect(node.GetMirrorGrf().QueryValue()).toEqual([MirrorGraph.Dont, false]);
    } finally {
      range.Dispose();
      target.Dispose();
    }
  } finally {
    point.Dispose();
    selection.Dispose();
    session.Close();
  }
});

it("keeps the source left-page toggle when horizontal flip is unchecked", /** Verifies the native control combination from WRITER-041. @returns Nothing. */ () => {
  const item = FillGraphicMirror({ horizontal: false, vertical: false, pages: "left" });
  try {
    expect(item.QueryValue()).toEqual([MirrorGraph.Dont, true]);
    expect(item.IsHorizontal(false)).toBe(true);
    expect(item.IsHorizontal(true)).toBe(false);
  } finally {
    item.Dispose();
  }
});
