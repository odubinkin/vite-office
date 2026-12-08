/** @fileoverview Native fly naming, section ownership and format initialization from doclay.cxx. */
import type { SwTextNode } from "../txtnode/ndtxt";
import { SvxNumType } from "../../../../editeng/inc/svxenum";
import { SwSetExpField, SwGetSetExpType } from "../fields/expfld";
import { SwTextField } from "../../../inc/txtfld";
import { SwFormatField } from "../../../inc/fmtfld";
import { SfxBoolItem } from "../../../../svl/source/items/cenumitm";
import type { SwDoc } from "./doc";
import { SwGetPoolIdFromName } from "../../../inc/SwGetPoolIdFromName";
import { SwStyleNameMapper } from "./SwStyleNameMapper";
import { SwFormatCharFormat } from "../txtnode/fmtatr2";
import { SvxFrameDirection } from "../../../../editeng/inc/frmdir";
import type { SvxFrameDirectionItem } from "../../../../editeng/inc/frmdiritem";
import { RndStdIds } from "../../../../svx/inc/swframetypes";
import { SwPosition } from "../crsr/pam";
import type { SwFlyFrameFormat, SwFrameFormat } from "../layout/atrfrm";
import type { SwContentNode, SwNode } from "../docnode/node";
import {
  RES_ANCHOR,
  RES_CNTNT,
  RES_FRAMEDIR,
  RES_FLYFRMFMT,
  RES_FRM_SIZE,
  RES_KEEP,
  RES_TXTATR_FIELD,
} from "../../../inc/hintids";
import { SwPoolFormatId, WRITER_PARAGRAPH_STYLE_POOL } from "../../../inc/poolfmt";
import { SwNodeRange } from "../../../inc/ndindex";
import { SwStartNodeType } from "../../../inc/ndtyp";
import { SwFormatContent } from "../../../inc/fmtcntnt";
import { SwFormatAnchor } from "../../../inc/fmtanchr";
import { SwFormatFrameSize, SwFrameSize } from "../../../inc/fmtfsize";
import { MINFLY, SetAttrMode } from "../../../inc/swtypes";
import { SwFormatFlyCnt } from "../../../inc/fmtflcnt";
import { SwTextFlyCnt } from "../../../inc/txtflcnt";
import { SfxItemState, type SfxItemSet } from "../../../../svl/source/items/itemset";
import { toInt32 } from "../../../../o3tl/inc/string_view";
import { DateTime } from "../../../../tools/source/datetime/datetime";
import { DateTimeToOUString } from "../../../../tools/source/datetime/datetimeutils";

const DEF_FLY_WIDTH = 2268;
/** Original frame branch of lcl_GetUniqueFlyName, including actual mail-merge state and first unused sorted numeric suffix. @param document - Actual document owner. @returns Original unique frame name in the current English resource environment. */
export function GetUniqueFrameName(document: SwDoc): string {
  return lcl_GetUniqueFlyName(document, "Frame");
}

/** Allocates the native English graphic name. @param document - Actual document owner. @returns First available graphic name. */
export function GetUniqueGrfName(document: SwDoc): string {
  return lcl_GetUniqueFlyName(document, "Image");
}

/** Shares the original fly-family name algorithm. @param document - Actual document owner. @param name - Native translated prefix. @returns First unused numeric name. */
function lcl_GetUniqueFlyName(document: SwDoc, name: string): string {
  const formats = document.GetSpzFrameFormats();
  if (document.IsInMailMerge())
    return (
      "MailMergeFly" +
      DateTimeToOUString(new DateTime(DateTime.SYSTEM)) +
      String(formats.size() + 1)
    );
  const used: number[] = [];
  for (const format of formats) {
    if (format.Which() !== RES_FLYFRMFMT) continue;
    if (format.GetName().startsWith(name)) {
      const number = toInt32(format.GetName().slice(name.length)) - 1;
      if (number >= 0) used.push(number);
    }
  }
  used.sort(
    /** Original unsigned integer ordering. @param first - First source number. @param second - Second source number. @returns Numeric order. */ (
      first,
      second,
    ) => first - second,
  );
  const numbers = [...new Set(used)];
  let number = numbers.length;
  for (let index = 0; index < numbers.length; index++)
    if (numbers[index] !== index) {
      number = index;
      break;
    }
  return name + String(number + 1);
}

/** Creates the original text fly section for the HTML import caller with an actual anchor and item set. @param doc - Actual document. @param type - Requested native anchor. @param position - Actual tracked anchor. @param items - Borrowed native frame attributes. @param mode - Native point insertion mode. @returns Registered native fly format. */
export function MakeFlySection(
  doc: SwDoc,
  type: RndStdIds,
  position: SwPosition,
  items: SfxItemSet,
  mode = SetAttrMode.DEFAULT,
) {
  const parent = doc.getIDocumentStylePoolAccess().GetFrameFormatFromPool(SwPoolFormatId.FRM_FRAME);
  if (!parent) throw new Error("assert(Writer pooled Frame style)");
  const nodes = doc.GetNodes();
  const end = nodes.GetEndOfAutotext();
  const style = doc.GetDocumentSettingManager().get("HTML_MODE") ? "text-body" : "frame-contents";
  const text = nodes.MakeTextNode(end, doc.GetTextFormatColl(style));
  const format = MakeFlySection_(position, text, type, items, parent, mode);
  if (!format) throw new Error("Writer could not insert the text fly frame.");
  return format;
}

