/** @fileoverview Native SwPageDesc frame-format and use/follow ownership from pagedesc.cxx; immutable geometry is only a browser projection of canonical pooled items. */
import {
  getActivePageStory,
  getPageFrameBorderSpace,
  getPageFrameMargins,
  SwFrameFormat,
} from "./atrfrm";
import { SvxNumberType } from "../../../../editeng/source/items/numitem";
import type { SvxNumType } from "../../../../editeng/inc/svxenum";
import { FormatBodyTextGrid } from "./pagechg";
import type { SwFormatHeader, SwFormatFooter } from "../../../inc/fmthdft";
import { SwPoolFormatId } from "../../../inc/poolfmt";
import { SfxItemSet } from "../../../../svl/source/items/itemset";
import {
  RES_LR_SPACE,
  RES_FRM_SIZE,
  RES_UL_SPACE,
  RES_BOX,
  RES_BACKGROUND,
  RES_FRAMEDIR,
  RES_SHADOW,
} from "../../../inc/hintids";
import { BorderLineStyle } from "../../../../offapi/com/sun/star/table/BorderLineStyle";
import {
  getConfiguredSystemUILanguage,
  isRightToLeft,
} from "../../../../i18nlangtag/source/isolang/mslangid";
import type { SwDoc } from "../doc/doc";
import { BroadcastingModify, SwClient } from "../../../inc/calbck";
import type { SwTextFormatColl } from "../doc/fmtcol";
import { SwRegisterItem } from "../para/paratr";
import type { SwFindNearestNode } from "../../../inc/hints";
import { SwFrameSize } from "../../../inc/fmtfsize";
import { SvxLRSpaceItem, SvxIndentValue } from "../../../../editeng/inc/lrspitem";
import { PaperInfo } from "../../../../i18nutil/inc/paper";
import { SvxPaperInfo } from "../../../../editeng/inc/paperinf";
import { preparePlatformLocale } from "../../../../i18nlangtag/source/isolang/insys.locale";
import {
  MeasurementSystem,
  getMeasurementSystemEnum,
} from "../../../../unotools/source/i18n/localedatawrapper";

/** Immutable physical page geometry. All distances use Writer twips. */
export interface WriterPageDescriptorValue {
  readonly bottomMargin: number;
  readonly height: number;
  readonly landscape: boolean;
  readonly leftMargin: number;
  readonly name: string;
  readonly rightMargin: number;
  readonly topMargin: number;
  readonly width: number;
}

/** Original page usage and sharing flags. */
export enum UseOnPage {
  NONE = 0,
  Left = 1,
  Right = 2,
  All = 3,
  Mirror = 7,
  HeaderShare = 0x40,
  FooterShare = 0x80,
  FirstShare = 0x100,
  NoHeaderShare = 0xffbf,
  NoFooterShare = 0xff7f,
  NoFirstShare = 0xfeff,
}

/** Native page-owned footnote geometry and separator attributes. Physical distances use twips. */
export interface SwPageFootnoteInfo {
  readonly maxHeight: number;
  readonly lineStyle: BorderLineStyle;
  readonly lineColor: number;
  readonly relativeWidth: number;
  readonly adjustment: 0 | 1 | 2;
  readonly lineWidth: number;
  readonly topDistance: number;
  readonly bottomDistance: number;
}

/** Original separator geometry defaults used by page styles and transport. */
const defaultPageFootnoteInfo: SwPageFootnoteInfo = Object.freeze({
  maxHeight: 0,
  lineStyle: BorderLineStyle.SOLID,
  lineColor: 0,
  relativeWidth: 0.25,
  adjustment: 0,
  lineWidth: 10,
  topDistance: 57,
  bottomDistance: 57,
});

