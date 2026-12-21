/** @fileoverview Native Writer redline data, range and ordered table from docredln.cxx. */
import { getTextFormatCollNodes, InsertPoolItem } from "./docfmt";
import { SwPoolFormatId, WRITER_PARAGRAPH_STYLE_POOL } from "../../../inc/poolfmt";
import { RedlineType } from "../../../../svx/inc/ctredlin";
import { SwMoveFlags } from "../../../inc/IDocumentContentOperations";
import { SwStartNodeType } from "../../../inc/ndtyp";
import { Duration } from "../../../../tools/source/datetime/duration";
import { Time } from "../../../../tools/source/datetime/ttime";
import { DateTime } from "../../../../tools/source/datetime/datetime";
import { SwNodeIndex, SwPaM, SwPosition } from "../crsr/pam";
import type { SwTextNode } from "../txtnode/ndtxt";
import type { SwStartNode, SwTableNode } from "../docnode/node";
import { SwNodeRange } from "../../../inc/ndindex";
import { GetWholeTableRedline } from "./docredln.section";
import { CopyTableToSection, CopyTextRangeToSection } from "../docnode/ndcopy";
import { GetDeleteAndJoinNodes, GetDeleteFromTableNodes } from "./docedt";
import type { SfxItemSet } from "../../../../svl/source/items/itemset";
import { acquireStyleHandle, releaseStyleHandle } from "../../../../svl/source/items/stylepool";
import {
  RES_CHRATR_BEGIN,
  RES_CHRATR_END,
  RES_TXTATR_ANNOTATION,
  RES_TXTATR_FLYCNT,
  RES_TXTATR_WITHEND_END,
  RES_UNKNOWNATR_BEGIN,
  RES_UNKNOWNATR_END,
  WRITER_TEXT_NODE_WHICH_RANGES,
} from "../../../inc/hintids";

/** Native character and text-attribute bounds of the previous-format set. */
export const REDLINE_FORMAT_RANGES = [
  [RES_CHRATR_BEGIN, RES_TXTATR_WITHEND_END - 1],
  [RES_UNKNOWNATR_BEGIN, RES_UNKNOWNATR_END - 1],
] as const;

/** Attribute ranges for previous paragraph formatting, including character-style references. */
export const REDLINE_PARAGRAPH_FORMAT_RANGES = [
  ...WRITER_TEXT_NODE_WHICH_RANGES,
  [RES_CHRATR_END, RES_TXTATR_WITHEND_END - 1] as const,
  [RES_UNKNOWNATR_BEGIN, RES_UNKNOWNATR_END - 1] as const,
].sort(
  /** Orders accepted Which ranges for the native item-set contract. @param first - First range. @param second - Second range. @returns Order. */
  (first, second) => first[0] - second[0],
);

// The native SwModule table is process-wide. The core and module share this
// registration without a reverse dependency on the UI module.
const redlineAuthors: string[] = [];

/** Interns the original author name in the application table. @param name - Source author. @returns Author index. */
export function InsertRedlineAuthor(name: string): number {
  const existing = redlineAuthors.indexOf(name);
  return existing >= 0 ? existing : redlineAuthors.push(name) - 1;
}

/** Reads an application author. @param index - Original author-table index. @returns Stored name. */
export function GetRedlineAuthor(index: number): string {
  while (index >= redlineAuthors.length) InsertRedlineAuthor("nn");
  return redlineAuthors[index] as string;
}

/** Original prior-format payload retaining a shared character automatic style. */
export class SwRedlineExtraData_FormatColl {
  private readonly pSet: SfxItemSet;

  /** Copies the native style handle. @param items - Interned previous formatting. @param formatName - Original collection name. @param poolId - Original pool identity. @param formatAll - Whether to retain the last paragraph mark. @returns Previous-format data. */
  constructor(
    items: SfxItemSet,
    private readonly formatName = "",
    private readonly poolId = SwPoolFormatId.UNKNOWN,
    private readonly formatAll = true,
  ) {
    this.pSet = acquireStyleHandle(items);
  }

