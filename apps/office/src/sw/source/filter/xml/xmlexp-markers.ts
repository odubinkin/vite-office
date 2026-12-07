/** @fileoverview Projects Writer bookmark and annotation portions for ODF paragraph export. */
import { XML_LINE_BREAK_CLEARS } from "../../../../xmloff/source/text/txtparae";
import {
  EE_FEATURE_LINEBR,
  EE_FEATURE_START,
  EE_FEATURE_TAB,
  EE_PARA_JUST,
  EE_PARA_SBL,
  EE_PARA_TABS,
  EE_PARA_ULSPACE,
} from "../../../../editeng/inc/eeitem";
import { SvxAdjust, SvxAdjustItem } from "../../../../editeng/inc/adjustitem";
import { SvxLineSpacingItem } from "../../../../editeng/inc/lspcitem";
import { SvxTabStopItem } from "../../../../editeng/inc/tstpitem";
import { SvxULSpaceItem } from "../../../../editeng/inc/ulspitem";
import type { Section } from "../../../../editeng/inc/section";
import type { EditTextObject } from "../../../../editeng/source/editeng/editobj";
import { OUString } from "../../../../sal/inc/rtl/ustring";
import { SfxStyleFamily } from "../../../../svl/inc/style-values";
import { SfxItemSet } from "../../../../svl/source/items/itemset";
import type {
  XMLTextParagraphMarker,
  XMLTextParagraphSource,
  XMLTextRunSource,
} from "../../../../xmloff/source/text/txtparae";
import type { XMLTextExportBlock } from "../../../../xmloff/source/table/XMLTableExport";
import { Converter } from "../../../../sax/source/tools/converter";
import { OUStringBuffer } from "../../../../sal/inc/rtl/ustrbuf";
import { text } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { RES_TXTATR_ANNOTATION, WRITER_CHARACTER_WHICH_RANGES } from "../../../inc/hintids";
import { isAnnotationTextField, type SwTextField } from "../../../inc/txtfld";
import { SwGetExpField, SwGetSetExpType, SwSetExpField } from "../../core/fields/expfld";
import { SwUserField } from "../../core/fields/usrfld";
import { putAnnotationCharacterItems } from "../../core/fields/textapi";
import type { SwDoc } from "../../core/doc/doc";
import { getCharacterProperties } from "./xmlexp-character";
import {
  exportParagraphLineSpacing,
  exportParagraphTabStops,
  exportParagraphVerticalMargins,
} from "./xmlexpit";
import { getParagraphOdfStyleName } from "./xmlexp-style-names";
import { AnnotationMark } from "../../core/crsr/annotationmark";
import { SwBookmark } from "../../core/doc/docbm";
import { PageNumberType } from "../../../../offapi/com/sun/star/text/PageNumberType";
import { QueryChapterFormat } from "../../core/fields/chpfld";
import { SwPageNumSubType } from "../../core/fields/docufld.pagenumber";
import { makeSequenceRefName } from "../../../../xmloff/source/text/txtflde";
import { ReferenceFieldSource } from "../../../../offapi/com/sun/star/text/ReferenceFieldSource";
import { ReferencesSubtype } from "../../../inc/reffldsubtype";
import { countFields, docInfoFields } from "../../../../xmloff/source/text/txtflde";
import {
  docInfoServiceSubTypes,
  docStatServiceSubTypes,
  SwDocInfoSubType,
  SwHiddenTextField,
  SwHiddenParaField,
} from "../../core/fields/docufld";
import type { SwSectionBlock } from "../../core/docnode/nodes";
import { getUserIndexProgrammaticName } from "../../core/unocore/unoidx";
import { TOXTypes } from "../../core/tox/tox";
import type { XMLIndexMarkProperties } from "../../../../xmloff/source/text/XMLIndexMarkImportContext";
import type { XMLIndexMarkExportMarker } from "../../../../xmloff/source/text/XMLIndexMarkExport";
import { compareHintsByEnd } from "../../core/txtnode/ndhints-range";
import type { SwTextTOXMark } from "../../core/txtnode/atrtox";
import type { SwTextRefMark } from "../../core/txtnode/atrref";
import type { SwTextNode } from "../../core/txtnode/ndtxt";
import { GetInsertedRedlineSection, GetSectionRedlineEnd } from "../../core/doc/docredln.section";
import type { SwSectionNode } from "../../core/docnode/ndsect";
import type { SwNode } from "../../core/docnode/node";
import type { XMLRedlineExportMarker } from "../../../../xmloff/source/text/XMLRedlineExport";
import {
  compareParagraphMarkers,
  projectAnchoredTextFrames,
  type XMLBoundWriterFrames,
} from "./xmltextframe";

