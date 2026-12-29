/** @fileoverview Calc input-handler EditEngine binding for browser cell text and native character attributes. */
import type { TransliterationFlags } from "../../../../i18nutil/inc/transliteration";
import { wordTarget } from "../../../../editeng/source/editeng/impedit2.word";
import { TransliterateText } from "../../../../editeng/source/editeng/impedit4.transliteration";
import { ChangeFontSize } from "../../../../editeng/source/editeng/editview.fontsize";
import * as EE from "../../../../editeng/inc/eeitem";
import { EPaM } from "../../../../editeng/inc/EPaM";
import { EditPaM } from "../../../../editeng/inc/EditPaM";
import { ESelection } from "../../../../editeng/inc/ESelection";
import {
  SvxFieldItem,
  SvxURLField,
  type SvxURLFieldConstReference,
  type SvxFieldDataConstReference,
} from "../../../../editeng/source/items/flditem";
import type { EditTextObject } from "../../../../editeng/inc/editobj";
import type { Section } from "../../../../editeng/inc/section";
import { SvxEscapementItem } from "../../../../editeng/inc/escapementitem";
import { SvxEscapement } from "../../../../editeng/inc/svxenum";
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import type { SvtScriptType } from "../../../../svl/inc/languageoptions";
import { SfxItemSet, SfxItemState } from "../../../../svl/source/items/itemset";
import type { ScAddress } from "../../../inc/address";
import { ScPatternAttr } from "../../../inc/patattr";
import type { ScDocument } from "../../../inc/document";
import { ScFieldEditEngine } from "../../core/tool/editutil";
import {
  CreateTextObject as CreateTextObjectSelection,
  InsertTextObject,
} from "../../../../editeng/source/editeng/impedit4.textobject";

/** Retains the native input engine during a cell edit that has rich text. */
export class ScInputEditEngine {
  private readonly engine: ScFieldEditEngine;
  private prefix = 0;
  private readonly defaults: SfxItemSet;

  /** Loads the source edit object or the literal cell draft. @param doc - Workbook. @param position - Cell providing edit defaults. @param value - Input line text. @param source - Existing cell rich text. @returns Native draft editor. */
  constructor(doc: ScDocument, position: ScAddress, value: string, source: EditTextObject | null) {
    this.engine = new ScFieldEditEngine(doc, doc.GetEditEnginePool());
    this.engine.EnableUndo(false);
    this.engine.SetUpdateLayout(false);
    this.defaults = this.CreateItemSet();
    doc.GetPattern(position)?.FillEditItemSet(this.defaults);
    this.engine.SetDefaults(this.defaults);
    if (source) {
      this.engine.SetTextCurrentDefaults(source);
      const expanded = this.engine.GetText();
      try {
        this.prefix = Number(value === "'" + text(expanded));
      } finally {
        expanded.dispose();
      }
    } else {
      const input = unicode(value);
      try {
        this.engine.SetTextCurrentDefaults(input);
      } finally {
        input.dispose();
      }
    }
  }

  /** Maps a browser text offset to an EditEngine position, keeping each field as one feature. @param offset - Expanded UTF-16 position. @param end - Round to the end of a field when mapping the end of a selection. @returns Native position. */
  private Position(offset: number, end: boolean): EPaM {
    const doc = this.engine.getImpl().GetEditDoc();
    let remaining = Math.max(0, offset - this.prefix);
    for (let para = 0; para < doc.Count(); para++) {
      const node = doc.GetObject(para);
      if (!node) break;
      const length = node.GetExpandedLen();
      if (remaining > length && para + 1 < doc.Count()) {
        remaining -= length + 1;
        continue;
      }
      if (remaining >= length) return new EPaM(para, node.Len());
      if (length === node.Len()) return new EPaM(para, Math.min(remaining, length));
      let low = 0;
      let high = node.Len();
      while (low < high) {
        const middle = Math.floor((low + high) / 2);
        const text = node.GetExpandedText(0, middle);
        const position = text.getLength();
        text.dispose();
        if (position === remaining) return new EPaM(para, middle);
        if (position < remaining) low = middle + 1;
        else high = middle;
      }
      return new EPaM(para, end ? low : Math.max(0, low - 1));
    }
    return new EPaM(0, 0);
  }