/** Constructs the original footnote defaults for the current application writing direction. @returns Native defaults. */
export function getDefaultPageFootnoteInfo(): SwPageFootnoteInfo {
  return isRightToLeft(getConfiguredSystemUILanguage())
    ? Object.freeze({ ...defaultPageFootnoteInfo, adjustment: 2 })
    : defaultPageFootnoteInfo;
}

/** Compares all native footnote settings, including geometry and separator attributes. @param left - Current settings. @param right - Candidate settings. @returns Whether equal. */
export function equalPageFootnoteInfo(
  left: SwPageFootnoteInfo,
  right: SwPageFootnoteInfo,
): boolean {
  return (
    left.maxHeight === right.maxHeight &&
    left.lineWidth === right.lineWidth &&
    left.lineStyle === right.lineStyle &&
    left.lineColor === right.lineColor &&
    left.relativeWidth === right.relativeWidth &&
    left.adjustment === right.adjustment &&
    left.topDistance === right.topDistance &&
    left.bottomDistance === right.bottomDistance
  );
}

/** Native page descriptor owns four independent frame formats in the document pool. */
export class SwPageDesc extends BroadcastingModify {
  /** Queries all four original page-format owners in native order, stopping on the first false result. @param info - Borrowed nearest-node query. @returns Whether traversal may continue. */
  public override GetInfo(info: SwFindNearestNode): boolean {
    if (!this.m_Master.GetInfo(info)) return false;
    if (!this.m_Left.GetInfo(info)) return false;
    if (!this.m_FirstMaster.GetInfo(info)) return false;
    return this.m_FirstLeft.GetInfo(info);
  }
  private readonly m_Master: SwFrameFormat;
  private readonly m_Left: SwFrameFormat;
  private readonly m_FirstMaster: SwFrameFormat;
  private readonly m_FirstLeft: SwFrameFormat;
  private m_StyleName: string;
  private m_pFollow: SwPageDesc;
  private m_pTextFormatColl: SwTextFormatColl | undefined;
  private readonly registerDepend = new SwClient(
    /** Detaches the page reference when its original style dies. @param _source - Original style. @param hint - Broadcast hint. @returns Nothing. */
    (_source, hint) => {
      if (hint.kind === "object-dying") {
        this.registerDepend.EndListeningAll();
        this.m_pTextFormatColl = undefined;
      }
    },
  );
  private readonly m_NumType = new SvxNumberType();
  private m_IsLandscape = false;
  private m_IsHidden = false;
  private m_FootnoteInfo = getDefaultPageFootnoteInfo();

  /** Reads the page-owned native footnote separator geometry. @returns Separator geometry. */
  public GetFootnoteInfo(): SwPageFootnoteInfo {
    return this.m_FootnoteInfo;
  }