/** Reads the first matching structural endpoint as the original table and section UNO properties do. @param node - Actual boundary node. @returns Native change marker. */
export function projectStructuralRedline(node: SwNode): XMLRedlineExportMarker | undefined {
  const ranges = node.GetNodes().GetDoc().GetIDocumentRedlineAccess().GetRedlineTable().entries();
  for (const range of ranges) {
    const start = range.Start();
    const end = range.End();
    if (start.GetNode() !== node && end.GetNode() !== node) continue;
    const kind = !range.HasMark()
      ? "change"
      : start.GetNode() === node
        ? "change-start"
        : "change-end";
    return { kind, id: `ct${range.GetId()}`, offset: 0 };
  }
  return undefined;
}

/** Projects a section's end marker when its following story sentinel has no XML text owner. @param section - Original named section. @returns Native change end or undefined. */
export function projectSectionEndRedline(
  section: SwSectionNode,
): XMLRedlineExportMarker | undefined {
  const last = section.EndOfSectionNode();
  const direct = projectStructuralRedline(last);
  if (direct) return direct;
  const next = GetSectionRedlineEnd(section);
  if (
    next !== section.StartOfSectionNode().EndOfSectionNode() ||
    next.StartOfSectionNode().GetSectionNode()
  )
    return undefined;
  const entries = section.GetDoc().GetIDocumentRedlineAccess().GetRedlineTable().entries();
  const change = entries.find(
    /** Selects the complete insertion ending at the otherwise unexported story sentinel. @param entry - Native change. @returns Whether this is the section insertion. */
    (entry) => GetInsertedRedlineSection(entry) === section,
  );
  return change ? { kind: "change-end", id: `ct${change.GetId()}`, offset: 0 } : undefined;
}

