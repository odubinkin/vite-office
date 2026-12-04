/** @fileoverview Consumed SwUnoCursorHelper property and CR insertion contracts from pinned unocrsrhelper.cxx; canonical nodes/items remain the only state. */
import { SvxHyphenZoneItem } from "../../../../editeng/source/items/paraitem";
import { SetParaListAutoFormat, GetParaListAutoFormat } from "./unoobj-listautofmt";
import { releaseStyleHandle, StylePool } from "../../../../svl/source/items/stylepool";
import { SwAutoStyleFamily } from "../../../inc/istyleaccess";

import { UnknownPropertyException } from "../../../../cppu/inc/com/sun/star/beans/UnknownPropertyException";
import { cppu_detail_getUnoType as indexReplaceType } from "../../../../cppu/inc/com/sun/star/container/XIndexReplace";
import { IllegalArgumentException } from "../../../../cppu/inc/com/sun/star/lang/IllegalArgumentException";
import { SvxFrameDirectionItem } from "../../../../editeng/inc/frmdiritem";
import { Any } from "../../../../cppu/inc/com/sun/star/uno/Any";
import { Reference, UNO_QUERY } from "../../../../cppu/inc/com/sun/star/uno/Reference";
import { RuntimeException } from "../../../../cppu/inc/com/sun/star/uno/RuntimeException";
import { cppu_detail_getUnoType_BreakType as breakType } from "../../../../offapi/com/sun/star/style/BreakType";
import { OUString, type OUStringConstReference } from "../../../../sal/inc/rtl/ustring";
import { SetAttrMode } from "../../../inc/swtypes";
import { SwNumRule } from "../doc/number";
import { SwXNumberingRules } from "./unosett";

import { ElementExistException } from "../../../../cppu/inc/com/sun/star/container/ElementExistException";
import { NoSuchElementException } from "../../../../cppu/inc/com/sun/star/container/NoSuchElementException";
import { SvxColorItem } from "../../../../editeng/inc/colritem";
import { SvxBoxItem } from "../../../../editeng/source/items/frmitems";
import { SvxBrushItem } from "../../../../editeng/source/items/frmitems.brush";
import { SvxFontItem, SvxTextLineItem } from "../../../../editeng/source/items/textitem";
import { SvxKerningItem } from "../../../../editeng/inc/kernitem";
import {
  BorderLine2,
  cppu_detail_getUnoType_BorderLine2,
} from "../../../../offapi/com/sun/star/table/BorderLine2";
import { SfxBoolItem } from "../../../../svl/source/items/cenumitm";
import { SvxParaVertAlignItem } from "../../../../editeng/inc/paravertalignitem";
import { SfxByteItem, SfxInt16Item, SfxUInt16Item } from "../../../../svl/source/items/intitem";
import { SfxItemSet, SfxItemState } from "../../../../svl/source/items/itemset";
import type { SfxPoolItem } from "../../../../svl/source/items/poolitem";
import { SfxStringItem } from "../../../../svl/source/items/stritem";
import { Color, ColorTransparency } from "../../../../tools/inc/color";
import type { PropertyValue } from "../../../../udkapi/com/sun/star/beans/PropertyValue";
import * as H from "../../../inc/hintids";
import { SwInsertFlags } from "../../../inc/IDocumentContentOperations";
import {
  getWriterMaterializedParagraphStyleDefinition,
  getWriterStyleIdFromOdfName,
  SwPoolFormatId,
} from "../../../inc/poolfmt";
import { MID_PAGEDESC_PAGEDESCNAME } from "../../../inc/unomid";
import { SwFormatPageDesc } from "../attr/fmtpdsc";
import { SwPaM } from "../crsr/pam";
import { findCharacterStyle, setTextFormatCollAtNode } from "../doc/docfmt";
import { SwGetPoolIdFromName } from "../../../inc/SwGetPoolIdFromName";
import { MID_RUBY_CHARSTYLE } from "../../../../editeng/inc/memberids";
import { SwStyleNameMapper } from "../doc/SwStyleNameMapper";
import { SwNumRuleItem, SwParaConnectBorderItem } from "../para/paratr";
import { SwFormatCharFormat, SwFormatINetFormat, SwFormatRuby } from "../txtnode/fmtatr2";
import { SwTextNode } from "../txtnode/ndtxt";
import { SwFormatAutoFormat } from "../txtnode/txatbase";
import { SwUnoPropertyMap, type SwUnoPropertyEntry } from "./unomap";
import { RedlineType } from "../../../../svx/inc/ctredlin";
import { DateTime } from "../../../../tools/source/datetime/datetime";
import {
  DateTime as UnoDateTime,
  cppu_detail_getUnoType_DateTime as dateTimeType,
} from "../../../../offapi/com/sun/star/util/DateTime";
import {
  InsertRedlineAuthor,
  REDLINE_FORMAT_RANGES,
  REDLINE_PARAGRAPH_FORMAT_RANGES,
  SwRangeRedline,
  SwRedlineData,
  SwRedlineExtraData_FormatColl,
} from "../doc/docredln";
import { NumberingPropertySequence, readNumberingProperty } from "./unosett-properties";
import { cppu_detail_getUnoType_PropertyValue } from "../../../../udkapi/com/sun/star/beans/PropertyValue";
import { READONLY } from "../../../../udkapi/com/sun/star/beans/PropertyAttribute";

