/** @fileoverview Original native link-manager client identity for a group of linked sheets. */
import {
  SfxLinkUpdateMode,
  SvBaseLink,
  SvBaseLinkObjectType,
} from "../../../../sfx2/source/appl/lnkbase2";
import { SotClipboardFormatId } from "../../../../sot/inc/formats";
import { text } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import type { ScDocShell } from "./docsh";
import { RefreshTableLink } from "./tablink.refresh";
import type { ScDocument } from "../../../inc/document";

/** Represents one source document for all linked sheets using its file and filter options. */
export class ScTableLink extends SvBaseLink {
  /** Refreshes linked worksheets from the client’s loaded source. @param shell - Receiving workbook. @param loaded - Loaded source. @param file - Source reference. @returns Whether updated. */
  Refresh(shell: ScDocShell, loaded: ScDocShell, file: string): boolean {
    return RefreshTableLink.call(this, shell, loaded, file);
  }
  /** Creates the native file client. @param file - Source workbook. @param filter - Source filter. @param options - Filter options. @returns Link client. */
  constructor(
    readonly file: string,
    readonly filter: string,
    readonly options: string,
  ) {
    super(SfxLinkUpdateMode.ONCALL, SotClipboardFormatId.SIMPLE_FILE);
  }

  /** Tests whether a linked sheet still uses this source descriptor. @param doc - Receiving workbook. @returns Whether a matching table remains. */
  IsUsed(doc: ScDocument): boolean {
    for (let index = 0; index < doc.GetTableCount(); index++) {
      const sheet = doc.FetchTable(index);
      if (
        sheet?.IsLinked() &&
        text(sheet.GetLinkDoc()) === this.file &&
        text(sheet.GetLinkFlt()) === this.filter &&
        text(sheet.GetLinkOpt()) === this.options
      )
        return true;
    }
    return false;
  }
}

/** Reconciles native file clients with the link descriptors stored on the actual worksheets. @param doc - Receiving workbook. @returns Nothing. */
export function UpdateTableLinks(doc: ScDocument): void {
  const manager = doc.GetLinkManager();
  const current = manager.GetLinks().filter(
    /** Selects only native sheet link clients. @param link - Manager entry. @returns Whether it represents sheets. */
    (link): link is ScTableLink => link instanceof ScTableLink,
  );
  const files = new Set<string>();
  for (let index = current.length - 1; index >= 0; index--) {
    const link = current[index];
    if (!link) continue;
    if (link.IsUsed(doc)) files.add(link.file);
    else manager.Remove(link);
  }
  for (let index = 0; index < doc.GetTableCount(); index++) {
    const sheet = doc.FetchTable(index);
    if (!sheet?.IsLinked()) continue;
    const file = text(sheet.GetLinkDoc());
    if (files.has(file)) continue;
    const filter = text(sheet.GetLinkFlt());
    const options = text(sheet.GetLinkOpt());
    files.add(file);
    const link = new ScTableLink(file, filter, options);
    manager.InsertFileLink(link, SvBaseLinkObjectType.ClientFile, file, filter);
  }
}
