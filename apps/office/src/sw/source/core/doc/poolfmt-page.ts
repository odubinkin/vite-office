/** @fileoverview Native GetPageDescFromPool branches consumed by HTML page-break insertion, from DocumentStylePoolManager.cxx. */
import type { SwDoc } from "./doc";
import { SwGetPoolIdFromName } from "../../../inc/SwGetPoolIdFromName";
import { SwPoolFormatId as P } from "../../../inc/poolfmt";
import { UseOnPage, type SwPageDesc } from "../layout/pagedesc";
import { SfxItemSet } from "../../../../svl/source/items/itemset";
import { SvxLRSpaceItem, SvxIndentValue } from "../../../../editeng/inc/lrspitem";
import { SvxULSpaceItem } from "../../../../editeng/inc/ulspitem";
import { SvxFrameDirection } from "../../../../editeng/inc/frmdir";
import { SvxFrameDirectionItem } from "../../../../editeng/inc/frmdiritem";
import {
  getConfiguredSystemUILanguage,
  isRightToLeft,
} from "../../../../i18nlangtag/source/isolang/mslangid";
import { RES_FRAMEDIR, RES_LR_SPACE, RES_UL_SPACE } from "../../../inc/hintids";
import { SvxPaperInfo } from "../../../../editeng/inc/paperinf";
import { Paper } from "../../../../i18nutil/inc/paper";
import { SwStyleNameMapper } from "./SwStyleNameMapper";

/** Writer's existing document model owns the default descriptor under the name Standard. */
const standardName = "Standard";

