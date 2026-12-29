/** @fileoverview Projects the live Writer graph to immutable browser presentation values. */
import type { SwPageDescriptorLayout } from "../../source/core/layout/newfrm";
import { projectWriterParagraphBorders } from "./writer-paragraph-border-projection";
import { GetParagraphSectionLayout } from "../../source/core/docnode/ndsect-update";
import { GetParagraphFrameDirection } from "../../source/core/doc/doclay";
import { projectWriterFontPaint, type WriterFontPaint } from "../../source/core/txtnode/txatbase";
import { formatPageBodyGeometry } from "../../source/core/layout/pagedesc";
import { SwStyleNameMapper } from "../../source/core/doc/SwStyleNameMapper";
import { IsPoolUserFormat } from "../../inc/poolfmt";
import {
  writerColorValue,
  writerTextColorValue,
  writerHighlightColorValue,
  writerParagraphBackgroundColor,
} from "../../source/core/attr/swatrset";
import { browserBorderLine } from "../../../svx/browser/dialog/border-line";
import { SvxBoxItem, SvxBoxItemLine } from "../../../editeng/source/items/frmitems";
import { SvxColorItem } from "../../../editeng/inc/colritem";
import { SvxCaseMapItem } from "../../../editeng/inc/cmapitem";
import type { SvxAdjustItem } from "../../../editeng/inc/adjustitem";
import { SvxFrameDirection as FrameDirection } from "../../../editeng/inc/frmdir";
import { SvxAdjust, SvxCaseMap } from "../../../editeng/inc/svxenum";
import { SvxEmphasisMarkItem } from "../../../editeng/inc/emphasismarkitem";
import { FontEmphasisMark } from "../../../tools/inc/fontenum";
import { SvxEscapementItem } from "../../../editeng/inc/escapementitem";
import { SvxCharRotateItem } from "../../../editeng/inc/charrotateitem";
import { SvxCharScaleWidthItem } from "../../../editeng/inc/charscaleitem";
import type { SvxHyphenZoneItem } from "../../../editeng/source/items/paraitem";
import { LanguageTag } from "../../../i18nlangtag/inc/languagetag";
import { text as unicodeText } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { SvxAutoKernItem } from "../../../editeng/inc/autokernitem";
import { SvxKerningItem } from "../../../editeng/inc/kernitem";
import { SvxCrossedOutItem } from "../../../editeng/inc/crossedoutitem";
import { SvxWordLineModeItem } from "../../../editeng/inc/wrlmitem";
import {
  RES_CHRATR_AUTOKERN,
  RES_CHRATR_BOX,
  RES_CHRATR_ESCAPEMENT,
  RES_CHRATR_KERNING,
  RES_CHRATR_ROTATE,
  RES_CHRATR_NOHYPHEN,
  RES_CHRATR_OPTICAL_SIZING,
  RES_PARATR_HYPHENZONE,
  RES_PARATR_ADJUST,
  RES_CHRATR_SCALEW,
  RES_CHRATR_CASEMAP,
  RES_CHRATR_CROSSEDOUT,
  RES_CHRATR_WORDLINEMODE,
  RES_CHRATR_BACKGROUND,
  RES_CHRATR_OVERLINE,
  RES_CHRATR_EMPHASIS_MARK,
  RES_CHRATR_UNDERLINE,
  RES_TXTATR_FIELD,
  RES_TXTATR_INETFMT,
  RES_CHRATR_COLOR,
  RES_CHRATR_FONT,
  RES_CHRATR_FONTSIZE,
  RES_CHRATR_HIGHLIGHT,
  RES_CHRATR_POSTURE,
  RES_CHRATR_WEIGHT,
  RES_MARGIN_FIRSTLINE,
  RES_MARGIN_RIGHT,
  RES_PARATR_LINESPACING,
  RES_PARATR_TABSTOP,
  RES_KEEP,
  RES_UL_SPACE,
} from "../../inc/hintids";
import type { RulerUnitData } from "../../../svtools/source/control/ruler";
import type { FieldUnit } from "../../../tools/inc/fldunit";
import { projectWriterLineSpacing } from "../../source/core/text/itrform2";