  /** Borrows the original previous-format payload. @returns Interned native items. */
  GetItemSet(): SfxItemSet {
    return this.pSet;
  }

  /** Reads the original previous paragraph style name. @returns Native UI name. */
  GetFormatName(): string {
    return this.formatName;
  }

  /** Reads the fallback pool format used when no programmatic style was provided. @returns Original pool identity. */
  GetFormatPoolId(): SwPoolFormatId {
    return this.poolId;
  }

  /** Copies the original extra data. @returns Another owner of the previous-format handle. */
  CreateNew(): SwRedlineExtraData_FormatColl {
    return new SwRedlineExtraData_FormatColl(
      this.pSet,
      this.formatName,
      this.poolId,
      this.formatAll,
    );
  }

  /** Restores the original collection and direct items on the native rejection range. @param original - Original redline interval with recording suppressed. @returns Nothing. */
  Reject(original: SwPaM): void {
    const doc = original.Start().GetNode().GetDoc();
    const start = original.Start(),
      end = original.End();
    const tail = new SwPosition(end);
    try {
      if (
        (!this.formatAll || end.GetContentIndex() === 0) &&
        end.GetNodeIndex() > start.GetNodeIndex()
      ) {
        const previous = end
          .GetNode()
          .GetNodes()
          .at(end.GetNodeIndex() - 1)
          .GetTextNode();
        if (previous) tail.Assign(previous, previous.Len());
      }
      const range = new SwPaM(tail, start);
      try {
        const definition =
          this.poolId === SwPoolFormatId.UNKNOWN
            ? undefined
            : WRITER_PARAGRAPH_STYLE_POOL.find(
                /** Resolves the retained native collection pool identity. @param candidate - Built-in paragraph collection. @returns Whether it matches. */
                (candidate) => candidate.poolId === this.poolId,
              );
        const collection = definition
          ? doc.GetTextFormatColl(definition.id)
          : this.poolId === SwPoolFormatId.UNKNOWN && this.formatName
            ? doc.FindTextFormatCollByName(this.formatName)
            : undefined;
        if (collection)
          for (const node of getTextFormatCollNodes(doc, range)) node.ChgFormatColl(collection);
        for (const item of this.pSet.entries()) InsertPoolItem(doc, range, item);
      } finally {
        range.Dispose();
      }
    } finally {
      tail.Dispose();
    }
  }

  /** Compares the original collection, end-mark policy and previous direct formatting. @param other - Candidate previous-format data. @returns Whether the payloads can combine. */
  Equals(other: SwRedlineExtraData_FormatColl): boolean {
    return (
      this.formatName === other.formatName &&
      this.poolId === other.poolId &&
      this.formatAll === other.formatAll &&
      this.pSet.Equals(other.pSet, true)
    );
  }

  /** Releases the native automatic style handle. @returns Nothing. */
  Dispose(): void {
    releaseStyleHandle(this.pSet);
  }
}

/** An original tracked-change metadata entry; a successor represents layered changes. */
export class SwRedlineData {
  private readonly m_aStamp: DateTime;
  private m_pExtraData: SwRedlineExtraData_FormatColl | undefined;

  /** Stores the native change metadata. @param m_eType - Change type. @param m_nAuthor - Module author index. @param stamp - Native time. @param m_nMovedID - Move identifier. @param m_sComment - Authored comment. @param m_pNext - Layered successor. @returns The initialized SwRedlineData instance. */
  constructor(
    private readonly m_eType: RedlineType,
    private readonly m_nAuthor: number,
    stamp: DateTime,
    private readonly m_nMovedID: number,
    private m_sComment: string,
    private m_pNext: SwRedlineData | undefined = undefined,
  ) {
    this.m_aStamp = new DateTime(stamp);
  }

  /** Reads the original tracked change type. @returns Type. */
  GetType(): RedlineType {
    return this.m_eType;
  }

  /** Reads the module-author index. @returns Author index. */
  GetAuthor(): number {
    return this.m_nAuthor;
  }

  /** Borrows the copied source timestamp. @returns Native timestamp. */
  GetTimeStamp(): DateTime {
    return this.m_aStamp;
  }

