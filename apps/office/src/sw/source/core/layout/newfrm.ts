/** @fileoverview Creates Writer page frames from measured text-frame lines. */

import { IsTableTextHiddenByRedlines } from "../table/swtable-redline";
import { CollectPageFlyFrames } from "./flycnt";
import { AssertFlyPages, type SwPageFormatVariant } from "./pagechg";
import { UseOnPage, type WriterPageDescriptorValue } from "./pagedesc";
import type { SwFormatPageDesc } from "../attr/fmtpdsc";
import type { SfxInt16Item } from "../../../../svl/source/items/intitem";
import { RES_BREAK, RES_PAGEDESC } from "../../../inc/hintids";
import type { SwTextNode } from "../txtnode/ndtxt";
import {
  resolveSwListTextLeftMargin,
  resolveSwListFirstLineIndent,
} from "../txtnode/ndtxt-list-indent";
import type { SwDoc } from "../doc/doc";
import type { SwTable } from "../table/swtable";
import {
  SwTabFrame,
  createSwTableFrameInputs,
  type SwTableFrameMeasurement,
  type SwTableFrameInput,
  isSwTableFrameModelCurrent,
  type SwTablePrintArea,
} from "./tabfrm";
export type { SwTableFrameMeasurement } from "./tabfrm";
import { SwFrame, SwFrameType, SwLayoutFrame } from "./wsfrm";
import { SwFrameFormat, type SwFlyFrameFormat } from "./atrfrm";
import { CalcFlyTablePrintWidth } from "./fly";
import { SvxBoxItemLine } from "../../../../editeng/source/items/frmitems";
import { VertOrientation } from "../../../../offapi/com/sun/star/text/VertOrientation";
import {
  createSwTextFrameInputs,
  createSwCursorTextFrames,
  type SwCursorTextFrameMeasurement,
  getSwTextFrameGap,
  getSwTextFrameAnchor,
  isMergedContinuation,
  linkTextFrameFollows,
  makeSwTextFrame,
  projectSwLineNumbers,
  type SwLineNumberMark,
  SwTextFrame,
  type SwTextFrameInput,
  type SwTextFrameMeasurement,
  type SwTextFrameSettings,
  type SwTextLine,
} from "../text/txtfrm";
import type { SwLineNumberInfoValue } from "../../../inc/lineinfo";
import { CalcTextFlyBottomLine } from "../text/txtfly";
import { GetRedlineMerge, type MergedPara } from "../text/redlnitr";
import { GetRegisterLineOffset } from "../text/itrform2";
import {
  pageDescriptorEqual,
  layoutDescriptorEqual,
  textFrameSettingsEqual,
  lineNumberInfoEqual,
  measurementsMatchInputs,
  mergedParaEqual,
  textFrameInputEqual,
  textFrameEqual,
  tableMeasurementsEqual,
  tableFramesEqual,
} from "./newfrm-comparison";

/** One physical page and its ordered text-frame fragments. */
export interface SwPageFrame {
  readonly descriptor: WriterPageDescriptorValue;
  readonly number: number;
  readonly physicalNumber?: number;
  readonly numberRestart?: true;
  readonly empty?: true;
  readonly formatVariant?: SwPageFormatVariant;
  readonly textFrames: readonly SwTextFrame[];
  readonly tableFrames: readonly SwTableFrame[];
}

/** One table fragment placed in document flow on a physical page. */
export interface SwTableFrame {
  readonly nativeFrame?: SwTabFrame;
  readonly table: SwTable;
  readonly printArea: SwTablePrintArea;
  readonly firstRow: number;
  readonly lastRow: number;
  readonly afterParagraphIndex: number;
  readonly repeatedHeaderRows?: number;
  readonly fly?: SwFlyFrameFormat;
  readonly flyOffset?: number;
}

/** Writer text-frame print bounds relative to the page body's left edge, in twips. */
export interface SwTextPrintBounds {
  readonly left: number;
  readonly right: number;
}

/** Resolves first-line print bounds after paragraph/list indentation precedence. @param paragraph - Canonical text node. @param page - Physical page descriptor. @returns Writer-relative bounds. */
export function projectSwTextPrintBounds(
  paragraph: SwTextNode,
  page: WriterPageDescriptorValue,
): SwTextPrintBounds {
  const left =
    (resolveSwListTextLeftMargin(paragraph) ?? paragraph.GetParagraphTextLeftMargin()) +
    resolveSwListFirstLineIndent(paragraph);
  const width =
    page.width - page.leftMargin - page.rightMargin - paragraph.GetParagraphRightMargin() - left;
  // SwRect::dumpAsXmlAttributes uses inclusive Right(), including its zero-width case.
  return { left, right: width ? left + width - 1 : left };
}

/** Immutable descriptor graph supplied to DOM-neutral page-frame creation. */
export interface SwPageDescriptorLayout {
  readonly descriptors: readonly Readonly<{
    followName: string;
    value: WriterPageDescriptorValue;
    useOn?: UseOnPage;
    left?: WriterPageDescriptorValue;
    firstRight?: WriterPageDescriptorValue;
    firstLeft?: WriterPageDescriptorValue;
  }>[];
  readonly initialName: string;
}

/** Immutable result of one core formatting pass. */
export interface SwRootFrameSnapshot {
  readonly tableFrames: readonly SwTabFrame[];
  readonly revision: number;
  readonly pages: readonly SwPageFrame[];
  readonly lineNumbers: readonly (readonly (readonly SwLineNumberMark[])[])[];
  readonly virtualPageNumbers: boolean;
}

export type { SwCursorTextFrameMeasurement } from "../text/txtfrm";

