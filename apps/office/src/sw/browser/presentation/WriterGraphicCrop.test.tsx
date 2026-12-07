/** @fileoverview Writer image crop through the native tab, undo, and document transport. */
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it, vi } from "vitest";
import { decodeBase64 } from "../../../comphelper/source/misc/base64";
import { Any } from "../../../cppu/inc/com/sun/star/uno/Any";
import { ActivateGraphicCropPage } from "../../../cui/source/tabpages/grfpage";
import {
  GraphicCrop,
  cppu_detail_getUnoType_GraphicCrop,
} from "../../../offapi/com/sun/star/text/GraphicCrop";
import { DocumentArchive } from "../../../package/source/zippackage/document-archive";
import { CONVERT_TWIPS } from "../../../svl/inc/poolitem";
import { Size } from "../../../tools/inc/gen";
import { Graphic } from "../../../vcl/source/gdi/graph";
import { ODF_NAMESPACES as NS } from "../../../xmloff/source/core/xmltoken";
import {
  importGraphicClip,
  exportGraphicClip,
} from "../../../xmloff/source/style/XMLClipPropertyHandler";
import { SwPaM, SwPosition } from "../../source/core/crsr/pam";
import { SwCropGrf } from "../../source/core/graphic/grfatr";
import type { SwFlyFrameFormat } from "../../source/core/layout/atrfrm";
import { importWriterXml } from "../../source/filter/xml/xmlimp";
import { readOdtDocument } from "../../source/filter/xml/swxml";
import { writeOdtDocument } from "../../source/filter/xml/wrtxml";
import { WRITER_COMMAND_IDS as ids } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { decodeWriterDocument, encodeWriterDocument } from "../filter/xml/writer-document-codec";
import { WriterWorkbench } from "./writer-view";

const raster =
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aorgAAAAASUVORK5CYII=";
const metadata = { title: "Graphic crop" };

/** Borrows the graphic node within a native frame. @param frame - Image frame. @returns Node. */
function graphicNode(frame: SwFlyFrameFormat) {
  const start = frame.GetContent().GetContentIdx()?.GetNode();
  assert(start);
  const node = start
    .GetNodes()
    .at(start.GetIndex() + 1)
    .GetGrfNode();
  assert(node);
  return node;
}