  /** Reads the retained comment. @returns Comment. */
  GetComment(): string {
    return this.m_sComment;
  }

  /** Replaces the comment stored on this native change layer. @param value - Edited comment. @returns Nothing. */
  SetComment(value: string): void {
    this.m_sComment = value;
  }

  /** Reads the source move identity. @returns Native move ID. */
  GetMovedID(): number {
    return this.m_nMovedID;
  }

  /** Borrows the layered change. @returns Successor metadata when assigned. */
  GetNext(): SwRedlineData | undefined {
    return this.m_pNext;
  }

  /** Assigns a clone of the native previous-format payload. @param extra - New source payload. @returns Nothing. */
  SetExtraData(extra: SwRedlineExtraData_FormatColl): void {
    const next = extra.CreateNew();
    this.m_pExtraData?.Dispose();
    this.m_pExtraData = next;
  }

  /** Borrows the native previous-format payload. @returns Extra data if retained. */
  GetExtraData(): SwRedlineExtraData_FormatColl | undefined {
    return this.m_pExtraData;
  }

  /** Applies native metadata combination across the one-minute author window. @param other - Adjacent change metadata. @returns Whether the changes combine. */
  CanCombine(other: SwRedlineData): boolean {
    const elapsed = new Duration(this.m_aStamp, other.m_aStamp),
      delta = elapsed.GetTime().GetNSFromTime(),
      next = this.m_pNext,
      otherNext = other.m_pNext,
      extra = this.m_pExtraData,
      otherExtra = other.m_pExtraData;
    return (
      this.m_nAuthor === other.m_nAuthor &&
      this.m_eType === other.m_eType &&
      this.m_sComment === other.m_sComment &&
      this.m_nMovedID === other.m_nMovedID &&
      elapsed.GetDays() === 0 &&
      delta >= -Time.nanoSecPerMinute &&
      delta <= Time.nanoSecPerMinute &&
      (next && otherNext ? next.CanCombine(otherNext) : next === otherNext) &&
      (extra && otherExtra ? extra.Equals(otherExtra) : extra === otherExtra)
    );
  }

  /** Copies original change data and its owned format data. @param includeLayers - Whether to keep older layers. @returns Independent redline metadata. */
  Clone(includeLayers = true): SwRedlineData {
    const copy = new SwRedlineData(
      this.m_eType,
      this.m_nAuthor,
      this.m_aStamp,
      this.m_nMovedID,
      this.m_sComment,
      includeLayers ? this.m_pNext?.Clone() : undefined,
    );
    if (this.m_pExtraData) copy.SetExtraData(this.m_pExtraData);
    return copy;
  }

  /** Exchanges ownership of the older layers. @param replacement - Incoming metadata chain. @returns Detached metadata chain. */
  ExchangeNext(replacement: SwRedlineData | undefined): SwRedlineData | undefined {
    const next = this.m_pNext;
    this.m_pNext = replacement;
    return next;
  }

  /** Releases this change and its complete successor chain. @returns Nothing. */
  Dispose(): void {
    this.m_pExtraData?.Dispose();
    this.m_pExtraData = undefined;
    this.m_pNext?.Dispose();
  }
}

/** Original tracked range over registered Writer text coordinates. */
export class SwRangeRedline extends SwPaM {
  private static nextId = 1;
  private readonly identifier = SwRangeRedline.nextId++;
  private m_pContentNode: SwNodeIndex | undefined;
  private saveCopy?: {
    paragraphs: ReadonlyMap<SwTextNode, SwTextNode>;
    table?: SwTableNode;
    restore?: () => void;
  };

  /** Binds native endpoints and optional saved deletion text. @param data - Native metadata. @param point - Active position. @param mark - Paired endpoint, if expanded. @param deleteLastPara - Original inverse merge-last-paragraph flag. @returns The initialized SwRangeRedline instance. */
  constructor(
    private data: SwRedlineData,
    point: SwPosition,
    mark?: SwPosition,
    private readonly deleteLastPara = false,
  ) {
    super(point, mark);
    this.GetPoint().SetOwnerKind("redline");
    if (this.HasMark()) this.GetMark().SetOwnerKind("redline");
  }