/** Projects all native paragraph markers in export order. @param node - Source node. @param anchored - Anchored frame projection. @param projectBlock - Frame body export callback. @returns ODF markers. */
export function projectParagraphMarkers(
  node: SwTextNode,
  anchored: XMLBoundWriterFrames | undefined,
  projectBlock: (node: SwSectionBlock, anchored: XMLBoundWriterFrames) => XMLTextExportBlock,
): XMLTextParagraphMarker[] {
  const marks = node.GetDoc().GetIDocumentMarkAccess();
  const frames = projectAnchoredTextFrames(node, anchored, projectBlock);
  const floatingOffsets = new Set<number>();
  for (const marker of frames)
    if (marker.kind === "frame" && marker.frame.anchor !== "as-char")
      floatingOffsets.add(marker.offset);
  const markers: XMLTextParagraphMarker[] = [
    ...(node.GetpSwpHints()?.GetLineBreaks() ?? []).map(
      /** Exports the line break at its original LF. @param hint - Native line break. @returns ODF marker. */
      (hint): XMLTextParagraphMarker => ({
        kind: "line-break",
        offset: hint.GetStart(),
        clear: XML_LINE_BREAK_CLEARS[hint.GetAttr().GetValue()],
      }),
    ),
    ...frames,
    ...projectAnnotationMarkers(node),
    ...projectIndexMarks(node),
    ...projectReferenceMarks(node),
    ...projectVariableFields(node, anchored),
    ...(node.GetpSwpHints()?.GetDateTimeFields() ?? []).map(
      /** Projects the actual native date/time field. @param hint - Attached field hint. @returns ODF field portion. */
      (hint): XMLTextParagraphMarker => {
        const field = hint.GetAttr().GetField();
        const styleName = anchored?.exportNumberStyle?.(
          field.GetFormat(),
          field.IsAutomaticLanguage(),
        );
        return {
          kind: "date-time-field",
          offset: hint.GetStart(),
          date: field.IsDate(),
          fixed: field.IsFixed(),
          adjust: field.GetOffset(),
          value: field.GetDateTimeValue(),
          presentation: field.Expand(),
          ...(styleName ? { styleName } : {}),
        };
      },
    ),
    ...(node.GetpSwpHints()?.GetSequenceFields() ?? []).map(
      /** Exports the original sequence field and its numbered master. @param hint - Native caption field. @returns ODF portion. */
      (hint): XMLTextParagraphMarker => {
        const field = hint.GetAttr().GetField();
        return {
          kind: "sequence-field",
          offset: hint.GetStart(),
          name: field.GetTyp().GetName(),
          referenceId: field.GetSeqNumber(),
          formula: field.GetFormula(),
          numbering: field.GetFormat(),
          presentation: field.Expand(),
        };
      },
    ),
    ...(node.GetpSwpHints()?.GetJumpEditFields() ?? []).map(
      /** Exports the native placeholder. @param hint - Attached placeholder. @returns ODF portion. */
      (hint): XMLTextParagraphMarker => {
        const field = hint.GetAttr().GetField();
        return {
          kind: "placeholder-field",
          offset: hint.GetStart(),
          type: field.GetPlaceholderType(),
          description: field.GetPar1(),
          presentation: field.Expand(),
        };
      },
    ),
    ...(node.GetpSwpHints()?.GetOrdinaryFields() ?? []).flatMap(
      /** Projects a native conditional or hidden inline point. @param hint - Attached field. @returns ODF portion when handled. */
      (hint): XMLTextParagraphMarker[] => {
        const field = hint.GetAttr().GetField();
        if (field instanceof SwHiddenParaField)
          return [
            {
              kind: "hidden-paragraph-field",
              offset: hint.GetStart(),
              condition: field.GetPar1(),
              hidden: field.IsHidden(),
            },
          ];
        return field instanceof SwHiddenTextField
          ? [
              {
                kind: "hidden-text-field",
                offset: hint.GetStart(),
                ...field.GetData(),
                presentation: field.Expand(),
              },
            ]
          : [];
      },
    ),
    ...(node.GetpSwpHints()?.GetDropDownFields() ?? []).map(
      /** Exports the native drop-down options. @param hint - Attached drop-down. @returns ODF portion. */
      (hint): XMLTextParagraphMarker => {
        const field = hint.GetAttr().GetField();
        return {
          kind: "drop-down-field",
          offset: hint.GetStart(),
          ...field.GetData(),
          presentation: field.Expand(),
        };
      },
    ),
    ...(node.GetpSwpHints()?.GetChapterFields() ?? []).map(
      /** Projects the original Chapter field. @param hint - Native chapter point. @returns ODF portion. */
      (hint): XMLTextParagraphMarker => {
        const field = hint.GetAttr().GetField();
        return {
          kind: "chapter-field",
          offset: hint.GetStart(),
          format: QueryChapterFormat(field.GetFormat()),
          level: field.GetLevel(),
          presentation: field.Expand(),
        };
      },
    ),
    ...(node.GetpSwpHints()?.GetPageNumberFields() ?? []).map(
      /** Projects the actual page number or continuation field. @param hint - Original text field. @returns ODF portion. */
      (hint): XMLTextParagraphMarker => {
        const field = hint.GetAttr().GetField();
        const subtype = field.GetSubType();
        return {
          kind: "page-number-field",
          offset: hint.GetStart(),
          selection:
            subtype === SwPageNumSubType.Previous
              ? PageNumberType.PREV
              : subtype === SwPageNumSubType.Next
                ? PageNumberType.NEXT
                : PageNumberType.CURRENT,
          numberingType: field.GetFormat(),
          adjustment: field.GetOffset(),
          userText: field.GetUserString(),
          presentation: field.Expand(),
        };
      },
    ),
    ...(node.GetpSwpHints()?.GetDocStatFields() ?? []).map(
      /** Projects the original count attached at this dummy. @param hint - Count hint. @returns ODF field portion. */
      (hint): XMLTextParagraphMarker => {
        const field = hint.GetAttr().GetField();
        const mapping = countFields.find(
          /** Matches the original UNO service. @param entry - Element mapping. @returns Whether matched. */
          ([, , service]) => docStatServiceSubTypes[service] === field.GetSubType(),
        );
        if (!mapping) throw new Error("Unsupported Writer statistic field subtype.");
        return {
          kind: "count-field",
          offset: hint.GetStart(),
          element: mapping[1],
          numberingType: field.GetFormat(),
          presentation: field.Expand(),
        };
      },
    ),
    ...(node.GetpSwpHints()?.GetDocInfoFields() ?? []).map(
      /** Projects native document information at its point marker. @param hint - Actual field hint. @returns ODF field portion. */
      (hint): XMLTextParagraphMarker => {
        const field = hint.GetAttr().GetField();
        const flags = field.GetSubType();
        const subtype = flags & ~(SwDocInfoSubType.SubFixed | SwDocInfoSubType.SubSoftFixed);
        const mapping = docInfoFields.find(
          /** Matches the native service selected by the subtype. @param entry - ODF service mapping. @returns Whether matched. */
          ([, , service, , date]) => {
            const canonical = docInfoServiceSubTypes[service];
            return (
              (date === false
                ? (canonical & SwDocInfoSubType.LowerMask) | SwDocInfoSubType.SubTime
                : canonical) === subtype
            );
          },
        );
        if (!mapping) throw new Error("Unsupported Writer document information field subtype.");
        const custom = subtype === SwDocInfoSubType.Custom;
        const numeric = custom || mapping[4] !== undefined || mapping[2] === "DocInfo.EditTime";
        const styleName = numeric
          ? anchored?.exportNumberStyle?.(field.GetFormat(), field.IsAutomaticLanguage())
          : undefined;
        return {
          kind: "doc-info-field",
          offset: hint.GetStart(),
          element: mapping[1],
          fixed: Boolean(flags & SwDocInfoSubType.SubFixed),
          presentation: field.Expand(),
          ...(styleName ? { styleName } : {}),
          ...(custom ? { name: field.GetName() } : {}),
        };
      },
    ),
    ...(node.GetpSwpHints()?.GetReferenceFields() ?? []).map(
      /** Projects the actual native field at its dummy character. @param hint - Reference attribute. @returns ODF field portion. */
      (hint): XMLTextParagraphMarker => {
        const data = hint.GetAttr().GetField().GetData();
        return {
          kind: "reference-field",
          offset: hint.GetStart(),
          name:
            data.source === ReferencesSubtype.SequenceField
              ? makeSequenceRefName(data.name, data.sequenceNumber ?? 0)
              : data.name,
          part: data.format,
          source:
            data.source === ReferencesSubtype.Bookmark
              ? ReferenceFieldSource.BOOKMARK
              : data.source === ReferencesSubtype.SequenceField
                ? ReferenceFieldSource.SEQUENCE_FIELD
                : ReferenceFieldSource.REFERENCE_MARK,
          language: data.language,
          presentation: data.presentation,
          flags: data.flags,
        };
      },
    ),
    ...node
      .GetDoc()
      .GetIDocumentRedlineAccess()
      .GetRedlineTable()
      .entries()
      .flatMap(
        /** Projects registered change boundaries in this text node. @param range - Native redline. @returns Local portions. */
        (range): XMLTextParagraphMarker[] => {
          const start = range.Start();
          const end = range.End();
          const id = `ct${range.GetId()}`;
          const expanded = start.compare(end) !== 0;
          const portions: XMLTextParagraphMarker[] = [];
          if (start.GetNode() === node)
            portions.push({
              kind: expanded ? "change-start" : "change",
              id,
              offset: start.GetContentIndex(),
            });
          if (expanded && end.GetNode() === node)
            portions.push({ kind: "change-end", id, offset: end.GetContentIndex() });
          return portions;
        },
      ),
    ...marks.GetAllMarks().flatMap(
      /** Projects bookmark endpoints on this paragraph. @param mark - Native bookmark. @returns Local ODF markers. */
      (mark): XMLTextParagraphMarker[] => {
        if (!(mark instanceof SwBookmark)) return [];
        const [start, end] = mark.GetMarkStartEnd();
        const name = mark.GetName();
        const offset = start.GetContentIndex();
        const collapsed = start.compare(end) === 0;
        const collapsedAroundFrame = collapsed && floatingOffsets.has(offset);
        const local: XMLTextParagraphMarker[] = [];
        if (start.GetNode() === node)
          local.push({
            kind: collapsed && !collapsedAroundFrame ? "bookmark" : "bookmark-start",
            name,
            offset,
            hidden: mark.IsHidden(),
            condition: mark.GetHideCondition(),
            collapsedAroundFrame,
          });
        if (end.GetNode() === node && (!collapsed || collapsedAroundFrame))
          local.push({
            kind: "bookmark-end",
            name,
            offset: end.GetContentIndex(),
            collapsedAroundFrame,
          });
        return local;
      },
    ),
    ...marks
      .GetSoftPageBreaks()
      .filter(
        /** Selects soft hints on this paragraph. @param position - Hint. @returns Whether owned. */
        (position) => position.GetNode() === node,
      )
      .map(
        /** Projects one soft hint. @param position - Hint. @returns Neutral marker. */
        (position) => ({
          kind: "soft-page-break" as const,
          offset: position.GetContentIndex(),
        }),
      ),
  ].sort(
    /** Orders portions in the source export phases. @param left - First portion. @param right - Second portion. @returns Portion order. */
    (left, right) => compareParagraphMarkers(left, right, floatingOffsets),
  );
  return markers;
}