/** Original pool-ID lookup, pre-recursion registration and named page defaults. @param doc - Actual document. @param id - Source pool ID. @param regardLanguage - Whether creation uses the application language for frame direction. @returns Borrowed document page. */
export function GetPageDescFromPool(doc: SwDoc, id: number, regardLanguage = true): SwPageDesc {
  for (let index = 0; index < doc.GetPageDescCnt(); ++index)
    if (doc.GetPageDesc(index).GetPoolFormatId() === id) return doc.GetPageDesc(index);
  if (id < P.PAGE_STANDARD || id >= P.PAGE_END)
    return GetPageDescFromPool(doc, P.PAGE_STANDARD, regardLanguage);
  const name =
    id === P.PAGE_STANDARD ? standardName : SwStyleNameMapper.GetUIName(id, standardName);
  const owned = doc.FindPageDesc(name);
  if (owned) return owned;
  const page = doc.MakePageDesc(name);
  page.SetPoolFormatId(id as P);
  const direction = new SvxFrameDirectionItem(
    regardLanguage && isRightToLeft(getConfiguredSystemUILanguage())
      ? SvxFrameDirection.Horizontal_RL_TB
      : SvxFrameDirection.Horizontal_LR_TB,
    RES_FRAMEDIR,
  );
  try {
    for (const frame of [
      page.GetMaster(),
      page.GetLeft(),
      page.GetFirstMaster(),
      page.GetFirstLeft(),
    ])
      frame.SetFormatAttr(direction);
  } finally {
    direction.Dispose();
  }
  const items = new SfxItemSet(doc.GetAttrPool(), page.GetMaster().GetAttrSet().GetRanges()),
    lr = new SvxLRSpaceItem(RES_LR_SPACE),
    ul = new SvxULSpaceItem(RES_UL_SPACE);
  let setLeft = true;
  lr.SetLeft(SvxIndentValue.twips(1134));
  lr.SetRight(lr.GetLeft());
  ul.SetUpper(1134);
  ul.SetLower(1134);
  try {
    if (id !== P.PAGE_STANDARD) {
      const standard = GetPageDescFromPool(doc, P.PAGE_STANDARD),
        size = standard.GetMaster().GetFrameSize().Clone();
      try {
        if (id === P.PAGE_ENVELOPE) {
          const envelope = SvxPaperInfo.GetPaperSize(Paper.PAPER_ENV_C65);
          size.SetWidth(envelope.Height());
          size.SetHeight(envelope.Width());
          page.SetLandscape(true);
        } else if (standard.GetLandscape() !== (id === P.PAGE_LANDSCAPE)) {
          const height = size.GetHeight();
          size.SetHeight(size.GetWidth());
          size.SetWidth(height);
        }
        items.Put(size);
      } finally {
        size.Dispose();
      }
    }
    if (id === P.PAGE_STANDARD) page.SetUseOn(UseOnPage.All | UseOnPage.FirstShare);
    else if (id === P.PAGE_FIRST) {
      page.SetUseOn(UseOnPage.All);
      page.SetFollow(GetPageDescFromPool(doc, P.PAGE_STANDARD));
    } else if (id === P.PAGE_LEFT || id === P.PAGE_RIGHT) {
      setLeft = false;
      page.SetUseOn(id === P.PAGE_LEFT ? UseOnPage.Left : UseOnPage.Right);
      page.SetFollow(GetPageDescFromPool(doc, id === P.PAGE_LEFT ? P.PAGE_RIGHT : P.PAGE_LEFT));
    } else {
      page.SetUseOn(UseOnPage.All);
      if (id === P.PAGE_HTML) {
        lr.SetRight(SvxIndentValue.twips(567));
        ul.SetUpper(567);
        ul.SetLower(567);
      } else if (id === P.PAGE_ENVELOPE) {
        lr.SetLeft(SvxIndentValue.twips(0));
        lr.SetRight(lr.GetLeft());
        ul.SetUpper(0);
        ul.SetLower(0);
      } else if (id === P.PAGE_LANDSCAPE) page.SetLandscape(true);
      else if (id === P.PAGE_FOOTNOTE || id === P.PAGE_ENDNOTE)
        page.SetFootnoteInfo({
          ...page.GetFootnoteInfo(),
          lineWidth: 0,
          topDistance: 0,
          bottomDistance: 0,
        });
    }
    items.Put(lr);
    items.Put(ul);
    if (setLeft) {
      page.GetLeft().SetFormatAttrSet(items);
      page.GetFirstLeft().SetFormatAttrSet(items);
    }
    page.GetMaster().SetFormatAttrSet(items);
    page.GetFirstMaster().SetFormatAttrSet(items);
  } finally {
    items.Dispose();
    lr.Dispose();
    ul.Dispose();
  }
  return page;
}

/** Name exposed by the original style family for the default descriptor. */
export const defaultPageStyleName = SwStyleNameMapper.GetUIName(P.PAGE_STANDARD, "Standard");

/** Resolves a UI name without materializing a builtin while only checking command eligibility. @param doc - Active document. @param name - UI name. @returns Owned descriptor or pool identity. */
export function FindPageDescByName(doc: SwDoc, name: string): SwPageDesc | P | undefined {
  const owned = doc.FindPageDesc(name);
  if (owned) return owned;
  if (name === defaultPageStyleName) return doc.GetPageDesc();
  const id = SwStyleNameMapper.GetPoolIdFromUIName(name, SwGetPoolIdFromName.PageDesc);
  return id === P.UNKNOWN ? undefined : id;
}

/** Names page descriptors consistently at UNO and style-list boundaries. @param descriptor - Original document page. @returns Display name. */
export function GetPageStyleDisplayName(descriptor: SwPageDesc): string {
  return descriptor.GetName() === standardName ? defaultPageStyleName : descriptor.GetName();
}

/** Lists original owned and available page style names without materializing the pool. @param doc - Active document. @returns Page names. */
export function GetPageStyleNames(doc: SwDoc): readonly string[] {
  const names = new Set(SwStyleNameMapper.GetPageDescUINameArray());
  for (let index = 0; index < doc.GetPageDescCnt(); index++)
    names.add(GetPageStyleDisplayName(doc.GetPageDesc(index)));
  return [...names];
}
