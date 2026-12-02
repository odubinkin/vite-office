/** @fileoverview Writer FindTextImpl over model text and hidden-redline paragraph extents. */
import { RedlineFlags } from "../../../inc/IDocumentRedlineAccess";
import { RedlineType } from "../../../../svx/inc/ctredlin";
import { SwUndoDelete } from "../undo/undel";
import { isAnnotationTextField, isOrdinaryTextField, type SwTextField } from "../../../inc/txtfld";
import type { SwFormatField } from "../../../inc/fmtfld";
import { fnMoveBackward, fnMoveForward, GoNextPara, GoPrevPara, SwPaM } from "./pam";
import {
  FIND_FOUND,
  FIND_NOT_FOUND,
  FIND_NO_RING,
  type SwCursor,
  type SwFindParas,
  type SwSearchNodeFilter,
} from "./swcrsr";
import { FindRanges, SwDocPositions } from "../../../inc/cshtyp";
import {
  CH_TXTATR_INWORD,
  RES_TXTATR_ANNOTATION,
  RES_TXTATR_FLYCNT,
  RES_TXTATR_REFMARK,
  RES_TXTATR_TOXMARK,
} from "../../../inc/hintids";
import { REG_NOT_BEGINOFLINE } from "../../../../offapi/com/sun/star/util/SearchFlags";
import type { SwRootFrame } from "../layout/newfrm";
import { CheckParaRedlineMerge, type MergedPara } from "../text/redlnitr";
import type { TextNodeAttribute } from "../txtnode/ndhints";
import { SwTextNode } from "../txtnode/ndtxt";
import type { SearchOptions2 } from "../../../../i18nutil/inc/searchopt";
import { TextSearch, type RegexMatcherFactory } from "../../../../unotools/inc/textsearch";
import { processUnicodeEscapes } from "../../../../i18nutil/source/utility/unicodeescape";
import { SearchResult } from "../../../../offapi/com/sun/star/util/SearchResult";
import { OUString } from "../../../../sal/inc/rtl/ustring";

import { APPROXIMATE, REGEXP } from "../../../../offapi/com/sun/star/util/SearchAlgorithms2";
import { SwScriptIterator } from "../txtnode/txatritr";
import { g_pBreakIt } from "../bastyp/breakit";

/** Annotation search operations supplied by the owning Writer view. */
export interface SwNoteSearch {
  GetActiveField(): SwFormatField | undefined;
  FinishSearchReplace(options: SearchOptions2, backward: boolean): boolean;
  SearchReplace(field: SwFormatField, options: SearchOptions2, backward: boolean): boolean;
}

/** Yields model hints that survive in the searched paragraph. @param node - Original first paragraph. @param merged - Optional visible extents. @returns Text hints in search coordinate order. */
function* searchHints(
  node: SwTextNode,
  merged?: MergedPara,
): IterableIterator<readonly [TextNodeAttribute, number]> {
  let viewOffset = 0;
  for (const extent of merged?.extents ?? [{ node, start: 0, end: node.Len() }]) {
    const hints = extent.node.GetpSwpHints();
    for (let index = 0; hints && index < hints.Count(); index++) {
      const hint = hints.Get(index);
      const offset = hint.GetStart();
      if (offset >= extent.end) break;
      if (offset >= extent.start) yield [hint, viewOffset + offset - extent.start];
    }
    viewOffset += extent.end - extent.start;
  }
}

