/** @fileoverview Writer view search dispatch over the native model cursor and replacement history. */
import { IsTableTextHiddenByRedlines } from "../../core/table/swtable-redline";
import { FindHiddenBodyFallback, IsHiddenByParaField } from "../../core/text/txtfrm";
import { GetRedlineMerge } from "../../core/text/redlnitr";
import { GetLayoutFlyAnchor } from "../../core/layout/frmtool";
import { SID_ATTR_PARA_KEEP, SID_ATTR_PARA_MODEL } from "../../../../editeng/inc/editids";
import {
  SvtSearchOptions,
  type SearchOptionsConfiguration,
} from "../../../../unotools/source/config/searchopt";
import { TextSearch, type RegexMatcherFactory } from "../../../../unotools/inc/textsearch";
import { SearchOptions2 } from "../../../../i18nutil/inc/searchopt";
import { TransliterationFlags } from "../../../../i18nutil/inc/transliteration";
import {
  ABSOLUTE,
  APPROXIMATE,
  REGEXP,
} from "../../../../offapi/com/sun/star/util/SearchAlgorithms2";
import {
  LEV_RELAXED,
  NORM_WORD_ONLY,
  REG_NOT_BEGINOFLINE,
  REG_NOT_ENDOFLINE,
} from "../../../../offapi/com/sun/star/util/SearchFlags";
import { OUString } from "../../../../sal/inc/rtl/ustring";
import { SearchOptionFlags } from "../../../../svl/inc/srchdefs";
import { SvxSearchCmd } from "../../../../svl/inc/srchitem";
import { GetSettings } from "../../../../vcl/source/app/svapp";
import { FindRanges, SwDocPositions } from "../../../inc/cshtyp";
import {
  RES_CHRATR_BACKGROUND,
  RES_CHRATR_BEGIN,
  RES_CHRATR_BLINK,
  RES_CHRATR_CASEMAP,
  RES_CHRATR_CJK_FONT,
  RES_CHRATR_CJK_WEIGHT,
  RES_CHRATR_COLOR,
  RES_CHRATR_CTL_FONT,
  RES_CHRATR_CTL_WEIGHT,
  RES_CHRATR_EMPHASIS_MARK,
  RES_CHRATR_END,
  RES_CHRATR_OVERLINE,
  RES_CHRATR_POSTURE,
  RES_CHRATR_RELIEF,
  RES_CHRATR_ROTATE,
  RES_CHRATR_SCALEW,
  RES_CHRATR_SHADOWED,
  RES_CHRATR_TWO_LINES,
  RES_CHRATR_WORDLINEMODE,
  RES_MARGIN_FIRSTLINE,
  RES_MARGIN_RIGHT,
  RES_PARATR_BEGIN,
  RES_PARATR_END,
  RES_PARATR_FORBIDDEN_RULES,
  RES_PARATR_HYPHENZONE,
  RES_PARATR_LINESPACING,
  RES_PARATR_REGISTER,
  RES_PARATR_SCRIPTSPACE,
  RES_PARATR_VERTALIGN,
  RES_FRMATR_BEGIN,
  RES_FRMATR_END,
  RES_UL_SPACE,
} from "../../../inc/hintids";
import { SfxItemSet, type WhichRangesContainer } from "../../../../svl/source/items/itemset";
import { FindAttrs, ReplaceAttrs } from "../../core/crsr/findattr";
import { ReplaceImpl, ResolveSearchReplacement } from "../../core/crsr/findtxt";
import { FindFormat } from "../../core/crsr/findcoll";
import {
  getWriterMaterializedParagraphStyleDefinition,
  WRITER_AVAILABLE_PARAGRAPH_STYLE_POOL,
} from "../../../inc/poolfmt";
import { SwStyleNameMapper } from "../../core/doc/SwStyleNameMapper";
import type { SwTextFormatColl } from "../../core/doc/fmtcol";
import { SwCursor, type SwSearchNodeFilter } from "../../core/crsr/swcrsr";
import { PopMode } from "../../core/crsr/trvltbl";
import type { SwDoc } from "../../core/doc/doc";
import type { SwNode, SwStartNode } from "../../core/docnode/node";
import { setTextFormatCollAtShell } from "../../core/edit/edfcol";
import { SwStartNodeType } from "../../../inc/ndtyp";
import { RndStdIds } from "../../../../svx/inc/swframetypes";
import { SwFlyFrameFormat } from "../../core/layout/atrfrm";
import { IsProtectedContent, IsProtectedRange } from "../../core/crsr/trvltbl";
import { findParagraphStyle } from "../app/docstyle";
import type { SwWrtShell } from "../wrtsh/wrtsh1";
import type { SwPostItMgr } from "../docvw/PostItMgr";
import { SvxSetItem } from "../../../../svx/source/items/pageitem";
import { SID_SEARCH_SEARCHSET, SID_SEARCH_REPLACESET } from "../../../../svx/inc/svxids";
import { SwASCWriter } from "../../filter/ascii/wrtasc";

import type { WriterSearchItem, WriterSearchSlotItem } from "./search-dispatch";
export type {
  WriterExecuteSearchArguments,
  WriterSearchItem,
  WriterSearchSlotItem,
  WriterSimilarityOptions,
} from "./search-dispatch";

