/** @fileoverview Browser shape projection of native separated and padded contour ranges. */
import { expect, it } from "vitest";
import { SvxIndentValue } from "../../../editeng/inc/lrspitem";
import { WrapTextMode } from "../../../offapi/com/sun/star/text/WrapTextMode";
import { SwFormatSurround } from "../../inc/fmtsrnd";
import { SwRect } from "../../inc/swrect";
import { SwDoc } from "../../source/core/doc/doc";
import type { SwFrameContour } from "../../source/core/doc/notxtfrm";
import { GetObjRectWithSpaces } from "../../source/core/layout/anchoredobject";
import { SwFlyFrameFormat } from "../../source/core/layout/atrfrm";
import { ProjectGraphicWrapFloat } from "./writer-graphic-wrap";

const context = { printLeft: 0, printRight: 1499, atAnchor: true, rightToLeft: false };
const rings: SwFrameContour = [
  [
    [0, 0],
    [600, 0],
    [600, 300],
    [0, 300],
  ],
  [
    [0, 600],
    [300, 600],
    [300, 900],
    [0, 900],
  ],
];

it("projects separate occupied line bands without filling the vertical gap", /** Verifies compound contour geometry and asymmetric spacing at the actual browser shape contract. @returns Nothing. */ () => {
  const doc = new SwDoc();
  const format = new SwFlyFrameFormat(doc.GetAttrPool(), "Compound", doc.GetDfltFrameFormat());
  const wrap = new SwFormatSurround(WrapTextMode.RIGHT);
  const distance = format.GetLRSpace().Clone();
  try {
    wrap.SetContour(true);
    format.SetFormatAttr(wrap);
    distance.SetRight(SvxIndentValue.twips(90));
    format.SetFormatAttr(distance);
    const rect = GetObjRectWithSpaces(format, new SwRect(0, 0, 601, 901), { x: 0, y: 0 });
    const shaped = ProjectGraphicWrapFloat(format, rect, context, 1500, rings);
    expect(shaped).toMatchObject({ side: "left", width: 691 });
    expect(shaped?.shapeOutside).toMatch(/^polygon\(/u);
    expect(shaped?.shapeOutside).toContain("0px 20px, 0px 40px");
    expect(shaped?.shapeOutside).toContain(`${691 / 15}px 0px`);
    expect(shaped?.shapeOutside).toContain(`${391 / 15}px 60px`);
    expect(shaped?.shapeMargin).toBeUndefined();
  } finally {
    distance.Dispose();
    wrap.Dispose();
    format.Dispose();
    doc.Dispose();
  }
});

it("attaches a physical left wrap to the right float even at the opposite printable edge", /** Covers the resolved wrap side separately from the object's authored alignment. @returns Nothing. */ () => {
  const doc = new SwDoc();
  const format = new SwFlyFrameFormat(doc.GetAttrPool(), "Left wrap", doc.GetDfltFrameFormat());
  const wrap = new SwFormatSurround(WrapTextMode.LEFT);
  try {
    wrap.SetContour(true);
    format.SetFormatAttr(wrap);
    const shaped = ProjectGraphicWrapFloat(
      format,
      new SwRect(0, 0, 700, 901),
      context,
      1500,
      rings,
    );
    expect(shaped).toMatchObject({ side: "right", width: 1500 });
    expect(shaped?.shapeOutside).toContain("100px 20px, 100px 40px");
  } finally {
    wrap.Dispose();
    format.Dispose();
    doc.Dispose();
  }
});