  /** Maps a word command through the native one-character fields and paragraph offsets. @param offset - Expanded focus. @param forward - Logical direction. @param action - Movement or deletion. @returns Expanded destination. */
  WordTarget(offset: number, forward: boolean, action: "move" | "delete" | "paragraph"): number {
    if (!forward && offset === 0) return 0;
    if (this.prefix && (forward ? offset === 0 : offset === this.prefix))
      return forward ? this.prefix : 0;
    const position = this.Position(offset, !forward);
    const impl = this.engine.getImpl();
    const caret = new EditPaM(impl.GetEditDoc().GetObject(position.nPara), position.nIndex);
    return this.ExpandedOffset(wordTarget(impl, caret, forward, action));
  }

  /** Converts an ordered browser range into the actual engine selection. @param start - First offset. @param end - Last offset. @returns Original selection value. */
  private Selection(start: number, end: number): ESelection {
    const first = this.Position(start, false);
    const selection = new ESelection(first);
    if (start !== end) selection.end = this.Position(end, true);
    return selection;
  }

  /** Finds a URL field selected, at the caret or immediately before it, in original EditView order. @param start - First browser offset. @param end - Last browser offset. @param alsoBefore - Whether a collapsed cursor admits the previous field. @returns Borrowed field and complete expanded selection. */
  GetURLFieldAtSelection(
    start: number,
    end: number,
    alsoBefore = false,
  ): {
    field: SvxURLFieldConstReference;
    range: readonly [number, number];
  } | null {
    const impl = this.engine.getImpl();
    const selection = impl.CreateNormalizedSel(this.Selection(start, end));
    const first = selection.Min(),
      last = selection.Max(),
      node = first.GetNode();
    if (!node || node !== last.GetNode() || last.GetIndex() > first.GetIndex() + 1) return null;
    const index = first.GetIndex();
    const attributes = node.GetCharAttribs().GetAttribs();
    const attribute =
      attributes.find(
        /** Finds a native field at the leading edge. @param item - Character attribute. @returns Match. */
        (item) => item.Which() === EE.EE_FEATURE_FIELD && item.GetStart() === index,
      ) ??
      (alsoBefore && !selection.HasRange()
        ? attributes.find(
            /** Checks immediately before a collapsed cursor. @param item - Character attribute. @returns Match. */
            (item) => item.Which() === EE.EE_FEATURE_FIELD && item.GetStart() === index - 1,
          )
        : undefined);
    const item = attribute?.GetItem();
    const field = item instanceof SvxFieldItem ? item.GetField() : null;
    if (!(field instanceof SvxURLField) || !attribute) return null;
    return {
      field,
      range: [
        this.ExpandedOffset(new EditPaM(node, attribute.GetStart())),
        this.ExpandedOffset(new EditPaM(node, attribute.GetEnd())),
      ],
    };
  }

  /** Inserts a native single-character field and returns its expanded extent. @param start - First browser offset. @param end - Last browser offset. @param field - Original field data. @returns New draft and expanded field range. */
  InsertField(
    start: number,
    end: number,
    field: SvxFieldDataConstReference,
  ): readonly [string, readonly [number, number]] {
    const impl = this.engine.getImpl();
    const range = impl.CreateNormalizedSel(this.Selection(start, end));
    if (start < this.prefix && end > start) this.prefix = 0;
    const after = impl.ImpInsertFeature(range, new SvxFieldItem(field, EE.EE_FEATURE_FIELD));
    const before = new EditPaM(after.GetNode(), after.GetIndex() - 1);
    return [this.ExpandedText(), [this.ExpandedOffset(before), this.ExpandedOffset(after)]];
  }

  /** Reads an expanded native selection with the original EditView paragraph separators. @param selected - Normalized native selection. @returns Selected display text. */
  private GetSelected(selected: ESelection): string {
    const doc = this.engine.getImpl().GetEditDoc();
    const lines: string[] = [];
    for (let para = selected.start.nPara; para <= selected.end.nPara; para++) {
      const node = doc.GetObject(para);
      if (!node) continue;
      const value = node.GetExpandedText(
        para === selected.start.nPara ? selected.start.nIndex : 0,
        para === selected.end.nPara ? selected.end.nIndex : node.Len(),
      );
      try {
        lines.push(text(value));
      } finally {
        value.dispose();
      }
    }
    return lines.join("\n");
  }

