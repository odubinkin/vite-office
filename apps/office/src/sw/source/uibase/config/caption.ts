/** @fileoverview Native Writer caption preferences from caption.hxx and caption.cxx. */
import { SvxNumType } from "../../../../editeng/inc/svxenum";

/** Writer object kinds stored separately in the Insert/Caption configuration. */
export type SwCapObjType = "Table" | "Frame" | "Graphic";

/** The original automatic caption settings for one object kind. */
export interface InsCaptionOpt {
  readonly enabled: boolean;
  readonly category: string;
  readonly numbering: number;
  readonly numberSeparator: string;
  readonly caption: string;
  readonly delimiter: string;
  readonly level: number;
  readonly position: number;
  readonly characterStyle: string;
  readonly copyAttributes: boolean;
}

/** Lists the native Writer object rows in option-page order. */
export const WRITER_CAPTION_OBJECTS = ["Table", "Frame", "Graphic"] as const;

/** Constructs the configured defaults for a Writer object caption. @returns Initial caption record. */
export function CreateCaptionOption(): InsCaptionOpt {
  return {
    enabled: false,
    category: "",
    numbering: SvxNumType.SVX_NUM_ARABIC,
    numberSeparator: ". ",
    caption: "",
    delimiter: ": ",
    level: 0,
    position: 1,
    characterStyle: "",
    copyAttributes: false,
  };
}