/** Native model-text lcl_CleanStr, retaining removal offsets in cleaned coordinates. @param node - Model text. @param start - Lower range bound. @param end - Upper range bound. @param removeSoftHyphens - Source DoSearch policy. @param removeCommentAnchors - Whether the marker is part of the search. @param merged - Optional layout paragraph. @returns Clean text, adjusted end and removal offsets. */
function lcl_CleanStr(
  node: SwTextNode,
  start: number,
  end: number,
  removeSoftHyphens: boolean,
  removeCommentAnchors: boolean,
  merged?: MergedPara,
): { text: OUString; end: number; removed: readonly number[] } {
  const separators = new Map<number, boolean>(),
    commentAnchors = new Set<number>();
  for (const [hint, offset] of searchHints(node, merged)) {
    if (offset >= end) break;
    if (offset < start || !hint.HasDummyChar()) continue;
    switch (hint.Which()) {
      case RES_TXTATR_FLYCNT:
      case RES_TXTATR_REFMARK:
      case RES_TXTATR_TOXMARK:
        separators.set(offset, true);
        break;
      case RES_TXTATR_ANNOTATION:
        if (removeCommentAnchors) commentAnchors.add(offset);
        break;
      default:
        if (isOrdinaryTextField(hint))
          separators.set(offset, hint.GetAttr().GetField().Expand().length === 0);
    }
  }
  const original = merged?.text ?? node.GetText(),
    units: number[] = [],
    removed: number[] = [],
    replaced: number[] = [];
  for (let i = 0; i < original.length; i++) {
    const unit = original.charCodeAt(i);
    const empty = separators.get(i);
    if (empty !== undefined) {
      if (empty && units.length === start) {
        removed.push(units.length);
      } else {
        // Only empty anchors can be stripped at the end of the paragraph.
        if (empty) replaced.push(units.length);
        units.push(0x7f);
      }
    } else if (
      commentAnchors.has(i) ||
      (removeSoftHyphens && i >= start && i < end && unit === 0xad)
    ) {
      removed.push(units.length);
    } else {
      units.push(unit);
    }
  }
  for (let i = replaced.length - 1; i >= 0; i--) {
    const offset = replaced[i] as number;
    if (offset === units.length - 1) {
      units.pop();
      removed.push(offset);
    }
  }
  return {
    text: new OUString(Uint16Array.from(units), units.length),
    end: end - removed.length,
    removed,
  };
}
/** Searches a prepared paragraph in the native direction and chooses its locale per script run. @param node - Language-bearing text node. @param options - Native search options. @param engine - Shared wrapper. @param text - Cleaned text. @param start - Directional start and match output. @param end - Directional end and match output. @param backward - Direction. @param merged - Optional layout paragraph. @returns Whether a nonempty match was found. */
function searchText(
  node: SwTextNode,
  options: SearchOptions2,
  engine: TextSearch,
  text: OUString,
  start: [number],
  end: [number],
  backward: boolean,
  merged?: MergedPara,
): boolean {
  /** Searches one prepared span. @returns Whether the native wrapper provided a nonempty match. */
  function find(): boolean {
    return (
      (backward
        ? engine.SearchBackward(text, start, end)
        : engine.SearchForward(text, start, end)) && start[0] !== end[0]
    );
  }
  if (options.AlgorithmType2 !== APPROXIMATE) return find();
  const originalEnd = end[0];
  const key = options.searchString.getStr().subarray(0, options.searchString.getLength());
  const script = g_pBreakIt.GetRealScriptOfText(key, 0);
  const scripts = new SwScriptIterator(
    text.getStr().subarray(0, text.getLength()),
    start[0],
    !backward,
  );
  while (backward ? originalEnd < start[0] : start[0] < originalEnd) {
    end[0] = scripts.GetScriptChgPos();
    const runEnd = end[0];
    if (script === scripts.GetCurrScript()) {
      const index = backward ? runEnd : start[0];
      const [owner, offset] = merged?.MapViewToModel(index) ?? [node, index];
      engine.SetLocale(options, g_pBreakIt.GetLocale(owner.GetLang(offset)));
      if (find()) return true;
    }
    scripts.Next();
    start[0] = runEnd;
  }
  return false;
}

