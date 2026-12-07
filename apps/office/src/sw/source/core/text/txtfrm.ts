/** @fileoverview Writer text-frame fragments over visible Writer paragraphs, after browser line layout. */

import type { SwTextFlyAnchorBounds } from "./txtfly";
import { GetRedlineMerge, GetRedlineMerges, type MergedPara } from "./redlnitr";
import type { SwModify } from "../../../inc/calbck";
import type { SwModelHint } from "../../../inc/hints";
import { SwFormatLineNumber } from "../../../inc/fmtline";
import { RES_FRAMEDIR } from "../../../inc/hintids";
import type { SwLineNumberInfoValue } from "../../../inc/lineinfo";
import type { SwPageFrame } from "../layout/newfrm";
import type { SwDoc } from "../doc/doc";
import type { SwTextNode } from "../txtnode/ndtxt";
import { SwHiddenParaField } from "../fields/docufld";
import { IsTableTextHiddenByRedlines } from "../table/swtable-redline";
import { SwContentFrame } from "../layout/ssfrm";
import { SwFrameType, type SwFrame } from "../layout/wsfrm";
import { SvxULSpaceItem } from "../../../../editeng/source/items/frmitems";
import { SfxBoolItem } from "../../../../svl/source/items/cenumitm";
import { SfxInt16Item } from "../../../../svl/source/items/intitem";
import type { SvxFontHeightItem } from "../../../../editeng/inc/fhgtitem";
import { GetParagraphRegister } from "./itrform2";
import type { SwRegisterMetrics } from "../layout/pagechg";
import { SwFormatPageDesc } from "../attr/fmtpdsc";
import { SwPosition, type SwPaM } from "../crsr/pam";
import { SwTextCursor, SwTextIter } from "./itrtxt";
import { SwTextSizeInfo } from "./inftxt";
import { GetScalingOfSelectedText } from "./itratr";
import { SwLineLayout, SwParaPortion } from "./porlay";
import { MoveTextFrameMargin } from "./frmcrsr";
import {
  RES_BREAK,
  RES_CHRATR_FONTSIZE,
  RES_KEEP,
  RES_LINENUMBER,
  RES_PAGEDESC,
  RES_PARATR_ORPHANS,
  RES_PARATR_SPLIT,
  RES_PARATR_WIDOWS,
  RES_UL_SPACE,
} from "../../../inc/hintids";

/** One visible line-number glyph positioned within a text-frame fragment. */
export interface SwLineNumberMark {
  readonly number: number;
  readonly topTwips: number;
}

/** Projects page-aware line numbers after device measurement and core pagination. @param pages - Physical page frames. @param inputs - Measured text nodes. @param info - Document settings. @returns Marks aligned to page and frame indices. */
export function projectSwLineNumbers(
  pages: readonly SwPageFrame[],
  inputs: readonly SwTextFrameInput[],
  info: SwLineNumberInfoValue,
): readonly (readonly (readonly SwLineNumberMark[])[])[] {
  const byId = new Map(
    inputs.map(
      /** Indexes one measured node. @param input - Text-node measurement. @returns Key and input. */
      (input) => [input.id, input] as const,
    ),
  );
  let count = 0;
  return pages.map(
    /** Numbers one physical page. @param page - Page frame. @returns Marks by text fragment. */
    (page) => {
      if (info.restartEachPage) count = 0;
      return page.textFrames.map(
        /** Numbers one text-frame fragment. @param frame - Fragment. @returns Visible marks. */
        (frame) => {
          if (frame.IsHiddenNow()) return [];
          const input = byId.get(frame.nodeId);
          if (input === undefined) throw new Error("Line-number frame has no measured text node.");
          if (frame.start === 0 && input.countLineNumbers !== false && input.lineNumberStartValue)
            count = input.lineNumberStartValue - 1;
          const marks: SwLineNumberMark[] = [];
          let topTwips = 0;
          for (const line of input.lines) {
            if (line.start < frame.start || line.end > frame.end) continue;
            if (
              input.countLineNumbers !== false &&
              (info.countBlankLines || line.start < line.end)
            ) {
              count += 1;
              if (info.paintLineNumbers && info.countBy > 0 && count % info.countBy === 0)
                marks.push({ number: count, topTwips });
            }
            topTwips += line.height;
          }
          return marks;
        },
      );
    },
  );
}

