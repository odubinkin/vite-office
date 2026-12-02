/** @fileoverview Browser baseline projection for original Calc escapement items. */
import {
  DFLT_ESC_AUTO_SUB,
  DFLT_ESC_AUTO_SUPER,
  MAX_ESC_POS,
} from "../../../editeng/inc/escapementitem.constants";
import type { SvxEscapementItem } from "../../../editeng/inc/escapementitem";
/** Original size and baseline values for an escaped character portion. */
export interface ScCellEscapement {
  readonly size: number;
  readonly offset: number;
}

/** Resolves source automatic escapement with the native no-device fallback. @param attribute - The original escapement item. @returns Relative size and baseline shift. */
export function cellEscapement(attribute: SvxEscapementItem): ScCellEscapement {
  const size = attribute.GetProportionalHeight();
  const escape = attribute.GetEsc();
  // SvxFont::SetNonAutoEscapement has this fallback when no VCL device is supplied.
  const offset =
    escape === DFLT_ESC_AUTO_SUPER
      ? Math.trunc(0.8 * (100 - size))
      : escape === DFLT_ESC_AUTO_SUB
        ? Math.trunc(-0.2 * (100 - size))
        : Math.max(-MAX_ESC_POS, Math.min(MAX_ESC_POS, escape));
  return { size, offset };
}
