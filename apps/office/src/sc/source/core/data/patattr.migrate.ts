/** @fileoverview Cross-document cell pattern migration from patattr.cxx. */
import { text } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { SfxStyleSearchBits } from "../../../../svl/inc/style-values";
import { SfxUInt32Item } from "../../../../svl/source/items/intitem";
import { SfxItemState } from "../../../../svl/source/items/itemset";
import type { SfxPoolItem } from "../../../../svl/source/items/poolitem";
import { SfxStyleSheetBase } from "../../../../svl/source/items/style-model";
import type { ScDocument } from "../../../inc/document";
import { scStyleNameResourcesEnglish } from "../../../inc/globstr";
import * as ATTR from "../../../inc/scitems";
import { CellAttributeHolder, ScPatternAttr } from "./patattr";
import type { ScStyleSheetPool } from "./stlpool";

/** Copies a missing style and its parent into the receiving pool as in lcl_CopyStyleToPool. @param style - Source style. @param source - Source pool. @param destination - Target pool. @param formats - Active key exchange map. @returns Target style. */
function CopyStyleToPool(
  style: SfxStyleSheetBase | null,
  source: ScStyleSheetPool | null,
  destination: ScStyleSheetPool | null,
  formats: Map<number, number> | null,
): SfxStyleSheetBase | null {
  if (!style || !source || !destination) return null;
  const name = style.GetName();
  const family = style.GetFamily();
  const existing = destination.Find(name, family);
  if (existing) return existing;

  const parent = style.GetParent();
  const copied = destination.Make(name, family, SfxStyleSearchBits.UserDefined);
  const sourceItems = style.GetItemSet();
  const destinationItems = copied.GetItemSet();
  destinationItems.PutSet(sourceItems);
  const format = sourceItems.GetItemIfSet(ATTR.ATTR_VALUE_FORMAT, false) as
    SfxUInt32Item | undefined;
  const key = format && formats?.get(format.GetValue());
  if (key !== undefined) destinationItems.Put(new SfxUInt32Item(ATTR.ATTR_VALUE_FORMAT, key));

  if (
    text(parent) !== scStyleNameResourcesEnglish.STR_STYLENAME_STANDARD &&
    !name.equals(parent) &&
    !destination.Find(parent, family)
  )
    CopyStyleToPool(source.Find(parent, family), source, destination, formats);
  copied.SetParent(parent);
  return copied;
}

/** Transfers the native style, direct items, validation and number-format keys. @param pattern - Original pattern. @param destination - Receiving document. @param source - Original document. @returns Canonical migrated pattern. */
export function MigrateToDocument(
  pattern: ScPatternAttr,
  destination: ScDocument,
  source: ScDocument,
): CellAttributeHolder {
  const next = new ScPatternAttr(destination.getCellAttributeHelper());
  const items = next.GetItemSetWritable();
  const formats = destination.GetFormatExchangeList();
  const style = pattern.GetStyleSheet();
  const local = pattern.GetItemSet();
  if (destination !== source)
    next.SetStyleSheet(
      CopyStyleToPool(
        style instanceof SfxStyleSheetBase ? style : null,
        source.GetStyleSheetPool(),
        destination.GetStyleSheetPool(),
        formats,
      ),
    );
  for (let which = ATTR.ATTR_PATTERN_START; which <= ATTR.ATTR_PATTERN_END; ++which) {
    if (local.GetItemState(which, false) !== SfxItemState.SET) continue;
    const item = local.GetItemIfSet(which, false) as SfxPoolItem;
    if (which === ATTR.ATTR_VALIDDATA) {
      const rule = source.GetValidationEntry((item as SfxUInt32Item).GetValue());
      items.Put(new SfxUInt32Item(which, rule ? destination.AddValidationEntry(rule) : 0));
    } else if (which === ATTR.ATTR_VALUE_FORMAT) {
      const key = formats?.get((item as SfxUInt32Item).GetValue());
      items.Put(key === undefined ? item : new SfxUInt32Item(which, key));
    } else items.Put(item);
  }
  return new CellAttributeHolder(next, true);
}