/** One visible text span separated from its neighbors by fly portions. */
export interface SwTextLineSegment {
  readonly start: number;
  readonly end: number;
  readonly left: number;
  readonly width: number;
}

/** One shaped visual line, in source-node UTF-16 coordinates and Writer twips. */
export interface SwTextLine {
  readonly end: number;
  readonly height: number;
  readonly start: number;
  readonly segments?: readonly SwTextLineSegment[];
}

/** Measurement of one text node supplied by the active device. */
export interface SwTextFrameMeasurement {
  readonly id: string;
  readonly anchorBounds?: readonly SwTextFlyAnchorBounds[];
  readonly lines: readonly SwTextLine[];
}

/** Core layout values of one canonical text node paired with device-shaped lines. */
export interface SwTextFrameInput {
  readonly anchorBounds?: readonly SwTextFlyAnchorBounds[];
  readonly merged?: MergedPara;
  readonly hidden?: boolean;
  readonly sectionHidden?: boolean;
  readonly node: SwTextNode;
  readonly id: string;
  readonly lines: readonly SwTextLine[];
  readonly lowerSpacing: number;
  readonly style: string;
  readonly contextualSpacing: boolean;
  readonly upperSpacing: number;
  readonly keepWithNext?: boolean;
  readonly keepTogether?: boolean;
  readonly orphans?: number;
  readonly widows?: number;
  readonly breakBefore?: boolean;
  readonly breakAfter?: boolean;
  readonly pageStyleName?: string;
  readonly pageNumber?: number;
  readonly countLineNumbers?: boolean;
  readonly lineNumberStartValue?: number;
  readonly register?: SwRegisterMetrics & { readonly naturalHeight: number };
}

/** Resolves hidden-paragraph fields in the visible extents of the text frame. @param node - Text node for an unmerged frame. @param merged - Active redline merge, if any. @returns Whether fields hide the frame. */
export function IsHiddenByParaField(node: SwTextNode, merged?: MergedPara): boolean {
  if (!merged) return node.IsHiddenByParaField();
  let hidden = false;
  for (const { node: owner, start, end } of merged.extents) {
    for (const hint of owner.GetpSwpHints()?.GetOrdinaryFields() ?? []) {
      if (hint.GetStart() < start || hint.GetStart() >= end) continue;
      const field = hint.GetAttr().GetField();
      if (!(field instanceof SwHiddenParaField)) continue;
      // A visible field takes precedence over a hiding field of the same type.
      if (!field.IsHidden()) return false;
      hidden = true;
    }
  }
  return hidden;
}

/** Identifies the first body content kept visible when fields hide every body text frame. @param document - Native document. @returns First body text node, including table content, or absence. */
export function FindHiddenBodyFallback(document: SwDoc): SwTextNode | undefined {
  const nodes = document.GetNodes();
  const entries = nodes.entries();
  const end = nodes.GetEndOfContent().GetIndex();
  let first: SwTextNode | undefined;
  for (let index = nodes.GetEndOfExtras().GetIndex() + 1; index < end; index++) {
    const text = entries[index]?.GetTextNode();
    if (!text || text.IsInHiddenSection() || IsTableTextHiddenByRedlines(text)) continue;
    const merged = GetRedlineMerge(text);
    if (merged && merged.first !== text) continue;
    if (!IsHiddenByParaField(text, merged)) return undefined;
    first ??= text;
  }
  return first;
}

