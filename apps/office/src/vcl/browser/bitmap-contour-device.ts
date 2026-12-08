/** @fileoverview Native browser decoding for the portable VCL bitmap contour scan. */
import {
  GetBitmapContour,
  type BitmapContourPoint,
  type BitmapContourRect,
} from "../source/bitmap/bitmap-contour";
import { AlphaCombineOr } from "../source/bitmap/alpha";
import { CreateAlphaMask, GetBitmapColor, type BitmapRGB } from "../source/bitmap/bitmappaint";
import { Graphic } from "../source/gdi/graph";

/** Reads the source alpha model and excludes animated PNG data. @param bytes - Original PNG. @returns Alpha-channel presence, or absence for an animation. */
function readPngAlpha(bytes: Uint8Array): boolean | undefined {
  let alpha = bytes[25] === 4 || bytes[25] === 6;
  const data = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  for (let offset = 8; offset + 12 <= bytes.length;) {
    const length = data.getUint32(offset);
    const tag = data.getUint32(offset + 4);
    if (tag === 0x6163544c) return undefined; // acTL precedes IDAT.
    if (tag === 0x74524e53) alpha = true; // tRNS carries alpha for an indexed or opaque color model.
    if (tag === 0x49444154) break;
    offset += 12 + length;
  }
  return alpha;
}

const contours = new WeakMap<Graphic, Promise<BitmapContourPoint[] | undefined>>();

/** Borrows a decoded still bitmap on a browser canvas. @param graphic - Immutable encoded graphic. @returns Device context with the original alpha model. */
async function decodeBitmap(graphic: Graphic) {
  if (graphic.mediaType !== "image/png" && graphic.mediaType !== "image/jpeg") return undefined;
  const bytes = graphic.GetNativeData();
  const alpha = graphic.mediaType === "image/png" ? readPngAlpha(bytes) : false;
  if (alpha === undefined || typeof createImageBitmap !== "function") return undefined;
  const bitmap = await createImageBitmap(new Blob([bytes], { type: graphic.mediaType }), {
    imageOrientation: "none",
    colorSpaceConversion: "none",
  });
  try {
    const canvas = document.createElement("canvas");
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) return undefined;
    context.drawImage(bitmap, 0, 0);
    return { canvas, context, alpha };
  } finally {
    bitmap.close();
  }
}

/** Reads the original polygon from the decoded device raster. @param graphic - Encoded bitmap. @param area - Optional scan bounds. @returns Original closed device contour. */
async function decodeBitmapContour(
  graphic: Graphic,
  area?: BitmapContourRect,
): Promise<BitmapContourPoint[] | undefined> {
  try {
    const bitmap = await decodeBitmap(graphic);
    if (!bitmap) return undefined;
    const { width, height } = bitmap.canvas;
    return GetBitmapContour(
      bitmap.context.getImageData(0, 0, width, height).data,
      width,
      height,
      bitmap.alpha,
      area,
    );
  } catch {
    return undefined;
  }
}

/** Applies a transparent color mask and encodes the resulting still bitmap. @param graphic - Immutable original. @param point - Chosen pixel. @param tolerance - Allowed channel variation in percent. @returns Masked graphic or absence when the device cannot decode it. */
export async function maskBitmapColor(
  graphic: Graphic,
  point: BitmapContourPoint,
  tolerance: number,
): Promise<Graphic | undefined> {
  try {
    const bitmap = await decodeBitmap(graphic);
    if (!bitmap) return undefined;
    const { canvas, context } = bitmap;
    const { width, height } = canvas;
    const [x, y] = point;
    if (x < 0 || y < 0 || x >= width || y >= height) return undefined;
    const image = context.getImageData(0, 0, width, height);
    const pixels = image.data;
    const selected = GetBitmapColor(pixels, (y * width + x) * 4);
    const mask = CreateAlphaMask(pixels, selected, Math.trunc((tolerance * 255) / 100));
    AlphaCombineOr(mask, pixels);
    context.putImageData(image, 0, 0);
    const result = await new Promise<Blob | null>(
      /** Encodes PNG through the native browser device. @param done - Resolves the encoded bitmap. @returns Nothing. */
      (done) => canvas.toBlob(done, "image/png"),
    );
    return result
      ? new Graphic(new Uint8Array(await result.arrayBuffer()), "image/png", graphic.GetPrefSize())
      : undefined;
  } catch {
    return undefined;
  }
}

/** Reads one raster for live pipette color feedback without decoding on each pointer move. @param graphic - Encoded bitmap. @returns The original pixel sampler. */
export async function readBitmapColorPicker(
  graphic: Graphic,
): Promise<((point: BitmapContourPoint) => BitmapRGB) | undefined> {
  try {
    const bitmap = await decodeBitmap(graphic);
    if (!bitmap) return undefined;
    const { width, height } = bitmap.canvas;
    const { data } = bitmap.context.getImageData(0, 0, width, height);
    return (
      /** Samples the decoded color for the status swatch. @param point - Original bitmap point. @returns Device RGB. */
      ([x, y]) => GetBitmapColor(data, (y * width + x) * 4)
    );
  } catch {
    return undefined;
  }
}

/** Shares the immutable still bitmap's contour across mounted views. @param graphic - Encoded bitmap. @param area - Optional original workspace. @returns Shared device work for complete bitmaps. */
export function readBitmapContour(
  graphic: Graphic,
  area?: BitmapContourRect,
): Promise<BitmapContourPoint[] | undefined> {
  if (area) return decodeBitmapContour(graphic, area);
  const existing = contours.get(graphic);
  if (existing) return existing;
  const contour = decodeBitmapContour(graphic);
  contours.set(graphic, contour);
  return contour;
}
