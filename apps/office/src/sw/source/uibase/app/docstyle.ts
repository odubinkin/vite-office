/** @fileoverview Writer style item exchange and paragraph previews from sw/source/uibase/app/docstyle.cxx. */
import {
  putParagraphDialogBorderContext,
  putParagraphDialogTabsContext,
} from "../shells/textsh1-tabs";
import type { SvxTextLeftMarginItem } from "../../../../editeng/inc/lrspitem";
import { getParagraphFillItems } from "../../core/attr/paragraph-fill";
import {
  SID_ATTR_TABSTOP_DEFAULTS,
  SID_ATTR_TABSTOP_OFFSET,
  SID_ATTR_NUMBERING_RULE,
} from "../../../../editeng/inc/editids";
import { SvxNumBulletItem } from "../../../../editeng/inc/numitem";
import { SfxItemSet, SfxItemState } from "../../../../svl/source/items/itemset";
import type {
  WriterParagraphStyleTemplateRequest,
  WriterFrameStyleTemplateRequest,
  WriterCharacterStyleTemplateRequest,
} from "../dialog/writer-dialog-controller";
import { RenameFormat, ResetAttrAtFormat } from "../../core/doc/docfmt";
import { ConvertAttrCharToGen, ConvertAttrGenToChar } from "../utlui/uitool";
import { SID_ATTR_BORDER_INNER } from "../../../../svx/inc/svxids";
import {
  SvxBoxInfoItem,
  SvxBoxInfoItemValidFlags,
} from "../../../../editeng/source/items/frmitems";
import { SwFrameFormat } from "../../core/layout/atrfrm";
import type { WriterPageDescriptorValue } from "../../core/layout/pagedesc";
import { SwFormatAnchor } from "../../../inc/fmtanchr";
import { RndStdIds } from "../../../../svx/inc/swframetypes";
import { RES_ANCHOR } from "../../../inc/hintids";
import { CreateFramePageInputFromSet, type SwFramePageInput } from "../../ui/frmdlg/frmpage";
import type { SwFormat } from "../../core/attr/format";
import {
  RES_CONDTXTFMTCOLL,
  RES_MARGIN_TEXTLEFT,
  RES_PARATR_NUMRULE,
  WRITER_CHARACTER_WHICH_RANGES,
} from "../../../inc/hintids";
import type { SwDoc } from "../../core/doc/doc";
import type { SwNumRuleItem } from "../../core/para/paratr";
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
  COLL_GET_RANGE_BITS,
  getWriterMaterializedParagraphStyleDefinition,
  getWriterParagraphStyleDefinition,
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

const paragraphCategoryRanges: ReadonlyMap<Search, number> = new Map([
  [Search.SwText, 1 << 11],
  [Search.SwList, 2 << 11],
  [Search.SwExtra, 3 << 11],
  [Search.SwIndex, 4 << 11],
  [Search.SwChapter, 5 << 11],
]);

const mappedHtmlParagraphStyles = new Set<number>([
  SwPoolFormatId.COLL_SEND_ADDRESS,
  SwPoolFormatId.COLL_TABLE_HDLN,
  SwPoolFormatId.COLL_TABLE,
  SwPoolFormatId.COLL_STANDARD,
  SwPoolFormatId.COLL_TEXT,
  SwPoolFormatId.COLL_HEADLINE1 - 1, // COLL_HEADLINE_BASE precedes the ten outline headings.
  SwPoolFormatId.COLL_HEADLINE1,
  SwPoolFormatId.COLL_HEADLINE1 + 1,
  SwPoolFormatId.COLL_HEADLINE1 + 2,
  SwPoolFormatId.COLL_HEADLINE1 + 3,
  SwPoolFormatId.COLL_HEADLINE1 + 4,
  SwPoolFormatId.COLL_HEADLINE1 + 5,
  SwPoolFormatId.COLL_FOOTNOTE,
  SwPoolFormatId.COLL_ENDNOTE,
]);

/** Resolves paragraph pool metadata without constructing a style. @param doc - Document pool. @param name - Exact style label. @returns Physical or virtual pool identity. */
function getParagraphStylePoolId(doc: SwDoc, name: string): number | undefined {
  const physical = doc.FindTextFormatCollByName(name);
  if (physical) return physical.GetPoolFormatId();
  const id = findParagraphStyle(doc, name);
  return id === undefined ? undefined : getWriterParagraphStyleDefinition(id)?.poolId;
}