import { WriterNativeFormatObserver } from "./writer-native-format-observer";
import {
  populateStyleToolbox,
  type StyleToolboxEntry,
} from "../../../svx/browser/tbxctrls/style-toolbox-control";
import { getWriterParagraphStyleCommandId } from "../../uiconfig/swriter/menubar/menubar-commands";
import { getWriterNumFormatBullet } from "../../source/core/doc/number";
import {
  resolveSwListTextLeftMargin,
  resolveSwListFirstLineIndent,
} from "../../source/core/txtnode/ndtxt-list-indent";
import type { SwDoc } from "../../source/core/doc/doc";
import type { SwLineNumberInfoValue } from "../../inc/lineinfo";
import type { SfxObjectShellState } from "../../../sfx2/source/doc/objsh";
import type { SfxMediumOperationStatus } from "../../../sfx2/source/doc/docfile";
import type { WriterFieldPortion } from "../editor/writer-page-field-context";
import type { WriterCursorSelection } from "../editor/writer-selection-types";
import type { WriterParagraphAlignment } from "../../source/core/txtnode/ndtxt";
import { SwTextNode } from "../../source/core/txtnode/ndtxt";
import { SwAttrIter } from "../../source/core/text/itratr";
import { GetTextAttrMode } from "../../inc/swtypes";
import { SwFormatINetFormat } from "../../source/core/txtnode/fmtatr2";
import {
  FontLineStyle,
  SvxOverlineItem,
  SvxUnderlineItem,
  type SvxTextLineItem,
} from "../../../editeng/source/items/textitem";
import { projectWriterParagraphList, type WriterParagraphList } from "../../source/core/doc/list";
import type { WriterParagraphStyle } from "../../source/core/doc/fmtcol";
import type { SwPaM } from "../../source/core/crsr/pam";
import { GetAllMergedBoxes } from "../../source/core/table/swnewtable";
import { SwTableCursor } from "../../source/core/crsr/swcrsr";
import type { SwView } from "../../source/uibase/uiview/view";
import { SvxTabStopItem, SvxTabAdjust } from "../../../editeng/inc/tstpitem";
import { SvxLineSpacingItem } from "../../../editeng/inc/lspcitem";
import {
  SvxFirstLineIndentItem,
  SvxRightMarginItem,
  SvxULSpaceItem,
} from "../../../editeng/source/items/frmitems";
import {
  SvxFontHeightItem,
  SvxFontItem,
  SvxPostureItem,
  SvxWeightItem,
} from "../../../editeng/source/items/textitem";
import { SvxBrushItem } from "../../../editeng/source/items/frmitems.brush";
import { SfxBoolItem } from "../../../svl/source/items/cenumitm";
import { WRITER_AVAILABLE_PARAGRAPH_STYLE_POOL } from "../../inc/poolfmt";
import type { WriterPageDescriptorValue } from "../../source/core/layout/pagedesc";
import { projectWriterParagraphLineLayout } from "../../source/core/text/itrform2";
import { GetRedlineMerges } from "../../source/core/text/redlnitr";
import {
  projectRedlineParagraphs,
  projectShownRedlines,
  projectWriterSelection,
} from "./writer-redline-projection";
import { FindHiddenBodyFallback, IsHiddenByParaField } from "../../source/core/text/txtfrm";
import type { SwViewOption } from "../../inc/viewopt";
import {
  projectWriterListMarker,
  type WriterListMarkerProjection,
} from "./writer-list-marker-projection";
import type { SwNumberingTabSettings } from "../../source/core/text/txttab";
import { getFontFamilyGeneric } from "../../../xmloff/source/style/fonthdl";
import type { WriterParagraphComputedStyle } from "./writer-view-projection.types";
import {
  projectInlineFly,
  type WriterInlineFlyProjection,
} from "./writer-inline-graphic-projection";
export type { WriterParagraphComputedStyle } from "./writer-view-projection.types";
export type { WriterInlineGraphicProjection } from "./writer-inline-graphic-projection";
/** Detached document style selector metadata. */
export type WriterParagraphStyleOption = StyleToolboxEntry;
/** Primitive/resource-ID projection of one text node, owned only by the browser presenter. */
export interface WriterParagraphProjection extends WriterListMarkerProjection {
  readonly hiddenByParaField?: boolean;
  readonly mergedContinuation?: boolean;
  /** Device caret painting follows the current native cursor's before-label state. */
  readonly inFrontOfLabel?: boolean;
  /** Minimum occupied label gap, separate from authored list indentation. */
  readonly listMarkerMinimumDistancePt?: number;
  /** Native tab search inputs for label-alignment numbering; legacy numbering has no following tab portion. */
  readonly listTabSettings?: Readonly<SwNumberingTabSettings>;
  readonly alignment: WriterParagraphAlignment;
  readonly bulletChar?: string;
  readonly computedStyle: WriterParagraphComputedStyle;
  readonly borderStyle?: ReturnType<typeof projectWriterParagraphBorders>;
  readonly id: string;
  readonly list: WriterParagraphList;
  readonly listLayout?: WriterParagraphListLayout;
  readonly listGeometryWins?: boolean;
  readonly listId: string;
  readonly textLeftMargin: number;
  readonly uncountedListTextLeftPt?: number;
  readonly numRuleName: string;
  readonly nodeIndex: number;
  readonly runs: readonly WriterTextPortion[];
  readonly rulerTabStops?:
    | readonly Readonly<{ index: number; positionPt: number; adjustment: SvxTabAdjust }>[]
    | undefined;
  /** Effective tab spacing and origin; omitted detached values use Writer's 2 cm/relative defaults. */
  readonly rulerTabSettings?: Readonly<{ defaultDistance: number; relativeToIndent: boolean }>;
  readonly style: WriterParagraphStyle;
  readonly styleDisplayName: string;
  readonly text: string;
}
/** Browser-ready numbering geometry resolved from the paragraph's active SwNumFormat. */
export interface WriterParagraphListLayout {
  readonly firstLineIndentPt: number;
  readonly indentAtPt: number;
  readonly labelFollowedBy: "listtab" | "nothing" | "space";
  readonly listTabPositionPt: number;
}
/** Separates decorated text from spacing glyphs as in CommonSalLayout. @param text - Model text portion. @returns Alternating nonspacing and spacing text, starting with nonspacing text. */
export function splitWordLineText(text: string): string[] {
  return text.split(/(\p{White_Space}+)/u);
}
/** Native per-line color and style at the browser paint boundary. */
export interface WriterTextLineProjection {
  readonly style: FontLineStyle;
  readonly color?: string;
}

/** One immutable display portion; no filter or transfer record participates in rendering. */
export interface WriterTextPortion extends WriterInlineFlyProjection {
  readonly field?: WriterFieldPortion;
  readonly attributes: Readonly<
    WriterFontPaint & {
      bold: boolean;
      italic: boolean;
      underline: boolean;
      underlineLine?: WriterTextLineProjection;
      overlineLine?: WriterTextLineProjection;
      wordLineMode?: boolean;
      caseMap?: SvxCaseMap;
      emphasisMark?: FontEmphasisMark;
      escapement?: Readonly<{ offset: number; height: number }>;
      strikeout?: import("../../../tools/inc/fontenum").FontStrikeout;
      color?: string;
      highlight?: string;
      fontFamily?: string;
      fontFamilyGeneric?: string;
      fontSizeTwips?: number;
      kerningTwips?: number;
      autoKerning?: boolean;
      rotation?: number;
      scaleWidth?: number;
      opticalSizing?: boolean;
      noHyphenation?: boolean;
      language?: string;
      joinsPreviousCharacterBox?: boolean;
      characterBox?: Readonly<
        Record<"Top" | "Bottom" | "Left" | "Right", Readonly<{ line: string; padding: number }>>
      >;
    }
  >;
  readonly hyperlink?: Readonly<{ url: string; targetFrame?: string }>;
  readonly startOffset: number;
  readonly text: string;
}

/** Projects every painted continuation of a selected cell, like SwShellTableCursor::FillRects.
 * A reversed selection can retain only the master in the logical cursor.
 * @param cursor - Current Writer cursor.
 * @returns Box indices for painting without expanding the editing selection.
 */