/** Captures previous properties in the native automatic style pool. @param doc - Actual Writer document. @param value - Source property sequence. @param paragraph - Whether this is a paragraph change. @returns Owned previous-format record. */
function makeFormatRedlineExtra(
  doc: import("../doc/doc").SwDoc,
  value: Any | undefined,
  paragraph: boolean,
): SwRedlineExtraData_FormatColl | undefined {
  const sequence = new NumberingPropertySequence();
  const items = new SfxItemSet(
    doc.GetAttrPool(),
    paragraph ? REDLINE_PARAGRAPH_FORMAT_RANGES : REDLINE_FORMAT_RANGES,
  );
  let formatName = "";
  try {
    if (
      value &&
      !value.extract(sequence.getAddress(), ["Sequence", cppu_detail_getUnoType_PropertyValue])
    )
      return undefined;
    for (let index = 0; index < sequence.getLength(); ++index) {
      const property = readNumberingProperty(sequence, index);
      try {
        const name = text(property.Name);
        if (paragraph && name === "ParaStyleName") {
          formatName = SwStyleNameMapper.FillUIName(
            stringValue(property.Value),
            SwGetPoolIdFromName.TxtColl,
          );
          continue;
        }
        if (paragraph && name === "NumberingRules") {
          const reference = new Reference(property.Value, UNO_QUERY, indexReplaceType);
          try {
            const service = reference.get();
            if (service instanceof SwXNumberingRules) {
              const rule = service.GetNumRule();
              items.Put(new SwNumRuleItem(rule.GetName()), true);
              doc.FindNumRulePtr(rule.GetName())?.SetUsedByRedline(true);
            }
          } finally {
            reference.dispose();
          }
          continue;
        }
        if (paragraph && name === "NumberingLevel") {
          items.Put(
            new SfxInt16Item(
              H.RES_PARATR_LIST_LEVEL,
              scalar(property.Value, "sal_Int16") as number,
            ),
            true,
          );
          continue;
        }
        if (name === "CharStyleName") {
          items.Put(SetCharStyle(doc, property.Value), true);
          continue;
        }
        const entry = SwUnoPropertyMap.get(name);
        if (
          !entry ||
          ((entry.attributes ?? 0) & READONLY) !== 0 ||
          !items
            .GetRanges()
            .some(
              /** Checks the accepted native character range. @param range - Original Which bounds. @returns Whether it contains the property item. */ ([
                first,
                last,
              ]) => first <= entry.which && entry.which <= last,
            )
        )
          break;
        const prior =
          items.GetItemIfSet(entry.which, false) ??
          doc.GetAttrPool().GetPoolDefaultItem(entry.which);
        items.Put(putItem(prior, entry, property.Value), true);
      } finally {
        property.dispose();
      }
    }
    if (!paragraph && !items.Count()) return undefined;
    const handle = doc
      .GetIStyleAccess()
      .getAutomaticStyle(items, SwAutoStyleFamily.AUTO_STYLE_CHAR);
    try {
      const poolId =
        paragraph && !formatName ? SwPoolFormatId.COLL_STANDARD : SwPoolFormatId.UNKNOWN;
      return new SwRedlineExtraData_FormatColl(handle, formatName, poolId);
    } finally {
      releaseStyleHandle(handle);
    }
  } finally {
    items.Dispose();
    sequence.dispose();
  }
}

