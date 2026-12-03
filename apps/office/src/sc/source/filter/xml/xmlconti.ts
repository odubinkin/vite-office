/** @fileoverview Original Calc XML plain-content context from xmlconti.cxx. */
import { SvXMLImportContext, type FastAttributeList } from "../../../../xmloff/source/core/xmlimp";
import { XMLToken } from "../../../../xmloff/source/core/xmltoken";

/** Appends plain character data and original ODF repeat spaces to a string buffer. */
export class ScXMLContentContext extends SvXMLImportContext {
  /** Borrows the string buffer's append operation. @param append - Character receiver. @returns Content context. */
  public constructor(private readonly append: (text: string) => void) {
    super();
  }

  /** Expands the native text:s token and ignores other inline elements. @param element - Child token. @param attributes - Child attributes. @returns Default child context. */
  public override createFastChildContext(
    element: XMLToken,
    attributes: FastAttributeList,
  ): SvXMLImportContext {
    if (element === XMLToken.TEXT_S) {
      const count = attributes.getAsInteger(XMLToken.TEXT_C) || 1;
      if (count > 1_000_000) throw new Error("ODS text space limit exceeded");
      if (count > 0) this.append(" ".repeat(count));
    }
    return new SvXMLImportContext();
  }

  /** Appends the original direct character callbacks. @param value - Parser character data. @returns Nothing. */
  public override characters(value: string): void {
    this.append(value);
  }
}