function selectedBoxFrames(cursor: SwPaM): readonly number[] {
  const indices = new Set<number>();
  if (cursor instanceof SwTableCursor) {
    for (const box of cursor.GetSelectedBoxes()) {
      const start = box.GetStartNode();
      indices.add(start.GetIndex());
      if (box.getRowSpan() <= 1) continue;
      const table = start.FindTableNode()?.GetTable();
      if (table)
        for (const fragment of GetAllMergedBoxes(table, box))
          indices.add(fragment.GetStartNode().GetIndex());
    }
  }
  return Object.freeze([...indices]);
}

/** Immutable browser presentation value with no mutable model references. */
export interface WriterPresentationProjection {
  readonly selectedTableBoxes: readonly number[];
  readonly activeParagraph: WriterParagraphProjection;
  readonly activeParagraphIndex: number;
  readonly cursorSelection: WriterCursorSelection;
  readonly additionalSelections: readonly WriterCursorSelection[];
  readonly documentState: SfxObjectShellState;
  readonly lineNumberInfo: SwLineNumberInfoValue;
  readonly modelRevision: number;
  readonly paragraphs: readonly WriterParagraphProjection[];
  readonly textNodes: readonly WriterParagraphProjection[];
  readonly paragraphStyleNames: readonly string[];
  readonly paragraphStyleOptions: readonly WriterParagraphStyleOption[];
  readonly pageDescriptor: WriterPageDescriptorValue;
  readonly pageDescriptors: SwPageDescriptorLayout["descriptors"];
  readonly paragraphSpacingSettings: Readonly<{
    paraSpaceMax: boolean;
    paraSpaceMaxAtPages: boolean;
    showHiddenPara?: boolean;
    fieldName?: boolean;
  }>;
}

/** Complete browser external-store snapshot. */
export interface WriterViewSnapshot extends WriterPresentationProjection {
  readonly metricUnit: FieldUnit;
  readonly horizontalRulerUnit: FieldUnit;
  readonly verticalRulerUnit: FieldUnit;
  readonly horizontalRulerUnitData: RulerUnitData;
  readonly verticalRulerUnitData: RulerUnitData;
  readonly isHorizontalRulerVisible: boolean;
  readonly isBaselineGridVisible: boolean;
  readonly isNavigatorVisible: boolean;
  readonly baselineGridColor: string;
  readonly isVerticalRulerVisible: boolean;
  readonly isPropertiesSidebarVisible: boolean;
  readonly isStoragePending: boolean;
  readonly isStatusBarVisible: boolean;
  readonly mediumOperation: Readonly<SfxMediumOperationStatus>;
  readonly viewVersion: number;
}

/** Keeps React keys outside SwTextNode and projects one live revision at a time. */
export class WriterViewProjection {
  private nextNodeId = 1;
  private readonly nodeIds = new WeakMap<SwTextNode, string>();
  private styleOptionsOwner: SwDoc | undefined;
  private styleOptions: readonly WriterParagraphStyleOption[] = [];
  /** Keeps the immutable native style-row assignment stable across unrelated caret/bindings invalidations. Actual owner or row changes still reset the editable controller. @param document - Current real style-pool owner. @returns Stable detached style rows. */
  private GetStyleOptions(document: SwDoc): readonly WriterParagraphStyleOption[] {
    const next = createParagraphStyleOptions(document);
    if (
      this.styleOptionsOwner !== document ||
      next.length !== this.styleOptions.length ||
      next.some(
        /** Compares actual native row values rather than a model revision that also changes on caret travel. @param entry - Current row. @param index - Source position. @returns Whether assignment changed. */
        (entry, index) => {
          const previous = this.styleOptions[index] as WriterParagraphStyleOption;
          return (
            entry.id !== previous.id ||
            entry.name !== previous.name ||
            entry.resourceId !== previous.resourceId
          );
        },
      )
    ) {
      this.styleOptionsOwner = document;
      this.styleOptions = next;
    }
    return this.styleOptions;
  }

  /** Returns a stable view-only key for one live node. @param node - Canonical text node. @returns Projection key. */
  public GetNodeId(node: SwTextNode): string {
    const existing = this.nodeIds.get(node);
    if (existing !== undefined) return existing;
    const id = `writer-node-${this.nextNodeId++}`;
    this.nodeIds.set(node, id);
    return id;
  }