  /** Borrows the original change metadata. @returns Native metadata. */
  GetRedlineData(): SwRedlineData {
    return this.data;
  }

  /** Transfers a single layer onto the existing native range. @param layer - Detached top layer. @returns Nothing. */
  PushData(layer: SwRedlineData): void {
    if (layer === this.data || layer.GetNext()) throw new Error("Expected detached redline data");
    layer.ExchangeNext(this.data);
    this.data = layer;
  }

  /** Exposes the preceding change without replacing its range. @returns Detached layer owned by the caller. */
  PopData(): SwRedlineData | undefined {
    const layer = this.data;
    const previous = layer.ExchangeNext(undefined);
    if (!previous) return undefined;
    this.data = previous;
    return layer;
  }

  /** Intersects the tracked range with one native text node. @param node - Candidate text node. @returns Start and end offsets, if present. */
  CalcStartEnd(node: SwTextNode): readonly [number, number] | undefined {
    if (!this.HasMark()) return undefined;
    const start = this.Start(),
      end = this.End(),
      index = node.GetIndex();
    if (index < start.GetNodeIndex() || end.GetNodeIndex() < index) return undefined;
    const low = node === start.GetNode() ? start.GetContentIndex() : 0;
    const high = node === end.GetNode() ? end.GetContentIndex() : node.Len();
    return low < high ? [low, high] : undefined;
  }

  /** Borrows the leading change's original extra data. @returns Previous format if present. */
  GetExtraData(): SwRedlineExtraData_FormatColl | undefined {
    return this.data.GetExtraData();
  }

  /** Returns an opaque identifier for this live range. @returns Instance identifier. */
  GetId(): number {
    return this.identifier;
  }

  /** Reports the original inverse merge-last-paragraph flag. @returns Whether the last paragraph is deleted. */
  IsDeleteLastPara(): boolean {
    return this.deleteLastPara;
  }

  /** Borrows the native detached content section. @returns Redline content root when saved separately. */
  GetContentIdx(): SwNodeIndex | undefined {
    return this.m_pContentNode;
  }

  /** Resolves the section start from the live index. @returns Actual deletion section. */
  GetContentStart(): SwStartNode | undefined {
    const node = this.m_pContentNode?.GetNode();
    return node?.IsStartNode() ? node : undefined;
  }

  /** Registers an owned index for the deletion section. @param start - Original section start. @returns Nothing. */
  SetContentIdx(start: SwStartNode): void {
    this.m_pContentNode?.Dispose();
    this.m_pContentNode = new SwNodeIndex(start);
  }