/** Projects native variable fields and collects used masters from the actual text traversal. @param node - Native text paragraph. @param anchored - Exporter callbacks. @returns ODF variable-field portions. */
function* projectVariableFields(
  node: SwTextNode,
  anchored: XMLBoundWriterFrames | undefined,
): Iterable<XMLTextParagraphMarker> {
  for (const hint of node.GetpSwpHints()?.GetOrdinaryFields() ?? []) {
    const field = hint.GetAttr().GetField();
    const offset = hint.GetStart();
    if (field instanceof SwUserField) {
      const name = field.type.name;
      anchored?.collectFieldMaster?.("user", name);
      const styleName =
        field.type.expression && !field.showFormula
          ? anchored?.exportNumberStyle?.(field.format)
          : undefined;
      yield {
        kind: "variable-field",
        offset,
        element: "user-field-get",
        name,
        ...(!field.visible ? { display: "none" } : field.showFormula ? { display: "formula" } : {}),
        ...(styleName ? { styleName } : {}),
        presentation: field.Expand(),
      };
    } else if (field instanceof SwGetExpField) {
      const expression = field.subtype === SwGetSetExpType.Formula;
      const styleName =
        field.subtype !== SwGetSetExpType.String && !field.showFormula
          ? anchored?.exportNumberStyle?.(field.format)
          : undefined;
      yield {
        kind: "variable-field",
        offset,
        element: expression ? "expression" : "variable-get",
        ...(expression ? { formula: field.formula } : { name: field.formula }),
        ...(expression && !field.showFormula ? { value: field.value } : {}),
        ...(field.showFormula ? { display: "formula" } : {}),
        ...(styleName ? { styleName } : {}),
        presentation: field.Expand(),
      };
    } else if (field instanceof SwSetExpField && !field.IsSequenceField()) {
      const name = field.GetTyp().GetName();
      anchored?.collectFieldMaster?.("variable", name);
      const formula = field.GetFormula();
      const string = field.GetTyp().GetType() === SwGetSetExpType.String;
      const styleName = !string ? anchored?.exportNumberStyle?.(field.GetFormat()) : undefined;
      yield {
        kind: "variable-field",
        offset,
        element: field.IsInput() ? "variable-input" : "variable-set",
        name,
        formula,
        value: string ? formula : field.GetValue(),
        hint: field.GetPromptText(),
        ...(field.IsVisible() ? {} : { display: "none" }),
        ...(styleName ? { styleName } : {}),
        presentation: field.Expand(),
      };
    }
  }
}