  /** Projects the current model revision without retaining mutable nodes. @param document - Canonical graph. @param activeParagraph - Shell target. @param cursor - Native cursor. @param documentState - Shell state. @param viewOptions - Actual shell view options, absent for detached callers. @returns Immutable value graph. */
  public Project(
    document: SwDoc,
    activeParagraph: SwTextNode,
    cursor: SwPaM,
    documentState: SfxObjectShellState,
    viewOptions?: SwViewOption,
  ): WriterPresentationProjection {
    const inFrontOfLabel = !cursor.HasMark() && cursor.IsInFrontOfLabel();
    const defaultTabs = document
      .GetAttrPool()
      .GetUserOrPoolDefaultItem(RES_PARATR_TABSTOP) as SvxTabStopItem;
    const defaultTabDistance =
      (defaultTabs.Count() === 0 ? 1134 : defaultTabs.At(0).GetTabPos()) || 1;
    const tabsRelativeToIndent = document
      .GetDocumentSettingManager()
      .get("TABS_RELATIVE_TO_INDENT");
    const bodyNodes = document.paragraphs;
    const bodyNodeSet = new Set(bodyNodes);
    const showFieldNames = viewOptions?.IsFieldName() ?? false;
    const hideParagraphs = !viewOptions?.IsShowHiddenPara() && !showFieldNames;
    const hiddenBodyFallback = hideParagraphs ? FindHiddenBodyFallback(document) : undefined;
    const nodes = document.nodes.entries().filter(
      /** Selects connected text owners across body and cell sections. @param node - Actual node. @returns Whether text. */
      (node): node is SwTextNode => node instanceof SwTextNode,
    );
    const merges = GetRedlineMerges(document, nodes);
    const textNodes = nodes.map(
      /** Projects one canonical text node. @param node - Live node. @returns Frozen primitive paragraph. */ (
        node,
      ) => {
        const merged = merges.get(node);
        const list = projectWriterParagraphList(node);
        const bulletChar =
          list.kind === "bullet"
            ? getWriterNumFormatBullet(node.GetNumRule()?.Get(list.level))
            : undefined;

        const uncountedTextLeft = node.IsCountedInList()
          ? undefined
          : resolveSwListTextLeftMargin(node);
        const listFormat =
          list.kind === "none" ? undefined : node.GetNum()?.GetNumRule()?.Get(list.level);
        const listTextLeft = resolveSwListTextLeftMargin(node) ?? node.GetParagraphTextLeftMargin();
        const spacing = node.GetAttr(RES_UL_SPACE) as SvxULSpaceItem;
        const lineSpacing = node.GetAttr(RES_PARATR_LINESPACING) as SvxLineSpacingItem;
        const fontSizePt =
          (node.GetAttr(RES_CHRATR_FONTSIZE) as SvxFontHeightItem).GetHeight() / 20;
        const page = node.FindPageDesc()?.GetMaster();
        const direction = GetParagraphFrameDirection(node);
        const firstLine = node.GetAttr(RES_MARGIN_FIRSTLINE) as SvxFirstLineIndentItem;
        const tabItem = node.GetAttr(RES_PARATR_TABSTOP) as SvxTabStopItem;
        const explicitTabStops = Array.from(
          { length: tabItem.Count() },
          /** Reads one original const tab. @param unused - Empty array slot. @param index - Native index. @returns Borrowed tab. */ (
            unused,
            index,
          ) => {
            void unused;
            return tabItem.At(index);
          },
        ).flatMap(
          /** Excludes default hit targets while retaining each explicit tab's item index. @param stop - Writer tab stop. @param index - Raw item index. @returns Immutable ruler identity. */
          (stop, index) =>
            stop.GetAdjustment() === SvxTabAdjust.Default
              ? []
              : [
                  Object.freeze({
                    index,
                    positionPt: stop.GetTabPos() / 20,
                    adjustment: stop.GetAdjustment(),
                  }),
                ],
        );
        const rulerTabStops = explicitTabStops.filter(
          /** Writer strips zero-position ruler inputs while retaining their model/format values. @param stop - Primitive explicit tab. @returns Ruler admission. */
          (stop) => stop.positionPt !== 0,
        );
        const tabStopsPt = explicitTabStops.map(
          /** Projects positions for paragraph formatting without discarding ruler identity. @param stop - Immutable ruler tab. @returns Position in points. */
          (stop) => stop.positionPt,
        );
        const color = writerTextColorValue(node.GetAttr(RES_CHRATR_COLOR) as SvxColorItem);
        const highlight = writerHighlightColorValue(
          node.GetAttr(RES_CHRATR_HIGHLIGHT) as SvxBrushItem,
        );
        const section = GetParagraphSectionLayout(node);
        let background = writerParagraphBackgroundColor(node.GetSwAttrSet());
        if (background === "transparent" && section) background = section.background;
        const font = node.GetAttr(RES_CHRATR_FONT) as SvxFontItem;
        const hyphenation = (node.GetAttr(RES_PARATR_HYPHENZONE) as SvxHyphenZoneItem).QueryValue();
        const fontFamilyGeneric = getFontFamilyGeneric(font.GetFamily());
        const adjustment = node.GetAttr(RES_PARATR_ADJUST) as SvxAdjustItem;
        const alignment = adjustment.GetAdjust();
        return Object.freeze({
          ...(rulerTabStops.length === 0 ? {} : { rulerTabStops: Object.freeze(rulerTabStops) }),
          rulerTabSettings: Object.freeze({
            defaultDistance: tabItem.GetDefaultDistance() || defaultTabDistance,
            relativeToIndent: tabsRelativeToIndent,
          }),
          alignment: node.GetParagraphAlignment(),
          ...(bulletChar === undefined ? {} : { bulletChar }),
          id: this.GetNodeId(node),
          computedStyle: Object.freeze({
            autoFirstLineIndent: firstLine.IsAutoFirst(),
            autoHyphenation: hyphenation.hyphen,
            logicalAlignment:
              alignment === SvxAdjust.ParaStart
                ? "start"
                : alignment === SvxAdjust.ParaEnd
                  ? "end"
                  : undefined,
            lastLineAlignment:
              alignment === SvxAdjust.Block
                ? adjustment.GetLastBlock() === SvxAdjust.Center
                  ? "center"
                  : adjustment.GetLastBlock() === SvxAdjust.Block
                    ? "justify"
                    : "start"
                : undefined,
            ...(hyphenation.hyphen
              ? {
                  hyphenationLimits: `${Math.max(1, hyphenation.minWordLength)} ${Math.max(1, hyphenation.minLead)} ${Math.max(1, hyphenation.minTrail)}`,
                }
              : {}),
            opticalSizing: node.GetAttr(RES_CHRATR_OPTICAL_SIZING).QueryValue() === true,
            autoKerning: (node.GetAttr(RES_CHRATR_AUTOKERN) as SvxAutoKernItem).GetValue(),
            ...(color === "auto" ? {} : { color }),
            contextualSpacing: spacing.GetContext(),
            firstLineIndentPt: firstLine.ResolveTextFirstLineOffset() / 20,
            resolvedFirstLineIndentPt: node.GetParagraphFirstLineIndent() / 20,
            fontFamily: font.GetFamilyName(),
            ...(fontFamilyGeneric === undefined ? {} : { fontFamilyGeneric }),
            fontStyle: (node.GetAttr(RES_CHRATR_POSTURE) as SvxPostureItem).GetBoolValue()
              ? "italic"
              : "normal",
            fontSizePt,
            direction:
              direction === FrameDirection.Horizontal_RL_TB
                ? "rtl"
                : direction === FrameDirection.Horizontal_LR_TB
                  ? "ltr"
                  : undefined,
            fontWeight: (node.GetAttr(RES_CHRATR_WEIGHT) as SvxWeightItem).GetBoolValue()
              ? 700
              : 400,
            ...(highlight === "transparent" ? {} : { highlight }),
            ...(background === "transparent" ? {} : { backgroundColor: background }),
            ...(section && { sectionInsetsPt: [section.before / 20, section.after / 20] as const }),
            ...projectWriterParagraphLineLayout(node, lineSpacing, fontSizePt, page?.GetTextGrid()),
            lineSpacingMode: projectWriterLineSpacing(lineSpacing).mode,
            lineSpacingValue: projectWriterLineSpacing(lineSpacing).value,
            tabStopPositionPt: tabStopsPt[0],
            tabStopsPt,
            keepWithNext: (node.GetAttr(RES_KEEP) as SfxBoolItem).GetValue(),
            countLineNumbers: node.GetSwAttrSet().GetLineNumber().IsCount(),
            lineNumberStartValue: node.GetSwAttrSet().GetLineNumber().GetStartValue(),
            lowerSpacingPt: spacing.GetLower() / 20,
            rightMarginPt:
              (node.GetAttr(RES_MARGIN_RIGHT) as SvxRightMarginItem).ResolveRight() / 20,
            upperSpacingPt: spacing.GetUpper() / 20,
          }),
          list: Object.freeze({ ...list }),
          ...(listFormat === undefined
            ? {}
            : {
                listMarkerMinimumDistancePt:
                  listFormat.GetPositionAndSpaceMode() === "label-alignment"
                    ? 0
                    : listFormat.GetCharTextDistance() / 20,
                ...(listFormat.GetPositionAndSpaceMode() === "label-alignment" &&
                listFormat.GetLabelFollowedBy() === "listtab"
                  ? {
                      listTabSettings: Object.freeze({
                        defaultDistance: defaultTabDistance,
                        relativeToIndent: tabsRelativeToIndent,
                        tabCompat: document.GetDocumentSettingManager().get("TAB_COMPAT"),
                        tabAtLeftIndent: document
                          .GetDocumentSettingManager()
                          .get("TAB_AT_LEFT_INDENT_FOR_PARA_IN_LIST"),
                        stops: Object.freeze(
                          Array.from(
                            { length: tabItem.Count() },
                            /** Reads one original const tab. @param unused - Empty array slot. @param index - Native index. @returns Borrowed tab. */ (
                              unused,
                              index,
                            ) => {
                              void unused;
                              return tabItem.At(index);
                            },
                          ).map(
                            /** Copies original native tabs without filtering zero/default entries. @param stop - Original tab. @returns Immutable native inputs. */
                            (stop) =>
                              Object.freeze({
                                position: stop.GetTabPos(),
                                adjustment: stop.GetAdjustment(),
                              }),
                          ),
                        ),
                      }),
                    }
                  : {}),
                listLayout: Object.freeze({
                  firstLineIndentPt: resolveSwListFirstLineIndent(node) / 20,
                  indentAtPt: listTextLeft / 20,
                  labelFollowedBy:
                    listFormat.GetPositionAndSpaceMode() === "label-alignment"
                      ? listFormat.GetLabelFollowedBy()
                      : "listtab",
                  listTabPositionPt:
                    (listFormat.GetPositionAndSpaceMode() === "label-alignment"
                      ? listFormat.GetListtabPos()
                      : listFormat.GetAbsLSpace() + listFormat.GetCharTextDistance()) / 20,
                }),
              }),
          ...(node.DoesListGeometryWin() ? { listGeometryWins: true } : {}),
          listId: node.GetListId(),
          ...(inFrontOfLabel && cursor.GetPoint().GetNode() === node
            ? { inFrontOfLabel: true }
            : {}),
          ...projectWriterListMarker(node, listFormat, viewOptions),
          borderStyle: projectWriterParagraphBorders(node),
          numRuleName: node.GetNumRuleName(),
          nodeIndex: node.GetIndex(),
          ...(hideParagraphs &&
          !bodyNodeSet.has(node) &&
          (merged?.first ?? node) !== hiddenBodyFallback &&
          IsHiddenByParaField(node, merged)
            ? { hiddenByParaField: true }
            : {}),
          runs: projectShownRedlines(
            node,
            projectTextPortions(node, hyphenation.hyphen, showFieldNames),
          ),
          style: node.GetParagraphStyle(),
          styleDisplayName: node.GetTextFormatColl().GetName(),
          text: node.GetText(),
          textLeftMargin: node.GetParagraphTextLeftMargin(),
          ...(uncountedTextLeft === undefined
            ? {}
            : { uncountedListTextLeftPt: uncountedTextLeft / 20 }),
        });
      },
    );
    const projected = projectRedlineParagraphs(nodes, textNodes, merges);
    const paragraphs = bodyNodes.map(
      /** Looks up body slots for the native formatter. @param node - Original owner. @returns Display paragraph. */
      (node) => projected.get(node) as WriterParagraphProjection,
    );
    const activeParagraphIndex = bodyNodes.indexOf(activeParagraph);
    const projectSelection =
      /** Projects one registered Writer selection. @param range - Model PaM. @param label - Whether the caret precedes a label. @returns Browser coordinates. */
      (range: SwPaM, label = false): WriterCursorSelection =>
        projectWriterSelection(range, label, merges, this.GetNodeId.bind(this));
    const additionalSelections: WriterCursorSelection[] = [];
    if (!(cursor instanceof SwTableCursor))
      for (let range = cursor.GetNext(); range !== cursor; range = range.GetNext())
        if (range.HasMark()) additionalSelections.push(projectSelection(range));
    return Object.freeze({
      selectedTableBoxes: selectedBoxFrames(cursor),
      activeParagraph: textNodes[nodes.indexOf(activeParagraph)] as WriterParagraphProjection,
      activeParagraphIndex,
      cursorSelection: projectSelection(cursor, inFrontOfLabel),
      additionalSelections: Object.freeze(additionalSelections),
      documentState: Object.freeze({ ...documentState }),
      lineNumberInfo: Object.freeze(document.GetLineNumberInfo().QueryValue()),
      modelRevision: document.GetDocumentStateManager().GetModelRevision(),
      paragraphs: Object.freeze(paragraphs),
      textNodes: Object.freeze([...projected.values()]),
      paragraphStyleOptions: this.GetStyleOptions(document),
      paragraphStyleNames: [
        ...document.GetTextFormatColls().map(
          /** Retains names of all actual pool owners, even outside visible rows. @param style - Owned style. @returns Name. */
          (style) => style.GetName(),
        ),
        ...WRITER_AVAILABLE_PARAGRAPH_STYLE_POOL.filter(
          /** Includes available unmaterialized builtins without replacing renamed owners. @param style - Native metadata. @returns Available. */
          (style) => document.FindTextFormatColl(style.id) === undefined,
        ).map(
          /** Retains unused factory names; the default collection is already owned. @param style - Native metadata. @returns Name. */
          (style) => SwStyleNameMapper.GetUIName(style.poolId, style.name),
        ),
      ],
      pageDescriptor: document.GetPageDesc().GetValue(),
      pageDescriptors: Object.freeze(
        Array.from(
          { length: document.GetPageDescCnt() },
          /** Builds one paragraph frame input. @param _ - Source paragraph slot. @param index - Paragraph position. @returns Frame input. */ (
            _,
            index,
          ) => {
            const descriptor = document.GetPageDesc(index);
            return Object.freeze({
              followName: descriptor.GetFollow().GetName(),
              useOn: descriptor.GetUseOn(),
              left: formatPageBodyGeometry(descriptor, document, descriptor.GetLeft()),
              ...(descriptor.IsFirstShared()
                ? {}
                : {
                    firstRight: formatPageBodyGeometry(
                      descriptor,
                      document,
                      descriptor.GetFirstMaster(),
                    ),
                    firstLeft: formatPageBodyGeometry(
                      descriptor,
                      document,
                      descriptor.GetFirstLeft(),
                    ),
                  }),
              value: formatPageBodyGeometry(descriptor, document),
            });
          },
        ),
      ),
      paragraphSpacingSettings: Object.freeze({
        paraSpaceMax: document.GetDocumentSettingManager().get("PARA_SPACE_MAX"),
        paraSpaceMaxAtPages: document.GetDocumentSettingManager().get("PARA_SPACE_MAX_AT_PAGES"),
        ...(viewOptions?.IsShowHiddenPara() ? { showHiddenPara: true } : {}),
        ...(showFieldNames ? { fieldName: true } : {}),
      }),
    });
  }
}

