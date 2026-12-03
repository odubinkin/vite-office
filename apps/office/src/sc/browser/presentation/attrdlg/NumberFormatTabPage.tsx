/** @fileoverview Adapts Calc selection items to the shared CUI Numbers page. */
import { NumberFormatTabPage as NumbersPage } from "../../../../cui/browser/tabpages/NumberFormatTabPage";
import type { SvxLanguageItem } from "../../../../editeng/source/items/textitem.language";
import { LANGUAGE_SYSTEM } from "../../../../i18nlangtag/inc/lang";
import { text } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { SfxItemState } from "../../../../svl/source/items/itemset";
import type { SfxUInt32Item } from "../../../../svl/source/items/intitem";
import { ATTR_LANGUAGE_FORMAT, ATTR_VALUE_FORMAT } from "../../../inc/scitems";
import type { ScAttrDlg, NumberFormatChange } from "../../../source/ui/attrdlg/attrdlg";

/** Passes the original Calc snapshot to the shared Numbers controls. @param props - Calc dialog model and format draft. @returns Numbers tab. */
export function NumberFormatTabPage({
  model,
  edit,
  setEdit,
}: Readonly<{
  model: ScAttrDlg;
  edit: NumberFormatChange | undefined;
  setEdit: (value: NumberFormatChange) => void;
}>): React.JSX.Element {
  const mixed = model.items.GetItemState(ATTR_VALUE_FORMAT) === SfxItemState.INVALID;
  const key = (model.items.Get(ATTR_VALUE_FORMAT) as SfxUInt32Item).GetValue();
  const entry = mixed ? null : model.formatter.GetEntry(key);
  const language = (model.items.Get(ATTR_LANGUAGE_FORMAT) as SvxLanguageItem).GetLanguage();
  return (
    <NumbersPage
      numbers={model.numbers}
      initial={{
        code: entry ? text(entry.GetFormatstring()) : "",
        language: entry?.GetLanguage() ?? language ?? LANGUAGE_SYSTEM,
        useAllCategories: model.sample === undefined && key === 0,
      }}
      edit={edit}
      setEdit={setEdit}
    />
  );
}