/** FID_SEARCH_SEARCHSET and FID_SEARCH_REPLACESET ranges with the pinned CJK and CTL options enabled. */
const WRITER_SEARCH_DIALOG_WHICH_RANGES: WhichRangesContainer = [
  [RES_CHRATR_CASEMAP, RES_CHRATR_CASEMAP],
  [RES_CHRATR_COLOR, RES_CHRATR_POSTURE],
  [RES_CHRATR_SHADOWED, RES_CHRATR_WORDLINEMODE],
  [RES_CHRATR_BLINK, RES_CHRATR_BLINK],
  [RES_CHRATR_BACKGROUND, RES_CHRATR_BACKGROUND],
  [RES_CHRATR_CJK_FONT, RES_CHRATR_CJK_WEIGHT],
  [RES_CHRATR_CTL_FONT, RES_CHRATR_CTL_WEIGHT],
  [RES_CHRATR_ROTATE, RES_CHRATR_ROTATE],
  [RES_CHRATR_EMPHASIS_MARK, RES_CHRATR_TWO_LINES],
  [RES_CHRATR_SCALEW, RES_CHRATR_RELIEF],
  [RES_CHRATR_OVERLINE, RES_CHRATR_OVERLINE],
  [RES_PARATR_LINESPACING, RES_PARATR_HYPHENZONE],
  [RES_PARATR_REGISTER, RES_PARATR_REGISTER],
  [RES_PARATR_SCRIPTSPACE, RES_PARATR_FORBIDDEN_RULES],
  [RES_PARATR_VERTALIGN, RES_PARATR_VERTALIGN],
  [RES_MARGIN_FIRSTLINE, RES_MARGIN_RIGHT],
  [RES_UL_SPACE, RES_UL_SPACE],
  [SID_ATTR_PARA_MODEL, SID_ATTR_PARA_KEEP],
];

/** SwView::FUNC_Search ranges for evaluating search and replacement criteria. */
const WRITER_SEARCH_ATTR_WHICH_RANGES: WhichRangesContainer = [
  [RES_CHRATR_BEGIN, RES_CHRATR_END - 1],
  [RES_PARATR_BEGIN, RES_PARATR_END - 1],
  [RES_FRMATR_BEGIN, RES_FRMATR_END - 1],
  [SID_ATTR_PARA_MODEL, SID_ATTR_PARA_KEEP],
];

/** Search label state returned by SwView search commands. */
export interface WriterSearchResult {
  readonly matches: number;
  readonly wrapped: boolean;
}

/** State published by SwView search commands to the open search controls and document view. */
export type WriterSearchFeedback =
  | {
      readonly kind: "result";
      readonly result: WriterSearchResult;
      readonly command: SvxSearchCmd;
      readonly backward: boolean;
    }
  | { readonly kind: "error"; readonly message: string };

/** Converts the browser's UTF-16 string to the model's counted value. @param value - Browser text. @returns Native string. */
function toOUString(value: string): OUString {
  const units = new Uint16Array(value.length);
  for (let index = 0; index < value.length; index++) units[index] = value.charCodeAt(index);
  return new OUString(units, units.length);
}

/** Resolves the actual native owner of a searchable text fly. @param section - Original fly section. @returns Paragraph or containing fly section of a represented anchor. */
function getSearchFlyAnchor(section: SwStartNode): SwNode | undefined {
  const fly = section.GetFlyFormat();
  if (!(fly instanceof SwFlyFrameFormat)) return undefined;
  const anchor = fly.GetAnchor();
  const target = anchor.GetAnchorNode();
  switch (anchor.GetAnchorId()) {
    case RndStdIds.FLY_AT_PARA:
    case RndStdIds.FLY_AT_CHAR:
      return GetLayoutFlyAnchor(anchor)?.node;
    case RndStdIds.FLY_AS_CHAR: {
      const text = target?.GetTextNode();
      const marker = text?.GetpSwpHints()?.GetTextAttrForCharAt(anchor.GetAnchorContentOffset());
      return marker?.GetAttr().GetFrameFormat() === fly
        ? GetLayoutFlyAnchor(anchor)?.node
        : undefined;
    }
    case RndStdIds.FLY_AT_FLY:
      return target?.FindFlyStartNode() === target ? (target ?? undefined) : undefined;
    default:
      return undefined;
  }
}

/** Admits body paragraphs, connected text frames, and active page stories. @param document - Current native model. @param pageStories - Visible page-story sections. @param hideParagraphs - Whether fields can hide text frames in this view. @returns Admission for the represented profile. */
function createSearchNodeFilter(
  document: SwDoc,
  pageStories: ReadonlySet<SwStartNode>,
  hideParagraphs: boolean,
): SwSearchNodeFilter {
  const fallback = hideParagraphs ? FindHiddenBodyFallback(document) : undefined;
  const bodyStart = document.nodes.GetEndOfContent().StartOfSectionNode();
  const visibility = new Map<SwStartNode, boolean>();
  return /** Follows native anchor ownership to a visible document story. @param node - Candidate paragraph. @returns Whether the layout represents it. */ (
    node,
  ) => {
    const visited = new Set<SwStartNode>();
    let visible = false;
    for (let owner: SwNode | undefined = node; owner;) {
      if (owner.IsInHiddenSection() || IsTableTextHiddenByRedlines(owner)) break;
      if (hideParagraphs) {
        const text = owner.GetTextNode();
        if (text) {
          const merged = GetRedlineMerge(text);
          if ((merged?.first ?? text) !== fallback && IsHiddenByParaField(text, merged)) break;
        }
      }
      if (owner.GetIndex() > bodyStart.GetIndex()) {
        visible = true;
        break;
      }
      const story =
        owner.FindStartNodeByType(SwStartNodeType.SwHeaderStartNode) ??
        owner.FindStartNodeByType(SwStartNodeType.SwFooterStartNode);
      if (story) {
        visible = pageStories.has(story);
        break;
      }
      const section = owner.FindFlyStartNode();
      if (!section || visited.has(section)) break;
      const known = visibility.get(section);
      if (known !== undefined) {
        visible = known;
        break;
      }
      visited.add(section);
      owner = getSearchFlyAnchor(section);
    }
    for (const section of visited) visibility.set(section, visible);
    return visible;
  };
}

