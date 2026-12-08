/** @fileoverview Maintains the Writer paragraph hint collection during inline attribute changes. */
import { SwTextTOXMark } from "./atrtox";
import { SwTextRefMark } from "./atrref";
import { RES_TXTATR_REFMARK, RES_TXTATR_TOXMARK } from "../../../inc/hintids";
/** @fileoverview Owns portable hint insertion, copying and projection at the native ndtxt.cxx text-node responsibility boundary. */
import { ApplyCutTextNodeAttributes } from "./ndtxt-join";
import { DestroyTextNodeAttribute } from "./thints-insert";
import { SwContentIndexUpdateMode } from "../bastyp/index";
import { SwTextINetFormat } from "./txtatr2";
import { SvxAdjust } from "../../../../editeng/inc/adjustitem";
import type { SvxFontItem } from "../../../../editeng/inc/fontitem";
import { SwInsertFlags } from "../../../inc/IDocumentContentOperations";
import type { SwNodes } from "../docnode/nodes";
import type { SfxItemSet } from "../../../../svl/source/items/itemset";
import {
  SwTextNode,
  type SwTextFragment,
  type WriterCharacterFormat,
  type WriterParagraphAlignment,
} from "./ndtxt";
import type { WriterHyperlink } from "./fmtatr2";
import { SwpHints, type WriterTextRunLike } from "./ndhints";
import { SetAttrMode } from "../../../inc/swtypes";
import { SwTextFlyCnt } from "../../../inc/txtflcnt";
import { SwTextField } from "../../../inc/txtfld";
import {
  CH_TXT_ATR_FIELDEND,
  CH_TXT_ATR_FIELDSEP,
  CH_TXT_ATR_FIELDSTART,
  CH_TXT_ATR_INPUTFIELDEND,
  CH_TXT_ATR_INPUTFIELDSTART,
  CH_TXTATR_BREAKWORD,
  CH_TXTATR_NEWLINE,
  CH_TXTATR_INWORD,
  RES_TXTATR_ANNOTATION,
  RES_TXTATR_AUTOFMT,
  RES_TXTATR_FIELD,
  RES_TXTATR_FLYCNT,
  RES_TXTATR_LINEBREAK,
} from "../../../inc/hintids";
import { SwTextLineBreak } from "./attrlinebreak";
import { isTextFormatHint, SwFormatAutoFormat } from "./txatbase";
import { SfxItemSet as NativeItemSet } from "../../../../svl/source/items/itemset";
import { WRITER_CHARACTER_WHICH_RANGES } from "../../../inc/hintids";

/** Validates the existing text-node range contract at the source-owned responsibility split. @param node - Actual paragraph. @param start - Inclusive offset. @param end - Exclusive offset. @returns Nothing. */
export function AssertTextNodeRange(node: SwTextNode, start: number, end: number): void {
  if (
    !Number.isInteger(start) ||
    !Number.isInteger(end) ||
    start < 0 ||
    end < start ||
    end > node.Len()
  )
    throw new Error("Writer text range is outside the text node.");
}

/** Returns the represented GetExpandText result for a model-local span. @param node - Source paragraph. @param start - Inclusive model offset. @param end - Exclusive model offset. @returns Text without field delimiters or break-word placeholders. */
export function GetTextNodeExpandedText(node: SwTextNode, start: number, end: number): string {
  return node
    .GetText()
    .slice(start, end)
    .replaceAll(
      CH_TXTATR_BREAKWORD,
      /** Expands ordinary fields and discards other word-breaking dummies. @param _marker - Field character. @param offset - Offset in the copied span. @returns Field expansion. */
      (_marker, offset: number) =>
        node
          .GetpSwpHints()
          ?.GetTextAttrForCharAt(start + offset, RES_TXTATR_FIELD)
          ?.GetAttr()
          .GetField()
          .Expand() ?? "",
    )
    .replaceAll(CH_TXT_ATR_FIELDSTART, "")
    .replaceAll(CH_TXT_ATR_FIELDSEP, "")
    .replaceAll(CH_TXT_ATR_FIELDEND, "")
    .replaceAll(CH_TXT_ATR_INPUTFIELDSTART, "")
    .replaceAll(CH_TXT_ATR_INPUTFIELDEND, "")
    .replaceAll(CH_TXTATR_INWORD, "");
}