/** Writer InitializeStyles order from native tbcontrl.cxx, before document pool iteration. */
const writerDefaultStyleIds = [
  "default",
  "text-body",
  "title",
  "subtitle",
  "heading-1",
  "heading-2",
  "heading-3",
  "heading-4",
  "quotations",
  "preformatted-text",
] as const;

/** Projects actual names without creating unused pool collections during a read. @param document - Current owner. @returns Immutable selector entries. */
function createParagraphStyleOptions(document: SwDoc): readonly WriterParagraphStyleOption[] {
  /** Resolves actual names and localizable builtin resources. @param id - Stable identity. @param name - Native display name. @returns Detached entry. */
  function entry(id: string, name: string): StyleToolboxEntry {
    const definition = WRITER_AVAILABLE_PARAGRAPH_STYLE_POOL.find(
      /** Finds supported metadata. @param style - Pool metadata. @returns Identity match. */
      (style) => style.id === id,
    );
    const builtinName =
      definition === undefined
        ? undefined
        : SwStyleNameMapper.GetUIName(definition.poolId, definition.name);
    return {
      id,
      name,
      ...(name === builtinName ? { resourceId: getWriterParagraphStyleCommandId(id) } : {}),
    };
  }
  const collections = document.GetTextFormatColls();
  return populateStyleToolbox({
    defaults: writerDefaultStyleIds.flatMap(
      /** Resolves known defaults without pool materialization. @param id - Builtin identity. @returns Entries. */
      (id) =>
        WRITER_AVAILABLE_PARAGRAPH_STYLE_POOL.filter(
          /** Matches one native default. @param style - Pool metadata. @returns Match. */
          (style) => style.id === id,
        ).map(
          /** Resolves the existing or factory name. @param definition - Pool metadata. @returns Entry. */
          (definition) => {
            const factoryName = SwStyleNameMapper.GetUIName(definition.poolId, definition.name);
            return entry(id, document.FindTextFormatColl(id)?.GetName() ?? factoryName);
          },
        ),
    ),
    used: collections
      .filter(
        /** Queries document dependencies. @param collection - Owner. @returns Usage. */
        (collection) => document.IsUsed(collection),
      )
      .map(
        /** Detaches a used owner. @param collection - Owner. @returns Entry. */
        (collection) => entry(collection.id, collection.GetName()),
      ),
    favourites: [],
    userDefined: collections
      .filter(
        /** Selects custom declarations. @param collection - Owner. @returns User-defined flag. */
        (collection) => IsPoolUserFormat(collection.GetPoolFormatId()),
      )
      .map(
        /** Detaches a custom owner. @param collection - Owner. @returns Entry. */
        (collection) => entry(collection.id, collection.GetName()),
      ),
  });
}