/** Checks the original paragraph style-sheet category mask. @param doc - Document pool. @param name - Exact style label. @param filter - Original category. @returns Whether the represented owner belongs to the category. */
function matchesParagraphCategory(doc: SwDoc, name: string, filter: Search): boolean {
  if (filter === Search.Auto) return doc.FindTextFormatCollByName(name) !== undefined;
  const poolId = getParagraphStylePoolId(doc, name);
  if (filter === Search.SwCondColl)
    return (
      poolId === SwPoolFormatId.COLL_TEXT ||
      doc.FindTextFormatCollByName(name)?.Which() === RES_CONDTXTFMTCOLL
    );
  if (poolId === undefined) return false;
  const range = poolId & COLL_GET_RANGE_BITS;
  if (filter === Search.SwHtml) return range === 6 << 11 || mappedHtmlParagraphStyles.has(poolId);
  return paragraphCategoryRanges.get(filter) === range;
}

/** Checks a candidate against StyleList masks; tree candidates retain hidden structural ancestors for pruning after parent links are resolved. @param doc - Current document. @param family - Native family. @param name - UI name. @param filters - Active flags for this family. @param hierarchical - Whether to admit hidden structural entries. @returns Whether the row belongs to the candidate set. */
export function matchesStyleListFilters(
  doc: SwDoc,
  family: Family,
  name: string,
  filters: ReadonlySet<Search>,
  hierarchical = false,
): boolean {
  const hiddenSelected = filters.has(Search.Hidden);
  const paragraph = family === Family.Para;
  const htmlMode = paragraph && doc.GetDocumentSettingManager().get("HTML_MODE");
  const { hidden, used, custom } = getStyleListFlags(
    doc,
    family,
    name,
    filters.has(Search.Used) || ((hiddenSelected || hierarchical) && filters.has(Search.Auto)),
  );
  if (hiddenSelected && filters.size === 1) {
    if (!htmlMode) return hidden;
    // Writer/Web remaps the paragraph mask, while the pool still enumerates HTML builtins as hidden-only.
    const physical = doc.FindTextFormatCollByName(name);
    const mapped = getParagraphStylePoolId(doc, name);
    return (
      (physical !== undefined && matchesParagraphCategory(doc, name, Search.SwHtml)) ||
      (mapped !== undefined && mappedHtmlParagraphStyles.has(mapped))
    );
  }
  if (hidden && !hiddenSelected && !hierarchical) return false;
  for (const mask of filters) {
    if (mask === Search.AllVisible) {
      if (!htmlMode || custom || matchesParagraphCategory(doc, name, Search.SwHtml)) return true;
    } else if (mask === Search.UserDefined) {
      if (custom) return true;
    } else if (mask === Search.Used) {
      if (used || (family === Family.Char && name === noCharacterStyle)) return true;
      if (
        htmlMode &&
        !hidden &&
        doc.FindTextFormatCollByName(name) &&
        matchesParagraphCategory(doc, name, Search.SwHtml)
      )
        return true;
    } else if (paragraph && mask !== Search.Hidden) {
      // Automatic uses physical styles in Writer and switches to the HTML category in Writer/Web.
      if (mask === Search.Auto && hidden && !used) continue;
      const category = htmlMode && mask !== Search.SwCondColl ? Search.SwHtml : mask;
      if (matchesParagraphCategory(doc, name, category)) return true;
    }
  }
  return false;
}

/** Original GetParent query without materializing lazy pool styles. @param doc - Actual document. @param family - Native family. @param name - Exact style label. @returns Parent label when the style has an exposed parent. */
export function getStyleListParent(doc: SwDoc, family: Family, name: string): string | undefined {
  if (family === Family.Para) {
    const physical = doc.FindTextFormatCollByName(name);
    if (physical) return physical.DerivedFrom()?.GetName();
    const id = findParagraphStyle(doc, name);
    const parentId = id === undefined ? undefined : getWriterParagraphStyleDefinition(id)?.parentId;
    if (parentId === undefined) return undefined;
    const parent = doc.FindTextFormatColl(parentId);
    const definition = getWriterParagraphStyleDefinition(parentId);
    return (
      parent?.GetName() ??
      (definition === undefined
        ? undefined
        : SwStyleNameMapper.GetUIName(definition.poolId, definition.name))
    );
  }
  const format =
    family === Family.Char
      ? doc.FindCharFormatByName(name)
      : family === Family.Frame
        ? doc.FindFrameFormatByName(name)
        : undefined;
  const parent = format?.DerivedFrom();
  return parent && !parent.IsDefault() ? parent.GetName() : undefined;
}