  /** Replaces the native footnote separator geometry. @param value - Separator geometry. @returns Nothing. */
  public SetFootnoteInfo(value: SwPageFootnoteInfo): void {
    this.m_FootnoteInfo = Object.freeze({ ...value });
  }
  private readonly stashedStoryFormats = new Map<number, SwFormatHeader | SwFormatFooter>();
  private m_eUse: UseOnPage =
    UseOnPage.All | UseOnPage.HeaderShare | UseOnPage.FooterShare | UseOnPage.FirstShare;
  /** Original copy constructor. @param source - Descriptor. @returns Descriptor. */ constructor(
    source: SwPageDesc,
  );
  /** Original name/parent/document constructor. @param name - Name. @param parent - Parent frame. @param doc - Owning document. @returns Descriptor. */ constructor(
    name: string,
    parent: SwFrameFormat | undefined,
    doc: SwDoc,
  );
  /** Binds native constructor overloads without a second page-geometry owner. @param source - Name or copied descriptor. @param parent - Parent frame. @param doc - Owning document. @returns Descriptor. */
  constructor(source: string | SwPageDesc, parent?: SwFrameFormat, doc?: SwDoc) {
    super();
    this.m_StyleName = typeof source === "string" ? source : source.GetName();
    const document = typeof source === "string" ? doc : source.GetMaster().GetDoc();
    if (!document) throw new Error("SwPageDesc native document reference is missing.");
    const frame =
      /** Copies the actual native frame's direct item set and derivation. @param original - Optional copied frame. @returns Frame. */ (
        original?: SwFrameFormat,
      ): SwFrameFormat => {
        const result = new SwFrameFormat(
          document.GetAttrPool(),
          original?.GetName() ?? this.m_StyleName,
          undefined,
          original ? (original.DerivedFrom() as SwFrameFormat | undefined) : parent,
        );
        if (original) {
          result.SetFormatAttrSet(original.GetAttrSet());
          result.SetPoolFormatId(original.GetPoolFormatId());
          result.SetAuto(original.IsAuto());
        }
        return result;
      };
    this.m_Master = frame(typeof source === "string" ? undefined : source.GetMaster());
    this.m_Left = frame(typeof source === "string" ? undefined : source.GetLeft());
    this.m_FirstMaster = frame(typeof source === "string" ? undefined : source.GetFirstMaster());
    this.m_FirstLeft = frame(typeof source === "string" ? undefined : source.GetFirstLeft());
    this.m_pFollow = typeof source === "string" ? this : source.m_pFollow;
    if (typeof source !== "string") {
      this.m_IsLandscape = source.m_IsLandscape;
      this.m_IsHidden = source.IsHidden();
      this.SetFootnoteInfo(source.GetFootnoteInfo());
      this.SetNumType(source.GetNumType().GetNumberingType());
      this.m_eUse = source.m_eUse;
      this.CopyStashedStoryFormats(source);
      this.SetRegisterFormatColl(source.GetRegisterFormatColl());
    }
  }
  /** Returns the native style visibility flag. @returns Whether hidden. */
  public IsHidden(): boolean {
    return this.m_IsHidden;
  }

  /** Changes visibility without replacing any of the physical page formats. @param hidden - Native flag. @returns Nothing. */
  public SetHidden(hidden: boolean): void {
    this.m_IsHidden = hidden;
  }

  /** Checks the physical pages attached to this descriptor. @returns Whether the live layout uses the style. */
  public IsUsed(): boolean {
    return (
      this.m_Master
        .GetDoc()
        .getIDocumentLayoutAccess()
        .GetCurrentLayout()
        ?.GetFormattedPages()
        .some(
          /** Tests the physical page side against the style name. @param page - Formatted page. @returns Whether it uses this descriptor. */ (
            page,
          ) => page.descriptor.name === this.GetName(),
        ) ?? false
    );
  }

  /** Borrows the original page numbering type. @returns Native numbering owner. */
  public GetNumType(): Readonly<SvxNumberType> {
    return this.m_NumType;
  }

  /** Applies the descriptor's original format independently of physical geometry. @param value - Native numbering type. @returns Nothing. */
  public SetNumType(value: SvxNumType): void {
    this.m_NumType.SetNumberingType(value);
  }

  /** Follows the live style used to compute page line-spacing metrics. @param format - Document-owned reference paragraph style. @returns Nothing. */
  public SetRegisterFormatColl(format?: SwTextFormatColl): void {
    if (format === this.m_pTextFormatColl) return;
    this.registerDepend.EndListeningAll();
    this.m_pTextFormatColl = format;
    if (format) this.registerDepend.RegisterToModify(format);
  }

  /** Returns the reference only while the original registration is live. @returns Paragraph style or absence. */
  public GetRegisterFormatColl(): SwTextFormatColl | undefined {
    return this.registerDepend.GetRegisteredIn() === this.m_pTextFormatColl
      ? this.m_pTextFormatColl
      : undefined;
  }