/** Persistent Writer layout root owning page and text-frame identity over device measurements. */
export class SwRootFrame extends SwLayoutFrame {
  private measureLeadingTabs?: (node: SwTextNode, offset: number) => number;
  /** Binds the active text device for SwTextNode::GetWidthOfLeadingTabs. @param measure - Master frame inline distance in twips. @returns Detach device. */
  public SetLeadingTabMeasurement(
    measure: (node: SwTextNode, offset: number) => number,
  ): () => void {
    this.measureLeadingTabs = measure;
    return /** Releases only the original view. @returns Nothing. */ () => {
      if (this.measureLeadingTabs === measure) delete this.measureLeadingTabs;
    };
  }
  /** Gets the first non-space character position, or zero without a frame. @param node - Paragraph. @param offset - End of whitespace. @returns Twips. */
  public GetWidthOfLeadingTabs(node: SwTextNode, offset: number): number {
    return offset > 0 ? (this.measureLeadingTabs?.(node, offset) ?? 0) : 0;
  }
  private readonly cursorFrames = new Map<
    SwTextNode,
    {
      readonly text: string;
      readonly merge: MergedPara | undefined;
      readonly frames: readonly SwTextFrame[];
    }
  >();
  /** Installs the complete measured chain of one native text occurrence. @param node - Original text owner. @param fragments - Actual ordered master/follow device fragments. @returns Nothing. */
  public SetCursorTextFrames(
    node: SwTextNode,
    fragments: readonly SwCursorTextFrameMeasurement[],
  ): void {
    const merge = GetRedlineMerge(node);
    const owner = merge?.first ?? node;
    this.BindRootFormat(this.getDocument());
    const formatted =
      this.snapshot?.pages.flatMap(
        /** Borrows original snapshot frame clients, never projected replacements. @param page - Existing physical page. @returns Original frames. */
        (page) => page.textFrames,
      ) ?? [];
    const borrowed = new Set(formatted);
    const previous = this.cursorFrames.get(owner);
    for (const frame of previous?.frames ?? [])
      if (!borrowed.has(frame) && !frame.IsInDtor()) SwFrame.DestroyFrame(frame);
    this.cursorFrames.set(owner, {
      merge,
      text: merge?.text ?? owner.GetText(),
      frames: createSwCursorTextFrames(owner, fragments, formatted, this, merge),
    });
  }
  /** Temporary browser-device freshness admission while native Calc/text invalidation is unported; this never selects a frame and needs no published lease. @param node - Original content owner. @returns Whether original native query may proceed. */
  public IsCursorTextGeometryCurrent(node: SwTextNode): boolean {
    const document = this.getDocument(),
      merge = GetRedlineMerge(node),
      measured = this.cursorFrames.get(merge?.first ?? node);
    return (
      node.GetDoc() === document &&
      (measured === undefined
        ? this.snapshot === undefined ||
          this.lastModelRevision === document.GetDocumentStateManager().GetModelRevision()
        : measured.text === (merge?.text ?? node.GetText()) &&
          mergedParaEqual(merge, measured.merge))
    );
  }
  /** Resolves the current native cursor's measured frame without stale text geometry. @param node - Existing model text owner. @returns Current frame, or no valid measurement. */
  public GetCursorTextFrame(node: SwTextNode): SwTextFrame | undefined {
    const merge = GetRedlineMerge(node);
    const measured = this.cursorFrames.get(merge?.first ?? node);
    return node.GetDoc() === this.getDocument() &&
      measured?.text === (merge?.text ?? node.GetText()) &&
      mergedParaEqual(merge, measured.merge) &&
      measured.frames[0]?.IsInDtor() !== true
      ? measured.frames[0]
      : undefined;
  }
  /** Releases original text-frame clients before their view/document owners close. @returns Nothing. */
  public override DestroyImpl(): void {
    if (this.IsInDtor()) return;
    const format = this.GetFormat();
    format.DisposeModify();
    const frames = new Set<SwTextFrame>();
    for (const measured of this.cursorFrames.values())
      for (const frame of measured.frames) frames.add(frame);
    for (const page of this.snapshot?.pages ?? [])
      for (const frame of page.textFrames) frames.add(frame);
    for (const frame of frames) if (!frame.IsInDtor()) SwFrame.DestroyFrame(frame);
    this.cursorFrames.clear();
    for (const frame of this.snapshot?.tableFrames ?? []) SwFrame.DestroyFrame(frame);
    this.snapshot = undefined;
    this.deviceInputs = undefined;
    this.lastInputs = [];
    this.lastDocument = undefined;
    this.dirty = true;
    super.DestroyImpl();
  }
  private deviceInputs: Parameters<SwRootFrame["Format"]> | undefined;
  private dirty = true;
  private dirtyFrom = 0;
  private lastDocument: SwDoc | undefined;
  private lastModelRevision = -1;
  private lastMeasurementRevision = -1;
  private lastDescriptor: WriterPageDescriptorValue | SwPageDescriptorLayout | undefined;
  private lastSettings: SwTextFrameSettings | undefined;
  private lastLineInfo: SwLineNumberInfoValue | undefined;
  private lastInputs: readonly SwTextFrameInput[] = [];
  private lastTableMeasurements: readonly SwTableFrameMeasurement[] = [];
  private snapshot: SwRootFrameSnapshot | undefined;
  private revision = 0;

  /** Binds the root to its current Writer document while allowing document-shell replacement. @param getDocument - Active canonical document. @returns Nothing. */
  public constructor(private readonly getDocument: () => SwDoc) {
    const document = getDocument();
    super(
      new SwFrameFormat(document.GetAttrPool(), "Root", undefined, document.GetDfltFrameFormat()),
    );
    this.mnFrameType = SwFrameType.Root;
    this.setRootFrame(this);
  }
  /** Reads redline visibility from the document bound to this browser layout. @returns Whether deleted text is hidden. */
  public IsHideRedlines(): boolean {
    return this.getDocument().GetIDocumentRedlineAccess().IsHideRedlines();
  }

