/** @fileoverview Writer line-break item and restart locations from pinned formatlinebreak.hxx. */
import { SfxEnumItem } from "../../svl/inc/eitem";
import { RES_TXTATR_LINEBREAK } from "./hintids";
import type { SwTextLineBreak } from "../source/core/txtnode/attrlinebreak";

/** Original text-wrapping restart locations after a line break. */
export enum SwLineBreakClear {
  NONE,
  LEFT,
  RIGHT,
  ALL,
}

/** Non-shareable line-break item owned by a native text point. */
export class SwFormatLineBreak extends SfxEnumItem<SwLineBreakClear> {
  private m_pTextAttr: SwTextLineBreak | undefined;

  /** Creates the native line-break item. @param clear - Text-wrapping restart location. @returns Detached item. */
  public constructor(clear: SwLineBreakClear) {
    super(RES_TXTATR_LINEBREAK, clear);
    this.setNonShareable();
  }

  /** Connects the item to its text attribute. @param hint - Associated point. @returns Nothing. */
  public SetTextLineBreak(hint: SwTextLineBreak | undefined): void {
    this.m_pTextAttr = hint;
  }

  /** Borrows the text attribute associated with this item. @returns Actual line-break point. */
  public GetTextLineBreak(): SwTextLineBreak | undefined {
    return this.m_pTextAttr;
  }

  /** Copies the clear value without the original text attachment. @returns Detached item. */
  public override Clone(): SwFormatLineBreak {
    return new SwFormatLineBreak(this.GetValue());
  }
}