  /** Original descriptor pool identity is owned by the master format. @returns Native ID. */
  GetPoolFormatId(): SwPoolFormatId {
    return this.m_Master.GetPoolFormatId();
  }
  /** Original master-owned pool identity mutation. @param id - Native ID. @returns Nothing. */
  SetPoolFormatId(id: SwPoolFormatId): void {
    this.m_Master.SetPoolFormatId(id);
  }
  /** Original Mirror changes only left margins and copies the native represented effective frame items; drawing fills and text grid are not added to its source list. @returns Nothing. */
  Mirror(): void {
    const margin = new SvxLRSpaceItem(RES_LR_SPACE),
      source = this.m_Master.GetLRSpace(),
      items = new SfxItemSet(
        this.m_Master.GetAttrSet().GetPool(),
        this.m_Master.GetAttrSet().GetRanges(),
      );
    margin.SetLeft(source.GetRight());
    margin.SetRight(source.GetLeft());
    margin.SetRightGutterMargin(source.GetGutterMargin());
    try {
      items.Put(margin);
      for (const which of [
        RES_FRM_SIZE,
        RES_UL_SPACE,
        RES_BOX,
        RES_BACKGROUND,
        RES_SHADOW,
        RES_FRAMEDIR,
      ])
        items.Put(this.m_Master.GetAttrSet().Get(which));
      this.m_Left.SetFormatAttrSet(items);
    } finally {
      items.Dispose();
      margin.Dispose();
    }
  }
  /** Looks up a detached story using its variant and header/footer identity. @param key - Native story slot. @returns Held story item, if any. */
  GetStashedStoryFormat(key: number): SwFormatHeader | SwFormatFooter | undefined {
    return this.stashedStoryFormats.get(key);
  }

  /** Keeps one native story registered while the visible page variant shares a different section. @param key - Native story slot. @param item - Story item, or undefined to remove the hold. @returns Nothing. */
  StashStoryFormat(key: number, item?: SwFormatHeader | SwFormatFooter): void {
    const existing = this.stashedStoryFormats.get(key);
    if (item === existing) return;
    const copy = item?.Clone();
    if (copy) this.stashedStoryFormats.set(key, copy);
    else this.stashedStoryFormats.delete(key);
    existing?.Dispose();
  }

  /** Transfers the reference ownership of stored page variants between descriptors. @param source - Borrowed descriptor. @returns Nothing. */
  CopyStashedStoryFormats(source: SwPageDesc): void {
    if (source === this) return;
    for (const [key, item] of source.stashedStoryFormats) this.StashStoryFormat(key, item);
    for (const key of this.stashedStoryFormats.keys())
      if (!source.stashedStoryFormats.has(key)) this.StashStoryFormat(key);
  }

