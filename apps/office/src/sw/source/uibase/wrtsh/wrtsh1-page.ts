/** @fileoverview Applies Page Style tab output through the native descriptor and history owners. */
import { headerFooterSetSlot } from "../../../../svx/source/dialog/hdft";
import {
  SID_ATTR_PAGE,
  SID_SWREGISTER_COLLECTION,
  SID_SWREGISTER_MODE,
} from "../../../../svx/inc/svxids";
import { SvxPageItem, SvxPageUsage } from "../../../../svx/inc/pageitem";
import { SfxBoolItem } from "../../../../svl/inc/eitem";
import { SfxStringItem } from "../../../../svl/source/items/stritem";
import type { SfxItemSet } from "../../../../svl/inc/itemset";
import {
  equalPageFootnoteInfo,
  equalWriterPageDescriptors,
  type SwPageDesc,
  type WriterPageDescriptorValue,
} from "../../core/layout/pagedesc";
import { SwUndoPageDesc } from "../../core/undo/SwUndoPageDesc";
import { SwPageFootnoteInfoItem } from "../utlui/uiitems";
import { ItemSetToPageDesc } from "../utlui/uitool";
import type { SwWrtShell } from "./wrtsh1";
import { RES_PARATR_REGISTER } from "../../../inc/hintids";

/** Applies the represented ItemSetToPageDesc exchange through a single SwUndoPageDesc. @param shell - Writer editing shell. @param value - Accepted Page geometry. @param name - Target style name. @param items - Accepted fill-page items. @param follow - Accepted next descriptor. @returns Whether a change was applied. */
export function setPageDescriptor(
  shell: SwWrtShell,
  value: WriterPageDescriptorValue,
  name: string,
  items?: SfxItemSet,
  follow?: SwPageDesc,
): boolean {
  const descriptor = shell.GetDoc().FindPageDesc(name);
  if (descriptor === undefined) return false;
  const original = descriptor.GetValue();
  const geometryChanged = !equalWriterPageDescriptors(original, value);
  const master = descriptor.GetMaster().GetAttrSet();
  const reference = descriptor.GetRegisterFormatColl();
  const fillChanged = items?.entries().some(
    /** Compares the native dialog item with the current effective value. @param item - Page delta. @returns Whether it differs. */
    (item) => {
      const which = item.Which();
      if (which === SID_ATTR_PAGE && item instanceof SvxPageItem)
        return (
          item.GetNumType() !== descriptor.GetNumType().GetNumberingType() ||
          item.IsLandscape() !== descriptor.GetLandscape() ||
          (item.GetPageUsage() !== SvxPageUsage.NONE &&
            Number(item.GetPageUsage()) !== descriptor.GetUseOn())
        );
      if (item instanceof SwPageFootnoteInfoItem)
        return !equalPageFootnoteInfo(descriptor.GetFootnoteInfo(), item.GetPageFootnoteInfo());
      if (which === SID_SWREGISTER_MODE && item instanceof SfxBoolItem)
        return item.GetValue() !== (reference !== undefined);
      if (which === SID_SWREGISTER_COLLECTION && item instanceof SfxStringItem)
        return (
          !reference ||
          item.GetValue() !== reference.GetName() ||
          !(reference.GetAttrSet().Get(RES_PARATR_REGISTER) as SfxBoolItem).GetValue()
        );
      return (
        which === headerFooterSetSlot(true) ||
        which === headerFooterSetSlot(false) ||
        !item.equals(master.Get(which))
      );
    },
  );
  const followChanged = follow !== undefined && descriptor.GetFollow() !== follow;
  if (!followChanged && !fillChanged) {
    if (!geometryChanged) return false;
    const cursor = shell.CaptureCursorState();
    return shell.ApplyAction(new SwUndoPageDesc(original, value, cursor, cursor, name));
  }
  const updated = descriptor.Clone();
  let changes;
  try {
    if (geometryChanged) updated.SetValue(value);
    if (items && fillChanged) changes = ItemSetToPageDesc(items, updated);
    if (followChanged) updated.SetFollow(follow === descriptor ? null : follow);
  } catch (error) {
    updated.DisposeModify();
    throw error;
  }
  const cursor = shell.CaptureCursorState();
  return shell.ApplyAction(
    new SwUndoPageDesc(descriptor.Clone(), updated, cursor, cursor, name, changes),
  );
}
