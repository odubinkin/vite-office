/** @fileoverview Native Writer image contours through OpenDocument, Worker state and layout. */
import { act, render, waitFor } from "@testing-library/react";
import { createElement } from "react";
import { assert, expect, it, vi } from "vitest";
import { WriterWorkbench } from "../../../browser/presentation/writer-view";
import { createWriterDocumentSession } from "../../../browser/composition/writer-module";
import {
  decodeWriterDocument,
  encodeWriterDocument,
} from "../../../browser/filter/xml/writer-document-codec";
import { WRITER_COMMAND_IDS } from "../../../uiconfig/swriter/menubar/menubar-commands";
import { SwRect } from "../../../inc/swrect";
import { ODF_NAMESPACES as NS } from "../../../../xmloff/source/core/xmltoken";
import { ProjectGraphicWrapFloat } from "../../../browser/editor/writer-graphic-wrap";
import { GetGraphicFrameContour } from "../../core/doc/notxtfrm";
import type { SwDoc } from "../../core/doc/doc";
import { importWriterXml } from "./xmlimp";
import { readOdtDocument } from "./swxml";
import { writeOdtDocument } from "./wrtxml";
import { DocumentArchive } from "../../../../package/source/zippackage/document-archive";

const png =
  "iVBORw0KGgoAAAANSUhEUgAAAFAAAAAoCAYAAABpYH0BAAAAf0lEQVR4nO3OsQ0AIAAEod9/aR3CglxiQc+2ne8JD9TxQB0P1PFAHQ/U8UAdD9TxQB0P1PFAHQ/U8UAdD9TxQB0P1PFAHQ/U8UAdD9TxQB0P1PFAHQ/U8UAdD9TxQB0P1PFAHQ/U8UAdD9TxQB0PpF1WqHQ15OWIZgAAAABJRU5ErkJggg==";
const metadata = { title: "Authored contour" };
const ns = `xmlns:office="${NS.office}" xmlns:text="${NS.text}" xmlns:style="${NS.style}" xmlns:draw="${NS.draw}" xmlns:svg="${NS.svg}"`;
const polygon =
  '<draw:contour-polygon svg:width="80px" svg:height="40px" svg:viewBox="0 0 80 40" draw:points="0,0 80,0 0,40"/>';

/** Builds a native Writer picture using an original draw:contour sibling. @param contour - Source element. @param before - Whether the contour precedes its image. @param generator - Optional ODF generator. @returns Original Writer document. */
function fixture(contour: string, before = false, generator?: string): SwDoc {
  const image = `<draw:image draw:mime-type="image/png"><office:binary-data>${png}</office:binary-data></draw:image>`;
  const body = `<office:document-content ${ns}><office:automatic-styles>
    <style:style style:name="GraphicContour" style:family="graphic">
      <style:graphic-properties style:wrap="right" style:wrap-contour="true" style:wrap-contour-mode="outside"/>
    </style:style></office:automatic-styles><office:body><office:text><text:p>
      <draw:frame draw:style-name="GraphicContour" draw:name="Triangle" text:anchor-type="paragraph" svg:width="2.1167cm" svg:height="1.0583cm">
      ${before ? contour + image : image + contour}</draw:frame>Wrap around the triangle.
    </text:p></office:text></office:body></office:document-content>`;
  const meta =
    generator === undefined
      ? undefined
      : `<office:document-meta ${ns} xmlns:meta="${NS.meta}"><office:meta><meta:generator>${generator}</meta:generator></office:meta></office:document-meta>`;
  return importWriterXml(undefined, body, metadata, meta).document;
}

/** Resolves the actual image node in the fixture. @param doc - Imported document. @returns Original frame and image node. */
function picture(doc: SwDoc) {
  const frame = doc.GetSpzFrameFormats().GetFormat(0);
  const start = frame.GetContent().GetContentIdx()?.GetNode();
  const node = start
    ?.GetNodes()
    .at(start.GetIndex() + 1)
    .GetGrfNode();
  assert(node);
  return { frame, node };
}