  /** Native master format. @returns Frame. */ GetMaster(): SwFrameFormat {
    return this.m_Master;
  }
  /** Native left format. @returns Frame. */ GetLeft(): SwFrameFormat {
    return this.m_Left;
  }
  /** Native first master format. @returns Frame. */ GetFirstMaster(): SwFrameFormat {
    return this.m_FirstMaster;
  }
  /** Native first left format. @returns Frame. */ GetFirstLeft(): SwFrameFormat {
    return this.m_FirstLeft;
  }
  /** Original page name. @returns Name. */ GetName(): string {
    return this.m_StyleName;
  }
  /** Native registered-name uniqueness and unregistered-copy naming; frame-format names remain independent. @param name - New name. @returns Success. */ SetName(
    name: string,
  ): boolean {
    // The existing document collection binds m_pdList without another page index.
    const list = this.m_Master.GetDoc()["pageDescs"] as readonly SwPageDesc[] | undefined;
    if (
      list?.includes(this) &&
      list.some(
        /** Finds a competing registered identity. @param page - Page. @returns Collision. */ (
          page,
        ) => page !== this && page.GetName() === name,
      )
    )
      return false;
    this.m_StyleName = name;
    return true;
  }
  /** Original page orientation. @returns Flag. */ GetLandscape(): boolean {
    return this.m_IsLandscape;
  }
  /** Original orientation setter, independent of dimensions. @param value - Flag. @returns Nothing. */ SetLandscape(
    value: boolean,
  ): void {
    this.m_IsLandscape = value;
  }
  /** Original follow selection; null restores self-follow. @param follow - Descriptor or null. @returns Nothing. */ SetFollow(
    follow: SwPageDesc | null,
  ): void {
    this.m_pFollow = follow ?? this;
  }
  /** Original follow pointer. @returns Descriptor. */ GetFollow(): SwPageDesc {
    return this.m_pFollow;
  }
  /** Original first header/footer sharing bit, independent of page-side usage. @returns Sharing flag. */
  IsFirstShared(): boolean {
    return Boolean(this.m_eUse & UseOnPage.FirstShare);
  }
  /** Original even-page header sharing flag. @returns Whether left pages share the master header. */
  IsHeaderShared(): boolean {
    return Boolean(this.m_eUse & UseOnPage.HeaderShare);
  }
  /** Original even-page footer sharing flag. @returns Whether left pages share the master footer. */
  IsFooterShared(): boolean {
    return Boolean(this.m_eUse & UseOnPage.FooterShare);
  }
  /** Preserves unrelated page usage flags. @param shared - Even-page header sharing. @returns Nothing. */
  ChgHeaderShare(shared: boolean): void {
    if (shared) this.m_eUse |= UseOnPage.HeaderShare;
    else this.m_eUse &= UseOnPage.NoHeaderShare;
  }
  /** Preserves unrelated page usage flags. @param shared - Even-page footer sharing. @returns Nothing. */
  ChgFooterShare(shared: boolean): void {
    if (shared) this.m_eUse |= UseOnPage.FooterShare;
    else this.m_eUse &= UseOnPage.NoFooterShare;
  }
  /** Original first-page sharing mutation preserves every other use flag. @param value - Sharing flag. @returns Nothing. */
  ChgFirstShare(value: boolean): void {
    if (value) this.m_eUse |= UseOnPage.FirstShare;
    else this.m_eUse &= UseOnPage.NoFirstShare;
  }
  /** Original complete page usage bits. @returns Flags. */ ReadUseOn(): UseOnPage {
    return this.m_eUse;
  }
  /** Original complete flag assignment. @param value - Flags. @returns Nothing. */ WriteUseOn(
    value: UseOnPage,
  ): void {
    this.m_eUse = value & 0xffff;
  }
  /** Native page usage excludes sharing flags. @returns Usage. */ GetUseOn(): UseOnPage {
    return this.m_eUse & UseOnPage.NoHeaderShare & UseOnPage.NoFooterShare & UseOnPage.NoFirstShare;
  }
  /** Original page usage assignment retains existing sharing bits. @param value - Usage. @returns Nothing. */ SetUseOn(
    value: UseOnPage,
  ): void {
    this.m_eUse =
      ((this.m_eUse & (UseOnPage.HeaderShare | UseOnPage.FooterShare | UseOnPage.FirstShare)) |
        value) &
      0xffff;
  }
  /** Projects canonical master items for existing browser geometry consumers. @returns Immutable twip geometry. */ GetValue(): WriterPageDescriptorValue {
    const size = this.m_Master.GetFrameSize(),
      lr = this.m_Master.GetLRSpace(),
      ul = this.m_Master.GetULSpace();
    return Object.freeze({
      name: this.m_StyleName,
      width: size.GetWidth(),
      height: size.GetHeight(),
      landscape: this.m_IsLandscape,
      leftMargin: lr.ResolveLeft(),
      rightMargin: lr.ResolveRight(),
      topMargin: ul.GetUpper(),
      bottomMargin: ul.GetLower(),
    });
  }
  /** Existing atomic browser geometry ingress updates the four native frames after validation; no parallel geometry fields are retained. @param value - Geometry. @returns Nothing. */ SetValue(
    value: WriterPageDescriptorValue,
  ): void {
    const next = validateWriterPageDescriptor(value, true);
    if (!this.SetName(next.name)) throw new Error("Writer page descriptor name already exists.");
    this.m_IsLandscape = next.landscape;
    for (const frame of [this.m_Master, this.m_Left, this.m_FirstMaster, this.m_FirstLeft]) {
      const size = frame.GetFrameSize().Clone();
      size.SetWidth(next.width);
      size.SetHeight(next.height);
      size.SetHeightSizeType(SwFrameSize.Fixed);
      frame.SetFormatAttr(size);
      const lr = frame.GetLRSpace().Clone();
      lr.SetLeft(SvxIndentValue.twips(next.leftMargin));
      lr.SetRight(SvxIndentValue.twips(next.rightMargin));
      frame.SetFormatAttr(lr);
      const ul = frame.GetULSpace().Clone();
      ul.SetUpper(next.topMargin);
      ul.SetLower(next.bottomMargin);
      frame.SetFormatAttr(ul);
    }
  }
  /** Existing browser value-copy binding rebases self-follow after native copy construction; native MakePageDesc uses the original constructor directly. @returns Clone. */ Clone(): SwPageDesc {
    const copy = new SwPageDesc(this);
    if (this.m_pFollow === this) copy.SetFollow(null);
    return copy;
  }
  /** Releases actual frame-format clients before the descriptor notifier. @returns Nothing. */ override DisposeModify(): void {
    this.SetRegisterFormatColl();
    for (const frame of [this.m_FirstLeft, this.m_FirstMaster, this.m_Left, this.m_Master])
      frame.DisposeModify();
    for (const key of this.stashedStoryFormats.keys()) this.StashStoryFormat(key);
    super.DisposeModify();
  }
}