  /** Applies the original EditShell replacement and retains the inserted text selection. @param start - First browser offset. @param end - Last browser offset. @param toggle - Source replacement selector. @returns New browser draft and result range, or null without replacement. */
  ReplaceWithUnicodeNotation(
    start: number,
    end: number,
    toggle: (input: string, selection: ESelection) => string,
  ): readonly [string, readonly [number, number]] | null {
    const selection = this.Selection(start, end);
    const input = selection.HasRange()
      ? this.GetSelected(selection)
      : this.ExpandedText().slice(this.prefix);
    const replacement = toggle(input, selection);
    if (!replacement) return null;
    const impl = this.engine.getImpl();
    const range = impl.CreateNormalizedSel(selection);
    range.Adjust(impl.GetEditDoc());
    const first = this.ExpandedOffset(range.Min());
    const value = unicode(replacement);
    try {
      const position = this.engine.InsertText(range, value);
      return [this.ExpandedText(), [first, this.ExpandedOffset(position)]];
    } finally {
      value.dispose();
    }
  }

  /** Captures the original edit selection in its own EditEngine pool. @param start - First browser offset. @param end - Last browser offset. @returns Owned text object and portable text. */
  CreateTransferable(
    start: number,
    end: number,
  ): { rich: EditTextObject | null; plainText: string } {
    const impl = this.engine.getImpl();
    const selected = this.Selection(start, end);
    const plainText = this.GetSelected(selected);
    if (start < this.prefix) return { rich: null, plainText: "'" + plainText };
    const rich = CreateTextObjectSelection(impl, impl.CreateNormalizedSel(selected), null);
    const sections: Section[] = [];
    try {
      rich.GetAllSections(sections);
      for (const section of sections) {
        if (section.mnStart === section.mnEnd) continue;
        const paragraph = rich.GetContents()[section.mnParagraph];
        if (!paragraph) continue;
        const defaults = paragraph.GetParaAttribs();
        for (const item of defaults.entries()) {
          const which = item.Which();
          if (
            which < EE.EE_CHAR_START ||
            which > EE.EE_CHAR_END ||
            section.maAttributes.some(
              /** Checks whether a direct run overrides this paragraph item. @param direct - Selected character item. @returns Match. */
              (direct) => direct.Which() === which,
            )
          )
            continue;
          paragraph.GetCharAttribs().push(rich.CreateAttrib(item, section.mnStart, section.mnEnd));
        }
      }
      for (const paragraph of rich.GetContents())
        paragraph.GetCharAttribs().sort(
          /** Keeps the original EditTextObject attribute list ordered by start. @param left - Native character attribute. @param right - Native character attribute. @returns Native order. */
          (left, right) => left.GetStart() - right.GetStart(),
        );
      return { rich, plainText };
    } catch (error) {
      rich.dispose();
      throw error;
    }
  }

  /** Replaces the actual range, keeping features and formatting in the native edit document. @param start - First browser offset. @param end - Last browser offset. @param source - Browser text or isolated native text object. @returns New browser draft and inserted selection end. */
  PasteText(
    start: number,
    end: number,
    source: string | EditTextObject,
  ): readonly [string, number] {
    const impl = this.engine.getImpl();
    const range = impl.CreateNormalizedSel(this.Selection(start, end));
    if (start < this.prefix && end > start) this.prefix = 0;
    let position;
    if (typeof source === "string") {
      const value = unicode(source);
      try {
        position = this.engine.InsertText(range, value);
      } finally {
        value.dispose();
      }
    } else {
      const insertion = range.HasRange() ? this.engine.DeleteSelection(range) : range.Min();
      position = InsertTextObject(impl, source, insertion).Max();
    }
    return [this.ExpandedText(), this.ExpandedOffset(position)];
  }

  /** Converts the native text selection, retaining its expanded browser coordinates. @param start - Display selection start. @param end - Display selection end. @param mode - Native mode. @returns Draft, mapped result and whether the document changed. */
  TransliterateText(
    start: number,
    end: number,
    mode: TransliterationFlags,
  ): {
    draft: string;
    selection: readonly [number, number];
    modified: boolean;
  } {
    const impl = this.engine.getImpl();
    const input = impl.CreateNormalizedSel(this.Selection(start, end));
    const result = TransliterateText(impl, input, mode);
    return {
      draft: this.ExpandedText(),
      selection: [
        this.ExpandedOffset(result.selection.Min()),
        this.ExpandedOffset(result.selection.Max()),
      ],
      modified: result.modified,
    };
  }

  /** Maps a native position back to an expanded UTF-16 offset. @param position - Native node and index. @returns Browser offset. */
  private ExpandedOffset(position: EditPaM): number {
    const doc = this.engine.getImpl().GetEditDoc();
    const node = position.GetNode();
    const paragraph = doc.GetPos(node);
    let caret = this.prefix;
    for (let para = 0; para < paragraph; para++)
      caret += (doc.GetObject(para)?.GetExpandedLen() ?? 0) + 1;
    const prefix = node?.GetExpandedText(0, position.GetIndex());
    try {
      return caret + (prefix?.getLength() ?? 0);
    } finally {
      prefix?.dispose();
    }
  }

