/** @fileoverview Native Calc cell style creation and update by example from tabvwsha.cxx. */
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { SfxRequest } from "../../../../sfx2/source/control/request";
import { SfxStyleFamily, SfxStyleSearchBits } from "../../../../svl/inc/style-values";
import { SfxUInt16Item } from "../../../../svl/source/items/intitem";
import { SfxStyleSheetBase } from "../../../../svl/source/items/style-model";
import { ScAddress } from "../../../inc/address";
import {
  ATTR_CONDITIONAL,
  ATTR_MERGE,
  ATTR_MERGE_FLAG,
  ATTR_VALIDDATA,
} from "../../../inc/scitems";
import { SID_STYLE_NEW_BY_EXAMPLE } from "../../../sdi/tabvwsh";
import type { ScStyleSheetPool } from "../../core/data/stlpool";
import type { ScDocShell } from "../docshell/docsh";
import { CellStyleChanged } from "../docshell/docsh4";
import { ScStyleSaveData, ScUndoModifyStyle } from "../undo/undostyl";
import { GetStyleRequestFamily, ReadStyleArgument } from "./tabvwsha";
import type { ScTabViewShell } from "./tabvwsh4";

/** Native name list used by the shared Sfx naming modal. */
export interface ScStyleExampleNames {
  readonly names: readonly string[];
  readonly reservedNames: readonly string[];
}

/** Reads actual cell styles in source pool order. @param pool - Current workbook style pool. @returns User and built-in names. */
export function GetStyleExampleNames(pool: ScStyleSheetPool): ScStyleExampleNames {
  const names: string[] = [],
    reservedNames: string[] = [];
  const iterator = pool.CreateIterator(SfxStyleFamily.Para);
  for (let style = iterator.First(); style; style = iterator.Next())
    if (style instanceof SfxStyleSheetBase)
      (style.IsUserDefined() ? names : reservedNames).push(text(style.GetName()));
  return { names, reservedNames };
}

/** Projects the original document-wide restriction of updating shared styles. @param shell - Actual workbook. @param create - Whether the command creates a style. @returns Whether the style action is available. */
export function CanStyleByExample(shell: ScDocShell, create: boolean): boolean {
  const doc = shell.GetDocument();
  if (!doc.GetStyleSheetPool()) return false;
  if (create) return true;
  for (let tab = 0; tab < doc.GetTableCount(); tab++) if (doc.IsTabProtected(tab)) return false;
  return true;
}

/** Executes the original typed or async style request and preserves the selection style undo ordering. @param view - Active tab shell. @param shell - Workbook shell. @param request - Native request. @param askName - Shows the shared style dialog. @param isCurrent - Validates the view after a deferred answer. @returns Whether a style was created or updated. */
export async function ExecStyleByExample(
  view: ScTabViewShell,
  shell: ScDocShell,
  request: SfxRequest,
  askName: (names: ScStyleExampleNames) => Promise<string | undefined>,
  isCurrent: () => boolean,
): Promise<boolean> {
  const doc = shell.GetDocument();
  const pool = doc.GetStyleSheetPool();
  const slot = request.GetSlot();
  const create = slot === SID_STYLE_NEW_BY_EXAMPLE;
  if (
    !pool ||
    !CanStyleByExample(shell, create) ||
    GetStyleRequestFamily(request).resolvedFamily !== SfxStyleFamily.Para
  )
    return false;
  const argument = ReadStyleArgument(request, slot, "Param");
  let completion = request;
  let name = "";
  if (create && typeof argument === "string") name = argument;
  else if (create) {
    completion = new SfxRequest(slot, request.GetArgs(), request.GetCallMode());
    request.Ignore();
    const accepted = await askName(GetStyleExampleNames(pool));
    if (accepted === undefined || !isCurrent() || shell.GetDocument() !== doc) return false;
    name = accepted;
  }

  const key = unicode(name);
  try {
    const selected = view.GetStyleSheetFromMarked();
    const existing = create ? pool.Find(key, SfxStyleFamily.Para) : selected;
    if (!create && !(existing instanceof SfxStyleSheetBase)) {
      shell
        .GetUndoManager()
        .AddUndoAction(new ScUndoModifyStyle(undefined, undefined, SfxStyleFamily.Para));
      completion.SetReturnValue(new SfxUInt16Item(slot, 0xffff));
      completion.Done();
      return false;
    }
    if (create && !name) return false;
    const data = view.GetViewData();
    const pattern = doc.GetPattern(
      new ScAddress(data.GetCurX(), data.GetCurY(), data.CurrentTabForData()),
    );
    if (!pattern) return false;
    const attributes = pattern.GetItemSet().Clone();
    const before =
      existing instanceof SfxStyleSheetBase ? new ScStyleSaveData(existing) : undefined;
    for (const which of [ATTR_MERGE, ATTR_MERGE_FLAG, ATTR_VALIDDATA, ATTR_CONDITIONAL])
      attributes.ClearItem(which);
    const undo = shell.GetUndoManager();
    undo.EnterListAction("Edit Cell Style", "Edit Cell Style");
    try {
      return shell.RunDocumentEditGroup(
        /** Captures definitions before assigning the style to the selection. @returns Whether applied. */
        () => {
          let style: SfxStyleSheetBase;
          if (create) {
            const parent = selected !== existing ? selected : null;
            const helper = doc.getCellAttributeHelper();
            if (existing instanceof SfxStyleSheetBase) {
              helper.AllStylesToNames();
              pool.Remove(existing);
            }
            style = pool.Make(key, SfxStyleFamily.Para, SfxStyleSearchBits.UserDefined);
            if (parent) style.SetParent(parent.GetName());
            if (existing) helper.UpdateAllStyleSheets(doc);
            else helper.CellStyleCreated(doc, key);
          } else {
            style = existing as SfxStyleSheetBase;
          }
          style.GetItemSet().PutSet(attributes, false);
          CellStyleChanged(shell, style);
          undo.AddUndoAction(
            new ScUndoModifyStyle(before, new ScStyleSaveData(style), SfxStyleFamily.Para),
          );
          view.SetStyleSheetToMarked(style);
          shell.SetDocumentModified();
          completion.SetReturnValue(new SfxUInt16Item(slot, 0xffff));
          completion.Done();
          return true;
        },
      );
    } finally {
      attributes.Dispose();
      undo.LeaveListAction();
    }
  } finally {
    key.dispose();
  }
}
