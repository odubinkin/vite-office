/** @fileoverview Browser-only transfer of canonical four-page-frame item sets and native usage/default-grid state; core page descriptors never own a parallel JSON geometry catalog. */
import {
  type SwPageDesc,
  type SwPageFootnoteInfo,
  validateWriterPageDescriptor,
} from "../../../source/core/layout/pagedesc";
import { BorderLineStyle } from "../../../../offapi/com/sun/star/table/BorderLineStyle";
import { SvxNumType } from "../../../../editeng/inc/svxenum";
import type { SwDoc } from "../../../source/core/doc/doc";
import { RES_FOOTER, RES_HEADER, RES_TEXTGRID } from "../../../inc/hintids";
import type { SfxPoolItemSnapshot } from "../../../../svl/source/items/poolitem";
import { encodeSfxPoolItem, decodeSfxItemSet, decodeSfxPoolItem } from "./item-codec";

/** Page geometry/follow identity stays in its existing record; this record carries canonical item deltas and usage flags. */
export interface WriterPageFormatRecord {
  readonly hidden?: boolean;
  readonly useOn: number;
  readonly numberingType?: SvxNumType;
  readonly footnoteSeparator?: SwPageFootnoteInfo;
  readonly formats: readonly (readonly SfxPoolItemSnapshot[])[];
  readonly names?: readonly string[];
  readonly poolIds?: readonly number[];
  readonly registerStyleId?: string;
}
/** Serializes the four actual frame item sets without flattening inherited/default attributes. @param page - Native descriptor. @returns Record. */
export function encodePageFormats(page: SwPageDesc): WriterPageFormatRecord {
  const register = page.GetRegisterFormatColl();
  const numberingType = page.GetNumType().GetNumberingType();
  const separator = page.GetFootnoteInfo();
  return {
    ...(page.IsHidden() ? { hidden: true } : {}),
    footnoteSeparator: separator,
    ...(register ? { registerStyleId: register.id } : {}),
    ...(numberingType === SvxNumType.SVX_NUM_ARABIC ? {} : { numberingType }),
    poolIds: [page.GetMaster(), page.GetLeft(), page.GetFirstMaster(), page.GetFirstLeft()].map(
      /** Copies original per-frame pool identities, including UNKNOWN. @param frame - Actual frame. @returns Native unsigned16 ID. */
      (frame) => frame.GetPoolFormatId(),
    ),
    names: [page.GetMaster(), page.GetLeft(), page.GetFirstMaster(), page.GetFirstLeft()].map(
      /** Copies independent original frame-format names. @param frame - Frame. @returns Name. */ (
        frame,
      ) => frame.GetName(),
    ),
    useOn: page.ReadUseOn(),
    formats: [page.GetMaster(), page.GetLeft(), page.GetFirstMaster(), page.GetFirstLeft()].map(
      /** Serializes native direct items only. @param format - Frame. @returns Snapshots. */ (
        format,
      ) => {
        const items: SfxPoolItemSnapshot[] = [];
        for (const item of format.GetAttrSet().entries())
          if (item.Which() !== RES_HEADER && item.Which() !== RES_FOOTER)
            items.push(encodeSfxPoolItem(item));
        return items;
      },
    ),
  };
}
/** Restores four independent canonical sets; omitted data is the existing pre-frame-record browser format. @param page - Descriptor. @param candidate - Untrusted boundary value. @returns Nothing. */
export function restorePageFormats(page: SwPageDesc, candidate: unknown): void {
  if (candidate === undefined) return;
  if (
    typeof candidate !== "object" ||
    candidate === null ||
    !("useOn" in candidate) ||
    !("formats" in candidate) ||
    typeof candidate.useOn !== "number" ||
    !Number.isInteger(candidate.useOn) ||
    candidate.useOn < 0 ||
    candidate.useOn > 65535 ||
    !Array.isArray(candidate.formats) ||
    candidate.formats.length !== 4
  )
    throw new Error("Writer page format record is invalid.");
  const frames = [page.GetMaster(), page.GetLeft(), page.GetFirstMaster(), page.GetFirstLeft()];
  if (
    "names" in candidate &&
    (!Array.isArray(candidate.names) ||
      candidate.names.length !== 4 ||
      candidate.names.some(
        /** Validates original logical names. @param name - Name. @returns Invalid. */ (name) =>
          typeof name !== "string",
      ))
  )
    throw new Error("Writer page frame names are invalid.");
  if (
    "poolIds" in candidate &&
    (!Array.isArray(candidate.poolIds) ||
      candidate.poolIds.length !== 4 ||
      candidate.poolIds.some(
        /** Validates untrusted native pool identities before mutating owners. @param id - Candidate ID. @returns Invalid. */
        (id) => typeof id !== "number" || !Number.isInteger(id) || id < 0 || id > 65535,
      ))
  )
    throw new Error("Writer page frame pool identities are invalid.");
  for (let index = 0; index < 4; ++index) {
    const frame = frames[index] as (typeof frames)[number],
      row: unknown = candidate.formats[index];
    if ("names" in candidate) frame.SetFormatName((candidate.names as string[])[index] as string);
    if ("poolIds" in candidate)
      frame.SetPoolFormatId((candidate.poolIds as number[])[index] as number);
    if (!Array.isArray(row)) throw new Error("Writer page frame items are invalid.");
    const seen = new Set<number>();
    for (const item of row) {
      if (
        typeof item !== "object" ||
        item === null ||
        typeof item.which !== "number" ||
        !Number.isInteger(item.which) ||
        seen.has(item.which) ||
        item.which === RES_HEADER ||
        item.which === RES_FOOTER ||
        !frame
          .GetAttrSet()
          .GetRanges()
          .some(
            /** Checks actual frame admission ranges. @param range - Range. @returns Admission. */ ([
              first,
              last,
            ]) => item.which >= first && item.which <= last,
          )
      )
        throw new Error("Writer page frame item identity is invalid.");
      seen.add(item.which);
    }
    frame.ResetAllFormatAttr();
    decodeSfxItemSet(frame.GetAttrSet(), row as SfxPoolItemSnapshot[]);
  }
  if ("hidden" in candidate) {
    if (typeof candidate.hidden !== "boolean")
      throw new Error("Writer page style visibility is invalid.");
    page.SetHidden(candidate.hidden);
  }
  page.WriteUseOn(candidate.useOn);
  if ("numberingType" in candidate) {
    const type = candidate.numberingType;
    if (typeof type !== "number" || !Number.isInteger(type) || type < -32768 || type > 32767)
      throw new Error("Writer page numbering type is invalid.");
    page.SetNumType(type as SvxNumType);
  }
  if ("footnoteSeparator" in candidate) {
    const item = candidate.footnoteSeparator;
    if (
      !item ||
      typeof item !== "object" ||
      !("lineWidth" in item) ||
      !("topDistance" in item) ||
      !("bottomDistance" in item) ||
      typeof item.lineWidth !== "number" ||
      typeof item.topDistance !== "number" ||
      typeof item.bottomDistance !== "number" ||
      ![item.lineWidth, item.topDistance, item.bottomDistance].every(Number.isSafeInteger)
    )
      throw new Error("Writer page footnote separator is invalid.");
    const defaults = page.GetFootnoteInfo();
    const {
      maxHeight = defaults.maxHeight,
      lineStyle = defaults.lineStyle,
      lineColor = defaults.lineColor,
      adjustment = defaults.adjustment,
      relativeWidth = defaults.relativeWidth,
    } = item as Partial<SwPageFootnoteInfo>;
    if (
      !Number.isSafeInteger(maxHeight) ||
      maxHeight < 0 ||
      ![
        BorderLineStyle.NONE,
        BorderLineStyle.SOLID,
        BorderLineStyle.DOTTED,
        BorderLineStyle.DASHED,
      ].includes(lineStyle) ||
      !Number.isSafeInteger(lineColor) ||
      lineColor < 0 ||
      lineColor > 0xffffff ||
      (adjustment !== 0 && adjustment !== 1 && adjustment !== 2) ||
      !Number.isFinite(relativeWidth) ||
      relativeWidth < 0 ||
      relativeWidth > 1.27
    )
      throw new Error("Writer page footnote settings are invalid.");
    page.SetFootnoteInfo({
      maxHeight,
      lineStyle,
      lineColor,
      adjustment,
      relativeWidth,
      lineWidth: item.lineWidth,
      topDistance: item.topDistance,
      bottomDistance: item.bottomDistance,
    });
  }
  validateWriterPageDescriptor(page.GetValue(), true);
}
/** Encodes a real document-pool grid override; absence retains native static defaults. @param doc - Document. @returns Snapshot or undefined. */
export function encodeTextGridDefault(doc: SwDoc): SfxPoolItemSnapshot | undefined {
  const item = doc.GetAttrPool().GetUserDefaultItem(RES_TEXTGRID);
  return item === null ? undefined : encodeSfxPoolItem(item);
}
/** Restores the native pool override before page frames are resolved. @param doc - Document. @param candidate - Optional snapshot. @returns Nothing. */
export function restoreTextGridDefault(doc: SwDoc, candidate: unknown): void {
  if (candidate === undefined) return;
  if (
    typeof candidate !== "object" ||
    candidate === null ||
    !("which" in candidate) ||
    candidate.which !== RES_TEXTGRID ||
    !("value" in candidate)
  )
    throw new Error("Writer default grid record is invalid.");
  doc
    .GetAttrPool()
    .SetUserDefaultItem(decodeSfxPoolItem(doc.GetAttrPool(), candidate as SfxPoolItemSnapshot));
}
