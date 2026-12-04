/** @fileoverview Original rectangular and disjoint Calc FillTab document operations. */
import { ScRange } from "../../../inc/address";
import { CopyToDocContext } from "../../../inc/clipcontext";
import { ScDocument, ScDocumentMode } from "../../../inc/document";
import { InsertDeleteFlags as F, ScCloneFlags, ScPasteFunc } from "../../../inc/global";
import type { ScMarkData } from "../../../inc/markdata";
import { ScRangeList } from "../../../inc/rangelst";
import { AutoCalcSwitch } from "../../../inc/scopetools";
import { MixData } from "./table2";

/** Native Fill Sheets options shared by command and history. */
export interface FillTabOptions {
  readonly flags: F;
  readonly operation: ScPasteFunc;
  readonly skipEmpty: boolean;
  readonly asLink: boolean;
}

/** Copies a source rectangle to each selected destination sheet. @param this - Workbook. @param source - Source sheet and rectangle. @param marks - Selected sheets. @param options - Native fill options. @returns Whether a destination was filled. */
export function FillTab(
  this: ScDocument,
  source: ScRange,
  marks: ScMarkData,
  options: FillTabOptions,
): boolean {
  return FillSelectedTabs(this, source, marks, options, false);
}

/** Copies disjoint source marks onto each selected destination sheet. @param this - Workbook. @param tab - Active source sheet. @param marks - Selected sheets and cell marks. @param options - Native fill options. @returns Whether a destination was filled. */
export function FillTabMarked(
  this: ScDocument,
  tab: number,
  marks: ScMarkData,
  options: FillTabOptions,
): boolean {
  const source = new ScRange(marks.GetMultiMarkArea());
  source.aStart.SetTab(tab);
  source.aEnd.SetTab(tab);
  return FillSelectedTabs(this, source, marks, options, true);
}

/** Applies the original table-copy and mix sequence. @param doc - Workbook. @param source - Source sheet and bounds. @param marks - Selected sheets and cell marks. @param options - Native fill options. @param multi - Whether to copy only disjoint marks. @returns Whether a destination was filled. */
function FillSelectedTabs(
  doc: ScDocument,
  source: ScRange,
  marks: ScMarkData,
  options: FillTabOptions,
  multi: boolean,
): boolean {
  const tab = source.aStart.Tab();
  const from = doc.FetchTable(tab);
  if (!from) return false;
  const { flags, operation, skipEmpty, asLink } = options;
  const deletion = flags & F.CONTENTS ? flags | F.CONTENTS : flags;
  const [left, top, , right, bottom] = source.GetVars();
  const mix = (skipEmpty || operation !== ScPasteFunc.NONE) && Boolean(flags & F.CONTENTS);
  const calc = new AutoCalcSwitch(doc, false);
  const copy = new CopyToDocContext(doc);
  const ranges = new ScRangeList();
  if (multi) marks.FillRangeListWithMarks(ranges, false);
  else ranges.push_back(source);
  let filled = false;
  try {
    for (const index of marks) {
      if (index >= doc.GetTableCount()) break;
      if (tab === index) continue;
      const target = doc.FetchTable(index);
      if (!target) continue;
      const snapshot = mix ? new ScDocument(ScDocumentMode.SCDOCMODE_UNDO) : undefined;
      try {
        if (snapshot) {
          snapshot.InitUndo(doc, index, index);
          const sheet = snapshot.FetchTable(index);
          if (sheet)
            target.CopyToTable(
              new CopyToDocContext(snapshot),
              left,
              top,
              right,
              bottom,
              F.CONTENTS,
              multi,
              sheet,
              multi ? marks : null,
              false,
              true,
              ScCloneFlags.Default,
              true,
            );
        }
        if (multi) target.DeleteSelection(deletion, marks);
        else target.DeleteArea(left, top, right, bottom, deletion);
        from.CopyToTable(
          copy,
          left,
          top,
          right,
          bottom,
          flags,
          multi,
          target,
          multi ? marks : null,
          asLink,
          true,
          ScCloneFlags.Default,
          true,
        );
        const previous = snapshot?.FetchTable(index);
        if (previous)
          for (const range of ranges) {
            const [x1, y1, , x2, y2] = range.GetVars();
            MixData.call(target, x1, y1, x2, y2, operation, skipEmpty, previous);
          }
        target.SetStreamValid(false);
        filled = true;
      } finally {
        snapshot?.Dispose();
      }
    }
  } finally {
    calc.Dispose();
  }
  return filled;
}