/** Projects native index mark holds before character dummy consumption. @param node - Original paragraph. @returns Point and paired TOX portions. */
function projectIndexMarks(node: SwTextNode): XMLIndexMarkExportMarker[] {
  const hints = node.GetpSwpHints()?.GetIndexMarks();
  if (!hints?.length) return [];
  const document = node.GetDoc();
  const markers: XMLIndexMarkExportMarker[] = [];
  const ends = new Map<SwTextTOXMark, XMLIndexMarkExportMarker>();
  for (const [index, hint] of hints.entries()) {
    const item = hint.GetAttr();
    const type = item.type;
    if (!type) throw new Error("Writer index mark is missing its type.");
    const kind =
      type.type === TOXTypes.Index
        ? "alphabetical-index"
        : type.type === TOXTypes.User
          ? "user-index"
          : "toc";
    const mark: XMLIndexMarkProperties = {
      kind,
      alternativeText: item.alternativeText,
      indexName: kind === "user-index" ? getUserIndexProgrammaticName(document, type.name) : "",
      level: item.level,
      key1: item.primaryKey,
      key2: item.secondaryKey,
      key1Reading: item.primaryKeyReading,
      key2Reading: item.secondaryKeyReading,
      textReading: item.textReading,
      mainEntry: item.mainEntry,
    };
    const offset = hint.GetStart();
    const end = hint.GetEnd();
    if (end === undefined) markers.push({ kind: "index-mark", offset, mark });
    else {
      const id = `IMark${node.GetIndex()}_${index}`;
      markers.push({ kind: "index-mark-start", offset, id, mark });
      ends.set(hint, { kind: "index-mark-end", offset: end, id, family: kind });
    }
  }
  for (const hint of [...ends.keys()].sort(compareHintsByEnd)) {
    const end = ends.get(hint);
    if (end) markers.push(end);
  }
  return markers;
}

