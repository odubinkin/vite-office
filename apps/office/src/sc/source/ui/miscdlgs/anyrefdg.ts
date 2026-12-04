/** @fileoverview Native Calc reference dialog parsing for ranges and named areas. */
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange, ScRefFlags } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { ScRangeList } from "../../../inc/rangelst";
import { RutlNameScope, ScRangeUtil } from "../../core/tool/rangeutl";

/** Parses the original reference tokens and resolves names on the dialog's reference sheet. @param source - Original range text. @param doc - Workbook. @param refTab - Source dialog sheet. @returns References when all tokens are valid. */
export function ParseWithNames(
  source: string,
  doc: ScDocument,
  refTab: number,
): ScRangeList | undefined {
  const areas = new ScRangeList();
  if (!source) return areas;
  const origin = new ScAddress(0, 0, refTab);
  const details = new ScAddress.Details(doc.GetAddressConvention(), 0, 0);
  for (const token of source.split(";")) {
    const range = new ScRange(origin);
    const value = unicode(token);
    try {
      const flags = range.ParseAny(value, doc, details);
      if (flags & ScRefFlags.VALID) {
        if (!(flags & ScRefFlags.TAB_3D)) range.aStart.SetTab(refTab);
        if (!(flags & ScRefFlags.TAB2_3D)) range.aEnd.SetTab(range.aStart.Tab());
      } else if (!ScRangeUtil.MakeRangeFromName(token, doc, origin, range, RutlNameScope.Names))
        return;
      if (!doc.FetchTable(range.aStart.Tab()) || !doc.FetchTable(range.aEnd.Tab())) return;
      range.PutInOrder();
      areas.push_back(range);
    } finally {
      value.dispose();
    }
  }
  return areas;
}