/** Drops temporary cursor owners left by a non-selection search. @param cursor - Working search ring. @returns Nothing. */
function disposeSearchRing(cursor: SwCursor): void {
  while (cursor.GetNext() !== cursor) cursor.GetNext().Dispose();
}

/** Copies the live cursor and any selected ranges into the working search ring. @param cursor - Displayed text cursor. @param inSelection - Whether to search the selection ring. @returns Owned working cursor. */
function createSearchCursor(cursor: SwCursor, inSelection: boolean): SwCursor {
  const search = new SwCursor(cursor.GetPoint(), cursor.HasMark() ? cursor.GetMark() : undefined);
  if (inSelection) {
    for (let range = cursor.GetNext(); range !== cursor; range = range.GetNext())
      new SwCursor(range.GetPoint(), range.HasMark() ? range.GetMark() : undefined, search);
  }
  return search;
}

/** Holds the search item and executes the represented SwView::ExecSearch branches. */
export class SwViewSearch {
  private item: WriterSearchItem = {
    search: "",
    replacement: "",
    matchCase: false,
    matchDiacritics: true,
    matchKashida: false,
    matchCharacterWidth: false,
    useAsianOptions: false,
    japaneseFlags: 0,
    wholeWords: false,
    regularExpression: false,
    similaritySearch: false,
    styleSearch: false,
    searchStyle: "",
    replaceStyle: "",
    similarity: { changedChars: 2, insertedChars: 2, deletedChars: 2, relaxed: true },
    selection: false,
  };
  private pageStories: ReadonlySet<SwStartNode> = new Set();
  private feedback: WriterSearchFeedback | undefined;
  private readonly feedbackListeners = new Set<() => void>();
  private readonly navigatorListeners = new Set<(findAll: boolean) => void>();
  private lastCommand: SvxSearchCmd | undefined;
  private searchInOther = false;
  private searchDialogJustOpened = false;
  private lastRequest:
    { item: WriterSearchItem; command: SvxSearchCmd; backward: boolean } | undefined;

  /** Connects search to the writing shell and user search properties. @param shell - Persistent writing shell. @param configuration - User search configuration. @param createRegex - Platform regex compiler. @param postItMgr - Active view comment manager. @returns Search owner. */
  public constructor(
    private readonly shell: SwWrtShell,
    public readonly configuration?: SearchOptionsConfiguration,
    private readonly createRegex?: RegexMatcherFactory,
    private readonly postItMgr?: SwPostItMgr,
  ) {
    const options = new SvtSearchOptions(configuration);
    this.item = {
      ...this.item,
      matchCase: options.GetFlag("IsMatchCase"),
      matchDiacritics: !options.GetFlag("IsIgnoreDiacritics_CTL"),
      matchKashida: !options.GetFlag("IsIgnoreKashida_CTL"),
      matchCharacterWidth: !options.GetFlag("Japanese/IsMatchFullHalfWidthForms"),
      useAsianOptions: options.GetFlag("IsUseAsianOptions"),
      japaneseFlags: options.GetJapaneseTransliterationFlags() & ~TransliterationFlags.IGNORE_WIDTH,
      wholeWords: options.GetFlag("IsWholeWordsOnly"),
      regularExpression: options.GetFlag("IsUseRegularExpression"),
      similaritySearch: options.GetFlag("IsSimilaritySearch"),
      styleSearch: options.GetFlag("IsSearchForStyles"),
      searchInNotes: options.GetFlag("IsNotes"),
    };
  }

  /** Registers the current device layout's page-story model owners. @param sections - Visible story roots. @returns Registration cleanup. */
  public RegisterPageStories(sections: ReadonlySet<SwStartNode>): () => void {
    this.pageStories = sections;
    return /** Releases the active device registration. @returns Nothing. */ () => {
      if (this.pageStories === sections) this.pageStories = new Set();
    };
  }

  /** Returns the current search item for the Find toolbar and dialog. @returns Current settings. */
  public GetSearchItem(): WriterSearchItem {
    return this.item;
  }

  /** Reads the latest stable search feedback snapshot. @returns Search feedback or an empty label. */
  public readonly GetFeedback =
    /** Borrows the completed search result. @returns Current feedback. */ () => this.feedback;

  /** Observes shared search feedback. @param listener - View callback. @returns Unsubscribe callback. */
  public readonly SubscribeFeedback =
    /** Registers one view observer. @param listener - View callback. @returns Unsubscribe callback. */ (
      listener: () => void,
    ): (() => void) => {
      this.feedbackListeners.add(listener);
      return /** Removes this observer. @returns Nothing. */ () => {
        this.feedbackListeners.delete(listener);
      };
    };

