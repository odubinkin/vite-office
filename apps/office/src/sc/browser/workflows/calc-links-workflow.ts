/** @fileoverview Binds native Calc SID_LINKS to the live workbook's area links. */
import { SvBaseLinksDlg } from "../../../cui/source/dialogs/linkdlg";
import { SfxInterface } from "../../../sfx2/source/control/objface";
import type { SvBaseLink } from "../../../sfx2/source/appl/lnkbase2";
import { SfxDialogController } from "../../../sfx2/source/dialog/basedlgs";
import type { ScDocument } from "../../inc/document";
import { ScTableLink } from "../../source/ui/docshell/tablink";
import { ScUndoRemoveLink } from "../../source/ui/undo/undotab.link";
import { ScAreaLink } from "../../source/ui/docshell/arealink";
import {
  CanLoadTableLinkSources,
  LoadTableLinkSources,
  type TableLinkFileAction,
} from "./calc-table-link-source";
import { CalcExternalDataWorkflow } from "./calc-external-data";
import type { CalcViewController } from "../controller/calc-view-controller";

/** Native document-bound Links dialog request. */
interface CalcLinksRequest {
  readonly document: ScDocument;
  readonly model: SvBaseLinksDlg;
}

/** Owns edit-link modal lifecycle and applies confirmed break operations. */
export class CalcLinksWorkflow {
  readonly dialogs = new SfxDialogController<CalcLinksRequest, boolean>();
  readonly externalData: CalcExternalDataWorkflow;

  /** Borrows the active workbook controller. @param controller - Worksheet session. @returns Workflow. */
  constructor(private readonly controller: CalcViewController) {
    this.externalData = new CalcExternalDataWorkflow(controller);
  }

  /** Reports either native external-link dialog while it owns the sheet. @returns Whether open. */
  IsOpen(): boolean {
    return Boolean(this.dialogs.GetSnapshot() || this.externalData.dialogs.GetSnapshot());
  }

  /** Checks the original registered link command state. @returns Whether the workbook has links. */
  HasLinks(): boolean {
    return !!this.controller.viewData
      .GetDocument()
      .GetDocLinkManager()
      .getExistingLinkManager()
      ?.GetLinks().length;
  }

  /** Opens the source dialog for this document's registered clients. @returns Whether handled. */
  async Open(): Promise<boolean> {
    if (this.dialogs.GetSnapshot() || !this.HasLinks() || !this.controller.Commit()) return false;
    const document = this.controller.viewData.GetDocument();
    const model = new SvBaseLinksDlg(document.GetLinkManager());
    await this.dialogs.Request({ document, model });
    return true;
  }

  /** Detaches confirmed external data and sheet links in the active document and marks metadata modified once. @param id - Request identity. @param links - Confirmed registered clients. @returns Whether any link was removed. */
  BreakLinks(id: number, links: readonly SvBaseLink[]): boolean {
    const active = this.dialogs.GetSnapshot();
    const shell = this.controller.shell;
    if (active?.id !== id || active.request.document !== shell.GetDocument()) return false;
    const manager = active.request.document.GetLinkManager();
    const selected = manager.GetLinks().filter(
      /** Keeps native registration order and only closes live selected file links. @param link - Registered client. @returns Whether selected and supported. */
      (link): link is ScAreaLink | ScTableLink =>
        (link instanceof ScAreaLink || link instanceof ScTableLink) && links.includes(link),
    );
    if (!selected.length) return false;
    const history = shell.GetUndoManager();
    for (const link of selected) {
      if (link instanceof ScAreaLink) link.Closed(shell);
      else {
        const action = new ScUndoRemoveLink(active.request.document, link.file);
        action.Remove(shell);
        if (history.GetMaxUndoActionCount() > 0) history.AddUndoAction(action);
      }
    }
    shell.SetDocumentModified();
    return true;
  }

  /** Reopens the user-selected local sources for the native sheet links. @param id - Active modal request. @param selected - Selected manager clients. @param files - Browser-selected source files. @param operation - Native dialog operation. @returns Updated source identifiers. */
  async RefreshLinks(
    id: number,
    selected: readonly SvBaseLink[],
    files: readonly File[],
    operation: TableLinkFileAction,
  ): Promise<readonly string[]> {
    const active = this.dialogs.GetSnapshot();
    const shell = this.controller.shell;
    if (
      active?.id !== id ||
      active.request.document !== shell.GetDocument() ||
      !CanLoadTableLinkSources(selected)
    )
      return [];
    return LoadTableLinkSources(
      shell,
      selected,
      files,
      operation,
      /** Prevents an outstanding picker from mutating a replaced or closed workbook. @returns Whether the same request is active. */
      () => this.dialogs.GetSnapshot()?.id === id,
    );
  }

  /** Cancels an outstanding request during workbook replacement or disposal. @returns Nothing. */
  Close(): void {
    this.externalData.Close();
    const active = this.dialogs.GetSnapshot();
    if (active) this.dialogs.Cancel(active.id);
  }
}

/** Installs native SID_EXTERNAL_SOURCE and SID_LINKS with active document admission. @param canOpen - Current modal availability. @returns Slot interface. */
export function createCalcLinksInterface(canOpen: () => boolean): SfxInterface<CalcViewController> {
  return new SfxInterface<CalcViewController>([
    {
      commandUrl: ".uno:InsertExternalDataSource",
      slotId: 26085,
      label: "External Links",
      getState:
        /** Applies current worksheet modal admission. @param target - Active workbook. @returns Native availability. */
        ({ links }) => ({ enabled: canOpen() && links.externalData.CanOpen() }),
      execute:
        /** Opens the native linked-area dialog. @param target - Active workbook. @param request - Original slot arguments. @returns Completion. */
        ({ links }, request) => (request.GetArgs().length ? false : links.externalData.Open()),
    },
    {
      commandUrl: ".uno:EditLinks",
      slotId: 26060,
      label: "Links to External Files",
      getState:
        /** Reads the original link-manager slot state. @param target - Active workbook. @returns Command state. */
        ({ links }) => ({ enabled: canOpen() && links.HasLinks() }),
      execute:
        /** Opens the existing document link manager. @param target - Active workbook. @returns Completion. */
        ({ links }) => links.Open(),
    },
  ]);
}
