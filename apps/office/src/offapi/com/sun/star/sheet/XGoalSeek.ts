/** @fileoverview Complete original XGoalSeek IDL declaration and normal CPPU type binding. */
import type { Type } from "../../../../../cppu/inc/com/sun/star/uno/Type";
import type { XInterface } from "../../../../../cppu/inc/com/sun/star/uno/XInterface";
import { UnoType, getTypeFromTypeDescriptionReference } from "../../../../../cppu/inc/unotype";
import {
  typelib_static_mi_interface_type_init,
  type typelib_TypeDescriptionReference as R,
} from "../../../../../cppu/inc/typelib/typedescription";
import type { OUStringConstReference } from "../../../../../sal/inc/rtl/ustring";
import type { CellAddress } from "../table/CellAddress";
import type { GoalResult } from "./GoalResult";

/** Original published spreadsheet goal seek operation. */
export interface XGoalSeek extends XInterface {
  /** Finds a variable value for the requested formula target. @param formula - Formula position. @param variable - Trial position. @param target - Target text. @returns Best value and divergence. */
  seekGoal(formula: CellAddress, variable: CellAddress, target: OUStringConstReference): GoalResult;
}

const theType: [R | null] = [null];

/** Original generated interface type getter. @returns Borrowed registered type. */
export function cppu_detail_getUnoType(): Type {
  if (theType[0] === null)
    typelib_static_mi_interface_type_init(
      theType,
      new TextEncoder().encode("com.sun.star.sheet.XGoalSeek\0"),
      0,
      null,
    );
  return getTypeFromTypeDescriptionReference(theType);
}

/** Original generated static type selection. */
export const XGoalSeek = Object.freeze({
  /** Resolves the actual CPPU interface. @returns Borrowed type. */
  static_type(): Type {
    return UnoType.get(cppu_detail_getUnoType);
  },
});
