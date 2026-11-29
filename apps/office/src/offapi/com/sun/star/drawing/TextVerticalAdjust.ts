/** @fileoverview Original drawing TextVerticalAdjust enumeration from TextVerticalAdjust.idl. */
import type { Type } from "../../../../../cppu/inc/com/sun/star/uno/Type";
import {
  typelib_static_enum_type_init,
  type typelib_TypeDescriptionReference as R,
} from "../../../../../cppu/inc/typelib/typedescription";
import { getTypeFromTypeDescriptionReference } from "../../../../../cppu/inc/unotype";
/** Original values and normal generated width sentinel. */
export enum TextVerticalAdjust {
  TOP = 0,
  CENTER = 1,
  BOTTOM = 2,
  BLOCK = 3,
  MAKE_FIXED_SIZE = 0x7fffffff,
}
const the_type: [R | null] = [null];
/** Original normal enum getter uses the existing CPPU static enum factory. @returns Borrowed cached type. */
export function cppu_detail_getUnoType_TextVerticalAdjust(): Type {
  if (the_type[0] === null)
    typelib_static_enum_type_init(
      the_type,
      new TextEncoder().encode("com.sun.star.drawing.TextVerticalAdjust\0"),
      0,
    );
  return getTypeFromTypeDescriptionReference(the_type);
}
