/** @fileoverview Reads raster pixel extents from the encoded Graphic value without a browser device. */
import { Size } from "../../../tools/inc/gen";

/** Reads a JPEG Start of Frame before the compressed pixel stream. @param bytes - Original JPEG bytes. @param data - Big-endian JPEG data view. @returns Pixel extent or an empty size. */
function ReadJpegSize(bytes: Uint8Array, data: DataView): Size {
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8) return new Size();
  let offset = 2;
  while (bytes[offset] === 0xff) {
    while (bytes[offset] === 0xff) offset++;
    const marker = bytes[offset++];
    if (marker === undefined || marker === 0xda || marker === 0xd9) break;
    if (marker === 1 || (marker >= 0xd0 && marker <= 0xd7)) continue;
    if (offset + 2 > data.byteLength) break;
    const length = data.getUint16(offset);
    if (length < 2 || offset + length > data.byteLength) break;
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      if (length < 8) break;
      return new Size(data.getUint16(offset + 5), data.getUint16(offset + 3));
    }
    offset += length;
  }
  return new Size();
}

/** Reads original pixel dimensions from the represented raster headers. @param bytes - Encoded value. @param mediaType - Detected graphic media type. @returns Raster pixel extent or an empty size. */
export function ReadEncodedRasterSize(bytes: Uint8Array, mediaType: string): Size {
  const data = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  switch (mediaType) {
    case "image/png":
      if (
        bytes.length >= 24 &&
        data.getUint32(0) === 0x89504e47 &&
        data.getUint32(4) === 0x0d0a1a0a &&
        data.getUint32(8) === 13 &&
        data.getUint32(12) === 0x49484452
      )
        return new Size(data.getUint32(16), data.getUint32(20));
      break;
    case "image/jpeg":
      return ReadJpegSize(bytes, data);
    case "image/gif":
      if (bytes.length >= 10 && data.getUint32(0) === 0x47494638) {
        const version = data.getUint16(4);
        if (version === 0x3761 || version === 0x3961)
          return new Size(data.getUint16(6, true), data.getUint16(8, true));
      }
      break;
  }
  return new Size();
}