  /** Switches the shared layout visibility of tracked changes. @param hide - Whether to hide deleted text. @returns Nothing. */
  public SetHideRedlines(hide: boolean): void {
    const document = this.getDocument();
    const access = document.GetIDocumentRedlineAccess();
    document.RunModelTransaction(
      /** Updates visibility and exposes any stored redline content in the original Show pass. @returns Nothing. */ () => {
        const visibilityChanged = access.SetHideRedlines(hide);
        const shown = !hide && access.ShowChanges();
        if (!visibilityChanged && !shown) return;
        this.Invalidate();
        document.NotifyModelChange({ kind: "redline-show-changed" });
      },
    );
  }
  /** Preserves the existing browser document-shell replacement boundary with an original derived root format. @param document - Current native document. @returns Nothing. */
  private BindRootFormat(document: SwDoc): void {
    const format = this.GetFormat();
    if (format.GetDoc() === document) return;
    format.DisposeModify();
    this.RegisterToFormat(
      new SwFrameFormat(document.GetAttrPool(), "Root", undefined, document.GetDfltFrameFormat()),
    );
  }

  /** Resolves the style of the physical page at the current text position. @param node - Cursor paragraph. @param offset - Cursor offset. @returns Formatted page style name if found. */
  public FindPageDescriptorAt(node: SwTextNode, offset: number): string | undefined {
    return this.GetFormattedPages()[this.FindPageIndexAt(node, offset)]?.descriptor.name;
  }

  /** Finds the physical page owning a text cursor, preferring the follow at split boundaries. @param node - Cursor paragraph. @param offset - Cursor position in the paragraph. @returns Zero-based physical page or minus one. */
  public FindPageIndexAt(node: SwTextNode, offset: number): number {
    if (this.lastDocument !== node.GetDoc()) return -1;
    const pages = this.GetFormattedPages();
    for (let index = pages.length - 1; index >= 0; --index)
      for (const frame of pages[index]?.textFrames ?? [])
        if (frame.GetTextNodeFirst() === node && offset >= frame.start && offset <= frame.end)
          return index;
    if (IsTableTextHiddenByRedlines(node)) return -1;
    const table = node.FindTableNode()?.GetTable();
    const line = node.GetTableBox()?.GetUpper();
    if (table && line && offset >= 0 && offset <= node.Len()) {
      const row = table.GetTabLines().indexOf(line);
      return pages.findIndex(
        /** Finds the source row, excluding repeated header copies. @param page - Physical page. @returns Whether its table fragment owns the row. */
        (page) =>
          page.tableFrames.some(
            /** Matches the original row interval. @param frame - Laid-out table fragment. @returns Whether the row belongs here. */
            (frame) => frame.table === table && frame.firstRow <= row && row <= frame.lastRow,
          ),
      );
    }
    return -1;
  }

  /** Reads the natural content height before a row's minimum or fixed height is applied. @param table - Current table. @param row - Line index. @returns Content height in twips. */
  public GetTableRowContentHeight(table: SwTable, row: number): number {
    return (
      this.lastTableMeasurements.find((item) => item.tableName === table.GetName())?.rowHeights[
        row
      ] ?? 240
    );
  }

  /** Borrows the current physical page frames for native navigation. @returns Formatted pages in physical order. */
  public GetFormattedPages(): readonly SwPageFrame[] {
    return this.lastDocument === this.getDocument() ? (this.snapshot?.pages ?? []) : [];
  }

  /** Reads the physical page count owned by the current layout. @returns Page count. */
  public GetPageNum(): number {
    return this.GetFormattedPages().length;
  }

  /** Indicates when this root uses virtual page numbering. @returns Whether a page restarts numbering. */
  public IsVirtPageNum(): boolean {
    return this.lastDocument === this.getDocument() && this.snapshot?.virtualPageNumbers === true;
  }

  /** Counts the numbering range of a field's body occurrence. @param node - Original count field anchor. @param offset - Field position in the paragraph. @returns Layout range size or undefined before formatting. */
  public GetVirtPageCount(node: SwTextNode, offset = 0): number | undefined {
    return this.GetVirtPageCountAtPage(this.FindPageIndexAt(node, offset));
  }

  /** Counts the numbering range containing one physical occurrence. @param page - Zero-based page index. @returns Range size or absent page. */
  public GetVirtPageCountAtPage(page: number): number | undefined {
    const pages = this.GetFormattedPages();
    if (page < 0 || page >= pages.length) return undefined;
    if (!this.IsVirtPageNum()) return pages.length;
    let start = page;
    while (start > 0 && !pages[start]?.numberRestart) --start;
    let end = page + 1;
    while (end < pages.length && !pages[end]?.numberRestart) ++end;
    while (end > page + 1 && pages[end - 1]?.empty) --end;
    return end - start;
  }
  /** Invalidates the formatted graph from a changed Writer node onward. @param nodeIndex - Optional SwNodes index; absent means all frames. @returns Nothing. */
  public Invalidate(nodeIndex?: number): void {
    this.dirty = true;
    const paragraphs = this.getDocument().paragraphs;
    const affected =
      nodeIndex === undefined
        ? 0
        : paragraphs.findIndex(
            /** Finds the first node at or after the model hint. @param node - Current node. @returns Whether affected. */ (
              node,
            ) => node.GetIndex() >= nodeIndex,
          );
    this.dirtyFrom = Math.min(this.dirtyFrom, affected < 0 ? paragraphs.length : affected);
  }
  /** Completes the represented root layout at a native shell action boundary using the existing device inputs. @returns Nothing. */
  public Calc(): void {
    if (this.deviceInputs !== undefined && this.lastDocument === this.getDocument()) {
      this.Invalidate();
      this.Format(...this.deviceInputs);
    }
  }

