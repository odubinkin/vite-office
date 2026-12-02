/** @fileoverview Browser offsets for native Calc EditEngine escapement portions. */
import { EE_CHAR_ESCAPEMENT, EE_FEATURE_FIELD } from "../../../editeng/inc/eeitem";
import type { EditTextObject } from "../../../editeng/inc/editobj";
import {
  DFLT_ESC_AUTO_SUB,
  DFLT_ESC_AUTO_SUPER,
  MAX_ESC_POS,
} from "../../../editeng/inc/escapementitem.constants";
import type { SvxEscapementItem } from "../../../editeng/inc/escapementitem";
import type { SvxFieldItem } from "../../../editeng/inc/flditem";
import type { Section } from "../../../editeng/inc/section";
import type { ScInputEditEngine } from "../../source/ui/app/inputhdl.edit";
import type { ScDocument } from "../../inc/document";
import { GetCellFieldValue } from "../../source/core/tool/editutil";

/** Display offsets and original size/baseline values for one character portion. */
export interface ScCellEscapement {
  readonly start: number;
  readonly end: number;
  readonly size: number;
  readonly offset: number;
}

/** Projects character positions into expanded cell display coordinates, including native fields. @param source - Borrowed rich text. @param doc - Field evaluation context. @param prefix - Optional literal-entry prefix in the input. @returns Formatted character portions. */
export function cellEscapement(
  source: EditTextObject,
  doc: ScDocument,
  prefix = 0,
): ScCellEscapement[] {
  const sections: Section[] = [];
  source.GetAllSections(sections);
  const portions: ScCellEscapement[] = [];
  let paragraph = 0;
  let base = prefix;
  for (const section of sections) {
    while (paragraph < section.mnParagraph) base += source.GetTextLen(paragraph++) + 1;
    const field = section.maAttributes.find(
      /** Finds a one-character EditEngine field. @param item - Section attribute. @returns Match. */
      (item) => item.Which() === EE_FEATURE_FIELD,
    ) as SvxFieldItem | undefined;
    const data = field?.GetField();
    let fieldExpansion = 0;
    if (data) {
      const value = GetCellFieldValue(data, doc, [null]);
      try {
        fieldExpansion = value.getLength() - 1;
      } finally {
        value.dispose();
      }
    }
    const attribute = section.maAttributes.find(
      /** Finds the stored writing position. @param item - Section attribute. @returns Match. */
      (item) => item.Which() === EE_CHAR_ESCAPEMENT,
    ) as SvxEscapementItem | undefined;
    if (attribute && section.mnStart < section.mnEnd) {
      const size = attribute.GetProportionalHeight();
      const escape = attribute.GetEsc();
      // SvxFont::SetNonAutoEscapement has this fallback when no VCL device is supplied.
      const offset =
        escape === DFLT_ESC_AUTO_SUPER
          ? Math.trunc(0.8 * (100 - size))
          : escape === DFLT_ESC_AUTO_SUB
            ? Math.trunc(-0.2 * (100 - size))
            : Math.max(-MAX_ESC_POS, Math.min(MAX_ESC_POS, escape));
      if (offset !== 0 || size !== 100)
        portions.push({
          start: base + section.mnStart,
          end: base + section.mnEnd + fieldExpansion,
          offset,
          size,
        });
    }
    base += fieldExpansion;
  }
  return portions;
}

/** Reads a disposable edit snapshot for the worksheet browser control. @param engine - Active rich edit binding. @param doc - Workbook field context. @returns Character portions or undefined for the scalar input view. */
export function inputEscapement(
  engine: ScInputEditEngine | null,
  doc: ScDocument,
): ScCellEscapement[] | undefined {
  if (!engine) return undefined;
  const object = engine.CreateTextObject();
  try {
    return object ? cellEscapement(object, doc, engine.GetInputPrefix()) : [];
  } finally {
    object?.dispose();
  }
}