/** Erases represented point attributes before the native differential replacement. @param node - Actual paragraph. @param start - Inclusive offset. @param end - Exclusive offset. @returns Remaining text length to replace. */
export function EraseTextNodeReplacementDummies(
  node: SwTextNode,
  start: number,
  end: number,
): number {
  AssertTextNodeRange(node, start, end);
  const hints = node.GetpSwpHints();
  for (let i = 0; hints !== undefined && i < hints.Count(); i++) {
    const hint = hints.Get(i);
    const offset = hint.GetStart();
    if (offset >= end) break;
    if (
      offset >= start &&
      hint.HasDummyChar() &&
      !(hint instanceof SwTextField) &&
      !(hint instanceof SwTextTOXMark) &&
      !(hint instanceof SwTextRefMark) &&
      !(hint instanceof SwTextLineBreak) &&
      !(hint instanceof SwTextFlyCnt && hint.GetGraphicSection())
    )
      throw new Error("Writer dummy-character replacement is not implemented.");
  }
  let remainingEnd = end;
  for (let offset = start; offset < remainingEnd; offset++) {
    const marker = node.GetText().charAt(offset);
    const hints = node.GetpSwpHints();
    const hint =
      marker === CH_TXTATR_BREAKWORD
        ? (hints?.GetTextAttrForCharAt(offset) ??
          hints?.GetTextAttrForCharAt(offset, RES_TXTATR_FIELD))
        : marker === CH_TXTATR_INWORD
          ? (hints?.GetTextAttrForCharAt(offset, RES_TXTATR_ANNOTATION) ??
            hints?.GetTextAttrForCharAt(offset, RES_TXTATR_REFMARK) ??
            hints?.GetTextAttrForCharAt(offset, RES_TXTATR_TOXMARK))
          : marker === CH_TXTATR_NEWLINE
            ? hints?.GetTextAttrForCharAt(offset, RES_TXTATR_LINEBREAK)
            : undefined;
    if (!hint) continue;
    node.EraseText(offset, 1);
    remainingEnd--;
  }
  return remainingEnd - start;
}

/** Preserves CutText's equal-end attributes in an empty split suffix and removes closed empty hints. Full CutImpl ownership remains unverified. @param node - Source. @param offset - Split position. @param suffix - Captured nonempty suffix hints. @returns Remaining suffix hints. */
export function SplitTextNodeEndHints(
  node: SwTextNode,
  offset: number,
  suffix: SwpHints,
): SwpHints {
  if (offset !== node.Len()) return suffix;
  const hints = new SwpHints(node.GetDoc().GetAttrPool());
  for (const hint of node.GetpSwpHints()?.entries() ?? []) {
    if (hint.end !== offset || hint.DontExpand()) continue;
    const copied = hint.clone();
    copied.SetStart(0);
    copied.SetEnd(0);
    hints.Insert(copied);
  }
  return hints;
}

/** Moves eligible full-span attributes using native start-map traversal and successful SetAttr removal. @param node - Actual paragraph owner. @returns Nothing. */
export function MoveTextAttrToAttrSet(node: SwTextNode): void {
  const hints = node.GetpSwpHints();
  for (let index = 0; hints !== undefined && index < hints.Count(); index++) {
    const hint = hints.Get(index);
    if (hint.GetStart() !== 0) break;
    const end = hint.GetEnd();
    if (end === undefined) continue;
    if (end < node.Len() || hint.IsCharFormatAttr()) break;
    if (hint.IsDontMoveAttr()) continue;
    const item = hint.GetAttr();
    if (
      node.SetAttr(
        hint.Which() === RES_TXTATR_AUTOFMT ? (item as SwFormatAutoFormat).GetStyleHandle() : item,
      )
    ) {
      hints.DeleteAtPos(index);
      DestroyTextNodeAttribute(hint);
      index--;
    }
  }
}