/** Applies the original register reference and turns on register participation on its paragraph style. @param page - Actual page descriptor. @param reference - Canonical paragraph style. @returns Nothing. */
export function applyPageRegisterReference(page: SwPageDesc, reference: SwTextFormatColl): void {
  const register = new SwRegisterItem(true);
  try {
    reference.SetFormatAttr(register);
    page.SetRegisterFormatColl(reference);
  } finally {
    register.Dispose();
  }
}

/** Resolves the area available to the body between borders and stories. @param page - Actual page descriptor. @param master - Original selected page format. @returns Absolute physical body geometry. */
export function getPageBodyGeometry(
  page: SwPageDesc,
  master = page.GetMaster(),
): WriterPageDescriptorValue {
  const value = page.GetValue();
  const size = master.GetFrameSize();
  const margins = getPageFrameMargins(master);
  const border = getPageFrameBorderSpace(master);
  return {
    ...value,
    width: size.GetWidth(),
    height: size.GetHeight(),
    topMargin:
      margins.top +
      border.top +
      (getActivePageStory(master, true)?.GetFrameSize().GetHeight() ?? 0),
    bottomMargin:
      margins.bottom +
      border.bottom +
      (getActivePageStory(master, false)?.GetFrameSize().GetHeight() ?? 0),
    leftMargin: margins.left + border.left,
    rightMargin: margins.right + border.right,
  };
}

/** Formats the native body print area using the grid and document compatibility policy. @param page - Actual page descriptor. @param document - Original document settings and paper mode owner. @param master - Original selected page format. @returns Absolute body print geometry. */
export function formatPageBodyGeometry(
  page: SwPageDesc,
  document: SwDoc,
  master = page.GetMaster(),
): WriterPageDescriptorValue {
  const body = getPageBodyGeometry(page, master);
  if (document.GetDocumentSettingManager().get("MS_WORD_COMP_GRID_METRICS")) return body;
  const grid = master.GetTextGrid();
  const insets = FormatBodyTextGrid(
    body.width - body.leftMargin - body.rightMargin,
    body.height - body.topMargin - body.bottomMargin,
    grid,
    document.IsSquaredPageMode(),
    master.GetFrameDir().GetValue(),
  );
  return insets
    ? {
        ...body,
        topMargin: body.topMargin + insets.top,
        bottomMargin: body.bottomMargin + insets.bottom,
        leftMargin: body.leftMargin + insets.left,
        rightMargin: body.rightMargin + insets.right,
      }
    : body;
}

