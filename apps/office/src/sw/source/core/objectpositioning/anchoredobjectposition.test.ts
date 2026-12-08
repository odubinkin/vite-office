/** @fileoverview Checks the native Writer content fly's vertical placement. */
import { expect, it } from "vitest";
import { HoriOrientation as H } from "../../../../offapi/com/sun/star/text/HoriOrientation";
import { RelOrientation as R } from "../../../../offapi/com/sun/star/text/RelOrientation";
import { VertOrientation as V } from "../../../../offapi/com/sun/star/text/VertOrientation";
import { WrapTextMode } from "../../../../offapi/com/sun/star/text/WrapTextMode";
import { RndStdIds } from "../../../../svx/inc/swframetypes";
import { SwFormatAnchor } from "../../../inc/fmtanchr";
import { SwFormatHoriOrient, SwFormatVertOrient } from "../../../inc/fmtornt";
import { SwFormatSurround } from "../../../inc/fmtsrnd";
import { SwDoc } from "../doc/doc";
import { CalcRelPosX, CalcRelPosY } from "./anchoredobjectposition";

it("uses the actual fly item and physical page or paragraph extents for vertical alignment", /** Covers Word's negative paragraph offset, page areas, and original no-wrap bottom alignment. @returns Nothing. */ () => {
  const doc = new SwDoc();
  try {
    const format = doc.MakeFlyFrameFormat("Picture", doc.GetDfltFrameFormat());
    const page = { ...doc.GetPageDesc().GetValue(), height: 10000 };
    const body = { ...page, topMargin: 1500, bottomMargin: 1200 };
    const env = { page, body, anchorTop: 2000, anchorHeight: 400 };
    /** Stores a native orientation and resolves its offset. @param relation - Reference area. @param align - Vertical alignment. @param pos - Manual position. @returns Relative top in twips. */
    function position(relation: number, align: number, pos = 0): number {
      const item = new SwFormatVertOrient(pos, align, relation);
      try {
        format.SetFormatAttr(item);
        return CalcRelPosY(format, 100, env);
      } finally {
        item.Dispose();
      }
    }
    expect(position(R.FRAME, V.NONE, -180)).toBe(-180);
    expect(position(R.PAGE_FRAME, V.TOP)).toBe(-2000);
    expect(position(R.PAGE_PRINT_AREA, V.NONE, 200)).toBe(-300);
    expect(position(R.PAGE_PRINT_AREA_BOTTOM, V.NONE, 25)).toBe(6825);
    expect(position(R.PAGE_PRINT_AREA_TOP, V.CENTER)).toBe(-1300);
    expect(position(R.PAGE_PRINT_AREA_TOP, V.BOTTOM)).toBe(-600);
    expect(position(R.FRAME, V.CENTER)).toBe(150);
    expect(position(R.TEXT_LINE, V.TOP)).toBe(-100);
    expect(position(R.TEXT_LINE, V.CENTER)).toBe(-50);
    expect(position(R.TEXT_LINE, V.BOTTOM)).toBe(0);
    expect(position(R.TEXT_LINE, V.NONE, 25)).toBe(-25);
    expect(position(R.FRAME, V.BOTTOM)).toBe(300);
    const surround = new SwFormatSurround(WrapTextMode.NONE);
    try {
      format.SetFormatAttr(surround);
      expect(position(R.FRAME, V.BOTTOM)).toBe(400);
    } finally {
      surround.Dispose();
    }
  } finally {
    doc.Dispose();
  }
});