/** Reads layout-owned values from canonical Writer nodes, pairing them only with measured lines. @param document - Active Writer document. @param measurements - Browser device line geometry in document order. @param settings - Layout view switches. @returns Core frame inputs. */
export function createSwTextFrameInputs(
  document: SwDoc,
  measurements: readonly SwTextFrameMeasurement[],
  settings?: SwTextFrameSettings,
): readonly SwTextFrameInput[] {
  if (measurements.length === 0) return [];
  const nodes = document.paragraphs;
  if (nodes.length !== measurements.length)
    throw new Error("Writer layout measurements must match the current text nodes.");
  const hideParagraphs = !settings?.showHiddenPara && !settings?.fieldName;
  const fallback = hideParagraphs ? FindHiddenBodyFallback(document) : undefined;
  const merges = GetRedlineMerges(document, nodes);
  return nodes.map(
    /** Pairs one node's pooled values with its device lines. @param node - Canonical node. @param index - Document order. @returns Core frame input. */ (
      node,
      index,
    ) => {
      const measurement = measurements[index] as SwTextFrameMeasurement;
      const merged = merges.get(node);
      const properties = merged?.paragraphProperties ?? node;
      const sectionHidden = node.IsInHiddenSection();
      const spacing = properties.GetAttr(RES_UL_SPACE) as SvxULSpaceItem;
      const paragraphBreak = (properties.GetAttr(RES_BREAK) as SfxInt16Item).GetValue();
      const pageDesc = properties.GetAttr(RES_PAGEDESC) as SwFormatPageDesc;
      const pageNumber = pageDesc.GetNumOffset();
      const lineNumber = properties.GetAttr(RES_LINENUMBER) as SwFormatLineNumber;
      const register = GetParagraphRegister(properties);
      const fontHeight = (properties.GetAttr(RES_CHRATR_FONTSIZE) as SvxFontHeightItem).GetHeight();
      return {
        node,
        ...(merged ? { merged } : {}),
        id: measurement.id,
        ...(sectionHidden ? { sectionHidden: true } : {}),
        ...(sectionHidden ||
        (hideParagraphs &&
          (merged?.first ?? node) !== fallback &&
          IsHiddenByParaField(node, merged))
          ? { hidden: true }
          : {}),
        lines: measurement.lines,
        ...(measurement.anchorBounds ? { anchorBounds: measurement.anchorBounds } : {}),
        lowerSpacing: spacing.GetLower(),
        style: properties.GetParagraphStyle(),
        contextualSpacing: spacing.GetContext(),
        upperSpacing: spacing.GetUpper(),
        ...(register
          ? { register: { ...register, naturalHeight: Math.round(fontHeight * 1.15) } }
          : {}),
        keepWithNext: (properties.GetAttr(RES_KEEP) as SfxBoolItem).GetValue(),
        keepTogether: !(properties.GetAttr(RES_PARATR_SPLIT) as SfxBoolItem).GetValue(),
        orphans: (properties.GetAttr(RES_PARATR_ORPHANS) as SfxInt16Item).GetValue(),
        widows: (properties.GetAttr(RES_PARATR_WIDOWS) as SfxInt16Item).GetValue(),
        breakBefore: paragraphBreak === 4 || paragraphBreak === 6,
        breakAfter: paragraphBreak === 5 || paragraphBreak === 6,
        pageStyleName: pageDesc.GetPageDescName(),
        ...(pageNumber === undefined ? {} : { pageNumber }),
        countLineNumbers: lineNumber.IsCount(),
        lineNumberStartValue: lineNumber.GetStartValue(),
      };
    },
  );
}

/** Document settings consumed by the supported paragraph-spacing path. */
export interface SwTextFrameSettings {
  readonly paraSpaceMax: boolean;
  readonly paraSpaceMaxAtPages: boolean;
  readonly showHiddenPara?: boolean;
  readonly fieldName?: boolean;
}

/** Pinned LibreOffice compatibility defaults from Office/Compatibility.xcs. */
export const DEFAULT_SW_TEXT_FRAME_SETTINGS: SwTextFrameSettings = Object.freeze({
  paraSpaceMax: true,
  paraSpaceMaxAtPages: true,
});

