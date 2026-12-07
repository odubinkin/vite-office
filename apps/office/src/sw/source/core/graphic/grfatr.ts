/** @fileoverview Native Writer graphic mirror item from grfatr.hxx and grfatr.cxx. */
import { SfxUInt16Item } from "../../../../svl/source/items/intitem";
import { Size, type ReadonlySize } from "../../../../tools/inc/gen";
import type { Degree10 } from "../../../../tools/inc/degree";
import { Any } from "../../../../cppu/inc/com/sun/star/uno/Any";
import { CONVERT_TWIPS, SfxPoolItem } from "../../../../svl/inc/poolitem";
import { SvxGrfCrop } from "../../../../svx/source/items/grfitem";
import {
  RES_GRFATR_CROPGRF,
  RES_GRFATR_MIRRORGRF,
  RES_GRFATR_ROTATION,
} from "../../../inc/hintids";

/** Native reflection axes. The enumerators name the axis, rather than the coordinate negated. */
export enum MirrorGraph {
  Dont,
  Vertical,
  Horizontal,
  Both,
}

/** Original UNO member IDs of the Writer graphic mirror item. */
export const MID_MIRROR_HORZ_EVEN_PAGES = 1;
export const MID_MIRROR_HORZ_ODD_PAGES = 2;
export const MID_MIRROR_VERT = 3;

/** Owns one native mirror mode and its alternating horizontal flag. */
export class SwMirrorGrf extends SfxPoolItem {
  /** Creates native no-flip defaults or an explicit mirror attitude. @param value - Original axis mode. @param toggle - Whether the horizontal flag toggles on left pages. @returns Independent item. */
  public constructor(
    private value = MirrorGraph.Dont,
    private toggle = false,
  ) {
    super(RES_GRFATR_MIRRORGRF);
  }

  /** Reads the native axis mode. @returns Mirror mode. */
  public GetValue(): MirrorGraph {
    return this.value;
  }

  /** Reads the alternating flag. @returns Whether horizontal mirroring toggles on the left page. */
  public IsGrfToggle(): boolean {
    return this.toggle;
  }

  /** Reads the original horizontal painting flag for the physical page side. @param rightPage - Whether the page is right-facing. @returns Whether the X coordinate is inverted. */
  public IsHorizontal(rightPage: boolean): boolean {
    return Boolean(this.value & MirrorGraph.Vertical) !== (!rightPage && this.toggle);
  }

  /** Reads the original vertical painting flag. @returns Whether the Y coordinate is inverted. */
  public IsVertical(): boolean {
    return Boolean(this.value & MirrorGraph.Horizontal);
  }

  /** Copies both original item members. @returns Independent mirror item. */
  public override Clone(): SwMirrorGrf {
    return new SwMirrorGrf(this.value, this.toggle);
  }

  /** Compares the native axis and alternating properties. @param other - Candidate item. @returns Value equality. */
  public override equals(other: SfxPoolItem): boolean {
    return (
      other instanceof SwMirrorGrf && other.value === this.value && other.toggle === this.toggle
    );
  }

  /** Reads a native graphic mirror property or the complete browser scalar tuple. @param output - Native Any if requested. @param member - UNO member ID. @returns Native success or complete stored value. */
  public override QueryValue(output?: Any, member = 0): boolean | readonly [MirrorGraph, boolean] {
    if (!output) return [this.value, this.toggle];
    const id = member & ~CONVERT_TWIPS;
    const val =
      id === MID_MIRROR_HORZ_EVEN_PAGES
        ? this.IsHorizontal(false)
        : id === MID_MIRROR_HORZ_ODD_PAGES
          ? this.IsHorizontal(true)
          : id === MID_MIRROR_VERT && this.IsVertical();
    output.insert([val], "bool");
    return id >= MID_MIRROR_HORZ_EVEN_PAGES && id <= MID_MIRROR_VERT;
  }