it("retains frame-bound center and bottom alignment with either through wrap or fixed parent size", /** Covers all branches of the native to-layout positioning condition. @returns Nothing. */ () => {
  const doc = new SwDoc();
  const format = doc.MakeFlyFrameFormat("Nested", doc.GetDfltFrameFormat());
  const anchor = new SwFormatAnchor(RndStdIds.FLY_AT_FLY);
  const bottom = new SwFormatVertOrient(0, V.BOTTOM, R.FRAME);
  const center = new SwFormatVertOrient(0, V.CENTER, R.FRAME);
  const none = new SwFormatSurround(WrapTextMode.NONE);
  const through = new SwFormatSurround(WrapTextMode.THROUGH);
  try {
    const page = doc.GetPageDesc().GetValue();
    const env = { page, body: page, anchorTop: 2000, anchorHeight: 400 };
    format.SetFormatAttr(anchor);
    format.SetFormatAttr(bottom);
    format.SetFormatAttr(none);
    expect(CalcRelPosY(format, 100, env)).toBe(0);
    expect(CalcRelPosY(format, 100, { ...env, anchorFixedSize: true })).toBe(300);
    format.SetFormatAttr(through);
    expect(CalcRelPosY(format, 100, env)).toBe(300);
    format.SetFormatAttr(center);
    expect(CalcRelPosY(format, 100, env)).toBe(150);
  } finally {
    through.Dispose();
    none.Dispose();
    bottom.Dispose();
    center.Dispose();
    anchor.Dispose();
    doc.Dispose();
  }
});

it("uses native physical page margin widths and mirrors the reference on even pages", /** Verifies the original PAGE_LEFT and PAGE_RIGHT alignment geometry for a page fly. @returns Nothing. */ () => {
  const doc = new SwDoc();
  const frame = doc.MakeFlyFrameFormat("Page frame", doc.GetDfltFrameFormat());
  const anchor = new SwFormatAnchor(RndStdIds.FLY_AT_PAGE, 2);
  const position = new SwFormatHoriOrient(200, H.NONE, R.PAGE_LEFT, true);
  try {
    frame.SetFormatAttr(anchor);
    frame.SetFormatAttr(position);
    const page = {
      ...doc.GetPageDesc().GetValue(),
      width: 10000,
      leftMargin: 1800,
      rightMargin: 1200,
    };
    const env = {
      page,
      physicalPageNumber: 1,
      availableWidth: 7000,
      paragraphLeft: 0,
      paragraphRight: 0,
      rightToLeft: false,
    };
    expect(CalcRelPosX(frame, 400, env).left).toBe(200);
    expect(CalcRelPosX(frame, 400, { ...env, physicalPageNumber: 2 }).left).toBe(9400);
    position.SetRelationOrient(R.PAGE_RIGHT);
    position.SetPosToggle(false);
    frame.SetFormatAttr(position);
    expect(CalcRelPosX(frame, 400, env).left).toBe(9000);
    position.SetRelationOrient(R.PAGE_FRAME);
    position.SetPos(-200);
    frame.SetFormatAttr(position);
    expect(CalcRelPosX(frame, 400, env).left).toBe(0);
  } finally {
    position.Dispose();
    anchor.Dispose();
    doc.Dispose();
  }
});

it("mirrors page and paragraph margin references for a text-bound fly", /** Checks native page and frame reference pairs in paragraph-relative coordinates. @returns Nothing. */ () => {
  const doc = new SwDoc();
  const frame = doc.MakeFlyFrameFormat("Text-bound frame", doc.GetDfltFrameFormat());
  const position = new SwFormatHoriOrient(200, H.NONE, R.PAGE_LEFT, true);
  try {
    const page = {
      ...doc.GetPageDesc().GetValue(),
      width: 10000,
      leftMargin: 1800,
      rightMargin: 1200,
    };
    const env = {
      page,
      physicalPageNumber: 1,
      availableWidth: 7000,
      paragraphLeft: 900,
      paragraphRight: 1300,
      rightToLeft: false,
    };
    const even = { ...env, physicalPageNumber: 2 };
    frame.SetFormatAttr(position);
    expect(CalcRelPosX(frame, 400, env).left).toBe(-1600);
    expect(CalcRelPosX(frame, 400, even).left).toBe(7600);
    position.SetRelationOrient(R.FRAME_LEFT);
    frame.SetFormatAttr(position);
    expect(CalcRelPosX(frame, 400, env).left).toBe(200);
    expect(CalcRelPosX(frame, 400, even).left).toBe(6400);
    position.SetHoriOrient(H.LEFT);
    frame.SetFormatAttr(position);
    expect(CalcRelPosX(frame, 400, even)).toEqual({ left: 6600, orientation: H.RIGHT });
  } finally {
    position.Dispose();
    doc.Dispose();
  }
});
