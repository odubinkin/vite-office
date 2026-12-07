/** @fileoverview Worker transport for native Writer fly frames and their text or graphic sections. */
import { RndStdIds } from "../../../../svx/inc/swframetypes";
import { SfxItemSet } from "../../../../svl/source/items/itemset";
import type { SfxPoolItemSnapshot } from "../../../../svl/source/items/poolitem";
import { SwPoolFormatId } from "../../../inc/poolfmt";
import { SwFormatAnchor } from "../../../inc/fmtanchr";
import { CH_TXTATR_BREAKWORD, RES_ANCHOR, RES_CNTNT } from "../../../inc/hintids";
import { SetAttrMode } from "../../../inc/swtypes";
import { SwStartNodeType } from "../../../inc/ndtyp";
import { aFrameFormatSetRange } from "../../../source/core/bastyp/init";
import { SwPosition } from "../../../source/core/crsr/pam";
import { SwPaM } from "../../../source/core/crsr/pam";
import type { SwDoc } from "../../../source/core/doc/doc";
import { MakeFlySection } from "../../../source/core/doc/doclay";
import { SwStartNode } from "../../../source/core/docnode/node";
import { aNoTextNodeSetRange } from "../../../source/core/docnode/ndnotxt";
import type { SwNoTextContour } from "../../../source/core/docnode/ndnotxt";
import type { SwGrfNode } from "../../../source/core/graphic/ndgrf";
import { SwFlyFrameFormat, type SwFrameFormat } from "../../../source/core/layout/atrfrm";
import type { SwTextNode } from "../../../source/core/txtnode/ndtxt";
import {
  decodeSectionBlocks,
  encodeSectionBlocks,
  type WriterSectionBlock,
} from "./writer-document-content-codec";
import { decodeSfxPoolItem, encodeSfxPoolItem } from "./item-codec";
import { Graphic } from "../../../../vcl/source/gdi/graph";
import { Size } from "../../../../tools/inc/gen";

/** Native attachment types for Writer fly formats in the transport graph. */
type TextFlyAnchor = RndStdIds.FLY_AT_PARA | RndStdIds.FLY_AT_CHAR | RndStdIds.FLY_AS_CHAR;

/** Checks the represented native fly anchor family. @param type - Value from the frame or Worker record. @returns Whether admitted. */
function isTextFlyAnchor(type: number): type is TextFlyAnchor {
  return (
    type === RndStdIds.FLY_AT_PARA ||
    type === RndStdIds.FLY_AT_CHAR ||
    type === RndStdIds.FLY_AS_CHAR
  );
}
/** Attachment serialized as an original text position or an earlier native fly section. */
type WriterFrameAnchorRecord =
  | Readonly<{ type: TextFlyAnchor; node: number; offset: number }>
  | Readonly<{ type: RndStdIds.FLY_AT_FLY; frame: number }>
  | Readonly<{ type: RndStdIds.FLY_AT_PAGE; page: number }>;

/** Native shared fly format with its actual attachment. */
interface WriterFlyFrameFormatRecord {
  readonly name: string;
  readonly parentStyle?: string;
  readonly anchor: WriterFrameAnchorRecord;
  readonly items: readonly SfxPoolItemSnapshot[];
}

/** Encoded embedded graphic and its original direct items. */
interface WriterGraphicNodeRecord {
  readonly contour?: SwNoTextContour;
  readonly pixelSize?: readonly [number, number];
  readonly bytes: Uint8Array;
  readonly mediaType: string;
  readonly width: number;
  readonly height: number;
  readonly items: readonly SfxPoolItemSnapshot[];
}

/** Native frame format and exactly one of its represented content sections. */
export type WriterTextFrameRecord = WriterFlyFrameFormatRecord &
  (
    | Readonly<{
        readonly blocks: readonly WriterSectionBlock[];
      }>
    | Readonly<{
        readonly graphic: WriterGraphicNodeRecord;
      }>
  );