/** Owns browser projection caching and external-store subscriptions outside SwView. */
export class WriterViewStore {
  private cachedSnapshot: WriterViewSnapshot | undefined;
  private lastFieldDocument: SwDoc | undefined;
  private lastFieldRevision = -1;
  private readonly listeners = new Set<() => void>();
  private readonly unsubscribe: () => void;
  private readonly formatObserver: WriterNativeFormatObserver;

  /** Creates a browser store over one attached Writer view. @param view - Active Writer view. @param projection - Browser identity/projector. @returns Nothing. */
  public constructor(
    private readonly view: SwView,
    public readonly projection = new WriterViewProjection(),
  ) {
    this.formatObserver = new WriterNativeFormatObserver(view);
    this.unsubscribe = view
      .GetViewFrame()
      .GetBindings()
      .Subscribe(
        /** Invalidates and publishes the browser snapshot. @returns Nothing. */ () => {
          this.formatObserver.Sync();
          this.cachedSnapshot = undefined;
          for (const listener of this.listeners) listener();
        },
      );
  }

  public readonly GetSnapshot =
    /** Returns the immutable snapshot, retaining identity until Sfx invalidation. @returns Browser view snapshot. */
    (): WriterViewSnapshot => {
      if (this.cachedSnapshot !== undefined) return this.cachedSnapshot;
      const document = this.view.GetDocShell().GetDoc();
      const revision = document.GetDocumentStateManager().GetModelRevision();
      if (this.lastFieldDocument !== document || this.lastFieldRevision !== revision) {
        document.getIDocumentFieldsAccess().UpdateExpFields();
        this.lastFieldDocument = document;
        this.lastFieldRevision = revision;
      }
      const wrtShell = this.view.GetWrtShell();
      const projected = this.projection.Project(
        document,
        wrtShell.GetActiveParagraph(),
        wrtShell.getShellCursor(),
        this.view.GetDocShell().GetDocumentState(),
        wrtShell.GetViewOptions(),
      );
      this.cachedSnapshot = Object.freeze({
        ...projected,
        metricUnit: this.view.GetMetric(),
        horizontalRulerUnit: this.view.GetHRulerMetric(),
        verticalRulerUnit: this.view.GetVRulerMetric(),
        horizontalRulerUnitData: this.view.GetHRuler().GetCurrentRulerUnit(),
        verticalRulerUnitData: this.view.GetVRuler().GetCurrentRulerUnit(),
        isHorizontalRulerVisible: this.view.IsHorizontalRulerVisible(),
        isBaselineGridVisible: this.view.IsBaselineGridVisible(),
        isNavigatorVisible: this.view.IsNavigatorVisible(),
        baselineGridColor: this.view.GetBaselineGridColor(),
        isVerticalRulerVisible: this.view.IsVerticalRulerVisible(),
        isPropertiesSidebarVisible: this.view.IsSidebarVisible(),
        isStatusBarVisible: this.view.IsStatusBarVisible(),
        isStoragePending: this.view.IsStoragePending(),
        mediumOperation: this.view.GetDocShell().GetMedium().GetLastOperation(),
        viewVersion: this.view.GetViewFrame().GetBindings().GetVersion(),
      });
      return this.cachedSnapshot;
    };