  /** Formats measured text into stable page frames and line-number marks. @param measurements - Browser device line geometry only. @param descriptor - Page descriptor graph. @param settings - Writer spacing settings. @param lineInfo - Document line-number settings. @param measurementRevision - Browser device revision. @param tableMeasurements - Browser table-row geometry. @returns Immutable current layout. */
  public Format(
    measurements: readonly SwTextFrameMeasurement[],
    descriptor: WriterPageDescriptorValue | SwPageDescriptorLayout,
    settings: SwTextFrameSettings | undefined,
    lineInfo: SwLineNumberInfoValue,
    measurementRevision = 0,
    tableMeasurements: readonly SwTableFrameMeasurement[] = [],
  ): SwRootFrameSnapshot {
    const document = this.getDocument();
    this.BindRootFormat(document);
    this.deviceInputs = [
      measurements,
      descriptor,
      settings,
      lineInfo,
      measurementRevision,
      tableMeasurements,
    ];
    for (const [node, measured] of this.cursorFrames)
      if (node.GetDoc() !== document) {
        for (const frame of measured.frames) SwFrame.DestroyFrame(frame);
        this.cursorFrames.delete(node);
      }
    const modelRevision = document.GetDocumentStateManager().GetModelRevision();
    const sameDescriptor = layoutDescriptorEqual(this.lastDescriptor, descriptor);
    const sameSettings = textFrameSettingsEqual(this.lastSettings, settings);
    const sameLineInfo = lineNumberInfoEqual(this.lastLineInfo, lineInfo);
    if (
      !this.dirty &&
      this.lastDocument === document &&
      this.lastModelRevision === modelRevision &&
      this.lastMeasurementRevision === measurementRevision &&
      sameDescriptor &&
      sameSettings &&
      sameLineInfo &&
      measurementsMatchInputs(measurements, this.lastInputs) &&
      tableMeasurementsEqual(tableMeasurements, this.lastTableMeasurements) &&
      this.snapshot !== undefined
    )
      return this.snapshot;
    document.getIDocumentFieldsAccess().UpdateExpFields(this);
    const paragraphs = createSwTextFrameInputs(document, measurements, settings);
    const previousTables = this.snapshot?.tableFrames ?? [];
    const tableFrames: SwTabFrame[] = [];
    try {
      const tableInputs = createSwTableFrameInputs(
        document,
        tableMeasurements,
        /** Borrows the original current master or allocates one replacement owned by this root. @param table - Current model table. @returns Original native frame. */
        (table) => {
          const previous = previousTables.find(
            /** Matches an original owned hierarchy without a mirrored table registry. @param frame - Original master. @returns Whether it remains current. */
            (frame) => isSwTableFrameModelCurrent(frame, table),
          );
          const frame = previous ?? new SwTabFrame(table, this);
          tableFrames.push(frame);
          return frame;
        },
      );
      const previous = this.snapshot?.pages ?? [];
      const previousInputs = this.lastInputs;
      const firstInputChange = paragraphs.findIndex(
        /** Locates the first changed model or device input. @param paragraph - Current input. @param index - Document order. @returns Whether changed. */ (
          paragraph,
          index,
        ) => !textFrameInputEqual(paragraph, previousInputs[index]),
      );
      const affectedFrom = Math.min(
        this.dirtyFrom,
        firstInputChange < 0 ? paragraphs.length : firstInputChange,
      );
      const unchanged = new Set(
        paragraphs
          .filter(
            /** Keeps nodes whose measured and model layout values match. @param paragraph - Current input. @param index - Document order. @returns Whether unchanged. */ (
              paragraph,
              index,
            ) => index < affectedFrom || textFrameInputEqual(paragraph, previousInputs[index]),
          )
          .map(
            /** Returns stable node identity. @param paragraph - Current input. @returns Device key. */ (
              paragraph,
            ) => paragraph.id,
          ),
      );
      const layoutGeometryUnchanged = sameDescriptor && sameSettings;
      const created = createSwPageFrames(
        paragraphs,
        descriptor,
        settings,
        tableInputs,
        this,
        new Set(CollectPageFlyFrames(document).keys()),
      );
      const pages = Object.freeze(
        created.map(
          /** Retains unchanged frame identities after formatting. @param page - New page. @param index - Page position. @returns Reconciled page. */
          (page, index) => {
            const oldPage = previous[index];
            const textFrames = Object.freeze(
              page.textFrames.map(
                /** Reuses a matching source fragment at the same page position. @param frame - New fragment. @param frameIndex - Position in page. @returns Persistent fragment. */ (
                  frame,
                  frameIndex,
                ) => {
                  const oldFrame = oldPage?.textFrames[frameIndex];
                  return layoutGeometryUnchanged &&
                    unchanged.has(frame.nodeId) &&
                    textFrameEqual(frame, oldFrame) &&
                    oldPage !== undefined &&
                    pageDescriptorEqual(page.descriptor, oldPage.descriptor)
                    ? (oldFrame as SwTextFrame)
                    : frame;
                },
              ),
            );
            if (
              oldPage !== undefined &&
              oldPage.number === page.number &&
              oldPage.numberRestart === page.numberRestart &&
              oldPage.empty === page.empty &&
              oldPage.formatVariant === page.formatVariant &&
              pageDescriptorEqual(oldPage.descriptor, page.descriptor) &&
              tableFramesEqual(oldPage.tableFrames, page.tableFrames) &&
              oldPage.textFrames.length === textFrames.length &&
              textFrames.every(
                /** Tests unchanged frame identity. @param frame - Current frame. @param frameIndex - Position. @returns Whether stable. */
                (frame, frameIndex) => frame === oldPage.textFrames[frameIndex],
              )
            )
              return oldPage;
            return Object.freeze({ ...page, textFrames });
          },
        ),
      );
      const retained = new Set(
        pages.flatMap(
          /** Collects original retained frame identities. @param page - Reconciled page. @returns Original fragments. */
          (page) => page.textFrames,
        ),
      );
      for (const page of [...created, ...previous])
        for (const frame of page.textFrames) if (!retained.has(frame)) SwFrame.DestroyFrame(frame);
      const formattedNodes = new Set(
        [...retained].map(
          /** Reads the actual retained content owner. @param frame - Original formatter client. @returns Native node. */
          (frame) => frame.GetTextNodeFirst(),
        ),
      );
      for (const [node, measured] of this.cursorFrames)
        if (formattedNodes.has(node)) {
          for (const frame of measured.frames)
            if (!retained.has(frame) && !frame.IsInDtor()) SwFrame.DestroyFrame(frame);
          if (
            measured.frames.some(
              /** Drops an obsolete measured lease after native body formatting replaced its original clients. @param frame - Previous measured client. @returns Whether no longer retained. */
              (frame) => !retained.has(frame),
            )
          )
            this.cursorFrames.delete(node);
        }
      linkTextFrameFollows(
        pages.map(
          /** Reads retained original fragments. @param page - Physical page. @returns Native frames. */ (
            page,
          ) => page.textFrames,
        ),
      );
      const lineNumbers = Object.freeze(
        projectSwLineNumbers(pages, paragraphs, lineInfo).map(
          /** Freezes marks on one page. @param page - Page marks. @returns Immutable marks. */
          (page) =>
            Object.freeze(
              page.map(
                /** Freezes marks on one text fragment. @param frame - Fragment marks. @returns Immutable marks. */
                (frame) =>
                  Object.freeze(
                    frame.map(
                      /** Freezes one mark. @param mark - Line-number mark. @returns Immutable mark. */
                      (mark) => Object.freeze(mark),
                    ),
                  ),
              ),
            ),
        ),
      );
      this.revision += 1;
      this.lastDocument = document;
      this.lastModelRevision = modelRevision;
      this.lastMeasurementRevision = measurementRevision;
      this.lastDescriptor = descriptor;
      this.lastSettings = settings;
      this.lastLineInfo = lineInfo;
      this.lastInputs = paragraphs;
      this.lastTableMeasurements = tableMeasurements;
      this.dirty = false;
      this.dirtyFrom = Number.POSITIVE_INFINITY;
      for (const frame of previousTables)
        if (!tableFrames.includes(frame)) SwFrame.DestroyFrame(frame);
      this.snapshot = Object.freeze({
        revision: this.revision,
        pages,
        lineNumbers,
        tableFrames: Object.freeze(tableFrames),
        virtualPageNumbers: pages.some(
          /** Detects a virtual numbering restart. @param page - Formatted physical page. @returns Whether numbering restarts. */
          (page) => page.numberRestart === true,
        ),
      });
      document.getIDocumentFieldsAccess().GetDocStatFieldType().UpdateFields(this);
      document.getIDocumentFieldsAccess().GetPageNumberFieldType().UpdateFields(this);
      document.getIDocumentFieldsAccess().GetChapterFieldType().UpdateFields(this);
      document.getIDocumentFieldsAccess().UpdateExpFields(this);
      document.getIDocumentFieldsAccess().UpdateTableFields();
      document.getIDocumentFieldsAccess().GetReferenceFieldType().UpdateLayoutFields(this);
      return this.snapshot;
    } catch (error) {
      for (const frame of tableFrames)
        if (!previousTables.includes(frame)) SwFrame.DestroyFrame(frame);
      throw error;
    }
  }
}
/** Creates at least the initial page; splits a text node only at measured line boundaries. @param paragraphs - Ordered text node measurements. @param descriptor - Physical page geometry. @param settings - Paragraph spacing policy. @param tables - Ordered table frames. @param sibling - Existing native frame supplying the original root. @param flyPages - Physical pages required by their anchored flies. @returns Ordered page frames. */
export function createSwPageFrames(
  paragraphs: readonly SwTextFrameInput[],
  descriptor: WriterPageDescriptorValue | SwPageDescriptorLayout,
  settings?: SwTextFrameSettings,
  tables: readonly SwTableFrameInput[] = [],
  sibling?: SwFrame,
  flyPages: ReadonlySet<number> = new Set(),
): readonly SwPageFrame[] {
  const descriptorRecords: SwPageDescriptorLayout["descriptors"] =
    "descriptors" in descriptor
      ? descriptor.descriptors
      : [{ followName: descriptor.name, value: descriptor }];
  if (descriptorRecords.length === 0) throw new Error("Writer layout requires a page descriptor.");
  const descriptorByName = new Map(
    descriptorRecords.map(
      /** Indexes one immutable page descriptor. @param record - Descriptor record. @returns Name and record. */ (
        record,
      ) => [record.value.name, record] as const,
    ),
  );
  const initialDescriptor = descriptorByName.get(
    "initialName" in descriptor ? descriptor.initialName : descriptor.name,
  );
  if (initialDescriptor === undefined)
    throw new Error("Writer layout initial page descriptor is missing.");
  let activeDescriptor: (typeof descriptorRecords)[number] = initialDescriptor;
  const pages: SwTextFrame[][] = [[]];
  const pageTables: SwTableFrame[][] = [[]];
  const pageDescriptors: WriterPageDescriptorValue[] = [
    activeDescriptor.firstRight ?? activeDescriptor.value,
  ];
  const pageNumberOverrides = new Map<number, number>();
  const emptyPages = new Set<number>();
  let used = 0;
  /** Starts the page at the requested flow assignment or follow style. @param next - Original descriptor. @param replace - Whether the pending page can be reused. @param offset - Original page-number restart. @returns Nothing. */
  function startPage(
    next: (typeof descriptorRecords)[number],
    replace: boolean,
    offset?: number,
  ): void {
    if (!replace) {
      pages.push([]);
      pageTables.push([]);
    }
    const right = pages.length % 2 === 1;
    const first = pages.length === 1;
    const firstVirtual = pageNumberOverrides.get(0) ?? 1;
    const previousIndex = pages.length - 2;
    const previous =
      pageDescriptors[emptyPages.has(previousIndex) ? previousIndex - 1 : previousIndex];
    const firstOfStyle = previous?.name !== next.value.name;
    const requestedRight = !first && offset !== undefined ? offset % 2 === firstVirtual % 2 : right;
    const styleRight =
      next.useOn === UseOnPage.Right || (next.useOn !== UseOnPage.Left && requestedRight);
    if (styleRight !== right) {
      emptyPages.add(pages.length - 1);
      pageDescriptors[pages.length - 1] = pageDescriptors[pages.length - 2] ?? next.value;
      pages.push([]);
      pageTables.push([]);
    }
    activeDescriptor = next;
    pageDescriptors[pages.length - 1] = styleRight
      ? ((firstOfStyle ? next.firstRight : undefined) ?? next.value)
      : ((firstOfStyle ? next.firstLeft : undefined) ?? next.left ?? next.value);
    used = 0;
    if (offset !== undefined) pageNumberOverrides.set(pages.length - 1, offset);
  }
  /** Advances to the current descriptor's follow page. @returns Nothing. */
  function startFollowPage(): void {
    const follow = descriptorByName.get(activeDescriptor.followName);
    if (follow === undefined) throw new Error("Writer layout follow page descriptor is missing.");
    startPage(follow, false);
  }
  /** Applies the page item of a body flow, keeping an explicit same-style break. @param name - Assigned style, or empty for inherited fragment. @param offset - Restart number. @param breakBefore - Explicit page break item. @returns Nothing. */
  function applyPageItem(
    name: string | undefined,
    offset: number | undefined,
    breakBefore: boolean | undefined,
  ): void {
    if (name || offset !== undefined) {
      const selected = name ? descriptorByName.get(name) : activeDescriptor;
      if (!selected) throw new Error(`Writer paragraph page style is missing: ${name}`);
      startPage(selected, !hasContent(), offset);
    } else if (breakBefore && hasContent()) startFollowPage();
    else if (pages.length === 1 && !hasContent() && activeDescriptor.useOn === UseOnPage.Left)
      startPage(activeDescriptor, true);
  }
  /** Checks whether either kind of content already occupies the page. @returns Whether the current page has content. */
  function hasContent(): boolean {
    return (
      (pages[pages.length - 1] as SwTextFrame[]).some(
        /** Hidden zero-height frames do not occupy the physical page. @param frame - Current text frame. @returns Whether laid out. */
        (frame) => !frame.IsHiddenNow(),
      ) || (pageTables[pageTables.length - 1] as SwTableFrame[]).length > 0
    );
  }
  /** Flows tables immediately after one body paragraph, splitting only between rows. @param afterParagraphIndex - Body paragraph position. @param floating - Whether this is the preceding anchored-fly pass. @returns Nothing. */
  function placeTables(afterParagraphIndex: number, floating = false): void {
    for (const input of tables) {
      if (input.afterParagraphIndex !== afterParagraphIndex || Boolean(input.fly) !== floating)
        continue;
      const firstRow = input.visibleRows?.values().next().value ?? 0;
      const frameAnchor = getSwTextFrameAnchor(paragraphs, afterParagraphIndex);
      const format = input.table.GetFrameFormat();
      const spacingItem = format.GetULSpace();
      const page = format.GetAttrSet().Get(RES_PAGEDESC) as SwFormatPageDesc;
      const tableBreak = (format.GetAttrSet().Get(RES_BREAK) as SfxInt16Item).GetValue();
      if (!input.fly)
        applyPageItem(
          page.GetPageDescName(),
          page.GetNumOffset(),
          tableBreak === 4 || tableBreak === 6,
        );
      const nativeFrame = input.nativeFrame ?? new SwTabFrame(input.table, sibling);
      const fly = input.fly;
      const vertical = fly?.GetVertOrient();
      const flyOffset =
        vertical?.GetVertOrient() === VertOrientation.NONE ? Math.max(0, vertical.GetPos()) : 0;
      const flyTop = fly
        ? fly.GetULSpace().GetUpper() + fly.GetBox().CalcLineSpace(SvxBoxItemLine.TOP, true)
        : 0;
      const flyBottom = fly
        ? fly.GetULSpace().GetLower() + fly.GetBox().CalcLineSpace(SvxBoxItemLine.BOTTOM, true)
        : 0;
      try {
        if (
          !fly &&
          !nativeFrame.IsLayoutSplitAllowed() &&
          input.rowHeights.length > 0 &&
          hasContent()
        ) {
          const page = pageDescriptors.at(-1) as WriterPageDescriptorValue;
          const bodyHeight = page.height - page.topMargin - page.bottomMargin;
          const wholeHeight = input.rowHeights.reduce(
            /** Adds original measured rows to the native upper frame spacing. @param sum - Current height. @param height - Row height. @returns Whole frame height. */
            (sum, height) => sum + height,
            spacingItem.GetUpper() + flyTop + flyOffset + flyBottom,
          );
          // CalcHeightOfFirstContentLine takes the whole master when splitting
          // is disabled. On an empty page MakeAll permits the no-predecessor
          // oversized escape, without changing the authored split item.
          if (used + wholeHeight > bodyHeight) startFollowPage();
        }
        let repeat = input.table.GetRowsToRepeat();
        let headlineHeight = input.rowHeights.slice(0, repeat).reduce(
          /** Adds measured original headline heights. @param sum - Prior height. @param height - Row height. @returns Total. */
          (sum, height) => sum + height,
          0,
        );
        const initialPage = pageDescriptors[
          pageDescriptors.length - 1
        ] as WriterPageDescriptorValue;
        const initialBodyHeight =
          initialPage.height - initialPage.topMargin - initialPage.bottomMargin;
        /** Stops copying oversized headlines while preserving the split fly's original row owners as in SwTabFrame::Split. @param bodyHeight - Available page body in twips. @returns Nothing. */
        function checkHeadlineHeight(bodyHeight: number): void {
          if (repeat === 0 || headlineHeight <= bodyHeight) return;
          if (!fly?.GetFlySplit().GetValue()) input.table.SetRowsToRepeat(0);
          repeat = 0;
          headlineHeight = 0;
        }
        checkHeadlineHeight(initialBodyHeight);
        if (
          repeat > 0 &&
          hasContent() &&
          used +
            flyTop +
            flyOffset +
            flyBottom +
            spacingItem.GetUpper() +
            headlineHeight +
            (input.rowHeights[repeat] ?? 0) >
            initialBodyHeight
        )
          startFollowPage();
        const tableStartPage = pageDescriptors[
          pageDescriptors.length - 1
        ] as WriterPageDescriptorValue;
        checkHeadlineHeight(
          tableStartPage.height - tableStartPage.topMargin - tableStartPage.bottomMargin,
        );
        for (let row = 0; row < input.rowHeights.length; row += 1) {
          if (input.visibleRows && !input.visibleRows.has(row)) continue;
          const height = input.rowHeights[row] as number;
          const descriptor = pageDescriptors[
            pageDescriptors.length - 1
          ] as WriterPageDescriptorValue;
          const bodyHeight = descriptor.height - descriptor.topMargin - descriptor.bottomMargin;
          const spacing = row === firstRow ? spacingItem.GetUpper() + flyTop + flyOffset : 0;
          if (
            hasContent() &&
            used + spacing + height + flyBottom > bodyHeight &&
            (repeat === 0 || row > repeat)
          ) {
            startFollowPage();
            const follow = pageDescriptors[pageDescriptors.length - 1] as WriterPageDescriptorValue;
            checkHeadlineHeight(follow.height - follow.topMargin - follow.bottomMargin);
            if (row > firstRow) used += flyTop + headlineHeight;
          }
          const frames = pageTables[pageTables.length - 1] as SwTableFrame[];
          const previous = frames[frames.length - 1];
          const placedPage = pageDescriptors.at(-1) as WriterPageDescriptorValue;
          if (previous?.table === input.table)
            frames[frames.length - 1] = { ...previous, lastRow: row };
          else
            frames.push({
              table: input.table,
              ...(input.nativeFrame === undefined ? {} : { nativeFrame }),
              printArea: nativeFrame.Format(
                fly
                  ? CalcFlyTablePrintWidth(fly, placedPage)
                  : placedPage.width - placedPage.leftMargin - placedPage.rightMargin,
              ),
              ...(fly ? { fly, flyOffset: row === firstRow ? flyOffset : 0 } : {}),
              firstRow: row,
              lastRow: row,
              afterParagraphIndex: frameAnchor,
              ...(row > firstRow && repeat > 0 ? { repeatedHeaderRows: repeat } : {}),
            });
          used += spacing + height;
        }
        used += spacingItem.GetLower() + flyBottom;
        if (
          !input.fly &&
          (tableBreak === 5 || tableBreak === 6) &&
          (afterParagraphIndex + 1 < paragraphs.length || input !== tables.at(-1))
        )
          startFollowPage();
      } finally {
        if (input.nativeFrame === undefined) nativeFrame.DestroyImpl();
      }
    }
  }
  try {
    placeTables(-1);
    let previousVisible: SwTextFrameInput | undefined;
    for (const [paragraphIndex, paragraph] of paragraphs.entries()) {
      if (paragraph.sectionHidden) continue;
      if (isMergedContinuation(paragraph)) {
        placeTables(paragraphIndex - 1, true);
        placeTables(paragraphIndex);
        continue;
      }
      applyPageItem(paragraph.pageStyleName, paragraph.pageNumber, paragraph.breakBefore);
      placeTables(paragraphIndex - 1, true);
      if (paragraph.hidden) {
        (pages[pages.length - 1] as SwTextFrame[]).push(
          new SwTextFrame(
            paragraph.node,
            paragraph.id,
            0,
            paragraph.merged?.text.length ?? paragraph.node.Len(),
            0,
            [],
            sibling,
            true,
            paragraph.merged,
          ),
        );
        if (paragraph.breakAfter && paragraphIndex + 1 < paragraphs.length) startFollowPage();
        placeTables(paragraphIndex);
        continue;
      }
      const gap = getSwTextFrameGap(previousVisible, paragraph, settings);
      previousVisible = paragraph;
      let nextIndex = paragraphIndex + 1;
      while (paragraphs[nextIndex]?.hidden || isMergedContinuation(paragraphs[nextIndex]))
        nextIndex++;
      const nextParagraph = paragraphs[nextIndex];
      const currentDescriptor = pageDescriptors[pages.length - 1] as WriterPageDescriptorValue;
      const availableHeight =
        currentDescriptor.height - currentDescriptor.topMargin - currentDescriptor.bottomMargin;
      const firstMeasuredLine = paragraph.lines[0];
      const alignedGap =
        firstMeasuredLine && paragraph.register
          ? gap + GetRegisterLineOffset(paragraph.register, used + gap, firstMeasuredLine.height)
          : gap;
      const wholeParagraphHeight = paragraph.lines.reduce(
        /** Handles Writer formatting state. @param sum - Input value. @param line - Input value. @returns Callback result. */ (
          sum,
          line,
        ) => sum + line.height,
        0,
      );
      const nextFirstLine = nextParagraph?.lines[0];
      let movedForKeepTogether = false;
      if (
        paragraph.keepTogether &&
        hasContent() &&
        wholeParagraphHeight <= availableHeight &&
        used + alignedGap + wholeParagraphHeight > availableHeight
      ) {
        startFollowPage();
        movedForKeepTogether = true;
      }
      if (
        !movedForKeepTogether &&
        paragraph.keepWithNext &&
        nextParagraph !== undefined &&
        nextFirstLine !== undefined &&
        hasContent() &&
        wholeParagraphHeight + nextFirstLine.height <= availableHeight &&
        used +
          alignedGap +
          wholeParagraphHeight +
          getSwTextFrameGap(paragraph, nextParagraph, settings) +
          nextFirstLine.height >
          availableHeight
      ) {
        startFollowPage();
      }
      let firstLine = 0;
      while (firstLine < paragraph.lines.length) {
        const page = pages[pages.length - 1] as SwTextFrame[];
        const pageDescriptor = pageDescriptors[pages.length - 1] as WriterPageDescriptorValue;
        const bodyHeight =
          pageDescriptor.height - pageDescriptor.topMargin - pageDescriptor.bottomMargin;
        const line = paragraph.lines[firstLine] as (typeof paragraph.lines)[number];
        const paragraphSpace = firstLine === 0 ? gap : 0;
        const topSpacing = paragraph.register
          ? paragraphSpace +
            GetRegisterLineOffset(paragraph.register, used + paragraphSpace, line.height)
          : paragraphSpace;
        if (hasContent() && used + topSpacing + line.height > bodyHeight) {
          startFollowPage();
          continue;
        }
        let lastLine = firstLine;
        let height = topSpacing + line.height;
        while (
          lastLine + 1 < paragraph.lines.length &&
          used + height + (paragraph.lines[lastLine + 1] as SwTextLine).height <= bodyHeight
        ) {
          lastLine += 1;
          height += (paragraph.lines[lastLine] as SwTextLine).height;
        }
        const minimumBefore = paragraph.orphans ?? 2;
        const minimumAfter = paragraph.widows ?? 2;
        if (lastLine + 1 < paragraph.lines.length) {
          const latestValidLastLine = paragraph.lines.length - minimumAfter - 1;
          if (latestValidLastLine >= firstLine + minimumBefore - 1)
            while (lastLine > latestValidLastLine) {
              height -= (paragraph.lines[lastLine] as SwTextLine).height;
              lastLine -= 1;
            }
        }
        const linesOnPage = lastLine - firstLine + 1;
        const linesRemaining = paragraph.lines.length - lastLine - 1;
        if (
          linesRemaining > 0 &&
          hasContent() &&
          (linesOnPage < minimumBefore || linesRemaining < minimumAfter)
        ) {
          startFollowPage();
          continue;
        }
        const lineBottom = height - topSpacing;
        const bottom = CalcTextFlyBottomLine(
          paragraph.anchorBounds,
          paragraph.lines[firstLine]?.start ?? 0,
          lineBottom,
          bodyHeight - used - topSpacing,
        );
        page.push(
          makeSwTextFrame(paragraph, firstLine, lastLine, topSpacing, sibling, bottom - lineBottom),
        );
        used += topSpacing + bottom;
        firstLine = lastLine + 1;
        if (firstLine < paragraph.lines.length) {
          startFollowPage();
        }
      }
      if (paragraph.breakAfter && paragraphIndex + 1 < paragraphs.length) {
        startFollowPage();
      }
      placeTables(paragraphIndex);
    }
    const restored = AssertFlyPages(
      pageDescriptors,
      emptyPages,
      flyPages,
      descriptorByName,
      startFollowPage,
    );
    linkTextFrameFollows(pages);
    let numberedPage = 0;
    return Object.freeze(
      pages.map(
        /** Freezes one physical page. @param textFrames - Page content frames. @param index - Page index. @returns Immutable page frame. */ (
          textFrames,
          index,
        ) => {
          numberedPage = pageNumberOverrides.get(index) ?? numberedPage + 1;
          const formatVariant = restored.get(index);
          return Object.freeze({
            ...(formatVariant ? { formatVariant } : {}),
            descriptor: pageDescriptors[index] as WriterPageDescriptorValue,
            number: numberedPage,
            physicalNumber: index + 1,
            ...(emptyPages.has(index) ? { empty: true as const } : {}),
            ...(pageNumberOverrides.has(index) ? { numberRestart: true as const } : {}),
            textFrames: Object.freeze(textFrames),
            tableFrames: Object.freeze(pageTables[index] as SwTableFrame[]),
          });
        },
      ),
    );
  } catch (error) {
    for (const page of pages) for (const frame of page) SwFrame.DestroyFrame(frame);
    throw error;
  }
}