/** Encodes the Writer text fly sections, adding each section's text owners for later anchors and bookmarks. @param document - Actual document. @param textOwners - Body and preceding fly text nodes. @returns Cloneable native text-frame records. */
export function* encodeTextFrames(
  document: SwDoc,
  textOwners: SwTextNode[],
): Generator<void, WriterTextFrameRecord[]> {
  const frames: WriterTextFrameRecord[] = [];
  const frameIndices = new Map<SwFlyFrameFormat, number>();
  for (const [format, start] of orderedFlySections(document)) {
    const anchor = encodeFlyAnchor(format, textOwners, frameIndices);
    frameIndices.set(format, frames.length);
    const items: SfxPoolItemSnapshot[] = [];
    for (const item of format.GetAttrSet().entries())
      if (item.Which() !== RES_ANCHOR && item.Which() !== RES_CNTNT)
        items.push(encodeSfxPoolItem(item));
    const parent = format.DerivedFrom();
    const formatRecord = {
      name: format.GetName(),
      ...(parent && parent !== document.GetDfltFrameFormat()
        ? { parentStyle: parent.GetName() }
        : {}),
      anchor,
      items,
    };
    const graphic = document
      .GetNodes()
      .at(start.GetIndex() + 1)
      .GetGrfNode();
    if (graphic) {
      frames.push({ ...formatRecord, graphic: encodeGraphicNode(graphic) });
      yield;
    } else {
      const blocks = yield* encodeSectionBlocks(document, start, textOwners);
      frames.push({ ...formatRecord, blocks });
    }
  }
  return frames;
}

/** Visits native fly sections in ownership order even after reanchoring changes registry dependencies. @param document - Actual native document. @returns Original sections in dependency order. */
function* orderedFlySections(
  document: SwDoc,
): IterableIterator<readonly [SwFlyFrameFormat, SwStartNode]> {
  const sections = new Map<SwFlyFrameFormat, SwStartNode>();
  const owners = new Map<SwStartNode, SwFlyFrameFormat>();
  for (const format of document.GetSpzFrameFormats()) {
    if (!(format instanceof SwFlyFrameFormat)) continue;
    const start = format.GetContent().GetContentIdx()?.GetNode();
    if (
      !(start instanceof SwStartNode) ||
      start.GetStartNodeType() !== SwStartNodeType.SwFlyStartNode
    )
      continue;
    sections.set(format, start);
    owners.set(start, format);
  }
  const emitted = new Set<SwFlyFrameFormat>();
  for (const original of sections.keys()) {
    const chain = new Set<SwFlyFrameFormat>();
    let format: SwFlyFrameFormat | undefined = original;
    while (format && !emitted.has(format)) {
      if (chain.has(format)) throw new Error("Writer fly anchors form a cycle.");
      chain.add(format);
      const parent: SwStartNode | null | undefined = format
        .GetAnchor()
        .GetAnchorNode()
        ?.FindFlyStartNode();
      format = parent ? owners.get(parent) : undefined;
    }
    for (const member of [...chain].reverse()) {
      const section = sections.get(member);
      if (!section) throw new Error("Writer fly section cannot be transported.");
      emitted.add(member);
      yield [member, section];
    }
  }
}

/** Encodes the anchor against its visited section or text coordinate. @param format - Original fly format. @param texts - Previously encoded text owners. @param frames - Previously encoded fly owners. @returns Transfer attachment. */
function encodeFlyAnchor(
  format: SwFlyFrameFormat,
  texts: readonly SwTextNode[],
  frames: ReadonlyMap<SwFlyFrameFormat, number>,
): WriterFrameAnchorRecord {
  const anchor = format.GetAnchor();
  const type = anchor.GetAnchorId();
  const target = anchor.GetAnchorNode();
  if (type === RndStdIds.FLY_AT_PAGE && anchor.GetPageNum())
    return { type, page: anchor.GetPageNum() };
  if (type === RndStdIds.FLY_AT_FLY) {
    const owner = target?.GetFlyFormat();
    const frame = owner instanceof SwFlyFrameFormat ? frames.get(owner) : undefined;
    if (frame !== undefined && target?.FindFlyStartNode() === target) return { type, frame };
  } else if (isTextFlyAnchor(type)) {
    const text = target?.GetTextNode();
    const node = text ? texts.indexOf(text) : -1;
    const offset = anchor.GetAnchorContentOffset();
    if (
      node >= 0 &&
      (type !== RndStdIds.FLY_AS_CHAR ||
        text?.GetpSwpHints()?.GetTextAttrForCharAt(offset)?.GetAttr().GetFrameFormat() === format)
    )
      return { type, node, offset };
  }
  throw new Error("Writer text-frame anchor cannot be transported.");
}

