/** @fileoverview Writer's original image rotation item, commands and ODF transport. */
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { decodeBase64 } from "../../../comphelper/source/misc/base64";
import { SvxProtectItem } from "../../../editeng/source/items/frmitems";
import { DocumentArchive } from "../../../package/source/zippackage/document-archive";
import { Size } from "../../../tools/inc/gen";
import { Graphic } from "../../../vcl/source/gdi/graph";
import { ODF_NAMESPACES as NS } from "../../../xmloff/source/core/xmltoken";
import { RES_PROTECT } from "../../inc/hintids";
import { SwPaM, SwPosition } from "../../source/core/crsr/pam";
import { SwRotationGrf } from "../../source/core/graphic/grfatr";
import type { SwFlyFrameFormat } from "../../source/core/layout/atrfrm";
import { readOdtDocument } from "../../source/filter/xml/swxml";
import { writeOdtDocument } from "../../source/filter/xml/wrtxml";
import { importWriterXml } from "../../source/filter/xml/xmlimp";
import { WRITER_COMMAND_IDS as ids } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { decodeWriterDocument, encodeWriterDocument } from "../filter/xml/writer-document-codec";
import { WriterWorkbench } from "./writer-view";

const raster =
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aorgAAAAASUVORK5CYII=";
const metadata = { title: "Graphic rotation" };

/** Borrows the image node inside an original native graphic frame. @param format - Graphic frame. @returns Graphic node. */
function graphicNode(format: SwFlyFrameFormat) {
  const start = format.GetContent().GetContentIdx()?.GetNode();
  assert(start);
  const node = start
    .GetNodes()
    .at(start.GetIndex() + 1)
    .GetGrfNode();
  assert(node);
  return node;
}

it("applies the Image rotation angle and original increments without rewriting frame size", /** Verifies mounted rotation properties, native undo and ODF output. @returns Completion. */ async () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const text = doc.paragraphs[0];
  assert(text);
  const point = new SwPosition(text);
  const selection = new SwPaM(point);
  const frame = doc
    .GetDocumentContentOperationsManager()
    .InsertGraphic(selection, new Graphic(decodeBase64(raster), "image/png", new Size(1200, 800)));
  selection.Dispose();
  point.Dispose();
  const hitTest = Object.getOwnPropertyDescriptor(document, "elementsFromPoint");
  Object.defineProperty(document, "elementsFromPoint", {
    configurable: true,
    value:
      /** Supplies an empty enclosing-frame hit. @returns No browser layout surfaces. */ () => [],
  });
  const workspace = render(<WriterWorkbench view={view} isActive />);
  try {
    const graphic = workspace.container.querySelector("[data-writer-graphic-fly]");
    assert(graphic);
    const photo = graphic.querySelector("img");
    assert(photo);
    fireEvent.click(graphic);
    const originalSize = frame.GetFrameSize();
    expect(view.QueryState(ids.rotateReset).enabled).toBe(false);
    act(
      /** Opens original graphic properties. @returns Nothing. */
      () => {
        view.Execute(ids.graphicDialog);
      },
    );
    const dialog = within(screen.getByRole("dialog", { name: "Image" }));
    fireEvent.click(dialog.getByRole("tab", { name: "Rotation" }));
    fireEvent.change(dialog.getByRole("spinbutton", { name: "Angle" }), {
      target: { value: "23.47" },
    });
    fireEvent.click(dialog.getByRole("checkbox", { name: "Vertically" }));
    expect(dialog.getByRole("img", { name: "Image preview" }).style.transform).toContain(
      "rotate(-23.47deg)",
    );
    await act(
      /** Applies both original graphic attributes in one transaction. @returns Completion. */
      async () => fireEvent.click(dialog.getByRole("button", { name: "OK" })),
    );
    const node = graphicNode(frame);
    expect(node.GetRotationGrf().GetValue()).toBe(235);
    expect(photo.style.transform).toBe("rotate(-23.5deg) scale(1, -1)");
    expect(frame.GetFrameSize()).toBe(originalSize);
    expect(doc.GetUndoManager().GetUndoActionCount()).toBe(1);
    act(
      /** Exercises the increments and their signed wraparound. @returns Nothing. */
      () => {
        view.Execute(ids.rotateLeft);
        expect(node.GetRotationGrf().GetValue()).toBe(1135);
        view.Execute(ids.rotateRight);
        expect(node.GetRotationGrf().GetValue()).toBe(235);
        view.Execute(ids.rotate180);
        expect(node.GetRotationGrf().GetValue()).toBe(2035);
        expect(shell.Undo()).toBe(true);
      },
    );
    const worker = decodeWriterDocument(structuredClone(encodeWriterDocument(doc)));
    const saved = await writeOdtDocument(doc, metadata);
    const archive = await DocumentArchive.open(saved);
    expect(await archive.readTextEntry("content.xml")).toContain('draw:transform="translate (');
    const { document: reopened } = await readOdtDocument(saved, metadata);
    try {
      for (const restored of [worker, reopened]) {
        const reopenedFrame = restored.GetSpzFrameFormats().GetFormat(0);
        expect(graphicNode(reopenedFrame).GetRotationGrf().GetValue()).toBe(235);
        expect(reopenedFrame.GetFrameSize().GetWidth()).toBe(1200);
      }
    } finally {
      worker.Dispose();
      reopened.Dispose();
    }
    const protect = new SvxProtectItem(RES_PROTECT);
    protect.SetContentProtect(true);
    act(
      /** Confirms Reset's native state exception for protected graphics. @returns Nothing. */
      () => {
        frame.SetFormatAttr(protect);
        expect(view.QueryState(ids.rotateLeft).enabled).toBe(false);
        expect(view.QueryState(ids.rotateReset).enabled).toBe(true);
        view.Execute(ids.rotateReset);
      },
    );
    protect.Dispose();
    expect(node.GetRotationGrf().GetValue()).toBe(0);
    expect(photo.style.transform).toBe("scale(1, -1)");
  } finally {
    if (hitTest) Object.defineProperty(document, "elementsFromPoint", hitTest);
    else Reflect.deleteProperty(document, "elementsFromPoint");
    workspace.unmount();
    session.Close();
  }
});