/** Native DoSearch model-text branch recovers point/mark using its directional removal predicates. @param target - Result PaM. @param node - Current node. @param options - Original options. @param engine - Shared wrapper. @param low - Lower content bound. @param high - Upper content bound. @param backward - Search direction. @param pattern - Decoded regex pattern when applicable. @param textLength - Source paragraph or annotation span length. @param merged - Optional layout paragraph. @returns Whether a nonempty match was selected. */
function DoSearch(
  target: SwPaM,
  node: SwTextNode,
  options: SearchOptions2,
  engine: TextSearch,
  low: number,
  high: number,
  backward: boolean,
  pattern: string | undefined,
  textLength = node.Len(),
  merged?: MergedPara,
): boolean {
  if (high !== textLength && pattern?.endsWith("$")) {
    let alternative = pattern.indexOf("|");
    while (alternative > 0 && pattern[alternative - 1] === "$")
      alternative = pattern.indexOf("|", alternative + 1);
    if (alternative === -1) return false;
  }

  const keepSoftHyphens =
    pattern !== undefined
      ? /\\(?:xAD|x\{00AD\}|u00AD|u00ad|U000000AD|N\{SOFT HYPHEN\})/.test(pattern)
      : options.searchString.getLength() === 1 && options.searchString.getStr()[0] === 0xad;
  const key = options.searchString.getStr().subarray(0, options.searchString.getLength());
  const clean = lcl_CleanStr(
    node,
    low,
    high,
    !keepSoftHyphens,
    !key.includes(CH_TXTATR_INWORD.charCodeAt(0)),
    merged,
  );
  const start: [number] = [backward ? clean.end : low],
    end: [number] = [backward ? low : clean.end];
  try {
    if (
      low >= clean.end ||
      !searchText(node, options, engine, clean.text, start, end, backward, merged)
    )
      return false;
  } finally {
    clean.text.dispose();
  }
  // Wrapper offsets are increasing in either direction. Native DoSearch temporarily swaps
  // them backward when recovering removals, then exchanges point and mark afterward.
  const startLimit = backward ? end[0] : start[0],
    endLimit = backward ? start[0] : end[0];
  const restoredStart =
    startLimit +
    clean.removed.filter(
      /** Native first boundary uses <=. @param index - Cleaned removal offset. @returns Whether before/at boundary. */ (
        index,
      ) => index <= startLimit,
    ).length;
  const restoredEnd =
    endLimit +
    clean.removed.filter(
      /** Native second boundary uses <. @param index - Cleaned removal offset. @returns Whether before boundary. */ (
        index,
      ) => index < endLimit,
    ).length;
  const mark = backward ? restoredEnd : restoredStart;
  const point = backward ? restoredStart : restoredEnd;
  const [markNode, markOffset] = merged?.MapViewToModel(mark) ?? [node, mark];
  const [pointNode, pointOffset] = merged?.MapViewToModel(point) ?? [node, point];
  target.GetPoint().Assign(markNode, markOffset);
  target.SetMark();
  target.GetPoint().Assign(pointNode, pointOffset);
  if (backward) target.Exchange();
  return true;
}
/** Selects a native paragraph break as a range between consecutive text nodes. @param target - Result cursor. @param node - Current text node. @param backward - Search direction. @param empty - Whether the paragraph before the break must be empty. @param region - Registered search bounds. @param acceptsNode - Represented layout admission. @param layout - Layout for a preceding merged paragraph. @returns Whether the break was selected. */
function FindParagraphBreak(
  target: SwPaM,
  node: SwTextNode,
  backward: boolean,
  empty: boolean,
  region: SwPaM,
  acceptsNode?: SwSearchNodeFilter,
  layout?: SwRootFrame,
): boolean {
  const edge = new SwPaM(region.GetPoint());
  try {
    edge.GetPoint().Assign(node, backward ? 0 : node.Len());
    edge.SetMark();
    if (!edge.Move(backward ? fnMoveBackward : fnMoveForward)) return false;
    const next = edge.GetPoint();
    const nextNode = next.GetNode();
    if (
      !(nextNode instanceof SwTextNode) ||
      Math.abs(next.GetNodeIndex() - node.GetIndex()) !== 1 ||
      (empty &&
        backward &&
        (layout?.IsHideRedlines()
          ? (CheckParaRedlineMerge(nextNode)?.text.length ?? next.GetContentIndex())
          : next.GetContentIndex()) !== 0) ||
      next.compare(region.Start()) < 0 ||
      next.compare(region.End()) > 0 ||
      acceptsNode?.(nextNode) === false
    )
      return false;
    target.GetPoint().Assign(next);
    target.SetMark();
    target.GetMark().Assign(edge.GetMark());
    return true;
  } finally {
    edge.Dispose();
  }
}