  public readonly Subscribe =
    /** Subscribes one browser presentation consumer. @param listener - Store callback. @returns Cleanup. */
    (listener: () => void): (() => void) => {
      this.listeners.add(listener);
      return /** Removes one listener. @returns Whether it existed. */ () =>
        this.listeners.delete(listener);
    };

  /** Releases the Sfx subscription and browser listeners. @returns Nothing. */
  public Close(): void {
    this.unsubscribe();
    this.formatObserver.Close();
    this.listeners.clear();
  }
}

/** Projects a decorated line, preserving automatic color inheritance. @param item - Native line item. @returns Browser paint values. */
function projectTextLine(item: SvxTextLineItem): WriterTextLineProjection {
  const color = item.GetColor();
  return Object.freeze({
    style: item.GetLineStyle(),
    ...(color.IsFullyTransparent() ? {} : { color: writerColorValue(color) }),
  });
}

/** Projects character borders in the original physical edge order. @param item - Actual character box. @returns Browser border and padding values for each side. */
function projectCharacterBox(
  item: SvxBoxItem,
): NonNullable<WriterTextPortion["attributes"]["characterBox"]> {
  /** Reads the native stroke and corresponding distance. @param edge - Native physical side. @returns Browser stroke and point distance. */
  function side(edge: SvxBoxItemLine) {
    const line = item.GetLine(edge);
    return Object.freeze({
      line: browserBorderLine(line, false),
      padding: line === undefined ? 0 : item.GetDistance(edge) / 20,
    });
  }
  return Object.freeze({
    Top: side(SvxBoxItemLine.TOP),
    Bottom: side(SvxBoxItemLine.BOTTOM),
    Left: side(SvxBoxItemLine.LEFT),
    Right: side(SvxBoxItemLine.RIGHT),
  });
}

/** Resolves the Writer language to the browser's language tag for automatic hyphenation. @param node - Source paragraph. @param start - First UTF-16 unit. @returns Resolved language tag. */
function getHyphenationLanguage(node: SwTextNode, start: number): string {
  const language = new LanguageTag(node.GetLang(start, 1));
  try {
    return unicodeText(language.getBcp47());
  } finally {
    language.dispose();
  }
}

