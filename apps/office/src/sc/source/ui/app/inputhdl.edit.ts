/** @fileoverview Calc input-handler EditEngine binding for browser cell text and native character attributes. */
import { EE_CHAR_ESCAPEMENT } from "../../../../editeng/inc/eeitem";
import { EPaM } from "../../../../editeng/inc/EPaM";
import { ESelection } from "../../../../editeng/inc/ESelection";
import type { EditTextObject } from "../../../../editeng/inc/editobj";
import { SvxEscapementItem } from "../../../../editeng/inc/escapementitem";
import { SvxEscapement } from "../../../../editeng/inc/svxenum";
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { SfxItemSet } from "../../../../svl/source/items/itemset";
import type { ScDocument } from "../../../inc/document";
import { ScFieldEditEngine } from "../../core/tool/editutil";

/** Retains the native input engine during a cell edit that has rich text. */
export class ScInputEditEngine {
  private readonly engine: ScFieldEditEngine;
  private prefix = 0;

  /** Loads the source edit object or the literal cell draft. @param doc - Workbook. @param value - Input line text. @param source - Existing cell rich text. @returns Native draft editor. */
  constructor(doc: ScDocument, value: string, source: EditTextObject | null) {
    this.engine = new ScFieldEditEngine(doc, doc.GetEditEnginePool());
    this.engine.EnableUndo(false);
    this.engine.SetUpdateLayout(false);
    if (source) {
      this.engine.SetText(source);
      const expanded = this.engine.GetText();
      try {
        this.prefix = Number(value === "'" + text(expanded));
      } finally {
        expanded.dispose();
      }
    } else {
      const input = unicode(value);
      try {
        this.engine.SetText(input);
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

  /** Converts an ordered browser range into the actual engine selection. @param start - First offset. @param end - Last offset. @returns Original selection value. */
  private Selection(start: number, end: number): ESelection {
    const first = this.Position(start, false);
    const selection = new ESelection(first);
    if (start !== end) selection.end = this.Position(end, true);
    return selection;
  }

  /** Updates the covered text through EditEngine, so untouched runs and fields retain their original items. @param previous - Prior DOM text. @param value - New DOM text. @param caret - Post-edit UTF-16 insertion endpoint. @returns Nothing. */
  ReplaceText(previous: string, value: string, caret = value.length): void {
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
      this.engine.InsertText(selection, inserted);
      this.prefix = nextPrefix;
    } finally {
      inserted.dispose();
    }
  }

  /** Reads the effective or default selection position, as the native edit shell does for mixed attributes. @param start - First offset. @param end - Last offset. @returns Writing position. */
  GetEscapement(start: number, end: number): SvxEscapement {
    const impl = this.engine.getImpl();
    const items = impl.GetAttribs(impl.CreateNormalizedSel(this.Selection(start, end)));
    try {
      return (items.Get(EE_CHAR_ESCAPEMENT) as SvxEscapementItem).GetEscapement();
    } finally {
      items.Dispose();
    }
  }

  /** Sets a native escapement item on the selection or the insertion caret. @param start - First offset. @param end - Last offset. @param position - Writing position. @returns Nothing. */
  SetEscapement(start: number, end: number, position: SvxEscapement): void {
    const items = new SfxItemSet(this.engine.GetEmptyItemSet());
    try {
      items.Put(new SvxEscapementItem(position, EE_CHAR_ESCAPEMENT), true);
      this.engine.QuickSetAttribs(items, this.Selection(start, end));
    } finally {
      items.Dispose();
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
  }
}