/** Connects an existing autotext content node to the real fly section and format. @param position - Actual native anchor position. @param node - Inserted content node. @param type - Requested native anchor type. @param items - Borrowed native frame attributes. @param parent - Native fly style. @param mode - Whether to retain an already transferred dummy character. @returns Registered fly format or absence on failed insertion. */
export function MakeFlySection_(
  position: SwPosition,
  node: SwContentNode,
  type: RndStdIds,
  items: SfxItemSet | undefined,
  parent: SwFrameFormat,
  mode: SetAttrMode,
): SwFlyFrameFormat | undefined {
  const doc = node.GetDoc();
  const nodes = doc.GetNodes();
  const graphic = node.GetGrfNode();
  const format = doc.MakeFlyFrameFormat(
    graphic ? GetUniqueGrfName(doc) : doc.GetUniqueFrameName(),
    parent,
  );
  const range = new SwNodeRange(node, nodes.GetEndOfAutotext());
  try {
    nodes.SectionDown(range, SwStartNodeType.SwFlyStartNode);
  } finally {
    range.Dispose();
  }
  const content = new SwFormatContent(node.StartOfSectionNode());
  try {
    format.SetFormatAttr(content);
    if (items?.GetItemState(RES_CNTNT, false) === SfxItemState.SET) {
      const flyItems = items.Clone();
      try {
        flyItems.ClearItem(RES_CNTNT);
        format.SetFormatAttrSet(flyItems);
      } finally {
        flyItems.Dispose();
      }
    } else if (items) format.SetFormatAttrSet(items);
  } finally {
    content.Dispose();
  }
  const anchor = items?.GetItemIfSet(RES_ANCHOR, false);
  if (
    !(anchor instanceof SwFormatAnchor) ||
    (!anchor.GetAnchorNode() &&
      (anchor.GetAnchorId() !== RndStdIds.FLY_AT_PAGE || !anchor.GetPageNum()))
  ) {
    const next = new SwFormatAnchor(format.GetAnchor());
    try {
      if (anchor instanceof SwFormatAnchor && anchor.GetAnchorId() === RndStdIds.FLY_AT_FLY) {
        const start = position.GetNode().FindFlyStartNode();
        if (!start) throw new Error("assert(enclosing fly start)");
        const flyPosition = new SwPosition(start);
        try {
          next.SetAnchor(flyPosition);
        } finally {
          flyPosition.Dispose();
        }
      } else {
        if (
          type !== next.GetAnchorId() &&
          format.GetAttrSet().GetItemState(RES_ANCHOR) !== SfxItemState.SET
        )
          next.SetType(type);
        if (next.GetAnchorId() !== RndStdIds.FLY_AT_PAGE || !anchor || !next.GetPageNum())
          next.SetAnchor(position);
      }
      format.SetFormatAttr(next);
    } finally {
      next.Dispose();
    }
  }
  if (format.GetAnchor().GetAnchorId() === RndStdIds.FLY_AS_CHAR) {
    const text = position.GetNode().GetTextNode();
    if (text) {
      const hint = new SwTextFlyCnt(new SwFormatFlyCnt(format), position.GetContentIndex());
      if (!text.InsertHint(hint, mode)) return undefined;
    }
  }
  if (format.GetAttrSet().GetItemState(RES_FRM_SIZE) !== SfxItemState.SET) {
    const size = graphic?.GetTwipSize();
    const defaultSize = new SwFormatFrameSize(SwFrameSize.Variable, 0, DEF_FLY_WIDTH);
    try {
      if (size) {
        defaultSize.SetWidth(size.Width() < MINFLY ? DEF_FLY_WIDTH : size.Width());
        if (size.Height()) {
          defaultSize.SetHeight(size.Height());
          defaultSize.SetHeightSizeType(SwFrameSize.Fixed);
        }
      }
      format.SetFormatAttr(defaultSize);
    } finally {
      defaultSize.Dispose();
    }
  }
  return format;
}

/** Native anchor walk shared with the Word exporter. @param fly - Actual current fly or frame format. @returns First non-environment item or absent at the end of the chain. */
export function GetFlyFrameDirection(
  fly: SwFrameFormat | undefined,
): SvxFrameDirectionItem | undefined {
  while (fly !== undefined) {
    const item = fly.GetFrameDir();
    if (item.GetValue() !== SvxFrameDirection.Environment) return item;
    const anchor = fly.GetAnchor();
    fly =
      anchor.GetAnchorId() !== RndStdIds.FLY_AT_PAGE
        ? anchor.GetAnchorNode()?.GetFlyFormat()
        : undefined;
  }
  return undefined;
}

