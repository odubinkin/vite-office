/** @fileoverview Native Graphic value for embedded encoded images transported between office filters. */
import { Size, type ReadonlySize } from "../../../tools/inc/gen";
import { ReadEncodedRasterSize } from "../graphic/impgraph-raster";

/** Owns the original encoded image and its physical preferred size. */
export class Graphic {
  private readonly data: Uint8Array<ArrayBuffer>;
  private readonly prefSize: Size;
  private readonly pixelSize: Size;

  /** Creates an embedded graphic value. @param data - Encoded image bytes. @param mediaType - Image media type. @param prefSize - Preferred size in twips. @param pixelSize - Decoded pixel extent when already supplied by the graphics device. @returns Independent graphic. */
  constructor(
    data: Uint8Array,
    readonly mediaType: string,
    prefSize: ReadonlySize,
    pixelSize?: ReadonlySize,
  ) {
    this.data = Uint8Array.from(data);
    this.prefSize = new Size(prefSize);
    this.pixelSize = pixelSize ? new Size(pixelSize) : ReadEncodedRasterSize(this.data, mediaType);
  }

  /** Reports whether the graphic contains any encoded data. @returns Native empty-graphic state. */
  public IsNone(): boolean {
    return this.data.length === 0;
  }

  /** Compares native encoded image values without transferring ownership. @param other - Candidate graphic. @returns Whether the encoded graphic matches. */
  public Equals(other: Graphic): boolean {
    if (this === other) return true;
    return (
      this.mediaType === other.mediaType &&
      this.data.length === other.data.length &&
      this.data.every(
        /** Compares one encoded byte. @param byte - Encoded byte. @param index - Byte index. @returns Equality. */
        (byte, index) => byte === other.data[index],
      )
    );
  }

  /** Copies the image bytes for package output or Worker transfer. @returns Owned byte array. */
  GetNativeData(): Uint8Array<ArrayBuffer> {
    return this.data.slice();
  }

  /** Reads raster dimensions independently of preferred document size. @returns Pixel extent. */
  GetSizePixel(): Size {
    return new Size(this.pixelSize);
  }

  /** Reads the preferred extent in the graphic's twip map mode. @returns Independent size. */
  GetPrefSize(): Size {
    return new Size(this.prefSize);
  }
}