/** Projects named reference portions in native start and end order. @param node - Current paragraph. @returns Point and paired reference markers. */
function projectReferenceMarks(node: SwTextNode): XMLTextParagraphMarker[] {
  const hints = node.GetpSwpHints()?.GetReferenceMarks() ?? [];
  const markers: XMLTextParagraphMarker[] = [];
  const ends = new Map<SwTextRefMark, XMLTextParagraphMarker>();
  for (const hint of hints) {
    const name = hint.GetAttr().GetRefName();
    const offset = hint.GetStart();
    const end = hint.GetEnd();
    if (end === undefined) markers.push({ kind: "reference-mark", name, offset });
    else {
      markers.push({ kind: "reference-mark-start", name, offset });
      ends.set(hint, { kind: "reference-mark-end", name, offset: end });
    }
  }
  for (const hint of [...ends.keys()].sort(compareHintsByEnd)) {
    const end = ends.get(hint);
    if (end) markers.push(end);
  }
  return markers;
}

/** Projects comment starts and ends independently, including ranges spanning paragraphs. @param node - Current paragraph. @returns Annotation markers. */
function projectAnnotationMarkers(node: SwTextNode): XMLTextParagraphMarker[] {
  const access = node.GetDoc().GetIDocumentMarkAccess();
  const markers: XMLTextParagraphMarker[] = [];
  const hints = node.GetpSwpHints();
  if (hints)
    for (
      let index = hints.GetFirstPosSortedByWhichAndStart(RES_TXTATR_ANNOTATION);
      index < hints.Count();
      index++
    ) {
      const hint = hints.GetSortedByWhichAndStart(index);
      if (!isAnnotationTextField(hint)) break;
      const field = hint.GetAttr();
      if (access.GetAnnotationMark(field))
        markers.push({
          kind: "annotation-end",
          name: field.GetField().GetName(),
          offset: hint.GetStart(),
        });
      else markers.push(makeAnnotationStart(hint, hint.GetStart(), true));
    }
  for (const mark of access.GetAllMarks()) {
    if (!(mark instanceof AnnotationMark) || mark.GetMarkStart().GetNode() !== node) continue;
    const hint = mark.GetAnnotationFormatField().GetTextField();
    if (hint) markers.push(makeAnnotationStart(hint, mark.GetMarkStart().GetContentIndex(), false));
  }
  return markers;
}

/** Projects the original annotation value at its opening position. @param hint - Live field. @param offset - Paragraph coordinate. @param consumesMarker - Whether this is a point annotation. @returns ODF annotation portion. */
function makeAnnotationStart(
  hint: SwTextField,
  offset: number,
  consumesMarker: boolean,
): XMLTextParagraphMarker {
  const field = hint.GetAttr().GetField();
  const value = field.GetData();
  const paragraphs = projectAnnotationText(field.GetTextObject(), field.GetTyp().GetDoc());
  const buffer = new OUStringBuffer();
  let date: string;
  try {
    Converter.convertDateTime(buffer, value.dateTime.GetUNODateTime(), null, true);
    const lexical = buffer.makeStringAndClear();
    try {
      date = text(lexical);
    } finally {
      lexical.dispose();
    }
  } finally {
    buffer.dispose();
  }
  return {
    kind: "annotation",
    offset,
    consumesMarker,
    date,
    author: value.author,
    initials: value.initials,
    name: value.name,
    parentName: value.parentName ?? "",
    resolved: value.resolved ?? false,
    text: value.text,
    ...(paragraphs === undefined ? {} : { paragraphs }),
  };
}

