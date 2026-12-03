/** @fileoverview Consumed EditView::ChangeFontSize over native edit selections and font items. */
import {
  EE_CHAR_FONTHEIGHT,
  EE_CHAR_FONTHEIGHT_CJK,
  EE_CHAR_FONTHEIGHT_CTL,
} from "../../inc/eeitem";
import { EditPaM } from "../../inc/EditPaM";
import { EditSelection } from "../../inc/EditSelection";
import { SvxFontHeightItem } from "../../inc/fhgtitem";
import { DICTIONARY_WORD } from "../../../offapi/com/sun/star/i18n/WordType";
import { SfxItemSet } from "../../../svl/source/items/itemset";
import { FontList } from "../../../svtools/source/control/ctrltool";
import { MapUnit } from "../../../tools/inc/mapunit";
import { LogicToLogic } from "../../../vcl/source/outdev/map";
import type { ImpEditEngine } from "./impedit.lifecycle";

const heights = [EE_CHAR_FONTHEIGHT, EE_CHAR_FONTHEIGHT_CJK, EE_CHAR_FONTHEIGHT_CTL] as const;

/** Resolves the original scale resource and percentage fallback in tenths of a point. @param grow - Increment direction. @param current - Current height. @returns Native next height. */
function nextHeight(grow: boolean, current: number): number {
  const sizes = FontList.GetStdSizeAry();
  for (let index = 0; index < sizes.length; index++) {
    const size = sizes[index] ?? 0;
    if (!size) break;
    if (grow && size > current) return size;
    if (!grow && index > 0 && size >= current) {
      const previous = sizes[index - 1] as number;
      if (sizes[0] !== undefined && sizes[0] < current) return previous;
      break;
    }
  }
  const step = Math.trunc((current + 5) / 10);
  return grow ? Math.min(current + step, 9999) : Math.max(current - step, 2);
}

/** Applies the native size change to all script heights in one edit portion. @param engine - Active EditEngine implementation. @param selection - Actual native portion. @param grow - Increment direction. @returns Whether any height changed. */
function changePortion(engine: ImpEditEngine, selection: EditSelection, grow: boolean): boolean {
  const current = engine.GetAttribs(selection);
  const changed = new SfxItemSet(engine.GetEmptyItemSet());
  let modified = false;
  try {
    for (const which of heights) {
      const item = current.Get(which) as SvxFontHeightItem;
      const unit = current.GetPool().GetMetric(which);
      const tenths = Number(LogicToLogic(BigInt(item.GetHeight()) * 10n, unit, MapUnit.MapPoint));
      const next = nextHeight(grow, tenths);
      if (next < 2 || next > 9999) continue;
      const stored = Number(LogicToLogic(BigInt(next), MapUnit.MapPoint, unit) / 10n);
      if (stored !== item.GetHeight()) {
        current.Put(new SvxFontHeightItem(stored, 100, which), true);
        modified = true;
      }
    }
    if (modified) {
      for (const which of heights) changed.Put(current.Get(which));
      engine.SetAttribs(selection, changed);
    }
    return modified;
  } finally {
    changed.Dispose();
    current.Dispose();
  }
}

/** Applies the EditView size step to each selected native character portion or the caret word. @param engine - Active engine. @param source - Actual selection. @param grow - Increment direction. @returns Whether a size changed. */
export function ChangeFontSize(
  engine: ImpEditEngine,
  source: EditSelection,
  grow: boolean,
): boolean {
  const doc = engine.GetEditDoc();
  const selected = new EditSelection(source);
  selected.Adjust(doc);
  const range = selected.HasRange() ? selected : engine.SelectWord(selected, DICTIONARY_WORD);
  if (!range.HasRange()) return changePortion(engine, range, grow);
  const first = doc.GetPos(range.Min().GetNode());
  const last = doc.GetPos(range.Max().GetNode());
  let modified = false;
  for (let para = first; para <= last; para++) {
    const node = doc.GetObject(para);
    if (!node) continue;
    const start = para === first ? range.Min().GetIndex() : 0;
    const end = para === last ? range.Max().GetIndex() : node.Len();
    const boundaries = new Set([start, end]);
    const portions = engine.IsFormatted()
      ? engine.GetParaPortions().SafeGetObject(para)?.GetTextPortions()
      : undefined;
    if (portions?.Count()) {
      let offset = 0;
      for (let index = 0; index < portions.Count(); index++) {
        offset += portions.at(index).GetLen();
        if (offset > start && offset < end) boundaries.add(offset);
      }
    } else {
      // The browser EditEngine uses hard-attribute boundaries when no VCL layout is present.
      for (const item of node.GetCharAttribs().GetAttribs()) {
        if (item.GetStart() > start && item.GetStart() < end) boundaries.add(item.GetStart());
        if (item.GetEnd() > start && item.GetEnd() < end) boundaries.add(item.GetEnd());
      }
    }
    let from = start;
    for (const to of [...boundaries].sort(
      /** Sorts native portion ends in UTF-16 order. @param left - First boundary. @param right - Second boundary. @returns Sort order. */
      (left, right) => left - right,
    )) {
      if (to > from)
        modified =
          changePortion(
            engine,
            new EditSelection(new EditPaM(node, from), new EditPaM(node, to)),
            grow,
          ) || modified;
      from = to;
    }
  }
  return modified;
}
