/** @fileoverview ScViewFunc::ImportTables stages sheets before the cross-document transfer. */
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { MAXTABCOUNT } from "../../../inc/address";
import { ScLinkMode } from "../../../inc/global";
import { CreateValidTabName } from "../../core/data/document.sheet-names";
import {
  DeleteTabsWithReferences,
  InsertTabsWithReferences,
} from "../../core/data/documen2.scenario";
import type { ScDocShell } from "../docshell/docsh";
import { TransferTab } from "../docshell/docsh5.transfer-tab";
import { UpdateTableLinks } from "../docshell/tablink";
import { ScUndoImportTab } from "../undo/undotab.import";
import type { ScViewFunc } from "./viewfunc";

/** Imports original source tables before or after the current sheet and selects their first destination. @param this - Live Calc view. @param source - Detached source shell. @param sourceTabs - Selected sheet indices in file order. @param link - Store native source links. @param position - First destination. @param file - Source medium identifier. @returns Whether imported. */
export function ImportTables(
  this: ScViewFunc,
  source: ScDocShell,
  sourceTabs: readonly number[],
  link: boolean,
  position: number,
  file: string,
): boolean {
  const shell = this["shell"];
  const doc = shell.GetDocument();
  const original = source.GetDocument();
  const unique = new Set(sourceTabs);
  const sheets = sourceTabs.flatMap(
    /** Resolves each original selected table before mutation. @param index - Source tab index. @returns Present source table. */
    (index) => {
      const table = Number.isInteger(index) ? original.FetchTable(index) : undefined;
      return table ? [{ index, table }] : [];
    },
  );
  if (
    doc.IsDocProtected() ||
    !sourceTabs.length ||
    unique.size !== sourceTabs.length ||
    doc.GetTableCount() + sourceTabs.length > MAXTABCOUNT ||
    position < 0 ||
    position > doc.GetTableCount() ||
    sheets.length !== sourceTabs.length
  )
    return false;

  const medium = source.GetMedium();
  const fileName = unicode(file);
  const filterName = unicode(medium.filterId ?? "");
  const options = unicode(medium.filterOptions ?? "");
  const names: string[] = [];
  try {
    for (const [offset, { table }] of sheets.entries()) {
      const name = CreateValidTabName(doc, text(table.GetName()));
      if (!InsertTabsWithReferences(doc, position + offset, [name]))
        throw new Error("The destination cannot insert another sheet.");
      names.push(name);
    }
    for (const [offset, { index, table }] of sheets.entries()) {
      const destination = position + offset;
      if (!TransferTab(shell, source, index, destination))
        throw new Error("Unable to transfer a source sheet.");
      if (link)
        doc.SetLink(
          destination,
          ScLinkMode.NORMAL,
          fileName,
          filterName,
          options,
          table.GetName(),
          0,
        );
    }
  } catch (error) {
    if (names.length)
      DeleteTabsWithReferences(
        doc,
        Array.from(
          names.keys(),
          /** Maps original insertion offsets. @param offset - Group offset. @returns Inserted tab. */ (
            offset,
          ) => position + offset,
        ),
      );
    shell.ErrorMessage(
      error instanceof Error ? error.message : "Unable to transfer the source sheets.",
    );
    return false;
  } finally {
    fileName.dispose();
    filterName.dispose();
    options.dispose();
  }

  if (link) UpdateTableLinks(doc);
  const viewData = this.GetViewData();
  for (let offset = 0; offset < names.length; offset++)
    viewData.UpdateScenarioTab(position + offset, true);
  this.SetTabNo(position, true);
  const history = shell.GetUndoManager();
  if (history.GetMaxUndoActionCount() > 0)
    history.AddUndoAction(new ScUndoImportTab(position, names));
  shell.SetDocumentModified();
  return true;
}
