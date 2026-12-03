/** @fileoverview Original ScDocument text transliteration over selected, nonempty cells. */
import { EditSelection } from "../../../../editeng/inc/EditSelection";
import type { SvxLanguageItem } from "../../../../editeng/inc/langitem";
import { TransliterateText as EditTransliterateText } from "../../../../editeng/source/editeng/impedit4.transliteration";
import type { EditTextObject } from "../../../../editeng/inc/editobj";
import { LANGUAGE_SYSTEM } from "../../../../i18nlangtag/inc/lang";
import { getProcessComponentContext } from "../../../../comphelper/inc/processfactory";
import { Reference } from "../../../../cppu/inc/com/sun/star/uno/Reference";
import { BreakIterator } from "../../../../offapi/com/sun/star/i18n/BreakIterator";
import type { XBreakIteratorService } from "../../../../offapi/com/sun/star/i18n/XBreakIterator";
import { TransliterationFlags as Mode } from "../../../../i18nutil/inc/transliteration";
import type { OUStringConstReference } from "../../../../sal/inc/rtl/ustring";
import { SvtScriptType } from "../../../../svl/inc/languageoptions";
import { SfxItemSet } from "../../../../svl/source/items/itemset";
import { TransliterationWrapper } from "../../../../unotools/source/i18n/transliterationwrapper";
import { ScAddress } from "../../../inc/address";
import { CellType } from "../../../inc/global";
import type { ScMarkData } from "../../../inc/markdata";
import {
  ATTR_CJK_FONT_LANGUAGE,
  ATTR_CTL_FONT_LANGUAGE,
  ATTR_FONT_LANGUAGE,
} from "../../../inc/scitems";
import { ScEditAttrTester, ScFieldEditEngine } from "../tool/editutil";
import { ScSetStringParam } from "../tool/stringutil";
import { lcl_GetStringScriptType } from "./documen6";
import { ScHorizontalCellIterator } from "./dociter";
import type { ScDocument } from "./document";

/** Converts original text cells and leaves other selected data types in their native stores. @param this - Actual workbook. @param marks - Native multi-mark. @param mode - Source transliteration mode. @returns Nothing. */
export function TransliterateText(this: ScDocument, marks: ScMarkData, mode: Mode): void {
  const area = marks.GetMultiMarkArea();
  const wrapper = new TransliterationWrapper(mode);
  let breaks: Reference<XBreakIteratorService> | undefined;
  const input = new ScSetStringParam();
  input.setTextInput();
  let engine: ScFieldEditEngine | null = null;
  try {
    for (const tab of marks) {
      if (tab >= this.GetTableCount()) break;
      const table = this.FetchTable(tab);
      if (!table) continue;
      const last = table.ClampToAllocatedColumns(area.aEnd.Col());
      for (let col = area.aStart.Col(); col <= last; col++) {
        const cells = new ScHorizontalCellIterator(
          this,
          tab,
          col,
          area.aStart.Row(),
          col,
          area.aEnd.Row(),
        );
        const x: [number] = [col],
          y: [number] = [area.aStart.Row()];
        let cell;
        while ((cell = cells.GetNext(x, y))) {
          if (!marks.IsCellMarked(x[0], y[0])) continue;
          const kind = cell.getType();
          if (kind !== CellType.CELLTYPE_STRING && kind !== CellType.CELLTYPE_EDIT) continue;

          const address = new ScAddress(x[0], y[0], tab);
          const plain =
            kind === CellType.CELLTYPE_STRING ? cell.getSharedString()?.getString() : null;
          if (plain && mode !== Mode.TITLE_CASE && mode !== Mode.SENTENCE_CASE) {
            let language = LANGUAGE_SYSTEM;
            if (wrapper.needLanguageForTheMode()) {
              if (!breaks) {
                const context = new Reference(getProcessComponentContext().get());
                try {
                  breaks = BreakIterator.create(context);
                } finally {
                  context.dispose();
                }
              }
              const script = lcl_GetStringScriptType(plain, breaks.operatorStar());
              const which =
                script === SvtScriptType.ASIAN
                  ? ATTR_CJK_FONT_LANGUAGE
                  : script === SvtScriptType.COMPLEX
                    ? ATTR_CTL_FONT_LANGUAGE
                    : ATTR_FONT_LANGUAGE;
              language =
                (
                  this.GetPattern(address)?.GetItem(which) as SvxLanguageItem | undefined
                )?.GetLanguage() ?? LANGUAGE_SYSTEM;
            }
            const converted = wrapper.transliterate(plain, language, 0, plain.getLength());
            try {
              if (!converted.equals(plain)) this.SetString(address, converted, input);
            } finally {
              converted.dispose();
            }
            continue;
          }

          if (!engine) {
            engine = new ScFieldEditEngine(this, this.GetEditEnginePool());
            engine.EnableUndo(false);
            engine.SetUpdateLayout(false);
          }
          const source: EditTextObject | OUStringConstReference | null =
            plain ?? cell.getEditText();
          if (!source) continue;
          const defaults = new SfxItemSet(engine.GetEmptyItemSet());
          try {
            this.GetPattern(address)?.FillEditItemSet(defaults);
            engine.SetDefaults(defaults);
            engine.SetTextCurrentDefaults(source);
            const impl = engine.getImpl(),
              doc = impl.GetEditDoc();
            doc.SetModified(false);
            const all = new EditSelection(doc.GetStartPaM(), doc.GetEndPaM());
            if (!EditTransliterateText(impl, all, mode).modified) continue;
            if (new ScEditAttrTester(engine, defaults).NeedsObject()) {
              engine.SetDefaults(engine.GetEmptyItemSet());
              this.SetEditText(address, engine.CreateTextObject());
            } else {
              const converted = engine.GetText();
              try {
                this.SetString(address, converted, input);
              } finally {
                converted.dispose();
              }
            }
          } finally {
            defaults.Dispose();
          }
        }
      }
    }
  } finally {
    breaks?.dispose();
    engine?.Dispose();
    wrapper.dispose();
  }
}