/** Searches annotation-separated model spans and the associated editor windows in document order. @param target - Result range. @param node - Model paragraph. @param options - Search options. @param engine - Model text matcher. @param low - Lower bound. @param high - Upper bound. @param backward - Direction. @param pattern - Decoded regex. @param notes - Active comment manager. @param merged - Optional layout paragraph. @returns Whether model or annotation text matched. */
function FindTextWithNotes(
  target: SwPaM,
  node: SwTextNode,
  options: SearchOptions2,
  engine: TextSearch,
  low: number,
  high: number,
  backward: boolean,
  pattern: string | undefined,
  notes: SwNoteSearch,
  merged?: MergedPara,
): boolean {
  const anchors: { field: SwTextField; position: number }[] = [];
  for (const [hint, position] of searchHints(node, merged)) {
    if (position > high) break;
    if (position >= low && isAnnotationTextField(hint)) anchors.push({ field: hint, position });
  }
  const active = notes.GetActiveField()?.GetTextField();
  const activeNode = active?.GetTextNode();
  if (
    active &&
    activeNode &&
    (activeNode === node ||
      (merged &&
        merged.first.GetIndex() <= activeNode.GetIndex() &&
        activeNode.GetIndex() <= merged.last.GetIndex()))
  ) {
    if (notes.FinishSearchReplace(options, backward)) {
      target.GetPoint().Assign(activeNode, active.GetStart());
      target.SetMark();
      return true;
    }
    const index = anchors.findIndex(
      /** Locates the existing annotation among visible anchors. @param anchor - Candidate. @returns Whether this is the active comment. */ (
        anchor,
      ) => anchor.field === active,
    );
    if (index >= 0) {
      const position = anchors[index]?.position ?? 0;
      if (backward) high = position;
      else low = position + 1;
      anchors.splice(index, 1);
    }
  }

  if (backward) anchors.reverse();
  for (const { field, position } of anchors) {
    const start = backward ? position + 1 : low;
    const end = backward ? high : position;
    if (
      start < end &&
      DoSearch(target, node, options, engine, start, end, backward, pattern, end - start, merged)
    )
      return true;
    const owner = field.GetTextNode();
    if (owner && notes.SearchReplace(field.GetAttr(), options, backward)) {
      target.GetPoint().Assign(owner, field.GetStart());
      target.SetMark();
      return true;
    }
    if (backward) high = position;
    else low = position + 1;
  }
  return (
    low < high &&
    DoSearch(
      target,
      node,
      options,
      engine,
      low,
      high,
      backward,
      pattern,
      anchors.length === 0 ? (merged?.text.length ?? node.Len()) : high - low,
      merged,
    )
  );
}