  /** Observes the native tracking and selected-outlines hints after Find. @param listener - Navigator callback. @returns Unsubscribe callback. */
  public SubscribeNavigator(listener: (findAll: boolean) => void): () => void {
    this.navigatorListeners.add(listener);
    return /** Releases the Navigator callback. @returns Nothing. */ () => {
      this.navigatorListeners.delete(listener);
    };
  }

  /** Clears the shared search label when the query changes. @returns Nothing. */
  public ClearFeedback(): void {
    this.PublishFeedback(undefined);
  }

  /** Updates feedback after the native cursor has been committed. @param feedback - State to publish. @returns Nothing. */
  private PublishFeedback(feedback: WriterSearchFeedback | undefined): void {
    if (this.feedback === feedback) return;
    this.feedback = feedback;
    for (const listener of this.feedbackListeners) listener();
  }

  /** Supplies the used search collections and all paragraph style choices for replacement. @returns Native style lists for the dialog. */
  public GetParagraphStyles(): {
    search: readonly { id: string; name: string }[];
    replace: readonly { id: string; name: string }[];
  } {
    const doc = this.shell.GetDoc();
    const all = new Map<string, string>();
    const used: { id: string; name: string }[] = [];
    for (const definition of WRITER_AVAILABLE_PARAGRAPH_STYLE_POOL)
      all.set(definition.id, SwStyleNameMapper.GetUIName(definition.poolId, definition.name));
    for (const style of doc.GetTextFormatColls()) {
      const name = style.GetName();
      const isUsed = doc.IsUsed(style);
      // AppendStyleList admits favourite built-ins independently of visibility.
      if (style.IsHidden() && !isUsed && !(all.has(style.id) && style.IsFavourite()))
        all.delete(style.id);
      else all.set(style.id, name);
      if (isUsed) used.push({ id: style.id, name });
    }
    const replace = Array.from(
      all,
      /** Detaches the available native style identity and name. @param entry - Style entry. @returns Dialog entry. */ ([
        id,
        name,
      ]) => ({ id, name }),
    );
    return { search: used, replace };
  }

  /** Resolves a search template as native GetParaStyle with GETSTYLE_CREATESOME. @param name - Browser identity or Writer UI name. @returns Document-owned paragraph collection. */
  private GetParaStyle(name: string): SwTextFormatColl | undefined {
    const document = this.shell.GetDoc();
    const owned = document.FindTextFormatColl(name);
    if (owned !== undefined) return owned;
    const id =
      findParagraphStyle(document, name) ?? getWriterMaterializedParagraphStyleDefinition(name)?.id;
    return id === undefined ? undefined : document.GetTextFormatColl(id);
  }

  /** Reflects native text and table selection availability for the search dialog. @returns Whether a document selection exists. */
  public HasSelection(): boolean {
    const cursor = this.shell.GetCursor_();
    return (
      this.shell.HasBoxSelection() ||
      (cursor.HasMark() && cursor.Start().compare(cursor.End()) !== 0)
    );
  }

  /** Reports the native SID_SEARCH_OPTIONS mask for the attached Writer view. @returns Available search options. */
  public GetSearchOptions(): SearchOptionFlags {
    return this.CanReplace()
      ? SearchOptionFlags.ALL
      : SearchOptionFlags.ALL & ~(SearchOptionFlags.REPLACE | SearchOptionFlags.REPLACE_ALL);
  }

  /** Shares the read-only decision with the search dispatcher. @returns Whether replacing is allowed. */
  private CanReplace(): boolean {
    return !this.shell.GetViewOptions().IsReadonly();
  }

  /** Returns and consumes one saved native attribute list. @param replace - Whether this is the replacement list. @returns Owned SvxSetItem with the dialog ranges. */
  public TakeSearchAttributeSet(replace: boolean): SvxSetItem {
    const key = replace ? "replaceAttributes" : "searchAttributes";
    const set = new SfxItemSet(
      this.shell.GetDoc().GetAttrPool(),
      WRITER_SEARCH_DIALOG_WHICH_RANGES,
    );
    try {
      this.item[key]?.Get(set);
      this.item = { ...this.item, [key]: undefined };
      return new SvxSetItem(replace ? SID_SEARCH_REPLACESET : SID_SEARCH_SEARCHSET, set);
    } finally {
      set.Dispose();
    }
  }

  /** Marks the next SID_SEARCH_ITEM state query as initialization of the new dialog. @returns Nothing. */
  public SearchOn(): void {
    this.searchDialogJustOpened = true;
  }

  /** Returns SID_SEARCH_ITEM state and seeds the newly opened dialog from the selection. @returns Current search properties. */
  public StateSearch(): WriterSearchSlotItem {
    if (this.searchDialogJustOpened) {
      this.searchDialogJustOpened = false;
      const cursor = this.shell.GetCursor();
      const text =
        cursor.IsMultiSelection() || this.shell.IsTableMode() ? "" : this.shell.GetSelText();
      const hasSelection = this.HasSelection();
      const selection = text.length === 0 && hasSelection;
      const options = new SvtSearchOptions(this.configuration);
      this.item = {
        ...this.item,
        search: text || this.item.search,
        selection,
        ...(this.configuration === undefined
          ? {}
          : {
              matchDiacritics: !options.GetFlag("IsIgnoreDiacritics_CTL"),
              matchKashida: !options.GetFlag("IsIgnoreKashida_CTL"),
            }),
      };
      if (this.lastRequest !== undefined && hasSelection)
        this.lastRequest = {
          ...this.lastRequest,
          item: {
            ...this.lastRequest.item,
            search: text || this.lastRequest.item.search,
            selection,
          },
        };
    }
    return {
      ...this.item,
      similarity: { ...this.item.similarity },
      command: this.lastRequest?.command ?? SvxSearchCmd.FIND,
      backward:
        this.lastRequest?.backward ??
        new SvtSearchOptions(this.configuration).GetFlag("IsBackwards"),
    };
  }

