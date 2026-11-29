/** @fileoverview ODF table:detective context for worksheet circles and arrows. */
import { FormulaGrammar } from "../../../../formula/inc/grammar";
import { SvXMLImportContext, type FastAttributeList } from "../../../../xmloff/source/core/xmlimp";
import { XMLToken } from "../../../../xmloff/source/core/xmltoken";
import { escapeXml } from "../../../../xmloff/source/text/txtparae";
import { ScRange, type ScAddress } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import type { ScDetectiveArea } from "../../core/data/drwlayer";
import { ScRangeStringConverter } from "../../core/tool/rangeutl";
import { ScXMLImportContext } from "./importcontext";

const convention = FormulaGrammar.AddressConvention.CONV_OOO;

/** One ODF highlighted dependency range before the enclosing cell is applied. */
interface HighlightedArrow {
  readonly source: ScDetectiveArea | null;
  readonly outgoing: boolean;
  readonly error: boolean;
}

/** Native cell-local Detective context. */
export class ScXMLDetectiveContext extends ScXMLImportContext {
  private markedInvalid = false;
  private readonly arrows: HighlightedArrow[] = [];

  /** Reads highlighted ranges and records their direction and local endpoint. @param element - ODF child token. @param attributes - Highlighted-range data. @returns Leaf context. */
  override createFastChildContext(
    element: XMLToken,
    attributes: FastAttributeList,
  ): SvXMLImportContext {
    if (element !== XMLToken.TABLE_HIGHLIGHTED_RANGE) return new SvXMLImportContext();
    if (attributes.get(XMLToken.TABLE_MARKED_INVALID) === "true") {
      this.markedInvalid = true;
      return new SvXMLImportContext();
    }
    const error = attributes.get(XMLToken.TABLE_CONTAINS_ERROR) === "true";
    const direction = attributes.get(XMLToken.TABLE_DETECTIVE_DIRECTION);
    if (direction === "from-another-table") {
      this.arrows.push({ source: null, outgoing: false, error });
    } else if (direction === "from-same-table" || direction === "to-another-table") {
      const range = new ScRange();
      const address = attributes.get(XMLToken.TABLE_CELL_RANGE_ADDRESS);
      const doc = this.GetScImport().GetDocument();
      if (
        address &&
        ScRangeStringConverter.GetRangeFromString(range, address, doc, convention, [0])
      ) {
        this.arrows.push({
          source: [range.aStart.Col(), range.aStart.Row(), range.aEnd.Col(), range.aEnd.Row()],
          outgoing: direction === "to-another-table",
          error,
        });
      }
    }
    return new SvXMLImportContext();
  }

  /** Materializes the original drawing objects on the enclosing worksheet cell. @param position - Actual cell. @returns Nothing. */
  SetDetectiveObj(position: ScAddress): void {
    if (!this.markedInvalid && !this.arrows.length) return;
    const importer = this.GetScImport();
    importer.consumeCells(1);
    const page = importer.GetDocument().FetchTable(position.Tab())?.drawPage;
    if (!page) return;
    if (this.markedInvalid) page.InsertValidationCircle(position.Col(), position.Row());
    for (const { source, outgoing, error } of this.arrows) {
      page.InsertDetectiveArrow({
        source,
        destination: outgoing ? null : [position.Col(), position.Row()],
        error,
      });
    }
  }
}

/** Emits the original Detective highlighted-range objects anchored at one cell. @param document - Workbook. @param pos - Anchor cell. @returns ODF element. */
export function WriteDetective(document: ScDocument, pos: ScAddress): string {
  const page = document.FetchTable(pos.Tab())?.drawPage;
  if (!page) return "";
  const [column, row, tab] = pos.GetVars();
  let content = page.HasValidationCircle(column, row)
    ? '<table:highlighted-range table:marked-invalid="true"/>'
    : "";
  for (const { source, destination, error } of page.GetDetectiveArrowsAt(column, row)) {
    const direction = source
      ? destination
        ? "from-same-table"
        : "to-another-table"
      : "from-another-table";
    const range = source ? new ScRange(source[0], source[1], tab, source[2], source[3], tab) : null;
    const address = range
      ? ScRangeStringConverter.GetStringFromRange(range, document, convention)
      : "";
    content += `<table:highlighted-range table:direction="${direction}"${address ? ` table:cell-range-address="${escapeXml(address)}"` : ""}${error ? ' table:contains-error="true"' : ""}/>`;
  }
  return content ? `<table:detective>${content}</table:detective>` : "";
}