/** Copies the existing browser cross-document graph binding without adding a second node owner. Native paragraph operations remain on SwTextNode. @param source - Actual original node. @param nodes - Destination native array. @returns Detached independent node. */
export function CloneTextNodeTo(source: SwTextNode, nodes: SwNodes): SwTextNode {
  const clone = new SwTextNode(
    nodes,
    nodes.GetEndOfContent().StartOfSectionNode(),
    nodes.GetDoc().CopyTextColl(source.GetTextFormatColl()),
  );
  const direct = source.GetpSwAttrSet();
  if (direct) clone.SetAttr(direct);
  clone.SetText(source.GetText());
  clone.SetListGeometryWins(source.DoesListGeometryWin());
  return clone;
}
/** Whole-paragraph CutText hint transfer for native JoinNext/JoinPrev: destination coordinates are updated before actual detached source attributes are inserted. @param node - Actual surviving paragraph, already containing the combined text. @param source - Actual removed paragraph. @param offset - Destination insertion offset. @param prepend - Whether existing destination hints move right. @param oldLength - Destination length before insertion. @param consume - Transfer actual source owners for native Cut, or retain source for the established portable copy adapter. @returns Actual destination map. */
export function AppendTextNodeHints(
  node: SwTextNode,
  source: SwTextNode,
  offset: number,
  prepend = false,
  oldLength = node.Len() - source.Len(),
  consume = false,
): SwpHints {
  const result = node.GetOrCreateSwpHints(),
    length = source.Len();
  if (prepend) result.Update(oldLength, 0, length);
  if (!length) {
    for (const hint of source.GetpSwpHints()?.entries() ?? [])
      node.InsertItem(hint.format, offset, offset, SetAttrMode.IS_COPY);
    return node.GetpSwpHints() ?? result;
  }
  if (!consume) {
    const copied = source.GetpSwpHints()?.shifted(offset);
    try {
      const merged = new SwpHints(node.GetDoc().GetAttrPool(), [
        ...result.entries(),
        ...(copied?.entries() ?? []),
      ]);
      result.TransferPointHints(merged);
      copied?.TransferPointHints(merged);
      return merged;
    } finally {
      copied?.Dispose();
    }
  }
  ApplyCutTextNodeAttributes(node, source, oldLength, offset);
  const originalHints = new Set(source.GetpSwpHints()?.entries() ?? []);
  const fragment = source.CutTextFragment(0, length, true);
  try {
    while (fragment.hints.Count()) {
      const hint = fragment.hints.Get(0);
      fragment.hints.DeleteAtPos(0);
      hint.SetStart(hint.GetStart() + offset);
      const end = hint.GetEnd();
      if (end !== undefined) hint.SetEnd(end + offset);
      node.InsertHint(
        hint,
        SetAttrMode.NOTXTATRCHR |
          SetAttrMode.DONTREPLACE |
          (isTextFormatHint(hint) && !originalHints.has(hint) ? SetAttrMode.IS_COPY : 0),
      );
    }
  } finally {
    fragment.hints.Dispose();
  }
  return node.GetpSwpHints() ?? result;
}

/** Rebinds replacement maps before releasing old node backlinks. @param node - Owner. @param previous - Old map. @param next - New map. @returns New owned map, including allocated empty maps. */
export function ReplaceTextNodeHints(
  node: SwTextNode,
  previous: SwpHints | undefined,
  next: SwpHints | undefined,
): SwpHints | undefined {
  if (previous === next) return next;
  const retained = new Set(next?.entries() ?? []);
  for (const hint of previous?.entries() ?? [])
    if (!retained.has(hint) && hint instanceof SwTextINetFormat) hint.EndListeningAll();
  next?.BindToTextNode(node);
  previous?.BindToTextNode(undefined);
  previous?.Dispose();
  return next;
}