/** A master or follow frame; offsets address the visible paragraph text. */
export class SwTextFrame extends SwContentFrame {
  #para: SwParaPortion | undefined;
  /** Original text frames take bidi from their paragraph owner and derive vertical flags. Current Writer view represents paged, non-draft layout. @param vertical - Which flag group is requested. @returns Nothing. */
  protected override CheckDirection(vertical: boolean): void {
    this.CheckDir(
      (this.merged?.paragraphProperties ?? this.GetTextNodeFirst())
        .GetSwAttrSet()
        .GetFrameDir()
        .GetValue(),
      vertical,
      true,
      false,
    );
  }
  /** Original bidi flag reset and complete repaint when the native direction item changes. @param source - Original notifying owner. @param hint - Actual model notification. @returns Nothing. */
  protected override SwClientNotify(source: SwModify, hint: SwModelHint): void {
    super.SwClientNotify(source, hint);
    if (
      (hint.kind === "legacy-modify" && (hint.m_pNew ?? hint.m_pOld)?.Which() === RES_FRAMEDIR) ||
      (hint.kind === "attr-set-change" &&
        hint.m_pNew?.GetChgSet().GetItemIfSet(RES_FRAMEDIR, false) !== undefined) ||
      hint.kind === "format-change" ||
      hint.kind === "format-inheritance-changed"
    ) {
      this.SetDerivedR2L(false);
      this.CheckDirChange();
      this.SetCompletePaint();
    }
  }
  /** Registers the original node and retains the browser device fragment fields. @param node - Original text owner. @param nodeId - Device projection identity. @param start - Frame start. @param end - Frame end. @param topSpacing - Frame spacing. @param lines - Device-shaped lines. @param sibling - Existing native frame supplying the original root. @param hidden - Whether the original frame has zero height and skips paint. @param merged - Visible merged paragraph, when tracked deletions are hidden. @param flyBottomSpacing - Portion of the frame below the last visual line due to its anchored objects. @returns Frame. */
  public constructor(
    node: SwTextNode,
    public readonly nodeId: string,
    public readonly start: number,
    public readonly end: number,
    public readonly topSpacing: number,
    private readonly lines: readonly SwTextLine[],
    sibling?: SwFrame,
    private readonly hidden = false,
    private readonly merged?: MergedPara,
    public readonly flyBottomSpacing = 0,
  ) {
    super(node, sibling);
    this.mnFrameType = SwFrameType.Txt;
    this.#para = createSwParaPortion(lines);
  }
  /** Returns the measured device lines of this master or follow. @returns Physical lines, including their optional fly-separated spans. */
  public GetDeviceTextLines(): readonly SwTextLine[] {
    return this.lines;
  }
  /** Reads the native visible text mapping. @returns Merged paragraph or absence. */
  public GetMergedPara(): MergedPara | undefined {
    return this.merged;
  }
  /** Reports field-induced hidden layout state. @returns Whether this frame skips formatting and paint. */
  public IsHiddenNow(): boolean {
    return this.hidden;
  }
  /** Resolves the original first node in the represented frame. @returns Original registered text owner. */
  public GetTextNodeFirst(): SwTextNode {
    return this.GetDep() as SwTextNode;
  }
  /** Reads the visible text represented by the frame. @returns Original node text. */
  public GetText(): string {
    return this.merged?.text ?? this.GetTextNodeFirst().GetText();
  }
  /** Maps represented view text into the original node and index. @param index - Frame text index. @returns Original node and UTF-16 index. */
  public MapViewToModel(index: number): readonly [SwTextNode, number] {
    return this.merged?.MapViewToModel(index) ?? [this.GetTextNodeFirst(), index];
  }
  /** Creates the actual registered model position from a native view index. @param index - Frame text index. @returns Original native position requiring release. */
  public MapViewToModelPos(index: number): SwPosition {
    const [node, offset] = this.MapViewToModel(index);
    return new SwPosition(node, offset);
  }
  /** Maps a model node and index to frame text. @param node - Native model node. @param index - Original content index. @returns Frame text index. */
  public MapModelToView(node: SwTextNode, index: number): number {
    return this.merged?.MapModelToView(node, index) ?? index;
  }
  /** Maps an actual model position into frame text. @param position - Native model position. @returns Frame text index. */
  public MapModelToViewPos(position: SwPosition): number {
    return this.MapModelToView(position.GetNode() as SwTextNode, position.GetContentIndex());
  }
  /** Reads the original native paragraph first-line object. @returns Paragraph or missing formatting. */
  public GetPara(): SwParaPortion | undefined {
    return this.#para;
  }
  /** Replaces the original native paragraph cache and returns its previous owner, including clearing on missing input. @param para - New native paragraph or empty ownership. @returns Previous original paragraph cache. */
  public SetPara(para: SwParaPortion | undefined): SwParaPortion | undefined {
    const previous = this.#para;
    this.#para = para;
    return previous;
  }
  /** Reads the native fragment offset in visible paragraph coordinates. @returns Original text offset. */
  public GetOffset(): number {
    return this.start;
  }
  /** Resolves the original follow at a model position using native right-margin affinity. @param position - Actual native text position. @returns Original frame owning the boundary. */
  public GetFrameAtPos(position: SwPosition): SwTextFrame {
    const offset = this.MapModelToViewPos(position);
    let frame = this.flow.m_rThis as SwTextFrame;
    while (frame.GetFollow() !== undefined) {
      const follow = frame.GetFollow() as SwTextFrame;
      if (
        offset > follow.GetOffset() ||
        (offset === follow.GetOffset() && !SwTextCursor.IsRightMargin())
      )
        frame = follow;
      else break;
    }
    return frame;
  }
  /** Calculates character scale from the unscaled selection and actual formatted line. @param start - Selection start in frame coordinates. @param end - Selection end in the same text node. @returns Native percentage when the device can measure the selection. */
  public GetScalingOfSelectedText(start: number, end: number): number | undefined {
    const line = this.GetPara() ? new SwTextIter(this, new SwTextSizeInfo(this)) : undefined;
    return GetScalingOfSelectedText(
      this.GetTextNodeFirst(),
      start,
      end,
      /** Finds the formatted line containing the first affected character. @param offset - Native frame position. @returns Measured line height or undefined. */
      (offset) => {
        line?.CharToLine(offset);
        return line?.GetCurr().GetRealHeight();
      },
    );
  }
  /** Moves to the current visual line start. @param pam - Native cursor. @returns Admission result. */
  public LeftMargin(pam: SwPaM): boolean {
    return MoveTextFrameMargin(this, pam, true);
  }
  /** Moves to the current visual line end. @param pam - Native cursor. @param api - Include soft-line trailing spaces. @returns Admission result. */
  public RightMargin(pam: SwPaM, api = false): boolean {
    return MoveTextFrameMargin(this, pam, false, api);
  }
}