  /** Copies a represented text deletion and its complete named sections into the redline node area. @param ranges - Ordered table used to identify overlapping changes. @returns Whether the deletion was copied. */
  CopyToSection(ranges: readonly SwRangeRedline[]): boolean {
    const type = this.data.GetType();
    if (
      (type !== RedlineType.Delete &&
        !(type === RedlineType.Format && this.data.GetNext()?.GetType() === RedlineType.Delete)) ||
      this.GetContentIdx() ||
      this.deleteLastPara ||
      !this.HasMark()
    )
      return false;
    const start = this.Start();
    const end = this.End();
    const table = GetWholeTableRedline(this);
    const leading = start.GetNode();
    const source = leading.GetTextNode() ?? leading.FindTableNode();
    const lastNode = end.GetNode().GetTextNode();
    const selected = table
      ? undefined
      : (GetDeleteAndJoinNodes(leading, end.GetNode()) ??
        GetDeleteFromTableNodes(leading, end.GetNode()));
    if (
      !table &&
      (!source ||
        !lastNode ||
        !selected ||
        start.compare(end) === 0 ||
        source.StartOfSectionNode() !== lastNode.StartOfSectionNode())
    )
      return false;
    if (
      ranges.some(
        /** Finds ranges that need native overlap adjustment. @param other - Existing redline. @returns Whether the intervals overlap. */
        (other) =>
          other !== this && other.Start().compare(end) < 0 && start.compare(other.End()) < 0,
      )
    )
      return false;

    if (table) return this.CopyTableForExport(table);
    if (!source || !lastNode || !selected) return false;

    const first = start.GetContentIndex();
    const last = end.GetContentIndex();
    for (const entry of selected) {
      const node = entry.GetTextNode();
      if (!node) continue;
      const from = node === source ? first : 0;
      const to = node === lastNode ? last : node.Len();
      if (HasUncopiedRedlineHints(node, from, to)) return false;
    }
    if (source !== lastNode) {
      for (const format of source.GetDoc().GetSpzFrameFormats()) {
        const node = format.GetAnchor().GetAnchorNode();
        if (node && source.GetIndex() <= node.GetIndex() && node.GetIndex() <= lastNode.GetIndex())
          return false;
      }
    }

    const operations = source.GetDoc().GetDocumentContentOperationsManager();
    const nodes = source.GetNodes();
    const section = nodes.MakeTextSection(
      nodes.GetEndOfRedlines(),
      SwStartNodeType.SwNormalStartNode,
      source.GetTextNode()?.GetTextFormatColl() ?? lastNode.GetTextFormatColl(),
    );
    try {
      if (source === lastNode) {
        const target = nodes.at(section.GetIndex() + 1).GetTextNode();
        if (!target) throw new Error("Writer redline section has no text node.");
        const direct = source.GetpSwAttrSet();
        if (direct) target.SetAttr(direct);
        const destination = new SwPosition(target);
        try {
          operations.CopyRange(this, destination);
        } finally {
          destination.Dispose();
        }
      } else
        this.saveCopy = {
          paragraphs: CopyTextRangeToSection(source, first, lastNode, last, section),
        };
      this.SetContentIdx(section);
      return true;
    } finally {
      if (!this.GetContentIdx()) operations.DeleteSection(section);
    }
  }

  /** Copies a complete table into the native saved redline section. @param table - Original table. @returns Whether the table was copied. */
  private CopyTableForExport(table: SwTableNode): boolean {
    const doc = table.GetDoc();
    const nodes = doc.GetNodes();
    const start = table.GetIndex();
    const end = table.EndOfSectionIndex();
    for (const format of doc.GetSpzFrameFormats()) {
      const node = format.GetAnchor().GetAnchorNode();
      if (node && start <= node.GetIndex() && node.GetIndex() <= end) return false;
    }
    for (let index = start + 1; index < end; ++index) {
      const text = nodes.at(index).GetTextNode();
      if (text && HasUncopiedRedlineHints(text, 0, text.Len())) return false;
    }
    const section = nodes.MakeTextSection(
      nodes.GetEndOfRedlines(),
      SwStartNodeType.SwNormalStartNode,
      doc.GetDfltTextFormatColl(),
    );
    try {
      const paragraphs = CopyTableToSection(table, section);
      this.saveCopy = { paragraphs, table };
      this.SetContentIdx(section);
      return true;
    } finally {
      if (!this.GetContentIdx()) doc.GetDocumentContentOperationsManager().DeleteSection(section);
    }
  }

  /** Reports which save copies retain the original nodes for reverse restoration. @returns Whether original nodes are retained. */
  HasStructuralSaveCopy(): boolean {
    return this.saveCopy !== undefined;
  }

  /** Restores original nodes before their temporary copies change native history indices. @returns Nothing. */
  RestoreStructuralSaveCopy(): void {
    const copy = this.saveCopy;
    if (!copy) return;
    copy.restore?.();
    delete copy.restore;
  }

