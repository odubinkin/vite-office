/** @fileoverview Native ScSpecialFilterDlg criteria source and accepted query item. */
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange, ScRefFlags } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { CreateQueryParam } from "../../core/data/table3.criteria";
import type { ScQueryParam } from "../../core/tool/queryparam";
import { RangeDataType } from "../../core/tool/rangenam";
import { FormatNameReference } from "../namedlg/namedefdlg";
import { ScFilterOptionsMgr, type ScFilterOptions } from "./foptmgr";

/** Typed result accepted by the native Standard and Advanced Filter commands. */
export interface ScFilterOutput {
  readonly query: ScQueryParam;
  readonly criteria?: ScRange;
}

/** Hosts the original Advanced Filter source field, criteria names and shared filter options. */
export class ScSpecialFilterDlg extends ScFilterOptionsMgr {
  readonly criteria: string;
  readonly criteriaNames: readonly { name: string; reference: string }[];

  /** Reads the saved source criteria and names marked as criteria. @param doc - Workbook. @param source - Database query. @param areaLabel - Named database label. @param previous - Saved criteria area. @returns Advanced Filter model. */
  constructor(doc: ScDocument, source: ScQueryParam, areaLabel: string, previous: ScRange | null) {
    super(doc, source, areaLabel);
    this.criteria = previous ? this.FormatCriteria(previous) : "";
    const names: { name: string; reference: string }[] = [];
    for (const name of doc.GetRangeName() ?? []) {
      if (!(name.type & RangeDataType.Criteria)) continue;
      const range = new ScRange();
      if (name.IsReference(range))
        names.push({ name: name.name, reference: this.FormatCriteria(range) });
    }
    this.criteriaNames = names;
  }

  /** Returns the absolute criteria range text used by the original reference edit. @param criteria - Selected criteria area. @returns Reference text. */
  FormatCriteria(criteria: ScRange): string {
    return FormatNameReference(this.doc, criteria);
  }

  /** Parses the worksheet criteria and builds the original query item with its advanced source. @param spelling - Criteria address entered or picked. @param options - Accepted options. @returns Accepted output or undefined for invalid criteria. */
  GetOutputItem(spelling: string, options: ScFilterOptions): ScFilterOutput | undefined {
    const criteria = new ScRange(new ScAddress(0, 0, this.source.nTab));
    const value = unicode(spelling);
    try {
      const parsed = criteria.Parse(
        value,
        this.doc,
        new ScAddress.Details(this.doc.GetAddressConvention()),
      );
      if (!(parsed & ScRefFlags.VALID)) return;
    } finally {
      value.dispose();
    }
    criteria.PutInOrder();
    const { nCol1, nRow1, nCol2, nRow2, nTab } = this.source;
    const source = new ScRange(nCol1, nRow1, nTab, nCol2, nRow2, nTab);
    const query = this.source.Clone();
    this.ApplyOptions(query, options, true);
    query.bHasHeader = true;
    if (!CreateQueryParam(this.doc, source, criteria, query)) return;
    return { query, criteria };
  }
}