  /** Reads the Find Bar's selection text for its single-line entry. @returns Browser search text. */
  public GetFindBarSeed(): string {
    return this.GetFindBarSelection(this.shell.GetCursor())
      .replaceAll("\r", "")
      .replaceAll("\n", "");
  }

  /** Reads the represented UNO view-cursor text using the native selection writer. @param cursor - Native editing ring. @returns Text to seed the Find Bar. */
  private GetFindBarSelection(cursor: SwCursor): string {
    if (!cursor.HasMark() || this.shell.IsTableMode() || this.shell.GetSelectedFlyFrame())
      return "";
    const writer = new SwASCWriter();
    writer.m_bASCII_NoLastLineEnd = true;
    writer.m_bExportParagraphNumbering = false;
    writer.m_bHideDeleteRedlines = this.shell.GetLayout().IsHideRedlines();
    let text = "";
    for (const range of cursor.GetRingContainer()) {
      if (range.HasMark() && range.Start().compare(range.End()) !== 0) text += writer.Write(range);
    }
    return text;
  }

  /** Stores the dialog item and commits the properties saved by the source dialog. @param properties - Dispatched search item. @param closing - Whether the dialog is closing. @returns Nothing. */
  public SetSearchProperties(properties: WriterSearchSlotItem, closing = false): void {
    const { command, backward, ...item } = properties;
    this.item = { ...item, similarity: { ...item.similarity } };
    this.lastRequest = { item: this.item, command, backward };
    const options = new SvtSearchOptions(this.configuration);
    options.SetFlag("IsIgnoreDiacritics_CTL", !item.matchDiacritics);
    options.SetFlag("IsIgnoreKashida_CTL", !item.matchKashida);
    if (closing) {
      options.SetFlag("IsWholeWordsOnly", item.wholeWords);
      options.SetFlag("IsBackwards", backward);
      options.SetFlag("IsSearchForStyles", item.styleSearch);
      options.SetFlag("IsUseRegularExpression", item.regularExpression);
      options.SetFlag("IsSimilaritySearch", item.similaritySearch);
      options.SetFlag("IsUseAsianOptions", item.useAsianOptions);
      options.SetFlag("IsNotes", item.searchInNotes ?? false);
    }
    options.Commit();
  }

  /** Repeats the source command with its last dispatched search item. @param backwards - Temporary Navigator direction, when supplied. @returns Whether a match was found. */
  public RepeatSearch(backwards?: boolean): boolean {
    const request = this.lastRequest;
    if (request === undefined) return false;
    if (backwards === undefined)
      return this.DispatchSearch(request.item, request.command, request.backward).matches > 0;
    const cursor = this.shell.getShellCursor();
    const order = cursor.GetPoint().compare(cursor.GetMark());
    if (order !== 0 && order < 0 !== backwards) cursor.Exchange();
    try {
      return this.DispatchSearch(request.item, request.command, backwards).matches > 0;
    } finally {
      this.lastRequest = request;
    }
  }

  /** Prepares the Find Bar request with its own transliteration flags. @param query - Toolbar text and toggles. @returns Native search item. */
  public CreateFindBarSearchItem(
    query: Readonly<{
      search: string;
      matchCase: boolean;
      matchDiacritics: boolean;
    }>,
  ): WriterSearchItem {
    const item = {
      ...this.item,
      search: query.search,
      matchCase: query.matchCase,
      matchCharacterWidth: true,
      wholeWords: false,
      regularExpression: false,
      similaritySearch: false,
      styleSearch: false,
      searchInNotes: false,
      selection: false,
    };
    this.item = item;
    return {
      ...item,
      matchDiacritics: query.matchDiacritics,
      matchKashida: false,
      useAsianOptions: false,
    };
  }

  /** Runs the represented Find, Find All, Replace and Replace All commands. @param item - Options dispatched by the active surface. @param command - Search operation. @param backward - Direction. @param quiet - Whether to suppress miss and bulk count messages. @returns Search feedback. */
  public ExecSearch(
    item: WriterSearchItem,
    command: SvxSearchCmd,
    backward = false,
    quiet = false,
  ): WriterSearchResult {
    return this.DispatchSearch(item, command, backward, quiet);
  }

  /** Executes both a fresh and a repeated request and updates the view feedback. @param item - Dispatched options. @param command - Search operation. @param backward - Direction. @param quiet - Whether to suppress miss and bulk count messages. @returns Native result. */
  private DispatchSearch(
    item: WriterSearchItem,
    command: SvxSearchCmd,
    backward: boolean,
    quiet = false,
  ): WriterSearchResult {
    if (
      (command === SvxSearchCmd.REPLACE || command === SvxSearchCmd.REPLACE_ALL) &&
      !this.CanReplace()
    )
      return { matches: 0, wrapped: false };
    this.lastRequest = { item, command, backward };
    let result: WriterSearchResult;
    try {
      result = this.Search(item, command, backward);
    } catch (error) {
      this.PublishFeedback({
        kind: "error",
        message: error instanceof Error ? error.message : String(error),
      });
      throw error;
    }
    if (command === SvxSearchCmd.FIND || command === SvxSearchCmd.FIND_ALL)
      for (const listener of this.navigatorListeners) listener(command === SvxSearchCmd.FIND_ALL);
    if (
      quiet &&
      (result.matches === 0 ||
        command === SvxSearchCmd.FIND_ALL ||
        command === SvxSearchCmd.REPLACE_ALL)
    )
      this.ClearFeedback();
    else this.PublishFeedback({ kind: "result", result, command, backward });
    return result;
  }