/** Writer's adjacent paragraph spacing, with contextual suppression for equal styles. @param previous - Preceding text frame input. @param current - Current text frame input. @param settings - Document spacing flags. @returns Gap in twips. */
export function getSwTextFrameGap(
  previous: Omit<SwTextFrameInput, "node"> | undefined,
  current: Omit<SwTextFrameInput, "node">,
  settings: SwTextFrameSettings = DEFAULT_SW_TEXT_FRAME_SETTINGS,
): number {
  if (previous === undefined) return settings.paraSpaceMaxAtPages ? current.upperSpacing : 0;
  const sameStyle = previous.style === current.style;
  if (sameStyle && previous.contextualSpacing && current.contextualSpacing) return 0;
  if (settings.paraSpaceMax) return previous.lowerSpacing + current.upperSpacing;
  const lower = sameStyle && previous.contextualSpacing ? 0 : previous.lowerSpacing;
  const upper = sameStyle && current.contextualSpacing ? 0 : current.upperSpacing;
  return Math.max(lower, upper);
}

/** Makes one frame from a consecutive range of measured lines. @param input - Source text node lines. @param firstLine - First line index. @param lastLine - Last line index. @param topSpacing - Gap before the frame. @param sibling - Existing native frame supplying the original root. @param flyBottomSpacing - Additional frame extent below the last line. @returns Master or follow frame. */
export function makeSwTextFrame(
  input: SwTextFrameInput,
  firstLine: number,
  lastLine: number,
  topSpacing: number,
  sibling?: SwFrame,
  flyBottomSpacing = 0,
): SwTextFrame {
  const first = input.lines[firstLine];
  const last = input.lines[lastLine];
  if (first === undefined || last === undefined || lastLine < firstLine)
    throw new Error("Writer text frames require a non-empty consecutive line range.");
  return new SwTextFrame(
    input.node,
    input.id,
    first.start,
    last.end,
    topSpacing,
    input.lines.slice(firstLine, lastLine + 1),
    sibling,
    false,
    input.merged,
    flyBottomSpacing,
  );
}

/** One actual device-measured master or follow fragment of the same original text owner. */
export interface SwCursorTextFrameMeasurement {
  readonly start: number;
  readonly end: number;
  readonly lines: readonly SwTextLine[];
}