/** Projects native item stacks at text boundaries into immutable platform display values. @param node - Actual body or cell owner. @param autoHyphenation - Active paragraph hyphenation. @param showFieldNames - Whether the view displays field codes. @returns Frozen display portions. */
function projectTextPortions(
  node: SwTextNode,
  autoHyphenation: boolean,
  showFieldNames: boolean,
): readonly WriterTextPortion[] {
  const iterator = new SwAttrIter(node),
    portions: WriterTextPortion[] = [];
  const inherited = node.GetSwAttrSet(),
    handler = iterator.GetAttrHandler();
  /** Tests whether an optional display item is authored or overrides the paragraph default. @param which - Item family. @returns Whether a span needs its value. */
  function authored(which: number): boolean {
    return (
      inherited.GetItemIfSet(which, true) !== undefined ||
      handler.ReadItem(which) !== node.GetAttr(which)
    );
  }
  const inheritedAutoKerning = (node.GetAttr(RES_CHRATR_AUTOKERN) as SvxAutoKernItem).GetValue();
  const inheritedOpticalSizing = node.GetAttr(RES_CHRATR_OPTICAL_SIZING).QueryValue();
  let previousBox: SvxBoxItem | undefined;
  for (let start = 0; start < node.Len();) {
    iterator.Seek(start);
    const inlineFly = projectInlineFly(node, start);
    const hint = node.GetpSwpHints()?.GetTextAttrForCharAt(start, RES_TXTATR_FIELD);
    const field = hint?.GetAttr().GetField();
    const end = inlineFly || field ? start + 1 : iterator.GetNextAttr(),
      font = handler.ReadItem(RES_CHRATR_FONT) as SvxFontItem;
    const inet = node.GetTextAttrAt(start, RES_TXTATR_INETFMT, GetTextAttrMode.Default)?.GetAttr();
    const link = inet instanceof SwFormatINetFormat ? inet.GetHyperlink() : undefined;
    const generic = getFontFamilyGeneric(font.GetFamily());
    const underline = handler.ReadItem(RES_CHRATR_UNDERLINE) as SvxUnderlineItem;
    const overline = handler.ReadItem(RES_CHRATR_OVERLINE) as SvxOverlineItem;
    const autoKerning = (handler.ReadItem(RES_CHRATR_AUTOKERN) as SvxAutoKernItem).GetValue();
    const noHyphenation = handler.ReadItem(RES_CHRATR_NOHYPHEN).QueryValue() === true;
    const opticalSizing = handler.ReadItem(RES_CHRATR_OPTICAL_SIZING).QueryValue() === true;
    const language =
      autoHyphenation && !noHyphenation ? getHyphenationLanguage(node, start) : undefined;
    const rotation = (handler.ReadItem(RES_CHRATR_ROTATE) as SvxCharRotateItem).GetValue();
    const scaleWidth = (handler.ReadItem(RES_CHRATR_SCALEW) as SvxCharScaleWidthItem).GetValue();
    const caseMap = (handler.ReadItem(RES_CHRATR_CASEMAP) as SvxCaseMapItem).GetCaseMap();
    const emphasisMark = (
      handler.ReadItem(RES_CHRATR_EMPHASIS_MARK) as SvxEmphasisMarkItem
    ).GetEmphasisMark();
    const highlight = writerHighlightColorValue(
      handler.ReadItem(RES_CHRATR_HIGHLIGHT) as SvxBrushItem,
    );
    const background =
      highlight !== "transparent" || !authored(RES_CHRATR_BACKGROUND)
        ? highlight
        : writerHighlightColorValue(handler.ReadItem(RES_CHRATR_BACKGROUND) as SvxBrushItem);
    const box = handler.ReadItem(RES_CHRATR_BOX);
    const characterBox =
      inlineFly === undefined && box instanceof SvxBoxItem && box.HasBorder() ? box : undefined;
    portions.push(
      Object.freeze({
        startOffset: start,
        text: node.GetText().slice(start, end),
        ...inlineFly,
        ...(field && {
          field: Object.freeze({
            nodeIndex: node.GetIndex(),
            offset: start,
            named: showFieldNames,
            expansion: showFieldNames ? field.GetFieldName(node) : field.Expand(),
          }),
        }),
        attributes: Object.freeze({
          bold: (handler.ReadItem(RES_CHRATR_WEIGHT) as SvxWeightItem).GetBoolValue(),
          italic: (handler.ReadItem(RES_CHRATR_POSTURE) as SvxPostureItem).GetBoolValue(),
          ...projectWriterFontPaint(
            /** Reads the current native paint item at this portion. @param which - Character item. @returns Effective item. */
            (which) => handler.ReadItem(which),
          ),
          underline: underline.GetBoolValue(),
          ...(caseMap === SvxCaseMap.NotMapped ? {} : { caseMap }),
          ...(underline.GetBoolValue() &&
          (underline.GetLineStyle() !== FontLineStyle.LINESTYLE_SINGLE ||
            !underline.GetColor().IsFullyTransparent())
            ? { underlineLine: projectTextLine(underline) }
            : {}),
          ...(overline.GetBoolValue() ? { overlineLine: projectTextLine(overline) } : {}),
          ...((handler.ReadItem(RES_CHRATR_WORDLINEMODE) as SvxWordLineModeItem).GetValue()
            ? { wordLineMode: true }
            : {}),
          ...(inlineFly === undefined &&
          (emphasisMark & FontEmphasisMark.Style) !== FontEmphasisMark.NONE
            ? { emphasisMark }
            : {}),
          ...(authored(RES_CHRATR_ESCAPEMENT)
            ? {
                escapement: Object.freeze({
                  offset: (handler.ReadItem(RES_CHRATR_ESCAPEMENT) as SvxEscapementItem).GetEsc(),
                  height: (
                    handler.ReadItem(RES_CHRATR_ESCAPEMENT) as SvxEscapementItem
                  ).GetProportionalHeight(),
                }),
              }
            : {}),
          ...(authored(RES_CHRATR_CROSSEDOUT)
            ? {
                strikeout: (
                  handler.ReadItem(RES_CHRATR_CROSSEDOUT) as SvxCrossedOutItem
                ).GetStrikeout(),
              }
            : {}),
          ...(authored(RES_CHRATR_COLOR)
            ? { color: writerTextColorValue(handler.ReadItem(RES_CHRATR_COLOR) as SvxColorItem) }
            : {}),
          ...(authored(RES_CHRATR_HIGHLIGHT) || authored(RES_CHRATR_BACKGROUND)
            ? { highlight: background }
            : {}),
          ...(authored(RES_CHRATR_FONT)
            ? {
                fontFamily: font.GetFamilyName(),
                ...(generic === undefined ? {} : { fontFamilyGeneric: generic }),
              }
            : {}),
          ...(authored(RES_CHRATR_FONTSIZE)
            ? {
                fontSizeTwips: (
                  handler.ReadItem(RES_CHRATR_FONTSIZE) as SvxFontHeightItem
                ).GetHeight(),
              }
            : {}),
          ...(noHyphenation ? { noHyphenation } : {}),
          ...(opticalSizing !== inheritedOpticalSizing ? { opticalSizing } : {}),
          ...(language ? { language } : {}),
          ...(rotation !== 0 ? { rotation } : {}),
          ...(scaleWidth !== 100 ? { scaleWidth } : {}),
          ...(autoKerning !== inheritedAutoKerning ? { autoKerning } : {}),
          ...(authored(RES_CHRATR_KERNING)
            ? { kerningTwips: (handler.ReadItem(RES_CHRATR_KERNING) as SvxKerningItem).GetValue() }
            : {}),
          ...(characterBox === undefined
            ? {}
            : {
                characterBox: projectCharacterBox(characterBox),
                joinsPreviousCharacterBox:
                  previousBox !== undefined && characterBox.equals(previousBox),
              }),
        }),
        ...(link === undefined
          ? {}
          : {
              hyperlink: Object.freeze({
                url: link.url,
                ...(link.targetFrame === undefined ? {} : { targetFrame: link.targetFrame }),
              }),
            }),
      }),
    );
    previousBox = characterBox;
    start = end;
  }
  return Object.freeze(portions);
}