  /** Validates the selected ranges and replaces the first matching span. @param cursor - Displayed selection ring. @param options - Active search options. @param replacement - New text. @param end - Directional search endpoint. @param acceptsNode - Represented layout admission. @returns Nothing. */
  private ReplaceSelection(
    cursor: SwCursor,
    options: SearchOptions2,
    replacement: string,
    end: SwDocPositions,
    acceptsNode: SwSearchNodeFilter,
  ): void {
    if (!cursor.HasMark()) return;
    const match = createSearchCursor(cursor, true);
    const scopedOptions = new SearchOptions2(options);
    scopedOptions.searchFlag |= REG_NOT_BEGINOFLINE | REG_NOT_ENDOFLINE;
    try {
      if (
        match.Find_Text(
          scopedOptions,
          false,
          SwDocPositions.Curr,
          end,
          [false],
          FindRanges.InSel,
          false,
          this.shell.GetLayout(),
          acceptsNode,
          this.createRegex,
        ) > 0
      ) {
        const document = this.shell.GetDoc();
        if (!IsProtectedRange(match)) {
          const undo = document.GetUndoManager(),
            record = undo.DoesUndo();
          if (record) undo.StartUndo("Replace");
          try {
            ReplaceImpl(
              match,
              replacement,
              options.AlgorithmType2 === REGEXP,
              this.shell.GetLayout(),
            );
          } finally {
            if (record) undo.EndUndo();
          }
        }
        this.shell.SetPaM(match.GetPoint(), match.GetMark());
      }
    } finally {
      disposeSearchRing(match);
      match.Dispose();
    }
  }

  /** Runs the current-area and wrap passes of the native view search. @param cursor - Working cursor. @param first - Directional beginning of the document. @param item - Native selection scope and optional layout origin. @param find - Model search strategy. @returns Match count and wrap state. */
  private SearchAndWrap(
    cursor: SwCursor,
    first: SwDocPositions,
    item: WriterSearchItem,
    find: (from: SwDocPositions, ranges: FindRanges) => number,
  ): WriterSearchResult {
    const { selection: inSelection, startPoint } = item;
    const saved = this.shell.getShellCursor();
    const origin = saved.GetPoint();
    const boundary = origin.clone();
    const forward = first === SwDocPositions.Start;
    try {
      cursor.FillFindPos(first, boundary);
      const dontWrap = cursor.GetPoint().compare(boundary) === 0;
      if (this.lastCommand === SvxSearchCmd.FIND_ALL) {
        disposeSearchRing(cursor);
        cursor.DeleteMark();
        // GoStart/GoEnd fall through to the table boundary when the point
        // already sits at the requested edge of the current cell.
        if (!cursor.MoveSection(forward)) cursor.MoveTable(forward);
      }
      cursor.Normalize(!forward);
      if (
        startPoint !== undefined &&
        (this.lastCommand === SvxSearchCmd.FIND_ALL || !this.HasSelection())
      ) {
        const start = this.shell.GetView().GetEditWin().ResolveDocumentPoint(startPoint);
        if (start !== undefined) {
          cursor.GetPoint().Assign(start.GetNode(), start.GetContentIndex());
          start.Dispose();
        }
      }
      if (!inSelection) cursor.DeleteMark();

      const startedInOther = this.searchInOther;
      let matches = find(
        SwDocPositions.Curr,
        inSelection ? FindRanges.InSel : startedInOther ? FindRanges.InOther : FindRanges.InBody,
      );
      if (matches > 0) return { matches, wrapped: false };
      if (!inSelection && !startedInOther) {
        this.searchInOther = true;
        matches = find(SwDocPositions.Curr, FindRanges.InOther);
        if (matches > 0) return { matches, wrapped: false };
        this.searchInOther = false;
      } else this.searchInOther = !startedInOther;
      if (dontWrap) return { matches: 0, wrapped: false };

      cursor.Assign(origin, inSelection && saved.HasMark() ? saved.GetMark() : undefined);
      if (startedInOther) {
        cursor.DeleteMark();
        cursor.SttEndDoc(forward);
      }
      matches = find(first, inSelection ? FindRanges.InSel : FindRanges.InBody);
      if (!inSelection && matches === 0) {
        matches = find(first, FindRanges.InOther);
        this.searchInOther = matches > 0;
      }
      return { matches, wrapped: matches > 0 };
    } finally {
      boundary.Dispose();
    }
  }