/** Native represented model-text traversal through actual SwNodes, including table content. No projection IDs or concatenated document string are used. @param searchPam - Result cursor; the region owns traversal bounds. @param options - Native search options. @param engine - Prepared shared engine. @param backward - Direction. @param region - Registered model bounds. @param acceptsNode - Represented layout admission. @param notes - Annotation search owner. @param layout - Layout owning hidden-redline visibility. @returns Whether one match was found; failure preserves the caller cursor. */
export function FindTextImpl(
  searchPam: SwPaM,
  options: SearchOptions2,
  engine: TextSearch,
  backward: boolean,
  region: SwPaM,
  acceptsNode?: SwSearchNodeFilter,
  notes?: SwNoteSearch,
  layout?: SwRootFrame,
): boolean {
  if (options.searchString.getLength() === 0) return false;
  const first = region.Start(),
    last = region.End(),
    nodes = first.GetNode().GetNodes();
  if (searchPam.GetPoint().GetNode().GetNodes() !== nodes)
    throw new Error("Writer search cursor belongs to another document.");
  if (first.compare(last) === 0 && !notes?.GetActiveField()) return false;
  const pattern =
    options.AlgorithmType2 === REGEXP ? DecodeSearchText(options.searchString) : undefined;
  const emptyParagraph = pattern === "^$" || pattern === "$^";
  const paragraphBreak = pattern === "$" || emptyParagraph;
  // Native MakeRegion chooses the traversal start from the region, not the result cursor.
  for (
    let index = backward ? last.GetNodeIndex() : first.GetNodeIndex();
    index >= first.GetNodeIndex() && index <= last.GetNodeIndex();
    index += backward ? -1 : 1
  ) {
    const node = nodes.at(index);
    if (!(node instanceof SwTextNode) || acceptsNode?.(node) === false) continue;
    const merged = layout?.IsHideRedlines() ? CheckParaRedlineMerge(node) : undefined;
    const firstNode = merged?.first ?? node;
    const lastNode = merged?.last ?? node;
    const firstIndex = firstNode.GetIndex();
    const lastIndex = lastNode.GetIndex();
    const textLength = merged?.text.length ?? node.Len();
    index = backward ? firstIndex : lastIndex;
    const low =
      first.GetNodeIndex() >= firstIndex
        ? (merged?.MapModelToView(first.GetNode(), first.GetContentIndex()) ??
          first.GetContentIndex())
        : 0;
    const high =
      last.GetNodeIndex() <= lastIndex
        ? (merged?.MapModelToView(last.GetNode(), last.GetContentIndex()) ?? last.GetContentIndex())
        : textLength;
    if (
      notes
        ? FindTextWithNotes(
            searchPam,
            firstNode,
            options,
            engine,
            low,
            high,
            backward,
            pattern,
            notes,
            merged,
          )
        : low < high &&
          DoSearch(
            searchPam,
            firstNode,
            options,
            engine,
            low,
            high,
            backward,
            pattern,
            textLength,
            merged,
          )
    )
      return true;
    if (
      paragraphBreak &&
      (!pattern?.endsWith("$") || high === textLength) &&
      (!emptyParagraph || backward || textLength === 0) &&
      FindParagraphBreak(
        searchPam,
        backward ? firstNode : lastNode,
        backward,
        emptyParagraph,
        region,
        acceptsNode,
        layout,
      )
    )
      return true;
  }
  return false;
}

/** Resolves native Writer replacement references using the forward search of the selected model span. @param options - Source regex and replacement. @param cursor - Marked model selection. @param prepared - Already resolved search service. @param layout - Native view layout. @returns Expanded replacement or no match. */
export function ReplaceBackReferences(
  options: SearchOptions2,
  cursor: SwPaM,
  prepared?: TextSearch,
  layout?: SwRootFrame,
): OUString | undefined {
  if (options.AlgorithmType2 !== REGEXP || !cursor.HasMark()) return undefined;
  const first = cursor.Start();
  const last = cursor.End();
  const node = first.GetNode();
  if (!(node instanceof SwTextNode) || !(last.GetNode() instanceof SwTextNode)) return undefined;
  const pattern = options.searchString.getStr().subarray(0, options.searchString.getLength());
  const paragraphEnd =
    (pattern[0] === 36 && (pattern.length === 1 || (pattern.length === 2 && pattern[1] === 94))) ||
    (pattern.length === 2 && pattern[0] === 94 && pattern[1] === 36);
  const merged =
    !paragraphEnd && layout?.IsHideRedlines() ? CheckParaRedlineMerge(node) : undefined;
  if (
    !paragraphEnd &&
    node !== last.GetNode() &&
    (!merged || last.GetNodeIndex() > merged.last.GetIndex())
  )
    return undefined;

  const replacement = options.replaceString;
  const value = processUnicodeEscapes(replacement.getStr().subarray(0, replacement.getLength()));
  const result = { value: new SearchResult() };
  let transferred = false;
  try {
    if (paragraphEnd) {
      result.value.subRegExpressions = 1;
      result.value.startOffset.realloc(1);
      result.value.endOffset.realloc(1);
      result.value.startOffset.operatorIndex(0)[0] = 0;
      result.value.endOffset.operatorIndex(0)[0] = 1;
      TextSearch.ReplaceBackReferences(value, Uint16Array.of(10), result.value);
    } else {
      const low = merged?.MapModelToView(node, first.GetContentIndex()) ?? first.GetContentIndex();
      const end =
        merged?.MapModelToView(last.GetNode(), last.GetContentIndex()) ?? last.GetContentIndex();
      const clean = lcl_CleanStr(node, low, end, false, false, merged);
      try {
        if (
          !(prepared ?? new TextSearch(options)).SearchForward(
            clean.text,
            [low],
            [clean.end],
            result,
          )
        )
          return undefined;
        TextSearch.ReplaceBackReferences(
          value,
          clean.text.getStr().subarray(0, clean.text.getLength()),
          result.value,
        );
      } finally {
        clean.text.dispose();
      }
    }
    transferred = true;
    return value;
  } finally {
    result.value.dispose();
    if (!transferred) value.dispose();
  }
}

