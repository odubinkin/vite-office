/** @fileoverview GetSelectionScriptType browser binding over actual ScDocument script services and ScGlobal fallback. Formatted-cell cache updates remain unported. */
import { BreakIteratorImpl } from "../../../i18npool/source/breakiterator/breakiteratorImpl";
import type { ScEditSelection } from "../../source/ui/view/editsh";
import { getConfiguredSystemUILanguage } from "../../../i18nlangtag/source/isolang/mslangid";
import { getScriptType, ScriptType } from "../../../i18nlangtag/source/isolang/mslangid.script";
import type { ScDocument } from "../../inc/document";
import { HasStringWeakCharacters } from "../../source/core/data/documen6";
import type { ScViewData } from "../../source/ui/inc/viewdata";
import { ScAddress } from "../../inc/address";
import type { ScCondFormatItem } from "../../inc/attrib";
import { ATTR_CONDITIONAL } from "../../inc/scitems";
import { element_type_empty, element_type_numeric, numeric_block } from "../../inc/mtvelements";
import { ParseBlock } from "../../inc/mtvfunctions";
import type { base_element_block } from "../../../external/mdds/include/mdds/multi_type_vector/types";
import { cellPresentation } from "../editor/cell-input";
import { ScGlobal } from "../../inc/global";
import { unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { SvtScriptType } from "../../../svl/inc/languageoptions";

/** Supplies the actual shared backend at the native process-context read site;the document retains the created interface. @returns Real script service. */
function createBreakIterator(): BreakIteratorImpl {
  return new BreakIteratorImpl();
}

/** Resolves the source formatting script mask for a character-map string. @param doc - Native Calc document. @param value - Symbols to insert. @returns Source script mask. */
export function getCalcSymbolScriptType(doc: ScDocument, value: string): SvtScriptType {
  const symbols = unicode(value);
  try {
    return HasStringWeakCharacters.call(doc, symbols, createBreakIterator)
      ? SvtScriptType.LATIN | SvtScriptType.ASIAN | SvtScriptType.COMPLEX
      : doc.GetStringScriptType(symbols, createBreakIterator);
  } finally {
    symbols.dispose();
  }
}

/** Classifies the browser selection while its cell text is still a plain draft. @param edit - Actual input selection. @returns Script flags. */
export function getCalcEditScriptType(edit: ScEditSelection): SvtScriptType {
  const [start, end] = edit.selection;
  let first = start;
  if (start === end && start > 0) {
    const previous = edit.draft.charCodeAt(start - 1);
    first = Math.max(0, start - (previous >= 0xdc00 && previous <= 0xdfff ? 2 : 1));
  }
  const string = unicode(edit.draft.slice(first, start === end ? Math.max(1, end) : end));
  try {
    return edit.doc.GetStringScriptType(string, createBreakIterator);
  } finally {
    string.dispose();
  }
}

const paintIterator = createBreakIterator();

/** Supplies the current script and its boundary to the editable cell's browser layout. @param units - Actual UTF-16 draft. @param offset - Character position. @returns Effective script and end of its run. */
export function getCalcEditPaintScript(
  units: Uint16Array,
  offset: number,
): readonly [number, number] {
  const script = paintIterator.getScriptType(units, offset);
  return [
    script === ScriptType.WEAK ? getScriptType(getConfiguredSystemUILanguage()) : script,
    paintIterator.endOfScript(units, offset, script),
  ];
}

/** Classifies actual displayed cell strings;like FillRangeListWithMarks(false),grouping does not union script types from other selected sheets. @param view - Actual cursor and mark owner. @returns Nonempty source flags,using office UI language for entirely weak/empty text. */
export function getCalcSelectionScriptType(view: ScViewData): SvtScriptType {
  const doc = view.GetDocument(),
    marks = view.GetMarkData(),
    tab = view.GetTabNumber();
  let script = SvtScriptType.NONE;
  const classify =
    /** Classifies one actual displayed cell through the borrowed script service. @param pos - Actual cell position. @returns Operation result. */ (
      pos: ScAddress,
    ): void => {
      const string = unicode(cellPresentation(doc, pos).text);
      try {
        script |= doc.GetStringScriptType(string, createBreakIterator);
      } finally {
        string.dispose();
      }
    };
  if (!marks.IsMarked() && !marks.IsMultiMarked())
    classify(new ScAddress(view.GetCurX(), view.GetCurY(), tab));
  else {
    const all = SvtScriptType.LATIN | SvtScriptType.ASIAN | SvtScriptType.COMPLEX;
    for (const range of marks.GetMarkedRanges()) {
      const [firstCol, top, sheet, lastCol, bottom] = range.GetVars();
      const table = doc.FetchTable(sheet);
      if (!table) continue;
      const last = table.ClampToAllocatedColumns(lastCol);
      for (let col = firstCol; col <= last && script !== all; ++col) {
        const column = table.FetchColumn(col);
        if (!column) continue;
        const cells = column.GetCellStore();
        const patternStart: [number] = [top];
        const patternEnd: [number] = [top - 1];
        let general = false;
        ParseBlock(
          cells.cbegin(),
          cells,
          {
            /** Classifies only occupied blocks and skips plain General integers, whose displayed digits carry no script. @param node - Native cell-store block. @param offset - First visible row offset. @param count - Cell count. @returns Nothing. */
            call(node, offset, count) {
              if (node.type === element_type_empty) return;
              for (let index = offset; index < offset + count && script !== all; ++index) {
                const row = node.position + index;
                if (node.type === element_type_numeric) {
                  if (row > patternEnd[0]) {
                    const pattern = column.GetPatternRange(patternStart, patternEnd, row);
                    const conditional = pattern?.GetItem(ATTR_CONDITIONAL) as
                      ScCondFormatItem | undefined;
                    general =
                      doc.GetNumberFormat(col, row, sheet) === 0 &&
                      (conditional?.GetCondFormatData().empty() ?? true);
                  }
                  if (general) {
                    const value = numeric_block.at(node.data as base_element_block, index);
                    if (Number.isInteger(value) && Math.abs(value) < 10_000_000) continue;
                  }
                }
                classify(new ScAddress(col, row, sheet));
              }
            },
          },
          top,
          bottom,
        );
      }
    }
  }
  if (script === SvtScriptType.NONE) script = ScGlobal.GetDefaultScriptType();
  return script;
}
