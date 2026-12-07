/** @fileoverview Native browser decoding for the portable VCL bitmap contour scan. */
import { GetBitmapContour, type BitmapContourPoint } from "../source/bitmap/bitmap-contour";
import type { Graphic } from "../source/gdi/graph";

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

/** Reads a still graphic at its original pixel size. @param graphic - Immutable encoded graphic. @returns Original closed pixel polygon or absence when the device cannot decode it. */
async function decodeBitmapContour(graphic: Graphic): Promise<BitmapContourPoint[] | undefined> {
  if (graphic.mediaType !== "image/png" && graphic.mediaType !== "image/jpeg") return undefined;
  const bytes = graphic.GetNativeData();
  const alpha = graphic.mediaType === "image/png" ? readPngAlpha(bytes) : false;
  if (alpha === undefined || typeof createImageBitmap !== "function") return undefined;
  const bitmap = await createImageBitmap(new Blob([bytes], { type: graphic.mediaType }), {
    imageOrientation: "none",
    colorSpaceConversion: "none",
  });
  try {
    const { width, height } = bitmap;
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) return undefined;
    context.drawImage(bitmap, 0, 0);
    return GetBitmapContour(context.getImageData(0, 0, width, height).data, width, height, alpha);
  } finally {
    bitmap.close();
  }
}

/** Shares the immutable still bitmap's contour across mounted views. @param graphic - Encoded bitmap. @returns Shared device work. */
export function readBitmapContour(graphic: Graphic): Promise<BitmapContourPoint[] | undefined> {
  const existing = contours.get(graphic);
  if (existing) return existing;
  const contour = decodeBitmapContour(graphic).catch(
    /** Leaves contours absent when the browser cannot read the source. @returns No value. */
    () => undefined,
  );
  contours.set(graphic, contour);
  return contour;
}