/** Validates ranges before making destination-owned hint snapshots. @param node - Destination. @param hints - Input container. @returns Copied hints. */
export function CopyTextNodeHints(node: SwTextNode, hints: SwpHints): SwpHints {
  for (const hint of hints.entries())
    if (hint.end > node.Len()) throw new Error("Writer text hint is outside the text node.");
  return hints.clone(node.GetDoc().GetAttrPool());
}

/** Builds a detached insertion fragment from the supported effective items. @param node - Context node. @param text - Fragment text. @param attributes - Character items. @param hyperlink - Optional link. @returns Detached text fragment. */
export function CreateTextNodeFragment(
  node: SwTextNode,
  text: string,
  attributes: SfxItemSet,
  hyperlink?: WriterHyperlink,
): SwTextFragment {
  return {
    text,
    hints: new SwpHints(node.GetDoc().GetAttrPool()).createItemHints(
      text.length,
      attributes,
      node.GetSwAttrSet(),
      hyperlink,
    ),
  };
}

/** Projects one native node range to immutable runs. @param node - Source node. @param start - Inclusive offset. @param end - Exclusive offset. @returns Derived runs. */
export function copyWriterTextRangeRuns(
  node: SwTextNode,
  start: number,
  end: number,
): readonly WriterTextRunLike[] {
  const fragment = node.CaptureTextFragment(start, end);
  try {
    return fragment.hints.toTextRuns(fragment.text, node.GetSwAttrSet());
  } finally {
    fragment.hints.Dispose();
  }
}

/** Projects a complete node without storing run state in SwTextNode. @param node - Canonical node. @returns Derived runs. */
export function projectWriterTextRuns(node: SwTextNode | undefined): readonly WriterTextRunLike[] {
  if (node === undefined) return [];
  return (node.GetpSwpHints() ?? new SwpHints(node.GetDoc().GetAttrPool())).toTextRuns(
    node.GetText(),
    node.GetSwAttrSet(),
  );
}

/** Prepares owned insertion hints using native modes and optional portable explicit values. @param node - Actual owner. @param text - Inserted text. @param offset - Position. @param mode - Native flags. @param attributes - Optional explicit items. @param hyperlink - Optional explicit link. @returns Updated owned map. */
export function InsertTextNodeHints(
  node: SwTextNode,
  text: string,
  offset: number,
  mode: SwInsertFlags,
  attributes?: SfxItemSet,
  hyperlink?: WriterHyperlink,
): SwpHints {
  const hints = node.GetpSwpHints() ?? new SwpHints(node.GetDoc().GetAttrPool());
  hints.BindToTextNode(node);
  return hints.insertText(
    node.Len(),
    offset,
    text.length,
    attributes === undefined && hyperlink === undefined
      ? undefined
      : (attributes ?? node.GetCharacterItemsAt(offset)),
    node.GetSwAttrSet(),
    hyperlink,
    mode,
  );
}

/** Snapshots effective native character items at a collapsed caret,including inherited item values. @param node - Native owner. @param offset - UTF-16 caret offset. @returns Independent native item snapshot. */
export function GetTextNodeCharacterItems(node: SwTextNode, offset: number): SfxItemSet {
  if (!Number.isInteger(offset) || offset < 0 || offset > node.Len())
    throw new Error("Writer character-format caret is outside the text node.");
  const items = new NativeItemSet(node.GetDoc().GetAttrPool(), WRITER_CHARACTER_WHICH_RANGES);
  node.GetParaAttr(items, offset, offset);
  return items;
}

/** Creates a native fragment with one toggled character item. @param node - Native owner. @param start - Inclusive source offset. @param end - Exclusive source offset. @param format - Toggled item group. @returns Native formatted fragment. */
export function CreateTextNodeToggledFragment(
  node: SwTextNode,
  start: number,
  end: number,
  format: WriterCharacterFormat,
): SwTextFragment {
  const fragment = node.CaptureTextFragment(start, end);
  try {
    return {
      text: fragment.text,
      hints: fragment.hints.toggleCharacterFormat(
        fragment.text.length,
        0,
        fragment.text.length,
        format,
        node.GetSwAttrSet(),
      ),
    };
  } finally {
    fragment.hints.Dispose();
  }
}