/** Restores native text frames and ordered contents through the same actual section creation used by HTML import. @param document - Actual destination. @param frames - Optional frame records. @param textOwners - Body and already-connected fly text owners. @returns Completion. */
export function* decodeTextFrames(
  document: SwDoc,
  frames: readonly WriterTextFrameRecord[] | undefined,
  textOwners: SwTextNode[],
): Generator<void, void> {
  if (frames === undefined) return;
  if (!Array.isArray(frames)) throw new Error("Stored Writer text frames are invalid.");
  const frameSections: SwStartNode[] = [];
  for (const record of frames as readonly WriterTextFrameRecord[]) {
    if (
      typeof record !== "object" ||
      record === null ||
      typeof record.name !== "string" ||
      (record.parentStyle !== undefined && typeof record.parentStyle !== "string") ||
      !record.anchor ||
      !Array.isArray(record.items) ||
      ("graphic" in record
        ? "blocks" in record
        : !Array.isArray(record.blocks) || record.blocks.length === 0)
    )
      throw new Error("Stored Writer text frame is invalid.");
    const type = record.anchor.type;
    const physicalPage =
      record.anchor.type === RndStdIds.FLY_AT_PAGE ? record.anchor.page : undefined;
    if (
      type === RndStdIds.FLY_AT_PAGE &&
      (physicalPage === undefined ||
        !Number.isInteger(physicalPage) ||
        physicalPage < 1 ||
        physicalPage > 65535)
    )
      throw new Error("Stored Writer frame has an invalid physical page anchor.");
    const position =
      physicalPage === undefined
        ? decodeFlyAnchor(record.anchor, textOwners, frameSections)
        : new SwPosition(document.GetNodes().GetEndOfContent());
    const anchor = new SwFormatAnchor(type, physicalPage);
    const set = new SfxItemSet(document.GetAttrPool(), aFrameFormatSetRange);
    let start: SwStartNode;
    try {
      if (physicalPage === undefined) anchor.SetAnchor(position);
      set.Put(anchor);
      decodeFlyItems(set, record.items);
      const mode = type === RndStdIds.FLY_AS_CHAR ? SetAttrMode.NOTXTATRCHR : SetAttrMode.DEFAULT;
      const format =
        "graphic" in record
          ? insertGraphic(document, position, set, record.graphic, mode)
          : MakeFlySection(document, type, position, set, mode);
      if (record.parentStyle !== undefined) {
        const parent = document.FindFrameFormatByName(record.parentStyle);
        if (!parent) throw new Error("Stored Writer frame style parent is missing.");
        format.SetDerivedFrom(parent);
      }
      format.SetFormatName(record.name);
      const content = format.GetContent().GetContentIdx()?.GetNode();
      if (!(content instanceof SwStartNode)) throw new Error("assert(Writer text-frame section)");
      start = content;
      frameSections.push(start);
    } finally {
      set.Dispose();
      anchor.Dispose();
      position.Dispose();
    }

    if ("graphic" in record) yield;
    else yield* decodeSectionBlocks(document, start, record.blocks, textOwners);
  }
}

/** Resolves one original attachment, validating its existing owner. @param anchor - Encoded native attachment. @param texts - Already decoded text owners. @param frames - Already decoded fly owners. @returns Owned native position. */
function decodeFlyAnchor(
  anchor: WriterFrameAnchorRecord,
  texts: readonly SwTextNode[],
  frames: readonly SwStartNode[],
): SwPosition {
  const { type } = anchor;
  if (type === RndStdIds.FLY_AT_FLY) {
    const owner = frames[anchor.frame];
    if (Number.isInteger(anchor.frame) && owner) return new SwPosition(owner);
  } else if (type !== RndStdIds.FLY_AT_PAGE && isTextFlyAnchor(type)) {
    const { node, offset } = anchor;
    const owner = texts[node];
    if (
      Number.isInteger(node) &&
      owner &&
      Number.isInteger(offset) &&
      offset >= 0 &&
      offset <= owner.Len() &&
      (type !== RndStdIds.FLY_AT_PARA || offset === 0) &&
      (type !== RndStdIds.FLY_AS_CHAR ||
        (owner.GetText().charAt(offset) === CH_TXTATR_BREAKWORD &&
          owner.GetpSwpHints()?.GetTextAttrForCharAt(offset) === undefined))
    )
      return new SwPosition(owner, offset);
  }
  throw new Error("Stored Writer text-frame anchor is invalid.");
}

/** Captures the original graphic independently of its Writer fly format. @param node - Actual graphic content. @returns Transfer record. */
function encodeGraphicNode(node: SwGrfNode): WriterGraphicNodeRecord {
  const graphic = node.GetGraphic();
  const size = node.GetTwipSize();
  const pixels = graphic.GetSizePixel();
  const contour = node.GetContourAPI();
  return {
    ...(contour ? { contour } : {}),
    ...(pixels.IsEmpty() ? {} : { pixelSize: [pixels.Width(), pixels.Height()] as const }),
    bytes: graphic.GetNativeData(),
    mediaType: graphic.mediaType,
    width: size.Width(),
    height: size.Height(),
    items: (node.GetpSwAttrSet()?.entries() ?? []).map(encodeSfxPoolItem),
  };
}

