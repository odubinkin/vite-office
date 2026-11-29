/** @fileoverview Writer style item exchange and paragraph previews from sw/source/uibase/app/docstyle.cxx. */
import { SID_ATTR_NUMBERING_RULE } from "../../../../editeng/inc/editids";
import { SvxNumBulletItem } from "../../../../editeng/inc/numitem";
import { SfxItemSet, SfxItemState } from "../../../../svl/source/items/itemset";
import type { SwFormat } from "../../core/attr/format";
import type { SwDoc } from "../../core/doc/doc";
import { SwNumRule } from "../../core/doc/number";
import { SwGetPoolIdFromName } from "../../../inc/SwGetPoolIdFromName";
import { SwStyleNameMapper } from "../../core/doc/SwStyleNameMapper";
import { SwPageDesc } from "../../core/layout/pagedesc";
import { FindPageDescByName, GetPageDescFromPool } from "../../core/doc/poolfmt-page";
import {
  SfxStyleFamily as Family,
  SfxStyleSearchBits as Search,
} from "../../../../svl/inc/style-values";
import { GetNumRuleFromPool, GetParagraphListStyleNames } from "../../core/doc/poolfmt-num";
import {
  getWriterMaterializedParagraphStyleDefinition,
  IsPoolUserFormat,
  SwPoolFormatId,
  WRITER_AVAILABLE_PARAGRAPH_STYLE_POOL,
} from "../../../inc/poolfmt";

/** Native UI name of the default character format. */
export const noCharacterStyle = SwStyleNameMapper.FillUIName(
  "Standard",
  SwGetPoolIdFromName.ChrFmt,
);
/** UI name of the source list-family style that removes numbering. */
export const noListStyle = SwStyleNameMapper.GetNumRuleUINameArray()[0] ?? "No List";

/** Resolves actual paragraph display names before unused supported built-in pool names. @param doc - Current model. @param name - Exact requested display name. @returns Owned or available style identity. */
export function findParagraphStyle(doc: SwDoc, name: string): string | undefined {
  const owned = doc.FindTextFormatCollByName(name);
  if (owned !== undefined) return owned.id;
  const pool = WRITER_AVAILABLE_PARAGRAPH_STYLE_POOL.find(
    /** Matches the bounded native pool name or the existing default display alias. @param entry - Pool entry. @returns Match. */
    (entry) => SwStyleNameMapper.GetUIName(entry.poolId, entry.name) === name,
  );
  if (pool === undefined || doc.FindTextFormatColl(pool.id) !== undefined) return undefined;
  return pool.id;
}

/** Finds an ordinary named frame style or its available built-in pool identity. @param doc - Current document model. @param name - Exact UI display name. @returns Existing frame style or an unmaterialized native style identity. */
export function findFrameStyle(doc: SwDoc, name: string) {
  const owned = doc.FindFrameFormatByName(name);
  if (owned && owned !== doc.GetDfltFrameFormat() && !owned.IsAuto()) return owned;
  const id = SwStyleNameMapper.GetPoolIdFromUIName(name, SwGetPoolIdFromName.FrmFmt);
  return id === SwPoolFormatId.UNKNOWN ? undefined : id;
}

/** Tests whether the document or the pool has a named list style without materializing it. @param doc - Current document. @param name - UI display name. @returns Whether the style exists. */
export function hasListStyle(doc: SwDoc, name: string): boolean {
  return name === noListStyle || GetParagraphListStyleNames(doc).includes(name);
}

/** Resolves the physical owner, creating a native pool style only for a style mutation. @param doc - Document. @param family - Native family. @param name - UI name. @param materialize - Whether to fill a virtual style. @returns Physical owner if available. */
export function findStyleOwner(doc: SwDoc, family: Family, name: string, materialize = false) {
  switch (family) {
    case Family.Para: {
      if (!materialize) return doc.FindTextFormatCollByName(name);
      const id = findParagraphStyle(doc, name);
      return id === undefined ? undefined : doc.GetTextFormatColl(id);
    }
    case Family.Char: {
      const owned = doc.FindCharFormatByName(name);
      if (owned) return owned;
      if (name === noCharacterStyle) return materialize ? undefined : doc.GetDfltCharFormat();
      if (!materialize) return undefined;
      const id = SwStyleNameMapper.GetPoolIdFromUIName(name, SwGetPoolIdFromName.ChrFmt);
      return id === SwPoolFormatId.UNKNOWN ? undefined : doc.GetCharFormatFromPool(id);
    }
    case Family.Frame: {
      const frame = findFrameStyle(doc, name);
      return typeof frame !== "number"
        ? frame
        : materialize
          ? doc.getIDocumentStylePoolAccess().GetFrameFormatFromPool(frame)
          : undefined;
    }
    case Family.Page: {
      const page = FindPageDescByName(doc, name);
      return typeof page !== "number"
        ? page
        : materialize
          ? GetPageDescFromPool(doc, page)
          : undefined;
    }
    case Family.Pseudo: {
      if (name === noListStyle) return undefined;
      const rule = materialize ? GetNumRuleFromPool(doc, name) : doc.FindNumRulePtr(name);
      return rule?.IsAutoRule() ? undefined : rule;
    }
    default:
      return undefined;
  }
}