  /** Removes the original text after all deletions have been copied. @returns Nothing. */
  DelCopyOfSection(): void {
    if (this.saveCopy) {
      const operations = this.GetPoint().GetNode().GetDoc().GetDocumentContentOperationsManager();
      const { paragraphs, table } = this.saveCopy;
      this.saveCopy.restore = table
        ? operations.DetachCopyOfTable(this, table, paragraphs)
        : operations.DetachCopyOfTextRange(this, paragraphs);
      return;
    }
    const section = this.GetContentStart();
    const start = this.Start();
    const source = start.GetNode().GetTextNode();
    const target = section
      ?.GetNodes()
      .at(section.GetIndex() + 1)
      .GetTextNode();
    if (!source || !target) throw new Error("Missing Writer deletion text.");
    const first = start.GetContentIndex();
    const last = this.End().GetContentIndex();
    const restoreOwners = source.SaveRedlineContentIndices(first, last);
    source.GetDoc().GetDocumentContentOperationsManager().DeleteAndJoin(this);
    restoreOwners(target, 0);
    this.GetPoint().Assign(source, first);
    this.GetPoint().nContent.SetAffinity("before");
    this.DeleteMark();
  }

  /** Releases a prepared deletion if the save stops before removing its original text. @returns Nothing. */
  DiscardContentSection(): void {
    delete this.saveCopy;
    const section = this.GetContentStart();
    if (!section) return;
    this.m_pContentNode?.Dispose();
    this.m_pContentNode = undefined;
    section.GetNodes().GetDoc().GetDocumentContentOperationsManager().DeleteSection(section);
  }

  /** Checks the saved section without changing its native owner. @param requireText - Whether review requires a nonempty document interval. @returns Whether the represented content can be shown. */
  CanMoveFromSection(requireText = false): boolean {
    if (this.GetSectionTable()) return true;
    const content = this.GetSectionText();
    return (
      !!content && (!requireText || content.source !== content.last || content.last.Len() !== 0)
    );
  }

  /** Resolves a saved section containing only one table and its actual outside position. @returns Table with its saved section when admitted. */
  private GetSectionTable(): { section: SwStartNode; table: SwTableNode } | undefined {
    const section = this.GetContentStart();
    const point = this.GetPoint();
    if (
      !section ||
      this.HasMark() ||
      this.deleteLastPara ||
      point.GetContentIndex() !== 0 ||
      point.GetNode().StartOfSectionNode() === section
    )
      return undefined;
    const node = section.GetNodes().at(section.GetIndex() + 1);
    const table = node.FindTableNode();
    if (!table || node !== table || table.EndOfSectionIndex() + 1 !== section.EndOfSectionIndex())
      return undefined;
    return { section, table };
  }

  /** Resolves the saved text endpoints and their insertion target. @returns Connected text nodes or absence. */
  private GetSectionText() {
    const section = this.GetContentStart();
    const target = this.GetPoint().GetNode().GetTextNode();
    if (!section || !target || this.HasMark() || this.deleteLastPara) return undefined;
    const nodes = section.GetNodes();
    const content = nodes.entries().slice(section.GetIndex() + 1, section.EndOfSectionIndex());
    const first = content[0];
    const source = first?.GetTextNode() ?? first?.FindTableNode();
    const last = content.at(-1)?.GetTextNode();
    if (
      !source ||
      !last ||
      target.StartOfSectionNode() === section ||
      source.StartOfSectionNode() !== section ||
      last.StartOfSectionNode() !== section ||
      (!GetDeleteAndJoinNodes(source, last) &&
        (this.GetPoint().GetContentIndex() !== 0 || !GetDeleteFromTableNodes(source, last)))
    )
      return undefined;
    return { section, target, source, last };
  }