/** Converts counted search text to a UTF-16 string. @param value - Native search text. @returns Model text. */
export function DecodeSearchText(value: OUString): string {
  const units = value.getStr();
  let replacement = "";
  for (let index = 0; index < value.getLength(); index++)
    replacement += String.fromCharCode(units[index] as number);
  return replacement;
}

/** Resolves captures, preserving the original replacement when the selected span cannot be matched. @param options - Native search and replacement. @param cursor - Selected span. @param engine - Search without attribute region flags. @param layout - Native view layout. @returns Model replacement text. */
export function ResolveSearchReplacement(
  options: SearchOptions2,
  cursor: SwPaM,
  engine: TextSearch,
  layout?: SwRootFrame,
): string {
  const expanded = ReplaceBackReferences(options, cursor, engine, layout);
  try {
    return DecodeSearchText(expanded ?? options.replaceString);
  } finally {
    expanded?.dispose();
  }
}

/** Replaces the model selection after removing deletions fully covered by the hidden-layout match. @param cursor - Registered match. @param replacement - Expanded replacement. @param regex - Whether native replacement parses paragraph escapes. @param layout - Search layout. @returns Whether text was replaced. */
export function ReplaceImpl(
  cursor: SwPaM,
  replacement: string,
  regex: boolean,
  layout?: SwRootFrame,
): boolean {
  const doc = cursor.GetPoint().GetNode().GetDoc();
  const access = doc.GetIDocumentRedlineAccess();
  const flags = access.GetRedlineFlags();
  if (layout?.IsHideRedlines()) {
    if ((flags & (RedlineFlags.On | RedlineFlags.Ignore)) === RedlineFlags.On)
      throw new Error("Writer replacement with hidden tracked changes requires change recording.");
    if ((flags & RedlineFlags.ShowDelete) !== 0) {
      const covered = access
        .GetRedlineTable()
        .entries()
        .filter(
          /** Selects tracked deletions strictly intersecting the native match. @param range - Existing change. @returns Whether to delete the saved change. */
          (range) =>
            range.GetRedlineData().GetType() === RedlineType.Delete &&
            range.HasMark() &&
            range.Start().compare(range.End()) < 0 &&
            cursor.Start().compare(range.End()) < 0 &&
            range.Start().compare(cursor.End()) < 0,
        );
      const entries = doc.GetNodes().entries();
      for (const range of covered) {
        if (
          cursor.Start().compare(range.Start()) > 0 ||
          range.End().compare(cursor.End()) > 0 ||
          entries.slice(range.Start().GetNodeIndex(), range.End().GetNodeIndex() + 1).some(
            /** Detects a boundary outside the represented text deletion. @param node - Selected model node. @returns Whether it is structural. */
            (node) => !(node instanceof SwTextNode),
          )
        )
          throw new Error("Writer replacement crosses an unsupported tracked deletion.");
      }
      for (const range of covered) if (!SwUndoDelete.DeleteRedline(range)) return false;
    }
  }
  return doc.GetDocumentContentOperationsManager().ReplaceRange(cursor, replacement, regex);
}