it("exchanges crop and size between the native tabs and applies one undo action", /** Verifies the two crop modes, rendering, undo and persistence. @returns Completion. */ async () => {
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
    .InsertGraphic(selection, new Graphic(decodeBase64(raster), "image/png", new Size(1440, 1440)));
  point.Dispose();
  selection.Dispose();
  const hitTest = Object.getOwnPropertyDescriptor(document, "elementsFromPoint");
  Object.defineProperty(document, "elementsFromPoint", {
    configurable: true,
    value: vi.fn().mockReturnValue([]),
  });
  const workspace = render(<WriterWorkbench view={view} isActive />);
  try {
    const paint = workspace.container.querySelector("[data-writer-graphic-fly]");
    assert(paint);
    fireEvent.click(paint);
    /** Opens the original properties dialog and selects Crop. @returns Mounted dialog. */
    function openCrop() {
      act(
        /** Issues the native dialog command. @returns Nothing. */ () => {
          view.Execute(ids.graphicDialog);
        },
      );
      const dialog = within(screen.getByRole("dialog", { name: "Image" }));
      fireEvent.click(dialog.getByRole("tab", { name: "Crop" }));
      return dialog;
    }
    const dialog = openCrop();
    expect(dialog.getByRole("radio", { name: "Keep scale" })).toBeChecked();
    fireEvent.change(dialog.getByRole("spinbutton", { name: "Bottom" }), {
      target: { value: "0.25 in" },
    });
    fireEvent.click(dialog.getByRole("button", { name: "Reset Crop" }));
    expect(dialog.getByRole("spinbutton", { name: "Bottom" })).toHaveAttribute(
      "aria-valuenow",
      "0",
    );
    fireEvent.click(dialog.getByRole("button", { name: "Original Size" }));
    fireEvent.change(dialog.getByRole("spinbutton", { name: "Left" }), {
      target: { value: "0.25 in" },
    });
    expect(
      within(dialog.getByRole("group", { name: "Scale" })).getByRole("spinbutton", {
        name: /Width/,
      }),
    ).toHaveValue(100);
    fireEvent.click(dialog.getByRole("tab", { name: "Position and Size" }));
    fireEvent.click(dialog.getByRole("tab", { name: "Crop" }));
    fireEvent.click(dialog.getByRole("radio", { name: "Keep image size" }));
    fireEvent.change(dialog.getByRole("spinbutton", { name: "Right" }), {
      target: { value: "0.25 in" },
    });
    expect(
      within(dialog.getByRole("group", { name: "Scale" })).getByRole("spinbutton", {
        name: /Width/,
      }),
    ).toHaveValue(150);
    await act(
      /** Accepts the crop and frame output. @returns Completion. */ async () =>
        fireEvent.click(dialog.getByRole("button", { name: "OK" })),
    );
    const node = graphicNode(frame);
    expect(node.GetCropGrf().QueryValue()).toEqual([360, 360, 0, 0]);
    expect(frame.GetFrameSize().GetWidth()).toBe(1080);
    expect(paint.querySelector("[data-writer-cropped-graphic] img")).toHaveStyle({
      left: "-50%",
      width: "200%",
    });
    expect(doc.GetUndoManager().GetUndoActionCount()).toBe(1);
    const worker = decodeWriterDocument(structuredClone(encodeWriterDocument(doc)));
    const saved = await writeOdtDocument(doc, metadata);
    const archive = await DocumentArchive.open(saved);
    expect(await archive.readTextEntry("content.xml")).toContain(
      'fo:clip="rect(0cm, 0.635cm, 0cm, 0.635cm)"',
    );
    const { document: reopened } = await readOdtDocument(saved, metadata);
    try {
      for (const restored of [worker, reopened]) {
        const restoredFrame = restored.GetSpzFrameFormats().GetFormat(0);
        expect(graphicNode(restoredFrame).GetCropGrf().QueryValue()).toEqual([360, 360, 0, 0]);
        expect(restoredFrame.GetFrameSize().GetWidth()).toBe(1080);
      }
    } finally {
      worker.Dispose();
      reopened.Dispose();
    }
    act(
      /** Restores image geometry and crop together. @returns Nothing. */ () => {
        expect(shell.Undo()).toBe(true);
      },
    );
    expect(node.GetCropGrf().QueryValue()).toEqual([0, 0, 0, 0]);
    expect(frame.GetFrameSize().GetWidth()).toBe(1440);
    const afterUndo = openCrop();
    expect(afterUndo.getByRole("radio", { name: "Keep image size" })).toBeChecked();
    fireEvent.click(afterUndo.getByRole("button", { name: "Cancel" }));
  } finally {
    if (hitTest) Object.defineProperty(document, "elementsFromPoint", hitTest);
    else Reflect.deleteProperty(document, "elementsFromPoint");
    workspace.unmount();
    session.Close();
  }
});