/** Borrows native layout clients or creates a device-measured master and follows for a text occurrence. @param node - Original first model node. @param fragments - Mounted visual fragments. @param formatted - Current page-formatted clients. @param sibling - Frame providing the owning root. @param merge - Merged visible paragraph, if any. @returns Original or newly registered frames. */
export function createSwCursorTextFrames(
  node: SwTextNode,
  fragments: readonly SwCursorTextFrameMeasurement[],
  formatted: readonly SwTextFrame[],
  sibling: SwFrame,
  merge?: MergedPara,
): readonly SwTextFrame[] {
  const body = formatted.filter(
    /** Selects the current node's actual live formatted occurrences. @param frame - Native formatter client. @returns Whether owned. */
    (frame) => frame.GetTextNodeFirst() === node && !frame.IsInDtor(),
  );
  let frames: readonly SwTextFrame[];
  if (body.length > 0) {
    const claimed = new Set<SwTextFrame>();
    const matches = fragments.map(
      /** Resolves each original occurrence once, including equal native source spans. @param fragment - Current device fragment. @returns Borrowed original frame or stale projection. */
      (fragment) => {
        const frame = body.find(
          /** Matches one unclaimed original source fragment. @param candidate - Original formatter client. @returns Whether it represents this occurrence. */
          (candidate) =>
            !claimed.has(candidate) &&
            candidate.start === fragment.start &&
            candidate.end === fragment.end,
        );
        if (frame !== undefined) claimed.add(frame);
        return frame;
      },
    );
    if (
      matches.every(
        /** Rejects stale mounted spans without registering duplicate body clients. @param frame - Original match. @returns Whether current. */
        (frame) => frame !== undefined,
      )
    ) {
      frames = matches as readonly SwTextFrame[];
      for (let index = 0; index < frames.length; index++)
        (frames[index] as SwTextFrame).SetPara(
          createSwParaPortion((fragments[index] as SwCursorTextFrameMeasurement).lines),
        );
    } else frames = [];
  } else {
    frames = fragments.map(
      /** Creates native clients only for genuinely unformatted content. @param fragment - Actual device geometry. @returns Original frame. */
      (fragment) =>
        new SwTextFrame(
          node,
          String(node.GetIndex()),
          fragment.start,
          fragment.end,
          0,
          fragment.lines,
          sibling,
          false,
          merge,
        ),
    );
    for (let index = 1; index < frames.length; index++)
      (frames[index - 1] as SwTextFrame).SetFollow(frames[index]);
  }
  return frames;
}

/** Links original node fragments after pagination or native identity reconciliation. @param pages - Ordered original physical fragments. @returns Nothing. */
export function linkTextFrameFollows(pages: readonly (readonly SwTextFrame[])[]): void {
  for (const page of pages) for (const frame of page) frame.SetFollow(undefined);
  const previous = new Map<SwTextNode, SwTextFrame>();
  for (const page of pages)
    for (const frame of page) {
      const node = frame.GetTextNodeFirst(),
        predecessor = previous.get(node);
      if (predecessor !== undefined) predecessor.SetFollow(frame);
      previous.set(node, frame);
    }
}

/** Determines whether the original node's text is represented by an earlier frame. @param input - Layout input. @returns Whether this node has no separate visible frame. */
export function isMergedContinuation(input: SwTextFrameInput | undefined): boolean {
  return input?.merged !== undefined && input.merged.first !== input.node;
}

/** Resolves a native paragraph anchor to the visible frame's input index. @param paragraphs - Ordered layout inputs. @param index - Original paragraph anchor. @returns Visible master anchor. */
export function getSwTextFrameAnchor(
  paragraphs: readonly SwTextFrameInput[],
  index: number,
): number {
  const merge = paragraphs[index]?.merged;
  if (!merge || merge.first === paragraphs[index]?.node) return index;
  return paragraphs.findIndex(
    /** Locates the visible master. @param paragraph - Original input. @returns Whether it owns the frame. */
    (paragraph) => paragraph.node === merge.first,
  );
}

/** Builds the represented native paragraph/line cache once from the existing device-line contract; full native formatting remains unported. @param lines - Original measured line lengths and heights. @returns Actual native paragraph cache or missing formatting. */
export function createSwParaPortion(lines: readonly SwTextLine[]): SwParaPortion | undefined {
  if (lines[0] === undefined) return undefined;
  const para = new SwParaPortion();
  let current: SwLineLayout = para;
  for (let index = 0; index < lines.length; index++) {
    const line = lines[index] as SwTextLine;
    current.SetLen(line.end - line.start);
    current.SetRealHeight(line.height);
    if (index + 1 < lines.length) {
      const next = new SwLineLayout();
      current.SetNext(next);
      current = next;
    }
  }
  return para;
}