/** Projects the native style-list visibility and menu eligibility. @param doc - Current document. @param family - Native family. @param name - UI name. @param includeUsed - Whether live style usage is required. @returns Style flags. */
export function getStyleListFlags(doc: SwDoc, family: Family, name: string, includeUsed: boolean) {
  const style = findStyleOwner(doc, family, name);
  return {
    hidden: style?.IsHidden() ?? false,
    used:
      includeUsed &&
      style !== undefined &&
      (style instanceof SwPageDesc ? style.IsUsed() : doc.IsUsed(style)),
    custom:
      style !== undefined &&
      style !== doc.GetDfltCharFormat() &&
      IsPoolUserFormat(style.GetPoolFormatId()),
  };
}

/** Checks a candidate against the StyleList flat-tree filter selection. @param doc - Current document. @param family - Native family. @param name - UI name. @param filters - Active flags for this family. @returns Whether the row belongs to the selection. */
export function matchesStyleListFilters(
  doc: SwDoc,
  family: Family,
  name: string,
  filters: ReadonlySet<Search>,
): boolean {
  const hiddenSelected = filters.has(Search.Hidden);
  const appliedSelected = filters.has(Search.Used);
  const { hidden, used, custom } = getStyleListFlags(doc, family, name, appliedSelected);
  if (hiddenSelected && filters.size === 1) return hidden;
  if (hidden && !hiddenSelected) return false;
  return (
    filters.has(Search.AllVisible) ||
    (filters.has(Search.UserDefined) && custom) ||
    (appliedSelected && (used || (family === Family.Char && name === noCharacterStyle)))
  );
}

/** Copies root-first parent items before child overrides, leaving no temporary-parent references. @param format - Actual native format owner. @returns Independent flattened item set. */
export function flattenSwFormatForPreview(format: SwFormat): SfxItemSet {
  const sets: SfxItemSet[] = [format.GetAttrSet()];
  let parent = (sets[0] as SfxItemSet).GetParent();
  while (parent !== undefined) {
    sets.push(parent);
    parent = parent.GetParent();
  }
  const flattened = new SfxItemSet(sets.pop() as SfxItemSet);
  for (const set of sets.reverse()) flattened.PutSet(set);
  return flattened;
}

/** Uses actual owned styles, or creates/flattens/removes unused pool styles in the native FillPreview order. @param document - Real Writer document. @param id - Existing model identity or represented pool identity. @returns Native preview set, or no set for an unknown style. */
export function getParagraphStyleItemSetForPreview(
  document: SwDoc,
  id: string,
): SfxItemSet | undefined {
  const physical = document.FindTextFormatColl(id);
  if (physical !== undefined) return flattenSwFormatForPreview(physical);
  if (getWriterMaterializedParagraphStyleDefinition(id) === undefined) return undefined;
  const access = document.getIDocumentStylePoolAccess();
  const savedStyles = new Set(document.GetTextFormatColls());
  const undo = document.GetUndoManager();
  const recording = undo.DoesUndo();
  try {
    undo.DoUndo(false);
    const format = access.GetTextFormatColl(id);
    undo.DoUndo(recording);
    return flattenSwFormatForPreview(format);
  } finally {
    undo.DoUndo(false);
    try {
      // Native DeleteInfoStyles collects new table indices and deletes them from back to front.
      for (const format of [...access.GetTextFormatColls()].reverse()) {
        if (savedStyles.has(format)) continue;
        // This preview-only pool path emits no document edit notification: native callers disable
        // SetModified around FillPreview. Ordinary SwDoc::DelTextFormatColl remains an editing path.
        access.RemoveTextFormatColl(format);
        format.DisposeModify();
      }
    } finally {
      undo.DoUndo(recording);
    }
  }
}

/** Reads the Pseudo style family's native template input. @param document - Current owner. @param name - Named list style selected in the paragraph dialog. @returns Independent native item set for the style editor. */
export function getListStyleItemSet(document: SwDoc, name: string): SfxItemSet | undefined {
  const rule = GetNumRuleFromPool(document, name);
  if (!rule || rule.IsOutlineRule() || rule.IsAutoRule()) return undefined;
  const set = new SfxItemSet(document.GetAttrPool(), [
    [SID_ATTR_NUMBERING_RULE, SID_ATTR_NUMBERING_RULE],
  ]);
  set.Put(new SvxNumBulletItem(rule.MakeSvxNumRule()), true);
  return set;
}

/** Applies the Pseudo style family's accepted item or explicit default reset. @param document - Current owner. @param name - Native style name. @param set - Accepted style attributes. @returns Whether a rule change was applied. */
export function setListStyleItemSet(document: SwDoc, name: string, set: SfxItemSet): boolean {
  const rule = document.FindNumRulePtr(name);
  if (!rule || rule.IsOutlineRule() || rule.IsAutoRule()) return false;
  const input = set.GetItemIfSet(SID_ATTR_NUMBERING_RULE, false);
  const reset = set.GetItemState(SID_ATTR_NUMBERING_RULE, false) === SfxItemState.INVALID;
  if (!(input instanceof SvxNumBulletItem) && !reset) return false;
  const changed = reset ? new SwNumRule(name, "label-alignment") : new SwNumRule(rule);
  try {
    if (input instanceof SvxNumBulletItem) changed.SetSvxRule(input.GetNumRule(), document);
    document.ChgNumRuleFormats(changed);
    return true;
  } finally {
    changed.Dispose();
  }
}
