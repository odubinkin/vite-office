/** @fileoverview ODF table:detective context for native validation circles. */
import { SvXMLImportContext, type FastAttributeList } from "../../../../xmloff/source/core/xmlimp";
import { XMLToken } from "../../../../xmloff/source/core/xmltoken";
import type { ScAddress } from "../../../inc/address";
import { ScXMLImportContext } from "./importcontext";

/** Native cell-local Detective context. */
export class ScXMLDetectiveContext extends ScXMLImportContext {
  private markedInvalid = false;

  /** Reads represented highlighted-range objects and remembers the invalid-cell anchor. @param element - ODF child token. @param attributes - Highlighted-range data. @returns Leaf context. */
  override createFastChildContext(
    element: XMLToken,
    attributes: FastAttributeList,
  ): SvXMLImportContext {
    if (
      element === XMLToken.TABLE_HIGHLIGHTED_RANGE &&
      attributes.get(XMLToken.TABLE_MARKED_INVALID) === "true"
    )
      this.markedInvalid = true;
    return new SvXMLImportContext();
  }

  /** Materializes the original circle at the enclosing worksheet cell. @param position - Actual cell. @returns Nothing. */
  SetDetectiveObj(position: ScAddress): void {
    if (!this.markedInvalid) return;
    const importer = this.GetScImport();
    importer.consumeCells(1);
    importer
      .GetDocument()
      .FetchTable(position.Tab())
      ?.drawPage.InsertValidationCircle(position.Col(), position.Row());
  }
}

/** Emits the conditional highlighted-range object carried by the ODF cell. @param marked - Whether a circle is present. @returns ODF element. */
export function WriteDetective(marked: boolean): string {
  return marked
    ? '<table:detective><table:highlighted-range table:marked-invalid="true"/></table:detective>'
    : "";
}