/** Original layout-first document direction with fly/page/pool fallback for the represented graph. @param document - Actual document. @param position - Actual positioned node. @returns Original direction result. */
export function GetTextDirection(document: SwDoc, position: SwPosition): SvxFrameDirection {
  const node = position.GetNode().GetTextNode();
  if (node !== null) {
    const direction = node.GetTextDirection(position);
    if (direction !== SvxFrameDirection.Unknown) return direction;
    const item =
      GetFlyFrameDirection(node.GetFlyFormat()) ?? node.FindPageDesc()?.GetMaster().GetFrameDir();
    if (item !== undefined) return item.GetValue();
  }
  return (
    document.GetAttrPool().GetUserOrPoolDefaultItem(RES_FRAMEDIR) as SvxFrameDirectionItem
  ).GetValue();
}

/** Resolves the paragraph's current frame direction before the browser device formats it. @param node - Live content owner. @returns Effective model direction. */
export function GetParagraphFrameDirection(node: SwContentNode): SvxFrameDirection {
  const local = node.GetSwAttrSet().GetFrameDir().GetValue();
  if (local !== SvxFrameDirection.Environment) return local;
  const cell = node.GetTableBox()?.GetFrameFormat().GetFrameDir().GetValue();
  if (cell !== undefined && cell !== SvxFrameDirection.Environment) return cell;
  const table = node.FindTableNode()?.GetTable().GetFrameFormat().GetFrameDir().GetValue();
  if (table !== undefined && table !== SvxFrameDirection.Environment) return table;
  return (
    GetFlyFrameDirection(node.GetFlyFormat())?.GetValue() ??
    node.FindPageDesc()?.GetMaster().GetFrameDir().GetValue() ??
    SvxFrameDirection.Environment
  );
}

/** Options of the sequence and label paragraph inserted for a document object. */
export interface SwLabelOptions {
  readonly category: string;
  readonly caption: string;
  readonly separator: string;
  readonly numberSeparator: string;
  readonly characterStyle: string;
  readonly copyAttributes: boolean;
  readonly numbering: number;
  readonly before: boolean;
  readonly numberingFirst: boolean;
}

/** Inserts the native Table/Fly label paragraph and the document's sequence field. @param doc - Original document. @param boundary - Connected insertion position. @param options - Accepted caption options. @param keepWithTable - Whether the caption precedes a table. @returns Inserted label. */
export function InsertLabel(
  doc: SwDoc,
  boundary: SwNode,
  options: SwLabelOptions,
  keepWithTable: boolean,
): SwTextNode {
  const fields = doc.getIDocumentFieldsAccess();
  const type = options.category ? fields.GetSequenceFieldType(options.category) : undefined;
  if (type && type.GetType() !== SwGetSetExpType.Sequence)
    throw new Error("Invalid caption category.");
  const caption = doc.GetTextFormatColl("caption");
  const builtin = WRITER_PARAGRAPH_STYLE_POOL.find(
    /** Resolves an original pool paragraph style for the category. @param entry - Pool style. @returns Whether this category has a caption collection. */
    (entry) => entry.name === options.category,
  );
  const style = type
    ? builtin
      ? doc.GetTextFormatColl(builtin.id)
      : (doc.FindTextFormatCollByName(options.category) ??
        doc.MakeTextFormatColl(options.category, caption))
    : caption;
  const node = doc.GetNodes().MakeTextNode(boundary, style);
  const prefix = type
    ? options.numberingFirst
      ? options.numberSeparator + options.category
      : options.category + " "
    : "";
  node.SetText(prefix + (type && options.caption ? options.separator : "") + options.caption);
  if (type) {
    const field = new SwSetExpField(type, "", SvxNumType.SVX_NUM_ARABIC);
    const hint = new SwTextField(
      new SwFormatField(field, RES_TXTATR_FIELD),
      options.numberingFirst ? 0 : prefix.length,
    );
    node.InsertHint(hint);
    type.SetSeqRefNo(hint.GetAttr().GetField());
    if (options.characterStyle) {
      const style =
        doc.FindCharFormatByName(options.characterStyle) ??
        doc.GetCharFormatFromPool(
          SwStyleNameMapper.GetPoolIdFromUIName(options.characterStyle, SwGetPoolIdFromName.ChrFmt),
        );
      const end = prefix.length + (options.caption ? options.separator.length : 0) + 1;
      if (style) {
        const item = new SwFormatCharFormat(style);
        try {
          node.InsertItem(item, 0, end, SetAttrMode.DONTEXPAND);
        } finally {
          item.Dispose();
        }
      }
    }
  }
  const keep = node.GetSwAttrSet().Get(RES_KEEP);
  if (keepWithTable && keep instanceof SfxBoolItem && !keep.GetValue())
    node.SetAttr(new SfxBoolItem(RES_KEEP, true));
  doc.GetDocumentStateManager().SetModified();
  return node;
}
