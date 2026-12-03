/** @fileoverview Native break-link history for Calc external data areas. */
import { SvBaseLinkObjectType } from "../../../../sfx2/source/appl/lnkbase2";
import { ScRange } from "../../../inc/address";
import { ScAreaLink } from "../docshell/arealink";
import type { ScDocShell } from "../docshell/docsh";
import { ScSimpleUndo } from "./undobase";

/** Owns the source descriptor and destination of one removed external data area. */
export class ScUndoRemoveAreaLink extends ScSimpleUndo {
  private readonly source: ConstructorParameters<typeof ScAreaLink>;

  /** Captures the original link descriptor by value. @param link - Detached native link. @returns History action. */
  constructor(link: ScAreaLink) {
    super();
    this.source = [
      link.GetFile(),
      link.GetFilter(),
      link.GetOptions(),
      link.GetSource(),
      new ScRange(link.GetDestArea()),
      link.GetRefreshDelaySeconds(),
    ];
  }

  /** Restores link registration and the saved destination metadata. @param shell - Active workbook shell. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    const doc = shell.GetDocument();
    const link = new ScAreaLink(...this.source);
    doc
      .GetLinkManager()
      .InsertFileLink(
        link,
        SvBaseLinkObjectType.ClientFile,
        link.GetFile(),
        link.GetFilter(),
        link.GetSource(),
      );
    doc.FetchTable(link.GetDestArea().aStart.Tab())?.SetStreamValid(false);
  }

  /** Removes the same native link identity from the restored registration. @param shell - Active workbook shell. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    const doc = shell.GetDocument();
    const manager = doc.GetLinkManager();
    const [file, filter, options, source, destination] = this.source;
    const link = manager.GetLinks().find(
      /** Matches the original external data area by source and destination. @param candidate - Registered link. @returns Whether this is the recorded link. */
      (candidate) =>
        candidate instanceof ScAreaLink &&
        candidate.GetFile() === file &&
        candidate.GetFilter() === filter &&
        candidate.GetOptions() === options &&
        candidate.GetSource() === source &&
        candidate.GetDestArea().equals(destination),
    );
    if (link && manager.Remove(link))
      doc.FetchTable(destination.aStart.Tab())?.SetStreamValid(false);
  }

  /** Returns the native undo menu label. @returns Caption. */
  override GetComment(): string {
    return "Unlink";
  }
}