it("retains an authored contour in ODT and Worker state and rotates its projected points", /** Checks saved polygon order, native mode, and transformed geometry. @returns Completion. */ async () => {
  const doc = fixture(polygon);
  try {
    const snapshot = decodeWriterDocument(structuredClone(encodeWriterDocument(doc)));
    const archive = await writeOdtDocument(doc, metadata);
    const xml = await (await DocumentArchive.open(archive)).readTextEntry("content.xml");
    expect(xml).toContain('style:wrap-contour="true"');
    expect(xml).toContain('style:wrap-contour-mode="outside"');
    expect(xml).toContain('draw:points="0,0 80,0 0,40"');
    const { document: reopened } = await readOdtDocument(archive, metadata);
    try {
      for (const restored of [doc, snapshot, reopened]) {
        const { frame, node } = picture(restored);
        expect(frame.GetSurround().IsContour()).toBe(true);
        expect(frame.GetSurround().IsOutside()).toBe(true);
        expect(node.GetContourAPI()).toEqual({
          pixel: true,
          automatic: false,
          polygons: [
            [
              [0, 0],
              [80, 0],
              [0, 40],
            ],
          ],
        });
        const projected = GetGraphicFrameContour(node, new SwRect(0, 0, 1200, 600), true);
        expect(projected).toEqual([
          [
            [0, 599],
            [0, 0],
            [1199, 0],
            [1199, 1],
            [2, 599],
          ],
        ]);
        expect(
          ProjectGraphicWrapFloat(
            frame,
            new SwRect(0, 0, 1200, 600),
            {
              printLeft: 0,
              printRight: 4999,
              rightToLeft: false,
              atAnchor: true,
            },
            5000,
            projected,
          )?.shapeOutside,
        ).toMatch(/^polygon\(/u);
      }
    } finally {
      snapshot.Dispose();
      reopened.Dispose();
    }
    const session = createWriterDocumentSession();
    try {
      const copy = (await readOdtDocument(archive, metadata)).document;
      session.docShell.ReplaceDocument(copy, session.docShell.GetDocumentState(), {
        kind: "input",
        name: "contour.odt",
        mediaType: "application/vnd.oasis.opendocument.text",
        filterId: "writer8",
        source: { kind: "external", reference: archive },
      });
      const { frame, node } = picture(copy);
      expect(session.view.GetWrtShell().GotoFly(frame)).toBe(true);
      session.view.Execute(WRITER_COMMAND_IDS.rotateLeft);
      const points = GetGraphicFrameContour(node, new SwRect(0, 0, 1200, 600), true);
      expect(points[0]).toContainEqual([300, 900]);
      // The original tdf143760 dispatch clears the contour flag when Wrap Off is applied.
      session.view.Execute(WRITER_COMMAND_IDS.wrapOff);
      expect(frame.GetSurround().IsContour()).toBe(false);
      expect(node.GetContourAPI()).toBeUndefined();
      const saved = await writeOdtDocument(copy, metadata);
      const { document: restored } = await readOdtDocument(saved, metadata);
      try {
        expect(picture(restored).frame.GetSurround().IsContour()).toBe(false);
        expect(picture(restored).node.GetContourAPI()).toBeUndefined();
      } finally {
        restored.Dispose();
      }
      expect(session.view.GetWrtShell().Undo()).toBe(true);
      expect(frame.GetSurround().IsContour()).toBe(true);
      expect(node.GetContourAPI()).toBeUndefined();
    } finally {
      session.Close();
    }
  } finally {
    doc.Dispose();
  }
});

it("reads linear contour paths and discards saved vertices marked recreate on edit", /** Exercises original sibling ordering and the native automatic-contour import rule. @returns Nothing. */ () => {
  const paths = fixture(
    '<draw:contour-path svg:width="80px" svg:height="40px" svg:viewBox="0 0 80 40" svg:d="M0 0 L20 0 V20 Z m40 0 h20 v20 z"/>',
    true,
  );
  const automatic = fixture(polygon.replace("/>", ' draw:recreate-on-edit="true"/>'));
  try {
    expect(picture(paths).node.GetContourAPI()?.polygons).toEqual([
      [
        [0, 0],
        [20, 0],
        [20, 20],
        [0, 0],
      ],
      [
        [40, 0],
        [60, 0],
        [60, 20],
        [40, 0],
      ],
    ]);
    expect(picture(automatic).node.GetContourAPI()).toEqual({
      automatic: true,
      pixel: true,
      polygons: [],
    });
  } finally {
    paths.Dispose();
    automatic.Dispose();
  }
});

it("regenerates a saved automatic contour when the Writer layout first needs it", /** Exercises lazy device decoding, alpha wrapping and regenerated ODT output. @returns Completion. */ async () => {
  const doc = fixture(polygon.replace("/>", ' draw:recreate-on-edit="true"/>'));
  const session = createWriterDocumentSession();
  const pixels = new Uint8ClampedArray(80 * 40 * 4);
  for (const [x, y, alpha] of [
    [8, 4, 255],
    [42, 4, 1],
    [8, 14, 255],
    [22, 14, 255],
  ] as const)
    pixels[(y * 80 + x) * 4 + 3] = alpha;
  const close = vi.fn();
  const decode = vi.fn().mockResolvedValue({ width: 80, height: 40, close });
  vi.stubGlobal("createImageBitmap", decode);
  const canvas = vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    drawImage: vi.fn(),
    getImageData: vi.fn().mockReturnValue({ data: pixels }),
  } as unknown as CanvasRenderingContext2D);
  const { frame, node } = picture(doc);
  session.docShell.ReplaceDocument(doc, session.docShell.GetDocumentState(), {
    kind: "input",
    name: "automatic.odt",
    mediaType: "application/vnd.oasis.opendocument.text",
    filterId: "writer8",
    source: { kind: "external", reference: new Uint8Array() },
  });
  const workbench = render(createElement(WriterWorkbench, { isActive: true, view: session.view }));
  try {
    expect(
      workbench.container.querySelector<HTMLElement>("[data-writer-graphic-wrap]")?.style
        .shapeOutside,
    ).toMatch(/^inset\(/u);
    await waitFor(
      /** Waits for device geometry to reach the mounted float. @returns Nothing. */ () => {
        const float = workbench.container.querySelector<HTMLElement>("[data-writer-graphic-wrap]");
        expect(float?.style.shapeOutside).toMatch(/^polygon\(/u);
      },
    );
    expect(node.GetContourAPI()).toEqual({
      pixel: true,
      automatic: true,
      polygons: [
        [
          [8, 4],
          [8, 14],
          [22, 14],
          [42, 4],
          [8, 4],
        ],
      ],
    });
    expect(close).toHaveBeenCalledOnce();
    expect(decode).toHaveBeenCalledOnce();
    expect(doc.GetUndoManager().GetUndoActionCount()).toBe(0);
    expect(session.docShell.IsModified()).toBe(false);
    const archive = await writeOdtDocument(doc, metadata);
    const xml = await (await DocumentArchive.open(archive)).readTextEntry("content.xml");
    expect(xml).toContain('draw:recreate-on-edit="true"');
    expect(xml).toContain('draw:points="8,4 8,14 22,14 42,4"');
    await act(
      /** Disables contour wrapping through the original selected-frame command. @returns Nothing. */ async () => {
        expect(session.view.GetWrtShell().GotoFly(frame)).toBe(true);
        session.view.Execute(WRITER_COMMAND_IDS.wrapOff);
      },
    );
    expect(node.HasContour()).toBe(false);
    await act(
      /** Restores the wrap flag and lets layout regenerate its automatic geometry. @returns Completion. */
      async () => expect(session.view.GetWrtShell().Undo()).toBe(true),
    );
    expect(node.HasContour()).toBe(true);
    expect(decode).toHaveBeenCalledOnce();
  } finally {
    workbench.unmount();
    session.Close();
    canvas.mockRestore();
    vi.unstubAllGlobals();
  }
});

it("distinguishes an empty generated contour from an unavailable contour", /** Checks the native no-exclusion result after a successful empty scan. @returns Nothing. */ () => {
  const doc = fixture("");
  try {
    const { frame, node } = picture(doc);
    const area = new SwRect(0, 0, 1200, 600);
    const context = { printLeft: 0, printRight: 4999, rightToLeft: false, atAnchor: true };
    expect(node.HasContour()).toBe(false);
    expect(ProjectGraphicWrapFloat(frame, area, context, 5000)).toMatchObject({ side: "left" });
    node.CreateContour([]);
    const contour = GetGraphicFrameContour(node, area, true);
    expect(node.HasContour()).toBe(true);
    expect(contour).toEqual([]);
    expect(ProjectGraphicWrapFloat(frame, area, context, 5000, contour)).toBeUndefined();
  } finally {
    doc.Dispose();
  }
});

it("flattens curved ODT contours after the view-box transform for layout and persistence", /** Checks the original UNO boundary, Worker snapshots, projected shape and flattening on ODT export. @returns Completion. */ async () => {
  const doc = fixture(
    '<draw:contour-path svg:width="80px" svg:height="40px" svg:viewBox="10 20 40 20" svg:d="M10 20 C10 40 50 40 50 20 Z"/>',
  );
  const snapshot = decodeWriterDocument(structuredClone(encodeWriterDocument(doc)));
  try {
    const { node, frame } = picture(doc);
    const points = node.GetContourAPI()?.polygons[0];
    expect(points?.[0]).toEqual([0, 0]);
    expect(points).toContainEqual([40, 30]);
    expect(points?.at(-1)).toEqual([0, 0]);
    expect(picture(snapshot).node.GetContourAPI()).toEqual(node.GetContourAPI());
    const area = new SwRect(0, 0, 1200, 600);
    const projected = GetGraphicFrameContour(node, area, true);
    const wrap = ProjectGraphicWrapFloat(
      frame,
      area,
      {
        printLeft: 0,
        printRight: 4999,
        rightToLeft: false,
        atAnchor: true,
      },
      5000,
      projected,
    );
    expect(wrap?.shapeOutside).toContain("40px 30px");
    const archive = await writeOdtDocument(doc, metadata);
    const xml = await (await DocumentArchive.open(archive)).readTextEntry("content.xml");
    expect(xml).toContain("<draw:contour-polygon");
    expect(xml).not.toContain("<draw:contour-path");
    const reopened = (await readOdtDocument(archive, metadata)).document;
    try {
      expect(picture(reopened).node.GetContourAPI()?.polygons[0]).toEqual(points?.slice(0, -1));
    } finally {
      reopened.Dispose();
    }
  } finally {
    snapshot.Dispose();
    doc.Dispose();
  }
});

it("uses the historical post-close relative origin only for old ODF generators", /** Exercises the native metadata choice with the same SVG path. @returns Nothing. */ () => {
  const path =
    '<draw:contour-path svg:width="80px" svg:height="40px" svg:viewBox="0 0 80 40" svg:d="M0 0 L20 0 V20 Z m40 0 h10 v10 z"/>';
  const current = fixture(path);
  const legacy = fixture(path, false, "OpenOffice.org 1.1");
  try {
    expect(picture(current).node.GetContourAPI()?.polygons[1]?.[0]).toEqual([40, 0]);
    expect(picture(legacy).node.GetContourAPI()?.polygons[1]?.[0]).toEqual([60, 20]);
  } finally {
    current.Dispose();
    legacy.Dispose();
  }
});