  /** Restores saved redline text through the original range move. @param ranges - Ordered redline table. @param index - This redline's table position. @returns Whether saved text was restored. */
  MoveFromSection(ranges: readonly SwRangeRedline[], index: number): boolean {
    const content = this.GetSectionText() ?? this.GetSectionTable();
    if (!content) return false;
    const { section } = content;
    const point = this.GetPoint();
    const document = section.GetDoc();
    const before: SwPosition[] = [];
    const behind: SwPosition[] = [];
    for (const step of [-1, 1]) {
      const positions = step < 0 ? before : behind;
      for (let n = index + step; n >= 0 && n < ranges.length; n += step) {
        const range = ranges[n];
        if (range === undefined) break;
        const ends = [range.GetBound(), range.GetBound(false)].filter(
          /** Finds the neighboring bounds originally coincident with the insertion point. @param bound - Physical bound. @returns Whether it coincides. */
          (bound) => bound.compare(point) === 0,
        );
        if (!ends.length) break;
        positions.push(...ends);
      }
    }
    const operations = document.GetDocumentContentOperationsManager();
    if ("table" in content) {
      const { table } = content;
      const anchor = point.GetNode();
      const nodes = table.GetNodes();
      const range = new SwNodeRange(table, nodes.at(table.EndOfSectionIndex() + 1));
      try {
        if (!operations.MoveNodeRange(range, anchor)) return false;
      } finally {
        range.Dispose();
      }
      const start = new SwPosition(table);
      try {
        this.SetMark();
        this.GetMark().Assign(start);
      } finally {
        start.Dispose();
      }
    } else {
      const { target, source, last } = content;
      const start = new SwPosition(target, point.GetContentIndex(), "redline", "before");
      const sourceStart = new SwPosition(source);
      const sourceEnd = new SwPosition(last, last.Len());
      const move = new SwPaM(sourceEnd, sourceStart);
      try {
        const end = operations.MoveRange(move, point, SwMoveFlags.ALLFLYS);
        try {
          end.nContent.SetAffinity("before");
          if (source === source.FindTableNode()) start.Assign(source);
          this.Assign(end, start);
        } finally {
          end.Dispose();
        }
      } finally {
        move.Dispose();
        sourceEnd.Dispose();
        sourceStart.Dispose();
        start.Dispose();
      }
    }
    this.GetPoint().SetOwnerKind("redline");
    this.GetMark().SetOwnerKind("redline");
    for (const bound of before) bound.Assign(this.Start());
    for (const bound of behind) bound.Assign(this.End());
    this.m_pContentNode?.Dispose();
    this.m_pContentNode = undefined;
    operations.DeleteSection(section);
    return true;
  }

  /** Releases retained positions before document nodes are destroyed. @returns Nothing. */
  override Dispose(): void {
    this.m_pContentNode?.Dispose();
    this.m_pContentNode = undefined;
    this.data.Dispose();
    super.Dispose();
  }
}

/** Detects object and annotation hints that require the native anchor copy operation. @param text - Original text node. @param from - Inclusive offset. @param to - Exclusive offset. @returns Whether the selected text contains an object or annotation hint. */
function HasUncopiedRedlineHints(text: SwTextNode, from: number, to: number): boolean {
  const hints = text.GetpSwpHints();
  if (!hints) return false;
  for (let index = 0; index < hints.Count(); ++index) {
    const hint = hints.Get(index);
    if (
      from <= hint.GetStart() &&
      hint.GetStart() < to &&
      (hint.Which() === RES_TXTATR_FLYCNT || hint.Which() === RES_TXTATR_ANNOTATION)
    )
      return true;
  }
  return false;
}

/** Owns tracked changes in native start/end position order. */
export class SwRedlineTable {
  private readonly maVector: SwRangeRedline[] = [];

  /** Adds a range in original start-then-end order. @param range - Tracked change owner. @returns Nothing. */
  Insert(range: SwRangeRedline): void {
    const position = this.maVector.findIndex(
      /** Finds the first change following these positions. @param current - Existing range. @returns Whether it follows. */
      (current) =>
        (range.Start().compare(current.Start()) || range.End().compare(current.End())) < 0,
    );
    if (position < 0) this.maVector.push(range);
    else this.maVector.splice(position, 0, range);
  }

  /** Removes a change and transfers its ownership to the caller. @param range - Live table entry. @returns Whether the table owned it. */
  Remove(range: SwRangeRedline): boolean {
    const index = this.maVector.indexOf(range);
    if (index < 0) return false;
    this.maVector.splice(index, 1);
    return true;
  }

  /** Borrows the ordered collection for filtering and export. @returns Actual redlines. */
  entries(): readonly SwRangeRedline[] {
    return this.maVector;
  }

  /** Releases the ordered tracked coordinates at document disposal. @returns Nothing. */
  Dispose(): void {
    for (const range of this.maVector) range.Dispose();
    this.maVector.length = 0;
  }
}