/** Native SwFindParaText normal strategy over the actual shared TextSearch owner. Replacement uses the native document and history owners. */
export class SwFindParaText implements SwFindParas {
  private readonly m_aSText: TextSearch;
  /** Initializes actual search state, once for all visited ranges. @param m_rSearchOpt - Native options. @param m_bReplace - Native replacement mode. @param acceptsNode - Represented layout admission. @param createRegex - Platform regex compiler. @param notes - Annotation search owner. @param layout - Root for visible paragraph search. @returns Search strategy. */
  public constructor(
    private readonly m_rSearchOpt: SearchOptions2,
    private readonly m_bReplace: boolean,
    private readonly acceptsNode?: SwSearchNodeFilter,
    createRegex?: RegexMatcherFactory,
    private readonly notes?: SwNoteSearch,
    private readonly layout?: SwRootFrame,
  ) {
    this.m_aSText = new TextSearch(m_rSearchOpt, createRegex);
  }
  /** Calls the native represented model-text search. @param cursor - Result PaM. @param backward - Direction. @param region - Current native region. @returns Native find result flag. */
  public DoFind(cursor: SwPaM, backward: boolean, region: SwPaM): number {
    if (
      !FindTextImpl(
        cursor,
        this.m_rSearchOpt,
        this.m_aSText,
        backward,
        region,
        this.acceptsNode,
        this.notes,
        this.layout,
      )
    )
      return FIND_NOT_FOUND;
    if (!this.m_bReplace || this.notes?.GetActiveField()) return FIND_FOUND;
    const start = cursor.Start().GetContentIndex();
    const regex = this.m_rSearchOpt.AlgorithmType2 === REGEXP;
    const original = this.m_rSearchOpt.replaceString;
    const expanded = regex
      ? (ReplaceBackReferences(this.m_rSearchOpt, cursor, this.m_aSText, this.layout) ??
        processUnicodeEscapes(original.getStr().subarray(0, original.getLength())))
      : undefined;
    let replacement: string;
    try {
      replacement = DecodeSearchText(expanded ?? original);
    } finally {
      expanded?.dispose();
    }
    const replaced = ReplaceImpl(cursor, replacement, regex, this.layout);
    if (regex && !replaced) {
      if (backward) GoPrevPara(cursor, fnMoveBackward);
      else GoNextPara(cursor, fnMoveForward);
    } else cursor.Start().SetContent(start);
    return FIND_NO_RING;
  }
  /** Reports the supported strategy's actual mode. @returns Whether replacement is enabled. */
  public IsReplaceMode(): boolean {
    return this.m_bReplace;
  }
}
/** Native Find_Text prepares the strategy and applies the selection flag before generic cursor traversal. @param cursor - Actual cursor. @param options - Search value. @param start - First boundary. @param end - Last boundary. @param cancel - Cancellation output. @param ranges - Scope flags. @param replace - Native replacement mode. @param acceptsNode - Represented layout admission. @param createRegex - Platform regex compiler. @param notes - Annotation search owner. @param layout - Root for visible paragraph search. @returns Match count. */
export function FindText(
  cursor: SwCursor,
  options: SearchOptions2,
  start: SwDocPositions,
  end: SwDocPositions,
  cancel: [boolean],
  ranges: FindRanges,
  replace = false,
  acceptsNode?: SwSearchNodeFilter,
  createRegex?: RegexMatcherFactory,
  notes?: SwNoteSearch,
  layout?: SwRootFrame,
): number {
  if ((options.searchFlag & REG_NOT_BEGINOFLINE) !== 0) ranges |= FindRanges.InSel;
  const doc = cursor.GetPoint().GetNode().GetDoc(),
    undo = doc.GetUndoManager();
  // Prepare the actual backend before opening history, so unported engine modes do not mutate undo state.
  const strategy = new SwFindParaText(options, replace, acceptsNode, createRegex, notes, layout);
  return doc.RunModelTransaction(
    /** Completes native replacement history before publishing the model. @returns Match count. */ () => {
      const record = replace && undo.DoesUndo();
      if (record) undo.StartUndo("Replace");
      try {
        return cursor.FindAll(strategy, start, end, ranges, cancel);
      } finally {
        if (record) undo.EndUndo();
      }
    },
  );
}