/** Checks item identity and restores original typed attributes inside their native owner. @param set - Actual target item set. @param items - Worker item records. @returns Nothing. */
function decodeFlyItems(set: SfxItemSet, items: readonly SfxPoolItemSnapshot[]): void {
  for (const snapshot of items) {
    if (
      !snapshot ||
      !Number.isInteger(snapshot.which) ||
      !set.GetRanges().some(
        /** Checks native WhichId membership. @param range - Native interval. @returns Whether admitted. */
        ([first, last]) => snapshot.which >= first && snapshot.which <= last,
      ) ||
      snapshot.which === RES_ANCHOR ||
      snapshot.which === RES_CNTNT
    )
      throw new Error("Stored Writer text-frame item is invalid.");
    const item = decodeSfxPoolItem(set.GetPool(), snapshot);
    try {
      set.Put(item);
    } finally {
      item.Dispose();
    }
  }
}

/** Validates the complete optional native polygon record before creating its image node. @param value - Worker contour. @returns Whether all native members are present. */
function isGraphicContour(value: SwNoTextContour): boolean {
  return (
    typeof value.pixel === "boolean" &&
    typeof value.automatic === "boolean" &&
    Array.isArray(value.polygons) &&
    value.polygons.every(
      /** Checks one original polygon. @param polygon - Untrusted vertices. @returns Whether valid. */
      (polygon) =>
        Array.isArray(polygon) &&
        polygon.length >= 3 &&
        polygon.every(
          /** Checks one original integer point. @param point - Untrusted coordinates. @returns Whether valid. */
          (point) =>
            Array.isArray(point) &&
            point.length === 2 &&
            Number.isSafeInteger(point[0]) &&
            Number.isSafeInteger(point[1]),
        ),
    )
  );
}

/** Recreates embedded data and attaches it through the real content operation. @param document - Destination Writer. @param position - Actual native anchor. @param frameItems - Frame attributes. @param record - Transferred graphic record. @param mode - Native insertion mode. @returns Registered image fly format. */
function insertGraphic(
  document: SwDoc,
  position: SwPosition,
  frameItems: SfxItemSet,
  record: WriterGraphicNodeRecord,
  mode: SetAttrMode,
): SwFlyFrameFormat {
  if (
    !record ||
    !ArrayBuffer.isView(record.bytes) ||
    Object.prototype.toString.call(record.bytes) !== "[object Uint8Array]" ||
    record.bytes.length === 0 ||
    typeof record.mediaType !== "string" ||
    !/^image\/[\w.+-]+$/u.test(record.mediaType) ||
    !Number.isSafeInteger(record.width) ||
    !Number.isSafeInteger(record.height) ||
    record.width < 0 ||
    record.height < 0 ||
    !Array.isArray(record.items)
  )
    throw new Error("Stored Writer graphic frame is invalid.");
  const pixels = record.pixelSize;
  if (
    pixels !== undefined &&
    (!Array.isArray(pixels) ||
      pixels.length !== 2 ||
      !Number.isSafeInteger(pixels[0]) ||
      !Number.isSafeInteger(pixels[1]) ||
      pixels[0] <= 0 ||
      pixels[1] <= 0)
  )
    throw new Error("Stored Writer graphic pixel extent is invalid.");
  if (record.contour !== undefined && (!record.contour || !isGraphicContour(record.contour)))
    throw new Error("Stored Writer graphic contour is invalid.");
  const embedded = new Graphic(
    record.bytes,
    record.mediaType,
    new Size(record.width, record.height),
    pixels && new Size(pixels[0], pixels[1]),
  );
  const attributes = new SfxItemSet(document.GetAttrPool(), aNoTextNodeSetRange);
  const selection = new SwPaM(position);
  try {
    decodeFlyItems(attributes, record.items);
    const format = document
      .GetDocumentContentOperationsManager()
      .InsertGraphic(
        selection,
        embedded,
        frameItems,
        attributes.Count() ? attributes : undefined,
        mode,
      );
    if (record.contour) {
      const start = format.GetContent().GetContentIdx()?.GetNode();
      start
        ?.GetNodes()
        .at(start.GetIndex() + 1)
        .GetGrfNode()
        ?.SetContourAPI(record.contour);
    }
    return format;
  } finally {
    selection.Dispose();
    attributes.Dispose();
  }
}

