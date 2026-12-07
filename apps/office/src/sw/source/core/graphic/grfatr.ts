/** @fileoverview Native Writer graphic mirror item from grfatr.hxx and grfatr.cxx. */
import { Any } from "../../../../cppu/inc/com/sun/star/uno/Any";
import { CONVERT_TWIPS, SfxPoolItem } from "../../../../svl/inc/poolitem";
import { RES_GRFATR_MIRRORGRF } from "../../../inc/hintids";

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