it("carries the testVideoSnapshot clip edge order through the native Writer item", /** Adapts the LibO clip regression and exercises legacy syntax, UNO conversion and automatic style inheritance. @returns Nothing. */ () => {
  const clip = importGraphicClip("rect(auto 1.356cm 0cm 1.356cm)");
  assert(clip);
  expect([clip.Top, clip.Right, clip.Bottom, clip.Left]).toEqual([0, 1356, 0, 1356]);
  expect(exportGraphicClip(clip)).toBe("rect(0cm, 1.356cm, 0cm, 1.356cm)");
  expect(importGraphicClip("rect(0cm, 500cm, 0cm, -1cm)")?.Right).toBe(0);
  expect(importGraphicClip("rect(0cm, broken, 0cm, -1cm)")).toBeUndefined();
  const value = new Any(new GraphicCrop(0, -635, 1270, 635), cppu_detail_getUnoType_GraphicCrop);
  const result = new Any();
  const item = new SwCropGrf();
  try {
    expect(item.PutValue(value, CONVERT_TWIPS)).toBe(true);
    expect(item.QueryValue()).toEqual([720, 360, 0, -360]);
    expect(item.QueryValue(result, CONVERT_TWIPS)).toBe(true);
    const output = new GraphicCrop();
    expect(result.extract(output, cppu_detail_getUnoType_GraphicCrop)).toBe(true);
    expect(output.Bottom).toBe(-635);
  } finally {
    item.Dispose();
    result.dispose();
    value.dispose();
  }

  const scope = `xmlns:office="${NS.office}" xmlns:text="${NS.text}" xmlns:style="${NS.style}" xmlns:draw="${NS.draw}" xmlns:svg="${NS.svg}" xmlns:fo="${NS.fo}"`;
  const content = `<office:document-content ${scope}>
    <office:automatic-styles><style:style style:family="graphic" style:name="gr">
      <style:graphic-properties fo:clip="rect(0cm, 0cm, 0cm, 0.635cm)"/>
    </style:style></office:automatic-styles><office:body><office:text><text:p>
      <draw:frame text:anchor-type="as-char" draw:style-name="gr" svg:width="3cm" svg:height="2cm">
        <draw:image draw:mime-type="image/png"><office:binary-data>${raster}</office:binary-data></draw:image>
      </draw:frame>
    </text:p></office:text></office:body></office:document-content>`;
  const { document } = importWriterXml(undefined, content, metadata);
  try {
    const frame = document.GetSpzFrameFormats().GetFormat(0);
    const node = graphicNode(frame);
    expect(node.GetCropGrf().QueryValue()).toEqual([360, 0, 0, 0]);
    expect(node.GetTwipSize().Width()).toBe(15);
  } finally {
    document.Dispose();
  }
});

it("normalizes oversized negative crop margins on native Crop activation", /** Verifies the pinned symmetric correction for excessive expansion. @returns Nothing. */ () => {
  const state = ActivateGraphicCropPage(
    { crop: [-900, -500, 500, 500], original: [1000, 1000], paper: [3000, 3000], keepScale: true },
    [750, 250],
  );
  expect(state.crop).toEqual([-333, -333, 500, 500]);
  expect(state.scale).toEqual([45, 1]);
});

it("keeps the tdf138953 cropped and rotated image at the authored ODT dimensions", /** Adapts the original ODT source of the native transformed frame regression to Writer's ODT transport. @returns Completion. */ async () => {
  const scope = `xmlns:office="${NS.office}" xmlns:text="${NS.text}" xmlns:style="${NS.style}" xmlns:draw="${NS.draw}" xmlns:svg="${NS.svg}" xmlns:fo="${NS.fo}"`;
  const content = `<office:document-content ${scope}>
    <office:automatic-styles><style:style style:family="graphic" style:name="fr1">
      <style:graphic-properties fo:clip="rect(50.89mm, 0mm, 0mm, 50.31mm)"/>
    </style:style></office:automatic-styles><office:body><office:text><text:p>
      <draw:frame text:anchor-type="char" draw:style-name="fr1" svg:x="40.41mm" svg:y="40.87mm"
        svg:width="129.59mm" svg:height="86.62mm"
        draw:transform="translate (-105.205mm -84.18mm) rotate (4.71238898038469) translate (105.205mm 84.18mm)">
        <draw:image draw:mime-type="image/png"><office:binary-data>${raster}</office:binary-data></draw:image>
      </draw:frame>
    </text:p></office:text></office:body></office:document-content>`;
  const { document } = importWriterXml(undefined, content, metadata);
  try {
    const { document: restored } = await readOdtDocument(
      await writeOdtDocument(document, metadata),
      metadata,
    );
    try {
      for (const doc of [document, restored]) {
        const frame = doc.GetSpzFrameFormats().GetFormat(0);
        const node = graphicNode(frame);
        expect(node.GetRotationGrf().GetValue()).toBe(2700);
        expect(node.GetCropGrf().QueryValue()).toEqual([2852, 0, 2885, 0]);
        expect(frame.GetFrameSize().GetWidth()).toBe(7347);
        expect(frame.GetFrameSize().GetHeight()).toBe(4911);
      }
    } finally {
      restored.Dispose();
    }
  } finally {
    document.Dispose();
  }
});
