/** @fileoverview UNO text.GraphicCrop's four signed-long members and CPPU type binding. */
import type { Type } from "../../../../../cppu/inc/com/sun/star/uno/Type";
import { UnoType, getTypeFromTypeDescriptionReference } from "../../../../../cppu/inc/unotype";
import {
  typelib_static_struct_type_init,
  type typelib_TypeDescriptionReference as R,
} from "../../../../../cppu/inc/typelib/typedescription";

const theType: [R | null] = [null];

/** Returns the original UNO struct type. @returns GraphicCrop type. */
export function cppu_detail_getUnoType_GraphicCrop(): Type {
  if (theType[0] === null) {
    const member = UnoType.get("sal_Int32").getTypeLibType() as R;
    typelib_static_struct_type_init(
      theType,
      new TextEncoder().encode("com.sun.star.text.GraphicCrop\0"),
      null,
      4,
      [member, member, member, member],
      null,
    );
  }
  return getTypeFromTypeDescriptionReference(theType);
}

/** Original GraphicCrop value in IDL member order. */
export class GraphicCrop {
  private readonly members: Record<0 | 4 | 8 | 12, [number]> = {
    0: [0],
    4: [0],
    8: [0],
    12: [0],
  };

  /** Constructs the original scalar struct. @param top - Top edge. @param bottom - Bottom edge. @param left - Left edge. @param right - Right edge. @returns Struct. */
  constructor(top = 0, bottom = 0, left = 0, right = 0) {
    this.Top = top;
    this.Bottom = bottom;
    this.Left = left;
    this.Right = right;
  }

  /** Reads the original top crop. @returns Signed length. */
  get Top(): number {
    return this.members[0][0];
  }
  /** Stores the original top crop. @param value - Signed length. @returns Nothing. */
  set Top(value: number) {
    this.members[0][0] = value | 0;
  }

  /** Reads the original bottom crop. @returns Signed length. */
  get Bottom(): number {
    return this.members[4][0];
  }
  /** Stores the original bottom crop. @param value - Signed length. @returns Nothing. */
  set Bottom(value: number) {
    this.members[4][0] = value | 0;
  }

  /** Reads the original left crop. @returns Signed length. */
  get Left(): number {
    return this.members[8][0];
  }
  /** Stores the original left crop. @param value - Signed length. @returns Nothing. */
  set Left(value: number) {
    this.members[8][0] = value | 0;
  }

  /** Reads the original right crop. @returns Signed length. */
  get Right(): number {
    return this.members[12][0];
  }
  /** Stores the original right crop. @param value - Signed length. @returns Nothing. */
  set Right(value: number) {
    this.members[12][0] = value | 0;
  }

  /** Borrows the member addressed by native compound metadata. @param offset - Byte offset. @returns Scalar cell. */
  get(offset: number): [number] {
    return this.members[offset as 0 | 4 | 8 | 12];
  }
}