it("imports the stretched 30-degree image geometry from the tdf145542 fixture", /** Ports the original transformed source geometry through Writer ODT. @returns Completion. */ async () => {
  const scope = `xmlns:office="${NS.office}" xmlns:text="${NS.text}" xmlns:style="${NS.style}" xmlns:draw="${NS.draw}" xmlns:svg="${NS.svg}"`;
  const content = `<office:document-content ${scope}><office:body><office:text><text:p>
    <draw:frame text:anchor-type="as-char" svg:width="3cm" style:rel-width="100%"
      svg:height="2cm" style:rel-height="scale" draw:transform="rotate (0.523598775598299)">
      <draw:image draw:mime-type="image/png"><office:binary-data>${raster}</office:binary-data></draw:image>
    </draw:frame></text:p></office:text></office:body></office:document-content>`;
  const source = importWriterXml(undefined, content, metadata).document;
  try {
    const { document: reopened } = await readOdtDocument(
      await writeOdtDocument(source, metadata),
      metadata,
    );
    try {
      for (const doc of [source, reopened]) {
        const frame = doc.GetSpzFrameFormats().GetFormat(0);
        expect(graphicNode(frame).GetRotationGrf().GetValue()).toBe(300);
        expect(frame.GetFrameSize().GetWidthPercent()).toBe(100);
        expect(frame.GetFrameSize().GetHeightPercent()).toBe(255);
      }
    } finally {
      reopened.Dispose();
    }
  } finally {
    source.Dispose();
  }
});

it("keeps the native negative exact full turn until the image rotation is reset", /** Checks the pinned correction and the snapshot's owned original size. @returns Nothing. */ () => {
  const original = new SwRotationGrf(-3600, new Size(1200, 800));
  const copy = original.Clone();
  try {
    expect(original.GetValue()).toBe(3600);
    expect(copy.equals(original)).toBe(true);
    expect(copy.GetUnrotatedSize().Width()).toBe(1200);
  } finally {
    copy.Dispose();
    original.Dispose();
  }
});