/** Projects native EditEngine annotation paragraphs through the Writer text auto-style exporter. @param edit - Borrowed annotation snapshot. @param document - Writer style and item owner. @returns Annotation paragraphs when their native features are represented. */
function projectAnnotationText(
  edit: EditTextObject | undefined,
  document: SwDoc,
): XMLTextParagraphSource[] | undefined {
  if (!edit || edit.GetParagraphCount() === 0) return undefined;
  const sections: Section[] = [];
  edit.GetAllSections(sections);
  if (sections.length === 0) return undefined;
  const result: XMLTextParagraphSource[] = [];
  let sectionIndex = 0;
  for (let index = 0; index < edit.GetParagraphCount(); ++index) {
    const raw = edit.GetText(index);
    const nativeStyle = new OUString();
    let value: string;
    let style: string;
    try {
      value = text(raw);
      edit.GetStyleSheet(index, nativeStyle, [SfxStyleFamily.Para]);
      style = text(nativeStyle);
    } finally {
      raw.dispose();
      nativeStyle.dispose();
    }
    const paragraph = edit.GetParaAttribs(index);
    const runs: XMLTextRunSource[] = [];
    const base = new SfxItemSet(document.GetAttrPool(), WRITER_CHARACTER_WHICH_RANGES);
    try {
      putAnnotationCharacterItems(base, paragraph.entries());
      const properties = getCharacterProperties(base, false);
      while (sections[sectionIndex]?.mnParagraph === index) {
        const section = sections[sectionIndex++] as Section;
        if (section.mnStart === section.mnEnd) continue;
        let content = value.slice(section.mnStart, section.mnEnd);
        for (const item of section.maAttributes) {
          const which = item.Which();
          if (which === EE_FEATURE_TAB) content = "\t";
          else if (which === EE_FEATURE_LINEBR) content = "\n";
          else if (which >= EE_FEATURE_START) return undefined;
        }
        const direct = new SfxItemSet(base);
        try {
          putAnnotationCharacterItems(direct, section.maAttributes);
          runs.push({ text: content, properties: getCharacterProperties(direct, false) ?? {} });
        } finally {
          direct.Dispose();
        }
      }
      const justify = paragraph.GetItemIfSet(EE_PARA_JUST, false);
      const native = justify instanceof SvxAdjustItem ? justify.GetAdjust() : undefined;
      const alignment = native === undefined ? undefined : annotationAlignment.get(native);
      const spacing = paragraph.GetItemIfSet(EE_PARA_ULSPACE, false);
      const line = paragraph.GetItemIfSet(EE_PARA_SBL, false);
      const tabs = paragraph.GetItemIfSet(EE_PARA_TABS, false);
      const paragraphProperties = {
        ...(spacing instanceof SvxULSpaceItem ? exportParagraphVerticalMargins(spacing) : {}),
        ...(line instanceof SvxLineSpacingItem ? exportParagraphLineSpacing(line) : {}),
        ...(tabs instanceof SvxTabStopItem
          ? { tabStopDetails: exportParagraphTabStops(tabs) }
          : {}),
      };
      const collection = style ? document.FindTextFormatColl(style) : undefined;
      result.push({
        style: collection ? style : "default",
        styleName: collection ? getParagraphOdfStyleName(document, style) : "",
        runs,
        ...(alignment === undefined ? {} : { alignment }),
        ...(Object.keys(paragraphProperties).length ? { paragraphProperties } : {}),
        ...(properties ? { properties, inheritedProperties: properties } : {}),
      });
    } finally {
      base.Dispose();
    }
  }
  return result;
}

/** Maps native edit paragraph alignment to the ODF paragraph style property. */
const annotationAlignment = new Map<SvxAdjust, NonNullable<XMLTextParagraphSource["alignment"]>>([
  [SvxAdjust.Left, "left"],
  [SvxAdjust.ParaStart, "left"],
  [SvxAdjust.Right, "right"],
  [SvxAdjust.ParaEnd, "right"],
  [SvxAdjust.Center, "center"],
  [SvxAdjust.Block, "justify"],
  [SvxAdjust.BlockLine, "justify"],
]);