/** Admits represented text and character-format changes through the native XRedline helper. @param pam - Native text selection. @param name - Original redline type name. @param properties - Native property values. @returns Nothing. */
export function makeRedline(pam: SwPaM, name: string, properties: readonly PropertyValue[]): void {
  const type =
    name === "Insert"
      ? RedlineType.Insert
      : name === "Delete"
        ? RedlineType.Delete
        : name === "Format"
          ? RedlineType.Format
          : name === "ParagraphFormat"
            ? RedlineType.ParagraphFormat
            : undefined;
  if (type === undefined || !pam.HasMark() || pam.Start().compare(pam.End()) === 0)
    illegal("Invalid text redline range or type");
  const stamp = new UnoDateTime();
  let author = 0;
  let comment = "";
  let revert: Any | undefined;
  const moved: [number] = [0];
  for (const property of properties) {
    const key = text(property.Name);
    if (key === "RedlineDateTime") property.Value.extract(stamp, dateTimeType);
    if (key === "RedlineMoved") property.Value.extract(moved, "sal_uInt32");
    if (key === "RedlineRevertProperties") revert = property.Value;
    if (key !== "RedlineAuthor" && key !== "RedlineComment") continue;
    const value = new OUString();
    try {
      if (property.Value.extract(value, "OUString")) {
        if (key === "RedlineAuthor") author = InsertRedlineAuthor(text(value));
        else comment = text(value);
      }
    } finally {
      value.dispose();
    }
  }
  const doc = pam.Start().GetNode().GetDoc();
  const table = doc.GetIDocumentRedlineAccess().GetRedlineTable();
  const underlay =
    type === RedlineType.Format
      ? table
          .entries()
          .filter(
            /** Finds the existing text change or format layer covering the new format. @param candidate - Existing redline. @returns Whether it can carry the new layer. */ (
              candidate,
            ) =>
              candidate.HasMark() &&
              candidate.GetRedlineData().GetType() !== RedlineType.ParagraphFormat &&
              candidate.Start().compare(pam.Start()) <= 0 &&
              pam.End().compare(candidate.End()) <= 0,
          )
          .at(-1)
      : undefined;
  const original = underlay?.GetRedlineData();
  const equal =
    underlay &&
    underlay.Start().compare(pam.Start()) === 0 &&
    underlay.End().compare(pam.End()) === 0;
  const previousFormat = original?.GetType() === RedlineType.Format;
  if (
    original &&
    ((previousFormat && original.GetNext()) ||
      (equal &&
        original.GetType() === RedlineType.Insert &&
        original.GetAuthor() === author &&
        original.GetTimeStamp().GetDate() !== 19700101))
  )
    return;
  const extra =
    type === RedlineType.Format || type === RedlineType.ParagraphFormat
      ? makeFormatRedlineExtra(doc, revert, type === RedlineType.ParagraphFormat)
      : undefined;
  const data = new SwRedlineData(
    type,
    author,
    new DateTime(stamp),
    moved[0],
    comment,
    previousFormat ? undefined : original?.Clone(),
  );
  const savedFormat = equal && previousFormat ? original.GetExtraData() : undefined;
  if (savedFormat) data.SetExtraData(savedFormat);
  if (extra) {
    if (!savedFormat) data.SetExtraData(extra);
    extra.Dispose();
  }
  if (previousFormat && !equal && original.GetAuthor() === author && original.CanCombine(data)) {
    data.Dispose();
    return;
  }
  const range = new SwRangeRedline(data, pam.End(), pam.Start());
  range.End().nContent.SetAffinity("before");
  range.Start().nContent.SetAffinity("before");
  if (underlay && original) {
    if (underlay.Start().compare(range.Start()) < 0)
      table.Insert(new SwRangeRedline(original.Clone(), range.Start(), underlay.Start()));
    if (range.End().compare(underlay.End()) < 0)
      table.Insert(new SwRangeRedline(original.Clone(), underlay.End(), range.End()));
    table.Remove(underlay);
    underlay.Dispose();
  }
  const previous = table.entries().at(-1);
  if (
    previous &&
    // PreAppendInsertRedline leaves moved boundaries separate. Compress contiguous text
    // within the same paragraph independently of its marker.
    (type !== RedlineType.Insert ||
      previous.GetRedlineData().GetMovedID() === 0 ||
      previous.Start().GetNode() === range.End().GetNode()) &&
    previous.End().compare(range.Start()) === 0 &&
    previous.Start().GetNode().StartOfSectionNode() ===
      range.End().GetNode().StartOfSectionNode() &&
    previous.GetRedlineData().CanCombine(data)
  ) {
    previous.End().Assign(range.End().GetNode(), range.End().GetContentIndex());
    range.Dispose();
  } else table.Insert(range);
}
/** Native argument failure, with the real generated exception value. @param message - Original message input. @returns The represented native operation result. */
export function illegal(message: string): never {
  const value = unicode(message);
  try {
    throw new IllegalArgumentException(value, new Reference(), 0);
  } finally {
    value.dispose();
  }
}
/** Native runtime failure used by invalid text owners/ranges. @param message - Original message input. @returns The represented native operation result. */
export function invalid(message: string): never {
  const value = unicode(message);
  try {
    throw new RuntimeException(value, new Reference());
  } finally {
    value.dispose();
  }
}
/** Native unknown property failure rather than a successful ignored property. @param name - Native property or element name. @returns The represented native operation result. */
export function unknown(name: string): never {
  const value = unicode(name);
  try {
    throw new UnknownPropertyException(value, new Reference());
  } finally {
    value.dispose();
  }
}
/** Extracts through the actual Any conversion engine, retaining typed failure. @param value - Declared native value. @param type - Original type input. @returns The represented native operation result. */
export function scalar(
  value: Any,
  type: "sal_Int32" | "sal_Int16" | "sal_Int8" | "float" | "double" | "bool",
): number | boolean {
  const out: [number | boolean] = [0];
  if (!value.extract(out, type)) illegal("Property value has an incompatible type");
  return out[0];
}
/** Extracts an owned Unicode value before projecting the browser string primitive. @param value - Declared native value. @returns The represented native operation result. */
export function stringValue(value: Pick<Any, "extract">): string {
  const out = new OUString();
  try {
    if (!value.extract(out, "OUString")) illegal("Expected a string property");
    return text(out);
  } finally {
    out.dispose();
  }
}
/** Constructs an independent native Any for a string. @param value - Declared native value. @returns The represented native operation result. */
export function stringAny(value: string): Any {
  const s = unicode(value);
  try {
    return new Any(s.getDataAddress(), "OUString");
  } finally {
    s.dispose();
  }
}
/** Reads supported item member values through original item QueryValue owners. @param item - Original item input. @param entry - Original entry input. @returns The represented native operation result. */
export function queryItem(item: SfxPoolItem, entry: SwUnoPropertyEntry): Any {
  if (entry.kind === "autostyle")
    return stringAny(StylePool.nameOf((item as SwFormatAutoFormat).GetStyleHandle()));
  if (entry.kind === "pagedesc") {
    const page = item as SwFormatPageDesc;
    if (entry.member === MID_PAGEDESC_PAGEDESCNAME) return stringAny(page.GetPageDescName());
    const output = new Any();
    page.QueryValue(output, entry.member);
    return output;
  }
  if (entry.kind === "break") return new Any([(item as SfxInt16Item).GetValue()], breakType);
  if (entry.kind === "string") return stringAny((item as SfxStringItem).GetValue());
  if (entry.kind === "hyperlink") {
    const fields: Record<number, keyof import("../txtnode/fmtatr2").WriterHyperlink> = {
      1: "name",
      4: "url",
      5: "targetFrame",
      6: "visitedStyleName",
      7: "styleName",
    };
    return stringAny(
      (item as SwFormatINetFormat).GetHyperlink()[
        fields[entry.member] ?? illegal("Unknown hyperlink member")
      ] ?? "",
    );
  }
  if (entry.kind === "long" && item instanceof SvxBoxItem) {
    const distance = item.QueryValue(entry.member);
    if (typeof distance !== "number") illegal("Unknown paragraph border distance");
    return new Any([distance], "sal_Int32");
  }
  if (entry.kind === "border") {
    const edge = { 3: 0, 4: 1, 1: 2, 2: 3 }[entry.member & 0x7f];
    if (edge === undefined || !(item instanceof SvxBoxItem)) illegal("Unknown paragraph border");
    return new Any(
      SvxBoxItem.SvxLineToLine(item.GetLine(edge), true),
      cppu_detail_getUnoType_BorderLine2,
    );
  }
  const out = new Any();
  if (entry.kind === "any") {
    (item as unknown as { QueryValue(out: Any, member: number): boolean }).QueryValue(
      out,
      entry.member,
    );
    return out;
  }
  if (
    item instanceof SvxHyphenZoneItem ||
    item instanceof SfxByteItem ||
    item instanceof SvxTextLineItem ||
    item instanceof SvxFrameDirectionItem
  ) {
    item.QueryValue(out, entry.member);
    return out;
  }
  let value: unknown;
  if (entry.kind === "font") {
    (item as SvxFontItem).QueryValue(out, entry.member);
    return out;
  }
  if (entry.kind === "color") {
    if (item instanceof SvxColorItem) {
      out.insert([item.GetValue().toInt32()], "sal_Int32");
      return out;
    }
    if (!(item instanceof SvxBrushItem)) illegal("Invalid character highlight item");
    value = item.GetColor().toInt32();
  } else if (
    item instanceof SfxBoolItem ||
    item instanceof SfxInt16Item ||
    item instanceof SfxUInt16Item
  )
    value = item.GetValue();
  else
    value = (item as unknown as { QueryValue(member: number): unknown }).QueryValue(entry.member);
  out.insert(
    [entry.kind === "byte" ? (Number(value) << 24) >> 24 : value],
    entry.kind === "bool"
      ? "bool"
      : entry.kind === "byte"
        ? "sal_Int8"
        : entry.kind === "short"
          ? "sal_Int16"
          : "sal_Int32",
  );
  return out;
}
/** Clones before applying a property; failed PutValue cannot mutate a pooled item. @param item - Original item input. @param entry - Original entry input. @param value - Declared native value. @returns The represented native operation result. */
export function putItem(item: SfxPoolItem, entry: SwUnoPropertyEntry, value: Any): SfxPoolItem {
  if (entry.kind === "pagedesc") {
    const page = item as SwFormatPageDesc;
    if (entry.member === MID_PAGEDESC_PAGEDESCNAME)
      return new SwFormatPageDesc(stringValue(value), page.GetNumOffset());
    const copy = page.Clone();
    if (!copy.PutValue(value, entry.member)) illegal("Invalid page-number offset");
    return copy;
  }
  if (entry.kind === "break") {
    const result: [number] = [0];
    if (!value.extract(result, breakType)) illegal("Expected BreakType");
    return new SfxInt16Item(item.Which(), result[0]);
  }
  if (entry.kind === "string") return new SwNumRuleItem(stringValue(value));
  if (entry.kind === "hyperlink") {
    const fields: Record<number, keyof import("../txtnode/fmtatr2").WriterHyperlink> = {
      1: "name",
      4: "url",
      5: "targetFrame",
      6: "visitedStyleName",
      7: "styleName",
    };
    return new SwFormatINetFormat({
      ...(item as SwFormatINetFormat).GetHyperlink(),
      [fields[entry.member] ?? illegal("Unknown hyperlink member")]: stringValue(value),
    });
  }
  const copy = item.Clone();
  if (copy === null) invalid("Invalid pooled item");
  if (copy instanceof SwFormatRuby) {
    if (!copy.PutValue(value, entry.member)) {
      copy.Dispose();
      illegal("Invalid ruby property");
    }
    if (entry.member === MID_RUBY_CHARSTYLE)
      copy.SetCharFormatId(
        SwStyleNameMapper.GetPoolIdFromUIName(copy.GetCharFormatName(), SwGetPoolIdFromName.ChrFmt),
      );
    return copy;
  }
  if (entry.kind === "long" && copy instanceof SvxBoxItem) {
    if (!copy.PutValue(scalar(value, "sal_Int32"), entry.member))
      illegal("Invalid paragraph border distance");
    return copy;
  }
  if (entry.kind === "border") {
    if (!(copy instanceof SvxBoxItem)) illegal("Invalid paragraph border item");
    const line = new BorderLine2();
    if (!value.extract(line, cppu_detail_getUnoType_BorderLine2)) illegal("Expected BorderLine2");
    if (!copy.PutValue(line, entry.member)) illegal("Invalid paragraph border");
    return copy;
  }
  if (entry.kind === "color") {
    const n = scalar(value, "sal_Int32") as number;
    if (copy instanceof SvxColorItem) {
      copy.SetValue(new Color(ColorTransparency, n, "ColorTransparencyTag"));
      return copy;
    }
    if (!(copy instanceof SvxBrushItem)) illegal("Invalid character highlight item");
    copy.SetColor(new Color(ColorTransparency, n, "ColorTransparencyTag"));
    return copy;
  }
  if (entry.kind === "font") {
    if (!(copy as SvxFontItem).PutValue(value, entry.member)) illegal("Invalid font member");
    return copy;
  }
  if (copy instanceof SvxTextLineItem) {
    if (!copy.PutValue(value, entry.member)) illegal("Invalid text line value");
    return copy;
  }
  if (copy instanceof SvxHyphenZoneItem) {
    if (!copy.PutValue(value, entry.member)) illegal("Invalid hyphenation value");
    return copy;
  }
  if (copy instanceof SvxKerningItem) {
    if (!copy.PutValue(value, entry.member)) illegal("Invalid character spacing");
    return copy;
  }
  if (copy instanceof SwParaConnectBorderItem)
    return new SwParaConnectBorderItem(scalar(value, "bool") as boolean);
  if (copy instanceof SfxBoolItem) {
    if (!copy.PutValue(value, entry.member)) illegal("Expected bool");
    return copy;
  }
  if (copy instanceof SfxByteItem) {
    if (!copy.PutValue(value, entry.member)) illegal("Expected byte");
    return copy;
  }
  if (copy instanceof SfxInt16Item)
    return new SfxInt16Item(item.Which(), scalar(value, "sal_Int16") as number);
  if (
    entry.kind !== "any" &&
    copy instanceof SfxUInt16Item &&
    !(copy instanceof SvxParaVertAlignItem)
  )
    return new SfxUInt16Item(item.Which(), scalar(value, "sal_Int16") as number);
  const input =
    entry.kind === "any"
      ? value
      : scalar(
          value,
          entry.kind === "long" ? "sal_Int32" : entry.kind === "bool" ? "bool" : "sal_Int16",
        );
  if (!copy.PutValue(input, entry.member)) illegal("Property value rejected by native item");
  return copy;
}
/** Enumerates paragraph-local spans in one canonical selection, including empty paragraphs. @param pam - Original pam input. @returns The represented native operation result. */
export function spans(pam: SwPaM): { node: SwTextNode; start: number; end: number }[] {
  const first = pam.Start(),
    last = pam.End();
  return first
    .GetNode()
    .GetNodes()
    .entries()
    .slice(first.GetNodeIndex(), last.GetNodeIndex() + 1)
    .filter(
      /** Processes one ordered native value at this boundary. @param node - Canonical text node. @returns The represented native operation result. */
      (node): node is SwTextNode => node instanceof SwTextNode,
    )
    .map(
      /** Processes one ordered native value at this boundary. @param node - Canonical text node. @returns The represented native operation result. */
      (node) => ({
        node,
        start: node === first.GetNode() ? first.GetContentIndex() : 0,
        end: node === last.GetNode() ? last.GetContentIndex() : node.Len(),
      }),
    );
}
/** Applies a native property to selected paragraphs or ranged character items. @param pam - Original pam input. @param name - Native property or element name. @param value - Declared native value. @returns The represented native operation result.  @param mode - Native operation input. */
export function SetPropertyValue(
  pam: SwPaM,
  name: string,
  value: Any,
  mode = SetAttrMode.DEFAULT,
): void {
  const ranges = spans(pam),
    doc = pam.GetPoint().GetNode().GetDoc();
  if (name === "ListAutoFormat") {
    for (const r of ranges) SetParaListAutoFormat(r.node, value);
    return;
  }
  if (name === "CharStyleName") {
    doc.InsertPoolItem(pam, SetCharStyle(doc, value), mode);
    return;
  }
  if (name === "CharAutoStyleName") {
    const handle = doc
      .GetIStyleAccess()
      .getByName(stringValue(value), SwAutoStyleFamily.AUTO_STYLE_CHAR);
    if (handle) doc.InsertPoolItem(pam, new SwFormatAutoFormat(handle), mode);
    return;
  }
  if (name === "NumberingRules") {
    const reference = new Reference(value, UNO_QUERY, indexReplaceType);
    try {
      const service = reference.get();
      if (service instanceof SwXNumberingRules) doc.SetNumRule(pam, service.GetNumRule());
    } finally {
      reference.dispose();
    }
    return;
  }
  if (name === "ParaStyleName") {
    const n = stringValue(value),
      definition = getWriterMaterializedParagraphStyleDefinition(
        getWriterStyleIdFromOdfName(n) ?? n,
      ),
      style =
        doc.FindTextFormatCollByName(n) ??
        doc.FindTextFormatColl(n) ??
        (definition ? doc.GetTextFormatColl(definition.id) : undefined);
    if (!style) illegal("Unknown paragraph style");
    for (const r of ranges) setTextFormatCollAtNode(r.node, style, false);
    return;
  }
  if (name === "NumberingStyleName") {
    const s = stringValue(value);
    if (s && !doc.FindNumRulePtr(s)) illegal("Unknown numbering rule");
    for (const r of ranges) r.node.SetAttr(new SwNumRuleItem(s));
    return;
  }
  if (name === "PageDescName") {
    const s = stringValue(value);
    if (s && !doc.FindPageDesc(s)) illegal("Unknown page style");
    for (const { node } of ranges) {
      const current = node.GetAttr(H.RES_PAGEDESC) as SwFormatPageDesc;
      if (s && current.GetPageDescName() === s) continue;
      if (!s) node.ResetAttr(H.RES_BREAK);
      node.SetAttr(new SwFormatPageDesc(s, s ? current.GetNumOffset() : undefined));
    }
    return;
  }
  if (
    [
      "NumberingLevel",
      "NumberingStartValue",
      "ParaIsNumberingRestart",
      "NumberingIsNumber",
      "ListId",
    ].includes(name)
  ) {
    const v =
      name === "ListId"
        ? stringValue(value)
        : scalar(
            value,
            name === "NumberingLevel" || name === "NumberingStartValue" ? "sal_Int16" : "bool",
          );
    if (name === "NumberingLevel" && ((v as number) < 0 || (v as number) > 9))
      illegal("Invalid numbering level");
    for (const r of ranges) {
      if (name === "NumberingLevel") r.node.SetAttrListLevel(v as number);
      else if (name === "NumberingStartValue") {
        if (r.node.GetNumRule()) r.node.SetListRestart(true);
        const start = v as number;
        r.node.SetAttrListRestartValue(start < 0 ? 65535 : start);
      } else if (name === "ParaIsNumberingRestart") r.node.SetListRestart(v as boolean);
      else if (name === "NumberingIsNumber") r.node.SetCountedInList(v as boolean);
      else r.node.SetListId(v as string);
    }
    return;
  }
  const entry = SwUnoPropertyMap.get(name);
  if (!entry) unknown(name);
  const first = ranges[0];
  if (!first) invalid("No text range");
  const current = effectiveItem(first.node, first.start, entry.which),
    item = putItem(current, entry, value);
  doc.InsertPoolItem(pam, item, mode);
}
/** Resolves the native character format and creates the ranged UNO character-style item. @param doc - Target document. @param value - Programmatic style name. @returns Native style item. */
function SetCharStyle(doc: import("../doc/doc").SwDoc, value: Any): SwFormatCharFormat {
  const style = findCharacterStyle(doc, stringValue(value));
  if (!style) illegal("Unknown character style");
  return new SwFormatCharFormat(style);
}
/** Queries the item effective at a text offset, including character hints. @param node - Canonical text node. @param offset - Original offset input. @param which - Original which input. @returns The represented native operation result. */
export function effectiveItem(node: SwTextNode, offset: number, which: number): SfxPoolItem {
  let result = node.GetAttr(which);
  for (const hint of node.GetpSwpHints()?.entries() ?? []) {
    if (hint.GetStart() <= offset && offset < hint.GetAnyEnd()) {
      const attr = hint.GetAttr();
      if (attr instanceof SwFormatAutoFormat)
        result = attr.GetStyleHandle().GetItemIfSet(which, false) ?? result;
      else if (attr.Which() === which) result = attr;
    }
  }
  return result;
}
/** Returns native properties; a heterogeneous selection returns VOID (MAYBEVOID). @param pam - Original pam input. @param name - Native property or element name. @returns The represented native operation result. */
export function GetPropertyValue(pam: SwPaM, name: string): Any {
  const r = spans(pam)[0];
  if (!r) invalid("No text range");
  const node = r.node;
  if (name === "CharAutoStyleName") {
    let nameValue: string | undefined;
    for (const span of spans(pam)) {
      const hints = span.node.GetpSwpHints()?.entries() ?? [],
        boundaries = new Set([span.start]);
      for (const hint of hints) {
        if (!(hint.GetAttr() instanceof SwFormatAutoFormat)) continue;
        if (hint.GetStart() > span.start && hint.GetStart() < span.end)
          boundaries.add(hint.GetStart());
        const end = hint.GetEnd();
        if (end !== undefined && end > span.start && end < span.end) boundaries.add(end);
      }
      for (const offset of boundaries) {
        let current = "";
        for (const hint of hints) {
          const format = hint.GetAttr();
          if (
            format instanceof SwFormatAutoFormat &&
            hint.GetStart() <= offset &&
            offset < hint.GetAnyEnd()
          )
            current = StylePool.nameOf(format.GetStyleHandle());
        }
        if (nameValue !== undefined && nameValue !== current) return new Any();
        nameValue = current;
      }
    }
    return stringAny(nameValue as string);
  }
  if (name === "NumberingRules") {
    const rule = node.GetNumRule();
    return rule
      ? new Any([new SwXNumberingRules(new SwNumRule(rule))], ["Reference", indexReplaceType])
      : new Any();
  }
  if (name === "ParaStyleName") {
    const format = node.GetTextFormatColl();
    for (const span of spans(pam)) if (span.node.GetTextFormatColl() !== format) return new Any();
    return stringAny(SwStyleNameMapper.GetProgName(format.poolId, format.GetName()));
  }
  if (name === "NumberingStyleName") return stringAny(node.GetNumRuleName());
  if (name === "PageDescName")
    return stringAny((node.GetAttr(H.RES_PAGEDESC) as SwFormatPageDesc).GetPageDescName());
  if (name === "ListId") return stringAny(node.GetListId());
  if (name === "ListAutoFormat") {
    const point = pam.GetPoint().GetNode();
    return point instanceof SwTextNode && point.IsInList()
      ? GetParaListAutoFormat(point)
      : new Any();
  }
  const out = new Any();
  if (name === "NumberingLevel" || name === "NumberingStartValue") {
    out.insert(
      [name === "NumberingLevel" ? node.GetAttrListLevel() : node.GetAttrListRestartValue()],
      "sal_Int16",
    );
    return out;
  }
  if (name === "NumberingIsNumber" || name === "ParaIsNumberingRestart") {
    out.insert(
      [name === "NumberingIsNumber" ? node.IsCountedInList() : node.IsListRestart()],
      "bool",
    );
    return out;
  }
  out.dispose();
  const entry = SwUnoPropertyMap.get(name);
  if (!entry) unknown(name);
  let result: Any | undefined;
  for (const span of spans(pam)) {
    let item: SfxPoolItem;
    if (entry.which < H.RES_CHRATR_END) {
      const set = new SfxItemSet(node.GetDoc().GetAttrPool(), [[entry.which, entry.which]]);
      span.node.GetParaAttr(set, span.start, span.end);
      if (set.GetItemState(entry.which, true) === SfxItemState.INVALID) {
        result?.dispose();
        return new Any();
      }
      item = set.Get(entry.which);
    } else item = effectiveItem(span.node, span.start, entry.which);
    const value = queryItem(item, entry);
    if (result && !result.operatorEquals(value)) {
      result.dispose();
      value.dispose();
      return new Any();
    }
    result?.dispose();
    result = value;
  }
  return result as Any;
}
/** Ordered native multi-property setter. Callers own undo grouping and rollback. @param pam - Original pam input. @param properties - Ordered native property values. @returns The represented native operation result.  @param mode - Native operation input. */
export function SetPropertyValues(
  pam: SwPaM,
  properties: readonly PropertyValue[],
  mode = SetAttrMode.DEFAULT,
): void {
  const sideEffects = new Set([
      "ParaStyleName",
      "NumberingStartValue",
      "NumberingRules",
      "CharAutoStyleName",
      "ListAutoFormat",
    ]),
    items = new Map<number, SfxPoolItem>(),
    special: PropertyValue[] = [],
    regular: PropertyValue[] = [];
  const doc = pam.GetPoint().GetNode().GetDoc();
  let missing = "";
  for (const property of properties) {
    const name = text(property.Name);
    if (sideEffects.has(name)) special.push(property);
    else regular.push(property);
  }
  for (const property of special) SetPropertyValue(pam, text(property.Name), property.Value, mode);
  const first = spans(pam)[0];
  if (!first) invalid("No text range");
  for (const property of regular) {
    const name = text(property.Name),
      entry = SwUnoPropertyMap.get(name);
    if (entry?.which === H.RES_TXTATR_CHARFMT) {
      items.set(entry.which, SetCharStyle(doc, property.Value));
    } else if (entry) {
      const previous =
        items.get(entry.which) ?? effectiveItem(first.node, first.start, entry.which);
      items.set(entry.which, putItem(previous, entry, property.Value));
    } else {
      try {
        SetPropertyValue(pam, name, property.Value, mode);
      } catch (error) {
        if (error instanceof UnknownPropertyException) {
          missing += `Unknown property: '${name}' `;
          error.dispose();
        } else throw error;
      }
    }
  }
  for (const item of items.values()) doc.InsertPoolItem(pam, item, mode);
  if (missing) unknown(missing);
}
/** CR separates paragraphs; LF is a line break, not another paragraph. Control characters reject the whole insertion before mutation. @param pam - Original pam input. @param input - Original input input. @param mode - Original mode input. @returns The represented native operation result. */
export function DocInsertStringSplitCR(
  pam: SwPaM,
  input: OUStringConstReference,
  mode = SwInsertFlags.EMPTYEXPAND,
): boolean {
  const value = text(input);
  for (let i = 0; i < value.length; i++) {
    const code = value.charCodeAt(i);
    if (code < 32 && code !== 9 && code !== 10 && code !== 13) return false;
  }
  const doc = pam.GetPoint().GetNode().GetDoc(),
    ops = doc.GetDocumentContentOperationsManager(),
    parts = value.split("\r");
  for (let i = 0; i < parts.length; i++) {
    if (i) {
      const trailing = ops.SplitNode(pam.GetPoint());
      pam.GetPoint().Assign(trailing, 0);
    }
    ops.InsertString(pam, parts[i] as string, mode);
  }
  return true;
}
/** SelectPam preserves an existing mark for expansion and clears it otherwise. @param pam - Original pam input. @param expand - Preserve the existing selection mark when true. @returns The represented native operation result. */
export function SelectPam(pam: SwPaM, expand: boolean): void {
  if (expand) {
    if (!pam.HasMark()) pam.SetMark();
  } else pam.DeleteMark();
}

/** Native name-container missing-element error. @returns The represented native operation result. */
export function noSuchElement(): never {
  throw new NoSuchElementException();
}
/** Native name-container duplicate-element error. @returns The represented native operation result. */
export function elementExists(): never {
  throw new ElementExistException();
}

/** Reads exact UTF16 units at the native/browser string boundary. @param value - Native string. @returns Logical UTF16 content. */
export function text(value: OUStringConstReference): string {
  let result = "";
  for (let i = 0; i < value.getLength(); i++)
    result += String.fromCharCode(value.getStr()[i] as number);
  return result;
}

/** Creates the existing known-length Unicode value from browser UTF16 units. @param value - Logical text. @returns Owned native string. */
export function unicode(value: string): OUString {
  const units = new Uint16Array(value.length);
  for (let i = 0; i < value.length; i++) units[i] = value.charCodeAt(i);
  return new OUString(units, units.length);
}