/** Creates a native fragment with replacement hyperlink metadata. @param node - Native owner. @param start - Inclusive source offset. @param end - Exclusive source offset. @param hyperlink - Replacement hyperlink or undefined. @returns Native formatted fragment. */
export function CreateTextNodeHyperlinkFragment(
  node: SwTextNode,
  start: number,
  end: number,
  hyperlink: WriterHyperlink | undefined,
): SwTextFragment {
  const fragment = node.CaptureTextFragment(start, end);
  try {
    return {
      text: fragment.text,
      hints: fragment.hints.setHyperlink(fragment.text.length, 0, fragment.text.length, hyperlink),
    };
  } finally {
    fragment.hints.Dispose();
  }
}

/** Converts a UI alignment to Writer's paragraph adjustment enum. @param alignment - Browser alignment. @returns SvxAdjust value. */
export function getSvxAdjust(alignment: WriterParagraphAlignment): SvxAdjust {
  switch (alignment) {
    case "center":
      return SvxAdjust.Center;
    case "right":
      return SvxAdjust.Right;
    case "justify":
      return SvxAdjust.Block;
    default:
      return SvxAdjust.Left;
  }
}

/** Converts Writer's paragraph adjustment enum to the current browser projection. @param adjust - Effective SvxAdjust value. @returns Browser alignment. */
export function getWriterParagraphAlignment(adjust: SvxAdjust): WriterParagraphAlignment {
  switch (adjust) {
    case SvxAdjust.Center:
      return "center";
    case SvxAdjust.Right:
    case SvxAdjust.ParaEnd:
    case SvxAdjust.End:
      return "right";
    case SvxAdjust.Block:
    case SvxAdjust.BlockLine:
      return "justify";
    default:
      return "left";
  }
}

/** Creates an immutable character fragment from the existing node without exposing private fields. @param node - Native node. @param start - Inclusive source offset. @param end - Exclusive source offset. @param family - Requested formatting value. @returns Native formatted fragment. */
export function CreateTextNodeFontFamilyFragment(
  node: SwTextNode,
  start: number,
  end: number,
  family: string | SvxFontItem,
): SwTextFragment {
  const fragment = node.CaptureTextFragment(start, end);
  try {
    return {
      text: fragment.text,
      hints: fragment.hints.setFontFamily(
        fragment.text.length,
        0,
        fragment.text.length,
        family,
        node.GetSwAttrSet(),
      ),
    };
  } finally {
    fragment.hints.Dispose();
  }
}

/** Creates an immutable character fragment from the existing node without exposing private fields. @param node - Native node. @param start - Inclusive source offset. @param end - Exclusive source offset. @param fontSizeTwips - Requested formatting value. @returns Native formatted fragment. */
export function CreateTextNodeFontSizeFragment(
  node: SwTextNode,
  start: number,
  end: number,
  fontSizeTwips: number,
): SwTextFragment {
  const fragment = node.CaptureTextFragment(start, end);
  try {
    return {
      text: fragment.text,
      hints: fragment.hints.setFontSize(
        fragment.text.length,
        0,
        fragment.text.length,
        fontSizeTwips,
        node.GetSwAttrSet(),
      ),
    };
  } finally {
    fragment.hints.Dispose();
  }
}

/** Creates an immutable character fragment from the existing node without exposing private fields. @param node - Native node. @param start - Inclusive source offset. @param end - Exclusive source offset. @param property - Requested formatting value. @param value - Requested color. @returns Native formatted fragment. */
export function CreateTextNodeColorFragment(
  node: SwTextNode,
  start: number,
  end: number,
  property: "color" | "highlight",
  value: string,
): SwTextFragment {
  const fragment = node.CaptureTextFragment(start, end);
  try {
    return {
      text: fragment.text,
      hints: fragment.hints.setCharacterColor(
        fragment.text.length,
        0,
        fragment.text.length,
        property,
        value,
        node.GetSwAttrSet(),
      ),
    };
  } finally {
    fragment.hints.Dispose();
  }
}