  /** Updates one native mirror property through original odd/even precedence. @param input - Native Any or stored browser tuple. @param member - UNO member ID. @returns Whether updated. */
  public override PutValue(input: unknown, member = 0): boolean {
    if (!(input instanceof Any)) {
      if (
        !Array.isArray(input) ||
        input.length !== 2 ||
        !Number.isInteger(input[0]) ||
        input[0] < MirrorGraph.Dont ||
        input[0] > MirrorGraph.Both ||
        typeof input[1] !== "boolean"
      )
        return false;
      this.value = input[0];
      this.toggle = input[1];
      return true;
    }
    const flag: [boolean] = [false];
    if (!input.extract(flag, "bool")) return false;
    const id = member & ~CONVERT_TWIPS;
    if (id === MID_MIRROR_VERT) {
      this.value = (this.value & MirrorGraph.Vertical) | (flag[0] ? MirrorGraph.Horizontal : 0);
      return true;
    }
    if (id !== MID_MIRROR_HORZ_EVEN_PAGES && id !== MID_MIRROR_HORZ_ODD_PAGES) return false;
    const odd = id === MID_MIRROR_HORZ_ODD_PAGES ? flag[0] : this.IsHorizontal(true);
    const even = id === MID_MIRROR_HORZ_EVEN_PAGES ? flag[0] : this.IsHorizontal(false);
    this.value = (this.value & MirrorGraph.Horizontal) | (odd ? MirrorGraph.Vertical : 0);
    this.toggle = odd !== even;
    return true;
  }
}

/** Owns the original rotation in tenths of a degree and its unrotated extent. */
export class SwRotationGrf extends SfxUInt16Item {
  private readonly unrotatedSize: Size;

  /** Creates the actual native rotation and carried frame extent. @param rotation - Original angle in tenths of a degree. @param size - Unrotated source extent. @returns Independent item. */
  public constructor(rotation: Degree10 = 0, size: ReadonlySize = new Size()) {
    super(RES_GRFATR_ROTATION, SwRotationGrf.checkAndCorrectValue(rotation));
    this.unrotatedSize = new Size(size);
  }

  /** Normalizes angles in the native value domain. @param rotation - Angle in tenths. @returns Corrected angle. */
  private static checkAndCorrectValue(rotation: Degree10): Degree10 {
    return rotation < 0 ? 3600 + (rotation % 3600) : rotation % 3600;
  }

  /** Reads the unrotated size carried by the native item. @returns Independent extent. */
  public GetUnrotatedSize(): Size {
    return new Size(this.unrotatedSize);
  }

  /** Clones the complete native item. @returns Independent rotation item. */
  public override Clone(): SwRotationGrf {
    const copy = new SwRotationGrf(0, this.unrotatedSize);
    copy.SetValue(this.GetValue());
    return copy;
  }

  /** Compares the angle and retained size. @param other - Candidate. @returns Equality. */
  public override equals(other: SfxPoolItem): boolean {
    return (
      other instanceof SwRotationGrf &&
      super.equals(other) &&
      this.unrotatedSize.Width() === other.unrotatedSize.Width() &&
      this.unrotatedSize.Height() === other.unrotatedSize.Height()
    );
  }

  /** Reads the stored angle. @returns Angle in tenths of a degree. */
  public override QueryValue(): number;
  /** Reads the original signed SHORT property. @param output - Destination Any. @returns Native success. */
  public override QueryValue(output: Any): boolean;
  /** Reads the original numeric or signed SHORT value. @param output - Optional destination. @returns Angle or native success. */
  public override QueryValue(output?: Any): number | boolean {
    if (!output) return this.GetValue();
    output.insert([this.GetValue()], "sal_Int16");
    return true;
  }

  /** Accepts the original signed SHORT input. @param input - Native Any or explicit host integer. @returns Whether updated. */
  public override PutValue(input: unknown): boolean {
    const angle: [number] = [0];
    if (input instanceof Any) {
      if (!input.extract(angle, "sal_Int16")) return false;
    } else {
      if (typeof input !== "number" || !Number.isInteger(input) || input < -32768 || input > 32767)
        return false;
      angle[0] = input;
    }
    this.SetValue(SwRotationGrf.checkAndCorrectValue(angle[0]));
    return true;
  }
}

/** Writer's concrete graphic crop attribute. */
export class SwCropGrf extends SvxGrfCrop {
  /** Creates native no-crop defaults or stores four signed twip extents. @param left - Left crop. @param right - Right crop. @param top - Top crop. @param bottom - Bottom crop. @returns Item. */
  constructor(left = 0, right = 0, top = 0, bottom = 0) {
    super(RES_GRFATR_CROPGRF, [left | 0, right | 0, top | 0, bottom | 0]);
  }

  /** Copies all four sides. @returns Independent crop. */
  override Clone(): SwCropGrf {
    return new SwCropGrf(...this.QueryValue());
  }
}