  /** Expands the edit document including the original input prefix. @returns Browser draft. */
  private ExpandedText(): string {
    const value = this.engine.GetText();
    try {
      return (this.prefix ? "'" : "") + text(value);
    } finally {
      value.dispose();
    }
  }

  /** Updates the covered text through EditEngine, so untouched runs and fields retain their original items. @param previous - Prior DOM text. @param value - New DOM text. @param caret - Post-edit UTF-16 insertion endpoint. @returns The corrected draft and caret when a native field expands the browser operation. */
  ReplaceText(
    previous: string,
    value: string,
    caret = value.length,
  ): readonly [string, number] | undefined {
    const browserValue = value;
    const previousPrefix = this.prefix;
    const nextPrefix = value.startsWith("'") ? previousPrefix : 0;
    previous = previous.slice(previousPrefix);
    value = value.slice(nextPrefix);
    if (previous === value) {
      this.prefix = nextPrefix;
      return;
    }
    let end = Math.min(Math.max(0, caret - nextPrefix), value.length);
    let oldEnd = previous.length - (value.length - end);
    if (oldEnd < 0 || previous.slice(oldEnd) !== value.slice(end)) {
      end = value.length;
      oldEnd = previous.length;
      while (end > 0 && oldEnd > 0 && value[end - 1] === previous[oldEnd - 1]) {
        end--;
        oldEnd--;
      }
    }
    let start = 0;
    while (start < Math.min(oldEnd, end) && previous[start] === value[start]) start++;
    const selection = this.engine.CreateSelection(
      this.Selection(start + previousPrefix, oldEnd + previousPrefix),
    );
    const inserted = unicode(value.slice(start, end));
    try {
      const position = this.engine.InsertText(selection, inserted);
      this.prefix = nextPrefix;
      const expanded = this.ExpandedText();
      if (expanded !== browserValue) return [expanded, this.ExpandedOffset(position)];
    } finally {
      inserted.dispose();
    }
  }

  /** Creates an empty set in the actual edit pool. @returns Owned attributes. */
  CreateItemSet(): SfxItemSet {
    return new SfxItemSet(this.engine.GetEmptyItemSet());
  }

  /** Reads the original effective attributes of an edit selection. @param start - First offset. @param end - Last offset. @returns Owned native attributes. */
  GetAttribs(start: number, end: number): SfxItemSet {
    const impl = this.engine.getImpl();
    return impl.GetAttribs(impl.CreateNormalizedSel(this.Selection(start, end)));
  }

  /** Queries the original EditEngine selection script mask. @param start - First browser offset. @param end - Last browser offset. @returns Script flags. */
  GetItemScriptType(start: number, end: number): SvtScriptType {
    const impl = this.engine.getImpl();
    return impl.GetItemScriptType(impl.CreateNormalizedSel(this.Selection(start, end)));
  }

  /** Applies the native edit items on the selection or insertion caret. @param start - First offset. @param end - Last offset. @param items - Borrowed native attributes. @returns Nothing. */
  SetAttribs(start: number, end: number, items: SfxItemSet): void {
    this.engine.QuickSetAttribs(items, this.Selection(start, end));
  }

  /** Implements the edit shell's RemoveAttribs/RepeatDefaults sequence. @param start - First browser offset. @param end - Last browser offset. @returns Nothing. */
  RemoveAttribs(start: number, end: number): void {
    this.engine.RemoveAttribs(this.Selection(start, end), true);
    this.engine.RepeatDefaults();
  }

  /** Steps each selected EditEngine font portion without moving the browser selection. @param start - First offset. @param end - Last offset. @param grow - Step direction. @returns Whether the font changed. */
  ChangeFontSize(start: number, end: number, grow: boolean): boolean {
    const impl = this.engine.getImpl();
    return ChangeFontSize(impl, impl.CreateNormalizedSel(this.Selection(start, end)), grow);
  }

  /** Reads the effective or default selection position. @param start - First offset. @param end - Last offset. @returns Writing position. */
  GetEscapement(start: number, end: number): SvxEscapement {
    const items = this.GetAttribs(start, end);
    try {
      return (items.Get(EE.EE_CHAR_ESCAPEMENT) as SvxEscapementItem).GetEscapement();
    } finally {
      items.Dispose();
    }
  }

