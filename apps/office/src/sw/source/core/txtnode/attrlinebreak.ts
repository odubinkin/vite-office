/** @fileoverview Native Writer line-break text hint from pinned attrlinebreak.cxx. */
import type { SwFormatLineBreak } from "../../../inc/formatlinebreak";
import type { SwTextNode } from "./ndtxt";
import { SwTextAttr } from "./txatbase";

/** A line break has one LF dummy character and a document-owned restart value. */
export class SwTextLineBreak extends SwTextAttr<SwFormatLineBreak> {
  private m_pTextNode: SwTextNode | undefined;

  /** Sets the point and binds the non-shareable item. @param format - Owned line-break item. @param start - UTF-16 offset of its LF. @returns Text attribute. */
  public constructor(format: SwFormatLineBreak, start: number) {
    super(format, start);
    format.SetTextLineBreak(this);
    this.SetHasDummyChar(true);
  }

  /** Binds or releases the actual node when the hint changes maps. @param node - Owning text node. @returns Nothing. */
  public ChgTextNode(node: SwTextNode | undefined): void {
    this.m_pTextNode = node;
  }

  /** Borrows the actual text node. @returns Text owner or absence while detached. */
  public GetTextNode(): SwTextNode | undefined {
    return this.m_pTextNode;
  }

  /** Copies the point and its owned format for a text fragment. @param offset - Relative shift. @returns Detached hint. */
  public clone(offset = 0): SwTextLineBreak {
    const copy = new SwTextLineBreak(this.GetAttr().Clone(), this.GetStart() + offset);
    this.CopyFlagsTo(copy);
    return copy;
  }
}
