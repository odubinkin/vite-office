/** @fileoverview Writer fly crop geometry from SwVirtFlyDrawObj::NbcCrop. */
import { HoriOrientation } from "../../../../offapi/com/sun/star/text/HoriOrientation";
import { VertOrientation } from "../../../../offapi/com/sun/star/text/VertOrientation";
import { Length, toTwips } from "../../../../o3tl/inc/unit_conversion";
import { SfxItemSet } from "../../../../svl/inc/itemset";
import { RndStdIds } from "../../../../svx/inc/swframetypes";
import { convertTwipToMm100 } from "../../../../tools/inc/UnitConversion";
import { RES_FRM_SIZE, RES_HORI_ORIENT, RES_VERT_ORIENT } from "../../../inc/hintids";
import { SetFlyFrameAttr } from "../doc/docfly";
import { SwCropGrf } from "../graphic/grfatr";
import { ApplyGraphicCrop } from "../graphic/ndgrf-attr";
import type { SwGrfNode } from "../graphic/ndgrf";
import type { SwFlyFrameFormat } from "../layout/atrfrm";

/** Drag in unrotated frame coordinates, retaining the position opposite the active handle. */
export interface SwFlyCropDrag {
  readonly width: number;
  readonly height: number;
  readonly x: -1 | 0 | 1;
  readonly y: -1 | 0 | 1;
  readonly dx: number;
  readonly dy: number;
  readonly rightPage: boolean;
}

/** Local bounds after dragging one crop grip. */
export interface SwFlyCropRect {
  readonly left: number;
  readonly top: number;
  readonly width: number;
  readonly height: number;
}

/** Projects the SdrDragCrop transformation around the opposite edge. @param drag - Original viewport and local movement. @returns New unrotated crop rectangle. */
export function GetFlyCropRect(drag: SwFlyCropDrag): SwFlyCropRect {
  const { width, height, x, y, dx, dy } = drag;
  const nextWidth = Math.max(1, Math.abs(Math.round(width + x * dx)));
  const nextHeight = Math.max(1, Math.abs(Math.round(height + y * dy)));
  return {
    left: x < 0 ? width - nextWidth : 0,
    top: y < 0 ? height - nextHeight : 0,
    width: nextWidth,
    height: nextHeight,
  };
}

/** Applies the Writer size, position and graphic attributes as a single document action. @param format - Original fly. @param node - Original image. @param drag - Local crop gesture. @returns Whether geometry or clip changed. */
export function CropFlyGraphic(
  format: SwFlyFrameFormat,
  node: SwGrfNode,
  drag: SwFlyCropDrag,
): boolean {
  if (
    format.GetProtect().IsSizeProtected() ||
    drag.width <= 0 ||
    drag.height <= 0 ||
    !Number.isFinite(drag.dx) ||
    !Number.isFinite(drag.dy)
  )
    return false;
  const rect = GetFlyCropRect(drag);
  const deltaWidth = rect.width - drag.width,
    deltaHeight = rect.height - drag.height;
  if (!rect.left && !rect.top && !deltaWidth && !deltaHeight) return false;

  const natural = node.GetTwipSize();
  if (!natural.Width() || !natural.Height()) return false;
  const [left, right, top, bottom] = node.GetCropGrf().QueryValue();
  const leftMetric = convertTwipToMm100(left),
    rightMetric = convertTwipToMm100(right);
  const topMetric = convertTwipToMm100(top),
    bottomMetric = convertTwipToMm100(bottom);
  const scaleX = (convertTwipToMm100(natural.Width()) - leftMetric - rightMetric) / drag.width;
  const scaleY = (convertTwipToMm100(natural.Height()) - topMetric - bottomMetric) / drag.height;
  /** Converts the truncated native mm100 crop back to twips. @param metric - Physical edge. @returns Original Writer unit. */
  function cropEdge(metric: number): number {
    return Number(toTwips(BigInt(Math.trunc(metric)), Length.mm100));
  }
  const crop = new SwCropGrf(
    cropEdge(leftMetric + rect.left * scaleX),
    cropEdge(rightMetric - (rect.left + deltaWidth) * scaleX),
    cropEdge(topMetric + rect.top * scaleY),
    cropEdge(bottomMetric - (rect.top + deltaHeight) * scaleY),
  );
  const doc = format.GetDoc();
  const items = new SfxItemSet(doc.GetAttrPool(), [
    [RES_FRM_SIZE, RES_FRM_SIZE],
    [RES_VERT_ORIENT, RES_HORI_ORIENT],
  ]);
  const size = format.GetFrameSize().Clone();
  const horizontal = format.GetHoriOrient().Clone();
  const vertical = format.GetVertOrient().Clone();
  try {
    size.SetWidth(Math.max(1, size.GetWidth() + deltaWidth));
    size.SetHeight(Math.max(1, size.GetHeight() + deltaHeight));
    items.Put(size);
    const angle = (-node.GetRotationGrf().GetValue() * Math.PI) / 1800;
    const cx = rect.left + deltaWidth / 2;
    const cy = rect.top + deltaHeight / 2;
    const moveX = Math.round(Math.cos(angle) * cx - Math.sin(angle) * cy - deltaWidth / 2);
    const moveY = Math.round(Math.sin(angle) * cx + Math.cos(angle) * cy - deltaHeight / 2);
    const asCharacter = format.GetAnchor().GetAnchorId() === RndStdIds.FLY_AS_CHAR;
    if (moveX && !asCharacter && horizontal.GetHoriOrient() === HoriOrientation.NONE) {
      horizontal.SetPos(
        horizontal.GetPos() + (horizontal.IsPosToggle() && !drag.rightPage ? -moveX : moveX),
      );
      items.Put(horizontal);
    }
    if (moveY && vertical.GetVertOrient() === VertOrientation.NONE) {
      vertical.SetPos(vertical.GetPos() + moveY);
      items.Put(vertical);
    }

    return doc.RunModelTransaction(
      /** Groups geometry and clipping in one action. @returns Whether the fly changed. */
      () => {
        const undo = doc.GetUndoManager();
        undo.StartUndo("Crop Image");
        try {
          const clipped = ApplyGraphicCrop(node, crop);
          const resized = SetFlyFrameAttr(format, items);
          return clipped || resized;
        } finally {
          undo.EndUndo();
        }
      },
    );
  } finally {
    items.Dispose();
    size.Dispose();
    horizontal.Dispose();
    vertical.Dispose();
    crop.Dispose();
  }
}