  /** Copies native options or builds them from the represented dialog controls. @param item - Search item. @returns Independent options for this execution. */
  private CreateSearchOptions(item: WriterSearchItem): SearchOptions2 {
    const options =
      item.searchOptions === undefined
        ? new SearchOptions2()
        : new SearchOptions2(item.searchOptions);
    options.searchString.assign(toOUString(item.search));
    if (item.searchOptions !== undefined) return options;
    options.AlgorithmType2 = item.regularExpression ? REGEXP : ABSOLUTE;
    options.searchFlag =
      (item.wholeWords ? NORM_WORD_ONLY : 0) |
      (item.selection ? REG_NOT_BEGINOFLINE | REG_NOT_ENDOFLINE : 0);
    if (!item.regularExpression && item.similaritySearch) {
      options.AlgorithmType2 = APPROXIMATE;
      options.changedChars = item.similarity.changedChars;
      options.insertedChars = item.similarity.insertedChars;
      options.deletedChars = item.similarity.deletedChars;
      if (item.similarity.relaxed) options.searchFlag |= LEV_RELAXED;
    }
    options.transliterateFlags =
      (item.matchCase ? 0 : TransliterationFlags.IGNORE_CASE) |
      (item.matchDiacritics ? 0 : TransliterationFlags.IGNORE_DIACRITICS_CTL) |
      (item.matchKashida ? 0 : TransliterationFlags.IGNORE_KASHIDA_CTL) |
      (item.matchCharacterWidth ? 0 : TransliterationFlags.IGNORE_WIDTH) |
      (item.useAsianOptions ? item.japaneseFlags : 0);
    return options;
  }