  /** Sets a native escapement item on the selection or the insertion caret. @param start - First offset. @param end - Last offset. @param position - Writing position. @returns Nothing. */
  SetEscapement(start: number, end: number, position: SvxEscapement): void {
    const items = this.CreateItemSet();
    try {
      items.Put(new SvxEscapementItem(position, EE.EE_CHAR_ESCAPEMENT), true);
      this.SetAttribs(start, end, items);
    } finally {
      items.Dispose();
    }
  }

  /** Collects native input status and the common character attributes eligible for cell promotion. @param doc - Cell attribute owner. @returns Owned status values. */
  CreateInputData(doc: ScDocument): { rich: EditTextObject | null; pattern: ScPatternAttr | null } {
    const impl = this.engine.getImpl();
    const editDoc = impl.GetEditDoc();
    const all = impl.GetAttribs(impl.CreateNormalizedSel(ESelection.All()));
    const common = this.CreateItemSet();
    let uniform = true;
    const first = editDoc.GetObject(0);
    try {
      if (first && editDoc.Count() > 1) {
        const firstItems = impl.GetAttribs(
          impl.CreateNormalizedSel(new ESelection(0, 0, 0, first.Len())),
        );
        try {
          for (let para = 1; para < editDoc.Count(); para++) {
            const items = impl.GetAttribs(
              impl.CreateNormalizedSel(
                new ESelection(para, 0, para, editDoc.GetObject(para)?.Len() ?? 0),
              ),
            );
            try {
              if (!items.Equals(firstItems, false)) {
                uniform = false;
                break;
              }
            } finally {
              items.Dispose();
            }
          }
        } finally {
          firstItems.Dispose();
        }
      }
      let needsObject = editDoc.Count() > 1;
      for (let which = EE.EE_CHAR_START; which <= EE.EE_CHAR_END; which++) {
        if (all.GetItemState(which, false) === SfxItemState.INVALID) {
          needsObject = true;
          continue;
        }
        const item = all.GetItemIfSet(which, false);
        if (!item || item.equals(this.defaults.Get(which))) continue;
        if (
          which === EE.EE_CHAR_ESCAPEMENT ||
          which === EE.EE_CHAR_PAIRKERNING ||
          which === EE.EE_CHAR_KERNING ||
          which === EE.EE_CHAR_FONTWIDTH ||
          which === EE.EE_CHAR_OPTICALSIZING ||
          which === EE.EE_CHAR_XMLATTRIBS
        )
          needsObject = true;
        else if (uniform) common.Put(item);
      }
      if (
        [EE.EE_FEATURE_FIELD, EE.EE_FEATURE_NOTCONV].some(
          /** Detects an embedded source feature. @param which - Edit feature. @returns Whether it requires an object. */
          (which) => {
            const state = all.GetItemState(which, false);
            return state === SfxItemState.INVALID || state === SfxItemState.SET;
          },
        )
      )
        needsObject = true;
      const rich = needsObject ? this.CreateTextObject() : null;
      if (rich)
        for (let para = 0; para < rich.GetParagraphCount(); para++)
          rich.GetParaAttribs(para).ClearItem();
      const pattern = common.Count() ? new ScPatternAttr(doc.getCellAttributeHelper()) : null;
      pattern?.GetFromEditItemSet(common);
      return { rich, pattern };
    } finally {
      all.Dispose();
      common.Dispose();
    }
  }

  /** Returns the native text origin in the browser input line. @returns Length of the literal-entry prefix. */
  GetInputPrefix(): number {
    return this.prefix;
  }

  /** Creates the native input status payload when there are actual rich portions, excluding zero-length caret attributes. @returns A transferred object or null for scalar input. */
  CreateTextObject(): EditTextObject | null {
    const value = this.engine.CreateTextObject();
    if (value.GetParagraphCount() > 1) return value;
    const attributes: Parameters<EditTextObject["GetCharAttribs"]>[1] = [];
    value.GetCharAttribs(0, attributes);
    for (const { nStart, nEnd, pAttr } of attributes) {
      if (
        nStart < nEnd &&
        pAttr &&
        (!(pAttr instanceof SvxEscapementItem) ||
          pAttr.GetEsc() !== 0 ||
          pAttr.GetProportionalHeight() !== 100)
      )
        return value;
    }
    value.dispose();
    return null;
  }

  /** Releases the native edit-engine nodes before the document item pool. @returns Nothing. */
  Dispose(): void {
    this.engine.Dispose();
    this.defaults.Dispose();
  }
}
