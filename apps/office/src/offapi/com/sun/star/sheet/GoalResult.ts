/** @fileoverview Original GoalResult IDL value and CPPU struct type. */
import type { Type } from "../../../../../cppu/inc/com/sun/star/uno/Type";
import { UnoType, getTypeFromTypeDescriptionReference } from "../../../../../cppu/inc/unotype";
import {
  typelib_static_struct_type_init,
  type typelib_TypeDescriptionReference as R,
} from "../../../../../cppu/inc/typelib/typedescription";

const theType: [R | null] = [null];

/** Original two-double member declaration. @returns Borrowed UNO struct type. */
export function cppu_detail_getUnoType_GoalResult(): Type {
  if (theType[0] === null) {
    const double = UnoType.get("double").getTypeLibType() as R;
    typelib_static_struct_type_init(
      theType,
      new TextEncoder().encode("com.sun.star.sheet.GoalResult\0"),
      null,
      2,
      [double, double],
      null,
    );
  }
  return getTypeFromTypeDescriptionReference(theType);
}

/** Published numeric result with independently owned native scalar members. */
export class GoalResult {
  private readonly divergence: [number] = [0];
  private readonly result: [number] = [0];

  /** Reads the amount by which the result changed. @returns Original divergence field. */
  get Divergence(): number {
    return this.divergence[0];
  }
  /** Sets the original divergence field. @param value - New divergence. @returns Nothing. */
  set Divergence(value: number) {
    this.divergence[0] = value;
  }
  /** Reads the computed value. @returns Original result field. */
  get Result(): number {
    return this.result[0];
  }
  /** Sets the computed value. @param value - New result. @returns Nothing. */
  set Result(value: number) {
    this.result[0] = value;
  }
  /** Borrows the actual struct member at its declared offset. @param offset - Member offset. @returns Logical member lvalue. */
  get(offset: number): [number] {
    return offset === 0 ? this.divergence : this.result;
  }
}