  /** Searches the model with the request's original options. @param item - Dispatched search item. @param command - Requested operation. @param backward - Direction. @returns Search feedback. */
  private Search(
    item: WriterSearchItem,
    command: SvxSearchCmd,
    backward: boolean,
  ): WriterSearchResult {
    const searchesAttributes = Boolean(item.searchAttributes?.GetEntries().length);
    const replacing = command === SvxSearchCmd.REPLACE || command === SvxSearchCmd.REPLACE_ALL;
    const replacesAttributes = replacing && Boolean(item.replaceAttributes?.GetEntries().length);
    const attributeMode = searchesAttributes || replacesAttributes;
    if (!attributeMode && (item.styleSearch ? !item.searchStyle : item.search.length === 0))
      return { matches: 0, wrapped: false };
    const searchNotes = item.searchInNotes === true && !attributeMode && !item.styleSearch;
    const replaceActiveNote =
      command === SvxSearchCmd.REPLACE && !item.styleSearch && this.postItMgr?.GetActiveField();
    if (!searchNotes && !replaceActiveNote) this.postItMgr?.ClearActiveField();
    const inSelection = item.selection;
    if (inSelection && !this.HasSelection()) return { matches: 0, wrapped: false };
    const options = this.CreateSearchOptions(item);
    options.Locale = GetSettings().GetLanguageTag().getLocale();
    // Native FUNC_Search supplies replacement text only for Replace All.
    if (command === SvxSearchCmd.REPLACE_ALL)
      options.replaceString.assign(toOUString(item.replacement));
    else options.replaceString.clear();
    const cursor = this.shell.GetCursor();
    const first = backward ? SwDocPositions.End : SwDocPositions.Start;
    const last = backward ? SwDocPositions.Start : SwDocPositions.End;
    const document = this.shell.GetDoc(),
      layout = this.shell.GetLayout();
    const style =
      item.styleSearch && !attributeMode
        ? (this.GetParaStyle(item.searchStyle) ?? document.GetDfltTextFormatColl())
        : undefined;
    const viewOptions = this.shell.GetViewOptions();
    const acceptsNode = createSearchNodeFilter(
      document,
      this.pageStories,
      !viewOptions.IsShowHiddenPara() && !viewOptions.IsFieldName(),
    );
    const replaceAll = command === SvxSearchCmd.REPLACE_ALL;
    const searchSet = new SfxItemSet(document.GetAttrPool(), WRITER_SEARCH_ATTR_WHICH_RANGES);
    const replaceSet = new SfxItemSet(document.GetAttrPool(), WRITER_SEARCH_ATTR_WHICH_RANGES);
    try {
      item.searchAttributes?.Get(searchSet);
      if (replacing) item.replaceAttributes?.Get(replaceSet);
      const textOptions = item.search.length === 0 ? undefined : options;
      return this.shell.RunNotificationTransaction(
        /** Releases the new cursor and editing notifications together. @returns Search feedback. */ () => {
          const result = document.RunModelTransaction(
            /** Publishes edits only after restoring the view cursor. @returns Search feedback. */ () => {
              if (replaceActiveNote) {
                const noteOptions = new SearchOptions2(options);
                const template = toOUString(item.replacement);
                try {
                  noteOptions.replaceString.assign(template);
                  this.postItMgr?.Replace(noteOptions, backward);
                } finally {
                  template.dispose();
                  noteOptions.replaceString.clear();
                }
                if (!searchNotes) this.postItMgr?.ClearActiveField();
              }
              if (command === SvxSearchCmd.REPLACE) {
                if (backward) this.shell.Push();
                try {
                  const regex = options.AlgorithmType2 === REGEXP;
                  let replacement = item.replacement;
                  if (regex && style === undefined && cursor.HasMark()) {
                    const source = new SearchOptions2(options);
                    const template = toOUString(replacement);
                    try {
                      source.replaceString.assign(template);
                      replacement = ResolveSearchReplacement(
                        source,
                        cursor,
                        new TextSearch(source, this.createRegex),
                        layout,
                      );
                    } finally {
                      template.dispose();
                      source.replaceString.clear();
                    }
                  }
                  if (attributeMode && cursor.HasMark()) {
                    const match = createSearchCursor(cursor, true);
                    try {
                      if (
                        FindAttrs(
                          match,
                          searchSet,
                          item.styleSearch,
                          SwDocPositions.Curr,
                          last,
                          FindRanges.InSel,
                          textOptions,
                          acceptsNode,
                          undefined,
                          this.createRegex,
                          layout,
                        ) > 0 &&
                        !IsProtectedRange(match)
                      ) {
                        const undo = document.GetUndoManager();
                        const record = undo.DoesUndo();
                        if (record) undo.StartUndo("Replace");
                        try {
                          const text = replacement || (replaceSet.Count() === 0 ? "" : undefined);
                          ReplaceAttrs(match, text, replaceSet, regex, layout);
                        } finally {
                          if (record) undo.EndUndo();
                        }
                        this.shell.SetPaM(match.GetPoint(), match.GetMark());
                      }
                    } finally {
                      disposeSearchRing(match);
                      match.Dispose();
                    }
                  } else if (style === undefined)
                    this.ReplaceSelection(cursor, options, replacement, last, acceptsNode);
                  else {
                    const replacement = this.GetParaStyle(item.replaceStyle);
                    setTextFormatCollAtShell(
                      this.shell,
                      replacement ?? document.GetDfltTextFormatColl(),
                      false,
                      /** Applies native range protection before style replacement. @param range - Shell selection. @returns Whether the range admits editing. */
                      (range) => !IsProtectedRange(range),
                    );
                  }
                } finally {
                  if (backward) this.shell.Pop(PopMode.DeleteStack);
                }
                if (backward) this.shell.GetCursor_().Exchange();
              }

              const fromTableCaret = !inSelection && this.shell.HasBoxSelection();
              const search = fromTableCaret
                ? new SwCursor(this.shell.getShellCursor().GetPoint())
                : createSearchCursor(cursor, inSelection);
              if (replaceAll) this.shell.Push();
              let transferred = false;
              try {
                // Keep the table cursor alive so Pop can regenerate its box selections.
                if (replaceAll && !inSelection && !fromTableCaret) this.shell.ClearMark();
                const all =
                  command === SvxSearchCmd.FIND_ALL || command === SvxSearchCmd.REPLACE_ALL;
                if (all) this.searchInOther = false;
                if (all) search.Normalize(backward);
                const replacement =
                  style !== undefined && replaceAll
                    ? this.GetParaStyle(item.replaceStyle)
                    : undefined;
                const replacesMatches =
                  replaceAll && (style === undefined || replacement !== undefined);
                const acceptsResult: SwSearchNodeFilter = replacesMatches
                  ? /** Skips protected results when the model strategy can edit them. @param node - Candidate. @returns Whether the candidate is editable and visible. */ (
                      node,
                    ) => acceptsNode(node) && !IsProtectedContent(node)
                  : acceptsNode;
                const find =
                  /** Dispatches to the native model strategy in the given area. @param from - Start boundary. @param ranges - Search scope. @returns Match count. */ (
                    from: SwDocPositions,
                    ranges: FindRanges,
                  ): number => {
                    const matches = attributeMode
                      ? FindAttrs(
                          search,
                          searchSet,
                          item.styleSearch,
                          from,
                          last,
                          ranges,
                          textOptions,
                          acceptsResult,
                          replaceAll ? replaceSet : undefined,
                          this.createRegex,
                          layout,
                        )
                      : style === undefined
                        ? search.Find_Text(
                            options,
                            searchNotes,
                            from,
                            last,
                            [false],
                            ranges,
                            replaceAll,
                            layout,
                            acceptsResult,
                            this.createRegex,
                            this.postItMgr,
                          )
                        : FindFormat(
                            search,
                            style,
                            replacement,
                            from,
                            last,
                            ranges,
                            this.shell.CaptureCursorState(),
                            acceptsResult,
                            layout,
                          );
                    // Native InOther keeps its saved point in the working ring (WRITER-024).
                    // The view publishes only the match for this single-result pass.
                    if (ranges === FindRanges.InOther) disposeSearchRing(search);
                    return matches;
                  };
                const result = all
                  ? {
                      matches: find(
                        first,
                        (inSelection ? FindRanges.InSel : FindRanges.InBody) | FindRanges.InSelAll,
                      ),
                      wrapped: false,
                    }
                  : this.SearchAndWrap(search, first, item, find);
                const { matches } = result;
                if (replaceAll) {
                  if (matches > 0 && !this.shell.IsTableMode()) disposeSearchRing(cursor);
                } else if (matches > 0 || (!all && inSelection)) {
                  this.shell.ClearMark();
                  this.shell.SetPaM(
                    search.GetPoint(),
                    search.HasMark() ? search.GetMark() : undefined,
                  );
                  search.GetRingContainer().merge(this.shell.GetCursor_().GetRingContainer());
                  transferred = true;
                } else if (!inSelection) {
                  this.shell.ClearMark();
                  if (!all) this.shell.SetCursor(search.GetPoint());
                }
                if (!replaceAll || matches > 0) this.lastCommand = command;
                return result;
              } finally {
                if (!transferred) disposeSearchRing(search);
                search.Dispose();
                if (replaceAll) this.shell.Pop(PopMode.DeleteCurrent);
              }
            },
          );
          this.shell.NotifySelectionChanged();
          return result;
        },
      );
    } finally {
      searchSet.Dispose();
      replaceSet.Dispose();
    }
  }
}