/** Native docdesc locale/paper defaults exposed as geometry for browser reset without creating detached core objects. @param locale - Locale. @returns Geometry. */
export function getDefaultWriterPageDescriptorValue(locale: string): WriterPageDescriptorValue {
  const fields = preparePlatformLocale(locale.replaceAll("_", "-")),
    imperial = getMeasurementSystemEnum(fields) !== MeasurementSystem.Metric;
  const paper = PaperInfo.getDefaultPaperForLocale(fields),
    size = SvxPaperInfo.GetPaperSize(paper.getPaper());
  return Object.freeze({
    bottomMargin: imperial ? 1440 : 1134,
    height: size.Height(),
    landscape: false,
    leftMargin: imperial ? 1800 : 1134,
    name: "Standard",
    rightMargin: imperial ? 1800 : 1134,
    topMargin: imperial ? 1440 : 1134,
    width: size.Width(),
  });
}
/** Creates native page frames in the owning document pool, then applies original docdesc locale defaults. @param locale - Locale. @param doc - Owning document. @param name - Native descriptor name. @returns Descriptor. */
export function createDefaultWriterPageDescriptor(
  locale: string,
  doc: SwDoc,
  name = "Standard",
): SwPageDesc {
  const page = new SwPageDesc(name, doc.GetDfltFrameFormat(), doc);
  page.SetValue({ ...getDefaultWriterPageDescriptorValue(locale), name });
  return page;
}

/** Returns whether two page descriptor values are identical. @param left - First value. @param right - Second value. @returns Whether every field matches. */
export function equalWriterPageDescriptors(
  left: WriterPageDescriptorValue,
  right: WriterPageDescriptorValue,
): boolean {
  return Object.keys(left).every(
    /** Compares one stable field. @param key - Page value key. @returns Whether equal. */ (key) =>
      left[key as keyof WriterPageDescriptorValue] ===
      right[key as keyof WriterPageDescriptorValue],
  );
}

/** Validates Writer page geometry and returns a frozen copy. @param value - Candidate geometry. @param signedHorizontal - Whether native signed LR item values are allowed. @returns Validated immutable copy. */
export function validateWriterPageDescriptor(
  value: WriterPageDescriptorValue,
  signedHorizontal = false,
): WriterPageDescriptorValue {
  const dimensions = [value.width, value.height];
  const margins = [value.leftMargin, value.rightMargin, value.topMargin, value.bottomMargin];
  if (
    !dimensions.every(
      /** Validates one physical dimension. @param candidate - Twip length. @returns Whether valid. */ (
        candidate,
      ) => Number.isInteger(candidate) && candidate > 0,
    )
  )
    throw new Error("Writer page dimensions must be positive integer twips.");
  if (
    !margins.every(
      /** Validates one page margin. @param candidate - Twip length. @param side - Index of physical margin. @returns Whether valid. */ (
        candidate,
        side,
      ) => Number.isInteger(candidate) && (candidate >= 0 || (signedHorizontal && side < 2)),
    )
  )
    throw new Error("Writer page margins must be non-negative integer twips.");
  if (value.name.trim().length === 0) throw new Error("Writer page style name must not be empty.");
  return Object.freeze({
    bottomMargin: value.bottomMargin,
    height: value.height,
    landscape: value.landscape,
    leftMargin: value.leftMargin,
    name: value.name,
    rightMargin: value.rightMargin,
    topMargin: value.topMargin,
    width: value.width,
  });
}