/** One filtered style-tree row and its directly derived styles. */
export interface WriterStyleTreeEntry {
  readonly name: string;
  readonly hidden: boolean;
  readonly children: WriterStyleTreeEntry[];
}

/** Arranges matching styles under their original parents and prunes hidden leaves. @param doc - Actual document. @param family - Native family. @param sorted - Candidate labels in sidebar order. @param showHidden - Whether the Hidden filter was selected. @returns Ordered root rows. */
export function makeStyleListTree(
  doc: SwDoc,
  family: Family,
  sorted: readonly string[],
  showHidden: boolean,
): readonly WriterStyleTreeEntry[] {
  const entries = new Map<string, WriterStyleTreeEntry>();
  for (const name of sorted) {
    entries.set(name, {
      name,
      hidden: getStyleListFlags(doc, family, name, false).hidden,
      children: [],
    });
  }
  const roots: WriterStyleTreeEntry[] = [];
  for (const entry of entries.values()) {
    const parent = getStyleListParent(doc, family, entry.name);
    (parent === undefined ? roots : (entries.get(parent)?.children ?? roots)).push(entry);
  }
  if (!showHidden) pruneHiddenStyleLeaves(roots);
  return roots;
}

/** Removes hidden entries only after checking whether they still have visible descendants. @param entries - Mutable sibling list. @returns Nothing. */
function pruneHiddenStyleLeaves(entries: WriterStyleTreeEntry[]): void {
  for (let index = entries.length - 1; index >= 0; index--) {
    const entry = entries[index];
    if (!entry) continue;
    pruneHiddenStyleLeaves(entry.children);
    if (entry.hidden && entry.children.length === 0) entries.splice(index, 1);
  }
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

/** Borrows the original Writer style-sheet preview family and returns an independent flattened item set. @param doc - Current style pool. @param family - Native style family. @param name - Exact style name. @returns Owned style attributes or no preview for an unsupported family. */
export function getStyleListPreviewItemSet(
  doc: SwDoc,
  family: Family,
  name: string,
): SfxItemSet | undefined {
  if (family === Family.Para) {
    const id = findParagraphStyle(doc, name);
    return id === undefined ? undefined : getParagraphStyleItemSetForPreview(doc, id);
  }
  if (family === Family.Char) {
    const physical =
      name === noCharacterStyle ? doc.GetDfltCharFormat() : doc.FindCharFormatByName(name);
    if (physical) return flattenSwFormatForPreview(physical);
    const id = SwStyleNameMapper.GetPoolIdFromUIName(name, SwGetPoolIdFromName.ChrFmt);
    if (id === SwPoolFormatId.UNKNOWN) return undefined;
    const access = doc.getIDocumentStylePoolAccess();
    const saved = new Set(doc.GetCharFormats());
    const format = access.GetCharFormatFromPool(id);
    if (!format) return undefined;
    try {
      return flattenSwFormatForPreview(format);
    } finally {
      if (!saved.has(format)) {
        access.RemoveCharFormat(format);
        format.DisposeModify();
      }
    }
  }
  if (family === Family.Frame) {
    const match = findFrameStyle(doc, name);
    if (match === undefined) return undefined;
    if (typeof match !== "number") return flattenSwFormatForPreview(match);
    const saved = new Set([...doc.GetFrameFormats(), ...doc.GetSpzFrameFormats()]);
    const format = doc.getIDocumentStylePoolAccess().GetFrameFormatFromPool(match);
    if (!format) return undefined;
    try {
      return flattenSwFormatForPreview(format);
    } finally {
      if (!saved.has(format)) {
        doc.GetFrameFormats().erase(format);
        format.DisposeModify();
      }
    }
  }
  return undefined;
}

/** Opens the original Character style owner and builds its independent template exchange. @param doc - Document owning the style pool. @param name - Original style name. @param canEdit - Shell and document lifetime admission check. @returns Template or no named style. */
export function editCharacterStyle(
  doc: SwDoc,
  name: string,
  canEdit: () => boolean,
): WriterCharacterStyleTemplateRequest | undefined {
  const resolve =
    /** Resolves a physical or pooled character style. @param label - UI name. @returns Actual style owner. */ (
      label: string,
    ) => {
      if (!label || label === noCharacterStyle) return doc.GetDfltCharFormat();
      const physical = doc.FindCharFormatByName(label);
      if (physical) return physical;
      const id = SwStyleNameMapper.GetPoolIdFromUIName(label, SwGetPoolIdFromName.ChrFmt);
      return id === SwPoolFormatId.UNKNOWN ? undefined : doc.GetCharFormatFromPool(id);
    };
  const resolvedStyle = name ? resolve(name) : undefined;
  if (!resolvedStyle) return undefined;
  const style = resolvedStyle;
  const defaultFormat = doc.GetDfltCharFormat();
  const nameEditable = style !== defaultFormat && IsPoolUserFormat(style.GetPoolFormatId());
  const parentEditable = style.DerivedFrom() !== undefined;
  const parent = style.DerivedFrom();
  const poolNames = new Set([
    ...SwStyleNameMapper.GetChrFormatUINameArray(),
    ...SwStyleNameMapper.GetHTMLChrFormatUINameArray(),
  ]);
  const parentNames = new Set(poolNames);
  for (const candidate of doc.GetCharFormats()) {
    if (candidate === defaultFormat) continue;
    let ancestor: SwFormat | undefined = candidate;
    while (ancestor && ancestor !== style) ancestor = ancestor.DerivedFrom();
    if (ancestor) parentNames.delete(candidate.GetName());
    else parentNames.add(candidate.GetName());
  }
  parentNames.delete(noCharacterStyle);
  parentNames.delete(name);

  /** Checks the same style identity and reserves available built-in labels. @param next - Proposed UI name. @returns Whether the proposed style name is valid. */
  function isValidName(next: string): boolean {
    return (
      next === (style === defaultFormat ? noCharacterStyle : style.GetName()) ||
      (nameEditable && !!next && !poolNames.has(next) && !doc.FindCharFormatByName(next))
    );
  }

  /** Refreshes inherited effective values from a physical or virtual parent, retaining edits as an independent overlay. @param nextParent - Named draft parent. @param edits - Draft set items. @param reset - Items suppressed by Reset to Parent. @returns Owned UI input set. */
  function createInput(
    nextParent: string,
    edits?: SfxItemSet,
    reset?: ReadonlySet<number>,
  ): SfxItemSet {
    const input = new SfxItemSet(doc.GetAttrPool(), [
      ...WRITER_CHARACTER_WHICH_RANGES,
      [SID_ATTR_BORDER_INNER, SID_ATTR_BORDER_INNER],
    ]);
    const inherited =
      style === defaultFormat
        ? undefined
        : getStyleListPreviewItemSet(doc, Family.Char, nextParent || noCharacterStyle);
    if (inherited) {
      input.PutSet(inherited);
      inherited.Dispose();
    }
    for (const item of style.GetAttrSet().entries()) if (!reset?.has(item.Which())) input.Put(item);
    ConvertAttrCharToGen(input);
    if (edits) input.PutSet(edits);
    const border = new SvxBoxInfoItem(SID_ATTR_BORDER_INNER);
    border.SetDist(true);
    border.SetMinDist(true);
    border.SetDefDist(28);
    border.SetValid(SvxBoxInfoItemValidFlags.DISABLE);
    input.Put(border, true);
    return input;
  }
  return {
    name,
    nameEditable,
    initialInput: createInput(parent && parent !== defaultFormat ? parent.GetName() : ""),
    createInput,
    parent: parent && parent !== defaultFormat ? parent.GetName() : "",
    parentEditable,
    parentNames: [...parentNames].sort(new Intl.Collator(doc.GetLocale()).compare),
    isValidName,
    /** Applies organizer and item deltas to the same named format, using the original format history. @param next - Accepted name. @param nextParent - Accepted parent label. @param edits - Owned dialog delta. @param reset - Direct WhichIds to clear. @returns Whether inputs were accepted. */
    apply: (next, nextParent, edits, reset) => {
      if (!canEdit() || !doc.GetCharFormats().includes(style) || !isValidName(next)) return false;
      if (parentEditable && nextParent && !parentNames.has(nextParent)) return false;
      const nextParentFormat = parentEditable ? resolve(nextParent) : undefined;
      if (
        nextParentFormat &&
        nextParentFormat !== style.DerivedFrom() &&
        !style.SetDerivedFrom(nextParentFormat)
      )
        return false;
      if (nameEditable && next !== style.GetName()) RenameFormat(doc, style, next);
      applyStyleFormatItems(doc, style, edits, reset);
      doc.GetDocumentStateManager().SetModified();
      return true;
    },
  };
}

/** Exchanges only accepted WhichIds with the live Writer style, bundling direct resets and puts. @param doc - Document. @param style - Native format. @param edits - Accepted dialog delta. @param reset - Items explicitly cleared. @returns Nothing. */
function applyStyleFormatItems(
  doc: SwDoc,
  style: SwFormat,
  edits: SfxItemSet,
  reset: ReadonlySet<number>,
): void {
  const native = new SfxItemSet(doc.GetAttrPool(), style.GetAttrSet().GetRanges());
  native.PutSet(edits);
  ConvertAttrGenToChar(native, style.GetAttrSet());
  const changed = [...native.entries()].some(
    /** Compares with the direct value, including absence. @param item - Edited item. @returns Whether to write. */
    (item) => !style.GetAttrSet().GetItemIfSet(item.Which(), false)?.equals(item),
  );
  const cleared = [...reset].filter(
    /** Excludes fields edited again after a reset. @param which - Native WhichId. @returns Whether to clear. */
    (which) => native.GetItemState(which, false) !== SfxItemState.SET,
  );
  try {
    if (!changed && !cleared.length) return;
    const undo = doc.GetUndoManager();
    undo.StartUndo("Change Style Attributes");
    try {
      ResetAttrAtFormat(doc, cleared, style);
      if (changed) doc.ChgFormat(style, native);
    } finally {
      undo.EndUndo();
    }
  } finally {
    native.Dispose();
  }
}

/** Opens a native Frame template over the ordinary named style. @param doc - Current document. @param name - Exact UI name. @param page - Current shell page geometry. @param pageNumber - Current physical page number for an at-page style. @param canEdit - Write admission after opening. @returns Template request if the style exists. */
export function editFrameStyle(
  doc: SwDoc,
  name: string,
  page: WriterPageDescriptorValue,
  pageNumber: number,
  canEdit: () => boolean,
): WriterFrameStyleTemplateRequest | undefined {
  const resolved = findStyleOwner(doc, Family.Frame, name, true);
  if (
    !(resolved instanceof SwFrameFormat) ||
    resolved.IsAuto() ||
    ![...doc.GetFrameFormats()].includes(resolved)
  )
    return undefined;
  const style = resolved;
  const root = doc.GetDfltFrameFormat();
  const poolNames = new Set(SwStyleNameMapper.GetFrameFormatUINameArray());
  const parentNames = new Set(poolNames);
  for (const candidate of doc.GetFrameFormats()) {
    if (candidate === root || candidate.IsAuto()) continue;
    let ancestor: SwFormat | undefined = candidate;
    while (ancestor && ancestor !== style) ancestor = ancestor.DerivedFrom();
    if (ancestor) parentNames.delete(candidate.GetName());
    else parentNames.add(candidate.GetName());
  }
  parentNames.delete(name);
  const organizer = {
    name,
    parent: style.DerivedFrom() === root ? "" : (style.DerivedFrom()?.GetName() ?? ""),
    autoUpdate: style.IsAutoUpdateOnDirectFormat(),
  };
  const nameEditable = IsPoolUserFormat(style.GetPoolFormatId());

  /** Builds the editable frame attributes and geometry without changing any existing client. @param parent - Draft inheritance. @param edits - Accepted deltas from dialog pages. @param resets - Direct items discarded in this draft. @returns Owned frame page input. */
  function createInput(
    parent: string,
    edits?: SfxItemSet,
    resets?: ReadonlySet<number>,
  ): SwFramePageInput {
    const input = new SfxItemSet(doc.GetAttrPool(), style.GetAttrSet().GetRanges());
    input.MergeRange(SID_ATTR_BORDER_INNER, SID_ATTR_BORDER_INNER);
    const inherited = parent
      ? getStyleListPreviewItemSet(doc, Family.Frame, parent)
      : flattenSwFormatForPreview(root);
    if (inherited) {
      input.PutSet(inherited);
      inherited.Dispose();
    }
    for (const item of style.GetAttrSet().entries())
      if (!resets?.has(item.Which())) input.Put(item);
    if (edits) input.PutSet(edits);
    putParagraphDialogBorderContext(input);
    try {
      return CreateFramePageInputFromSet(
        input,
        (input.Get(RES_ANCHOR) as SwFormatAnchor).GetAnchorId(),
        page,
        false,
        doc.GetDocumentSettingManager().get("HTML_MODE"),
      );
    } finally {
      input.Dispose();
    }
  }

  return {
    organizer,
    nameEditable,
    parentNames: [...parentNames].sort(new Intl.Collator(doc.GetLocale()).compare),
    initialInput: createInput(organizer.parent),
    createInput,
    /** Exchanges accepted General values, anchor type and the native tab delta. @param next - Accepted General values. @param edits - Native formatting items. @param resets - Explicit inherited items. @returns Whether the style remains writable. */
    apply: (next, edits, resets) => {
      if (!canEdit() || ![...doc.GetFrameFormats()].includes(style)) return false;
      if (
        next.name !== style.GetName() &&
        (!nameEditable ||
          !next.name ||
          poolNames.has(next.name) ||
          doc.FindFrameFormatByName(next.name))
      )
        return false;
      if (next.parent && !parentNames.has(next.parent)) return false;
      const parent = next.parent ? findStyleOwner(doc, Family.Frame, next.parent, true) : root;
      if (!(parent instanceof SwFrameFormat) || (parent !== root && parent.IsAuto())) return false;
      const anchor = edits.GetItemIfSet(RES_ANCHOR, false) as SwFormatAnchor | undefined;
      if (anchor?.GetAnchorId() === RndStdIds.FLY_AT_FLY) return false;
      const native = edits.Clone();
      if (anchor?.GetAnchorId() === RndStdIds.FLY_AT_PAGE)
        native.Put(new SwFormatAnchor(RndStdIds.FLY_AT_PAGE, pageNumber), true);
      try {
        return doc.RunModelTransaction(
          /** Publishes one native template update to its document and live frames. @returns Whether accepted. */
          () => {
            if (parent !== style.DerivedFrom() && !style.SetDerivedFrom(parent)) return false;
            if (next.name !== style.GetName()) RenameFormat(doc, style, next.name);
            style.SetAutoUpdateOnDirectFormat(next.autoUpdate);
            applyStyleFormatItems(doc, style, native, resets);
            doc.GetDocumentStateManager().SetModified();
            return true;
          },
        );
      } finally {
        native.Dispose();
      }
    },
  };
}

/** Opens the Paragraph template over the native format collection and available relationships. @param doc - Document. @param name - Exact style name. @param context - Shell-owned chooser context. @param canEdit - Active graph write admission. @returns Named Paragraph template. */
export function editParagraphStyle(
  doc: SwDoc,
  name: string,
  context: Pick<WriterParagraphStyleTemplateRequest, "pageStyleNames" | "editListStyle">,
  canEdit: () => boolean,
): WriterParagraphStyleTemplateRequest | undefined {
  const id = findParagraphStyle(doc, name);
  if (!id) return undefined;
  const style = doc.GetTextFormatColl(id);
  const root = doc.GetDfltTextFormatColl();
  const poolNames = new Set(
    WRITER_AVAILABLE_PARAGRAPH_STYLE_POOL.map(
      /** Keeps every recognized built-in UI name reserved. @param entry - Pool definition. @returns UI name. */
      (entry) => SwStyleNameMapper.GetUIName(entry.poolId, entry.name),
    ),
  );
  const names = new Set(poolNames);
  const parentNames = new Set(poolNames);
  for (const candidate of doc.GetTextFormatColls()) {
    const candidateName = candidate.GetName();
    names.add(candidateName);
    let ancestor: SwFormat | undefined = candidate;
    while (ancestor && ancestor !== style) ancestor = ancestor.DerivedFrom();
    if (ancestor) parentNames.delete(candidateName);
    else parentNames.add(candidateName);
  }
  parentNames.delete(name);
  const compare = new Intl.Collator(doc.GetLocale()).compare;
  const nameEditable = style !== root && IsPoolUserFormat(style.GetPoolFormatId());
  const parentEditable = style.DerivedFrom() !== undefined;
  const organizer = {
    name,
    parent: style.DerivedFrom()?.GetName() ?? "",
    next: style.GetNextTextFormatColl().GetName(),
    autoUpdate: style.IsAutoUpdateOnDirectFormat(),
  };

  /** Builds effective editing items without changing a direct style or the document selection. @param parent - Pending parent. @param edits - Changes from visited dialog pages. @param reset - Explicit inherited WhichIds. @returns Owned snapshot. */
  function createInput(
    parent: string,
    edits?: SfxItemSet,
    reset?: ReadonlySet<number>,
  ): SfxItemSet {
    const input = new SfxItemSet(doc.GetAttrPool(), style.GetAttrSet().GetRanges());
    input.MergeRange(SID_ATTR_TABSTOP_DEFAULTS, SID_ATTR_TABSTOP_OFFSET);
    input.MergeRange(SID_ATTR_BORDER_INNER, SID_ATTR_BORDER_INNER);
    const inherited = parent
      ? getStyleListPreviewItemSet(doc, Family.Para, parent)
      : parentEditable
        ? flattenSwFormatForPreview(root)
        : undefined;
    if (inherited) {
      input.PutSet(inherited);
      inherited.Dispose();
    }
    for (const item of style.GetAttrSet().entries()) if (!reset?.has(item.Which())) input.Put(item);
    ConvertAttrCharToGen(input);
    if (edits) input.PutSet(edits);
    const fill = getParagraphFillItems(input);
    input.Put(fill.style);
    input.Put(fill.color);
    input.Put(fill.transparency);
    putParagraphDialogBorderContext(input);
    putParagraphDialogTabsContext(
      input,
      doc,
      input.Get(RES_MARGIN_TEXTLEFT) as SvxTextLeftMarginItem,
    );
    return input;
  }

  return {
    ...context,
    organizer,
    nameEditable,
    parentEditable,
    parentNames: [...parentNames].sort(compare),
    nextNames: [...names].sort(compare),
    getListStyleNames:
      /** Refreshes names after a nested List template edit. @returns Current list style names. */
      () => GetParagraphListStyleNames(doc),
    outlineLocked: style.IsAssignedToListLevelOfOutlineStyle(),
    initialInput: createInput(organizer.parent),
    createInput,
    /** Applies the original style links and format changes, skipping stale requests. @param next - Accepted General values. @param edits - Native page deltas. @param reset - Direct items to remove. @returns Whether accepted. */
    apply: (next, edits, reset) => {
      if (!canEdit() || doc.FindTextFormatColl(id) !== style) return false;
      const currentName = style.GetName();
      if (
        next.name !== currentName &&
        (!nameEditable ||
          !next.name ||
          poolNames.has(next.name) ||
          doc.FindTextFormatCollByName(next.name))
      )
        return false;
      const parentId =
        next.parent && parentNames.has(next.parent)
          ? findParagraphStyle(doc, next.parent)
          : undefined;
      if (next.parent && !parentId && next.parent !== style.DerivedFrom()?.GetName()) return false;
      const followId =
        next.next === currentName || next.next === next.name || !next.next
          ? id
          : findParagraphStyle(doc, next.next);
      if (!followId) return false;
      const list = edits.GetItemIfSet(RES_PARATR_NUMRULE, false) as SwNumRuleItem | undefined;
      if (list?.GetValue() && !GetNumRuleFromPool(doc, list.GetValue())) return false;
      if (parentEditable && next.parent !== style.DerivedFrom()?.GetName()) {
        const parent = parentId ? doc.GetTextFormatColl(parentId) : root;
        if (parent !== style.DerivedFrom() && !style.SetDerivedFrom(parent)) return false;
      }
      if (next.name !== currentName) RenameFormat(doc, style, next.name);
      style.SetNextTextFormatColl(doc.GetTextFormatColl(followId));
      style.SetAutoUpdateOnDirectFormat(next.autoUpdate);
      applyStyleFormatItems(doc, style, edits, reset);
      doc.GetDocumentStateManager().SetModified();
      return true;
    },
  };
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
