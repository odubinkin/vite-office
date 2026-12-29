/** @fileoverview Original shared Standard and Advanced Filter option contracts. */
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { SearchParam } from "../../../../unotools/source/i18n/textsearch";
import { ScAddress, ScRange, ScRefFlags } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import type { ScQueryParam } from "../../core/tool/queryparam";

/** Data and filter options for the independent dialog draft. */
export interface ScFilterOptions {
  readonly header: boolean;
  readonly caseSensitive: boolean;
  readonly regexp: boolean;
  readonly unique: boolean;
  readonly copy: boolean;
  readonly destination: string;
  readonly persistent: boolean;
}

/** Maintains the shared source options, output address and named destinations. */
export class ScFilterOptionsMgr {
  readonly options: ScFilterOptions;
  readonly destinations: readonly { name: string; address: string }[];

  /** Reads native source defaults and available destination names. @param doc - Workbook. @param source - Database query. @param areaLabel - Original named database label. @returns Shared filter options owner. */
  constructor(
    protected readonly doc: ScDocument,
    protected readonly source: ScQueryParam,
    readonly areaLabel: string,
  ) {
    this.options = {
      header: source.bHasHeader,
      caseSensitive: source.bCaseSens,
      regexp: source.eSearchType === SearchParam.SearchType.Regexp,
      unique: !source.bDuplicate,
      copy: !source.bInplace,
      destination: source.bInplace
        ? ""
        : this.FormatDestination(new ScAddress(source.nDestCol, source.nDestRow, source.nDestTab)),
      persistent: true,
    };
    const destinations: { name: string; address: string }[] = [];
    for (const name of doc.GetRangeName() ?? []) {
      const range = new ScRange();
      if (name.IsReference(range) && range.IsValid())
        destinations.push({
          name: name.name,
          address: this.FormatDestination(range.aStart),
        });
    }
    for (const data of doc.GetDBCollection().getNamedDBs())
      destinations.push({
        name: data.GetName(),
        address: this.FormatDestination(data.GetArea().aStart),
      });
    this.destinations = destinations;
  }

  /** Extends header references to the document boundary. @param anchor - Initial cell or first cell of the header. @param position - Current grid position. @param kind - Surface where the gesture started. @returns Ordered reference. */
  GetReferenceRange(
    anchor: ScAddress,
    position: ScAddress,
    kind: "cell" | "row" | "column",
  ): ScRange {
    const end = new ScAddress(
      kind === "row" ? this.doc.MaxCol() : position.Col(),
      kind === "column" ? this.doc.MaxRow() : position.Row(),
      position.Tab(),
    );
    return new ScRange(anchor, end);
  }

  /** Formats the picked first cell as an absolute sheet-qualified reference. @param position - Destination cell. @returns Native address spelling. */
  FormatDestination(position: ScAddress): string {
    const value = position.Format(
      ScRefFlags.ADDR_ABS_3D,
      this.doc,
      new ScAddress.Details(this.doc.GetAddressConvention()),
    );
    try {
      return text(value);
    } finally {
      value.dispose();
    }
  }

  /** Checks the original destination input, which validates its first range endpoint. @param value - Entered reference. @returns Whether the address is valid. */
  VerifyPosStr(value: string): boolean {
    return this.ParseDestination(value.split(":", 1)[0] ?? "") !== undefined;
  }

  /** Parses a single destination through native Calc address syntax. @param value - Text input. @returns Destination or undefined. */
  private ParseDestination(value: string): ScAddress | undefined {
    const position = new ScAddress();
    const spelling = unicode(value);
    try {
      return position.Parse(
        spelling,
        this.doc,
        new ScAddress.Details(this.doc.GetAddressConvention()),
      ) & ScRefFlags.VALID
        ? position
        : undefined;
    } finally {
      spelling.dispose();
    }
  }

  /** Applies native flags to the accepted query item. @param result - Query under construction. @param options - Accepted browser values. @param firstEndpointOnly - Advanced Filter parses a range by its first cell. @returns Nothing. */
  ApplyOptions(result: ScQueryParam, options: ScFilterOptions, firstEndpointOnly = false): void {
    result.bByRow = true;
    const destination = options.copy
      ? this.ParseDestination(
          firstEndpointOnly ? (options.destination.split(":", 1)[0] ?? "") : options.destination,
        )
      : undefined;
    result.bInplace = !destination;
    result.bHasHeader = this.areaLabel ? this.source.bHasHeader : options.header;
    result.bCaseSens = options.caseSensitive;
    result.bDuplicate = !options.unique;
    result.eSearchType = options.regexp
      ? SearchParam.SearchType.Regexp
      : SearchParam.SearchType.Normal;
    result.bDestPers = options.persistent;
    result.nDestTab = destination?.Tab() ?? 0;
    result.nDestCol = destination?.Col() ?? 0;
    result.nDestRow = destination?.Row() ?? 0;
  }
}