/** Reads the existing direct-format control state from actual native hints at this source-owned split. @param node - Actual paragraph. @param start - Inclusive range. @param end - Exclusive range. @param format - Queried property. @returns Existing immutable UI state. */
export function GetTextNodeRangeFormatState(
  node: SwTextNode,
  start: number,
  end: number,
  format: WriterCharacterFormat,
): "mixed" | "off" | "on" {
  AssertTextNodeRange(node, start, end);
  const hints = node.GetpSwpHints() ?? new SwpHints(node.GetDoc().GetAttrPool());
  return hints.getCharacterFormatState(node.Len(), start, end, format, node.GetSwAttrSet());
}

/** Updates registered content indices after the existing fragment/full-text replacement paths have changed text. @param node - Actual node. @param start - Replacement start. @param removed - Old extent. @param inserted - New extent. @returns Nothing. */
export function UpdateTextNodeReplacementIndices(
  node: SwTextNode,
  start: number,
  removed: number,
  inserted: number,
): void {
  if (removed > inserted)
    node.UpdateContentIndices(
      start + inserted,
      removed - inserted,
      SwContentIndexUpdateMode.Negative,
    );
  else if (inserted > removed)
    node.UpdateContentIndices(
      start + removed,
      inserted - removed,
      SwContentIndexUpdateMode.Default,
    );
}

/** Prepares existing fragment replacement hints at the same source-owned split without changing text or content-index timing. @param node - Actual node. @param start - Range start. @param end - Range end. @param replacement - Native fragment. @param transfer - Whether move actual hint identities. @returns Prepared map. */
export function PrepareTextNodeReplacementHints(
  node: SwTextNode,
  start: number,
  end: number,
  replacement: SwTextFragment,
  transfer: boolean,
): SwpHints {
  const existing = node.GetpSwpHints() ?? new SwpHints(node.GetDoc().GetAttrPool());
  return !transfer &&
    replacement.hints.Count() === 0 &&
    end > start &&
    replacement.text.length === 0
    ? existing.EraseText(node.Len(), start, end - start)
    : existing.replaceRange(
        node.Len(),
        start,
        end,
        replacement.hints,
        replacement.text.length,
        transfer,
      );
}

/** Rebinds moved fly hints after registered indices reach their final positions. @param node - Actual paragraph. @returns Nothing. */
export function ReanchorTextNodeFlyHints(node: SwTextNode): void {
  const hints = node.GetpSwpHints();
  if (!hints) return;
  for (let i = hints.GetFirstPosSortedByWhichAndStart(RES_TXTATR_FLYCNT); i < hints.Count(); ++i) {
    const hint = hints.GetSortedByWhichAndStart(i);
    if (!(hint instanceof SwTextFlyCnt)) break;
    const anchor = hint.GetAttr().GetFrameFormat()?.GetAnchor();
    if (anchor?.GetAnchorNode() !== node || anchor.GetAnchorContentOffset() !== hint.GetStart())
      hint.SetAnchor(node);
  }
}

/** Checks native paragraph append ownership before moving any registered indices. @param node - Destination. @param source - Source. @param consume - Whether transferring the live owners. @returns Nothing. */
export function AssertTextNodeAppend(node: SwTextNode, source: SwTextNode, consume: boolean): void {
  if (source === node) throw new Error("SwTextNode cannot append itself.");
  if (source.GetNodes() !== node.GetNodes())
    throw new Error("Joined SwTextNodes belong to different documents.");
  if (!consume && source.GetpSwpHints()?.HasFlyContent(0, source.Len()))
    throw new Error("Writer inline fly copy requires a layout format copy.");
}