/** Named frame style record independent of live fly selection or anchor positions. */
export interface WriterFrameStyleRecord {
  readonly autoUpdate?: boolean;
  readonly hidden?: boolean;
  readonly name: string;
  readonly parent?: string;
  readonly poolId: number;
  readonly anchorType?: RndStdIds;
  readonly items: readonly SfxPoolItemSnapshot[];
}

/** Encodes registered native named frame styles before their fly clients. @param document - Native document. @returns Cloneable style graph. */
export function encodeFrameStyles(document: SwDoc): WriterFrameStyleRecord[] {
  const root = document.GetDfltFrameFormat();
  const styles: WriterFrameStyleRecord[] = [];
  for (const format of document.GetFrameFormats()) {
    if (format === root || format.IsAuto()) continue;
    const parent = format.DerivedFrom();
    const items = [];
    for (const item of format.GetAttrSet().entries())
      if (item.Which() !== RES_ANCHOR && item.Which() !== RES_CNTNT)
        items.push(encodeSfxPoolItem(item));
    const anchor = format.GetAttrSet().GetItemIfSet(RES_ANCHOR, false);
    styles.push({
      name: format.GetName(),
      ...(parent && parent !== root ? { parent: parent.GetName() } : {}),
      poolId: format.GetPoolFormatId(),
      autoUpdate: format.IsAutoUpdateOnDirectFormat(),
      ...(format.IsHidden() ? { hidden: true } : {}),
      ...(anchor instanceof SwFormatAnchor ? { anchorType: anchor.GetAnchorId() } : {}),
      items,
    });
  }
  return styles;
}

/** Installs the ordinary named styles and resolves their inherited items before any flies are restored. @param document - Native document. @param records - Optional named styles from the Worker. @returns Nothing. */
export function decodeFrameStyles(
  document: SwDoc,
  records: readonly WriterFrameStyleRecord[] | undefined,
): void {
  if (records === undefined) return;
  if (!Array.isArray(records)) throw new Error("Stored Writer frame styles are invalid.");
  const manager = document.getIDocumentStylePoolAccess();
  const root = document.GetDfltFrameFormat();
  const formats = new Map<string, SwFrameFormat>();
  for (const record of records as readonly WriterFrameStyleRecord[]) {
    if (
      typeof record?.name !== "string" ||
      !record.name ||
      record.name === root.GetName() ||
      formats.has(record.name) ||
      !Array.isArray(record.items) ||
      !Number.isInteger(record.poolId) ||
      record.poolId < 0 ||
      record.poolId > 65535 ||
      (record.parent !== undefined && typeof record.parent !== "string") ||
      (record.autoUpdate !== undefined && typeof record.autoUpdate !== "boolean") ||
      (record.hidden !== undefined && typeof record.hidden !== "boolean") ||
      (record.anchorType !== undefined &&
        !isTextFlyAnchor(record.anchorType) &&
        record.anchorType !== RndStdIds.FLY_AT_FLY &&
        record.anchorType !== RndStdIds.FLY_AT_PAGE)
    )
      throw new Error("Stored Writer frame style is invalid.");
    const builtin =
      record.poolId >= SwPoolFormatId.FRM_BEGIN && record.poolId < SwPoolFormatId.FRM_END;
    const format = builtin
      ? manager.GetFrameFormatFromPool(record.poolId)
      : manager.MakeFrameFormat(record.name, root);
    if (!format || (builtin && formats.has(format.GetName())))
      throw new Error("Stored Writer frame style identity is invalid.");
    format.SetFormatName(record.name);
    format.SetPoolFormatId(record.poolId);
    format.SetHidden(record.hidden ?? false);
    if (record.autoUpdate !== undefined) format.SetAutoUpdateOnDirectFormat(record.autoUpdate);
    formats.set(record.name, format);
  }
  for (const record of records as readonly WriterFrameStyleRecord[]) {
    const format = formats.get(record.name);
    const parent = record.parent === undefined ? root : formats.get(record.parent);
    if (!format || !parent || (format.DerivedFrom() !== parent && !format.SetDerivedFrom(parent)))
      throw new Error("Stored Writer frame style hierarchy is invalid.");
    const items = new SfxItemSet(document.GetAttrPool(), aFrameFormatSetRange);
    try {
      decodeFlyItems(items, record.items);
      if (record.anchorType !== undefined) items.Put(new SwFormatAnchor(record.anchorType), true);
      for (const item of [...format.GetAttrSet().entries()]) format.ResetFormatAttr(item.Which());
      format.SetFormatAttrSet(items);
    } finally {
      items.Dispose();
    }
  }
}
